import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import { copy } from "./copy.ts";
import { read, say } from "./io.ts";

/** The same for a file that's only formatted differently. */
const hash = (text: string) => {
  const said = text.replace(/([=:<(])\s*\|/g, "$1").replace(/[\s"'`,;()]/g, "");
  return createHash("sha256").update(said).digest("base64url").slice(0, 12);
};

/**
 * Writes the parts into `folder`, keeping files the site changed. tinyshad.json records what was
 * added, which tells them apart. Says whether it said anything.
 */
export const writeParts = (folder: string, files: Map<string, string>, overwrite: boolean) => {
  fs.mkdirSync(folder, { recursive: true });
  const record = path.join(folder, "tinyshad.json");
  const added = JSON.parse(read(record) || "{}");
  let said = files.size === 0;
  for (const [file, text] of files) {
    const to = path.join(folder, file);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    const isThere = fs.existsSync(to);
    const [old, next] = [hash(read(to)), hash(text)];
    if (isThere && old !== next && old !== added[file] && !overwrite) {
      say(copy.kept(to));
      said = true;
      continue;
    }
    if (old !== next) {
      fs.writeFileSync(to, text);
      say(isThere ? copy.replaced(to) : copy.added(to));
      said = true;
    }
    added[file] = next;
  }
  fs.writeFileSync(record, `${JSON.stringify(added, Object.keys(added).sort(), 2)}\n`);
  return said;
};
