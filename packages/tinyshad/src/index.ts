#!/usr/bin/env node
import pkg from "../package.json" with { type: "json" };
import { add, packagesIn } from "./add.ts";
import { args } from "./args.ts";
import { copy } from "./copy.ts";
import { icons } from "./icons.ts";
import { install, missingPackages, uninstall } from "./install.ts";
import { say, stop } from "./io.ts";
import { iconSets, partsFor, setOf } from "./parts.ts";
import { writeParts } from "./record.ts";
import { importTheme, imports, readSite } from "./site.ts";

function tinyshad() {
  const { values, positionals } = args();
  const [command, ...names] = positionals;
  if (values.version) return say(pkg.version);
  if (values.help || !command) return say(copy.help);
  if (command === "init") stop(copy.errors.init());
  if (command !== "add" && command !== "icons") stop(copy.errors.command(command));

  const site = readSite(values.css);
  const sets = iconSets();
  const set = setOf(site.icons, sets);
  const parts = partsFor(site.isNext, set);
  const overwrite = Boolean(values.overwrite);
  // A site's own icons.tsx stays.
  const keepIcons = Boolean(site.icons && !set && !overwrite);
  const { files, packages } =
    command === "icons"
      ? icons(names[0], { parts, sets, folder: site.folder, keepIcons })
      : add(parts, names, keepIcons);

  let said = writeParts(site.folder, files, overwrite);
  if (files.has("theme.css") && !site.hasTheme && site.styles) {
    importTheme(site);
    said = true;
  }
  const missing = missingPackages(packages, site.installed);
  if (missing.length) install(missing);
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

tinyshad();
