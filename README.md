# 81military.com.au

The website for 81 Military Road, Neutral Bay (Gateway Court), home of SSW Consulting and SSW TV. Built with [Astro](https://astro.build) and edited with [TinaCMS](https://tina.io). It was migrated from WordPress; see [MIGRATION-SUMMARY.md](MIGRATION-SUMMARY.md) for what came across and the go-live checklist.

## Run it locally

```sh
pnpm install
pnpm dev
```

- Site: http://localhost:4321
- Editor: http://localhost:4321/admin

Needs Node 22.22 or later (`.node-version` pins the version Cloudflare builds with) and pnpm 11 (pinned in `package.json`).

## Where things are

| What | Where |
|---|---|
| Page content (Gateway Court) | `src/content/page/sample-page.mdx`, served at `/` |
| Site title, tagline, logo, menu, footer name | `src/content/config/config.json` (Global Config in the editor) |
| Content model, mirroring the WordPress editor | `tina/collections/wordpress/` |
| URL rules (WordPress permalinks) | `src/lib/wordpress.json`, rendered by `src/pages/[...path].astro` |
| SSW brand colours and page styles | `src/styles/global.css` (tokens at the top, page-body styles at the end) |
| Header, footer, `<head>` (favicon, Google Analytics) | `src/components/Header.astro`, `Footer.astro`, `BaseHead.astro` |
| Redirects from old WordPress URLs | `redirects` in `astro.config.mjs` |
| Migration tooling and working files | `migration/` (mostly gitignored) |

## Deploying

The site is hosted on **Cloudflare Workers** (Worker `81military-com-au`, see `wrangler.jsonc`). Cloudflare's Workers Builds builds every push to `main` with `pnpm build` and deploys it with `npx wrangler deploy`. Other branches get preview versions. The build needs `PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN` and `SITE_URL` as build variables.

`astro.config.mjs` picks the adapter from the build environment: Vercel, Cloudflare (Pages or Workers) and Netlify are detected automatically, and anywhere else falls back to a Node server (`node ./dist/server/entry.mjs`).

The production build (`pnpm build`) compiles the editor against TinaCloud, so set these in the host's environment (see `.env.example`):

- `PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN`, from the project at [app.tina.io](https://app.tina.io)
- `SITE_URL=https://81military.com.au`, used for canonical URLs, the sitemap and social previews

`pnpm build:local` builds without TinaCloud, for checking a build on your machine.

Google Analytics (`G-M9RDFEHYWS`) only loads when the site is served from `81military.com.au`, so local and preview builds don't send visits.

## A note on React

`react` and `react-dom` are pinned to the same version in `devDependencies` for the TinaCMS admin build only; the site itself ships no React. Without the pin, pnpm can pair mismatched versions and the admin crashes on load ([tinacms#6985](https://github.com/tinacms/tinacms/issues/6985)).
