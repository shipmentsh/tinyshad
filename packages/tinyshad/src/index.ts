#!/usr/bin/env node
import pkg from "../package.json" with { type: "json" };
import { add, packagesIn } from "./add.ts";
import { args } from "./args.ts";
import { copy } from "./copy.ts";
import { icons } from "./icons.ts";
import { install, missingPackages, uninstall } from "./install.ts";
import { say, stop } from "./io.ts";
import { iconSets, partsFor, setOf } from "./parts.ts";
import { pick } from "./pick.ts";
import { writeParts } from "./record.ts";
import { importTheme, imports, readSite, setUpTailwind } from "./site.ts";

async function tinyshad() {
  const { values, positionals } = args();
  const [command, ...names] = positionals;
  if (values.version) return say(pkg.version);
  if (values.help || !command) return say(copy.help);
  if (!["init", "add", "icons"].includes(command)) stop(copy.errors.command(command));

  const site = readSite(values.css);
  const sets = iconSets();
  const set = setOf(site.icons, sets);
  const parts = partsFor(site.isNext, set);
  const overwrite = Boolean(values.overwrite);
  // A site's own icons.tsx stays.
  const keepIcons = Boolean(site.icons && !set && !overwrite);
  // `--all` adds every part, and `add` with none named lists them to pick from.
  const chosen = async () =>
    values.all
      ? parts.keys()
      : names.length || command === "init"
        ? names
        : pick(parts, site.folder);
  const { files, packages } =
    command === "icons"
      ? icons(names[0], { parts, sets, folder: site.folder, keepIcons })
      : add(parts, await chosen(), keepIcons);

  let said = writeParts(site.folder, files, overwrite);
  let tailwind: string[] = [];
  if (files.has("theme.css") && !site.hasTheme && site.styles) {
    tailwind = missingPackages(new Set(setUpTailwind(site)), site.installed);
    importTheme(site);
    said = true;
  }
  const missing = missingPackages(packages, site.installed);
  if (missing.length) install(missing);
  if (tailwind.length) install(tailwind, true);
  // The last set's packages, once nothing imports them.
  const unused =
    command === "icons" && set && !keepIcons
      ? [...packagesIn(set.text)].filter(
          (name) => !packages.has(name) && name in site.installed && !imports(name),
        )
      : [];
  if (unused.length) uninstall(unused);
  if (!missing.length && !unused.length && !said) say(copy.nothing);
}

await tinyshad();
