# tinyshad for agents

The full reference behind the README, for agents that build a site with tinyshad. Read the README first for the overview.

## Rules

- Write the parts as in [shadcn's docs](https://ui.shadcn.com/docs/components), with the differences under Parts. There's no `asChild` or `render`: give a `Button`, `Badge` or `Item` an `href` to make it a link.
- Lay out pages with `Section`, `Container`, `Stack`, `Grid`, `Heading` and `Text` before reaching for classes.
- Keep pages server components. Put `"use client"` only in the small components that need state of their own. The parts that need JavaScript bring their own.
- Don't import `cn` or `cva` in a client component: it adds about 2.6 KB. Work out classes on the server and pass strings.
- Set colors with the variables under Colors, not with classes on parts.
- `npx tinyshad add <part>` adds a part and what it needs. It keeps files you changed.

## Add parts

In a terminal it lists the parts to pick, and `--all` adds every part. It adds them to `components/ui`, or to `src/components/ui` if there's a `src`, imports `theme.css` in your stylesheet and installs the packages the parts use. In a Vite site without Tailwind, such as a new tinynext one, it adds Tailwind's import to the only stylesheet and its plugin to `vite.config.ts` too. `npx tinyshad add button dialog` adds some parts and what they need. Running it again updates them, keeping files you changed, which it knows from the `tinyshad.json` beside them. `--overwrite` replaces those too. `--css` says which stylesheet, if more than one imports Tailwind or it's in another package. `npx tinyshad init` does the setup, and adds the parts it's given, as shadcn's does. The parts don't work with Tailwind's `prefix()`.

It's for React 19 or Preact, and Tailwind 4, with any bundler, Next.js, vinext or tinynext. tinynext runs it on Preact, without the `react` package. React 18 won't do: parts take `ref` as a prop. Nor will Tailwind 3: the theme uses `@theme`, `@custom-variant` and `@utility`. The browsers are Chrome and Edge 135, Safari 26 and Firefox 147, or newer. In older ones Popover, Tooltip, HoverCard and NavigationMenu open in the wrong place.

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
- `Accordion` is `<details>`, and `Carousel` a scrolling list, which the mouse drags too. Its `opts.loop` goes back to the start from the end, and to the end from the start, without slides that seem endless. Its `plugins` take tinyshad's own, not Embla's: `Autoplay` from `carousel-autoplay.ts`, with Embla's options (`delay`, `stopOnInteraction`, `stopOnMouseEnter` and the rest) and `play`, `stop`, `reset` and `isPlaying`. It stays still for those who reduce motion.
- `NavigationMenu` opens on hover, one panel under each trigger. `value` and `onValueChange` say which is open. A `NavigationMenuContent` with a transition, like `transition-all duration-200`, slides from the last panel to the next, with `data-activation-direction` on it.
- `HoverCard` is a `Tooltip` that stays open while the pointer is on it. Chrome and Edge open both on hover before the page's JavaScript starts, with `interestfor`.
- A `Slider` works by mouse and keys before its JavaScript starts: it's the browser's `<input type="range">` until then.
- shadcn's states work in classes, on the browser's elements too: `data-open:`, `data-closed:`, `data-checked:`, `data-unchecked:`, `data-disabled:`, `data-panel-open:` and `data-popup-open:`. An `AccordionTrigger` is a `<summary>`, which has no `aria-expanded`, so use `data-panel-open:` for it.
- Animations are yours to add, with shadcn's classes: `data-starting-style:` and `data-ending-style:` with a transition, or `data-open:animate-in` and `data-closed:animate-out` from `tw-animate-css`. Popups and toasts wait for them before they close, but not for endless ones. Those beside a trigger have `data-side` and `--transform-origin`, except NavigationMenu's. `transition-details duration-200` on an `AccordionItem` slides it open.
- `CodeBlock` brings `highlightCode` in `lib/highlighter.tsx`, on [Shiki](https://shiki.style), for server components only: it sends no JavaScript. Colors are GitHub's, light and dark, and plain text is in your text color. There's no `useHighlightedCode`, which would send Shiki to the browser.
- `OnThisPage` isn't shadcn's. It takes `items` of `{ id, text, level }` and links to those headings. Chrome and Edge mark the one being read with CSS. Elsewhere a little JavaScript does it, from when the page is idle.
- In tinynext, a part's JavaScript loads when the page is idle and starts when someone first uses it. Tabs, Carousel, RadioGroup, Slider, Toggle and ToggleGroup start when they're seen, and Tooltip, HoverCard, NavigationMenu, Sidebar and Toast when the page is idle. Until then the browser's elements work on their own. It's `export const hydrate` in a part's `-client.tsx` file: `"use"`, `"visible"` or `"idle"`. Other frameworks don't read it.
- An `Accordion` of only `AccordionItem`s, without `value`, `onValueChange`, `disabled`, `orientation`, `loopFocus` or `onOpenChange`, is the browser's alone and sends no JavaScript. Its arrow keys don't move between items; Tab does.
- `popup` on your own `<dialog>` or `popover` hides it while it's closed and keeps it above the page while it closes, like the parts'.
- A `ToggleGroupItem` takes its group's `variant` and `size` when it's right inside the `ToggleGroup`, so its classes are made on the server. One inside something else, like a `Tooltip`, takes its own.
- `Toast` has Base UI's API on the browser's popover. With `<Toaster>` around the page, `toast` is there to call from anywhere: `toast.add({ title: "Saved" })`, and `close`, `update` and `promise`. They wait while hovered or focused, and close by a swipe right or down.
- Parts follow the page's `dir`. `DirectionProvider` is only for Base UI's: Combobox, DropdownMenu and Select.
- There's no part for forms. `<form>` and `Field` do it. A `Field` is a `group` only when it has a label, and an `ItemGroup` isn't a `list`: make it a `<ul>` of items for one.
- Left out on purpose: Chart, ContextMenu, Drawer (use `Sheet`), Menubar, Resizable and Sonner (use `Toast`). For a chart, draw SVG in a server component.

| Built on | Parts |
| --- | --- |
| Nothing, and 0 KB in a server component | Alert, AspectRatio, Attachment, Avatar, Badge, Breadcrumb, Bubble, Button, ButtonGroup, Card, Checkbox, Container, Empty, Field, Grid, Heading, Input, Item, Kbd, Label, Marker, Message, NativeSelect, Pagination, Progress, ScrollArea, Section, Separator, Skeleton, Spinner, Stack, Switch, Table, Text, Textarea, Trace, Typeset |
| The browser's elements, with a little JavaScript | Accordion, AlertDialog, Carousel, CodeBlock, Collapsible, Dialog, HoverCard, InputGroup, NavigationMenu, OnThisPage, Popover, RadioGroup, Sheet, Sidebar, Slider, Tabs, Toast, Toggle, ToggleGroup, Tooltip |
| [Base UI](https://base-ui.com) | Combobox, Direction, DropdownMenu, Select |
| [react-day-picker](https://daypicker.dev), [cmdk](https://cmdk.paco.me), [input-otp](https://input-otp.rodz.dev), @shadcn/react | Calendar, Command, InputOTP, MessageScroller, Questionnaire |

In tinynext, the last two rows' parts also load `preact/compat`, about 4 KB, and so does an icon in a client component of yours. The rest run on Preact alone.

## Colors

Set shadcn's variables in your stylesheet. The defaults are the browser's own colors, light and dark.

The rest (`--muted`, `--border` and so on) are made from these, and can be set too. `.dark` and `.light` work on any element. Without them it's the visitor's setting. Values for both go in one with `light-dark(#fff, #111)`.

Fonts are Tailwind's `--font-sans`, and `--font-heading` for titles.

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

## Icons

The parts use [Tabler](https://tabler.io/icons)'s, which cost nothing on pages rendered on the server and about 0.5 KB for an icon in a client component.

`npx tinyshad icons lucide` changes the parts to another set: `tabler`, `lucide`, `hugeicons`, `phosphor` or `remixicon`. It replaces `icons.tsx`, the one file the parts import their icons from. `lucide-react` adds about 1.3 KB to every page with an icon, server components too. With phosphor, import from `@phosphor-icons/react/ssr` in server components. An `icons.tsx` of your own is left alone.

Use them as you would anywhere:

```tsx
import { IconRocket } from "@tabler/icons-react";

<IconRocket size={16} />;
```
