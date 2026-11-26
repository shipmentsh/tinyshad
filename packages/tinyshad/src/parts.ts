import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type Part = { file: string; text: string };

/** The parts: beside dist/ in the package, at the root in the repository. */
const packed = fileURLToPath(new URL("../ui", import.meta.url));
const UI = fs.existsSync(packed) ? packed : fileURLToPath(new URL("../../../ui", import.meta.url));

/** A folder's files by name, without .ts or .tsx, and the helpers in lib/ as lib/cn. */
const list = (folder: string, lib = "") =>
  new Map(
    fs
      .readdirSync(path.join(folder, lib), { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map(({ name }): [string, Part] => [
        path.posix.join(lib, name.replace(/\.tsx?$/, "")),
        {
          file: path.posix.join(lib, name),
          text: fs.readFileSync(path.join(folder, lib, name), "utf8"),
        },
      ]),
  );

/** The package that a set of icons is from. */
const source = (text: string) => /from ["']([^"']+)["']/.exec(text)?.[1];

/** Each set's icons.tsx: tabler's in ui/, the others in ui/icons/. */
export const iconSets = () =>
  new Map([["tabler", list(UI).get("icons")!], ...list(path.join(UI, "icons"))]);

/** The set a site's icons.tsx is, unless it's one of its own. */
export const setOf = (icons: string, sets: Map<string, Part>) =>
  [...sets.values()].find(({ text }) => source(text) === source(icons));

/** The parts for a site: Next's Link in a Next site, and its icons in the set it has. */
export const partsFor = (isNext: boolean, set: Part | undefined) => {
  const parts = new Map([...list(UI), ...list(UI, "lib")]);
  if (isNext) for (const [name, part] of list(path.join(UI, "next"))) parts.set(name, part);
  if (set) parts.set("icons", { ...set, file: "icons.tsx" });
  return parts;
};
