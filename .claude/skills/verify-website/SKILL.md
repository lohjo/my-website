---
name: verify-website
description: Launch this Next.js site locally, confirm the environment is sound, drive a feature through real HTTP requests or a browser, and capture evidence. Use when asked to run, verify, smoke-test or screenshot the site, or to confirm a change works in the real app rather than only in tests.
---

# Verify the website

All paths are relative to `sylph-main/`, which is where every command runs.
Features are described in `features/README.md`.

## Launch

```sh
cd sylph-main
npm ci
npx next build
npx next start -p 3187 -H 127.0.0.1
```

Build first. `next start` refuses to run without `.next/BUILD_ID`.

Use `npx next build`, not `npm run build`. The npm script runs the write-mode
formatters and the frontmatter timestamp rewriter first, which dirties the
working tree and makes any later diff meaningless.

For iterating on a change, `npx next dev --turbopack -p 3187` is faster and
needs no build. Do not mix the two when comparing output: dev and production
render differently.

Set `NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3187` if you care about absolute
URLs in metadata. Nothing else is needed, and there are no secrets.

Ready when `curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3187/`
returns `200`.

## Doctor

Run these before concluding the app is broken.

| Symptom | Check | Fix |
| --- | --- | --- |
| `next start` exits at once | Another process holds the port | Pick another port, or `CHECK_PORT=3188` for the route test |
| `no production build found` | `ls .next/BUILD_ID` | Run `npx next build` |
| `Cannot find module 'mdx/types'` | `ls node_modules/@types/mdx` | `npm ci`; the package is a declared devDependency |
| Biome reports every file unformatted | `git ls-files --eol` shows `w/crlf` | `.gitattributes` pins LF; re-clone, or `git rm --cached -r . && git reset --hard` |
| Build fails on disk space | `df -h .` | `next build` needs roughly 1 GB free; `npm cache clean --force` frees more |
| A post is missing from its section | `npm run check:content` | The assertion names the `.mdx` file and the missing field |

`npm run check` runs the whole suite and writes to no tracked file. A clean
`git status` after it is part of the result.

## Drive

Prefer the route test. It is the cheapest honest end-to-end pass and it is the
same code CI runs:

```sh
npm run check:routes
```

It starts its own server, so stop any server you launched first. It asserts
that the static pages render, that each section links every one of its posts,
that each post page renders a title, that an unknown slug is a 404, and that
`/api/og` returns PNG bytes.

To drive one feature by hand against a server you launched, see the file for
that feature in `features/`. Each one gives the exact requests or clicks.

For anything visual, drive a browser. Playwright is not a dependency of this
repository, so use a globally installed copy and the system Chrome rather than
installing browsers:

```sh
npx playwright screenshot --viewport-size=1280,900 --full-page \
  http://127.0.0.1:3187/ home.png
```

If no Playwright is available on the machine, say so and fall back to HTTP
assertions. Do not install one to make a screenshot.

## Evidence

Capture, for whatever you drove:

- The command you ran and its exit code.
- For HTTP work, the status code and the assertion that passed, not the whole
  body.
- For visual work, a full-page screenshot at 1280x900 and at 390x844, because
  the layout is single-column and most regressions show at one width only.
- For a before-and-after comparison, hash the screenshots and compare the
  hashes. Shoot the same commit twice first to prove the hashes are stable.
  framer-motion drives the entry animations, so an unfrozen page will not be.

Write the files somewhere outside the repository and give absolute paths.

## Cleanup

```sh
kill %1          # or stop the next start process you launched
rm -rf .next
git status --short
```

`git status` must be clean. If it is not, something ran `npm run build` or a
`lint` script. Revert with `git checkout -- .` and say that it happened.

## Helpers

| Command | Does |
| --- | --- |
| `npm run check` | Everything, in order, read-only |
| `npm run check:content` | Post frontmatter only, no server, under a second |
| `npm run check:routes` | Serves the build and requests every route |
| `npx next build` | Compile without the write-mode lint scripts |
| `CHECK_PORT=3188 npm run check:routes` | Same, on another port |
| `npx next-sitemap` | Regenerate `public/robots.txt` and the sitemaps |
