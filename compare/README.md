# compare

tinyshad and shadcn/ui side by side in Next.js: one page per component for each side, built for production and checked in Chromium. The results are in `results/`. The write-up is in the sites repo, at `tinyshad/content/compare.md`.

```sh
bun install
node gen.mjs        # pages from examples.mjs: app/(s)/s/<part> is shadcn, app/(t)/t/<part> is tinyshad
bun run build
node measure.mjs    # gzipped JS per page → results/sizes.json
node check.mjs      # mouse, keyboard, JavaScript off, axe → results/check.json
node shots.mjs      # side-by-side screenshots → results/shots/
node report.mjs     # table → results/table.md
```

`components/shadcn` comes from `bunx shadcn add --all`, and `components/ui` from `tinyshad add`.
