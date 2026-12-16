import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { rolldownOptions: { input: ["index.html", "cases.html"] } },
  run: {
    tasks: {
      "test:e2e": {
        command: "playwright test",
        dependsOn: ["build", "tinyshad-demo-tinynext#build"],
        cache: false,
      },
    },
  },
});
