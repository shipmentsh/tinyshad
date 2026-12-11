// Screenshots of each pair side by side, light and dark: results/shots/<part>.png. Run after `next build`.
import { spawn } from "node:child_process";
import fs from "node:fs";
import { chromium } from "playwright";
import { examples } from "./examples.mjs";

const PORT = 4392;
const server = spawn("node_modules/.bin/next", ["start", "-p", String(PORT)], { stdio: "ignore" });
fs.mkdirSync("results/shots", { recursive: true });
try {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(`http://localhost:${PORT}/s/baseline`);
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  for (const part of Object.keys(examples).filter((p) => !p.startsWith("page-"))) {
    const cells = [];
    for (const side of ["s", "t"]) {
      if (examples[part].only && examples[part].only !== side) continue;
      await page.goto(`http://localhost:${PORT}/${side}/${part}`, { waitUntil: "load" });
      await page.waitForTimeout(800);
      cells.push(`<figure><figcaption>${side === "s" ? "shadcn/ui" : "tinyshad"}</figcaption><img src="data:image/png;base64,${(await page.screenshot()).toString("base64")}"></figure>`);
    }
    await page.setContent(`<body style="margin:0;display:flex;gap:8px;font:14px system-ui;background:#ddd">${cells.join("")}</body><style>figure{margin:0}figcaption{padding:4px}</style>`);
    await page.setViewportSize({ width: 640 * cells.length + 8, height: 510 });
    await page.screenshot({ path: `results/shots/${part}.png` });
    await page.setViewportSize({ width: 640, height: 480 });
  }
  await browser.close();
} finally {
  server.kill();
}
