// WARUNG SENJA: Tap Either Twin — Every Find Rings Both Pictures.
// 3 Scenes, 21 Differences, 7 Change Types in Every Scene, 3 Hints,
// 3 Stars, +5s Misses. Panel B is an exact copy of panel A with exactly
// these 7 mutations applied, one per change type, in every scene.
export const CHANGE_TYPES = [
  'missing', // a prop that is present in A is gone in B
  'added', // a prop that is absent in A appears in B
  'color', // same prop, different colour AND brightness
  'moved', // same prop, shifted to a new spot
  'size', // same prop, clearly bigger or smaller
  'direction', // same prop, flipped facing / pointing the other way
  'number', // a written number or word on a board changes
];

export const HINTS_PER_SCENE = 3;
export const MISS_PENALTY_SECONDS = 5;
export const MAX_STARS = 3;

// Coordinates are panel-local: each picture is 600 x 500 units.
// r is the click radius around the difference centre.
export const SCENES = [
  {
    id: 1,
    name: 'Scene 1 · Warung Senja',
    subtitle: 'dusk coffee stall',
    diffs: [
      { type: 'missing', x: 452, y: 398, r: 44, label: 'the cat on the bench' },
      { type: 'added', x: 196, y: 408, r: 38, label: 'an extra glass on the table' },
      { type: 'color', x: 96, y: 420, r: 46, label: 'the motorbike colour' },
      { type: 'moved', x: 528, y: 300, r: 42, label: 'the potted plant' },
      { type: 'size', x: 532, y: 66, r: 44, label: 'the moon size' },
      { type: 'direction', x: 330, y: 196, r: 40, label: 'the hanging sign arrow' },
      { type: 'number', x: 150, y: 238, r: 44, label: 'the coffee price on the menu' },
    ],
  },
  {
    id: 2,
    name: 'Scene 2 · Pasar Pagi',
    subtitle: 'morning market',
    diffs: [
      { type: 'missing', x: 486, y: 420, r: 42, label: 'the chicken by the sacks' },
      { type: 'added', x: 120, y: 436, r: 40, label: 'an extra basket of chillies' },
      { type: 'color', x: 300, y: 150, r: 52, label: 'the big market umbrella' },
      { type: 'moved', x: 420, y: 410, r: 42, label: 'the wooden crate' },
      { type: 'size', x: 82, y: 72, r: 44, label: 'the morning sun size' },
      { type: 'direction', x: 196, y: 262, r: 40, label: 'the weighing-scale needle' },
      { type: 'number', x: 452, y: 196, r: 46, label: 'the mango price board' },
    ],
  },
  {
    id: 3,
    name: 'Scene 3 · Pelabuhan Fajar',
    subtitle: 'dawn harbour',
    diffs: [
      { type: 'missing', x: 150, y: 96, r: 42, label: 'a seagull over the boats' },
      { type: 'added', x: 500, y: 424, r: 40, label: 'an extra barrel on the dock' },
      { type: 'color', x: 250, y: 252, r: 50, label: 'the fishing-boat sail' },
      { type: 'moved', x: 392, y: 428, r: 42, label: 'the coiled rope' },
      { type: 'size', x: 520, y: 150, r: 46, label: 'the lighthouse lamp' },
      { type: 'direction', x: 96, y: 178, r: 40, label: 'the harbour flag' },
      { type: 'number', x: 384, y: 366, r: 44, label: 'the number on the boat hull' },
    ],
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((n, s) => n + s.diffs.length, 0);

// Stars: 3 for a clean sweep (at most 1 miss, no hint), 2 for a good
// run (at most 4 misses, at most 1 hint), otherwise 1 for finishing.
export function starsFor(misses, hintsUsed) {
  if (misses <= 1 && hintsUsed === 0) return 3;
  if (misses <= 4 && hintsUsed <= 1) return 2;
  return 1;
}

// Score rewards speed and punishes misses and hints, never below 100.
export function scoreFor(seconds, misses, hintsUsed) {
  return Math.max(100, 1000 - seconds * 2 - misses * 40 - hintsUsed * 60);
}
