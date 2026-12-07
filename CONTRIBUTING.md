# Contributing

`ui/` has the parts, their helpers in `ui/lib/`, Tabler's icons in `ui/icons.tsx`, the other sets in `ui/icons/` and Next's `Link` in `ui/next/`. `packages/tinyshad` is the npm package, the `tinyshad` command, which packs `ui/` in. `demo` has every part on one page, `demo/cases.tsx` what the tests also try, and the browser tests.

```bash
bun install
bunx playwright install chromium
bun dev
bun run check
bun run test
bun run test:e2e
```

