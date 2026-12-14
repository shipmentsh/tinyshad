import fs from "node:fs";
import path from "node:path";

import { copy } from "./copy.ts";
import { stop } from "./io.ts";
import type { Part } from "./parts.ts";

/** What only parts use: their client halves, the pieces they share and lib/. */
const HELPERS = /-client$|^(icons|layer|link|or-link|popup)$|\//;

/** The parts to pick from, as `tinyshad add` takes them. */
export const pickable = (parts: Map<string, Part>) =>
  [...parts]
    .filter(([name, { file }]) => file === `${name}.tsx` && !HELPERS.test(name))
    .map(([name]) => name)
    .sort();

/** The parts checked in a list, which marks those the site has. */
export async function pick(parts: Map<string, Part>, folder: string) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) stop(copy.errors.names);
  // Only here, as named parts need no list.
  const { autocompleteMultiselect, isCancel } = await import("@clack/prompts");
  const names = pickable(parts);
  const picked = await autocompleteMultiselect({
    message: copy.pick,
    placeholder: copy.search,
    options: names.map((value) => ({
      value,
      hint: fs.existsSync(path.join(folder, `${value}.tsx`)) ? copy.inSite : undefined,
    })),
    maxItems: 12,
    required: true,
  });
  return isCancel(picked) ? stop(copy.cancelled) : picked;
}
