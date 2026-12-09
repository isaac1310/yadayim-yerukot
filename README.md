# ידיים ירוקות / Green Hands website

A static one-page marketing site, in Hebrew at `/` and English at `/en/`, hosted on Netlify.

## Commands
- `npm run dev`: build to `dist/` and preview at http://localhost:5173.
- `npm run build`: build `dist/`. This is what Netlify runs, and it needs no dependencies.
- `npm run images`: regenerate WebP sizes, favicons and the OG image after changing `photos-src/`. Needs `npm install` first. Commit the outputs.

## Where things live
- Copy: `src/i18n/he.json`, `src/i18n/en.json`. A FAQ answer starting with `[` is a placeholder and is not rendered.
- Markup: `src/page.mjs` · styles: `src/styles.css` · behaviour: `src/main.js`
- Design reference: `../design-handoff/`

## Contact and legal pages
There is no form: visitors reach the business by phone, WhatsApp or email from the contact section.
The build also writes `/accessibility/` and `/privacy/` (and `/en/...`) from `renderLegalPage` in `src/page.mjs`; the text lives under `legal` in `src/i18n/*.json`. Update the "last updated" line when the text changes.

## Domain
Netlify sets `URL` during the build, and that drives canonical, hreflang, OG and the sitemap. After adding a custom domain and making it primary, redeploy.
