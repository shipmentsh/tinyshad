import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "test",
  testMatch: "*.spec.ts",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://localhost:4390" },
  webServer: {
    command: "vp preview --port 4390 --strictPort",
    url: "http://localhost:4390",
    reuseExistingServer: true,
  },
});
