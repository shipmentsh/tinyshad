import path from "node:path";

import { collect } from "./add.ts";
import { copy } from "./copy.ts";
import { say, stop } from "./io.ts";
import type { Part } from "./parts.ts";

/** `tinyshad icons lucide`: icons.tsx from that set, unless the site has its own. */
export const icons = (
  name = "",
  {
    parts,
    sets,
    folder,
    keepIcons,
  }: {
    parts: Map<string, Part>;
    sets: Map<string, Part>;
    folder: string;
    keepIcons: boolean;
  },
) => {
  const chosen = sets.get(name) ?? stop(copy.errors.noSet([...sets.keys()]));
  parts.set("icons", { ...chosen, file: "icons.tsx" });
  if (keepIcons) say(copy.kept(path.join(folder, "icons.tsx")));
  return collect(parts, ["icons"], keepIcons);
};
