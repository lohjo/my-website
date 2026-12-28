# Metadata and SEO

## Sub-features

- `/api/og`, an edge route that renders a 1200x600 PNG social preview. It
  takes an optional `title` query parameter.
- Page metadata from `lib/og/index.ts`: title template, description,
  keywords, OpenGraph and Twitter cards, robots directives.
- `app/icon.tsx`, a generated favicon.
- `robots.txt` and `sitemap.xml` written into `public/` by `next-sitemap`
  after each build. They are build output and are not tracked.

## How to get to it (user POV)

Nobody browses to these. They are what a search engine crawls and what a chat
app or social site shows when someone pastes a link.

## Driving it

```sh
curl -s -o og.png -w '%{http_code} %{content_type}\n' \
  'http://127.0.0.1:3187/api/og?title=Hello'
curl -s http://127.0.0.1:3187/ | grep -o '<meta property="og:[^>]*>'
```

Expect `200 image/png` and an `og.png` that opens as an image.
`npm run check:routes` asserts the status, the content type and the PNG magic
bytes, but not what the image looks like. Open it if the layout changed.

The sitemap is produced by the postbuild step, not by the server:

```sh
cd sylph-main
NEXT_PUBLIC_SITE_URL=https://example.com npx next-sitemap
cat public/robots.txt
grep -c '<url>' public/sitemap-0.xml
```

The url count should match the number of pages, which is the section pages
plus every post.

## Gotchas

- `/api/og` is the only route rendered on demand. Everything else is
  prerendered, so it is the only one that can fail at request time.
- Absolute URLs in metadata come from `NEXT_PUBLIC_SITE_URL`. Unset, the
  metadata falls back to `http://localhost:3000` and the sitemap to
  `https://localhost:3000`, and both are then wrong in anything published.
- The variable is read when the pages are prerendered, so it has to be set for
  `next build`. Setting it only for `next start` changes nothing: the served
  pages still carry whatever was baked in at build time.
- `lib/og/index.ts` strips non-ASCII characters out of that variable before
  using it. A value that looks right but carries an invisible character will
  be silently altered rather than rejected.
- The OG image prints the domain `johnrayloh.com`, while the sitemap is
  generated for `lohjohnray.com`. One is wrong. Only the owner can say which.
- `next-sitemap` overwrites `public/robots.txt` and the sitemaps on every
  build, and the `lastmod` timestamps change every run.
