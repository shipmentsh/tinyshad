import path from "node:path";

import { copy } from "./copy.ts";
import { stop } from "./io.ts";
import type { Part } from "./parts.ts";

/** What a part brings that it doesn't import, as shadcn's do. */
const brings: Record<string, string> = { "code-block": "lib/highlighter" };

/**
 * The files for these parts and the parts they import, and the packages they use. `keepIcons`
 * leaves out icons.tsx, for a site with its own.
 */
/** The package an import is from: react-dom for react-dom/client. */
export const packageOf = (from: string) => /^(@[^/]+\/)?[^/]+/.exec(from)?.[0] ?? from;

/** The packages a file imports. */
export const packagesIn = (text: string) =>
  new Set(
    [...text.matchAll(/ from "([^"]+)"/g)]
      .map(([, from = ""]) => from)
      .filter((from) => !from.startsWith("."))
      .map(packageOf),
  );

export const collect = (parts: Map<string, Part>, names: Iterable<string>, keepIcons: boolean) => {
  const files = new Map<string, string>();
  const packages = new Set<string>();
  const add = (name: string) => {
    if (name === "icons" && keepIcons) return;
    const { file, text } = parts.get(name) ?? stop(copy.errors.noPart(name));
    if (files.has(file)) return;
    files.set(file, text);
    if (brings[name]) add(brings[name]);
    for (const [, from = ""] of text.matchAll(/ from "([^"]+)"/g))
      if (from.startsWith(".")) add(path.posix.join(path.posix.dirname(file), from));
      else packages.add(packageOf(from));
  };
  for (const name of names) add(name.replace(/(?<=[a-z])(?=[A-Z])/g, "-").toLowerCase());
  return { files, packages };
};

/** `tinyshad add button dialog`, or every part, and the theme. */
export const add = (parts: Map<string, Part>, names: string[], keepIcons: boolean) =>
  collect(parts, [...(names.length ? names : parts.keys()), "theme.css"], keepIcons);
