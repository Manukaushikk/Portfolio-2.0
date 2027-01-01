import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  // Reduced motion keeps most tests free of WebGL. The motion tests turn it back on.
  use: { ...devices["Desktop Chrome"], baseURL: "http://127.0.0.1:4173", contextOptions: { reducedMotion: "reduce" } },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4173",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
