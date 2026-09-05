# E2E (Playwright)

Full mechanics behind the `## Testing` section in `nway/CLAUDE.md`. Read this
before writing a new spec.

## Layout

Specs are **colocated** with the route they exercise, not centralized here —
`<route-folder>/__tests__/e2e/<name>.spec.ts`, mirroring `nway-api`'s
`<file-under-test>/__tests__/unit/<name>.spec.ts` convention. This `e2e/`
folder holds only shared support code every spec can import:

- `global-setup.ts` — starts backend infra, runs migrations, seeds baseline data. Runs once per test run.
- `auth.setup.ts` — a Playwright **setup project** that logs in via real HTTP calls for each realm/tenant and saves `storageState`. Runs after `global-setup.ts`, before every other project.
- `fixtures/baseline.ts` — typed accessors for the seeded baseline (`readBaseline()`) and each realm's `storageState` path (`AUTH_STATE`).
- `.auth/` — generated `storageState` JSON + `baseline.json`. Gitignored, regenerated every run.

## Running both apps

`playwright.config.ts`'s `webServer` array starts both apps:

- `nway-api`, via `.env.test` (port `3334`), using its existing `pnpm start` — no changes needed there.
- `nway`, via `pnpm dev`, with `NEXT_PUBLIC_API_BASE_URL` pointed at the test-mode API.

**Both must be reached via the literal hostname `localhost`, never
`127.0.0.1`.** Auth cookies are set for the `localhost` hostname
(`nway-api/.env.test`'s `ORIGIN=http://localhost:3000`); a browser will not
send a `localhost`-scoped cookie to a request made against `127.0.0.1`, even
though it's the same machine and the same port. If a spec's requests come
back unauthenticated for no obvious reason, check this first.

Backend infra (Postgres, RabbitMQ, Keycloak, Mailhog) is started via
`nway-api`'s own `pnpm containers:dev` from `global-setup.ts` — idempotent,
so it's safe if those containers are already running from local dev.

## DB isolation

`nway-api/.env.test` sets `DB_SCHEMA=test` inside the same `nway_db`
Postgres instance used for local dev. This schema is not touched by any
existing backend test (unit tests hand-mock every repository — see
`nway-api/CLAUDE.md`'s Testing section), so the E2E suite owns it outright.

`global-setup.ts` runs migrations against this schema and then runs
`pnpm e2e:seed` (see below) once per test run. It does **not** reset the
schema between individual tests — re-seeding a full baseline is expensive,
and unnecessary if specs isolate themselves correctly (see below).

## Test data strategy

Three layers, split by "is this the thing under test":

1. **DB-direct baseline seed** — `nway-api/scripts/e2e-seed.ts` (`pnpm e2e:seed` in `nway-api`). Boots a Nest application context and creates, idempotently (by slug/email — safe to re-run):
   - **Establishment A** and **Establishment B**, each with a working collaborator login.
   - **Customer 1** and **Customer 2**, each with a working login and one default address.

   It deliberately reuses `EstablishmentDataBuilder` (the same construction helper the backend's own unit tests use) and the real `RegisterCollaboratorService`/`AuthService` for credential provisioning, but bypasses `RegisterEstablishmentUseCase`/`RegisterCustomerUseCase` themselves — those call live external services (CNPJ lookup, postal-code lookup, email verification) that have no place in deterministic seeding.

   **This is intentionally a minimal baseline** — no products, delivery-price tiers, payment methods, extra order statuses, or promotions yet. Extend `e2e-seed.ts` with whatever a flow needs when you actually write that flow's spec (see the "Location" note against each flow in the E2E plan for which spec will need what). Keep additions idempotent, the same way the existing entries are.

2. **API-driven per-test setup** — for cart contents, ad hoc addresses, and pre-existing orders, use Playwright's `request` fixture (pre-authenticated via `storageState`) to call the real endpoints in a `beforeEach`, rather than the UI. This keeps a checkout spec's setup from silently re-testing "does add-to-cart work."

3. **UI only for the behavior actually under test** — e.g. a checkout spec fills the address/payment UI and submits, but builds the cart via API first.

## Auth strategy

Three realms, each with a real HTTP login endpoint:

| storageState file | realm | login endpoint | credentials source |
|---|---|---|---|
| `establishment-a.json` | collaborator | `POST /v1/collaborator/login` | `baseline.json` (`e2e-seed.ts`) |
| `establishment-b.json` | collaborator | `POST /v1/collaborator/login` | `baseline.json` |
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
