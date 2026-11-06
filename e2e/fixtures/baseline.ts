import { readFileSync } from 'node:fs';
import path from 'node:path';

// Kept in sync with playwright.config.ts / auth.setup.ts by hand — there's
// no single source of truth to import from without circular config loading.
//
// Trailing slash matters: every request.newContext({ baseURL: API_BASE_URL })
// consumer calls e.g. api.get('v1/x') (no leading slash) so the path is
// appended to this base rather than resolved as absolute-from-origin per
// the WHATWG URL algorithm (`new URL('v1/x', '.../api/')` ==
// '.../api/v1/x', but without the trailing slash here it'd resolve to
// 'http://host/v1/x', dropping '/api' entirely).
export const API_BASE_URL = 'http://localhost:3334/api/';

// Typed accessor for the baseline fixture written by nway-api's
// `pnpm e2e:seed` (see e2e/global-setup.ts and e2e/README.md). Import this
// from any colocated spec instead of reading/parsing the JSON file
// directly, so the shape only needs updating in one place as
// nway-api/scripts/e2e-seed.ts grows.
type EstablishmentBaseline = {
  id: string;
  slug: string;
  collaboratorEmail: string;
  secondCollaboratorEmail?: string;
  productId?: string;
  secondProductId?: string;
  promoActiveProductId?: string;
  promoExpiredProductId?: string;
  activePaymentMethodId?: string;
  inactivePaymentMethodId?: string;
  nonCancellableStatusId?: string;
  finalStatusId?: string;
  deliveryPriceId?: string;
};

export type Baseline = {
  password: string;
  deliveryPriceTiers: { radiusKm: number; price: number }[];
  establishments: Record<'a' | 'b' | 'c' | 'd', EstablishmentBaseline>;
  customers: Record<
    '1' | '2' | '3',
    { id: string; email: string; addressId: string | null }
  >;
};

export function readBaseline(): Baseline {
  const baselinePath = path.join(__dirname, '../.auth/baseline.json');
  return JSON.parse(readFileSync(baselinePath, 'utf-8'));
}

export const AUTH_STATE = {
  establishmentA: path.join(__dirname, '../.auth/establishment-a.json'),
  // Another collaborator of establishment A, for two-people-same-data flows.
  establishmentASecond: path.join(
    __dirname,
    '../.auth/establishment-a-second.json',
  ),
  establishmentB: path.join(__dirname, '../.auth/establishment-b.json'),
  establishmentC: path.join(__dirname, '../.auth/establishment-c.json'),
  establishmentD: path.join(__dirname, '../.auth/establishment-d.json'),
  customer1: path.join(__dirname, '../.auth/customer-1.json'),
  customer2: path.join(__dirname, '../.auth/customer-2.json'),
  customer3: path.join(__dirname, '../.auth/customer-3.json'),
  superAdmin: path.join(__dirname, '../.auth/super-admin.json'),
} as const;
