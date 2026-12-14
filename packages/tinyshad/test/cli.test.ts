import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { expect, test } from "vite-plus/test";

const root = join(import.meta.dirname, "..");
const ui = join(root, "../../ui");
const { devDependencies: dependencies } = JSON.parse(
  readFileSync(join(root, "package.json"), "utf8"),
) as { devDependencies: Record<string, string> };

function site(files: Record<string, string | undefined> = {}, from = root) {
  const folder = mkdtempSync(join(tmpdir(), "tinyshad-"));
  const { next: _, ...installed } = dependencies;
  const all = {
    "package.json": JSON.stringify({ dependencies: installed }),
    "src/app.css": '@import "tailwindcss";\n',
    ...files,
  };
  for (const [path, text] of Object.entries(all)) {
    if (text === undefined) continue;
    mkdirSync(dirname(join(folder, path)), { recursive: true });
    writeFileSync(join(folder, path), text);
  }
  function read(path: string) {
    return readFileSync(join(folder, path), "utf8");
  }
  function run(...args: string[]) {
    try {
      return execFileSync(process.execPath, [join(from, "src/index.ts"), ...args], {
        cwd: folder,
        encoding: "utf8",
        stdio: "pipe",
        env: { PATH: "" },
      });
    } catch (error) {
      return (error as { stderr: string }).stderr;
    }
  }
  function edit(path: string, change: (text: string) => string) {
    writeFileSync(join(folder, path), change(read(path)));
  }
  return { run, read, edit, list: (path: string) => readdirSync(join(folder, path)).sort() };
}

test("adds a part, what it needs and the theme", () => {
  const { run, read, list } = site();
  run("add", "card", "spinner");
  expect(list("src/components/ui")).toEqual([
    "card.tsx",
    "icons.tsx",
    "lib",
    "spinner.tsx",
    "theme.css",
    "tinyshad.json",
  ]);
  expect(read("src/app.css")).toBe(
    '@import "tailwindcss";\n@import "./components/ui/theme.css";\n',
  );
  expect(run("add", "Card")).toBe("Nothing to change.\n");
});

test("adds all of them", () => {
  const { run, list } = site();
  run("add", "-a");
  expect(list("src/components/ui")).toEqual(
    [
      ...readdirSync(ui, { withFileTypes: true })
        .filter((entry) => entry.isFile() || entry.name === "lib")
        .map((entry) => entry.name),
      "tinyshad.json",
    ].sort(),
  );
});

test("keeps a changed file unless asked", () => {
  const { run, read } = site({ "src/components/ui/card.tsx": "// mine" });
  expect(run("add", "card")).toContain("kept     src/components/ui/card.tsx");
  expect(read("src/components/ui/card.tsx")).toBe("// mine");
  expect(run("add", "card", "--overwrite")).toContain("replaced src/components/ui/card.tsx");
  expect(read("src/components/ui/card.tsx")).toContain("CardTitle");
});

test("updates a file that isn't changed, also when it's formatted", () => {
  const next = mkdtempSync(join(tmpdir(), "tinyshad-"));
  for (const path of ["src", "package.json"])
    cpSync(join(root, path), join(next, path), { recursive: true });
  cpSync(ui, join(next, "ui"), { recursive: true });
  const { run, read, edit } = site({}, next);
  run("add", "button", "card", "badge", "label", "spinner");
  for (const file of ["card.tsx", "badge.tsx", "label.tsx", "icons.tsx", "theme.css"]) {
    const path = join(next, "ui", file);
    const comment = file.endsWith("css") ? "/* newer */" : "// newer";
    writeFileSync(path, `${comment}\n${readFileSync(path, "utf8")}`);
  }
  edit("src/components/ui/card.tsx", (text) => text.replaceAll(/["]/g, "'").replaceAll(";", ""));
  edit("src/components/ui/or-link.tsx", (text) => text.replace("=\n  | (", "=\n  ("));
  edit("src/components/ui/badge.tsx", (text) => text.replace("px-2", "px-4"));
  const said = run("add", "button", "card", "badge", "label", "spinner");
  for (const file of ["card.tsx", "label.tsx", "icons.tsx", "theme.css"]) {
    expect(said).toContain(`replaced src/components/ui/${file}`);
    expect(read(`src/components/ui/${file}`)).toContain("newer");
  }
  expect(said).toContain("kept     src/components/ui/badge.tsx");
  expect(read("src/components/ui/badge.tsx")).toContain("px-4");
  expect(run("add", "button", "card", "label", "spinner")).toBe("Nothing to change.\n");
  edit("src/components/ui/icons.tsx", (text) => text.replace("IconSearch as", "IconWorld as"));
  expect(run("icons", "lucide")).toContain("kept     src/components/ui/icons.tsx");
});

test("changes the icons", () => {
  const { run, read } = site();
  run("add", "spinner");
  run("icons", "lucide");
  expect(read("src/components/ui/icons.tsx")).toContain('from "lucide-react"');
  run("add", "select");
  expect(read("src/components/ui/icons.tsx")).toContain('from "lucide-react"');
  run("icons", "tabler");
  expect(read("src/components/ui/icons.tsx")).toContain('from "@tabler/icons-react"');
});

test("removes the last set's package once nothing imports it", () => {
  const { run } = site();
  run("add", "spinner");
  expect(run("icons", "lucide")).toContain("npm uninstall @tabler/icons-react");
  expect(run("icons", "hugeicons")).toContain("npm uninstall lucide-react");
  expect(run("icons", "tabler")).toContain(
    "npm uninstall @hugeicons/core-free-icons @hugeicons/react",
  );
});

test("keeps the last set's package when the site imports it too", () => {
  const { run } = site({
    "src/app.tsx": 'import { IconHome } from "@tabler/icons-react/dist/esm/icons";\n',
    "package-lock.json": "{}",
  });
  run("add", "spinner");
  expect(run("icons", "lucide")).not.toContain("uninstall");
});

test("brings the highlighter with the code block", () => {
  const { run, list } = site();
  run("add", "code-block");
  expect(list("src/components/ui/lib")).toContain("highlighter.tsx");
});

test("has Next's Link in a Next, vinext or tinynext site", () => {
  for (const framework of ["next", "vinext", "tinynext"]) {
    const installed = { ...dependencies, [framework]: "1" };
    const { run, read } = site({ "package.json": JSON.stringify({ dependencies: installed }) });
    run("add", "button");
    expect(read("src/components/ui/link.tsx")).toContain("next/link");
  }
  const { run, read } = site();
  run("add", "button");
  expect(read("src/components/ui/link.tsx")).toContain("<a ");
});

test("sets the site up without parts", () => {
  const { run, read, list } = site();
  run("init");
  expect(list("src/components/ui")).toEqual(["theme.css", "tinyshad.json"]);
  expect(read("src/app.css")).toContain('@import "./components/ui/theme.css";');
  expect(run("init")).toBe("Nothing to change.\n");
});

test("lists the parts to pick from", async () => {
  const { pickable } = await import("../src/pick.ts");
  const { partsFor } = await import("../src/parts.ts");
  const names = pickable(partsFor(false, undefined));
  expect(names).toHaveLength(66);
  expect(names).toContain("button");
  expect(names.filter((name) => /-client$|^(popup|layer)$/.test(name))).toEqual([]);
});

test("says what's wrong", () => {
  const { run, list } = site();
  for (const args of [[], ["--help"], ["add", "--help"], ["add", "--overwite"], ["icon"]])
    expect(run(...args)).toContain("tinyshad add");
  expect(list("src")).toEqual(["app.css"]);
  expect(run("--version")).toMatch(/^\d+\.\d+\.\d+\n$/);
  expect(run("icons")).toContain("The sets are");
  expect(site().run("add", "nope")).toContain("There's no nope.");
  expect(site().run("icons", "nope")).toContain("The sets are");
  expect(site({ "src/app.css": "" }).run("add")).toContain("Set up Tailwind 4 first");
  expect(site().run("add")).toContain("--all");
  expect(site().run("remove")).toContain("There's no remove command.");
  expect(site().run("add", "--css", "app.css")).toContain("There's no app.css.");
  const prefixed = site({ "src/app.css": '@import "tailwindcss" prefix(tw);\n' });
  expect(prefixed.run("add", "card")).toContain("gives Tailwind a prefix");
});

test("leaves a site's own icons alone", () => {
  const own = 'import { cn } from "@/lib/utils";\nexport { Logo } from "./logo";\n';
  const { run, read } = site({ "src/components/ui/icons.tsx": own });
  run("add", "spinner");
  expect(run("icons", "lucide")).toContain("kept     src/components/ui/icons.tsx");
  expect(read("src/components/ui/icons.tsx")).toBe(own);
  expect(run("icons", "lucide", "--overwrite")).toContain("replaced src/components/ui/icons.tsx");
});

test("finds Tailwind's import", () => {
  const theme = '\n@import "./components/ui/theme.css";';
  for (const css of [
    "@import 'tailwindcss' source('../src');",
    "@import url(tailwindcss);",
    '/* @import "tailwindcss"; */\n@import "tailwindcss";',
    '@import "tailwindcss/theme" layer(theme);\n@import "tailwindcss/utilities.css" layer(utilities);',
  ]) {
    const { run, read } = site({ "src/app.css": `${css}\nbody {\n}\n` });
    run("add", "card");
    expect(read("src/app.css")).toBe(`${css}${theme}\nbody {\n}\n`);
  }
  for (const css of ['/* @import "tailwindcss"; */', '@import "tailwindcss-animate";'])
    expect(site({ "src/app.css": css }).run("add")).toContain("Set up Tailwind 4 first");
});

test("sets Tailwind up on a Vite site, like a new tinynext one", () => {
  const config = 'import tinynext from "tinynext";\n\nexport default { plugins: [tinynext()] };\n';
  const { tailwindcss: _, "@tailwindcss/vite": __, ...installed } = dependencies;
  const { run, read } = site({
    "package.json": JSON.stringify({ dependencies: { ...installed, tinynext: "0.2" } }),
    "src/app.css": undefined,
    "vite.config.ts": config,
    "app/globals.css": "body {\n}\n",
  });
  expect(run("add", "spinner")).toContain(
    "this didn't work:\nnpm install -D tailwindcss@4 @tailwindcss/vite@4\n",
  );
  expect(read("vite.config.ts")).toBe(
    'import tailwindcss from "@tailwindcss/vite";\nimport tinynext from "tinynext";\n\nexport default { plugins: [tailwindcss(), tinynext()] };\n',
  );
  expect(read("app/globals.css")).toBe(
    '@import "tailwindcss";\n@import "../components/ui/theme.css";\nbody {\n}\n',
  );
  const two = { "vite.config.ts": config, "src/other.css": "" };
  expect(site({ ...two, "src/app.css": "" }).run("add")).toContain("Set up Tailwind 4 first");
  // Vite's React starter, whose entry imports one of its two.
  const vite = site({ ...two, "src/app.css": "", "src/main.tsx": 'import "./other.css";\n' });
  vite.run("add", "spinner");
  expect(vite.read("src/other.css")).toBe(
    '@import "tailwindcss";\n@import "./components/ui/theme.css";\n',
  );
  expect(vite.read("src/app.css")).toBe("");
  const none = site({ "vite.config.ts": "export default {};\n", "src/app.css": "" });
  expect(none.run("add")).toContain("vite.config.ts has no plugins list");
  expect(none.list("src")).toEqual(["app.css"]);
});

test("imports the theme once", () => {
  const css = '@import "tailwindcss";\n@import "@/components/ui/theme.css";\n';
  const { run, read } = site({ "src/app.css": css });
  run("add", "card");
  expect(read("src/app.css")).toBe(css);
});

test("sees the theme in the stylesheet it's told of", () => {
  const css = '@import "tailwindcss";\n@import "../src/components/ui/theme.css";\n';
  const { run, read } = site({ ".styles/app.css": css });
  run("add", "card", "--css", ".styles/app.css");
  expect(read(".styles/app.css")).toBe(css);
  expect(read("src/app.css")).toBe('@import "tailwindcss";\n');
});

test("asks which stylesheet", () => {
  const { run, read } = site({ "emails/email.css": '@import "tailwindcss";\n' });
  expect(run("add", "card")).toContain("Say which with --css");
  run("add", "card", "--css", "src/app.css");
  expect(read("src/app.css")).toContain("theme.css");
  expect(read("emails/email.css")).not.toContain("theme.css");
  expect(run("add", "card")).toBe("Nothing to change.\n");
});

test("stays in its folder", () => {
  const { run, read, list } = site({ "src/app.css": "", "app/app.css": '@import "tailwindcss";' });
  run("add", "card");
  expect(list("src/components/ui")).toContain("card.tsx");
  const other = site({ "src/app.css": "", "components/ui/tinyshad.json": "{}" });
  other.edit("src/app.css", () => '@import "tailwindcss";');
  other.run("add", "card");
  expect(other.list("components/ui")).toContain("card.tsx");
  expect(read("app/app.css")).toContain("../src/components/ui/theme.css");
});

test("installs what's missing", () => {
  for (const [files, command] of [
    [{}, "npm install @tabler/icons-react@3"],
    [{ "bun.lockb": "" }, "bun add @tabler/icons-react@3"],
    [{ "pnpm-lock.yaml": "" }, "pnpm add @tabler/icons-react@3"],
    [{ "pnpm-lock.yaml": "", "pnpm-workspace.yaml": "" }, "pnpm add -w @tabler/icons-react@3"],
    [{ "package.json": '{ "packageManager": "yarn@4.1.0" }' }, "yarn add @tabler/icons-react@3"],
    [
      { "package.json": '{ "workspaces": [] }', "yarn.lock": "# yarn lockfile v1\n" },
      "yarn add -W @tabler/icons-react@3",
    ],
  ] as const) {
    const { run } = site({ "package.json": "{}", ...files });
    expect(run("add", "spinner")).toContain(`this didn't work:\n${command}\n`);
  }
});

test("every set has every icon", () => {
  const files = [
    join(ui, "icons.tsx"),
    ...readdirSync(join(ui, "icons")).map((set) => join(ui, "icons", set)),
  ];
  const names = files.map((file) =>
    readFileSync(file, "utf8")
      .match(/\w+Icon(?=,$| =)/gm)
      ?.sort(),
  );
  expect(names[0]).toHaveLength(17);
  for (const set of names) expect(set).toEqual(names[0]);
});

test("pins every package a part imports", () => {
  const files = readdirSync(ui, { recursive: true, encoding: "utf8" }).filter((file) =>
    /\.tsx?$/.test(file),
  );
  const packages = files.flatMap((file) =>
    [...readFileSync(join(ui, file), "utf8").matchAll(/ from "([^".][^"]*)"/g)].map(
      ([, from]) => /^(@[^/]+\/)?[^/]+/.exec(from!)![0],
    ),
  );
  for (const name of new Set(packages)) expect(dependencies).toHaveProperty([name]);
});
