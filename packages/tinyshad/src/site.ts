import fs from "node:fs";
import path from "node:path";

import { copy } from "./copy.ts";
import { read, say, stop } from "./io.ts";

const TAILWIND = /@import\s+(url\(\s*)?["']?tailwindcss(?=["')/])[^;]*;/g;
const FOLDERS = ["components/ui", "src/components/ui"];

/** A stylesheet without its comments, with everything else where it was. */
const bare = (file: string) =>
  read(file).replace(/\/\*[\s\S]*?\*\//g, (comment) => " ".repeat(comment.length));

/** The stylesheet that imports Tailwind, and whether one imports the theme already. */
const stylesheet = (css: string | undefined) => {
  if (css && !fs.existsSync(css)) stop(copy.errors.noFile(css));
  const all = fs.globSync("**/*.css", {
    exclude: (file) => /(^|[\\/])(node_modules|dist|\..+)$/.test(file),
  });
  const files = css ? [css, ...all] : all;
  const hasTheme = files.some((file) => /@import[^;]*\bui\/theme\.css/.test(bare(file)));
  const found = css ? [css] : all.filter((file) => bare(file).match(TAILWIND));
  const styles = found[0];
  if (!hasTheme) {
    if (!styles) stop(copy.errors.noTailwind);
    const imports = bare(styles!).match(TAILWIND);
    if (!imports) stop(copy.errors.notTailwind(styles!));
    if (imports!.some((line) => /\bprefix\(/.test(line))) stop(copy.errors.prefix(styles!));
    if (found[1]) stop(copy.errors.manyStylesheets(found));
  }
  return { styles, hasTheme };
};

/** The folder the parts go in: where they are already, or components/ui in src/ if there is one. */
const partsFolder = () =>
  FOLDERS.find((folder) => fs.existsSync(path.join(folder, "tinyshad.json"))) ??
  FOLDERS[Number(fs.existsSync("src"))]!;

export type Site = ReturnType<typeof readSite>;

/** The site in this folder: its packages, framework, stylesheet and parts folder. */
export const readSite = (css: string | undefined) => {
  if (!fs.existsSync("package.json")) stop(copy.errors.notSite);
  const { dependencies, devDependencies } = JSON.parse(read("package.json"));
  const packages = { ...dependencies, ...devDependencies };
  const folder = partsFolder();
  return {
    /** What's installed, with what every site has. */
    installed: { ...packages, react: "", "react-dom": "", next: "" } as Record<string, string>,
    isNext: ["next", "vinext", "tinynext"].some((name) => name in packages),
    ...stylesheet(css),
    folder,
    icons: read(path.join(folder, "icons.tsx")),
  };
};

/** Whether a file of the site's own code imports a package. */
export const imports = (name: string) => {
  const from = new RegExp(`["']${name.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}(/[^"']*)?["']`);
  return fs
    .globSync("**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs,mdx}", {
      exclude: (file) => /(^|[\\/])(node_modules|dist|\..+)$/.test(file),
    })
    .some((file) => from.test(read(file)));
};

/** Imports theme.css right after Tailwind's import. */
export const importTheme = ({ styles, folder }: Site) => {
  if (!styles) return;
  const last = [...bare(styles).matchAll(TAILWIND)].at(-1);
  const end = last ? last.index + last[0].length : 0;
  const theme = path
    .relative(path.dirname(styles), path.join(folder, "theme.css"))
    .replaceAll("\\", "/");
  const line = `\n@import "${theme.replace(/^(?!\.)/, "./")}";`;
  fs.writeFileSync(styles, read(styles).slice(0, end) + line + read(styles).slice(end));
  say(copy.changed(styles));
};
