import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end checks run against the production build (pnpm build first).
 * Run: pnpm test:e2e
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: [["list"]],
  // Reduced motion so accessibility checks see the final state, not text mid-fade.
  use: { baseURL: "http://localhost:3100", reducedMotion: "reduce" },
  webServer: { command: "pnpm start -p 3100", url: "http://localhost:3100", reuseExistingServer: true, timeout: 60_000 },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
