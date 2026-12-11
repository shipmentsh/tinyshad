// Gzipped JS each built page loads, less what the empty page of its side loads (`js`),
// and less what a page with one next/link loads (`overLink`). Run after `next build`.
import fs from "node:fs";
import zlib from "node:zlib";
import { examples } from "./examples.mjs";

const gz = (buf) => zlib.gzipSync(buf, { level: 9 }).length;
const kb = (n) => Math.round(n / 100) / 10;

function page(side, part) {
  const file = `.next/server/app/${side}/${part}.html`;
  if (!fs.existsSync(file)) return null;
  const html = fs.readFileSync(file, "utf8");
  const srcs = new Set([...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]));
  const files = new Map([...srcs].map((src) => [src, gz(fs.readFileSync(`.next/${src.replace(/^\/_next\//, "")}`))]));
  return { files, html: gz(html) };
}

const empty = { s: page("s", "baseline"), t: page("t", "baseline") };
const linked = { s: page("s", "baseline-link"), t: page("t", "baseline-link") };
const over = (p, base) => [...p.files].filter(([src]) => !base.files.has(src)).reduce((sum, [, n]) => sum + n, 0);
const result = {};
for (const part of Object.keys(examples)) {
  result[part] = {};
  for (const side of ["s", "t"]) {
    const p = page(side, part);
    if (!p) continue;
    const total = [...p.files.values()].reduce((sum, n) => sum + n, 0);
    result[part][side] = { js: kb(over(p, empty[side])), overLink: kb(over(p, linked[side])), total: kb(total), html: kb(p.html) };
  }
}
const base = (side) => kb([...empty[side].files.values()].reduce((a, b) => a + b, 0));
result.baseline = { s: { js: 0, total: base("s") }, t: { js: 0, total: base("t") } };
fs.writeFileSync("results/sizes.json", JSON.stringify(result, null, 1));
for (const [part, r] of Object.entries(result))
  console.log(part.padEnd(18), ...["s", "t"].flatMap((x) => [String(r[x]?.js ?? "—").padStart(6), `(${r[x]?.overLink ?? "—"})`.padStart(7)]));
