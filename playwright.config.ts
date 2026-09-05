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
  globalSetup: './e2e/global-setup.ts',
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
      command:
        'npx dotenv-cli -e ../nway-api/.env.test -- pnpm --dir ../nway-api start',
      url: API_BASE_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: 'pnpm dev',
      url: BASE_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
      env: {
        NEXT_PUBLIC_API_BASE_URL: API_BASE_URL,
      },
    },
  ],
});
