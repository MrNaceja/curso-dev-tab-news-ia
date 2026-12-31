import { execSync, spawn } from "node:child_process";

process.loadEnvFile(".env.development");

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

let server;

async function waitForServer() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`Server exited early with code ${server.exitCode}`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`Server did not start within ${STARTUP_TIMEOUT_MS}ms`);
}

export async function setup({ provide }) {
  execSync("npm run build", { stdio: "inherit" });

  // detached: the server gets its own process group, so teardown can kill
  // it together with any child processes.
  server = spawn("npm", ["run", "start", "--", "--port", String(PORT)], {
    stdio: "inherit",
    detached: true,
  });

  await waitForServer();
  provide("baseUrl", BASE_URL);
}

export async function teardown() {
  if (server?.pid && server.exitCode === null) {
    process.kill(-server.pid, "SIGTERM");
  }
}
