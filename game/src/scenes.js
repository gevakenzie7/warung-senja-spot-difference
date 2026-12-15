// Procedural canvas scenes. Each scene is drawn from the same code for
// both panels; variant B (1) applies exactly the 7 mutations listed in
// data.js, variant A (0) is the untouched twin. Nothing is loaded.
function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function C(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ring(c, x, y, r, col, w) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
function tri(c, x1, y1, x2, y2, x3, y3, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function quad(c, x1, y1, x2, y2, x3, y3, x4, y4, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.lineTo(x3, y3); c.lineTo(x4, y4); c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, col, w) {
  c.strokeStyle = col; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function txt(c, s, x, y, size, col, align) {
  c.fillStyle = col; c.font = 'bold ' + size + 'px system-ui, sans-serif';
  c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function sky(c, top, mid, bot) {
  const g = c.createLinearGradient(0, 0, 0, 500);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, 600, 500);
}
function pile(c, x, y, col, n, r) {
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 4), k = i % 4;
    C(c, x + (k - 1.5) * r * 1.7 + (row % 2) * r * 0.8, y - row * r * 1.4, r, col);
    C(c, x + (k - 1.5) * r * 1.7 - r * 0.3, y - row * r * 1.4 - r * 0.3, r * 0.32, 'rgba(255,255,255,.45)');
  }
}
function basket(c, x, y, w, col) {
  tri(c, x - w / 2, y, x + w / 2, y, x + w / 2 - 8, y + 30, col);
  tri(c, x - w / 2, y, x - w / 2 + 8, y + 30, x + w / 2 - 8, y + 30, col);
  R(c, x - w / 2 - 3, y - 6, w + 6, 9, '#7a4a21');
  line(c, x - w / 4, y + 2, x - w / 4 + 4, y + 28, 'rgba(0,0,0,.25)', 3);
  line(c, x + w / 4, y + 2, x + w / 4 - 4, y + 28, 'rgba(0,0,0,.25)', 3);
}
function glass(c, x, y) {
  R(c, x - 13, y - 24, 26, 34, 'rgba(190,230,255,.85)');
  R(c, x - 13, y - 12, 26, 22, '#5b3413');
  R(c, x - 13, y - 27, 26, 5, '#e8f6ff');
  line(c, x + 4, y - 24, x + 12, y - 42, '#ff8fa3', 5);
}
function person(c, x, y, shirt, skin) {
  C(c, x, y - 52, 13, skin);
  R(c, x - 14, y - 40, 28, 44, shirt);
  R(c, x - 14, y + 4, 11, 34, '#33415c'); R(c, x + 3, y + 4, 11, 34, '#33415c');
  line(c, x - 14, y - 32, x - 26, y - 6, shirt, 9);
  line(c, x + 14, y - 32, x + 26, y - 10, shirt, 9);
}

// ---------------------------------------------------------------- scene 1
function warung(c, b) {
  sky(c, '#2b2350', '#8a3b5e', '#e8833a');
  const stars = [[40, 40], [110, 26], [180, 58], [250, 30], [330, 48], [410, 28], [470, 60], [70, 92], [440, 96]];
  for (const [x, y] of stars) C(c, x, y, 2.4, '#ffe9b0');
  // SIZE: moon grows in B
  C(c, 532, 66, b ? 31 : 18, '#ffe9a8'); C(c, 524, 58, b ? 7 : 4, '#e8cf8a'); C(c, 542, 76, b ? 5 : 3, '#e8cf8a');
  ring(c, 532, 66, b ? 40 : 26, 'rgba(255,233,168,.35)', 5);
  // distant rooftops + neighbour house
  R(c, 0, 168, 120, 90, '#3a2b52'); tri(c, -6, 170, 60, 128, 126, 170, '#241a3d');
  R(c, 478, 150, 122, 110, '#43305c'); tri(c, 470, 152, 539, 108, 608, 152, '#2a1e42');
  R(c, 500, 182, 26, 30, '#ffd166'); R(c, 548, 182, 26, 30, '#ffd166');
  line(c, 513, 182, 513, 212, '#8a5a2b', 3); line(c, 561, 182, 561, 212, '#8a5a2b', 3);
  // laundry line, top left
  line(c, 8, 108, 190, 96, '#1d1633', 3);
  R(c, 30, 104, 34, 42, '#e4572e'); R(c, 74, 102, 30, 36, '#f2c14e');
  R(c, 114, 100, 34, 44, '#2a9d8f'); R(c, 156, 98, 28, 34, '#f4f1de');
  // main stall: roof, posts, back wall
  R(c, 150, 196, 300, 150, '#6b4226');
  for (let i = 0; i < 6; i++) line(c, 150, 220 + i * 24, 450, 220 + i * 24, 'rgba(0,0,0,.18)', 3);
  tri(c, 128, 198, 300, 118, 472, 198, '#93392c');
  tri(c, 128, 198, 300, 118, 472, 198, 'rgba(255,255,255,.06)');
  for (let i = 0; i < 7; i++) line(c, 160 + i * 46, 190, 300, 122, 'rgba(0,0,0,.22)', 4);
  R(c, 158, 196, 12, 190, '#4a2c17'); R(c, 430, 196, 12, 190, '#4a2c17');
  // sign board
  R(c, 196, 132, 208, 40, '#f4e3c1'); R(c, 196, 132, 208, 6, '#c1272d');
  txt(c, 'WARUNG SENJA', 300, 154, 27, '#7a1f1f');
  // DIRECTION: hanging arrow flips in B (centre 330,128 -> put below sign)
  line(c, 330, 172, 330, 186, '#2b2b2b', 3);
  const dir = b ? -1 : 1;
  R(c, 330 - 34, 186, 68, 20, '#ffd166');
  tri(c, 330 + dir * 34, 182, 330 + dir * 56, 196, 330 + dir * 34, 210, '#ffd166');
  txt(c, 'KOPI', 330 - dir * 8, 197, 14, '#5b3413');
  // string lights
  for (let i = 0; i <= 10; i++) {
    const x = 150 + i * 30, y = 214 + Math.sin(i / 10 * Math.PI) * 16;
    if (i < 10) line(c, x, y, x + 30, 214 + Math.sin((i + 1) / 10 * Math.PI) * 16, '#241a3d', 2);
    C(c, x, y + 7, 6, i % 2 ? '#ffd166' : '#ff8fa3');
    C(c, x, y + 7, 11, 'rgba(255,209,102,.22)');
  }
  // hanging lamps
  for (const x of [210, 300, 390]) {
    line(c, x, 232, x, 252, '#241a3d', 3);
    tri(c, x - 18, 268, x + 18, 268, x, 248, '#2a9d8f');
    C(c, x, 274, 8, '#ffe9a8'); C(c, x, 274, 17, 'rgba(255,233,168,.28)');
  }
  // menu board (NUMBER: coffee price 5 -> 8)
  R(c, 104, 198, 92, 104, '#263238'); R(c, 104, 198, 92, 104, 'rgba(255,255,255,.05)');
  ring(c, 150, 250, 1, '#263238', 1);
  txt(c, 'MENU', 150, 216, 17, '#ffd166');
  txt(c, 'KOPI  ' + (b ? '8' : '5'), 150, 242, 19, '#ffffff');
  txt(c, 'TEH   4', 150, 266, 16, '#cfd8dc');
  txt(c, 'MIE   9', 150, 288, 16, '#cfd8dc');
  // glass display case with fried snacks
  R(c, 214, 282, 150, 66, 'rgba(190,230,255,.35)');
  R(c, 214, 282, 150, 8, '#8a5a2b'); R(c, 214, 340, 150, 8, '#8a5a2b');
  pile(c, 248, 332, '#e8a33d', 8, 10); pile(c, 300, 332, '#c96f2e', 8, 10); pile(c, 342, 332, '#f2c14e', 6, 9);
  line(c, 228, 348, 258, 290, 'rgba(255,255,255,.5)', 6);
  // kettle + jars on the counter
  R(c, 140, 348, 320, 16, '#8a5a2b'); R(c, 150, 364, 300, 66, '#5d3a1e');
  for (let i = 0; i < 5; i++) line(c, 180 + i * 60, 364, 180 + i * 60, 430, 'rgba(0,0,0,.25)', 4);
  C(c, 404, 326, 20, '#b8c4cc'); tri(c, 420, 318, 442, 306, 424, 332, '#8fa3ad');
  ring(c, 404, 310, 12, '#5d6d75', 5);
  for (const [x, col] of [[384, '#e4572e'], [424, '#2a9d8f']]) { R(c, x, 330, 18, 20, col); R(c, x, 326, 18, 6, '#f4e3c1'); }
  // ground + road
  R(c, 0, 430, 600, 70, '#3d3157'); R(c, 0, 430, 600, 8, '#57467a');
  for (let i = 0; i < 6; i++) R(c, 20 + i * 100, 464, 46, 7, '#ffd166');
  // table with glasses (ADDED: extra glass in B at 196,408)
  R(c, 142, 416, 112, 10, '#8a5a2b'); R(c, 152, 426, 10, 34, '#5d3a1e'); R(c, 234, 426, 10, 34, '#5d3a1e');
  glass(c, 166, 410); glass(c, 230, 410);
  if (b) glass(c, 196, 408);
  R(c, 268, 428, 34, 8, '#c1272d'); R(c, 274, 436, 8, 26, '#7a1f1f'); R(c, 288, 436, 8, 26, '#7a1f1f');
  // motorbike (COLOR: red -> bright teal)
  const bike = b ? '#12c2b8' : '#c1272d';
  C(c, 52, 452, 24, '#1d1d24'); C(c, 52, 452, 11, '#9aa7b1');
  C(c, 142, 452, 24, '#1d1d24'); C(c, 142, 452, 11, '#9aa7b1');
  tri(c, 52, 452, 92, 408, 142, 452, bike);
  R(c, 66, 402, 62, 16, bike); R(c, 70, 392, 46, 12, '#263238');
  line(c, 128, 404, 146, 378, '#263238', 7); C(c, 150, 376, 8, '#ffd166');
  R(c, 84, 420, 34, 20, 'rgba(0,0,0,.25)');
  // bench + cat (MISSING: cat gone in B)
  R(c, 392, 424, 124, 12, '#8a5a2b'); R(c, 402, 436, 10, 30, '#5d3a1e'); R(c, 496, 436, 10, 30, '#5d3a1e');
  R(c, 392, 398, 124, 9, '#a06a35');
  if (!b) {
    C(c, 452, 404, 24, '#f2a541'); C(c, 452, 372, 17, '#f2a541');
    tri(c, 440, 362, 444, 344, 452, 360, '#f2a541'); tri(c, 452, 360, 462, 344, 466, 362, '#f2a541');
    C(c, 446, 372, 3, '#263238'); C(c, 459, 372, 3, '#263238');
    line(c, 474, 414, 498, 396, '#f2a541', 9);
    line(c, 438, 396, 466, 396, '#c96f2e', 5); line(c, 436, 410, 468, 410, '#c96f2e', 5);
  }
  // MOVED: potted plant shifts right in B (centre 528,300)
  const px = b ? 548 : 508;
  tri(c, px - 20, 318, px + 20, 318, px + 13, 352, '#b5533c');
  tri(c, px - 20, 318, px - 13, 352, px + 13, 352, '#b5533c');
  for (const [dx, dy] of [[-18, -34], [0, -48], [18, -34], [-8, -26], [10, -28]]) {
    line(c, px, 320, px + dx, 320 + dy, '#2e7d4f', 6); C(c, px + dx, 320 + dy, 11, '#3fae6a');
  }
  C(c, px, 272, 7, '#ff8fa3');
  // crates + sack, right foreground
  R(c, 536, 402, 52, 44, '#a06a35'); line(c, 536, 402, 588, 446, '#7a4a21', 5); line(c, 588, 402, 536, 446, '#7a4a21', 5);
  C(c, 330, 452, 20, '#c9a86a'); R(c, 316, 428, 28, 12, '#a98a52');
}

// ---------------------------------------------------------------- scene 2
function pasar(c, b) {
  sky(c, '#bfe6f5', '#eaf6e9', '#f7e3b0');
  // SIZE: sun grows in B
  C(c, 82, 72, b ? 36 : 20, '#ffd93b'); ring(c, 82, 72, b ? 48 : 30, 'rgba(255,217,59,.4)', 6);
  for (const [x, y, w] of [[210, 52, 90], [430, 40, 110], [520, 92, 70]]) {
    C(c, x, y, 20, '#ffffff'); C(c, x + w / 3, y - 8, 24, '#ffffff'); C(c, x + w / 1.6, y, 18, '#ffffff');
  }
  // rooftops behind
  R(c, 0, 150, 150, 90, '#e8b48a'); tri(c, -8, 152, 75, 104, 158, 152, '#b5533c');
  R(c, 452, 142, 148, 98, '#d9c7a7'); tri(c, 444, 144, 526, 98, 608, 144, '#93392c');
  R(c, 36, 182, 30, 36, '#7a4a21'); R(c, 496, 176, 30, 36, '#7a4a21');
  // banner
  line(c, 120, 92, 480, 92, '#7a4a21', 4);
  R(c, 190, 96, 220, 40, '#c1272d');
  txt(c, 'PASAR PAGI', 300, 117, 28, '#ffffff');
  for (let i = 0; i < 9; i++) tri(c, 128 + i * 42, 92, 150 + i * 42, 92, 139 + i * 42, 116, ['#e4572e', '#f2c14e', '#2a9d8f'][i % 3]);
  // left stall with striped awning
  for (let i = 0; i < 6; i++) R(c, 24 + i * 28, 196, 28, 34, i % 2 ? '#f4f1de' : '#2a9d8f');
  R(c, 24, 230, 168, 10, '#7a4a21'); R(c, 34, 240, 10, 120, '#7a4a21'); R(c, 172, 240, 10, 120, '#7a4a21');
  R(c, 24, 330, 168, 16, '#8a5a2b');
  pile(c, 66, 322, '#f28c28', 10, 11); pile(c, 124, 322, '#e63946', 10, 10); pile(c, 168, 322, '#8ac926', 8, 10);
  // centre umbrella (COLOR: orange -> violet, brighter)
  line(c, 300, 150, 300, 356, '#5d3a1e', 7);
  const umb = b ? '#7b2ff7' : '#f28c28';
  c.fillStyle = umb; c.beginPath(); c.arc(300, 168, 104, Math.PI, 0); c.closePath(); c.fill();
  for (let i = 0; i < 5; i++) tri(c, 300, 66, 214 + i * 43, 168, 236 + i * 43, 168, 'rgba(255,255,255,.28)');
  for (let i = 0; i < 6; i++) C(c, 206 + i * 38, 170, 9, umb);
  C(c, 300, 60, 8, '#c1272d');
  R(c, 222, 330, 156, 16, '#8a5a2b');
  pile(c, 258, 322, '#ffd93b', 10, 11); pile(c, 316, 322, '#ff8fa3', 8, 10); pile(c, 356, 322, '#6a994e', 8, 10);
  // right stall + price board (NUMBER: 15 -> 18)
  for (let i = 0; i < 6; i++) R(c, 412 + i * 28, 196, 28, 34, i % 2 ? '#f4f1de' : '#e4572e');
  R(c, 412, 330, 168, 16, '#8a5a2b'); R(c, 422, 240, 10, 120, '#7a4a21'); R(c, 560, 240, 10, 120, '#7a4a21');
  pile(c, 452, 322, '#ffb703', 10, 11); pile(c, 512, 322, '#9b5de5', 8, 10); pile(c, 552, 322, '#ef476f', 8, 10);
  R(c, 404, 160, 96, 66, '#263238');
  txt(c, 'MANGGA', 452, 180, 16, '#ffd166');
  txt(c, (b ? '18' : '15') + ' rb', 452, 206, 26, '#ffffff');
  // weighing scale (DIRECTION: needle swings the other way)
  R(c, 176, 316, 42, 12, '#5d6d75'); R(c, 192, 282, 10, 36, '#5d6d75');
  C(c, 196, 262, 30, '#f4f1de'); ring(c, 196, 262, 30, '#263238', 5);
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (0.85 + i * 0.22);
    line(c, 196 + Math.cos(a) * 22, 262 + Math.sin(a) * 22, 196 + Math.cos(a) * 27, 262 + Math.sin(a) * 27, '#263238', 3);
  }
  const na = b ? -0.5 : Math.PI + 0.5;
  line(c, 196, 262, 196 + Math.cos(na) * 24, 262 + Math.sin(na) * 24, '#c1272d', 5);
  C(c, 196, 262, 5, '#263238');
  line(c, 150, 244, 242, 244, '#5d6d75', 5);
  tri(c, 128, 244, 172, 244, 150, 262, '#b8c4cc'); pile(c, 150, 240, '#f28c28', 4, 8);
  // MOVED: crate shifts right in B (centre 420,330 -> foreground)
  const cx = b ? 448 : 392;
  R(c, cx - 30, 384, 60, 52, '#a06a35');
  line(c, cx - 30, 384, cx + 30, 436, '#7a4a21', 6); line(c, cx + 30, 384, cx - 30, 436, '#7a4a21', 6);
  pile(c, cx, 382, '#8ac926', 6, 10);
  // people
  person(c, 96, 392, '#2a9d8f', '#c68642');
  person(c, 330, 396, '#e4572e', '#8d5524');
  person(c, 548, 392, '#4361ee', '#e0ac69');
  // ground
  R(c, 0, 440, 600, 60, '#d9b380'); R(c, 0, 440, 600, 8, '#b98d57');
  for (let i = 0; i < 8; i++) C(c, 40 + i * 74, 470 + (i % 3) * 8, 7, 'rgba(122,74,33,.35)');
  // baskets row (ADDED: chilli basket in B at 120,436)
  basket(c, 238, 428, 64, '#b98d57'); pile(c, 238, 424, '#ffd93b', 6, 9);
  basket(c, 312, 428, 64, '#a97c50'); pile(c, 312, 424, '#6a994e', 6, 9);
  if (b) { basket(c, 120, 428, 64, '#b98d57'); pile(c, 120, 424, '#e63946', 8, 8); }
  else { R(c, 88, 452, 64, 8, '#c9a86a'); }
  // sacks + chicken (MISSING: chicken gone in B)
  C(c, 528, 448, 26, '#c9a86a'); R(c, 514, 418, 28, 14, '#a98a52');
  C(c, 566, 456, 20, '#bfa06a');
  if (!b) {
    C(c, 486, 424, 20, '#ffffff'); C(c, 504, 404, 12, '#ffffff');
    tri(c, 514, 400, 530, 406, 514, 412, '#f28c28');
    C(c, 500, 390, 7, '#e63946'); C(c, 506, 402, 3, '#263238');
    tri(c, 468, 414, 448, 392, 474, 430, '#e8e3d5');
    line(c, 480, 442, 480, 458, '#f28c28', 4); line(c, 494, 442, 494, 458, '#f28c28', 4);
  }
}

// ---------------------------------------------------------------- scene 3
function harbour(c, b) {
  sky(c, '#35507a', '#e88ca0', '#ffd9a0');
  C(c, 300, 252, 34, '#fff3b0'); ring(c, 300, 252, 48, 'rgba(255,243,176,.4)', 7);
  // mountains
  tri(c, -20, 262, 120, 150, 260, 262, '#4a5d8a');
  tri(c, 340, 262, 470, 168, 620, 262, '#3d4f78');
  tri(c, 96, 178, 120, 150, 146, 178, '#eaf6ff');
  // sea
  R(c, 0, 262, 600, 140, '#1d6f8e');
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 580 + 8, y = 282 + (i * 29) % 104;
    line(c, x, y, x + 26, y, 'rgba(255,255,255,.4)', 3);
  }
  R(c, 282, 266, 36, 130, 'rgba(255,217,160,.35)');
  // seagulls (MISSING: the one at 150,96 is gone in B)
  const gull = (x, y, s) => {
    c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.beginPath();
    c.arc(x - 14 * s, y, 14 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
    c.beginPath(); c.arc(x + 14 * s, y, 14 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
    C(c, x, y + 2, 5 * s, '#ffffff');
  };
  if (!b) gull(150, 96, 1.25);
  gull(250, 66, 0.9); gull(360, 110, 1); gull(70, 150, 0.8);
  // flag pole (DIRECTION: flag flies the other way)
  line(c, 96, 150, 96, 330, '#5d3a1e', 7);
  const fd = b ? -1 : 1;
  tri(c, 96, 156, 96 + fd * 58, 176, 96, 200, '#e63946');
  tri(c, 96, 176, 96 + fd * 58, 176, 96, 200, '#f4f1de');
  C(c, 96, 146, 7, '#ffd166');
  // lighthouse (SIZE: lamp grows in B)
  quad(c, 492, 330, 506, 196, 534, 196, 548, 330, '#f4f1de');
  quad(c, 498, 272, 542, 272, 548, 330, 492, 330, '#e63946');
  quad(c, 503, 228, 537, 228, 540, 254, 500, 254, '#e63946');
  R(c, 496, 186, 48, 12, '#263238');
  C(c, 520, 162, b ? 25 : 12, '#ffe66d');
  ring(c, 520, 162, b ? 38 : 20, 'rgba(255,230,109,.45)', 6);
  tri(c, 496, 148, 544, 148, 520, 118, '#263238');
  R(c, 512, 292, 16, 30, '#263238');
  // sail boat (COLOR: cream sail -> red)
  line(c, 250, 196, 250, 330, '#5d3a1e', 6);
  tri(c, 256, 204, 256, 318, 322, 318, b ? '#e63946' : '#f7ead1');
  tri(c, 244, 220, 244, 318, 196, 318, b ? '#c1272d' : '#e8dcc0');
  quad(c, 180, 330, 336, 330, 310, 362, 206, 362, '#8a4b2a');
  R(c, 180, 326, 156, 10, '#5d3a1e');
  C(c, 232, 346, 8, '#ffd166'); C(c, 262, 346, 8, '#ffd166'); C(c, 292, 346, 8, '#ffd166');
  // small boat with hull number (NUMBER: 07 -> 09)
  quad(c, 316, 348, 452, 348, 424, 386, 344, 386, '#1d7874');
  R(c, 316, 342, 136, 10, '#14524f');
  txt(c, b ? '09' : '07', 330 + 54, 366, 30, '#ffffff');
  line(c, 384, 342, 384, 296, '#5d3a1e', 5);
  tri(c, 384, 296, 424, 310, 384, 324, '#ffd166');
  pile(c, 350, 340, '#b8c4cc', 4, 8);
  // dock
  R(c, 0, 402, 600, 98, '#8a5a2b');
  for (let i = 0; i < 7; i++) line(c, 0, 416 + i * 14, 600, 416 + i * 14, 'rgba(0,0,0,.25)', 3);
  for (let i = 0; i < 9; i++) R(c, 30 + i * 68, 402, 12, 98, 'rgba(0,0,0,.14)');
  R(c, 0, 402, 600, 10, '#a06a35');
  // crates + net + posts
  R(c, 36, 420, 54, 48, '#a06a35'); line(c, 36, 420, 90, 468, '#7a4a21', 5); line(c, 90, 420, 36, 468, '#7a4a21', 5);
  R(c, 52, 384, 44, 38, '#b98d57'); line(c, 52, 384, 96, 422, '#7a4a21', 4);
  for (let i = 0; i < 5; i++) line(c, 120 + i * 16, 414, 132 + i * 16, 466, 'rgba(38,50,56,.6)', 3);
  for (let i = 0; i < 4; i++) line(c, 118, 424 + i * 12, 196, 424 + i * 12, 'rgba(38,50,56,.6)', 3);
  // MOVED: coiled rope shifts right in B (centre 392,428)
  const rx = b ? 416 : 368;
  ring(c, rx, 436, 26, '#c9a86a', 10); ring(c, rx, 436, 15, '#a98a52', 8); ring(c, rx, 436, 6, '#c9a86a', 6);
  line(c, rx + 24, 448, rx + 52, 462, '#c9a86a', 7);
  // barrels (ADDED: extra barrel in B at 500,424)
  const barrel = (x, y) => {
    R(c, x - 20, y - 26, 40, 54, '#b5533c');
    R(c, x - 20, y - 14, 40, 7, '#263238'); R(c, x - 20, y + 12, 40, 7, '#263238');
    C(c, x, y - 26, 20, '#d97b5a');
    ring(c, x, y - 26, 20, '#7a2e1d', 4);
  };
  barrel(452, 440); barrel(548, 444);
  if (b) barrel(500, 424);
  // fisher silhouette on the dock
  person(c, 262, 446, '#ffd166', '#8d5524');
  line(c, 286, 414, 338, 366, '#5d3a1e', 4);
  line(c, 338, 366, 338, 398, 'rgba(255,255,255,.8)', 2);
  C(c, 338, 402, 4, '#e63946');
}

export const PAINTERS = [warung, pasar, harbour];
export const PANEL_W = 600;
export const PANEL_H = 500;
