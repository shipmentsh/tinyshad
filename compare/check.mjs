// Opens every built page in Chromium, with JavaScript on and off: the same mouse and keyboard
// steps on both sides, axe-core, the accessibility tree, page errors and the JS actually downloaded.
// Run after `next build`: node check.mjs
import { spawn } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import zlib from "node:zlib";
import { chromium } from "playwright";
import { examples } from "./examples.mjs";

const PORT = 4391;
const axe = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const only = process.argv[2];

const shown = async (page, text, timeout = 1500) => {
  try {
    await page.getByText(text).filter({ visible: true }).first().waitFor({ timeout });
    return true;
  } catch {
    return false;
  }
};
const gone = async (page, text) => {
  await page.waitForTimeout(500);
  return (await page.getByText(text).filter({ visible: true }).count()) === 0;
};
const focused = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    return `${el?.getAttribute("role") ?? el?.tagName.toLowerCase()}:${el?.textContent?.trim().slice(0, 30) ?? ""}`;
  });
// The sidebar's Home link is on screen: visible and not moved off it.
const onScreen = async (page) => {
  const home = page.getByRole("link", { name: "Home" });
  if (!(await home.isVisible())) return false;
  const box = await home.boundingBox();
  return Boolean(box && box.x + box.width > 0);
};
const role = (page, r, name) => page.getByRole(r, { name, exact: false }).first();
const trigger = (page, name) => {
  const el = page.getByText(name, { exact: true }).first();
  // Focus the control the text is in, not the text.
  el.focus = () => el.evaluate((node) => node.closest("button,summary,a,input,[tabindex]")?.focus());
  return el;
};

// Each popup: opens by mouse, closes with Escape and gives focus back, opens by keyboard and takes focus in.
const popup = (open, content, extra = {}) => ({
  async click(page) {
    await trigger(page, open).click();
    return shown(page, content);
  },
  async escape(page) {
    await trigger(page, open).click();
    if (!(await shown(page, content))) return false;
    await page.keyboard.press("Escape");
    return (await gone(page, content)) && (await focused(page)).includes(open);
  },
  async keyboard(page) {
    await trigger(page, open).focus();
    await page.keyboard.press("Enter");
    return shown(page, content);
  },
  ...extra,
});

const checks = {
  accordion: {
    async click(page) {
      await trigger(page, "Is it accessible?").click();
      return shown(page, "It adheres");
    },
    async keyboard(page) {
      await trigger(page, "Is it accessible?").focus();
      await page.keyboard.press("Enter");
      return shown(page, "It adheres");
    },
    async arrows(page) {
      await trigger(page, "Is it accessible?").focus();
      await page.keyboard.press("ArrowDown");
      return (await focused(page)).includes("Is it styled?");
    },
  },
  "alert-dialog": popup("Delete account", "Are you absolutely sure?"),
  dialog: popup("Edit profile", "Make changes to your profile here.", {
    async outside(page) {
      await trigger(page, "Edit profile").click();
      if (!(await shown(page, "Make changes"))) return false;
      await page.mouse.click(5, 5);
      return gone(page, "Make changes");
    },
  }),
  sheet: popup("Open", "Make changes to your profile here."),
  popover: popup("Open popover", "Dimensions"),
  "dropdown-menu": popup("Open", "My Account", {
    async arrows(page) {
      await trigger(page, "Open").focus();
      await page.keyboard.press("Enter");
      await shown(page, "My Account");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowDown");
      return (await focused(page)).startsWith("menuitem");
    },
    async typeahead(page) {
      await trigger(page, "Open").click();
      await shown(page, "My Account");
      await page.keyboard.press("b");
      return (await focused(page)).includes("Billing");
    },
  }),
  tooltip: {
    async hover(page) {
      await trigger(page, "Hover").hover();
      return shown(page, "Add to library", 2500);
    },
    async focus(page) {
      await page.keyboard.press("Tab");
      return shown(page, "Add to library", 2500);
    },
    async escape(page) {
      await page.keyboard.press("Tab");
      if (!(await shown(page, "Add to library", 2500))) return false;
      await page.keyboard.press("Escape");
      return gone(page, "Add to library");
    },
  },
  "navigation-menu": {
    async hover(page) {
      await trigger(page, "Getting started").hover();
      return shown(page, "Introduction", 2500);
    },
    async click(page) {
      await trigger(page, "Getting started").click();
      return shown(page, "Introduction");
    },
    async keyboard(page) {
      await trigger(page, "Getting started").focus();
      await page.keyboard.press("Enter");
      return shown(page, "Introduction");
    },
    async escape(page) {
      await trigger(page, "Getting started").focus();
      await page.keyboard.press("Enter");
      if (!(await shown(page, "Introduction"))) return false;
      await page.keyboard.press("Escape");
      return gone(page, "Introduction");
    },
  },
  tabs: {
    async click(page) {
      await role(page, "tab", "Password").click();
      return shown(page, "Change your password here.");
    },
    async arrows(page) {
      await role(page, "tab", "Account").focus();
      await page.keyboard.press("ArrowRight");
      return (await focused(page)).includes("Password");
    },
  },
  select: {
    async click(page) {
      await role(page, "combobox", "Fruit").click();
      return shown(page, "Blueberry");
    },
    async keyboard(page) {
      await role(page, "combobox", "Fruit").focus();
      await page.keyboard.press("ArrowDown");
      return shown(page, "Blueberry");
    },
    async choose(page) {
      await role(page, "combobox", "Fruit").click();
      await shown(page, "Blueberry");
      await page.getByRole("option", { name: "Banana" }).click();
      await page.waitForTimeout(300);
      return (await role(page, "combobox", "Fruit").textContent()).includes("Banana");
    },
  },
  combobox: {
    async click(page) {
      await role(page, "combobox", "Framework").click();
      return shown(page, "SvelteKit");
    },
    async filter(page) {
      await role(page, "combobox", "Framework").click();
      await page.keyboard.type("Sv");
      return (await shown(page, "SvelteKit")) && (await gone(page, "Remix"));
    },
  },
  command: {
    async filter(page) {
      await page.getByPlaceholder("Type a command").fill("calc");
      return (await shown(page, "Calculator")) && (await gone(page, "Search Emoji"));
    },
    async arrows(page) {
      await page.getByPlaceholder("Type a command").focus();
      await page.keyboard.press("ArrowDown");
      return (await page.locator('[aria-selected="true"]').filter({ hasText: "Search Emoji" }).count()) === 1;
    },
  },
  checkbox: {
    async click(page) {
      await role(page, "checkbox", "Accept").click();
      return role(page, "checkbox", "Accept").isChecked();
    },
    async keyboard(page) {
      await role(page, "checkbox", "Accept").focus();
      await page.keyboard.press("Space");
      return role(page, "checkbox", "Accept").isChecked();
    },
    async label(page) {
      await page.getByText("Accept terms and conditions").click();
      return role(page, "checkbox", "Accept").isChecked();
    },
  },
  switch: {
    async click(page) {
      await role(page, "switch", "Airplane").click();
      return role(page, "switch", "Airplane").isChecked();
    },
    async keyboard(page) {
      await role(page, "switch", "Airplane").focus();
      await page.keyboard.press("Space");
      return role(page, "switch", "Airplane").isChecked();
    },
  },
  "radio-group": {
    async click(page) {
      await page.getByText("Compact").click();
      return role(page, "radio", "Compact").isChecked();
    },
    async arrows(page) {
      await role(page, "radio", "Comfortable").focus();
      await page.keyboard.press("ArrowDown");
      return role(page, "radio", "Compact").isChecked();
    },
  },
  toggle: {
    async click(page) {
      await role(page, "button", "Toggle bold").click();
      return (await role(page, "button", "Toggle bold").getAttribute("aria-pressed")) === "true";
    },
    async keyboard(page) {
      await role(page, "button", "Toggle bold").focus();
      await page.keyboard.press("Space");
      return (await role(page, "button", "Toggle bold").getAttribute("aria-pressed")) === "true";
    },
  },
  "toggle-group": {
    async click(page) {
      await role(page, "button", "Toggle bold").click();
      return (await role(page, "button", "Toggle bold").getAttribute("aria-pressed")) === "true";
    },
    async arrows(page) {
      await role(page, "button", "Toggle bold").focus();
      await page.keyboard.press("ArrowRight");
      return (await focused(page)).includes("I");
    },
  },
  slider: {
    async arrows(page) {
      await page.getByRole("slider").first().focus();
      await page.keyboard.press("ArrowRight");
      const s = page.getByRole("slider").first();
      return ((await s.getAttribute("aria-valuenow")) ?? (await s.inputValue())) === "51";
    },
    async click(page) {
      const box = await page.getByRole("slider").first().boundingBox();
      const track = await page.locator('[data-slot="slider"]').first().boundingBox();
      const area = box.width > 50 ? box : track;
      await page.mouse.click(area.x + area.width * 0.9, area.y + area.height / 2);
      const s = page.getByRole("slider").first();
      return Number((await s.getAttribute("aria-valuenow")) ?? (await s.inputValue())) > 70;
    },
  },
  collapsible: {
    async click(page) {
      await trigger(page, "@peduarte starred 3 repositories").click();
      return shown(page, "@stitches/react");
    },
    async keyboard(page) {
      await trigger(page, "@peduarte starred 3 repositories").focus();
      await page.keyboard.press("Enter");
      return shown(page, "@stitches/react");
    },
  },
  carousel: {
    async click(page) {
      const one = page.getByText("1", { exact: true }).first();
      const before = (await one.boundingBox()).x;
      await page.getByRole("button", { name: /next/i }).first().click();
      await page.waitForTimeout(800);
      return (await one.boundingBox()).x < before - 20;
    },
    async arrows(page) {
      const one = page.getByText("1", { exact: true }).first();
      const before = (await one.boundingBox()).x;
      await page.getByRole("button", { name: /next/i }).first().focus();
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(800);
      return (await one.boundingBox()).x < before - 20;
    },
  },
  "input-otp": {
    async type(page) {
      await page.getByRole("textbox").first().click();
      await page.keyboard.type("123456");
      return (await page.getByRole("textbox").first().inputValue()) === "123456";
    },
  },
  toast: {
    async click(page) {
      await trigger(page, "Show Toast").click();
      return shown(page, "Event has been created");
    },
  },
  sidebar: {
    async click(page) {
      const before = await onScreen(page);
      await page.getByRole("button", { name: /toggle sidebar/i }).first().click();
      await page.waitForTimeout(600);
      return before && !(await onScreen(page));
    },
    async shortcut(page) {
      await page.locator("main").last().click({ position: { x: 400, y: 200 } }).catch(() => {});
      await page.keyboard.press("Meta+b");
      await page.waitForTimeout(600);
      return !(await onScreen(page));
    },
  },
  calendar: {
    async click(page) {
      const caption = await page.locator('[role="status"], .rdp-caption_label, [class*="caption"]').first().textContent();
      await page.getByRole("button", { name: /next month/i }).first().click();
      await page.waitForTimeout(300);
      return (await page.locator('[role="status"], .rdp-caption_label, [class*="caption"]').first().textContent()) !== caption;
    },
  },
  questionnaire: {
    async click(page) {
      await page.getByRole("radio").first().click();
      await page.getByRole("button", { name: "Next" }).first().click();
      return shown(page, "Anything else?");
    },
  },
  trace: {
    async click(page) {
      await trigger(page, "Thought").click();
      return shown(page, "About it");
    },
  },
  "message-scroller": {
    async bottom(page) {
      return shown(page, "Message 20");
    },
  },
  "context-menu": {
    async click(page) {
      await page.getByText("Right click here").click({ button: "right" });
      return shown(page, "Reload");
    },
  },
  drawer: popup("Open Drawer", "Move Goal"),
  "hover-card": {
    async hover(page) {
      await trigger(page, "@nextjs").hover();
      return shown(page, "The React Framework", 2500);
    },
  },
  menubar: {
    async click(page) {
      await trigger(page, "File").click();
      return shown(page, "New Tab");
    },
    async arrows(page) {
      await trigger(page, "File").click();
      await shown(page, "New Tab");
      await page.keyboard.press("ArrowRight");
      return shown(page, "Undo");
    },
  },
};

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(`http://localhost:${PORT}/s/baseline`);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw new Error("server did not start");
}

const server = spawn("node_modules/.bin/next", ["start", "-p", String(PORT)], { stdio: "ignore" });
try {
  await waitForServer();
  const browser = await chromium.launch();
  const result = {};
  const parts = Object.keys(examples).filter((p) => !only || p === only);
  for (const part of parts) {
    result[part] = {};
    for (const side of ["s", "t"]) {
      const ex = examples[part];
      if (ex.only && ex.only !== side) continue;
      const url = `http://localhost:${PORT}/${side}/${part}`;
      const r = { js: {}, nojs: {}, errors: [] };

      // JavaScript on: downloads, errors, axe, accessibility tree, checks.
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const downloads = new Map();
      page.on("response", async (res) => {
        if (res.request().resourceType() !== "script") return;
        try {
          downloads.set(res.url(), zlib.gzipSync(await res.body(), { level: 9 }).length);
        } catch {}
      });
      page.on("pageerror", (e) => r.errors.push(e.message.slice(0, 200)));
      page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && r.errors.push(m.text().slice(0, 200)));
      await page.goto(url, { waitUntil: "load" });
      await page.waitForTimeout(1200);
      r.loaded = [...downloads.values()].reduce((a, b) => a + b, 0);
      await page.addScriptTag({ content: axe });
      const found = await page.evaluate(async () => {
        const out = await window.axe.run(document.querySelector("main"));
        return out.violations.map((v) => `${v.id} (${v.nodes.length})`);
      });
      r.axe = found;
      r.tree = await page.locator("main").first().ariaSnapshot();
      for (const [name, check] of Object.entries(checks[part] ?? {})) {
        await page.goto(url, { waitUntil: "load" });
        await page.waitForTimeout(700);
        try {
          r.js[name] = await check(page);
        } catch (e) {
          r.js[name] = false;
        }
      }
      r.afterUse = [...downloads.values()].reduce((a, b) => a + b, 0) - r.loaded;
      await context.close();

      // JavaScript off: the same checks.
      const off = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
      const p2 = await off.newPage();
      for (const [name, check] of Object.entries(checks[part] ?? {})) {
        await p2.goto(url);
        try {
          r.nojs[name] = await check(p2);
        } catch {
          r.nojs[name] = false;
        }
      }
      await off.close();
      result[part][side] = r;
      const fmt = (o) => Object.entries(o).map(([k, v]) => `${k}${v ? "✓" : "✗"}`).join(" ");
      console.log(part.padEnd(16), side, "js:", fmt(r.js), "| off:", fmt(r.nojs), "| axe:", r.axe.join(",") || "0", r.errors.length ? `| errors ${r.errors.length}` : "");
    }
  }
  await browser.close();
  fs.writeFileSync(only ? `results/check-${only}.json` : "results/check.json", JSON.stringify(result, null, 1));
} finally {
  server.kill();
}
