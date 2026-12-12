import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig } from "vite-plus";

const ignore = ["**/dist/**", "**/.tinynext/**", "**/*.md", "compare/**"];

export default defineConfig({
  fmt: { printWidth: 100, sortImports: true, ignorePatterns: ignore },
  lint: {
    jsPlugins: [
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
      // The React Compiler's rules, which Next's lint has on.
      { name: "react-compiler", specifier: "eslint-plugin-react-hooks" },
    ],
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: ignore,
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "react/forbid-dom-props": "off",
      ...Object.fromEntries(
        Object.entries(reactHooks.configs.flat.recommended.rules).map(([rule, level]) => [
          rule.replace("react-hooks/", "react-compiler/"),
          level,
        ]),
      ),
    },
  },
  test: { include: ["packages/*/test/*.test.ts", "demo/test/*.test.{ts,tsx}"] },
});
