| Component | shadcn KB | tinyshad KB | tinyshad on | Checks, JS on (shadcn · tinyshad) | Checks, JS off (shadcn · tinyshad) | axe (shadcn · tinyshad) | API differences |
| --- | ---: | ---: | --- | --- | --- | --- | --- |
| Accordion | 11.9 | 1.5 | browser element + JS | 2/3 (✗ arrows) · 2/3 (✗ arrows) | 0/3 · 2/3 | 0 · 0 | `<details>`; no JS unless `value`, `onValueChange`, `disabled`, `orientation`, `loopFocus` or `onOpenChange` is used. Use `data-panel-open:` (no `aria-expanded` on `<summary>`) |
| Alert | **0** | **0** | HTML | static | static | 0 · 0 | Same |
| AlertDialog | 42.5 | 6.2 | browser element + JS | 3/3 · 3/3 | 0/3 · 3/3 | 0 · 0 | `<dialog>`; content renders where written. `AlertDialogPortal`/`Overlay` render nothing |
| AspectRatio | **0** | **0** | HTML | static | static | 0 · 0 | Same |
| Attachment | 4.4 | **0** | HTML | static | static | 0 · 0 | `AttachmentTrigger` takes `href` |
| Avatar | 15.7 | **0** | HTML | static | static | 0 · 0 | Fallback sits behind the image |
| Badge | 0.2 | **0** | HTML | static | static | color-contrast (1) · 0 | `href` makes it a link |
| Breadcrumb | 1.4 | **0** | HTML | static | static | 0 · 0 | Same |
| Bubble | 0.2 | **0** | HTML | static | static | 0 · 0 | Same |
| Button | 4.4 | **0** | HTML | static | static | 0 · 0 | `href` makes it a link (no `render`/`nativeButton`) |
| ButtonGroup | 15.3 | **0** | HTML | static | static | 0 · 0 | Same |
| Calendar | 39.2 | 21.2 | same library as shadcn | 1/1 · 1/1 | 0/1 · 0/1 | label-content-name-mismatch (35) · label-content-name-mismatch (35) | Same react-day-picker; fewer client files |
| Card | 7 | **0** | HTML | static | static | 0 · 0 | Same |
| Carousel | 25.4 | 2.8 | browser element + JS | 2/2 · 2/2 | 0/2 · 0/2 | 0 · 0 | Scrolling list, no Embla: `opts.loop` wraps at the ends; `plugins` takes tinyshad's `Autoplay`, not Embla plugins; `api` has `on`/`off` for select/scroll/reInit |
| Checkbox | 22.1 | **0** | HTML | 3/3 · 3/3 | 0/3 · 3/3 | 0 · 0 | No `readOnly`; `indeterminate` needs a client component |
| CodeBlock | 19.2 | 0.6 | browser element + JS | static | static | color-contrast (1) · 0 | `highlightCode` server-only; no `useHighlightedCode` |
| Collapsible | 9 | 1.5 | browser element + JS | 2/2 · 2/2 | 0/2 · 0/2 | 0 · 0 | Trigger takes Button's `variant`/`size` |
| Combobox | 75 | 64.1 | Base UI | 2/2 · 2/2 | 0/2 · 0/2 | button-name (1) · 0 | Same |
| Command | 65.5 | 21.5 | same library as shadcn | 2/2 · 2/2 | 0/2 · 0/2 | aria-required-children (1) · 0 | Same |
| Dialog | 46 | 6.2 | browser element + JS | 4/4 · 4/4 | 0/4 · 4/4 | 0 · 0 | `<dialog>`; `modal={false}` for non-modal; `closedby="closerequest"` to keep open on outside click; `initialFocus`/`finalFocus` are refs; `onOpenChange(open)` only |
| Direction | 0.3 | 0.3 | Base UI | static | static | 0 · 0 | Same |
| DropdownMenu | 73.3 | 64.2 | Base UI | 5/5 · 5/5 | 0/5 · 0/5 | 0 · 0 | Same Base UI; trigger takes `variant`; items take `href` |
| Empty | 4.4 | **0** | HTML | static | static | 0 · 0 | Same |
| Field | 24.3 | **0** | HTML | static | static | 0 · 0 | Same |
| Input | 5 | **0** | HTML | static | static | 0 · 0 | Same |
| InputGroup | 19.9 | 1.1 | browser element + JS | static | static | 0 · 0 | Same |
| InputOTP | 16.6 | 4.1 | same library as shadcn | 1/1 · 1/1 | 1/1 · 1/1 | label (1) · label (1) | Same |
| Item | 15.3 | **0** | HTML | static | static | 0 · 0 | `href` makes it a link |
| Kbd | **0** | **0** | HTML | static | static | 0 · 0 | Same |
| Label | 15.8 | **0** | HTML | static | static | 0 · 0 | Same |
| Marker | 0.2 | **0** | HTML | static | static | 0 · 0 | Same |
| Message | 15.7 | **0** | HTML | static | static | color-contrast (1) · 0 | Same |
| MessageScroller | 24 | 9.3 | same library as shadcn | 1/1 · 1/1 | 0/1 · 0/1 | 0 · 0 | Same |
| NativeSelect | 1.3 | **0** | HTML | static | static | 0 · 0 | Same |
| NavigationMenu | 47.8 | 6 | browser element + JS | 4/4 · 4/4 | 0/4 · 3/4 | 0 · 0 | Opens on hover, a panel under each trigger; slides between panels when the content has a transition; `Positioner`/`Indicator` render nothing |
| Pagination | 5.4 | **0** | HTML | static | static | 0 · 0 | Same |
| Popover | 58.4 | 3.6 | browser element + JS | 3/3 · 3/3 | 0/3 · 3/3 | 0 · 0 | `popover` attribute; content renders where written |
| Progress | 14.5 | **0** | HTML | static | static | 0 · 0 | Same |
| Questionnaire | 24.9 | 7.4 | same library as shadcn | 1/1 · 1/1 | 0/1 · 0/1 | 0 · 0 | Same |
| RadioGroup | 28.1 | 0.7 | browser element + JS | 2/2 · 2/2 | 0/2 · 2/2 | 0 · 0 | Native radios |
| ScrollArea | 19.9 | **0** | HTML | static | static | 0 · 0 | Browser scrollbars; `ScrollBar` renders nothing |
| Select | 67.8 | 55.5 | Base UI | 3/3 · 3/3 | 0/3 · 0/3 | 0 · 0 | Same |
| Separator | 12.9 | **0** | HTML | static | static | 0 · 0 | Same |
| Sheet | 46 | 6.2 | browser element + JS | 3/3 · 3/3 | 0/3 · 3/3 | 0 · 0 | `<dialog>`; `modal={false}` supported |
| Sidebar | 69.8 | 8.1 | browser element + JS | 2/2 · 2/2 | 0/2 · 0/2 | landmark-main-is-top-level (1), landmark-no-duplicate-main (1), landmark-unique (1) · landmark-main-is-top-level (1), landmark-no-duplicate-main (1), landmark-unique (1) | `SidebarMenuButton` takes `href`; exports `sidebarMenuButtonVariants`, `sidebarMenuActionVariants` |
| Skeleton | **0** | **0** | HTML | static | static | 0 · 0 | Same |
| Slider | 16.7 | 2.6 | browser element + JS | 2/2 · 2/2 | 0/2 · 2/2 | label (1) · 0 | `<input type=range>`; works by mouse and keys with JS off |
| Spinner | 1.3 | **0** | HTML | static | static | 0 · 0 | Same |
| Switch | 18.7 | **0** | HTML | 2/2 · 2/2 | 0/2 · 2/2 | 0 · 0 | Native checkbox; no `readOnly` |
| Table | 11.3 | **0** | HTML | static | static | 0 · 0 | Same |
| Tabs | 27.6 | 1.7 | browser element + JS | 2/2 · 2/2 | 0/2 · 0/2 | 0 · 0 | Server-rendered panels |
| Textarea | **0** | **0** | HTML | static | static | 0 · 0 | Same |
| Toast | 38.7 | 11.5 | Base UI | 1/1 · 1/1 | 0/1 · 0/1 | 0 · 0 | Base UI's API on a native `popover`; also exports `ToastList` |
| Toggle | 17.6 | 1.4 | browser element + JS | 2/2 · 2/2 | 0/2 · 0/2 | 0 · 0 | Same |
| ToggleGroup | 24.9 | 1.4 | browser element + JS | 2/2 · 2/2 | 0/2 · 0/2 | 0 · 0 | Items take the group's `variant`/`size` only as direct children |
| Tooltip | 50.9 | 5.8 | browser element + JS | 3/3 · 3/3 | 0/3 · 3/3 | 0 · 0 | `popover`; `TooltipTrigger` takes `href` |
| Trace | 10.4 | **0** | HTML | 1/1 · 1/1 | 0/1 · 1/1 | color-contrast (1) · 0 | Same |
| Container | — | **0** | HTML | static | static | — · 0 | Not in shadcn |
| Section | — | **0** | HTML | static | static | — · 0 | Not in shadcn |
| Stack | — | **0** | HTML | static | static | — · 0 | Not in shadcn |
| Grid | — | **0** | HTML | static | static | — · 0 | Not in shadcn |
| Heading | — | **0** | HTML | static | static | — · 0 | Not in shadcn |
| Text | — | **0** | HTML | static | static | — · 0 | Not in shadcn |
| Typeset | — | **0** | HTML | static | static | — · 0 | Not in shadcn |
| OnThisPage | — | 4.3 | browser element + JS | static | static | — · 0 | Not in shadcn |
| Chart | 112.6 | — |  | static | static | 0 · — | Not in tinyshad, on purpose |
| ContextMenu | 73.9 | — |  | 1/1 · — | 0/1 · — | 0 · — | Not in tinyshad, on purpose |
| Drawer | 53.4 | — |  | 3/3 · — | 0/3 · — | 0 · — | Not in tinyshad, on purpose |
| HoverCard | 48.2 | 5.8 | browser element + JS | 1/1 · 1/1 | 0/1 · 1/1 | 0 · 0 | `popover` and `interestfor`: opens on hover before JS loads |
| Menubar | 75.6 | — |  | 2/2 · — | 0/2 · — | 0 · — | Not in tinyshad, on purpose |
| Resizable | 39.5 | — |  | static | static | 0 · — | Not in tinyshad, on purpose |

| Page | shadcn KB | tinyshad KB |
| --- | ---: | ---: |
| Landing page (NavigationMenu, Badge, Button, Card, Tabs, Accordion, Dialog, Tooltip, Separator) | 84.5 | 9.3 |
| Every component both have, on one page | 212.8 | 141.8 |
