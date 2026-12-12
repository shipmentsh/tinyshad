import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "test",
  testMatch: "*.spec.ts",
  fullyParallel: true,
  reporter: "list",
  projects: [
    { name: "react", use: { baseURL: "http://localhost:4390" } },
    // The same page as a tinynext site, on Preact.
    {
      name: "tinynext",
      testMatch: "browser.spec.ts",
      use: { baseURL: "http://localhost:4391" },
    },
  ],
  webServer: [
    {
      command: "vp preview --port 4390 --strictPort",
      url: "http://localhost:4390",
      reuseExistingServer: true,
    },
    {
      command: "vp preview --port 4391 --strictPort",
      cwd: "tinynext",
      url: "http://localhost:4391",
      reuseExistingServer: true,
    },
  ],
});
