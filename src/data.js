export const TABS = [
  ['Home', '#dded9c'],
  ['All entries', '#ecddfc'],
  ['Gallery', '#f7d6c2'],
  ['Time capsules', '#d4e5f1'],
  ['Profile', '#eed5e3'],
  ['Customize', '#e9e5b7'],
];

const G = [
  'linear-gradient(#cfe3f0 0 38%,#5d93a8 38% 60%,#d8c3a5 60%)',
  'linear-gradient(135deg,#3a2a22,#b0654f 55%,#e9c9b0)',
  'linear-gradient(#273a63,#5b4a86 55%,#d8648a 80%,#1c1f33 80%)',
  'linear-gradient(#f7d6a0,#e49f70 60%,#7a5a4a)',
  'linear-gradient(135deg,#d9c7a7,#9a7b5b)',
  'linear-gradient(#b8c4d8,#6f7a96 70%,#2a2f45)',
];

export const ACC = [
  ['#a38bc3', '#6950a1', 'Lilac daydream'],
  ['#aec9e1', '#4f7aa6', 'Sky pop'],
  ['#afc49a', '#5f8a4a', 'Fresh mint'],
  ['#e7adba', '#b45a73', 'Bubblegum'],
  ['#f0c29d', '#b8703a', 'Peach fizz'],
];

export const FONTS = [
  ['Caveat', 'Caveat', "'Caveat',cursive"],
  ['DM Sans', 'DM Sans', "'DM Sans',sans-serif"],
  ['Space Mono', 'Space Mono', "'Space Mono',monospace"],
];

export const THEMES = [
  ['daydream', 'Y2K daydream'],
  ['meadow', 'Soft meadow'],
  ['midnight', 'Midnight ink'],
];

export const MOODS = [
  ['☀', 'sunny', 'A little sunshine.'],
  ['◡', 'okay', 'Feeling steady.'],
  ['☁', 'cloudy', 'A bit overcast, and that’s okay.'],
  ['☂', 'rainy', 'Rainy days count too.'],
];

const DRAFT_TEXT =
  "I'm learning that a good day doesn't have to be a big day.\nToday I took the long way home, bought myself flowers,\nand let my coffee go cold while I watched the world go by.\n\nSome days, slow is enough.";

export const DEFAULT_DRAFT = { t: 'Today, at my own pace', x: DRAFT_TEXT };

export const DEFAULT_ENTRIES = [
  { t: 'Today, at my own pace', k: 'Draft', d: 'Just now', p: 'Some days, slow is enough.', x: DRAFT_TEXT },
  { t: 'The art of doing nothing', k: 'Text', d: 'May 18', p: 'A whole day with no plans.', x: 'A whole day with no plans.' },
  { t: 'Walking home thoughts', k: 'Voice', d: 'May 16 · 02:14', p: '' },
  { t: 'A very ordinary, lovely day', k: 'Video', d: 'May 14 · 00:32', p: '▶︎ Play your memory' },
];

export const DEFAULT_GALLERY = [
  ['Salt in my hair', 0],
  ['A slow Sunday', 1],
  ['After hours', 2],
  ['One more wave', 3, '0:32'],
  ['Flowers for me', 4],
  ['Diner days', 5, '0:32'],
].map(([n, i, v]) => ({ n, g: G[i], v }));

export const DEFAULT_CAPS = [
  { t: 'From a softer season', u: 'ready', m: 'Sealed May 19, 2024', b: 'Dear future me, you made it. Keep the long way home.' },
  { t: 'To the me who made it through', u: '2026-12-31', m: 'A letter, 3 photos, and a little hope.' },
  {
    t: 'Hey, birthday girl.',
    u: 'opened',
    m: '“I hope you’re still taking the scenic route. I hope you know how proud I am of you for trying.”',
    o: 'OPENED APRIL 1, 2025',
  },
];

export const DEFAULT_THEME = { theme: 'daydream', acc: 0, font: 0, paper: 'Plain', fs: 16, rem: true };
export const DEFAULT_MANTRA = 'I am allowed to grow at my own pace.';
