// Writes the comparison table from results/sizes.json and results/check.json.
import fs from "node:fs";
import { examples } from "./examples.mjs";

const sizes = JSON.parse(fs.readFileSync("results/sizes.json", "utf8"));
const check = JSON.parse(fs.readFileSync("results/check.json", "utf8"));
const out = process.argv[2] ?? "results/table.md";

const name = (p) => (p === "input-otp" ? "InputOTP" : p.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(""));

// What tinyshad's part is built on, from its README.
const base = {
  html: "Alert AspectRatio Attachment Avatar Badge Breadcrumb Bubble Button ButtonGroup Card Checkbox Container Empty Field Grid Heading Input Item Kbd Label Marker Message NativeSelect Pagination Progress ScrollArea Section Separator Skeleton Spinner Stack Switch Table Text Textarea Trace Typeset",
  native: "Accordion AlertDialog Carousel CodeBlock Collapsible Dialog HoverCard InputGroup NavigationMenu OnThisPage Popover RadioGroup Sheet Sidebar Slider Tabs Toggle ToggleGroup Tooltip",
  "Base UI": "Combobox Direction DropdownMenu Select Toast",
  library: "Calendar Command InputOTP MessageScroller Questionnaire",
};
const builtOn = (p) => Object.entries(base).find(([, list]) => list.split(" ").includes(name(p)))?.[0] ?? "";
const label = { html: "HTML", native: "browser element + JS", "Base UI": "Base UI", library: "same library as shadcn" };

// How tinyshad's API differs from shadcn's, beyond `render`/`asChild` → `href` and triggers taking Button's `variant`/`size`.
const api = {
  accordion: "`<details>`; no JS unless `value`, `onValueChange`, `disabled`, `orientation`, `loopFocus` or `onOpenChange` is used. Use `data-panel-open:` (no `aria-expanded` on `<summary>`)",
  "alert-dialog": "`<dialog>`; content renders where written. `AlertDialogPortal`/`Overlay` render nothing",
  attachment: "`AttachmentTrigger` takes `href`",
  avatar: "Fallback sits behind the image",
  badge: "`href` makes it a link",
  button: "`href` makes it a link (no `render`/`nativeButton`)",
  calendar: "Same react-day-picker; fewer client files",
  carousel: "Scrolling list, no Embla: `opts.loop` wraps at the ends; `plugins` takes tinyshad's `Autoplay`, not Embla plugins; `api` has `on`/`off` for select/scroll/reInit",
  checkbox: "No `readOnly`; `indeterminate` needs a client component",
  "code-block": "`highlightCode` server-only; no `useHighlightedCode`",
  collapsible: "Trigger takes Button's `variant`/`size`",
  dialog: "`<dialog>`; `modal={false}` for non-modal; `closedby=\"closerequest\"` to keep open on outside click; `initialFocus`/`finalFocus` are refs; `onOpenChange(open)` only",
  "hover-card": "`popover` and `interestfor`: opens on hover before JS loads",
  "dropdown-menu": "Same Base UI; trigger takes `variant`; items take `href`",
  item: "`href` makes it a link",
  "navigation-menu": "Opens on hover, a panel under each trigger; slides between panels when the content has a transition; `Positioner`/`Indicator` render nothing",
  popover: "`popover` attribute; content renders where written",
  "radio-group": "Native radios",
  "scroll-area": "Browser scrollbars; `ScrollBar` renders nothing",
  sheet: "`<dialog>`; `modal={false}` supported",
  sidebar: "`SidebarMenuButton` takes `href`; exports `sidebarMenuButtonVariants`, `sidebarMenuActionVariants`",
  slider: "`<input type=range>`; works by mouse and keys with JS off",
  switch: "Native checkbox; no `readOnly`",
  tabs: "Server-rendered panels",
  toast: "Base UI's API on a native `popover`; also exports `ToastList`",
  "toggle-group": "Items take the group's `variant`/`size` only as direct children",
  tooltip: "`popover`; `TooltipTrigger` takes `href`",
};

const keys = (r) => Object.keys(r?.js ?? {});
const passed = (o) => Object.values(o ?? {}).filter(Boolean).length;
const score = (r, mode) => (keys(r).length ? `${passed(r[mode])}/${keys(r).length}` : "");
const failed = (r, mode) => Object.entries(r?.[mode] ?? {}).filter(([, v]) => !v).map(([k]) => k);
const kb = (v) => (v === undefined ? "—" : v === 0 ? "**0**" : `${v}`);
const axe = (r) => (r ? (r.axe.length ? r.axe.join(", ") : "0") : "—");

const rows = [];
rows.push("| Component | shadcn KB | tinyshad KB | tinyshad on | Checks, JS on (shadcn · tinyshad) | Checks, JS off (shadcn · tinyshad) | axe (shadcn · tinyshad) | API differences |");
rows.push("| --- | ---: | ---: | --- | --- | --- | --- | --- |");
for (const part of Object.keys(examples)) {
  if (part.startsWith("page-")) continue;
  const s = check[part]?.s, t = check[part]?.t;
  const z = sizes[part];
  const tk = kb(z.t?.overLink);
  const fails = (r, mode) => (failed(r, mode).length ? ` (✗ ${failed(r, mode).join(", ")})` : "");
  const on = keys(s ?? t).length ? `${s ? score(s, "js") + fails(s, "js") : "—"} · ${t ? score(t, "js") + fails(t, "js") : "—"}` : "static";
  const off = keys(s ?? t).length ? `${s ? score(s, "nojs") : "—"} · ${t ? score(t, "nojs") : "—"}` : "static";
  rows.push(`| ${name(part)} | ${kb(z.s?.overLink)} | ${tk} | ${label[builtOn(part)] ?? (z.s ? "" : "own")} | ${on} | ${off} | ${axe(s)} · ${axe(t)} | ${api[part] ?? (examples[part].only === "s" ? "Not in tinyshad, on purpose" : examples[part].only === "t" ? "Not in shadcn" : "Same")} |`);
}
const pages = ["page-landing", "page-all"].map((p) => `| ${p === "page-landing" ? "Landing page (NavigationMenu, Badge, Button, Card, Tabs, Accordion, Dialog, Tooltip, Separator)" : "Every component both have, on one page"} | ${sizes[p].s.overLink} | ${sizes[p].t.overLink} |`);
fs.writeFileSync(out, `${rows.join("\n")}\n\n| Page | shadcn KB | tinyshad KB |\n| --- | ---: | ---: |\n${pages.join("\n")}\n`);
console.log(fs.readFileSync(out, "utf8"));
