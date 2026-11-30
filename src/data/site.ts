// ─────────────────────────────────────────────────────────────
// All the words and projects on the site live in this one file.
// Change things here; the layout picks them up automatically.
// Anything in [square brackets] is a placeholder to replace.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Substance Films',
  title: 'Substance Films — Brand films, documentaries & campaigns. Edinburgh.',
  description:
    'Substance Films is a production company in Leith, Edinburgh, making brand films, documentaries and campaigns. Connection first, craft as a given.',
  email: '[hello@substance.film]',
  location: 'Leith, Edinburgh',
  coords: '55.9755° N, 3.1726° W',
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Vimeo', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
};

export const hero = {
  headline: 'Films with substance.',
  intro: 'Brand films, documentaries and campaigns. Made in Edinburgh. Connection first, craft as a given.',
  // Reel: leave videoSrc empty to show the placeholder frame.
  // Short silent loop → put an .mp4 in /public (e.g. /reel-loop.mp4) and set videoSrc: '/reel-loop.mp4'.
  // Keep loops small (under ~8 MB). Host the full reel on Vimeo and set fullReelUrl.
  videoSrc: '',
  poster: '',
  fullReelUrl: '#',
  reelLength: '01:30',
};

export type Project = {
  frame: string;
  title: string;
  kind: string;
  director: string;
  dop: string;
  format: string;
  image?: string; // e.g. '/work/founder-film.jpg' (3:2 works best)
  href?: string;
};

export const projects: Project[] = [
  { frame: '01A', title: '[Founder film]', kind: 'Brand film', director: 'Ross Scott', dop: '[Name]', format: '[Camera] · [Lens] · 2.39:1' },
  { frame: '02A', title: '[Documentary]', kind: 'Documentary', director: 'Ross Scott', dop: '[Name]', format: '[Camera] · [Lens] · 1.85:1' },
  { frame: '03A', title: '[Campaign]', kind: 'Ad campaign', director: 'Ross Scott', dop: '[Name]', format: '[Camera] · [Lens] · 16:9' },
  { frame: '04A', title: '[Social series]', kind: 'Social', director: 'Ross Scott', dop: '[Name]', format: '[Camera] · [Lens] · 9:16' },
];

export const approach =
  'Horizontal on set. People before kit. The craft is a given — the connection is the work.';
