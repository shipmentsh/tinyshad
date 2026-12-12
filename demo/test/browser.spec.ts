import { expect, test, type Locator, type Page } from "@playwright/test";
import axe from "axe-core";

const errors: string[] = [];

test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    const is404 = message.text().includes("404");
    if (message.type() === "error" && !is404) errors.push(message.text());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => new Promise((done) => requestIdleCallback(done)));
});

test.afterEach(() => expect(errors).toEqual([]));

async function box(locator: Locator) {
  return (await locator.boundingBox())!;
}

async function check(page: Page, selector = "body") {
  await page.evaluate(axe.source);
  const found = await page.evaluate(async (within) => {
    const { violations } = await (window as unknown as { axe: typeof axe }).axe.run(within, {
      rules: {
        "label-content-name-mismatch": { enabled: false },
        // The page has a main, and SidebarInset is one.
        "landmark-main-is-top-level": { enabled: false },
        "landmark-no-duplicate-main": { enabled: false },
        "landmark-unique": { enabled: false },
      },
    });
    return violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.html).join("\n")}`);
  }, selector);
  expect(found).toEqual([]);
}

test("dark on one element", async ({ page }) => {
  await page.addStyleTag({
    content: `
      :root { --background: #fff; --foreground: #000; }
      .dark { --background: #000; --foreground: #fff; }
    `,
  });
  const colors = await page.locator("#section .dark").evaluate((element) => {
    element.innerHTML = `<p class="text-muted-foreground"></p><p class="bg-primary"></p>`;
    const [text, button] = [...element.children].map((child) => getComputedStyle(child));
    return [text!.color, button!.backgroundColor];
  });
  expect(colors).toEqual([expect.stringMatching(/^oklab\(0\.99.* 0\.65\)$/), "rgb(255, 255, 255)"]);
});

for (const colorScheme of ["light", "dark"] as const)
  test(`nothing for axe to find, ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await check(page);
  });

test("no side scrolling on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 700 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test("dialog", async ({ page }) => {
  const trigger = page.locator("#dialog").getByRole("button", { name: "Open", exact: true });
  const dialog = page.getByRole("dialog", { name: "Edit" });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAccessibleDescription("Change your name.");
  await expect(page.locator("#dialog [aria-expanded=true]")).toHaveText("Open");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe(
    "hidden",
  );
  await check(page);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  await trigger.click();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await trigger.click();
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();
  await trigger.click();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
});

test("popups in a dialog", async ({ page }) => {
  await page.locator("#dialog").getByRole("button", { name: "Open", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Edit" });
  await dialog.getByRole("button", { name: "Options" }).click();
  await page.getByRole("menuitem", { name: "Reset" }).click();
  await expect(page.getByRole("menu")).toBeHidden();
  await dialog.getByRole("combobox", { name: "Inside" }).click();
  await page.getByRole("option", { name: "One" }).click();
  await expect(dialog.getByRole("combobox", { name: "Inside" })).toHaveText("One");
  await dialog.getByRole("button", { name: "Options" }).click();
  await expect(page.getByRole("menu")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(dialog).toBeVisible();
});

test("a dialog in a dialog", async ({ page }) => {
  const open = page.locator("#dialog").getByRole("button", { name: "Open", exact: true });
  await open.click();
  const dialog = page.getByRole("dialog", { name: "Edit" });
  await dialog.getByRole("button", { name: "Inner" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Inner" })).toBeHidden();
  await expect(dialog).toBeVisible();
  await expect(open).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(open).toHaveAttribute("aria-expanded", "false");
});

test("a dialog beside the page", async ({ page }) => {
  const part = page.locator("#dialog");
  const trigger = part.getByRole("button", { name: "Beside" });
  const dialog = page.getByRole("dialog", { name: "Beside" });
  await trigger.click();
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  const { x, width } = await box(dialog);
  expect(Math.abs(x + width / 2 - page.viewportSize()!.width / 2)).toBeLessThan(10);
  await check(page, "#dialog");
  await dialog.getByRole("button", { name: "Options" }).click();
  await page.getByRole("menuitem", { name: "Reset" }).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
  await trigger.click();
  await dialog.getByRole("button", { name: "Close" }).focus();
  await page.keyboard.press("Tab");
  await expect(dialog).toBeHidden();

  await part.getByRole("button", { name: "Staying" }).click();
  const staying = page.getByRole("dialog", { name: "Staying" });
  await page.evaluate(() => {
    const widget = document.createElement("button");
    widget.textContent = "Widget";
    widget.style.cssText = "position: fixed; inset: auto auto 0 0; z-index: 9999";
    widget.onclick = () => widget.remove();
    document.body.append(widget);
  });
  await page.getByRole("button", { name: "Widget" }).click();
  await expect(page.getByRole("button", { name: "Widget" })).toHaveCount(0);
  await expect(staying).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(staying).toBeHidden();
});

test("a controlled dialog", async ({ page }) => {
  const part = page.locator("#dialog");
  const dialog = page.getByRole("dialog", { name: "Controlled" });
  await part.getByRole("button", { name: "Controlled" }).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await part.getByRole("button", { name: "Controlled" }).click();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await part.getByRole("button", { name: "Controlled" }).click();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("a dialog whose closing is refused", async ({ page }) => {
  await page.locator("#dialog").getByRole("button", { name: "Kept" }).click();
  const dialog = page.getByRole("dialog", { name: "Kept" });
  for (let asked = 0; asked < 4; asked++) {
    await expect(dialog).toContainText(`Asked ${asked}`);
    await page.keyboard.press("Escape");
  }
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Really" }).click();
  await expect(dialog).toBeHidden();
});

test("alert dialog", async ({ page }) => {
  await page.locator("#alert-dialog").getByRole("button", { name: "Delete" }).click();
  const dialog = page.getByRole("alertdialog", { name: "Sure?" });
  await expect(dialog).toBeVisible();
  await check(page);
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Yes" }).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "No" }).click();
  await expect(dialog).toBeHidden();
});

test("sheet", async ({ page }) => {
  const { width, height } = page.viewportSize()!;
  for (const side of ["top", "right", "bottom", "left"]) {
    await page.locator("#sheet").getByRole("button", { name: side }).click();
    const sheet = page.getByRole("dialog", { name: `From the ${side}` });
    const at = await box(sheet);
    const upright = side === "left" || side === "right";
    expect(upright ? at.height : at.width).toBe(upright ? height : width);
    if (side === "right") expect(at.x + at.width).toBe(width);
    if (side === "bottom") expect(at.y + at.height).toBe(height);
    if (side === "left") expect(at.x).toBe(0);
    if (side === "top") expect(at.y).toBe(0);
    await sheet.getByRole("button", { name: "Done" }).click();
    await expect(sheet).toBeHidden();
  }
});

// What a site would add: shadcn's animations.
async function animate(page: Page) {
  await page.addStyleTag({
    content: `
      @keyframes away { to { opacity: 0; } }
      :is(dialog, [popover])[data-ending-style] { animation: away 0.4s; }
      dialog[data-ending-style]::backdrop { animation: away 0.4s; }
    `,
  });
}

test("closing animations", async ({ page }) => {
  await animate(page);
  const leaving = page.locator("[data-ending-style]");
  const part = page.locator("#dialog");
  for (const close of ["Escape", "Close", "outside"]) {
    await part.getByRole("button", { name: "Open", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Edit" });
    if (close === "Escape") await page.keyboard.press("Escape");
    if (close === "Close") await dialog.getByRole("button", { name: "Close" }).click();
    if (close === "outside") await page.mouse.click(5, 5);
    await expect(leaving).toBeVisible();
    await expect(dialog).toBeHidden();
    await expect(leaving).toHaveCount(0);
  }
  await part.getByRole("button", { name: "Controlled" }).click();
  await page.keyboard.press("Escape");
  await expect(leaving).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Controlled" })).toBeHidden();

  await page.locator("#popover").getByRole("button", { name: "bottom", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(leaving).toBeVisible();
  await expect(leaving).toHaveCount(0);
  await expect(page.locator("#popover [popover]").first()).toBeHidden();

  // The mouse on a panel that's closing doesn't open it again.
  const menu = page.locator("#navigation-menu");
  const one = menu.getByRole("link", { name: "One" });
  await menu.getByRole("button", { name: "Products" }).hover();
  await expect(one).toBeVisible();
  await menu.getByRole("button", { name: "Company" }).hover();
  await expect(leaving).toBeVisible();
  const { x, y } = await box(one);
  await page.mouse.move(x + 1, y + 1);
  await expect(menu.getByRole("link", { name: "About" })).toBeVisible();
  await expect(leaving).toHaveCount(0);
  await page.waitForTimeout(300);
  await expect(one).toBeHidden();
});

test("a popover without room says where it went", async ({ page }) => {
  const trigger = page.locator("#popover").getByRole("button", { name: "bottom", exact: true });
  const popover = page.getByRole("dialog", { name: "On bottom" });
  for (const [block, side] of [
    ["end", "top"],
    ["start", "bottom"],
  ] as const) {
    await trigger.evaluate((element, to) => element.scrollIntoView({ block: to }), block);
    await trigger.click();
    await expect(popover).toHaveAttribute("data-side", side);
    const above = (await box(popover)).y < (await box(trigger)).y;
    expect(above).toBe(side === "top");
    await page.keyboard.press("Escape");
    await expect(popover).toBeHidden();
  }
});

test("popover", async ({ page }) => {
  const part = page.locator("#popover");
  await part.evaluate((element) => element.scrollIntoView({ block: "center" }));
  for (const side of ["top", "bottom", "left", "right", "inline-start", "inline-end"]) {
    const trigger = part.getByRole("button", { name: side, exact: true });
    const popover = page.getByRole("dialog", { name: `On ${side}` });
    await trigger.click();
    await expect(popover).toBeVisible();
    await expect(popover.getByRole("textbox")).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const from = await box(trigger);
    const at = await box(popover);
    if (side === "top") expect(from.y - at.y - at.height).toBeCloseTo(8, 0);
    if (side === "bottom") expect(at.y - from.y - from.height).toBeCloseTo(8, 0);
    if (/left|start/.test(side)) expect(from.x - at.x - at.width).toBeCloseTo(8, 0);
    if (/right|inline-end/.test(side)) expect(at.x - from.x - from.width).toBeCloseTo(8, 0);
    await page.keyboard.press("Escape");
    await expect(popover).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test("a popover's alignment", async ({ page }) => {
  for (const align of ["start", "end"]) {
    const trigger = page.locator("#popover").getByRole("button", { name: align, exact: true });
    await trigger.click();
    const from = await box(trigger);
    const at = await box(page.getByRole("dialog", { name: align }));
    const off = align === "start" ? at.x - from.x : at.x + at.width - from.x - from.width;
    expect(off).toBeCloseTo(10, 0);
    await trigger.click();
    await expect(page.getByRole("dialog", { name: align })).toBeHidden();
  }
});

test("a popover closes when focus leaves it, or when its site says so", async ({ page }) => {
  const part = page.locator("#popover");
  await part.getByRole("button", { name: "bottom", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Field bottom" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("dialog", { name: "On bottom" })).toBeHidden();

  await part.getByRole("button", { name: "Controlled" }).click();
  await page.getByRole("button", { name: "Close it" }).click();
  await expect(page.getByRole("dialog", { name: "Controlled" })).toBeHidden();
  await part.getByRole("button", { name: "Controlled" }).click();
  await expect(page.getByRole("dialog", { name: "Controlled" })).toBeVisible();
});

test("a menu in a popover and in a short dialog", async ({ page }) => {
  const menu = page.getByRole("menu");
  async function beside(within: Locator) {
    const trigger = within.getByRole("button", { name: "Options" });
    await trigger.click();
    const [button, list] = [await box(trigger), await box(menu)];
    expect(Math.abs(list.x - button.x)).toBeLessThan(10);
    expect(await menu.evaluate((element) => element.scrollHeight - element.clientHeight)).toBe(0);
    await menu.getByRole("menuitem", { name: "Delete" }).click();
    await expect(menu).toBeHidden();
    await expect(within).toBeVisible();
  }
  await page.locator("#popover").getByRole("button", { name: "start", exact: true }).click();
  await beside(page.getByRole("dialog", { name: "start" }));
  await page.keyboard.press("Escape");
  await page.locator("#dialog").getByRole("button", { name: "Beside" }).click();
  await beside(page.getByRole("dialog", { name: "Beside" }));
});

test("right to left", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Right to left" });
  await trigger.click();
  const at = await box(page.getByRole("dialog", { name: "Right to left" }));
  expect(at.x + at.width).toBeLessThanOrEqual((await box(trigger)).x);
});

test("navigation menu, with a mouse", async ({ page }) => {
  const part = page.locator("#navigation-menu");
  const products = part.getByRole("button", { name: "Products" });
  const one = part.getByRole("link", { name: "One" });
  await products.hover();
  await expect(one).toBeVisible();
  await expect(products).toHaveAttribute("aria-expanded", "true");
  const at = await box(part.locator("[popover]:popover-open"));
  expect(at.x).toBeCloseTo((await box(products)).x, 0);
  expect(at.y).toBeGreaterThan((await box(products)).y + 30);
  await products.click();
  await expect(one).toBeVisible();
  await one.hover();
  await page.waitForTimeout(300);
  await expect(one).toBeVisible();
  await part.getByRole("button", { name: "Company" }).hover();
  await expect(part.getByRole("link", { name: "About" })).toBeVisible();
  await expect(one).toBeHidden();
  await page.mouse.move(5, 5);
  await expect(part.getByRole("link", { name: "About" })).toBeHidden();
  await products.hover();
  await one.click();
  await expect(one).toBeHidden();
  await expect(page).toHaveURL(/#one$/);
});

test("navigation menu, with a keyboard", async ({ page }) => {
  const part = page.locator("#navigation-menu");
  const products = part.getByRole("button", { name: "Products" });
  const one = part.getByRole("link", { name: "One" });
  await products.focus();
  await page.keyboard.press("Enter");
  await expect(one).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(one).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(one).toBeHidden();
  await expect(products).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(part.getByRole("button", { name: "Company" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(part.getByRole("link", { name: "About" })).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(part.getByRole("link", { name: "Pricing" })).toBeFocused();
  await expect(part.getByRole("link", { name: "About" })).toBeHidden();
});

test("navigation menu, by touch", async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true });
  const page = await context.newPage();
  await page.goto("/");
  const part = page.locator("#navigation-menu");
  await part.getByRole("button", { name: "Products" }).tap();
  await expect(part.getByRole("link", { name: "One" })).toBeVisible();
  await part.getByRole("button", { name: "Products" }).tap();
  await expect(part.getByRole("link", { name: "One" })).toBeHidden();
  await context.close();
});

test("hover card", async ({ page }) => {
  const part = page.locator("#hover-card");
  await part.getByRole("link", { name: "@nextjs" }).hover();
  await expect(part.getByText("The React Framework.")).toBeVisible();
  await part.getByRole("link", { name: "More" }).hover();
  await page.waitForTimeout(500);
  await expect(part.getByText("The React Framework.")).toBeVisible();
  await page.mouse.move(5, 5);
  await expect(part.getByText("The React Framework.")).toBeHidden();
  await check(page, "#hover-card");
});

test("accordion", async ({ page }) => {
  const part = page.locator("#accordion");
  const item = (text: string) => part.locator("details", { hasText: text });
  await expect(part.getByText("First")).toBeVisible();
  await item("Two").locator("summary").click();
  await expect(part.getByText("Second")).toBeVisible();
  await expect(part.getByText("First")).toBeHidden();
  await item("Two").locator("summary").press("Enter");
  await expect(part.getByText("Second")).toBeHidden();
  await item("Three").locator("summary").click();
  await expect(part.getByText("Third")).toBeHidden();
  await item("Four").locator("summary").click();
  await item("Five").locator("summary").click();
  await expect(part.getByText("Fourth")).toBeVisible();
  await expect(part.getByText("Fifth")).toBeVisible();
});

test("carousel", async ({ page }) => {
  for (const index of [0, 1]) {
    const carousel = page.getByRole("region").and(page.locator("[data-slot=carousel]")).nth(index);
    const previous = carousel.getByRole("button", { name: "Previous slide" });
    const next = carousel.getByRole("button", { name: "Next slide" });
    await expect(previous).toBeDisabled();
    await next.click();
    await expect(previous).toBeEnabled();
    await expect(carousel.getByText(/ 2$/)).toBeInViewport();
    await page.waitForTimeout(600);
    await next.click();
    await expect(next).toBeDisabled();
    await page.waitForTimeout(600);
    await previous.click();
    await expect(next).toBeEnabled();
  }
});

test("a carousel's api", async ({ page }) => {
  const part = page.locator("#carousel-api");
  // Four slides of half the width stop three times, as in Embla.
  await expect(part.getByText("Photo 1 of 3")).toBeVisible();
  await part.getByRole("button", { name: "Last" }).click();
  await expect(part.getByText("Photo 3 of 3")).toBeVisible();
  await part.locator("[data-slot=carousel-content] > div").press("ArrowLeft");
  await expect(part.getByText("Photo 2 of 3")).toBeVisible();
});

test("dragging a carousel", async ({ page }) => {
  async function drag(list: Locator, x: number, y: number, wait = 350) {
    await list.scrollIntoViewIfNeeded();
    const at = await box(list);
    const [left, top] = [at.x + at.width / 2, at.y + at.height / 2];
    await page.mouse.move(left, top);
    await page.mouse.down();
    await page.mouse.move(left + x, top + y, { steps: 5 });
    await page.waitForTimeout(wait);
    await page.mouse.up();
  }
  const scrolled = (list: Locator) =>
    list.evaluate((element) => [element.scrollLeft, element.scrollTop]);
  const settled = (list: Locator, to: number[]) =>
    expect.poll(() => scrolled(list), { intervals: [700] }).toEqual(to);

  const rows = page.locator("#carousel [data-slot=carousel-content] > div");
  await expect(rows).toHaveCount(2);
  const [wide, tall] = await rows.all();
  // The row reaches under the view by the gap before each slide.
  const { width } = await box(wide!);
  const step = Math.round(width);
  await drag(wide!, -100, 0);
  await settled(wide!, [0, 0]);
  await drag(wide!, -100, 0, 0);
  await settled(wide!, [step, 0]);
  await drag(wide!, -step * 0.6, 0);
  await settled(wide!, [Math.round(width * 2), 0]);
  await drag(wide!, 100, 0, 0);
  await settled(wide!, [step, 0]);

  await drag(tall!, 0, -100);
  await settled(tall!, [0, Math.round((await box(tall!)).height)]);
  await drag(tall!, 0, 30, 0);
  await settled(tall!, [0, 0]);

  const photos = page.locator("#carousel-api [data-slot=carousel-content] > div");
  const link = photos.getByRole("link", { name: "Photo 1" });
  await photos.evaluate((element) => element.setAttribute("dir", "rtl"));
  const { x, y } = await box(link);
  await page.mouse.move(x + 5, y + 5);
  await page.mouse.down();
  await page.mouse.move(x - 400, y + 5, { steps: 5 });
  await page.mouse.move(x + 5, y + 5, { steps: 5 });
  await page.mouse.up();
  await expect(photos).not.toHaveAttribute("data-dragging");
  expect(page.url()).not.toContain("#photo");
  await drag(photos, 60, 0, 0);
  await settled(photos, [-Math.round((await box(photos)).width / 2), 0]);
  await photos.getByRole("link", { name: "Photo 2" }).click();
  expect(page.url()).toContain("#photo-2");
});

test("progress", async ({ page }) => {
  const part = page.locator("#progress");
  await expect(part).toMatchAriaSnapshot(`
    - text: Uploading
    - progressbar "Uploading"
    - progressbar "Waiting"
  `);
  const bar = await box(part.locator("[data-slot=progress-track]").first());
  const done = await box(part.locator("[data-slot=progress-indicator]").first());
  expect(done.width / bar.width).toBeCloseTo(0.4);
});

test("collapsible and tabs", async ({ page }) => {
  await page.getByRole("button", { name: "More" }).first().click();
  await expect(page.getByText("There it is")).toBeVisible();
  const more = page.getByRole("button", { name: "More" }).first();
  await expect(more).toHaveAttribute("aria-expanded", "true");
  await more.press("Enter");
  await expect(page.getByText("There it is")).toBeHidden();
  const tabs = page.locator("#tabs");
  await tabs.getByRole("tab", { name: "Code" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(tabs.getByRole("tabpanel", { name: "Preview" })).toBeVisible();
  await expect(tabs.getByText("The code")).toBeHidden();
  await page.keyboard.press("Home");
  await expect(tabs.getByRole("tab", { name: "Code" })).toBeFocused();
  await expect(tabs.getByRole("tab", { name: "Code" })).toHaveAttribute("aria-selected", "false");
});

test("copying code", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.locator("#code-block").getByRole("button", { name: "Copy" }).first().click();
  await expect(page.locator("#code-block").getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("hello");
});

for (const css of [true, false])
  test(`on this page, ${css ? "by CSS" : "where CSS can't"}`, async ({ page }) => {
    if (!css)
      await page.addInitScript(() => {
        const supports = CSS.supports.bind(CSS);
        CSS.supports = (...args: [string]) =>
          !args[0].startsWith("scroll-target") && supports(...args);
      });
    await page.reload();
    const links = page.locator("[data-slot=on-this-page-link]");
    const current = css ? ":target-current" : "[aria-current=location]";
    await links.first().waitFor();
    const marked = () =>
      links.evaluateAll((all, current) => all.findIndex((one) => one.matches(current)), current);
    for (const [id, at] of [
      ["code-block", 1],
      ["pagination", 2],
      ["typeset", 3],
    ] as const) {
      await page.evaluate((id) => document.getElementById(id)!.scrollIntoView(), id);
      await expect.poll(marked).toBe(at);
    }
  });

test("checkbox, switch and radio group", async ({ page }) => {
  const checkbox = page.locator("#checkbox").getByRole("checkbox", { name: "Controlled" });
  const toggle = page.locator("#switch").getByRole("switch", { name: "Controlled" });
  await checkbox.click();
  await expect(toggle).toBeChecked();
  await toggle.press("Space");
  await expect(checkbox).not.toBeChecked();
  const some = page.getByRole("checkbox", { name: "Some" });
  expect(await some.evaluate((input: HTMLInputElement) => input.indeterminate)).toBe(true);
  const free = page.getByRole("radio", { name: "Free" });
  await expect(page.getByRole("radio", { name: "Pro" })).toBeChecked();
  await free.click();
  await expect(free).toBeChecked();
  await page.getByRole("radio", { name: "B", exact: true }).press("ArrowUp");
  await expect(page.getByRole("radio", { name: "A", exact: true })).toBeChecked();
  const fixed = page.getByRole("radiogroup", { name: "Fixed" });
  await fixed.getByText("No").click();
  await fixed.getByRole("radio", { name: "Yes" }).press("ArrowDown");
  await expect(fixed.getByRole("radio", { name: "Yes" })).toBeChecked();
});

test("input group, one-time code", async ({ page }) => {
  await page.locator("#input-group svg").click();
  await expect(page.getByRole("textbox", { name: "Search" })).toBeFocused();
  await page.locator("#input-group").getByText("Markdown").click();
  await expect(page.getByRole("textbox", { name: "Message" })).toBeFocused();
  await page.getByRole("textbox", { name: "Code" }).pressSequentially("1234");
  await expect(page.locator("[data-slot=input-otp-slot]")).toHaveText(["1", "2", "3", "4"]);
});

test("select and combobox", async ({ page }) => {
  const select = page.getByRole("combobox", { name: "Fruit", exact: true });
  await select.click();
  await check(page, "[data-slot=select-content]");
  await page.getByRole("option", { name: "Banana" }).click();
  await expect(select).toHaveText("Banana");

  const one = page.getByRole("combobox", { name: "One fruit" });
  await one.fill("ch");
  await expect(page.getByRole("option")).toHaveText(["Cherry"]);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(one).toHaveValue("Cherry");
  await page.locator("#combobox").getByRole("button", { name: "Clear" }).click();
  await expect(one).toHaveValue("");
  await one.fill("zzz");
  await expect(page.getByText("Nothing found")).toBeVisible();
  await page.keyboard.press("Escape");

  await page.getByRole("combobox", { name: "Many fruits" }).click();
  await page.getByRole("option", { name: "Cherry" }).click();
  await expect(page.locator("[data-slot=combobox-chip]")).toHaveText(["Apple", "Cherry"]);
  await page.keyboard.press("Escape");
  const apple = page.locator("[data-slot=combobox-chip]", { hasText: "Apple" });
  await apple.getByRole("button", { name: "Remove" }).click();
  await expect(page.locator("[data-slot=combobox-chip]")).toHaveText(["Cherry"]);
});

test("slider, toggle, calendar", async ({ page }) => {
  const volume = page.getByRole("slider", { name: "Volume" });
  await volume.press("ArrowRight");
  await expect(volume).toHaveValue("51");
  const low = page.locator("#slider").getByRole("slider", { name: "Range" }).first();
  const high = page.locator("#slider").getByRole("slider", { name: "Range" }).last();
  await low.press("PageUp");
  await expect(low).toHaveValue("30");
  await high.press("Shift+ArrowLeft");
  await expect(high).toHaveValue("70");
  await high.press("End");
  await expect(high).toHaveValue("100");
  const range = await box(page.locator("#slider [data-slot=slider]").nth(1));
  await page.mouse.move(range.x + range.width * 0.3, range.y + range.height / 2);
  await page.mouse.down();
  await page.mouse.move(range.x + range.width / 2, range.y + range.height / 2);
  await expect(low).toHaveValue("50");
  await expect(low).toBeFocused();
  await page.mouse.move(range.x + range.width + 50, range.y);
  await page.mouse.up();
  await expect(low).toHaveValue("100");
  await page.mouse.move(range.x, range.y);
  await expect(low).toHaveValue("100");
  const height = page.locator("#slider").getByRole("slider", { name: "Height" });
  await height.scrollIntoViewIfNeeded();
  const track = await box(page.locator("#slider [data-slot=slider] > div").last());
  await page.mouse.click(track.x + track.width / 2, track.y + 4);
  await expect(height).toHaveValue("100");

  const bold = page.locator("#toggle").getByRole("button", { name: "Bold" });
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "true");
  const right = page.locator("#toggle-group").getByRole("button", { name: "Right" });
  await right.click();
  await expect(right).toHaveAttribute("aria-pressed", "true");
  const left = page.locator("#toggle-group").getByRole("button", { name: "Left" });
  await expect(left).toHaveAttribute("aria-pressed", "false");
  await expect(left).toHaveAttribute("data-variant", "outline");
  await right.press("ArrowRight");
  await expect(left).toBeFocused();
  await expect(right).toHaveAttribute("tabindex", "-1");
  await left.press("End");
  await expect(right).toBeFocused();

  const calendar = page.locator("[data-slot=calendar]").first();
  await calendar.getByText("24", { exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(calendar.getByText("25", { exact: true })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(calendar.locator("[data-selected-single=true]")).toHaveText("25");
  await calendar.getByRole("button", { name: /next/i }).click();
  await expect(calendar.getByText("December 2026")).toBeVisible();
});

test("dropdown menu", async ({ page }) => {
  const trigger = page.locator("#dropdown-menu").getByRole("button", { name: "Options" });
  await trigger.click();
  await check(page, "[data-slot=dropdown-menu-content]");
  await page.getByRole("menuitemcheckbox", { name: "Bold" }).click();
  await expect(page.getByRole("menuitemcheckbox", { name: "Bold" })).toBeChecked();
  await page.getByRole("menuitem", { name: "More" }).hover();
  await expect(page.getByRole("menuitem", { name: "Deep" })).toBeVisible();
  await page.getByRole("menuitem", { name: "Settings" }).click();
  await expect(page).toHaveURL(/#settings$/);
  await expect(page.getByRole("menu")).toBeHidden();
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "Reset" })).toBeFocused();
});

test("tooltip", async ({ page }) => {
  await page.locator("#tooltip").getByRole("button", { name: "Hover" }).hover();
  const hover = page.locator("#tooltip").getByRole("button", { name: "Hover" });
  const tip = page.getByRole("tooltip", { name: "A tip" });
  await expect(tip).toBeVisible();
  await expect(hover).toHaveAccessibleDescription("A tip");
  const above = await box(tip);
  const below = await box(hover);
  expect(above.y + above.height).toBeCloseTo(below.y - 4, 0);
  expect(above.x + above.width / 2).toBeCloseTo(below.x + below.width / 2, 0);
  await tip.hover();
  await page.waitForTimeout(200);
  await expect(tip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
  const link = page.locator("#tooltip").getByRole("link", { name: "Link" });
  await link.hover();
  await expect(page.getByText("Another tip")).toBeVisible();
  await expect(link).toHaveAttribute("href", "#tooltip");
  await expect(tip).toBeHidden();
  await page.mouse.move(0, 0);
  await expect(page.getByText("Another tip")).toBeHidden();

  await page.locator("#tooltip").getByRole("button", { name: "Wait" }).hover();
  await page.waitForTimeout(150);
  await expect(page.getByText("A slow tip")).toBeHidden();
  await expect(page.getByText("A slow tip")).toBeVisible();
  await page.locator("#tooltip").getByRole("button", { name: "Wait" }).click();
  await expect(page.getByText("A slow tip")).toBeHidden();
  await hover.focus();
  await page.keyboard.press("Tab");
  await expect(page.getByText("Another tip")).toBeVisible();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByText("Another tip")).toBeHidden();
  await expect(tip).toBeVisible();
});

test("toast", async ({ page }) => {
  await page.locator("#toast").getByRole("button", { name: "Toast" }).click();
  const toast = page.locator("[data-slot=toast]");
  await expect(toast).toContainText("SavedAll of it.");
  await check(page, "[data-slot=toast-viewport]");
  await toast.hover();
  await page.getByRole("button", { name: "Close toast" }).click();
  await expect(toast).toHaveCount(0);
  await page.locator("#toast").getByRole("button", { name: "Error" }).click();
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(toast).toHaveCount(0);
});

test("a toast closes when swiped far enough", async ({ page }) => {
  await page.locator("#toast").getByRole("button", { name: "Toast" }).click();
  const toast = page.locator("[data-slot=toast]");
  const { x, y, height } = await box(toast);
  const swipe = async (by: number) => {
    await page.mouse.move(x + 10, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(x + 10 + by, y + height / 2, { steps: 5 });
    await expect(toast).toHaveAttribute("data-swiping", "");
    await page.mouse.up();
  };
  await swipe(20);
  await expect(toast).not.toHaveAttribute("data-swiping");
  await expect(toast).toHaveCount(1);
  await swipe(80);
  await expect(toast).toHaveCount(0);
});

test("toasts animate in and out", async ({ page }) => {
  await page.addStyleTag({
    content: `
      [data-slot=toast] { transition: opacity 0.4s; }
      [data-slot=toast]:is([data-starting-style], [data-ending-style]) { opacity: 0; }
    `,
  });
  await page.locator("#toast").getByRole("button", { name: "Toast" }).click();
  const toast = page.locator("[data-slot=toast]");
  await expect.poll(() => toast.evaluate((one) => one.getAnimations().length)).toBe(1);
  await expect(toast).toHaveCSS("opacity", "1");
  await toast.hover();
  await page.getByRole("button", { name: "Close toast" }).click();
  await expect(toast).toHaveAttribute("data-ending-style", "");
  await expect(toast).toHaveAttribute("data-closed", "");
  await expect(toast).toHaveCount(0);
});

test("a toast above dialogs", async ({ page }) => {
  await page.locator("#dialog").getByRole("button", { name: "Open", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Edit" });
  const { height } = await box(dialog);
  const toast = page.locator("[data-slot=toast]");
  await dialog.getByRole("button", { name: "Tell" }).click();
  await expect(dialog.locator(toast)).toContainText("Kept for now");
  expect((await box(dialog)).height).toBe(height);
  await check(page, "[data-slot=toast-viewport]");
  await toast.hover();
  await page.getByRole("button", { name: "Close toast" }).click();
  await expect(toast).toHaveCount(0);
  await expect(dialog).toBeVisible();

  await dialog.getByRole("button", { name: "Tell" }).click();
  await dialog.getByRole("button", { name: "Inner" }).click();
  const inner = page.getByRole("dialog", { name: "Inner" });
  await expect(inner.locator(toast)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(inner).toBeHidden();
  await toast.hover();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(toast).toBeVisible();
  await page.getByRole("button", { name: "Close toast" }).click();
  await expect(toast).toHaveCount(0);
});

test("command", async ({ page }) => {
  const part = page.locator("#command");
  await part.getByPlaceholder("Search").fill("pri");
  await expect(part.getByRole("option")).toHaveText(["Pricing"]);
  await part.getByRole("button", { name: "Palette" }).click();
  const palette = page.getByRole("dialog", { name: "Command Palette" });
  await expect(palette.getByPlaceholder("Type a command")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(palette).toBeHidden();
});

test("sidebar", async ({ page, context }) => {
  const part = page.locator("#sidebar");
  const link = part.getByRole("link", { name: "Install" });
  await expect(link).toHaveAttribute("aria-current", "page");
  await part.getByRole("button", { name: "Toggle Sidebar" }).click();
  await expect(link).toBeHidden();
  const cookies = await context.cookies();
  expect(cookies.find(({ name }) => name === "sidebar_state")?.value).toBe("false");
  await page.keyboard.press("ControlOrMeta+b");
  await expect(link).toBeVisible();

  await page.setViewportSize({ width: 400, height: 700 });
  await expect(link).toBeHidden();
  await part.getByRole("button", { name: "Toggle Sidebar" }).click();
  await expect(page.getByRole("dialog", { name: "Sidebar" })).toBeVisible();
  await expect(link).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(link).toBeHidden();
});

test("a sidebar of icons", async ({ page }) => {
  const part = page.locator("#sidebar-icons");
  const sidebar = part.locator("[data-slot=sidebar]");
  const home = part.getByRole("button", { name: "Home" });
  const inbox = part.getByRole("link", { name: "Inbox" });
  await expect(sidebar).toHaveAttribute("data-collapsible", "icon");
  expect((await box(sidebar)).width).toBe(64);
  expect((await box(home)).width).toBe(32);
  await home.hover();
  await expect(page.getByRole("tooltip", { name: "Home" })).toBeVisible();
  const tip = await box(page.getByRole("tooltip", { name: "Home" }));
  expect(tip.x).toBeGreaterThan((await box(home)).x + 32);
  await page.mouse.move(0, 0);
  await part.getByRole("button", { name: "Toggle Sidebar" }).last().click();
  expect((await box(sidebar)).width).toBe(256);
  await expect(part.getByText("Account")).toBeVisible();
  await inbox.hover();
  await expect(page.getByRole("tooltip", { name: "Inbox" })).toBeHidden();
  await part.locator("[data-slot=sidebar-rail]").click();
  await expect(part.getByText("Account")).toBeHidden();
});

test("messages, a questionnaire and a trace", async ({ page }) => {
  const scroller = page.locator("#message-scroller");
  await scroller.scrollIntoViewIfNeeded();
  await expect(scroller.getByText("Message 8")).toBeInViewport();
  await scroller.getByRole("button", { name: "Another" }).click();
  await expect(scroller.getByText("Message 9")).toBeInViewport();

  const form = page.locator("#questionnaire");
  await form.getByRole("button", { name: "Next" }).click();
  await expect(form.getByRole("alert")).toBeVisible();
  await form.getByRole("radio", { name: "Large" }).check();
  await form.getByRole("button", { name: "Next" }).click();
  await form.getByRole("textbox", { name: "Note" }).fill("no");
  await form.getByRole("button", { name: "Submit" }).click();
  await expect(form.getByText("size=l&note=no")).toBeVisible();

  await page.locator("#trace summary").click();
  await expect(page.getByText("About it")).toBeVisible();
});

test("high contrast", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  const boxes = page.locator("input[type=checkbox]:not([role=switch]), input[type=radio]");
  for (const look of await boxes.evaluateAll((all) =>
    all.map((one) => getComputedStyle(one).appearance),
  ))
    expect(look).toBe("auto");
  const thumb = (checked: boolean) =>
    page
      .getByRole("switch", { checked })
      .first()
      .evaluate((one) => {
        const [back, front] = [getComputedStyle(one), getComputedStyle(one, "::before")];
        return back.backgroundColor !== front.backgroundColor;
      });
  expect(await thumb(false)).toBe(true);
  expect(await thumb(true)).toBe(true);
});
