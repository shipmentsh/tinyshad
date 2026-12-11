import { defineConfig } from "vite-plus";

const ignore = ["**/dist/**", "**/*.md", "compare/**"];

export default defineConfig({
  fmt: { printWidth: 100, sortImports: true, ignorePatterns: ignore },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: ignore,
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "react/forbid-dom-props": "off",
    },
  },
  test: { include: ["packages/*/test/*.test.ts", "demo/test/*.test.{ts,tsx}"] },
});
