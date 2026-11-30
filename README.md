# substance.film

Static Astro site for Substance Films.

## Editing content

Words, projects, links and the reel all live in **`src/data/site.ts`**. Anything in `[square brackets]` is a placeholder.

- **Project stills:** put images in `public/work/` (3:2 works best) and set `image: '/work/your-file.jpg'` on the project.
- **Hero loop:** put a short, silent, compressed `.mp4` in `public/` (aim for under ~8 MB) and set `videoSrc`. Host the full reel on Vimeo and set `fullReelUrl`.
- **Logo:** `public/wordmark-mustard.png` is a stand-in cut from a screenshot. Replace it with the designer's SVG when available.

## Commands

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build into dist/
```

## Deploy (Cloudflare Pages)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. After the first deploy: Custom domains → add `substance.film` (and `www.substance.film`).

Every push to `main` redeploys automatically.
