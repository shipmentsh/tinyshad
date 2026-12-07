import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";

const errors: string[] = [];

test.beforeEach(({ page }) => {
  errors.length = 0;
  page.on("pageerror", (error) => errors.push(error.message));
});
test.afterEach(() => expect(errors).toEqual([]));

function said(page: Page) {
  return page.evaluate(() => (window as unknown as { said: string[] }).said);
}

/** Moves a page to one case, once its effects ran. */
async function open(page: Page, name: string) {
  await page.goto(`/cases.html?${name}`);
  await page.locator("main > *").first().waitFor({ state: "attached" });
}

/** An element of a page, by what it says. */
function button(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true });
}

test("a site's ref is set once, beside ours", async ({ page }) => {
  await open(page, "refs");
  await button(page, "Dialog").click();
  await expect(page.getByRole("dialog", { name: "Title" })).toBeVisible();
  expect(await said(page)).toEqual([
    "a carousel-content",
    "b collapsible-content",
    "c tooltip-content",
    "d toggle-group",
    "e dialog-content",
    "f popover-content",
    "g accordion-item",
    "h tabs-list",
  ]);
});

test("a site's id is one others point to", async ({ page }) => {
  await open(page, "ids");
  const attribute = (name: string, what: string) => button(page, name).getAttribute(what);
  await expect(button(page, "Tooltip")).toHaveAttribute("aria-describedby", "tooltip");
  await button(page, "Tooltip").hover();
  await expect(page.locator("#tooltip")).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(page.locator("#tooltip")).toBeHidden();
  expect(await attribute("Collapsible", "aria-controls")).toBe("collapsible");
  await expect(page.locator("#tab")).toHaveAttribute("aria-controls", "panel");
  await expect(page.locator("#panel")).toHaveAttribute("aria-labelledby", "tab");
  await button(page, "Popover").click();
  await expect(page.locator("#popover")).toBeVisible();
  await expect(page.locator("#popover")).toHaveAttribute("data-side", "bottom");
  await button(page, "Menu").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#menu")).toBeVisible();
  await page.keyboard.press("Escape");
  expect(await attribute("Dialog", "commandfor")).toBe("dialog");
  await button(page, "Dialog").click();
  await expect(page.locator("#dialog")).toHaveAttribute("aria-labelledby", "title");
  await expect(page.getByRole("dialog", { name: "Title" })).toBeVisible();
});

test("a site's handlers run before ours, and can prevent them", async ({ page }) => {
  await open(page, "handlers");
  await button(page, "Popover").click();
  await expect(button(page, "Popover")).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await page.getByRole("checkbox").check();
  expect(await said(page)).toEqual(["popover", "popover", "checkbox", "true"]);
  await button(page, "Collapsible").click();
  await expect(button(page, "Collapsible")).toHaveAttribute("aria-expanded", "false");
  await button(page, "Dialog").click();
  const dialog = page.getByRole("dialog", { name: "Title" });
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await expect.poll(() => said(page)).toEqual(["popover", "popover", "checkbox", "true", "dialog"]);
  await expect(button(page, "Dialog")).toHaveAttribute("aria-expanded", "false");
});

test("an endless animation doesn't keep a popup open", async ({ page }) => {
  await open(page, "endless");
  await button(page, "Dialog").click();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toBeHidden();
  await button(page, "Popover").click();
  await expect(page.getByText("In it")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByText("In it")).toBeHidden();
});

test("an accordion opens what its site says", async ({ page }) => {
  await open(page, "accordion");
  await page.waitForTimeout(100);
  expect(await said(page)).toEqual([]);
  await page.getByText("B", { exact: true }).click();
  await expect(page.getByText("In b")).toBeHidden();
  await expect(page.getByText("In a")).toBeVisible();
  expect(await said(page)).toEqual(["b"]);
  await page.getByText("A", { exact: true }).click();
  await expect(page.getByText("In a")).toBeVisible();
  await page.getByText("C", { exact: true }).click();
  await page.getByText("C", { exact: true }).click();
  await page.getByText("Trace").click();
  await page.getByText("Trace").click();
  await page.waitForTimeout(100);
  const all = await said(page);
  expect(all).toEqual(["b", "", "c false", "c true", "trace false", "trace true"]);
});

test("an accordion's arrow keys pass by one in it", async ({ page }) => {
  await open(page, "accordion");
  const trigger = (name: string) =>
    page.locator("summary").filter({ hasText: new RegExp(`^${name}$`) });
  await trigger("C").focus();
  for (const name of ["D", "C"]) {
    await page.keyboard.press("ArrowDown");
    await expect(trigger(name)).toBeFocused();
  }
  await trigger("Inner").focus();
  await page.keyboard.press("ArrowDown");
  await expect(trigger("Inner")).toBeFocused();
});

test("the browser's search finds what a collapsible hides", async ({ page }) => {
  await open(page, "found");
  const panel = page.locator("[data-slot=collapsible-content]");
  await expect(panel).toHaveAttribute("hidden", "until-found");
  await panel.dispatchEvent("beforematch");
  await expect(panel).not.toHaveAttribute("hidden");
  for (const hidden of [true, false]) {
    await button(page, "Collapsible").click();
    if (hidden) await expect(panel).toHaveAttribute("hidden", "until-found");
    else await expect(panel).toBeVisible();
  }
});

test("an addon's popover stays open, and gives the focus to what's seen", async ({ page }) => {
  await open(page, "addon");
  await page.getByText("Addon").click();
  await expect(page.getByLabel("Second")).toBeFocused();
  await button(page, "Popover").click();
  await expect(button(page, "Shown")).toBeFocused();
  await page.getByText("In it").click();
  await expect(page.getByText("In it")).toBeVisible();
});

// A slide's padding, the gap before it, is under the edge of the view.
const SHOWN = { ratio: 0.85 };

test("fast presses each move a carousel", async ({ page }) => {
  await open(page, "carousel");
  const part = page.locator("[data-slot=carousel]").first();
  const next = part.getByRole("button", { name: "Next slide" });
  for (let press = 0; press < 3; press++) {
    await next.click();
    await page.waitForTimeout(60);
  }
  await expect(part.getByText("4")).toBeInViewport(SHOWN);
  await page.waitForTimeout(400);
  await next.click();
  await expect(part.getByText("5")).toBeInViewport(SHOWN);
  expect(await said(page)).toContain("scroll");
});

test("a carousel's arrow keys, right to left and in a dialog", async ({ page }) => {
  await open(page, "carousel");
  const rtl = page.locator("[data-slot=carousel]").nth(1);
  await rtl.locator("[data-slot=carousel-content] > div").focus();
  await page.keyboard.press("Alt+ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(rtl.getByText("2")).toBeInViewport(SHOWN);
  await button(page, "Dialog").click();
  const dialog = page.getByRole("dialog");
  await dialog.locator("[data-slot=carousel-content] > div").focus();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByText("2")).toBeInViewport(SHOWN);
});

test("keys with a modifier are the browser's, and one tab has the focus", async ({ page }) => {
  await open(page, "keys");
  const tab = (name: string) => page.getByRole("tab", { name });
  await page.keyboard.press("Tab");
  await expect(tab("B")).toBeFocused();
  for (const key of ["Alt+ArrowRight", "Control+ArrowRight", "Meta+ArrowRight", "Control+End"]) {
    await page.keyboard.press(key);
    await expect(tab("B")).toBeFocused();
  }
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  for (const name of ["B", "C"])
    await expect(tab(name)).toHaveAttribute("tabindex", name === "C" ? "0" : "-1");
  await expect(button(page, "Toggle")).toBeDisabled();
  await expect(button(page, "Collapsible")).toBeDisabled();
});

test("names", async ({ page }) => {
  await open(page, "names");
  for (const name of ["Price 1", "Price 2", "Size 1", "Size 2"])
    await expect(page.getByRole("slider", { name, exact: true })).toBeVisible();
  await page.evaluate(axe.source);
  const violations = await page.evaluate(async () => {
    const found = await (window as unknown as { axe: typeof axe }).axe.run("main");
    return found.violations.map(({ id }) => id);
  });
  expect(violations).toEqual([]);
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await button(page, "Copy").click();
});

test("without closedby, a drag out of a dialog leaves it open", async ({ page }) => {
  await page.addInitScript(() => {
    delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).closedBy;
    new MutationObserver(() => {
      document.querySelectorAll("[closedby]").forEach((one) => one.removeAttribute("closedby"));
    }).observe(document, { childList: true, subtree: true });
  });
  await open(page, "refs");
  await button(page, "Dialog").click();
  const dialog = page.getByRole("dialog", { name: "Title" });
  await dialog.getByText("Title").hover();
  await page.mouse.down();
  await page.mouse.move(5, 5);
  await page.mouse.up();
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("a site's colors in a layer win", async ({ page }) => {
  await open(page, "found");
  await page.addStyleTag({ content: "@layer base { :root { --background: rgb(1, 2, 3); } }" });
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(1, 2, 3)");
});

test("toasts wait while hovered, past their limit, and for a promise", async ({ page }) => {
  await open(page, "toasts");
  const toast = page.locator("[data-slot=toast]");
  for (let index = 0; index < 3; index++) await button(page, "Add").click();
  await expect(toast.filter({ visible: true })).toHaveText(["Toast 3", "Toast 2"]);
  await toast.first().hover();
  await page.waitForTimeout(800);
  await expect(toast.filter({ visible: true })).toHaveCount(2);
  await page.mouse.move(0, 0);
  await expect(toast).toHaveCount(0);

  await button(page, "Promise").click();
  await expect(toast).toHaveAttribute("data-type", "loading");
  await page.waitForTimeout(800);
  await expect(toast).toContainText("Saving");
  await button(page, "Resolve").click();
  await expect(toast).toHaveAttribute("data-type", "success");
  await expect(toast).toContainText("Saved");
  const { x, y, height } = (await toast.boundingBox())!;
  await page.mouse.move(x + 10, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + 100, y + height / 2, { steps: 5 });
  await page.mouse.up();
  await expect(toast).toHaveCount(0);
});

test("a range of one value", async ({ page }) => {
  await open(page, "empty");
  const [one, over] = await page.locator("[data-slot=progress]").all();
  await expect(one!).toHaveAttribute("data-complete", "");
  await expect(one!).toHaveCSS("--progress", "100");
  await expect(over!).toHaveCSS("--progress", "100");
  await expect(page.locator("[data-slot=slider-thumb]").first()).toHaveCSS("--at", "0%");
  const ends = page.locator("[dir=rtl] [data-slot=slider]");
  const track = (await ends.locator("[data-slot=slider-track]").boundingBox())!;
  const [low, high] = await ends.locator("[data-slot=slider-thumb]").all();
  const start = (await low!.boundingBox())!;
  const end = (await high!.boundingBox())!;
  expect(start.x + start.width).toBeCloseTo(track.x + track.width, 0);
  expect(end.x).toBeCloseTo(track.x, 0);
});
