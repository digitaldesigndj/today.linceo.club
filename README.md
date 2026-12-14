# Linceo.Today

A static website for Linceo, built with Vite, React, TypeScript, React Bootstrap, and LivePhotosKit, configured to deploy on **Cloudflare Workers** with Static Assets (no backend required).

## Scripts

- `npm run dev` — Start the Vite dev server on `0.0.0.0:3000`
- `npm run build` — Type-check and build the production bundle to `dist/`
- `npm run preview` — Preview the production build with Vite on `0.0.0.0:3000`
- `npm run cf:dev` — Build and preview locally with Wrangler (`wrangler dev`)
- `npm run deploy` — Build and deploy to Cloudflare Workers (`wrangler deploy`)

## Cloudflare Workers Deployment

This project uses Cloudflare Workers Static Assets (`wrangler.jsonc`) with `"not_found_handling": "single-page-application"` so client-side routes (`/gallery`, `/live-gallery`, `/about`, `/milestones`) resolve to `index.html` with no backend server.

To deploy from the CLI:

```bash
npx wrangler login
npm run deploy
```

Or connect the repository to Cloudflare Workers Builds with:
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
