// Procedural canvas paintings — no image files, no network.
// Each painter draws BOTH twins from one code path: variant 0 is the
// untouched picture A, variant 1 is picture B with exactly the seven
// mutations from data.js applied (missing, added, color, moved, size,
// direction, number — one each, every scene). Everything else is
// pixel-identical, so every visible difference is a real difference.

// --- tiny drawing vocabulary -------------------------------------------
const rect = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const disc = (c, x, y, r, col) => {
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
};
const ring = (c, x, y, r, col, w) => {
  c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
};
const tri = (c, x1, y1, x2, y2, x3, y3, col) => {
  c.fillStyle = col; c.beginPath();
  c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
};
const quad = (c, x1, y1, x2, y2, x3, y3, x4, y4, col) => {
  c.fillStyle = col; c.beginPath();
  c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.lineTo(x4, y4);
  c.closePath(); c.fill();
};
const stroke = (c, x1, y1, x2, y2, col, w = 3) => {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
};
const label = (c, s, x, y, size, col, align = 'center') => {
  c.fillStyle = col; c.font = `bold ${size}px system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
};
function sky(c, top, mid, bot) {
  const g = c.createLinearGradient(0, 0, 0, 500);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, 600, 500);
}
// A little pyramid of round produce with a highlight on each piece.
function pile(c, x, y, col, n, r) {
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 4), k = i % 4;
    const px = x + (k - 1.5) * r * 1.7 + (row % 2) * r * 0.8;
    const py = y - row * r * 1.4;
    disc(c, px, py, r, col);
    disc(c, px - r * 0.3, py - r * 0.3, r * 0.32, 'rgba(255,255,255,.45)');
  }
}
function basket(c, x, y, w, col) {
  quad(c, x - w / 2, y, x + w / 2, y, x + w / 2 - 8, y + 30, x - w / 2 + 8, y + 30, col);
  rect(c, x - w / 2 - 3, y - 6, w + 6, 9, '#7a4a21');
  stroke(c, x - w / 4, y + 2, x - w / 4 + 4, y + 28, 'rgba(0,0,0,.25)');
  stroke(c, x + w / 4, y + 2, x + w / 4 - 4, y + 28, 'rgba(0,0,0,.25)');
}
function icedCoffee(c, x, y) {
  rect(c, x - 13, y - 24, 26, 34, 'rgba(190,230,255,.85)');
  rect(c, x - 13, y - 12, 26, 22, '#5b3413');
  rect(c, x - 13, y - 27, 26, 5, '#e8f6ff');
  stroke(c, x + 4, y - 24, x + 12, y - 42, '#ff8fa3', 5);
}
function person(c, x, y, shirt, skin) {
  disc(c, x, y - 52, 13, skin);
  rect(c, x - 14, y - 40, 28, 44, shirt);
  rect(c, x - 14, y + 4, 11, 34, '#33415c');
  rect(c, x + 3, y + 4, 11, 34, '#33415c');
  stroke(c, x - 14, y - 32, x - 26, y - 6, shirt, 9);
  stroke(c, x + 14, y - 32, x + 26, y - 10, shirt, 9);
}
function crate(c, x, y, w, h) {
  rect(c, x, y, w, h, '#a06a35');
  stroke(c, x, y, x + w, y + h, '#7a4a21', 5);
  stroke(c, x + w, y, x, y + h, '#7a4a21', 5);
  rect(c, x, y, w, 6, '#7a4a21'); rect(c, x, y + h - 6, w, 6, '#7a4a21');
}

// === Scene 1 · Warung Senja (dusk coffee stall) =======================
function warung(c, b) {
  sky(c, '#2b2350', '#8a3b5e', '#e8833a');
  for (const [x, y] of [[40,40],[110,26],[180,58],[250,30],[330,48],[410,28],[470,60],[70,92],[440,96]])
    disc(c, x, y, 2.4, '#ffe9b0');
  // SIZE — the moon swells in B.
  disc(c, 532, 66, b ? 31 : 18, '#ffe9a8');
  disc(c, 524, 58, b ? 7 : 4, '#e8cf8a'); disc(c, 542, 76, b ? 5 : 3, '#e8cf8a');
  ring(c, 532, 66, b ? 40 : 26, 'rgba(255,233,168,.35)', 5);
  // Neighbouring rooftops.
  rect(c, 0, 168, 120, 90, '#3a2b52'); tri(c, -6, 170, 60, 128, 126, 170, '#241a3d');
  rect(c, 478, 150, 122, 110, '#43305c'); tri(c, 470, 152, 539, 108, 608, 152, '#2a1e42');
  rect(c, 500, 182, 26, 30, '#ffd166'); rect(c, 548, 182, 26, 30, '#ffd166');
  stroke(c, 513, 182, 513, 212, '#8a5a2b'); stroke(c, 561, 182, 561, 212, '#8a5a2b');
  // Laundry line, top left.
  stroke(c, 8, 108, 190, 96, '#1d1633');
  rect(c, 30, 104, 34, 42, '#e4572e'); rect(c, 74, 102, 30, 36, '#f2c14e');
  rect(c, 114, 100, 34, 44, '#2a9d8f'); rect(c, 156, 98, 28, 34, '#f4f1de');
  // The stall: back wall, tiled roof, posts.
  rect(c, 150, 196, 300, 150, '#6b4226');
  for (let i = 0; i < 6; i++) stroke(c, 150, 220 + i * 24, 450, 220 + i * 24, 'rgba(0,0,0,.18)');
  tri(c, 128, 198, 300, 118, 472, 198, '#93392c');
  for (let i = 0; i < 7; i++) stroke(c, 160 + i * 46, 190, 300, 122, 'rgba(0,0,0,.22)', 4);
  rect(c, 158, 196, 12, 190, '#4a2c17'); rect(c, 430, 196, 12, 190, '#4a2c17');
  // Name board.
  rect(c, 196, 132, 208, 40, '#f4e3c1'); rect(c, 196, 132, 208, 6, '#c1272d');
  label(c, 'WARUNG SENJA', 300, 154, 27, '#7a1f1f');
  // DIRECTION — the hanging KOPI arrow flips in B.
  stroke(c, 330, 172, 330, 186, '#2b2b2b');
  const dir = b ? -1 : 1;
  rect(c, 296, 186, 68, 20, '#ffd166');
  tri(c, 330 + dir * 34, 182, 330 + dir * 56, 196, 330 + dir * 34, 210, '#ffd166');
  label(c, 'KOPI', 330 - dir * 8, 197, 14, '#5b3413');
  // String lights sagging across the stall front.
  for (let i = 0; i <= 10; i++) {
    const x = 150 + i * 30, y = 214 + Math.sin(i / 10 * Math.PI) * 16;
    if (i < 10) stroke(c, x, y, x + 30, 214 + Math.sin((i + 1) / 10 * Math.PI) * 16, '#241a3d', 2);
    disc(c, x, y + 7, 11, 'rgba(255,209,102,.22)');
    disc(c, x, y + 7, 6, i % 2 ? '#ffd166' : '#ff8fa3');
  }
  // Three hanging lamps.
  for (const x of [210, 300, 390]) {
    stroke(c, x, 232, x, 252, '#241a3d');
    tri(c, x - 18, 268, x + 18, 268, x, 248, '#2a9d8f');
    disc(c, x, 274, 17, 'rgba(255,233,168,.28)'); disc(c, x, 274, 8, '#ffe9a8');
  }
  // NUMBER — coffee on the chalk menu costs 5 in A, 8 in B.
  rect(c, 104, 198, 92, 104, '#263238');
  label(c, 'MENU', 150, 216, 17, '#ffd166');
  label(c, 'KOPI  ' + (b ? '8' : '5'), 150, 242, 19, '#ffffff');
  label(c, 'TEH   4', 150, 266, 16, '#cfd8dc');
  label(c, 'MIE   9', 150, 288, 16, '#cfd8dc');
  // Glass case of fried snacks.
  rect(c, 214, 282, 150, 66, 'rgba(190,230,255,.35)');
  rect(c, 214, 282, 150, 8, '#8a5a2b'); rect(c, 214, 340, 150, 8, '#8a5a2b');
  pile(c, 248, 332, '#e8a33d', 8, 10); pile(c, 300, 332, '#c96f2e', 8, 10);
  pile(c, 342, 332, '#f2c14e', 6, 9);
  stroke(c, 228, 348, 258, 290, 'rgba(255,255,255,.5)', 6);
  // Counter, kettle, jars.
  rect(c, 140, 348, 320, 16, '#8a5a2b'); rect(c, 150, 364, 300, 66, '#5d3a1e');
  for (let i = 0; i < 5; i++) stroke(c, 180 + i * 60, 364, 180 + i * 60, 430, 'rgba(0,0,0,.25)', 4);
  disc(c, 404, 326, 20, '#b8c4cc'); tri(c, 420, 318, 442, 306, 424, 332, '#8fa3ad');
  ring(c, 404, 310, 12, '#5d6d75', 5);
  for (const [x, col] of [[384, '#e4572e'], [424, '#2a9d8f']]) {
    rect(c, x, 330, 18, 20, col); rect(c, x, 326, 18, 6, '#f4e3c1');
  }
  // Ground and road markings.
  rect(c, 0, 430, 600, 70, '#3d3157'); rect(c, 0, 430, 600, 8, '#57467a');
  for (let i = 0; i < 6; i++) rect(c, 20 + i * 100, 464, 46, 7, '#ffd166');
  // Table — ADDED: a third iced coffee appears in B.
  rect(c, 142, 416, 112, 10, '#8a5a2b');
  rect(c, 152, 426, 10, 34, '#5d3a1e'); rect(c, 234, 426, 10, 34, '#5d3a1e');
  icedCoffee(c, 166, 410); icedCoffee(c, 230, 410);
  if (b) icedCoffee(c, 196, 408);
  rect(c, 268, 428, 34, 8, '#c1272d');
  rect(c, 274, 436, 8, 26, '#7a1f1f'); rect(c, 288, 436, 8, 26, '#7a1f1f');
  // COLOR — the motorbike is red in A, bright teal in B.
  const bike = b ? '#12c2b8' : '#c1272d';
  disc(c, 52, 452, 24, '#1d1d24'); disc(c, 52, 452, 11, '#9aa7b1');
  disc(c, 142, 452, 24, '#1d1d24'); disc(c, 142, 452, 11, '#9aa7b1');
  tri(c, 52, 452, 92, 408, 142, 452, bike);
  rect(c, 66, 402, 62, 16, bike); rect(c, 70, 392, 46, 12, '#263238');
  stroke(c, 128, 404, 146, 378, '#263238', 7); disc(c, 150, 376, 8, '#ffd166');
  rect(c, 84, 420, 34, 20, 'rgba(0,0,0,.25)');
  // Bench — MISSING: the ginger cat is gone in B.
  rect(c, 392, 424, 124, 12, '#8a5a2b');
  rect(c, 402, 436, 10, 30, '#5d3a1e'); rect(c, 496, 436, 10, 30, '#5d3a1e');
  rect(c, 392, 398, 124, 9, '#a06a35');
  if (!b) {
    disc(c, 452, 404, 24, '#f2a541'); disc(c, 452, 372, 17, '#f2a541');
    tri(c, 440, 362, 444, 344, 452, 360, '#f2a541');
    tri(c, 452, 360, 462, 344, 466, 362, '#f2a541');
    disc(c, 446, 372, 3, '#263238'); disc(c, 459, 372, 3, '#263238');
    stroke(c, 474, 414, 498, 396, '#f2a541', 9);
    stroke(c, 438, 396, 466, 396, '#c96f2e', 5);
    stroke(c, 436, 410, 468, 410, '#c96f2e', 5);
  }
  // MOVED — the potted plant slides right in B.
  const px = b ? 548 : 508;
  quad(c, px - 20, 318, px + 20, 318, px + 13, 352, px - 13, 352, '#b5533c');
  for (const [dx, dy] of [[-18,-34],[0,-48],[18,-34],[-8,-26],[10,-28]]) {
    stroke(c, px, 320, px + dx, 320 + dy, '#2e7d4f', 6);
    disc(c, px + dx, 320 + dy, 11, '#3fae6a');
  }
  disc(c, px, 272, 7, '#ff8fa3');
  crate(c, 536, 402, 52, 44);
  disc(c, 330, 452, 20, '#c9a86a'); rect(c, 316, 428, 28, 12, '#a98a52');
}

// === Scene 2 · Pasar Pagi (morning market) ============================
function pasar(c, b) {
  sky(c, '#bfe6f5', '#eaf6e9', '#f7e3b0');
  // SIZE — the morning sun grows in B.
  disc(c, 82, 72, b ? 36 : 20, '#ffd93b');
  ring(c, 82, 72, b ? 48 : 30, 'rgba(255,217,59,.4)', 6);
  for (const [x, y, w] of [[210,52,90],[430,40,110],[520,92,70]]) {
    disc(c, x, y, 20, '#ffffff'); disc(c, x + w / 3, y - 8, 24, '#ffffff');
    disc(c, x + w / 1.6, y, 18, '#ffffff');
  }
  rect(c, 0, 150, 150, 90, '#e8b48a'); tri(c, -8, 152, 75, 104, 158, 152, '#b5533c');
  rect(c, 452, 142, 148, 98, '#d9c7a7'); tri(c, 444, 144, 526, 98, 608, 144, '#93392c');
  rect(c, 36, 182, 30, 36, '#7a4a21'); rect(c, 496, 176, 30, 36, '#7a4a21');
  // Banner and bunting.
  stroke(c, 120, 92, 480, 92, '#7a4a21', 4);
  rect(c, 190, 96, 220, 40, '#c1272d');
  label(c, 'PASAR PAGI', 300, 117, 28, '#ffffff');
  for (let i = 0; i < 9; i++)
    tri(c, 128 + i * 42, 92, 150 + i * 42, 92, 139 + i * 42, 116,
        ['#e4572e', '#f2c14e', '#2a9d8f'][i % 3]);
  // Left stall, striped awning, three produce piles.
  for (let i = 0; i < 6; i++) rect(c, 24 + i * 28, 196, 28, 34, i % 2 ? '#f4f1de' : '#2a9d8f');
  rect(c, 24, 230, 168, 10, '#7a4a21');
  rect(c, 34, 240, 10, 120, '#7a4a21'); rect(c, 172, 240, 10, 120, '#7a4a21');
  rect(c, 24, 330, 168, 16, '#8a5a2b');
  pile(c, 66, 322, '#f28c28', 10, 11); pile(c, 124, 322, '#e63946', 10, 10);
  pile(c, 168, 322, '#8ac926', 8, 10);
  // COLOR — the centre umbrella turns orange -> violet in B.
  stroke(c, 300, 150, 300, 356, '#5d3a1e', 7);
  const umb = b ? '#7b2ff7' : '#f28c28';
  c.fillStyle = umb; c.beginPath(); c.arc(300, 168, 104, Math.PI, 0); c.closePath(); c.fill();
  for (let i = 0; i < 5; i++)
    tri(c, 300, 66, 214 + i * 43, 168, 236 + i * 43, 168, 'rgba(255,255,255,.28)');
  for (let i = 0; i < 6; i++) disc(c, 206 + i * 38, 170, 9, umb);
  disc(c, 300, 60, 8, '#c1272d');
  rect(c, 222, 330, 156, 16, '#8a5a2b');
  pile(c, 258, 322, '#ffd93b', 10, 11); pile(c, 316, 322, '#ff8fa3', 8, 10);
  pile(c, 356, 322, '#6a994e', 8, 10);
  // Right stall + NUMBER: mangoes 15 rb in A, 18 rb in B.
  for (let i = 0; i < 6; i++) rect(c, 412 + i * 28, 196, 28, 34, i % 2 ? '#f4f1de' : '#e4572e');
  rect(c, 412, 330, 168, 16, '#8a5a2b');
  rect(c, 422, 240, 10, 120, '#7a4a21'); rect(c, 560, 240, 10, 120, '#7a4a21');
  pile(c, 452, 322, '#ffb703', 10, 11); pile(c, 512, 322, '#9b5de5', 8, 10);
  pile(c, 552, 322, '#ef476f', 8, 10);
  rect(c, 404, 160, 96, 66, '#263238');
  label(c, 'MANGGA', 452, 180, 16, '#ffd166');
  label(c, (b ? '18' : '15') + ' rb', 452, 206, 26, '#ffffff');
  // DIRECTION — the scale needle swings to the other side in B.
  rect(c, 176, 316, 42, 12, '#5d6d75'); rect(c, 192, 282, 10, 36, '#5d6d75');
  disc(c, 196, 262, 30, '#f4f1de'); ring(c, 196, 262, 30, '#263238', 5);
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (0.85 + i * 0.22);
    stroke(c, 196 + Math.cos(a) * 22, 262 + Math.sin(a) * 22,
           196 + Math.cos(a) * 27, 262 + Math.sin(a) * 27, '#263238');
  }
  const na = b ? -0.5 : Math.PI + 0.5;
  stroke(c, 196, 262, 196 + Math.cos(na) * 24, 262 + Math.sin(na) * 24, '#c1272d', 5);
  disc(c, 196, 262, 5, '#263238');
  stroke(c, 150, 244, 242, 244, '#5d6d75', 5);
  tri(c, 128, 244, 172, 244, 150, 262, '#b8c4cc'); pile(c, 150, 240, '#f28c28', 4, 8);
  // MOVED — the crate of greens shifts right in B.
  const cx = b ? 448 : 392;
  crate(c, cx - 30, 384, 60, 52);
  pile(c, cx, 382, '#8ac926', 6, 10);
  person(c, 96, 392, '#2a9d8f', '#c68642');
  person(c, 330, 396, '#e4572e', '#8d5524');
  person(c, 548, 392, '#4361ee', '#e0ac69');
  // Ground, baskets — ADDED: a basket of chillies appears in B.
  rect(c, 0, 440, 600, 60, '#d9b380'); rect(c, 0, 440, 600, 8, '#b98d57');
  for (let i = 0; i < 8; i++) disc(c, 40 + i * 74, 470 + (i % 3) * 8, 7, 'rgba(122,74,33,.35)');
  basket(c, 238, 428, 64, '#b98d57'); pile(c, 238, 424, '#ffd93b', 6, 9);
  basket(c, 312, 428, 64, '#a97c50'); pile(c, 312, 424, '#6a994e', 6, 9);
  if (b) { basket(c, 120, 428, 64, '#b98d57'); pile(c, 120, 424, '#e63946', 8, 8); }
  else rect(c, 88, 452, 64, 8, '#c9a86a');
  // Sacks — MISSING: the white chicken is gone in B.
  disc(c, 528, 448, 26, '#c9a86a'); rect(c, 514, 418, 28, 14, '#a98a52');
  disc(c, 566, 456, 20, '#bfa06a');
  if (!b) {
    disc(c, 486, 424, 20, '#ffffff'); disc(c, 504, 404, 12, '#ffffff');
    tri(c, 514, 400, 530, 406, 514, 412, '#f28c28');
    disc(c, 500, 390, 7, '#e63946'); disc(c, 506, 402, 3, '#263238');
    tri(c, 468, 414, 448, 392, 474, 430, '#e8e3d5');
    stroke(c, 480, 442, 480, 458, '#f28c28', 4);
    stroke(c, 494, 442, 494, 458, '#f28c28', 4);
  }
}

// === Scene 3 · Pelabuhan Fajar (dawn harbour) =========================
function harbour(c, b) {
  sky(c, '#35507a', '#e88ca0', '#ffd9a0');
  disc(c, 300, 252, 34, '#fff3b0'); ring(c, 300, 252, 48, 'rgba(255,243,176,.4)', 7);
  tri(c, -20, 262, 120, 150, 260, 262, '#4a5d8a');
  tri(c, 340, 262, 470, 168, 620, 262, '#3d4f78');
  tri(c, 96, 178, 120, 150, 146, 178, '#eaf6ff');
  // Sea with wave strokes and a sun path.
  rect(c, 0, 262, 600, 140, '#1d6f8e');
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 580 + 8, y = 282 + (i * 29) % 104;
    stroke(c, x, y, x + 26, y, 'rgba(255,255,255,.4)');
  }
  rect(c, 282, 266, 36, 130, 'rgba(255,217,160,.35)');
  // MISSING — the big seagull at (150,96) is gone in B.
  const gull = (x, y, s) => {
    c.strokeStyle = '#ffffff'; c.lineWidth = 5;
    c.beginPath(); c.arc(x - 14 * s, y, 14 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
    c.beginPath(); c.arc(x + 14 * s, y, 14 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
    disc(c, x, y + 2, 5 * s, '#ffffff');
  };
  if (!b) gull(150, 96, 1.25);
  gull(250, 66, 0.9); gull(360, 110, 1); gull(70, 150, 0.8);
  // DIRECTION — the harbour flag flies the other way in B.
  stroke(c, 96, 150, 96, 330, '#5d3a1e', 7);
  const fd = b ? -1 : 1;
  tri(c, 96, 156, 96 + fd * 58, 176, 96, 200, '#e63946');
  tri(c, 96, 176, 96 + fd * 58, 176, 96, 200, '#f4f1de');
  disc(c, 96, 146, 7, '#ffd166');
  // Lighthouse — SIZE: its lamp doubles in B.
  quad(c, 492, 330, 506, 196, 534, 196, 548, 330, '#f4f1de');
  quad(c, 498, 272, 542, 272, 548, 330, 492, 330, '#e63946');
  quad(c, 503, 228, 537, 228, 540, 254, 500, 254, '#e63946');
  rect(c, 496, 186, 48, 12, '#263238');
  disc(c, 520, 162, b ? 25 : 12, '#ffe66d');
  ring(c, 520, 162, b ? 38 : 20, 'rgba(255,230,109,.45)', 6);
  tri(c, 496, 148, 544, 148, 520, 118, '#263238');
  rect(c, 512, 292, 16, 30, '#263238');
  // COLOR — the big sail is cream in A, red in B.
  stroke(c, 250, 196, 250, 330, '#5d3a1e', 6);
  tri(c, 256, 204, 256, 318, 322, 318, b ? '#e63946' : '#f7ead1');
  tri(c, 244, 220, 244, 318, 196, 318, b ? '#c1272d' : '#e8dcc0');
  quad(c, 180, 330, 336, 330, 310, 362, 206, 362, '#8a4b2a');
  rect(c, 180, 326, 156, 10, '#5d3a1e');
  for (const x of [232, 262, 292]) disc(c, x, 346, 8, '#ffd166');
  // NUMBER — the small boat's hull reads 07 in A, 09 in B.
  quad(c, 316, 348, 452, 348, 424, 386, 344, 386, '#1d7874');
  rect(c, 316, 342, 136, 10, '#14524f');
  label(c, b ? '09' : '07', 384, 366, 30, '#ffffff');
  stroke(c, 384, 342, 384, 296, '#5d3a1e', 5);
  tri(c, 384, 296, 424, 310, 384, 324, '#ffd166');
  pile(c, 350, 340, '#b8c4cc', 4, 8);
  // Dock planks.
  rect(c, 0, 402, 600, 98, '#8a5a2b');
  for (let i = 0; i < 7; i++) stroke(c, 0, 416 + i * 14, 600, 416 + i * 14, 'rgba(0,0,0,.25)');
  for (let i = 0; i < 9; i++) rect(c, 30 + i * 68, 402, 12, 98, 'rgba(0,0,0,.14)');
  rect(c, 0, 402, 600, 10, '#a06a35');
  crate(c, 36, 420, 54, 48); crate(c, 52, 384, 44, 38);
  // Drying net.
  for (let i = 0; i < 5; i++) stroke(c, 120 + i * 16, 414, 132 + i * 16, 466, 'rgba(38,50,56,.6)');
  for (let i = 0; i < 4; i++) stroke(c, 118, 424 + i * 12, 196, 424 + i * 12, 'rgba(38,50,56,.6)');
  // MOVED — the coiled rope shifts right in B.
  const rx = b ? 416 : 368;
  ring(c, rx, 436, 26, '#c9a86a', 10); ring(c, rx, 436, 15, '#a98a52', 8);
  ring(c, rx, 436, 6, '#c9a86a', 6);
  stroke(c, rx + 24, 448, rx + 52, 462, '#c9a86a', 7);
  // Barrels — ADDED: a third barrel stands between them in B.
  const barrel = (x, y) => {
    rect(c, x - 20, y - 26, 40, 54, '#b5533c');
    rect(c, x - 20, y - 14, 40, 7, '#263238');
    rect(c, x - 20, y + 12, 40, 7, '#263238');
    disc(c, x, y - 26, 20, '#d97b5a'); ring(c, x, y - 26, 20, '#7a2e1d', 4);
  };
  barrel(452, 440); barrel(548, 444);
  if (b) barrel(500, 424);
  // Fisher with a rod, bottom centre.
  person(c, 262, 446, '#ffd166', '#8d5524');
  stroke(c, 286, 414, 338, 366, '#5d3a1e', 4);
  stroke(c, 338, 366, 338, 398, 'rgba(255,255,255,.8)', 2);
  disc(c, 338, 402, 4, '#e63946');
}

export const PAINTERS = [warung, pasar, harbour];
