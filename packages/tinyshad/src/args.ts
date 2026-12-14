import { parseArgs } from "node:util";

import { copy } from "./copy.ts";
import { stop } from "./io.ts";

export const args = () => {
  try {
    return parseArgs({
      allowPositionals: true,
      options: {
        all: { type: "boolean", short: "a" },
        css: { type: "string" },
        help: { type: "boolean", short: "h" },
        overwrite: { type: "boolean", short: "o" },
        version: { type: "boolean", short: "v" },
      },
    });
  } catch (error) {
    return stop(copy.errors.option((error as Error).message));
  }
};
