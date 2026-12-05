# tinyshad

[shadcn/ui](https://ui.shadcn.com)'s components for sites, made tiny and unstyled. The names, parts, props and color names are shadcn's. tinyshad isn't affiliated with shadcn.

- The code goes into your project, and it's yours to change.
- 37 of the 65 parts have no JavaScript when they're in a server component. Dialog, Popover, Tabs and 15 others have 0.5 to 5 KB. The rest are on Base UI and shadcn's other libraries.
- Unstyled: only the sizes, borders and backgrounds that show what a part is, and colors to set. No shadows, fonts or corners that aren't in `--radius`, but for round avatars and radio buttons. Only Spinner moves, and hover is only on what would look like text without it.
- With layout and text parts, so pages need no classes.

It's for React 19 and Tailwind 4, with any bundler, Next.js, vinext or tinynext, which runs it on Preact. The browsers are Chrome and Edge 135, Safari 26 and Firefox 147, or newer. In older ones Popover, Tooltip and NavigationMenu open in the wrong place.

## Start

In a project that has Tailwind, with Node 24 or newer:

```bash
bunx tinyshad add
```

Or `npx tinyshad add`, `pnpm dlx tinyshad add` or `yarn dlx tinyshad add`.

It adds every part to `components/ui`, or to `src/components/ui` if there's a `src`, imports `theme.css` in your stylesheet and installs the packages the parts use. `bunx tinyshad add button dialog` adds some parts and what they need. Running it again updates them, keeping files you changed, which it knows from the `tinyshad.json` beside them. `--overwrite` replaces those too. `--css` says which stylesheet, if more than one imports Tailwind or it's in another package. The parts don't work with Tailwind's `prefix()`.

```tsx
import { Button } from "./components/ui/button";
import { Container } from "./components/ui/container";
import { Heading } from "./components/ui/heading";
import { Section } from "./components/ui/section";
import { Stack } from "./components/ui/stack";
import { Text } from "./components/ui/text";

export default function Page() {
  return (
    <Section>
      <Container>
        <Stack align="center">
          <Heading size="xl">Sites that load at once</Heading>
          <Text variant="muted" size="lg">
            With nothing to download.
          </Text>
          <Stack orientation="horizontal">
            <Button href="/start">Start</Button>
            <Button href="/docs" variant="outline">
              Docs
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Section>
  );
}
```

## Layout and text

| Part        | Props                                                                                                                                                                                              |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Container` | `size`: `default`, `sm`, `full`                                                                                                                                                                    |
| `Section`   | `variant`: `default`, `muted`, `dark`; `size`: `default`, `none`, `sm`, `lg`; `as`                                                                                                                 |
| `Stack`     | `orientation`: `vertical`, `horizontal`; `gap`: `default`, `none`, `sm`, `lg`; `align`: `start`, `center`, `end`; `justify`: `center`, `between`, `end`; `as`                                      |
| `Grid`      | `columns`, with Tailwind's breakpoints: `"3"`, `"md:3"`, `"2 md:3 lg:6"`, or two of `1/3`, `2/3`, `1/4`, `3/4`, `2/5`, `3/5`, named by the first one: `"md:2/3"`; `gap` and `align` as Stack's; `as` |
| `Heading`   | `level`: `1` to `6`; `size`: `default`, `sm`, `lg`, `xl`                                                                                                                                           |
| `Text`      | `variant`: `default`, `muted`; `size`: `default`, `sm`, `lg`; `as`                                                                                                                                 |
| `Typeset`   | Around rendered Markdown. `not-typeset` leaves something in it alone                                                                                                                               |

## Parts

The same as in [shadcn's docs](https://ui.shadcn.com/docs/components), but for this:

- There's no `render` or `asChild`. A `Button`, `Badge`, `Item` and others are links when they have `href`. The triggers and closes of popups take `Button`'s `variant` and `size`, and are plain buttons without.
- `Link`, which they use, is in `link.tsx`: `<a>`, or `next/link` in Next.js, vinext and tinynext.
- `className` wins over the part's own classes, with a smaller `cn` that takes strings.
- A `Checkbox` with `indeterminate` has to be in a client component. `Checkbox` and `Switch` have no `readOnly`, which needs JavaScript to stop a click: use `disabled`. `RadioGroup` has it.
- An `Avatar`'s fallback is behind its image, so see-through images show it.
- `Dialog`, `AlertDialog`, `Sheet` and `Popover` are `<dialog>` and `popover`. Their content is where you write it in the page, so don't write it in a `<p>`. `closedby="closerequest"` on a content keeps it open when someone clicks outside.
- `<Dialog modal={false}>` and `<Sheet modal={false}>` leave the rest of the page usable, for a chat widget or a video call beside it. They close with Escape, and when someone clicks or tabs out of them, unless they have `disablePointerDismissal`.
- A `Toast` is shown above an open dialog. What you add to the page yourself isn't: put it in the dialog, or use `modal={false}`.
- A popup's `initialFocus` and `finalFocus` are refs, and `onOpenChange` gets only whether it's open.
- A popup whose content has an `id` of yours opens only once the page's JavaScript has started.
- `DialogPortal`, `DialogOverlay`, their AlertDialog ones, `NavigationMenuPositioner`, `NavigationMenuIndicator` and `ScrollBar` are there so shadcn's code works, and render nothing of their own: popups are in the browser's top layer, the backdrop is `backdrop:` and scrollbars are the browser's.
- `Accordion` is `<details>`, `Carousel` is a scrolling list, which the mouse drags too, without plugins or `loop`, and `NavigationMenu` opens on hover, one panel for each trigger, without `value` and `onValueChange`.
- shadcn's states work in classes, on the browser's elements too: `data-open:`, `data-closed:`, `data-checked:`, `data-unchecked:`, `data-disabled:`, `data-panel-open:` and `data-popup-open:`. An `AccordionTrigger` is a `<summary>`, which has no `aria-expanded`, so use `data-panel-open:` for it.
- Animations are yours to add, with shadcn's classes: `data-starting-style:` and `data-ending-style:` with a transition, or `data-open:animate-in` and `data-closed:animate-out` from `tw-animate-css`. Popups wait for them before they close, but not for endless ones. Those beside a trigger have `data-side` and `--transform-origin`, except NavigationMenu's. `transition-details duration-200` on an `AccordionItem` slides it open.
- `CodeBlock` brings `highlightCode` in `lib/highlighter.tsx`, on [Shiki](https://shiki.style), for server components only: it sends no JavaScript. Colors are GitHub's, light and dark, and plain text is in your text color. There's no `useHighlightedCode`, which would send Shiki to the browser.
- `OnThisPage` isn't shadcn's. It takes `items` of `{ id, text, level }` and links to those headings. Chrome and Edge mark the one being read with CSS. Elsewhere a little JavaScript does it, from when the page is idle.
- In tinynext, a part's JavaScript loads when the page is idle and starts when someone first uses it. Tabs, Carousel, RadioGroup, Slider, Toggle and ToggleGroup start when they're seen, and Tooltip, NavigationMenu, Sidebar and Toast when the page is idle. Until then the browser's elements work on their own. It's `export const start` in a part's `-client.tsx` file: `"use"`, `"visible"` or `"idle"`. Other frameworks don't read it.
- `popup` on your own `<dialog>` or `popover` hides it while it's closed and keeps it above the page while it closes, like the parts'.
- A `ToggleGroupItem` takes its group's `variant` and `size` when it's right inside the `ToggleGroup`, so its classes are made on the server. One inside something else, like a `Tooltip`, takes its own.
- `Toast` is Base UI's. With `<Toaster>` around the page, `toast` is there to call from anywhere: `toast.add({ title: "Saved" })`.
- There's no part for forms. `<form>` and `Field` do it. A `Field` is a `group` only when it has a label, and an `ItemGroup` isn't a `list`: make it a `<ul>` of items for one.
- Not here: Chart, ContextMenu, Drawer (use `Sheet`), HoverCard, Menubar, Resizable and Sonner (use `Toast`).

| Built on | Parts |
| --- | --- |
| Nothing, and 0 KB in a server component | Alert, AspectRatio, Attachment, Avatar, Badge, Breadcrumb, Bubble, Button, ButtonGroup, Card, Checkbox, Container, Empty, Field, Grid, Heading, Input, Item, Kbd, Label, Marker, Message, NativeSelect, Pagination, Progress, ScrollArea, Section, Separator, Skeleton, Spinner, Stack, Switch, Table, Text, Textarea, Trace, Typeset |
| The browser's elements, with a little JavaScript | Accordion, AlertDialog, Carousel, CodeBlock, Collapsible, Dialog, InputGroup, NavigationMenu, OnThisPage, Popover, RadioGroup, Sheet, Sidebar, Slider, Tabs, Toggle, ToggleGroup, Tooltip |
| [Base UI](https://base-ui.com) | Combobox, Direction, DropdownMenu, Select, Toast |
| [react-day-picker](https://daypicker.dev), [cmdk](https://cmdk.paco.me), [input-otp](https://input-otp.rodz.dev), @shadcn/react | Calendar, Command, InputOTP, MessageScroller, Questionnaire |

## Colors

Set shadcn's variables in your stylesheet. The defaults are the browser's own colors, light and dark:

```css
:root {
  --background: #fff;
  --foreground: #111;
  --primary: #4f46e5;
  --primary-foreground: #fff;
  --destructive: #b91c1c;
  --radius: 0.5rem;
}
.dark {
  --background: #111;
  --foreground: #fff;
}
```

The rest (`--muted`, `--border` and so on) are made from these, and can be set too. `.dark` and `.light` work on any element. Without them it's the visitor's setting. Values for both go in one with `light-dark(#fff, #111)`.

Fonts are Tailwind's `--font-sans`, and `--font-heading` for titles.

## Icons

The parts use [Tabler](https://tabler.io/icons)'s, which cost nothing on pages rendered on the server and about 0.5 KB for an icon in a client component. Use them as you would anywhere:

```tsx
import { IconRocket } from "@tabler/icons-react";

<IconRocket size={16} />;
```

`bunx tinyshad icons lucide` changes the parts to another set: `tabler`, `lucide`, `hugeicons`, `phosphor` or `remixicon`. It replaces `icons.tsx`, the one file the parts import their icons from. `lucide-react` adds about 1.3 KB to every page with an icon, server components too. With phosphor, import from `@phosphor-icons/react/ssr` in server components. An `icons.tsx` of your own is left alone.

## Working on it

```bash
bun install
bunx playwright install chromium
bun dev
bun run check
bun run test
bun run test:e2e
```

`ui/` has the parts, their helpers in `ui/lib/`, Tabler's icons in `ui/icons.tsx`, the other sets in `ui/icons/` and Next's `Link` in `ui/next/`. `packages/tinyshad` is the npm package, the `tinyshad` command, which packs `ui/` in. `demo` has every part on one page, `demo/cases.tsx` what the tests also try, and the browser tests.
