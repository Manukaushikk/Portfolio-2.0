import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  use: { ...devices["Desktop Chrome"], baseURL: "http://127.0.0.1:4173" },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4173",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
    env: {
      VITE_EMAILJS_SERVICE_ID: "service_playwright",
      VITE_EMAILJS_TEMPLATE_ID: "template_playwright",
      VITE_EMAILJS_PUBLIC_KEY: "public_playwright",
    },
  },
});
