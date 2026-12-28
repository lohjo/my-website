# Deployment

Hosting limits quoted here were read from the vendors' own pages on
2026-12-28. They change. Check them before acting. Every cost figure is an
estimate from list prices, not a bill.

## What the repository sets up today

Vercel, configured by the `vercel.json` at the repository root:

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Install | `npm install && cd sylph-main && npm install` |
| Build | `cd sylph-main && npm run build` |
| Output | `sylph-main/.next` |
| Region | `sin1`, Singapore |
| Git deployments | Disabled |

The root `package.json` exists only so Vercel's framework detection finds
Next.js before it descends into `sylph-main/`. The app itself is in
`sylph-main/`.

`sylph-main/vercel.json` is a second, unused config. Vercel reads the root
one for this project. It is left in place because it would apply if the
project root were ever moved, and it would then need a pnpm lockfile, which
the repository does not have. Deleting it is a reasonable cleanup for the
owner to make.

### Git deployments are off

Both `vercel.json` files carry:

```json
"git": { "deploymentEnabled": false }
```

Nothing deploys on push or on merge. To publish again, delete that block, or
turn deployments back on under Settings, Git in the Vercel project.

### Environment

One variable, `NEXT_PUBLIC_SITE_URL`. Set it in the Vercel project to the
public origin, for example `https://lohjohnray.com`. It is read while pages
are prerendered, so it must be present at build time, not only at runtime.
Unset, metadata falls back to `http://localhost:3000` and the sitemap to
`https://localhost:3000`.

## Cheaper options, ranked

### 1. Stay on Vercel Hobby, which is free

This is the recommendation. The site is a Next.js App Router project where
every page but one is prerendered at build time and served as a static asset.
The single on-demand route is `/api/og`, which renders a social preview image.

Against the Hobby limits at <https://vercel.com/docs/plans/hobby> and
<https://vercel.com/docs/limits>:

| Limit | Hobby | This site |
| --- | --- | --- |
| Active CPU | 4 hours per month | Only `/api/og` uses any. Prerendered pages are static assets. |
| Memory | 360 GB-hours per month | Same, only `/api/og`. |
| Invocations | 1,000,000 per month | Static pages do not invoke a function. |
| Transfer | 100 GB per month | 28 pages of text, one 2.6 MB image in `public/`. |
| Function duration | 300 s max | `/api/og` returns in well under a second. |

There is no blocker. A personal portfolio at normal traffic will not come
near any of these.

Two cautions. Exceeding a limit pauses the team for up to 30 days rather than
billing you. And Vercel's terms have historically restricted Hobby to
non-commercial use; that restriction was not on the pages read for this
document, so check the current terms before using this site commercially.

Steps:

1. Import the repository at <https://vercel.com/new>. Leave the root
   directory as the repository root; `vercel.json` does the rest.
2. Add `NEXT_PUBLIC_SITE_URL` under Settings, Environment Variables, for
   Production and Preview.
3. Remove the `git` block from `vercel.json`, or enable deployments under
   Settings, Git.
4. Add the custom domain under Settings, Domains.

### 2. Cloudflare Pages, also free, but it needs an adapter

Cloudflare Pages gives 500 builds a month, 20,000 files and 25 MiB per asset
(<https://developers.cloudflare.com/pages/platform/limits/>), and Workers free
gives 100,000 requests a day at 10 ms CPU each
(<https://developers.cloudflare.com/workers/platform/pricing/>).

The blocker is `/api/og`. Pages serves static files, so a plain static export
would drop that route and every social preview image with it. Running the
whole app needs `@opennextjs/cloudflare`, which is a build and configuration
change rather than a hosting swap, and `next/og` renders in a Worker under a
10 ms CPU budget on the free plan, which image rendering will exceed.

Worth it only if you want to leave Vercel. It is not cheaper than free.

### 3. GitHub Pages or Hugging Face static Spaces, free, with the same blocker

Both serve static files only. That means `output: "export"`, which drops
`/api/og`, and the `next-view-transitions` and client components would need
rechecking under a static export. Static Spaces are free
(<https://huggingface.co/docs/hub/spaces-overview>). GitHub Pages limits were
not read for this document.

Take one of these only if you are willing to give up dynamic OG images. You
could pregenerate them per post at build time instead, which is a real change
and not covered here.

### 4. Google Cloud Run, for comparison only

The repository has no Dockerfile and no Cloud Run configuration, and billing
is disabled on the owner's Google Cloud projects, so this is a comparison
rather than an option to take.

Cloud Run's free tier, request-based billing, is 180,000 vCPU-seconds,
360,000 GiB-seconds and 2,000,000 requests a month in `us-central1`
(<https://cloud.google.com/run/pricing>). A Next.js server for this site fits
inside that at personal traffic. The things that would decide the bill:

- `--min-instances=0`, so nothing is billed while idle. A min instance held
  warm at 1 vCPU and 512 MiB is roughly $10 a month before the free tier,
  estimated from the list price of $0.0000025 per vCPU-second.
- `--max-instances` capped at something small, 3 or 5, so a crawler cannot
  fan out into a bill.
- `--cpu=1 --memory=512Mi`, which is enough to serve prerendered pages.
- A multi-stage Dockerfile on a slim base with `output: "standalone"`, plus a
  `.dockerignore`, to keep the image small. Artifact Registry's always-free
  allowance is 0.5 GB
  (<https://docs.cloud.google.com/free/docs/free-cloud-features>), so a
  cleanup policy that keeps only the last few images matters.

Against Vercel Hobby at zero, this costs more in setup and in attention for
no gain. Do not move unless you need something Vercel will not give you.

## Config changes already made here

- `git.deploymentEnabled: false` in both `vercel.json` files.
- A tracked `package-lock.json`, so installs on Vercel and in CI resolve the
  same tree instead of re-resolving every caret range on every build.
- `/api/og` now sends
  `cache-control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`.
  The image is a pure function of its `title` parameter, so Vercel's CDN can
  serve repeat unfurls instead of invoking the function. This is the only
  route that costs anything to serve. `npm run check:routes` asserts the
  header is present.

No Dockerfile or `.dockerignore` was added, because nothing in this project
builds a container.

No dependency was removed. Every entry in `dependencies` is reachable:
`next-sitemap` from the `postbuild` script, `shiki` as the highlighter
`rehype-pretty-code` loads, `react-dom` as React's renderer, and the rest from
imports in `app/`, `components/` and `lib/`.

## Speed, and how to confirm it

No performance number in this document was measured. Each item below says
what to measure.

| Change | Why it might help | Measurement that would confirm it |
| --- | --- | --- |
| Shrink or drop `public/preview.png` | It is 2.6 MB and nothing in the app or the README references it, so it is likely dead. If something external links it, removing it 404s that link. | `grep -r preview.png` across the repo, then check the production access logs for requests to it before deleting. |
| Narrow the Google Fonts subsets | `app/layout.tsx` loads three families from `next/font/google`, each with the full `latin` subset. | Lighthouse on a cold load, comparing total font bytes and Largest Contentful Paint before and after. |
| Prerender OG images per post at build time | Would remove the only on-demand route, which makes a fully static host possible. | Count `/api/og` invocations in the Vercel dashboard for a month first. If it is near zero, the change buys nothing. |
| Serve the region closest to readers | `sin1` is right if readers are in Singapore and wrong if they are not. | Vercel's analytics by country, against time to first byte per region. |

The honest summary is that this is a small text site on a free plan. There is
no measured performance problem to fix.
