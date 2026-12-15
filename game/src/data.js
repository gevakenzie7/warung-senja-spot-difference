// WARUNG SENJA — the rulebook in data form.
// Tap Either Twin: a find in picture A or picture B rings BOTH twins.
// 3 scenes x 7 differences = 21. Every scene hides exactly one of each
// change type below, so no scene can be solved by one trick alone.
export const CHANGE_TYPES = [
  'missing',   // present in A, vanished in B
  'added',     // absent in A, appears in B
  'color',     // same object, new colour (and brightness, so it reads)
  'moved',     // same object, shifted sideways
  'size',      // same object, plainly bigger in B
  'direction', // same object, pointing / flying the opposite way
  'number',    // a painted number on a board or hull changes
];

export const HINTS_PER_SCENE = 3;
export const MISS_SECONDS = 5;
export const PANEL = { w: 600, h: 500 };

// x/y are panel-local (600x500). r is the generous tap radius: a near
// tap on the right object always counts, a tap on empty sky never does.
export const SCENES = [
  {
    id: 1,
    name: 'Scene 1 · Warung Senja',
    sub: 'dusk coffee stall',
    diffs: [
      { type: 'missing',   x: 452, y: 392, r: 46, label: 'the cat on the bench' },
      { type: 'added',     x: 196, y: 408, r: 38, label: 'an extra iced coffee' },
      { type: 'color',     x: 96,  y: 420, r: 48, label: 'the motorbike colour' },
      { type: 'moved',     x: 528, y: 302, r: 46, label: 'the potted plant' },
      { type: 'size',      x: 532, y: 66,  r: 46, label: 'the moon size' },
      { type: 'direction', x: 330, y: 196, r: 42, label: 'the KOPI arrow sign' },
      { type: 'number',    x: 150, y: 242, r: 44, label: 'the coffee price' },
    ],
  },
  {
    id: 2,
    name: 'Scene 2 · Pasar Pagi',
    sub: 'morning market',
    diffs: [
      { type: 'missing',   x: 486, y: 420, r: 44, label: 'the chicken by the sacks' },
      { type: 'added',     x: 120, y: 428, r: 42, label: 'an extra basket of chillies' },
      { type: 'color',     x: 300, y: 140, r: 54, label: 'the big market umbrella' },
      { type: 'moved',     x: 420, y: 408, r: 46, label: 'the wooden crate' },
      { type: 'size',      x: 82,  y: 72,  r: 46, label: 'the morning sun size' },
      { type: 'direction', x: 196, y: 262, r: 42, label: 'the weighing-scale needle' },
      { type: 'number',    x: 452, y: 200, r: 46, label: 'the mango price board' },
    ],
  },
  {
    id: 3,
    name: 'Scene 3 · Pelabuhan Fajar',
    sub: 'dawn harbour',
    diffs: [
      { type: 'missing',   x: 150, y: 96,  r: 44, label: 'a seagull over the boats' },
      { type: 'added',     x: 500, y: 424, r: 42, label: 'an extra barrel on the dock' },
      { type: 'color',     x: 262, y: 256, r: 52, label: 'the fishing-boat sail' },
      { type: 'moved',     x: 392, y: 436, r: 44, label: 'the coiled rope' },
      { type: 'size',      x: 520, y: 162, r: 46, label: 'the lighthouse lamp' },
      { type: 'direction', x: 96,  y: 178, r: 44, label: 'the harbour flag' },
      { type: 'number',    x: 384, y: 366, r: 44, label: 'the number on the boat hull' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

// 3 stars = clean sweep (<=1 miss, no hint). 2 = tidy run. 1 = finished.
export function starsFor(misses, hintsUsed) {
  if (misses <= 1 && hintsUsed === 0) return 3;
  if (misses <= 4 && hintsUsed <= 1) return 2;
  return 1;
}

// Faster is better; misses and hints cost; finishing always pays >=100.
export function scoreFor(seconds, misses, hintsUsed) {
  return Math.max(100, 1000 - seconds * 2 - misses * 40 - hintsUsed * 60);
}
