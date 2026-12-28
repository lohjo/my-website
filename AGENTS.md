# Agent notes

The site is in `sylph-main/`. Run every npm command from there.

## What a check will not tell you

- `npm run build` is not safe to run casually. It runs `lint`, which is
  stylelint, prettier and biome all in write mode, and then rewrites
  `time.created` and `time.updated` in every post's frontmatter from the
  file's modification time. It leaves a dirty tree. Use `npm run check` to find
  out whether anything is wrong. Only run `build` when you mean to rebuild.
- Because of that timestamp script, never hand-edit `time.created` or
  `time.updated`. Touching the file is how you bump the date.
- prettier and biome disagree. `lint` runs prettier first and biome second, so
  biome's output is what the repository holds and `prettier --check` can never
  pass. Do not add it to the checks.
- `check:routes` needs a production build on disk. Run `check:build` first, or
  just run `npm run check`, which orders them.
- Posts are files. A new `.mdx` under `app/(posts)/<section>/posts/` is a new
  route; deleting one removes a published URL and breaks inbound links.
- Both `vercel.json` files set `git.deploymentEnabled: false`. That is
  deliberate. Do not turn it back on without being asked.
- `app/api/og/route.tsx` prints the domain `johnrayloh.com`, while the sitemap
  is generated for `lohjohnray.com`. One of them is wrong and only the owner
  knows which. Do not guess.
- The written posts are the owner's work and are not under the MIT licence on
  the code. Do not rewrite their prose.

## Rules

| rule | enforced by |
| --- | --- |
| CSS passes stylelint | `npm run check:style` |
| Code is biome-formatted, imports organised, no unused imports | `npm run check:format` |
| No TypeScript errors | `npm run check:types` |
| Every post has title, summary and parseable timestamps, a body, a unique slug | `npm run check:content` |
| The production build compiles | `npm run check:build` |
| Every page is 200, every section links its posts, unknown slugs 404, `/api/og` returns a PNG | `npm run check:routes` |
| All of the above on every pull request | `.github/workflows/ci.yml` |
| Working tree stays LF on every platform | `.gitattributes` |
| Build output and env files stay untracked | `.gitignore` |
| Nothing deploys on push or merge | `git.deploymentEnabled: false` in both `vercel.json` files |

## Driving the app

`.claude/skills/verify-website/SKILL.md` launches it, checks the environment,
drives a feature and captures evidence.
