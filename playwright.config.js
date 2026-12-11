// Tests navigateur du site : `npm test`
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: "http://localhost:8765" },
  webServer: {
    command: "npm run serve",
    url: "http://localhost:8765/index.html",
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "ordinateur", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { ...devices["Desktop Chrome"], viewport: { width: 375, height: 812 } } },
    { name: "iphone", use: { ...devices["iPhone 13"] } }, // moteur WebKit = Safari
  ],
});
