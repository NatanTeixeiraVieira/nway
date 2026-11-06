# E2E (Playwright)

Full mechanics behind the `## Testing` section in `nway/CLAUDE.md`. Read this
before writing a new spec.

## Layout

Specs are **colocated** with the route they exercise, not centralized here —
`<route-folder>/__tests__/e2e/<name>.spec.ts`, mirroring `nway-api`'s
`<file-under-test>/__tests__/unit/<name>.spec.ts` convention. This `e2e/`
folder holds only shared support code every spec can import:

- `auth.setup.ts` — a Playwright **setup project** that logs in via real HTTP calls for each realm/tenant and saves `storageState`. Runs after the backend `webServer` is up (see below), before every other project.
- `fixtures/baseline.ts` — typed accessors for the seeded baseline (`readBaseline()`) and each realm's `storageState` path (`AUTH_STATE`).
- `.auth/` — generated `storageState` JSON + `baseline.json`. Gitignored, regenerated every run.

## Running both apps

`playwright.config.ts`'s `webServer` array starts both apps:

- `nway-api`: the command is `pnpm e2e:prepare && pnpm e2e:start` — everything the app needs (containers, a Postgres readiness wait, schema reset, migrations, seed) runs to completion **before** `nest start` boots the app. This matters more than it sounds: Playwright starts `webServer` first and only runs anything else (including a `globalSetup`, if one were configured) once the server already answers its health check — so if schema prep lived in `globalSetup` instead, the app would boot against whatever the `test` schema happened to contain, then have that schema dropped and rebuilt underneath it mid-run. That's exactly what happened in an earlier version of this setup: a background cron job (`ExpireEstablishmentSuspensionsJob`) hit a table that existed without a column migrations hadn't reached yet, and the server never became healthy. Keep all schema/seed prep in the `webServer.command` chain, not in a separate setup hook.
- `nway`: `pnpm dev`, with `NEXT_PUBLIC_API_BASE_URL` pointed at the test-mode API. Configured with `reuseExistingServer: false` (unlike the backend) — a frontend dev server started the normal way binds the same port 3000 but would point at the dev backend on 3333, not the test backend on 3334; reusing it would silently run specs against the wrong API. If you see a "port 3000 already in use" failure, stop your local `pnpm dev` first.

**Both must be reached via the literal hostname `localhost`, never
`127.0.0.1`.** Auth cookies are set for the `localhost` hostname
(`nway-api/.env.test`'s `ORIGIN=http://localhost:3000`); a browser will not
send a `localhost`-scoped cookie to a request made against `127.0.0.1`, even
though it's the same machine and the same port. If a spec's requests come
back unauthenticated for no obvious reason, check this first.

Backend infra (Postgres, RabbitMQ, Keycloak, Mailhog) is started via
`nway-api`'s own `pnpm containers:dev`, the first step of `pnpm e2e:prepare`
— idempotent, so it's safe if those containers are already running from
local dev.

## DB isolation

`nway-api/.env.test` sets `DB_SCHEMA=test` inside the same `nway_db`
Postgres instance used for local dev. This schema is not touched by any
existing backend test (unit tests hand-mock every repository — see
`nway-api/CLAUDE.md`'s Testing section), so the E2E suite owns it outright.

`pnpm e2e:prepare` (`nway-api/package.json`) resets the schema
(`pnpm e2e:reset-schema` — drops and recreates it, so every run starts
clean), waits for Postgres, runs migrations, and runs `pnpm e2e:seed` (see
below) **once per test run**, all before the app boots. It does **not**
reset between individual tests — re-seeding a full baseline per test is
expensive, and unnecessary if specs isolate themselves correctly (see
below). The per-run reset matters beyond hygiene: `e2e-seed.ts`'s
idempotency check (skip an establishment already found by slug) does not
recover that establishment's catalog ids from the DB — it assumes a
pre-existing establishment was already fully seeded by a prior run of the
same script version. Resetting first keeps that branch a rare safety net
instead of the common path.

## Test data strategy

Three layers, split by "is this the thing under test":

1. **DB-direct baseline seed** — `nway-api/scripts/e2e-seed.ts` (`pnpm e2e:seed` in `nway-api`, run as part of `pnpm e2e:prepare`, after `pnpm e2e:reset-schema` and migrations, before the app boots). Boots a Nest application context and creates four establishments and three customers:
   - **Establishment A** and **Establishment B** — each with a working collaborator login; two plain products (`productId`/`secondProductId`); one active-promotion product and one lapsed-promotion product (`promoActiveProductId`/`promoExpiredProductId` — see the promotion-price-drift callout below); two delivery-price radius tiers (5km/10km, nothing beyond — see `deliveryPriceTiers`); one active + one inactive payment method (`activePaymentMethodId`/`inactivePaymentMethodId`); the system + final statuses every establishment needs to create/finalize orders at all (`finalStatusId`); and one extra non-final, non-cancellable custom status (`nonCancellableStatusId`).
   - Establishment A also has a **second collaborator** (`secondCollaboratorEmail`, storage state `AUTH_STATE.establishmentASecond`), for flows about two people working on the same data (e.g. `product-edit-lock.spec.ts`). Its email must also be listed in `nway-api/scripts/e2e-reset-keycloak.ts`.
   - **Establishment C** — the same catalog shape as A/B, but never shared with any other spec: reserved for `suspension-cascade-cancels-orders.spec.ts`, which cascades over its *entire* active-order set.
   - **Establishment D** — same shape again, reserved for `self-deactivation-order-cascade.spec.ts`, since that endpoint permanently deactivates the establishment.
   - **Customer 1** — a default address matching both establishments' own postal code (~0km), for specs that need delivery to actually be available.
   - **Customer 2** — a default address ~360km away (a different state), always beyond every seeded delivery-price tier — used by the freight "no coverage" boundary case. Otherwise only used for authorization checks that don't depend on its address.
   - **Customer 3** — no address at all, for first-order checkout, where freight is quoted from the postal code typed into the form.

   It deliberately reuses `EstablishmentDataBuilder`/`ProductDataBuilder` (the same construction helpers the backend's own unit tests use) and the real `RegisterCollaboratorService`/`AuthService` for credential provisioning, but bypasses `RegisterEstablishmentUseCase`/`RegisterCustomerUseCase` themselves — those call live external services (CNPJ lookup, postal-code lookup, email verification) that have no place in deterministic seeding. It also replicates the system+final status creation `RegisterEstablishmentUseCase` normally does in its own `uow.do` block — without them, `create-order.usecase.ts` can't find a default status and no order can ever be created.

   **Promotion price-drift, revised**: the original design tried to watch a promotion expire mid-test via the admin product-update endpoint. That endpoint requires a real image upload (`UpdateProductDto`/`CreateProductDto` both mandate a non-empty `images` array via multipart), which rules out mutating a promotion from a spec at a precise moment. `computeActivePromotion` also compares at UTC **day** granularity, not exact timestamps, so sub-day "drift" isn't actually part of the rule to begin with. The seed instead fixes two products at seed time — one with a currently-active promotion window, one whose window already lapsed — and the spec asserts both the cart display and the order charge agree, independently, for each. See `promotion-price-drift.spec.ts`'s own docstring.

   **Not seeded here**: categories (none of the prioritized flows browse the storefront by category — specs navigate straight to a known `productId`'s page). Extend `e2e-seed.ts` if a future flow needs one.

2. **API-driven per-test setup** — for cart contents, ad hoc addresses, and pre-existing orders, use Playwright's `request` fixture (pre-authenticated via `storageState`) to call the real endpoints in a `beforeEach`, rather than the UI. This keeps a checkout spec's setup from silently re-testing "does add-to-cart work."

3. **UI only for the behavior actually under test** — e.g. a checkout spec fills the address/payment UI and submits, but builds the cart via API first.

## Auth strategy

Three realms, each with a real HTTP login endpoint:

| storageState file | realm | login endpoint | credentials source |
|---|---|---|---|
| `establishment-a.json` | collaborator | `POST /v1/collaborator/login` | `baseline.json` (`e2e-seed.ts`) |
| `establishment-b.json` | collaborator | `POST /v1/collaborator/login` | `baseline.json` |
| `establishment-c.json` | collaborator | `POST /v1/collaborator/login` | `baseline.json` — suspension-cascade spec only |
| `establishment-d.json` | collaborator | `POST /v1/collaborator/login` | `baseline.json` — self-deactivation spec only |
| `customer-1.json` | customer | `POST /v1/customer/login` | `baseline.json` |
| `customer-2.json` | customer | `POST /v1/customer/login` | `baseline.json` |
| `super-admin.json` | super-admin (Keycloak) | `POST /v1/super-admin/login` | `nway-api/.env.test`'s `KEYCLOACK_ADMIN_USER_LOGIN`/`PASSWORD` — a bootstrap admin Keycloak itself provisions, not something `e2e-seed.ts` creates |

`auth.setup.ts` logs in via `request.newContext()` for each identity and
saves `storageState`. A spec's Playwright project declares
`dependencies: ['setup']` and `use: { storageState: AUTH_STATE.<name> }`
(from `e2e/fixtures/baseline.ts`) to start already authenticated.

**Most cross-tenant tests need only one live authenticated context** — the
attacker — plus a known victim resource id from `baseline.json`. Only open a
second context when the victim resource must be created fresh mid-test:

```ts
const asEstablishmentA = await request.newContext({
  storageState: AUTH_STATE.establishmentA,
});
// ...create the fixture the attack will target...
await asEstablishmentA.dispose();
```

Don't reach for two logged-in **browser pages** when one API context for
setup is enough.

**Token expiry:** `nway-api/.env.test` sets a 5-minute access-token
lifetime. The frontend's `api.ts` already refreshes transparently on a 401
(see `nway/CLAUDE.md`), but a `storageState` captured via direct API login
does not carry that refresh behavior automatically inside a raw
`APIRequestContext` — if a long-running spec starts seeing 401s, re-run
`auth.setup.ts` rather than assuming the endpoint is broken.

## Prioritization rule for new specs

Classify a candidate E2E test against `nway/CLAUDE.md`'s four tiers before
writing it. If it doesn't clear at least **Alta**, prefer not writing it, or
write only a minimal happy-path check.
