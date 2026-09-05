import { execSync } from 'node:child_process';
import { Socket } from 'node:net';

const DB_HOST = 'localhost';
const DB_PORT = 5432;

function waitForPort(host: string, port: number, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;

  return new Promise<void>((resolve, reject) => {
    const attempt = () => {
      const socket = new Socket();

      const onError = () => {
        socket.destroy();
        if (Date.now() > deadline) {
          reject(new Error(`Timed out waiting for ${host}:${port}`));
          return;
        }
        setTimeout(attempt, 500);
      };

      socket.once('error', onError);
      socket.connect(port, host, () => {
        socket.end();
        resolve();
      });
    };

    attempt();
  });
}

// Runs once before the whole suite (see playwright.config.ts's
// `globalSetup`). Brings up the backend's infra and baseline fixtures so
// every spec can assume a known-good starting state — see e2e/README.md
// for the full test-data strategy this implements.
export default async function globalSetup() {
  const run = (command: string) => {
    console.log(`[global-setup] ${command}`);
    execSync(command, { cwd: '../nway-api', stdio: 'inherit' });
  };

  // Idempotent: `docker compose up -d` is a no-op if containers are already
  // running.
  run('pnpm containers:dev');

  console.log(`[global-setup] waiting for Postgres at ${DB_HOST}:${DB_PORT}`);
  await waitForPort(DB_HOST, DB_PORT);

  run('pnpm migration-run:test');
  run('pnpm e2e:seed');
}
