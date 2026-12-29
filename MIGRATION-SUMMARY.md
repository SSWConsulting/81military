# 81military.com.au → TinaCMS migration summary

Local migration of https://81military.com.au (WordPress 7.2 on WP Engine, Twenty Sixteen theme) to Astro + TinaCMS, run on 2026-12-15. Defaults and assumptions are in [migration/context.md](migration/context.md).

## What the tour found

The schema was **observed in the live `/wp-admin` editor** (see [migration/schema.json](migration/schema.json)). The site signs in through Microsoft Entra ID single sign-on, so the tour ran in a visible browser and the user signed in there.

| | |
|---|---|
| Post types | **Pages** (title, date, featured image, content) and **Posts** (title, date, excerpt, featured image, categories, tags, content) |
| Taxonomies | Categories, Tags |
| ACF field groups | None |
| SEO plugin | None (no Yoast or Rank Math) |
| Active plugins | Header Footer Code Manager, Single Sign-On with Azure Active Directory, Honeypot |
| Permalinks | Plain (`/?p=123`). The front page is a static page |

The TinaCMS collections in `tina/collections/wordpress/` mirror those editor screens field for field.

## What was migrated

From [migration/transform-report.json](migration/transform-report.json):

- **Pages:** 1, *Gateway Court* (`src/content/page/sample-page.mdx`), served at `/` like on the live site
- **Posts:** 0 (the site has none)
- **Categories:** none kept. WordPress's default *Uncategorized* was migrated, then removed because the site has no posts (see Decisions made).
- **Media:** 1 file, `public/uploads/2019/04/SSW-Sydney.jpg` (the only image the content uses)
- **Site settings:** the site title and tagline are in `src/content/config/config.json`
- **Skipped:** *Privacy Policy* (a draft, WordPress's default template text)
- **Comments:** none on the site

## Ported from the theme

- **Custom CSS:** the Customizer rule `h2 {color:#cc4141;}` (red second-level headings) is at the end of `src/styles/global.css`. Like the original, it isn't in a CSS layer, so it overrides the typography plugin's heading colour.
- **Site icon:** WordPress's site icon (`cropped-ssw-squares.png`, set in 2023) is now the favicon, in the same sizes WordPress served: `public/favicon-32x32.png`, `public/icon-192x192.png` and `public/apple-touch-icon.png` (180 px). The starter's llama `favicon.svg` is removed.
- **Google Analytics:** Header Footer Code Manager had one snippet, *Google Analytics* (site wide, header): the GA4 tag `G-M9RDFEHYWS`. It's in `src/components/BaseHead.astro` and loads only when the page is served from `81military.com.au` (or `www.`), so localhost and preview deployments don't send visits. It's gated on the hostname rather than `import.meta.env.PROD` because `tinacms build` runs Astro with `NODE_ENV=development`. It also records page views for the client-side navigation `ClientRouter` does. **Check after go-live** that visits show in GA's Realtime report, and add any new domain to `GA_HOSTNAMES`.
- **Not used:** the older 2019 logos (`ssw.png`, `cropped-ssw.png`) and the uncropped `ssw-squares.png`. Copies are in `../media/` if the team wants one for the header.

## Changed URLs

| Old URL | New URL |
|---|---|
| `/sample-page/` | `/` (301 redirect in `astro.config.mjs`) |
| `/category/uncategorized/` | `/` (301 redirect; the empty category was removed) |

Every other URL is unchanged. The site uses plain permalinks, but no published entry relies on a query-string URL: the only page is the front page, so no old link is lost.

## Needs a decision

Nothing.

## Decisions made

- **Single sign-on and Honeypot plugins:** not carried over, and nothing replaces them. Editors sign in to TinaCloud with their own accounts, and the site has no forms for Honeypot to protect.
- **Privacy Policy:** left out. It was an unpublished draft of WordPress's default template text. To bring it in, re-run `transform-content.ts --drafts`, but that also overwrites the homepage (see Hand-made changes).
- **Empty category page:** removed (2026-12-15). `/category/uncategorized/` existed only because WordPress always creates *Uncategorized*, and the site has no posts. Its old URL redirects to `/`. The category collection stays in the editor, so categories can be added again if posts are ever written. `migration/transform-report.json`'s URL list was edited to match.
- **Custom CSS, site icon, Google Analytics:** ported (see Ported from the theme).

## Side effects on the live site

The tour only reads screens, but opening the Pages and Posts **Add New** screens makes WordPress create things automatically:
- *auto-drafts*, which WordPress deletes itself after 7 days
- an empty *Custom Styles* (`wp_global_styles`) record, created 2026-12-15 21:43 UTC

None of these change what visitors see. You can leave them.

## Known gaps

- **Design:** the homepage keeps the WordPress page's order, styled to the SSW brand guidelines:
  - **Colours and type:** white background, Charcoal `#333333` text, SSW Red `#CC4141` accents and Inter type, in light mode only.
  - **Header:** "81 Military Road, Neutral Bay, Sydney" with the tagline "Home of SSW Consulting and SSW TV" (WordPress's tagline was "Owned by SSW"), with no logo and no menu. The browser tab title and search description still use the WordPress site title and tagline.
  - **Banner:** the Gateway Court photo is now the page's **Featured Image**, shown as a full-width banner with the title over it. The photo is only 800 px wide (WordPress has no bigger copy), so it looks a little soft on large screens. A higher-resolution photo would fix that.
  - **Business cards:** each business is a **Business Card** block in the page content, with its name, an optional logo (the SSW logo on SSW Sydney, at `public/uploads/ssw-logo.png`), the address with a map link, a tap-to-call phone link, the website, and optional description text. Editors add new cards from the editor's Embed menu.
  - **Links and footer:** links are charcoal and underlined, turning SSW Red on hover. The footer is a charcoal band with "© year 81 Military Road, Neutral Bay, Sydney" and the Tina llama with "Powered by TinaCMS", on one line from tablet width up. The 404 page matches.
  - **Where the styles live:** the theme tokens are at the top of `src/styles/global.css`, and the page and card styles are at the end of it.
- **Other page types still use the generic template:** any posts, category pages or new pages added later render with it. It's styled to the brand, but it's not designed per page type.
- Pages, the header and the footer are click-to-edit in the visual editor. Posts (there are none yet) are edited in the `/admin` form.
- The starter wants Node 22.22 or later. This machine has 22.14, which works with an engine warning.
- `pnpm` commands need `COREPACK_ENABLE_STRICT=0` on this machine, because `~/package.json` pins yarn.

## Hand-made changes after the migration

These differ from what the migration scripts produce, so re-running a script undoes them:
- **`src/content/page/sample-page.mdx`:** restructured into Business Cards, with the photo moved to Featured Image. `transform-content.ts` would overwrite it.
- **`tina/collections/wordpress/page.ts` and `post.ts`:** the body field has `templates` (Business Card, YouTube Embed) added. In `page.ts`, the preview address of the front page is `/`. `generate-collections.ts` would remove these.

## Run it again later

```bash
COREPACK_ENABLE_STRICT=0 pnpm install
COREPACK_ENABLE_STRICT=0 pnpm dev
```

Then open http://localhost:4321 (site) and http://localhost:4321/admin (editor).

To refresh the content from WordPress, re-run the tour (it opens a window for the Microsoft sign-in), then the transform:

```bash
migration/node_modules/.bin/tsx migration/wp-admin-tour.ts
migration/node_modules/.bin/tsx migration/transform-content.ts
```

`migration/wp-admin-tour.ts` here has a local change: `WP_SSO=true` in `migration/.env.local` makes it wait for a manual sign-in instead of filling in a username and password.

## Going live

1. **Review** the preview with the content team, and settle anything new it raises.
2. **Push the code to GitHub.** Create an empty repository (for example under SSWConsulting), add it as `origin`, commit and push. `migration/` stays out, apart from `schema.json`, `context.md` and `transform-report.json`.
3. **Connect TinaCloud.** ✅ Done 2026-12-16: project *81military* (Client ID `7c3500dd-bfe7-4a02-b986-955233ea7327`) on `SSWConsulting/81military`, branch `main`. Site URLs: `http://localhost:4321` and `https://81military.com.au`; add the host's preview URL after deploying. The keys are in the local, gitignored `.env`, and the same two values go into the host's settings. Invite editors under Collaborators.
4. **Deploy.** ✅ Done 2026-12-29: Cloudflare Workers, SSW account, Worker `81military-com-au`, at https://81military-com-au.sswsysadmin.workers.dev. Every push to `main` builds and deploys it. Package versions are fixed by `pnpm-lock.yaml`; keep an eye on the Worker's compressed size when updating packages (the free plan's limit is 3 MB).
5. **Freeze and refresh.** Stop edits in WordPress, then check the live page for changes made since 2026-12-15. **Don't re-run `transform-content.ts` as is**: it rewrites `src/content/page/sample-page.mdx` and would undo the Business Cards and the banner. Copy any late text changes into the editor by hand instead (for one page, that's quicker), then commit and push.
6. **Switch the domain.** Point 81military.com.au's DNS away from WP Engine to the new host. The `/sample-page/` redirect is already in `astro.config.mjs`. Submit `/sitemap-index.xml` in Google Search Console, and keep the WordPress site, offline or on another host name, for a few weeks.
