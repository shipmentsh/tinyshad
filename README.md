# tinyshad

[![Shipment](https://raw.githubusercontent.com/shipmentsh/tinyshad/main/.github/shipment.svg)](https://shipment.sh)
[![npm](https://img.shields.io/npm/v/tinyshad?style=for-the-badge&labelColor=080c0d&color=ff9a4a)](https://www.npmjs.com/package/tinyshad)
[![License: MIT](https://img.shields.io/github/license/shipmentsh/tinyshad?style=for-the-badge&labelColor=080c0d&color=86d8a8)](https://github.com/shipmentsh/tinyshad/blob/main/LICENSE)

[shadcn/ui](https://ui.shadcn.com) components built on native browser elements, with [Base UI](https://base-ui.com) only where needed. Unstyled, tiny, and copied straight into your project so you own the code.

## What you get

- **0 KB components.** 37 of 66 components render to plain HTML on the server with zero JavaScript. 14 add 0.3 to 5 KB.
- **Built on the browser.** Dialogs use `<dialog>`, accordions `<details>`, popovers `popover` — working even before JavaScript loads.
- **Same shadcn/ui API.** Familiar component names, props and CSS variables, so shadcn/ui's docs and examples work.
- **Layout and text primitives.** `Section`, `Container`, `Stack`, `Grid`, `Heading` and `Text`, so pages need minimal classes.
- **Your code, unstyled.** Copied into your project with no heavy defaults. Set your color variables and customize anything.

## Start

```sh
npx tinyshad add
```

<sub>Works with React 19, or Preact in [tinynext](https://tinynext.dev). Needs Tailwind 4 and Node 24+. For agents, see [`docs/agents.md`](https://tinyshad.dev/docs/agents.md).</sub>

## Theming

Set shadcn's CSS variables in your stylesheet — the rest, like `--muted` and `--border`, are derived from these. Use `light-dark()` to follow the system's color scheme:

```css
:root {
  --background: light-dark(#fff, #111);
  --foreground: light-dark(#111, #fff);
  --primary: #4f46e5;
}
```

## Variants

Components style their variants with [cva](https://cva.style):

```ts
// components/ui/lib/button-variants.ts
variant: {
  default: "bg-primary text-primary-foreground",
  primary: "bg-indigo-600 text-white",
},
```

Then use it like the others:

```tsx
<Button variant="primary">Buy</Button>
```

## Icons

Components use [Tabler](https://tabler.io/icons) icons by default (0 KB on server-rendered pages). Switch to [Lucide](https://lucide.dev), [Hugeicons](https://hugeicons.com), [Phosphor](https://phosphoricons.com) or [Remix Icon](https://remixicon.com):

```sh
npx tinyshad icons lucide
```

## Layout components

Built-in layout and text components, so pages need minimal classes.

### Container <sup><sub>`new`</sub></sup>

Centers content and caps its width, with space at the sides.

```tsx
<Container size="sm">…</Container>
```

| Prop | Values |
| --- | --- |
| `size` | `"default"` (72rem), `"sm"` (42rem) or `"full"` |

### Section <sup><sub>`new`</sub></sup>

A band of the page, with space above and below.

```tsx
<Section variant="muted" size="lg">
  <Container>…</Container>
</Section>
```

| Prop | Values |
| --- | --- |
| `variant` | `"default"`, `"muted"` or `"dark"` |
| `size` | `"default"`, `"none"`, `"sm"` or `"lg"` |
| `as` | `"section"`, `"header"`, `"footer"`, `"main"`, `"article"`, `"aside"` or `"div"` |

### Stack <sup><sub>`new`</sub></sup>

Puts its children in a column or a row, with a gap.

```tsx
<Stack orientation="horizontal" justify="between">
  <Button>Back</Button>
  <Button>Next</Button>
</Stack>
```

| Prop | Values |
| --- | --- |
| `orientation` | `"vertical"` (default) or `"horizontal"` |
| `gap` | `"default"`, `"none"`, `"sm"` or `"lg"` |
| `align` | `"start"`, `"center"` or `"end"` |
| `justify` | `"center"`, `"between"` or `"end"` |
| `as` | `"div"`, `"ul"`, `"ol"` or `"nav"` |

### Grid <sup><sub>`new`</sub></sup>

Columns that change at Tailwind's breakpoints.

```tsx
<Grid columns="1 md:2 lg:3">
  <Card>…</Card>
  <Card>…</Card>
  <Card>…</Card>
</Grid>
```

| Prop | Values |
| --- | --- |
| `columns` | `1` to `6` with breakpoints (`"2 md:3 lg:6"`), or uneven ratios (`"md:2/3"`, `1/3`, `1/4`, `3/4`, `2/5`, `3/5`) |
| `gap`, `align` | Same as `Stack` |
| `as` | `"div"`, `"ul"` or `"ol"` |

### Heading <sup><sub>`new`</sub></sup>

A heading sized by its level, unless you pick a size.

```tsx
<Heading level={2} size="xl">
  Pricing
</Heading>
```

| Prop | Values |
| --- | --- |
| `level` | `1` (default) to `6` |
| `size` | `"sm"`, `"default"`, `"lg"` or `"xl"` |

### Text <sup><sub>`new`</sub></sup>

A paragraph, or a span or div.

```tsx
<Text variant="muted" size="sm">
  Updated today.
</Text>
```

| Prop | Values |
| --- | --- |
| `variant` | `"default"` or `"muted"` |
| `size` | `"default"`, `"sm"` or `"lg"` |
| `as` | `"p"` (default), `"span"` or `"div"` |

## Components

| Built on | Components |
| --- | --- |
| Plain HTML (0 KB) | [Alert](https://ui.shadcn.com/docs/components/alert), [AspectRatio](https://ui.shadcn.com/docs/components/aspect-ratio), [Attachment](https://ui.shadcn.com/docs/components/attachment), [Avatar](https://ui.shadcn.com/docs/components/avatar), [Badge](https://ui.shadcn.com/docs/components/badge), [Breadcrumb](https://ui.shadcn.com/docs/components/breadcrumb), [Bubble](https://ui.shadcn.com/docs/components/bubble), [Button](https://ui.shadcn.com/docs/components/button), [ButtonGroup](https://ui.shadcn.com/docs/components/button-group), [Card](https://ui.shadcn.com/docs/components/card), [Checkbox](https://ui.shadcn.com/docs/components/checkbox), Container, [Empty](https://ui.shadcn.com/docs/components/empty), [Field](https://ui.shadcn.com/docs/components/field), Grid, Heading, [Input](https://ui.shadcn.com/docs/components/input), [Item](https://ui.shadcn.com/docs/components/item), [Kbd](https://ui.shadcn.com/docs/components/kbd), [Label](https://ui.shadcn.com/docs/components/label), [Marker](https://ui.shadcn.com/docs/components/marker), [Message](https://ui.shadcn.com/docs/components/message), [NativeSelect](https://ui.shadcn.com/docs/components/native-select), [Pagination](https://ui.shadcn.com/docs/components/pagination), [Progress](https://ui.shadcn.com/docs/components/progress), [ScrollArea](https://ui.shadcn.com/docs/components/scroll-area), Section, [Separator](https://ui.shadcn.com/docs/components/separator), [Skeleton](https://ui.shadcn.com/docs/components/skeleton), [Spinner](https://ui.shadcn.com/docs/components/spinner), Stack, [Switch](https://ui.shadcn.com/docs/components/switch), [Table](https://ui.shadcn.com/docs/components/table), Text, [Textarea](https://ui.shadcn.com/docs/components/textarea), [Trace](https://ui.shadcn.com/docs/components/trace), [Typeset](https://ui.shadcn.com/docs/typeset) |
| Native elements + tiny JS | [Accordion](https://ui.shadcn.com/docs/components/accordion), [AlertDialog](https://ui.shadcn.com/docs/components/alert-dialog), [Carousel](https://ui.shadcn.com/docs/components/carousel), [CodeBlock](https://ui.shadcn.com/docs/components/code-block), [Collapsible](https://ui.shadcn.com/docs/components/collapsible), [Dialog](https://ui.shadcn.com/docs/components/dialog), [HoverCard](https://ui.shadcn.com/docs/components/hover-card), [InputGroup](https://ui.shadcn.com/docs/components/input-group), [NavigationMenu](https://ui.shadcn.com/docs/components/navigation-menu), OnThisPage, [Popover](https://ui.shadcn.com/docs/components/popover), [RadioGroup](https://ui.shadcn.com/docs/components/radio-group), [Sheet](https://ui.shadcn.com/docs/components/sheet), [Sidebar](https://ui.shadcn.com/docs/components/sidebar), [Slider](https://ui.shadcn.com/docs/components/slider), [Tabs](https://ui.shadcn.com/docs/components/tabs), [Toggle](https://ui.shadcn.com/docs/components/toggle), [ToggleGroup](https://ui.shadcn.com/docs/components/toggle-group), [Tooltip](https://ui.shadcn.com/docs/components/tooltip) |
| [Base UI](https://base-ui.com) | [Combobox](https://ui.shadcn.com/docs/components/combobox), [Direction](https://ui.shadcn.com/docs/components/direction), [DropdownMenu](https://ui.shadcn.com/docs/components/dropdown-menu), [Select](https://ui.shadcn.com/docs/components/select) |
| Libraries | [Calendar](https://ui.shadcn.com/docs/components/calendar) (`react-day-picker`), [Command](https://ui.shadcn.com/docs/components/command) (`cmdk`), [InputOTP](https://ui.shadcn.com/docs/components/input-otp) (`input-otp`), [MessageScroller](https://ui.shadcn.com/docs/components/message-scroller), [Questionnaire](https://ui.shadcn.com/docs/components/questionnaire) |


## Commands

| Command | What it does |
| --- | --- |
| `npx tinyshad add` | Pick components from a list |
| `npx tinyshad add [component] [component2]` | Add one or more components by name |
| `npx tinyshad add --all` | Add every component |
| `npx tinyshad add --overwrite` | Update components, replacing your edits |
| `npx tinyshad init` | Set up Tailwind and the theme, without components |

Running `add` again updates your components and keeps the files you edited.

## License

MIT. tinyshad isn't affiliated with shadcn.
