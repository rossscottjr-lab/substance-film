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
    dither: '/work/reel-dither.png',
    a: '/work/reel-a.png',
    b: '/work/reel-b.png',
    color: '/work/reel.jpg',
    video: '', // put a short silent loop here when ready
  } as Frames,
  film: { vimeo: '500105691' } as Film, // placeholder: older showreel
  label: 'Showreel',
  reelLength: '01:55',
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
  {
    title: 'Bebello',
    kind: 'Brand film',
    line: 'Promo film for the Bebello baby bottle washer.',
    length: '01:07',
    frames: f('bebello'),
    film: { vimeo: '922436691' },
  },
  {
    title: 'Jonathan Freemantle',
    kind: 'Documentary',
    line: 'The artist on his portrait series of the inimitable Richard Demarco.',
    length: '02:50',
    frames: f('freemantle'),
    film: { vimeo: '480467798' },
  },
  {
    title: 'Modern Guilt — Talking to Myself',
    kind: 'Music video',
    line: 'Official music video for the London band.',
    length: '03:23',
    frames: f('modern-guilt'),
    film: { vimeo: '916723711' },
  },
];

// Studio page (/studio). Anything in [brackets] needs confirming with Paul.
export const studio = {
  name: 'Studio128',
  address: '128 Pitt Street, Leith, Edinburgh EH6 4DD',
  intro:
    'Our home base. A former steel foundry in Leith, now one of Edinburgh’s largest photography and film studios, and where we shoot a lot of our work.',
  teaser: 'Based at Studio128 in Leith. Shoot with us and the studio comes at a discount.',
  options: [
    {
      label: 'Shoot with Substance',
      body: 'Book a production with us and the studio comes at a reduced rate, built straight into your quote. One booking, one invoice.',
      note: '[X]% off standard studio hire',
    },
    {
      label: 'Hire the studio',
      body: 'Just need the space? Hire Studio128 directly, with or without crew. Get in touch and we’ll put you in touch with the studio.',
      note: 'Standard rates below',
    },
  ],
  rates: [
    { item: 'Half day', detail: '[4 hours]', price: '[£—]' },
    { item: 'Full day', detail: '[8–10 hours]', price: '[£—]' },
    { item: 'Evenings & weekends', detail: '[by arrangement]', price: '[£—]' },
    { item: 'With a Substance production', detail: 'Studio time on your quote', price: '[X]% off' },
  ],
  specs: [
    { k: 'Space', v: '[Size — confirm with Paul]' },
    { k: 'Light', v: '[Natural daylight, fully blackout-able — confirm]' },
    { k: 'Backdrops', v: '[Infinity cove / paper rolls — confirm]' },
    { k: 'Power & kit', v: '[Lighting and grip available — confirm]' },
    { k: 'Access', v: '[Ground floor, load-in — confirm]' },
    { k: 'Parking', v: 'Free on-street parking' },
  ],
};

export const about = {
  statement:
    'We make films about people and places worth paying attention to, for brands that would rather be remembered than skipped.',
  proof: '15 years on projects big and small, for clients including Netflix, Google, Red Bull and BBC.',
  services: ['Brand films', 'Documentary', 'Campaigns', 'Founder stories', 'Social content'],
};
