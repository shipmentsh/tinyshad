# tinyshad

[shadcn/ui](https://ui.shadcn.com)'s components for sites, made tiny and unstyled. Most parts send no JavaScript.

## What you get

- **0 KB parts.** 37 of the 65 parts have no JavaScript in a server component. Dialog, Popover, Tabs and 15 others have 0.5 to 5 KB.
- **shadcn's API.** The names, parts, props and colors are shadcn's, so its docs and examples work.
- **Built on the browser.** Dialogs are `<dialog>`, accordions `<details>`, popovers `popover`.
- **Unstyled.** Only what shows what a part is, in colors you set.
- **Layout and text parts.** Pages need no classes.
- **Your code.** The parts are copied into your project, to change as you like.

## Start

In a project with React 19 and Tailwind 4, on Node 24 or later. It works in Next.js, vinext and [tinynext](https://github.com/shipmentsh/tinynext), or with any bundler. For agents, see [`docs/agents.md`](https://github.com/shipmentsh/tinyshad/blob/main/packages/tinyshad/docs/agents.md).

```sh
npx tinyshad add
```

## Write a page

`add` puts every part in `components/ui` and imports their theme in your stylesheet. `npx tinyshad add button dialog` adds only those.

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

## Colors

Set shadcn's variables in your stylesheet. The rest are made from these.

```css
:root {
  --background: #fff;
  --foreground: #111;
  --primary: #4f46e5;
  --radius: 0.5rem;
}
```

## License

MIT. tinyshad isn't affiliated with shadcn.
