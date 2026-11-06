import { test as setup, request } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { readBaseline } from './fixtures/baseline';

// Trailing slash matters: request.newContext({ baseURL }) resolves paths
// via the WHATWG URL algorithm, which drops baseURL's own path entirely
// when it has no trailing slash (`new URL('v1/x', '.../api')` ==
// 'http://host/v1/x', not '.../api/v1/x'). Paired with the relative
// (no leading slash) loginPath below.
const API_BASE_URL = 'http://localhost:3334/api/';
const AUTH_DIR = path.join(__dirname, '.auth');

// Keycloak's own bootstrap admin user (see nway-api's .env.test /
// docker-compose.yaml) — not something e2e-seed.ts provisions.
function readSuperAdminCredentials(): { email: string; password: string } {
  const envPath = path.join(__dirname, '../../nway-api/.env.test');
  const env = readFileSync(envPath, 'utf-8');

  const match = (key: string) => {
    const line = env.split('\n').find((l) => l.startsWith(`${key}=`));
    if (!line) throw new Error(`Missing ${key} in nway-api/.env.test`);
    return line.slice(key.length + 1).trim();
  };

  return {
    email: match('KEYCLOACK_ADMIN_USER_LOGIN'),
    password: match('KEYCLOACK_ADMIN_USER_PASSWORD'),
  };
}

async function loginAndSaveState(
  loginPath: string,
  credentials: { email: string; password: string },
  storageStatePath: string,
) {
  const apiContext = await request.newContext({ baseURL: API_BASE_URL });

  const response = await apiContext.post(loginPath, {
    data: { email: credentials.email, password: credentials.password },
  });

  if (!response.ok()) {
    throw new Error(
      `Login failed for ${credentials.email} at ${loginPath}: ${response.status()} ${await response.text()}`,
    );
  }

  await apiContext.storageState({ path: storageStatePath });
  await apiContext.dispose();
}

setup('authenticate establishment A', async () => {
  const baseline = readBaseline();
  await loginAndSaveState(
    'v1/collaborator/login',
    {
      email: baseline.establishments.a.collaboratorEmail,
      password: baseline.password,
    },
    path.join(AUTH_DIR, 'establishment-a.json'),
  );
});

setup('authenticate establishment A second collaborator', async () => {
  const baseline = readBaseline();
  const email = baseline.establishments.a.secondCollaboratorEmail;
  if (!email) throw new Error('Baseline has no second collaborator for A');

  await loginAndSaveState(
    'v1/collaborator/login',
    { email, password: baseline.password },
    path.join(AUTH_DIR, 'establishment-a-second.json'),
  );
});

setup('authenticate establishment B', async () => {
  const baseline = readBaseline();
  await loginAndSaveState(
    'v1/collaborator/login',
    {
      email: baseline.establishments.b.collaboratorEmail,
      password: baseline.password,
    },
    path.join(AUTH_DIR, 'establishment-b.json'),
  );
});

setup('authenticate establishment C', async () => {
  const baseline = readBaseline();
  await loginAndSaveState(
    'v1/collaborator/login',
    {
      email: baseline.establishments.c.collaboratorEmail,
      password: baseline.password,
    },
    path.join(AUTH_DIR, 'establishment-c.json'),
  );
});

setup('authenticate establishment D', async () => {
  const baseline = readBaseline();
  await loginAndSaveState(
    'v1/collaborator/login',
    {
      email: baseline.establishments.d.collaboratorEmail,
      password: baseline.password,
    },
    path.join(AUTH_DIR, 'establishment-d.json'),
  );
});

setup('authenticate customer 1', async () => {
  const baseline = readBaseline();
  await loginAndSaveState(
    'v1/customer/login',
    { email: baseline.customers['1'].email, password: baseline.password },
    path.join(AUTH_DIR, 'customer-1.json'),
  );
});

setup('authenticate customer 2', async () => {
  const baseline = readBaseline();
  await loginAndSaveState(
    'v1/customer/login',
    { email: baseline.customers['2'].email, password: baseline.password },
    path.join(AUTH_DIR, 'customer-2.json'),
  );
});

setup('authenticate customer 3', async () => {
  const baseline = readBaseline();
  await loginAndSaveState(
    'v1/customer/login',
    { email: baseline.customers['3'].email, password: baseline.password },
    path.join(AUTH_DIR, 'customer-3.json'),
  );
});

setup('authenticate super admin', async () => {
  const credentials = readSuperAdminCredentials();
  await loginAndSaveState(
    'v1/super-admin/login',
    credentials,
    path.join(AUTH_DIR, 'super-admin.json'),
  );
});
