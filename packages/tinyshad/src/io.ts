import fs from "node:fs";

/** A file's text, or nothing when it isn't there. */
export const read = (path: string) => (fs.existsSync(path) ? fs.readFileSync(path, "utf8") : "");

export const say = (message: string) => console.log(message);

export const stop = (message: string): never => {
  console.error(message);
  process.exit(1);
};
