import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { renderToString } from "react-dom/server";
import { expect, test, vi } from "vite-plus/test";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Button } from "../../ui/button";
import { Checkbox } from "../../ui/checkbox";
import { Field } from "../../ui/field";
import { Grid } from "../../ui/grid";
import { highlightCode } from "../../ui/lib/highlighter";
import { App } from "../app";

test("renders on the server without a warning", () => {
  const warned = vi.spyOn(console, "error");
  const html = renderToString(<App />);
  expect(warned).not.toHaveBeenCalled();
  for (const part of ["dialog", "accordion", "calendar", "trace"])
    expect(html).toContain(`id="${part}"`);
});

test("an accordion that only the browser runs looks the same", () => {
  const items = (
    <>
      <AccordionItem value="a">
        <AccordionTrigger>A</AccordionTrigger>
        <AccordionContent>First</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>B</AccordionTrigger>
        <AccordionContent>Second</AccordionContent>
      </AccordionItem>
    </>
  );
  const html = (watched: boolean) =>
    renderToString(
      <Accordion defaultValue={["a"]} onValueChange={watched ? () => {} : undefined}>
        {items.props.children}
      </Accordion>,
    ).replace(/name="[^"]+"/g, 'name=""');
  expect(html(false)).toBe(html(true));
  expect(html(false).match(/name=""/g)).toHaveLength(2);
  expect(html(false)).toContain('name="" open=""');
});

test("a class from outside wins", () => {
  expect(renderToString(<Button className="px-2">Save</Button>)).toMatch(/class="[^"]*px-2"/);
  expect(renderToString(<Button className="px-2">Save</Button>)).not.toContain("px-4");
  expect(renderToString(<Button href="/a">Save</Button>)).toMatch(/^<a .*href="\/a"/);
  expect(renderToString(<Grid columns="2 md:1/3" />)).toBe(
    '<div data-slot="grid" class="grid grid-cols-(--cols) gap-4 md:grid-cols-(--cols-md)" style="--cols:repeat(2, minmax(0, 1fr));--cols-md:minmax(0, 1fr) minmax(0, 2fr)"></div>',
  );
  expect(
    renderToString(<Grid columns="2 md:3" className="grid-cols-4 md:grid-cols-5" />),
  ).toContain('class="grid gap-4 grid-cols-4 md:grid-cols-5"');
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
    .sort();
  expect(client.map((file) => file.replace(/\.tsx?$/, ""))).toEqual([
    "accordion-client",
    "calendar-client",
    "carousel-client",
    "code-block-client",
    "collapsible-client",
    "combobox-client",
    "command-client",
    "direction",
    "dropdown-menu-client",
    "input-group-client",
    "input-otp-client",
    "layer",
    "lib/motion",
    "lib/shared",
    "message-scroller-client",
    "navigation-menu-client",
    "on-this-page-client",
    "popover-client",
    "popup",
    "questionnaire-client",
    "radio-group-client",
    "select-client",
    "sidebar-client",
    "slider-client",
    "tabs-client",
    "toast-client",
    "toggle-client",
    "tooltip-client",
  ]);
  // cn and cva stay on the server.
  for (const file of client)
    expect(readFileSync(join(folder, file), "utf8")).not.toMatch(
      /^import (?!type)[^;]*"\.\/lib\/(cn|button-variants)"|class-variance-authority/m,
    );
});

test("highlights code with the site's own text color", async () => {
  const lines = await highlightCode('const a = "b"; // c\n\n', "TS");
  const html = renderToString(
    <>
      {lines?.map((line, index) => (
        <p key={index}>{line}</p>
      ))}
    </>,
  );
  expect(html).toBe(
    '<p><span style="color:light-dark(#CF222E,#FF7B72)">const </span><span style="color:light-dark(#0550AE,#79C0FF)">a </span><span style="color:light-dark(#CF222E,#FF7B72)">= </span><span style="color:light-dark(#0A3069,#A5D6FF)">&quot;b&quot;</span>; <span style="color:light-dark(#6E7781,#8B949E)">// c</span></p><p></p>',
  );
  expect(await highlightCode("a", "cobol")).toBeNull();
  expect(await highlightCode("**a**", "md")).toHaveLength(1);
});
