# substance.film

Static Astro site for Substance Films.

## Editing content

Words, projects, links and the reel all live in **`src/data/site.ts`**. Anything in `[square brackets]` is a placeholder.

- **Look:** Portra palette, Outfit + JetBrains Mono. Every frame rests as a two-colour dither and "develops" into full colour (or a playing video) on hover, or when scrolled into view on phones. See `src/components/Resolve.astro`.
- **Project frames:** each project needs four files in `public/work/`: `name-dither.png`, `name-a.png`, `name-b.png` (pixel stages) and `name.jpg` (full colour). Ask Claude to generate them from any frame.
- **Video:** add `video: '/work/name.mp4'` to a project's frames (short, silent, compressed, under ~8 MB). Host the full reel on Vimeo and set `fullReelUrl`.
- **Logo:** `public/wordmark-plum.png` and `wordmark-cream.png` are stand-ins cut from a screenshot. Replace with the designer's SVGs when available.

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
