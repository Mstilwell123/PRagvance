import { defineConfig, devices } from "@playwright/test";

const port = 3456;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: `npx next start --port ${port}`,
    port,
    timeout: 120_000,
    reuseExistingServer: false,
    env: {
      ADMIN_TOKEN: "test-admin-token",
      ATTRIBUTION_FIXTURE: "1",
      PLAYWRIGHT: "1",
    },
  },
});
