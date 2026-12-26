import { defineConfig, devices } from "@playwright/test";

const reuseExistingServer = process.env.PLAYWRIGHT_REUSE_SERVER === "1";
const productionServerMode = process.env.PLAYWRIGHT_SERVER_MODE === "production";
const diagnosticsDirectory = `test-results/${productionServerMode ? "release" : "default"}`;
const localApiOrigin =
  process.env.NEXT_PUBLIC_API_URL?.trim() ||
  (productionServerMode ? "https://api.fermatmind.com" : "http://127.0.0.1:8000");

process.env.NEXT_PUBLIC_API_URL = localApiOrigin;
if (!process.env.NEXT_PUBLIC_SITE_URL?.trim()) {
  process.env.NEXT_PUBLIC_SITE_URL = "https://fermatmind.com";
}

export default defineConfig({
  testDir: "./tests/e2e",
  testIgnore: ["**/visual/**"],
  timeout: 120000,
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  outputDir: diagnosticsDirectory,
  reporter: [
    ["list"],
    ["json", { outputFile: `${diagnosticsDirectory}/results.json` }],
  ],
  use: {
    baseURL: "http://127.0.0.1:3000",
    colorScheme: "light",
    locale: "en-US",
    timezoneId: "UTC",
    trace: "retain-on-failure",
  },
  webServer: {
    command: productionServerMode
      ? "node scripts/testing/playwright-build.mjs && HOSTNAME=127.0.0.1 PORT=3000 node .next/standalone/server.js"
      : "pnpm exec next dev -p 3000 -H 127.0.0.1",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: productionServerMode ? false : reuseExistingServer,
    timeout: productionServerMode ? 600000 : 180000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
