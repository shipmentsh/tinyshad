import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { renderToString } from "react-dom/server";
import { expect, test, vi } from "vite-plus/test";

import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Button } from "../../ui/button";
import { Checkbox } from "../../ui/checkbox";
import { Field } from "../../ui/field";
import { Grid } from "../../ui/grid";
import { App } from "../app";

test("renders on the server without a warning", () => {
  const warned = vi.spyOn(console, "error");
  const html = renderToString(<App />);
  expect(warned).not.toHaveBeenCalled();
  for (const part of ["dialog", "accordion", "calendar", "trace"])
    expect(html).toContain(`id="${part}"`);
});

test("a class from outside wins", () => {
  expect(renderToString(<Button className="px-2">Save</Button>)).toMatch(/class="[^"]*px-2"/);
  expect(renderToString(<Button className="px-2">Save</Button>)).not.toContain("px-4");
  expect(renderToString(<Button href="/a">Save</Button>)).toMatch(/^<a .*href="\/a"/);
  expect(renderToString(<Grid columns="2 md:1/3" />)).toContain("grid-cols-2 md:grid-cols-1-3");
});

test("a Checkbox without handlers has none", () => {
  const given = Object.entries(Checkbox({}).props as object).filter(([, value]) => value);
  expect(given.filter(([key]) => /^on|ref/.test(key))).toEqual([]);
});

test("names are once", () => {
  const avatar = (
    <Avatar>
      <AvatarImage src="/a.png" alt="Ada" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
  expect(renderToString(avatar)).toMatch(/<span [^>]*aria-hidden="true"[^>]*>AL</);
  expect(renderToString(<AvatarFallback>AL</AvatarFallback>)).not.toContain("aria-hidden");
  expect(renderToString(<Field />)).not.toContain("role");
  expect(renderToString(<Field aria-label="Name" />)).toContain('role="group"');
});

test("only what needs JavaScript is a client component", () => {
  const folder = join(import.meta.dirname, "../../ui");
  const client = readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath.slice(folder.length + 1), entry.name))
    .filter((file) => readFileSync(join(folder, file), "utf8").startsWith('"use client"'))
    .map((file) => file.replace(/\.tsx?$/, ""))
    .sort();
  expect(client).toEqual([
    "accordion-client",
    "calendar",
    "carousel-client",
    "code-block-client",
    "collapsible-client",
    "combobox",
    "command",
    "direction",
    "dropdown-menu",
    "input-group-client",
    "input-otp-client",
    "layer",
    "lib/motion",
    "lib/shared",
    "message-scroller",
    "navigation-menu-client",
    "popover-client",
    "popup",
    "questionnaire",
    "radio-group-client",
    "select",
    "sidebar-client",
    "slider-client",
    "tabs-client",
    "toast",
    "toggle-client",
    "toggle-group",
    "tooltip-client",
  ]);
});
