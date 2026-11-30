// ─────────────────────────────────────────────────────────────
// All the words and projects on the site live in this one file.
// Change things here; the layout picks them up automatically.
// Anything in [square brackets] is a placeholder to replace.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Substance Films',
  title: 'Substance Films — Brand films, documentaries & campaigns. Edinburgh.',
  description:
    'Substance Films is a studio in Leith, Edinburgh, making brand films, documentaries and campaigns about real people and real stories.',
  email: '[hello@substance.film]',
  location: 'Leith, Edinburgh',
  coords: '55.9755° N, 3.1726° W',
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Vimeo', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
};

// A "resolving" frame: rests as a dithered still, then steps through two
// pixel stages into full colour (or a playing video) on hover / when in view.
export type Frames = {
  dither: string; // the brand dither still
  a: string; // chunky pixel stage
  b: string; // finer pixel stage
  color: string; // full-colour frame (also used as the video poster)
  video?: string; // optional short muted .mp4 loop, e.g. '/work/loch.mp4'
};

// Where the full film plays when someone clicks "Play film".
// Mux: paste the asset's Playback ID. Vimeo: paste the numeric video ID.
// Leave both empty and the player shows a "coming soon" card.
export type Film = { mux?: string; vimeo?: string };

export const hero = {
  headline: 'Real people. Real stories.',
  intro: 'Brand films, documentaries and campaigns from Edinburgh.',
  frames: {
    dither: '/work/hero-dither.png',
    a: '/work/hero-a.png',
    b: '/work/hero-b.png',
    color: '/work/hero.jpg',
    video: '', // put a short silent loop here when ready
  } as Frames,
  film: { mux: '', vimeo: '' } as Film,
  label: 'Showreel 2026',
  reelLength: '01:30',
  fullReelUrl: '#',
};

export type Project = {
  title: string;
  kind: string;
  line: string; // one-line description
  length: string;
  frames: Frames;
  film?: Film;
};

const f = (name: string): Frames => ({
  dither: `/work/${name}-dither.png`,
  a: `/work/${name}-a.png`,
  b: `/work/${name}-b.png`,
  color: `/work/${name}.jpg`,
});

export const projects: Project[] = [
  { title: '[Documentary title]', kind: 'Documentary', line: '[One line on the story.]', length: '02:14', frames: f('loch'), film: { mux: '' } },
  { title: '[Brand film title]', kind: 'Brand film', line: '[One line on the story.]', length: '01:30', frames: f('glen'), film: { mux: '' } },
  { title: '[Campaign title]', kind: 'Campaign', line: '[One line on the story.]', length: '00:45', frames: f('quiraing'), film: { mux: '' } },
];

export const about = {
  statement:
    'We make films about people and places worth paying attention to, for brands that would rather be remembered than skipped.',
  proof: '15 years on projects big and small, for clients including Netflix, Google, Red Bull and BBC.',
  services: ['Brand films', 'Documentary', 'Campaigns', 'Founder stories', 'Social content'],
};
