// Writes one page per component for each side: app/(s)/s/<part> with shadcn's, app/(t)/t/<part> with tinyshad's.
import fs from "node:fs";
import { examples } from "./examples.mjs";

const sides = {
  s: { folder: "components/shadcn", from: "@/components/shadcn", highlighter: "@/lib/highlighter" },
  t: { folder: "components/ui", from: "@/components/ui", highlighter: "@/components/ui/lib/highlighter" },
};

function exportsOf(file) {
  const text = fs.readFileSync(file, "utf8");
  const names = new Set();
  for (const m of text.matchAll(/export\s*\{([^}]*)\}/g))
    for (const n of m[1].split(",")) {
      const name = n.trim().split(/\s+as\s+/).pop().replace(/^type\s+/, "");
      if (name) names.add(name);
    }
  for (const m of text.matchAll(/export\s+(?:async\s+)?(?:function|const)\s+(\w+)/g)) names.add(m[1]);
  return names;
}

function nameMap(folder) {
  const map = new Map();
  for (const f of fs.readdirSync(folder).sort()) {
    if (!f.endsWith(".tsx") || f.endsWith("-client.tsx")) continue;
    for (const n of exportsOf(`${folder}/${f}`)) if (!map.has(n)) map.set(n, f.replace(".tsx", ""));
  }
  return map;
}

function fill(code, side) {
  return side === "s"
    ? code
        .replaceAll("@@outline", `render={<Button variant="outline" />}`)
        .replace(/@@href:(\S+?)>/g, `render={<a href="$1" />} nativeButton={false}>`)
        .replace(/@@a:(\S+?)>/g, `render={<a href="$1" />}>`)
    : code
        .replaceAll("@@outline", `variant="outline"`)
        .replace(/@@href:(\S+?)>/g, `href="$1">`)
        .replace(/@@a:(\S+?)>/g, `href="$1">`);
}

function imports(code, side, map) {
  const byFile = new Map();
  for (const [, a, b] of code.matchAll(/<([A-Z]\w*)|\b([a-z]\w*)[.(]/g)) {
    const name = a ?? b;
    const file = map.get(name);
    if (!file) continue;
    if (!byFile.has(file)) byFile.set(file, new Set());
    byFile.get(file).add(name);
  }
  return [...byFile]
    .map(([file, names]) => `import { ${[...names].sort().join(", ")} } from "${sides[side].from}/${file}";`)
    .join("\n");
}

const source = `export function hello(name: string) {\n  return \`Hello, \${name}!\`;\n}`;

for (const side of Object.keys(sides)) {
  const map = nameMap(sides[side].folder);
  const root = `app/(${side})/${side}`;
  fs.rmSync(root, { recursive: true, force: true });
  fs.mkdirSync(`${root}/baseline`, { recursive: true });
  fs.writeFileSync(`${root}/baseline/page.tsx`, `export default function Page() {\n  return <main className="p-8">baseline</main>;\n}\n`);
  // A site page usually has a next/link somewhere; this baseline has one.
  fs.mkdirSync(`${root}/baseline-link`, { recursive: true });
  fs.writeFileSync(`${root}/baseline-link/page.tsx`, `import Link from "next/link";\n\nexport default function Page() {\n  return <main className="p-8"><Link href="/">Home</Link></main>;\n}\n`);
  for (const [part, ex] of Object.entries(examples)) {
    if (ex.only && ex.only !== side) continue;
    const code = fill(ex[side] ?? ex.code, side);
    const dir = `${root}/${part}`;
    fs.mkdirSync(dir, { recursive: true });
    const head = [ex.head ?? "", imports(code, side, map)].filter(Boolean).join("\n");
    if (ex.client) {
      fs.writeFileSync(`${dir}/example.tsx`, `"use client";\n${head}\n\nexport function Example() {\n  return (\n${code}\n  );\n}\n`);
      fs.writeFileSync(`${dir}/page.tsx`, `import { Example } from "./example";\n\nexport default function Page() {\n  return <main className="p-8"><Example /></main>;\n}\n`);
    } else if (ex.async) {
      fs.writeFileSync(
        `${dir}/page.tsx`,
        `${head}\nimport { highlightCode } from "${sides[side].highlighter}";\n\nconst source = ${JSON.stringify(source)};\n\nexport default async function Page() {\n  const lines = await highlightCode(source, "ts");\n  return (\n<main className="p-8">${code}</main>\n  );\n}\n`,
      );
    } else {
      fs.writeFileSync(`${dir}/page.tsx`, `${head}\n\nexport default function Page() {\n  return (\n<main className="p-8">${code}</main>\n  );\n}\n`);
    }
  }
}
