import { defineConfig, devices } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';
const API_BASE_URL = 'http://localhost:3334/api';

// Both apps must be reached via the literal hostname `localhost` (never
// 127.0.0.1) — auth cookies are set for `localhost` and the browser won't
// send them across a hostname mismatch, even when the port differs. See
// e2e/README.md for the full explanation.
export default defineConfig({
  testDir: '.',
  testMatch: '**/__tests__/e2e/**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html', { outputFolder: 'e2e/.report' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
  ],
  webServer: [
    {
      // Everything the app needs before it's safe to boot — containers,
      // a Postgres readiness wait, a full schema reset, migrations, and
      // the baseline seed — runs to completion *before* `nest start`.
      // This can't live in Playwright's `globalSetup` instead: Playwright
      // starts `webServer` first and only runs `globalSetup` once the
      // server already answers its health check. An earlier version put
      // this logic in globalSetup, which meant the app booted against
      // whatever the `test` schema happened to contain, then had that
      // schema dropped and rebuilt underneath it mid-run — a background
      // cron job (ExpireEstablishmentSuspensionsJob) hit a table that
      // existed without a column migrations hadn't gotten to yet.
      command:
        'pnpm --dir ../nway-api e2e:prepare && pnpm --dir ../nway-api e2e:start',
      url: API_BASE_URL,
      // Safe to reuse locally: .env.test's PORT (3334) never collides
      // with .env.development's PORT (3333), so an already-running normal
      // dev backend never gets mistaken for this one. Re-running e2e:prepare
      // against an already-running instance would only happen if that
      // instance is itself a leftover from a prior E2E run.
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
    {
      command: 'pnpm dev',
      url: BASE_URL,
      // Never reuse an existing server here, even locally: a frontend dev
      // server started the normal way (`.env.development`) binds the same
      // port 3000 but points at the dev backend on 3333, not the test
      // backend on 3334 below. Reusing it would silently run specs
      // against the wrong API. Failing to bind port 3000 (because a dev
      // server is already running) is a much clearer failure than that.
      reuseExistingServer: false,
      timeout: 60_000,
      env: {
        NEXT_PUBLIC_API_BASE_URL: API_BASE_URL,
      },
    },
  ],
});
