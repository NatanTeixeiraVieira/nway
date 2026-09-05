import { readFileSync } from 'node:fs';
import path from 'node:path';

// Typed accessor for the baseline fixture written by nway-api's
// `pnpm e2e:seed` (see e2e/global-setup.ts and e2e/README.md). Import this
// from any colocated spec instead of reading/parsing the JSON file
// directly, so the shape only needs updating in one place as
// nway-api/scripts/e2e-seed.ts grows.
export type Baseline = {
  password: string;
  establishments: {
    a: { id: string; slug: string; collaboratorEmail: string };
    b: { id: string; slug: string; collaboratorEmail: string };
  };
  customers: Record<
    '1' | '2',
    { id: string; email: string; addressId: string | null }
  >;
};

export function readBaseline(): Baseline {
  const baselinePath = path.join(__dirname, '../.auth/baseline.json');
  return JSON.parse(readFileSync(baselinePath, 'utf-8'));
}

export const AUTH_STATE = {
  establishmentA: path.join(__dirname, '../.auth/establishment-a.json'),
  establishmentB: path.join(__dirname, '../.auth/establishment-b.json'),
  customer1: path.join(__dirname, '../.auth/customer-1.json'),
  customer2: path.join(__dirname, '../.auth/customer-2.json'),
  superAdmin: path.join(__dirname, '../.auth/super-admin.json'),
} as const;
