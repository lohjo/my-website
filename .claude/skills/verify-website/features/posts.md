# Posts

## Sub-features

- Three sections, `/writing`, `/projects` and `/research`, each listing its
  own posts with a published date.
- A post page per `.mdx` file, with title, published date, updated date and an
  estimated reading time.
- Previous and next links at the foot of a post, from `components/post-navigation`.
- An unknown slug renders the shared 404 page from `app/not-found.tsx`.

Content lives in `app/(posts)/<section>/posts/*.mdx`. The file name is the
slug. `lib/mdx/index.ts` reads the directory at build time and `gray-matter`
splits frontmatter from body. There is no database.

## How to get to it (user POV)

Open the home page, pick one of the three sections from the navigation, then
click a post title. The post URL is `/<section>/<slug>`.

## Driving it

The whole surface, in one command:

```sh
cd sylph-main && npm run check:routes
```

By hand against a running server:

```sh
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3187/writing
curl -s http://127.0.0.1:3187/writing | grep -o '/writing/[a-z0-9-]*' | sort -u
curl -s http://127.0.0.1:3187/writing/two-years-of-commits | grep -o '<title>[^<]*</title>'
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3187/writing/not-a-real-post
```

Expect `200`, the list of slugs in that section, a title, then `404`.

To prove a new post appears, add the `.mdx` file, rebuild, and request the
section page again. A dev server picks it up without a rebuild.

## Gotchas

- Post pages are prerendered with `generateStaticParams`. A new or renamed
  `.mdx` file does not exist in production until you rebuild.
- Frontmatter is cast to the `Post` type without validation. A missing `title`
  or a `time.created` that `Date` cannot parse renders `Invalid Date` on the
  page rather than failing the build. `npm run check:content` is what catches
  that, so run it after touching frontmatter.
- `lib/mdx` resolves paths from `process.cwd()`, so commands run from the
  repository root instead of `sylph-main/` find no posts and the section pages
  come back empty with no error.
- Renaming a file changes a published URL. Nothing redirects the old one.
