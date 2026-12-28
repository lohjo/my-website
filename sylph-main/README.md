# Loh John Ray's website

Personal portfolio and writing site. It publishes three sections of MDX posts,
writing, projects and research, on a single-column reading layout with light
and dark themes.

<img src=".github/assets/readme.png" alt="The home page, showing the intro and the three post sections">

It is built on [Sylph](https://github.com/raphaelsalaja/sylph), a Next.js
portfolio starter by Raphael Salaja. If you want a portfolio of your own,
start from Sylph rather than from this fork. This repository is open so the
setup can be read, copied and improved.

## What is here

- Posts are `.mdx` files under `app/(posts)/<section>/posts/`. Dropping a file
  in creates the route and the listing entry. There is no database and no CMS.
- Frontmatter carries the title, summary, tags, author and timestamps. The
  shape is `types/post/index.tsx`.
- MDX gets GitHub-flavoured markdown, heading anchors, footnotes that render as
  in-page references, and syntax highlighting through Shiki.
- Posts can embed React components. `components/breakthrough-curve` draws an
  annotated adsorption chart inside a research post.
- `/api/og` renders a social preview image per page at request time.
- `next-sitemap` writes `robots.txt` and the sitemap after each build.
- `scripts/update-mdx-timestamps.cjs` rewrites `time.created` and
  `time.updated` in frontmatter from the file's own timestamps during a build.

## Quickstart

Node 22 or newer.

```sh
git clone https://github.com/lohjo/my-website.git
cd my-website/sylph-main
npm ci
npm run dev
```

The dev server listens on <http://localhost:3000>.

To serve a production build:

```sh
npm run build
npm start
```

`npm run build` runs the formatters in write mode and rewrites post timestamps
before it compiles, so it leaves changes in your working tree. That is the
existing behaviour of this project. Use `npm run check` when you want to know
whether something is wrong without anything being rewritten.

## Configuration

| Variable | Required | Default | What reads it |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | `http://localhost:3000` for metadata, `https://localhost:3000` for the sitemap | `lib/og/index.ts` builds `metadataBase` and the OpenGraph and Twitter image URLs from it. `next-sitemap.config.js` uses it as `siteUrl` for `sitemap.xml` and `robots.txt`. |

Copy `.env.example` to `.env.local` and set it when you want absolute URLs in
metadata to match the host you are serving from.

## Checks

```sh
npm run check
```

That is the whole suite, and it writes to no tracked file. It runs, in order,
stylelint on CSS, `biome check`, `tsc --noEmit`, the post frontmatter tests,
`next build`, and the route tests that serve the build and request every public
page. The same command runs in CI on every pull request.

Single steps are available as `npm run check:style`, `check:format`,
`check:types`, `check:content`, `check:build` and `check:routes`.
`check:routes` needs a build present, so run it after `check:build`.

## Project layout

```
app/              routes; (posts) holds the three post sections
components/       UI, one folder per component
lib/              mdx reading, metadata, formatting, class merging
types/            the Post frontmatter type
styles/main.css   Tailwind v4 entry and theme tokens
scripts/          the MDX timestamp rewriter
tests/            node:test suites used by npm run check
```

## Licence

The Sylph template this site is built on is MIT licensed, copyright 2024
Raphael Salaja. That notice is kept in [LICENSE.md](LICENSE.md) and the root
[LICENSE](../LICENSE) carries it forward alongside the copyright on the
changes made here.

The posts, their text and their images are the author's own work and are not
covered by the MIT licence on the code. Ask before reusing them.
