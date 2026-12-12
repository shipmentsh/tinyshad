/** Everything it says: what it did, then --help, then what goes wrong. */
export const copy = {
  added: (path: string) => `added    ${path}`,
  replaced: (path: string) => `replaced ${path}`,
  kept: (path: string) => `kept     ${path} (--overwrite replaces it)`,
  changed: (path: string) => `changed  ${path}`,
  nothing: "Nothing to change.",

  help: `tinyshad add [part...]   Adds parts, or all of them
tinyshad icons <set>     Changes the icons

--overwrite    Replaces files you changed too
--css <file>   The stylesheet with Tailwind's import`,

  errors: {
    option: (error: string) => `${error.split(". ")[0]}.\n\n${copy.help}`,
    command: (name: string) => `There's no ${name} command.\n\n${copy.help}`,
    init: () =>
      `There's no init: tinyshad add sets the site up as it adds the parts.\n\n${copy.help}`,
    noFile: (path: string) => `There's no ${path}.`,
    prefix: (path: string) =>
      `${path} gives Tailwind a prefix, and the parts' classes have none. Import Tailwind without prefix().`,
    notSite: "Run this in your site's folder.",
    noTailwind:
      'Set up Tailwind 4 first: no stylesheet here has @import "tailwindcss". If it\'s elsewhere, say where with --css.',
    noPlugins: (path: string) =>
      `Set up Tailwind 4 first: ${path} has no plugins list to add @tailwindcss/vite to.`,
    notTailwind: (path: string) => `${path} doesn't import Tailwind.`,
    manyStylesheets: (paths: string[]) =>
      `More than one stylesheet imports Tailwind. Say which with --css:\n${paths.join("\n")}`,
    noPart: (name: string) => `There's no ${name}.`,
    noSet: (sets: string[]) => `The sets are ${sets.join(", ")}.`,
    install: (command: string) => `\nThe files are added, but this didn't work:\n${command}`,
  },
};
