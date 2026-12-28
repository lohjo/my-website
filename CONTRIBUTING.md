# Contributing

Thanks for taking a look. This is a personal site, so the kinds of change that
land are narrow. Bug reports and fixes to the code are welcome. Edits to the
written posts are not, because they are the author's own writing.

## Before you open a pull request

The app lives in `sylph-main/`. Run every check from there:

```sh
cd sylph-main
npm ci
npm run check
```

That command must pass. It runs stylelint, `biome check`, `tsc --noEmit`, the
post frontmatter tests, `next build` and the route tests. It writes to no
tracked file, so a clean tree after it means nothing was hidden.

CI runs the same command on every pull request, on Node 22 and Ubuntu.

## Formatting

`npm run check:format` asserts the formatting. To apply it, run `npm run lint`.
Be aware that `lint` rewrites files, as does `npm run build`, which runs `lint`
first and then rewrites post timestamps from file modification times.

## Adding a post

Add an `.mdx` file under `app/(posts)/<section>/posts/`. The file name becomes
the slug. `tests/content.test.mjs` says what frontmatter is required and will
name your file if something is missing.

## Commits and pull requests

Keep one change per commit. Say in the pull request what you changed and how
you checked it. There is no template to fill in.

## Reporting a vulnerability

See [SECURITY.md](SECURITY.md). Do not open a public issue for one.
