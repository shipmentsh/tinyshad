import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import pkg from "../package.json" with { type: "json" };
import { copy } from "./copy.ts";
import { read, stop } from "./io.ts";

const COMMANDS: Record<string, string> = {
  "bun.lock": "bun add",
  "bun.lockb": "bun add",
  "pnpm-lock.yaml": fs.existsSync("pnpm-workspace.yaml") ? "pnpm add -w" : "pnpm add",
  // Yarn 1 adds to a workspace's root only with -W.
  "yarn.lock":
    "workspaces" in JSON.parse(read("package.json") || "{}") &&
    read("yarn.lock").includes("yarn lockfile v1")
      ? "yarn add -W"
      : "yarn add",
  "package-lock.json": "npm install",
};

/** How the site installs packages, also when it's one of several in a repository. */
const installer = () => {
  for (let at = path.resolve("."); ; at = path.dirname(at)) {
    const lock = Object.keys(COMMANDS).find((file) => fs.existsSync(path.join(at, file)));
    if (lock) return COMMANDS[lock];
    const { packageManager = "" } = JSON.parse(read(path.join(at, "package.json")) || "{}");
    const name = /^(bun|pnpm|yarn)@/.exec(packageManager)?.[1];
    if (name) return `${name} add`;
    if (at === path.dirname(at)) return "npm install";
  }
};

/** The packages the parts use and the site doesn't have, at the versions tinyshad was made with. */
export const missingPackages = (packages: Set<string>, installed: Record<string, string>) =>
  [...packages].filter((name) => !(name in installed));

export const install = (missing: string[]) => {
  const versions = missing.map((name) => {
    const version = (pkg.devDependencies as Record<string, string>)[name] ?? "";
    return `${name}@${/^(0\.)?\d+/.exec(version)?.[0]}`;
  });
  const command = `${installer()} ${versions.join(" ")}`;
  try {
    execSync(command, { stdio: "inherit" });
  } catch {
    stop(copy.errors.install(command));
  }
};
