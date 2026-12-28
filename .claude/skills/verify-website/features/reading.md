# Reading a post

## Sub-features

- An on-this-page list, `components/on-this-page`, built in the browser from
  the `h1`, `h2` and `h3` elements that have an `id`. `rehype-slug` adds the
  ids. It highlights headings as they scroll into view.
- Footnotes. `remark-gfm` produces them and `mdx-components.tsx` swaps in
  `components/footnote` so a reference and its back-link render inline rather
  than as a plain list at the foot.
- Code blocks highlighted by `rehype-pretty-code` and Shiki, with separate
  light and dark themes, wrapped by `components/code-block` which adds a copy
  button.
- `<BreakthroughCurve />`, a real annotated chart component embedded inside a
  research post.
- A reading time estimate from `reading-time-estimator`.

## How to get to it (user POV)

Open any post. The on-this-page list sits at the side on a wide window.
Footnote markers are inline and clicking one jumps to the note and back. Code
blocks show a copy button on hover. The chart appears partway through
`/research/breakthrough-curve-modelling`.

## Driving it

The server-rendered parts are visible over HTTP:

```sh
curl -s http://127.0.0.1:3187/research/breakthrough-curve-modelling > post.html
grep -c 'id="' post.html                      # heading anchors exist
grep -o 'user-content-fn-[a-z0-9-]*' post.html | head   # footnotes
grep -c 'data-rehype-pretty-code' post.html   # highlighted code blocks
```

The on-this-page list, the copy button and the chart are client components, so
they need a browser:

```sh
npx playwright screenshot --viewport-size=1280,900 --full-page \
  http://127.0.0.1:3187/research/breakthrough-curve-modelling curve.png
```

Then look at the image. There is no assertion for the chart's shape.

## Gotchas

- The on-this-page list is empty until hydration, and it only picks up
  headings that already carry an id. A heading written as raw HTML in MDX gets
  no id from `rehype-slug` and will be missing from the list.
- Footnote handling in `mdx-components.tsx` matches on the `user-content-fn-`
  and `user-content-fnref-` id prefixes that `remark-gfm` emits. If that
  plugin is upgraded and changes the prefix, footnotes silently fall back to a
  plain list.
- Shiki ships a large highlighter bundle. A slow first production build is
  normal, not a hang.
- The chart is one component used by one post. Changing it changes that post.
