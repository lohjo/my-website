# my-website

Source of [lohjohnray.com](https://lohjohnray.com), a personal portfolio and
writing site. It publishes MDX posts in three sections, writing, projects and
research, on a single-column reading layout with light and dark themes.

The site itself lives in [`sylph-main/`](sylph-main). Read
[`sylph-main/README.md`](sylph-main/README.md) for what the site does, the
quickstart, the configuration table and the project layout.

## Checks

```sh
npm run check
```

From the repository root, that runs the whole suite inside `sylph-main`:
stylelint, biome, `tsc --noEmit`, the post frontmatter tests, `next build` and
the route tests. It writes to no tracked file. The same command runs in CI on
every pull request.

## Deployment

Git deployments are turned off in both `vercel.json` files, so nothing ships
on push or on merge. [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) covers the
current setup and the hosting options.

## Contributing and security

[`CONTRIBUTING.md`](CONTRIBUTING.md) and [`SECURITY.md`](SECURITY.md).
[`AGENTS.md`](AGENTS.md) holds the notes a check cannot enforce.

## Licence

The code is MIT, see [`LICENSE`](LICENSE). It carries the upstream copyright
from [Sylph](https://github.com/raphaelsalaja/sylph) by Raphael Salaja, the
Next.js starter this site is built on. The posts and their images are the
author's own work and are not covered by that licence.
