# substance.film

Static Astro site for Substance Films.

## Editing content

Words, projects, links and the reel all live in **`src/data/site.ts`**. Anything in `[square brackets]` is a placeholder.

- **Look:** Portra palette, Outfit + JetBrains Mono. Every frame rests as a two-colour dither and "develops" into full colour (or a playing video) on hover, or when scrolled into view on phones. See `src/components/Resolve.astro`.
- **Project frames:** each project needs four files in `public/work/`: `name-dither.png`, `name-a.png`, `name-b.png` (pixel stages) and `name.jpg` (full colour). Ask Claude to generate them from any frame.
- **Films:** clicking a card (or the hero) opens a full-screen player. Set `film: { mux: 'PLAYBACK_ID' }` on a project (or on `hero`) to play from Mux; `film: { vimeo: '123456789' }` works as a fallback. With neither, the player shows "Film coming soon".
- **Mux:** upload in the Mux dashboard → open the asset → copy its **Playback ID** (public). Free plan: up to 10 videos, 100k delivery minutes/month, small Mux badge until a card is added.
- **Hover loop (optional):** add `video: '/work/name.mp4'` to a project's frames for a short silent loop on hover.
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
