import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import pkg from "../package.json" with { type: "json" };
import { copy } from "./copy.ts";
import { read, stop } from "./io.ts";

/** The manager for each lockfile, and what makes it change the root of a workspace. */
const MANAGERS: Record<string, (at: string) => [string, string?]> = {
  "bun.lock": () => ["bun"],
  "bun.lockb": () => ["bun"],
  "pnpm-lock.yaml": (at) => [
    "pnpm",
    fs.existsSync(path.join(at, "pnpm-workspace.yaml")) ? "-w" : undefined,
  ],
  // Yarn 1 changes a workspace's root only with -W.
  "yarn.lock": (at) => [
    "yarn",
    "workspaces" in JSON.parse(read(path.join(at, "package.json")) || "{}") &&
    read(path.join(at, "yarn.lock")).includes("yarn lockfile v1")
      ? "-W"
      : undefined,
  ],
  "package-lock.json": () => ["npm"],
};

/** How the site adds or removes packages, also when it's one of several in a repository. */
const command = (remove: boolean) => {
  const [manager, root] = (() => {
    for (let at = path.resolve("."); ; at = path.dirname(at)) {
      const lock = Object.keys(MANAGERS).find((file) => fs.existsSync(path.join(at, file)));
      if (lock) return MANAGERS[lock]!(at);
      const { packageManager = "" } = JSON.parse(read(path.join(at, "package.json")) || "{}");
      const name = /^(bun|pnpm|yarn)@/.exec(packageManager)?.[1];
      if (name) return [name];
      if (at === path.dirname(at)) return ["npm"];
    }
  })();
  const verb = manager === "npm" ? (remove ? "uninstall" : "install") : remove ? "remove" : "add";
  return [manager, verb, root].filter(Boolean).join(" ");
};

const run = (line: string) => {
  try {
    execSync(line, { stdio: "inherit" });
  } catch {
    stop(copy.errors.install(line));
  }
};

/** The packages the parts use and the site doesn't have, at the versions tinyshad was made with. */
export const missingPackages = (packages: Set<string>, installed: Record<string, string>) =>
  [...packages].filter((name) => !(name in installed));

/** Installs packages, those only the build uses with dev. */
export const install = (missing: string[], dev = false) => {
  const versions = missing.map((name) => {
    const version = /^(0\.)?\d+/.exec((pkg.devDependencies as Record<string, string>)[name] ?? "");
    return version ? `${name}@${version[0]}` : name;
  });
  run(`${command(false)}${dev ? " -D" : ""} ${versions.join(" ")}`);
};

/** Removes packages the site no longer uses. */
export const uninstall = (unused: string[]) => run(`${command(true)} ${unused.join(" ")}`);
