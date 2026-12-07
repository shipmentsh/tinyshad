import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import pkg from "../package.json" with { type: "json" };
import { copy } from "./copy.ts";
import { read, stop } from "./io.ts";

/** The command for each lockfile, in the folder that has it. */
const COMMANDS: Record<string, (at: string) => string> = {
  "bun.lock": () => "bun add",
  "bun.lockb": () => "bun add",
  "pnpm-lock.yaml": (at) =>
    fs.existsSync(path.join(at, "pnpm-workspace.yaml")) ? "pnpm add -w" : "pnpm add",
  // Yarn 1 adds to a workspace's root only with -W.
  "yarn.lock": (at) =>
    "workspaces" in JSON.parse(read(path.join(at, "package.json")) || "{}") &&
    read(path.join(at, "yarn.lock")).includes("yarn lockfile v1")
      ? "yarn add -W"
      : "yarn add",
  "package-lock.json": () => "npm install",
};

/** How the site installs packages, also when it's one of several in a repository. */
const installer = () => {
  for (let at = path.resolve("."); ; at = path.dirname(at)) {
    const lock = Object.keys(COMMANDS).find((file) => fs.existsSync(path.join(at, file)));
    if (lock) return COMMANDS[lock]!(at);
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
    const version = /^(0\.)?\d+/.exec((pkg.devDependencies as Record<string, string>)[name] ?? "");
    return version ? `${name}@${version[0]}` : name;
  });
  const command = `${installer()} ${versions.join(" ")}`;
  try {
    execSync(command, { stdio: "inherit" });
  } catch {
    stop(copy.errors.install(command));
  }
};
