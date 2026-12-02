# ASHRAFOV.COM — multilingual website

A static one-page personal website for `https://ashrafov.com`, configured for Cloudflare Workers Static Assets.

## Included
- `public/index.html` — page structure and social/contact/support links
- `public/styles.css` — responsive dark minimalist design and scroll reveal
- `public/script.js` — EN/RU/UZ localization, browser-language detection, saved manual choice, wallet copy
- `public/favicon.svg` — simple brand favicon
- `src/index.js` — Worker entry point serving static assets
- `wrangler.jsonc` — Wrangler configuration

## Languages
The first visit uses the browser language: English, Russian or Uzbek (Latin). Other languages fall back to English. A manually selected language is saved in `localStorage` and takes priority on later visits.

## Preview locally
Requires Node.js:
```bash
npm install --save-dev wrangler
npx wrangler dev
```
Open the local URL printed by Wrangler.

## Deploy as a separate Worker
1. Create a **new Worker** in Cloudflare for preview/testing. Do not replace your production Worker until you have reviewed the preview.
2. Put this project in a Git repository or upload the files through your preferred deployment workflow.
3. Install Wrangler and authenticate:
   ```bash
   npm install --save-dev wrangler
   npx wrangler login
   ```
4. Deploy:
   ```bash
   npx wrangler deploy
   ```
5. Test the Worker URL on desktop and mobile before connecting any production domain.

## Important
- This project is configured as a Cloudflare Worker with Static Assets, not Cloudflare Pages.
- The support wallet is USDT on TRON (TRC20) only. Verify the network before sending.
- Review all external profile links and contact details before publishing.
- The ZIP is a project package; it does not itself publish or update the live website.
