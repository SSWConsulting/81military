# Migration context

- **Site:** https://81military.com.au (WordPress on WP Engine)
- **Started:** 2026-12-15
- **Admin access:** `/wp-login.php` redirects to Microsoft Entra ID single sign-on, so the tour was run headed (`WP_SSO=true`): the user signs in with Microsoft in the browser window, then the tour continues read-only. No WordPress password is stored.
- **Earlier export on hand:** `../wp-export.xml` (23 Oct 2026) and `../media/` (5 images). The tour downloads a fresh export.

## Defaults used (from discovery.md)

| Topic | Value |
|---|---|
| Project folder | `81military-com-au-tinacms` |
| Framework | Astro (`tina-astro-starter`) |
| Drafts | Skipped |
| Trashed items | Skipped |
| Comments | Not migrated |
| Forms, search, shop, membership | Not migrated |
| URLs | Kept; changed URLs get redirects |
| Content freeze | None for the local copy |
