// WARUNG SENJA: Tap Either Twin — Every Find Rings Both Pictures.
// 3 scenes, 21 differences, 7 change types in every scene, 3 hints,
// 3 stars, +5s misses. Tap a difference in EITHER picture: a gold ring
// lands on both twins at the same spot, so you never squint back and
// forth to check which side you actually found it on.
import { SCENES, HINTS_PER_SCENE, MISS_SECONDS, PANEL, starsFor, scoreFor } from './data.js';
import { PAINTERS } from './scenes.js';

const W = 1280, H = 720;
const HUD_H = 104, FOOT_H = 56;
const PANEL_Y = HUD_H + 14;
const PANEL_X = [24, 656]; // two 600x500 pictures, 32px gutter
const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);

const state = {
  scene: 0, found: new Set(), hintsLeft: HINTS_PER_SCENE, hintsUsed: 0,
  misses: 0, seconds: 0, penalty: 0, startedAt: performance.now(),
  frozen: false, won: false, hintIndex: -1, hintUntil: 0,
  missMarks: [], shakeUntil: 0, lastFindAt: 0, message: '',
};

function reset(sceneIndex) {
  Object.assign(state, {
    scene: sceneIndex, found: new Set(),
    hintsLeft: HINTS_PER_SCENE, hintsUsed: 0,
    misses: 0, seconds: 0, penalty: 0, startedAt: performance.now(),
    frozen: false, won: false, hintIndex: -1, missMarks: [],
    message: 'Tap a difference in either picture — both twins ring!',
  });
}
const scene = () => SCENES[state.scene];
const left = () => scene().diffs.length - state.found.size;
function clock() {
  const live = state.frozen ? state.seconds
    : Math.floor((performance.now() - state.startedAt) / 1000);
  return live + state.penalty;
}
const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

// --- WebAudio blips; no audio files, and sound can never break play ---
// The context is only created after a real tap/keypress, so headless
// runs and screenshot staging stay completely silent and error-free.
let audio = null, gestured = false;
function beep(freq, dur, type = 'sine', gain = 0.12, delay = 0) {
  if (!gestured) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + delay;
    const osc = audio.createOscillator(), g = audio.createGain();
    osc.type = type; osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(audio.destination);
    osc.start(t); osc.stop(t + dur);
  } catch { /* decoration only */ }
}
const sndFind = () => { beep(880, 0.14, 'sine', 0.14); beep(1318, 0.2, 'sine', 0.12, 0.09); };
const sndMiss = () => beep(160, 0.22, 'sawtooth', 0.08);
const sndHint = () => beep(1174, 0.16, 'triangle', 0.1);
const sndWin = () => [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.28, 'triangle', 0.13, i * 0.13));

// --- gameplay ----------------------------------------------------------
// One tap handler for both panels: coordinates are panel-local, so a
// tap in A and the mirror tap in B are literally the same call.
function tapPanel(x, y) {
  if (state.won) return 'won';
  const diffs = scene().diffs;
  for (let i = 0; i < diffs.length; i++) {
    const d = diffs[i];
    if (Math.hypot(x - d.x, y - d.y) > Math.max(d.r, 38)) continue;
    if (state.found.has(i)) return 'already';
    state.found.add(i);
    state.lastFindAt = performance.now();
    if (state.hintIndex === i) state.hintIndex = -1;
    sndFind();
    if (left() === 0) {
      state.won = true; state.frozen = true;
      state.seconds = Math.floor((performance.now() - state.startedAt) / 1000);
      state.message = 'Scene complete!';
      sndWin();
      return 'win';
    }
    state.message = `Found: ${d.label} (${d.type}) — ${left()} left`;
    return 'found';
  }
  state.misses += 1;
  state.penalty += MISS_SECONDS;
  state.missMarks.push({ x, y, until: performance.now() + 900 });
  state.shakeUntil = performance.now() + 320;
  state.message = `Miss! +${MISS_SECONDS}s on the clock`;
  sndMiss();
  return 'miss';
}

function useHint() {
  if (state.won || state.hintsLeft <= 0) return -1;
  const open = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return -1;
  state.hintIndex = open[0];
  state.hintsLeft -= 1; state.hintsUsed += 1;
  state.hintUntil = performance.now() + 2600;
  state.message = `Hint: look inside the cyan rings (${state.hintsLeft} hints left)`;
  sndHint();
  return state.hintIndex;
}

canvas.addEventListener('pointerdown', (ev) => {
  gestured = true;
  const box = canvas.getBoundingClientRect();
  const x = (ev.clientX - box.left) * (W / box.width);
  const y = (ev.clientY - box.top) * (H / box.height);
  // Win-card button first, then the two pictures, then the HINT chip.
  if (state.won && x > 520 && x < 760 && y > PANEL_Y + 300 && y < PANEL_Y + 360) {
    reset((state.scene + 1) % SCENES.length); return;
  }
  for (let p = 0; p < 2; p++) {
    if (x >= PANEL_X[p] && x < PANEL_X[p] + PANEL.w &&
        y >= PANEL_Y && y < PANEL_Y + PANEL.h) {
      tapPanel(x - PANEL_X[p], y - PANEL_Y);
      return;
    }
  }
  if (x > 1108 && x < 1256 && y > 18 && y < 86) useHint();
});

window.addEventListener('keydown', (ev) => {
  gestured = true;
  const k = ev.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r') reset(state.scene);
  else if (k === 'n' && state.won) reset((state.scene + 1) % SCENES.length);
  else if (k >= '1' && k <= '3') reset(Number(k) - 1);
});

// --- drawing -----------------------------------------------------------
function box(x, y, w, h, r, col) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
function text(s, x, y, size, col, align = 'center') {
  ctx.fillStyle = col; ctx.font = `bold ${size}px system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}
function goldRing(x, y, r, fresh) {
  ctx.strokeStyle = 'rgba(30,20,0,.85)'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#ffc61a'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  if (fresh) {
    ctx.strokeStyle = 'rgba(255,198,26,.45)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, r + 9, 0, 7); ctx.stroke();
  }
}

function drawPanel(p, now) {
  const x0 = PANEL_X[p];
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x0, PANEL_Y, PANEL.w, PANEL.h, 16); ctx.clip();
  ctx.translate(x0, PANEL_Y);
  PAINTERS[state.scene](ctx, p);
  ctx.restore();
  ctx.strokeStyle = '#0e1420'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(x0, PANEL_Y, PANEL.w, PANEL.h, 16); ctx.stroke();
  // Picture tag with a dark backing so it reads on any sky.
  box(x0 + 14, PANEL_Y + 12, 118, 34, 9, 'rgba(10,16,30,.72)');
  text(p === 0 ? 'PICTURE A' : 'PICTURE B', x0 + 73, PANEL_Y + 30, 19, '#ffffff');
  // Every find rings BOTH panels at identical coordinates.
  for (const i of state.found) {
    const d = scene().diffs[i];
    goldRing(x0 + d.x, PANEL_Y + d.y, Math.max(34, d.r * 0.82),
             now - state.lastFindAt < 500);
  }
  // Hint: pulsing cyan rings, again on both twins.
  if (state.hintIndex >= 0 && now < state.hintUntil) {
    const d = scene().diffs[state.hintIndex];
    const r = 46 + Math.sin(now / 160) * 7;
    ctx.strokeStyle = 'rgba(0,40,50,.85)'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.arc(x0 + d.x, PANEL_Y + d.y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#19e3ff'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x0 + d.x, PANEL_Y + d.y, r, 0, 7); ctx.stroke();
  }
  // Miss stamps: red X plus the +5s it cost.
  for (const m of state.missMarks) {
    if (now > m.until) continue;
    const x = x0 + m.x, y = PANEL_Y + m.y;
    ctx.strokeStyle = '#ff3355'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 20, y - 20); ctx.lineTo(x + 20, y + 20);
    ctx.moveTo(x + 20, y - 20); ctx.lineTo(x - 20, y + 20);
    ctx.stroke();
    text(`+${MISS_SECONDS}s`, x, y - 42, 30, '#ff3355');
  }
}

function drawHud() {
  box(0, 0, W, HUD_H, 0, '#141c2e');
  // The remaining-count is the biggest thing after the pictures.
  text(`${left()} LEFT`, 138, 52, 62, '#ffc61a');
  text(`FOUND ${state.found.size}/7`, 348, 34, 32, '#ffffff');
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i < state.found.size ? '#ffc61a' : '#3a4763';
    ctx.beginPath(); ctx.arc(272 + i * 26, 74, 10, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0e1420'; ctx.lineWidth = 2; ctx.stroke();
  }
  text(scene().name, 648, 32, 26, '#ffffff');
  text('tap either twin — every find rings BOTH pictures', 648, 66, 18, '#9fb4d8');
  text(`TIME ${fmt(clock())}`, 972, 34, 34, '#ffffff');
  text(`MISS x${state.misses} (+${MISS_SECONDS}s)`, 972, 72, 20,
       state.misses ? '#ff8fa3' : '#9fb4d8');
  box(1108, 18, 148, 68, 14, state.hintsLeft ? '#0e5a6d' : '#2a3348');
  text(`HINT x${state.hintsLeft}`, 1182, 52, 32,
       state.hintsLeft ? '#19e3ff' : '#7787a5');
}

function drawFooter() {
  box(0, H - FOOT_H, W, FOOT_H, 0, '#141c2e');
  text(state.message, 28, H - 28, 22, '#e8eefc', 'left');
  text('H hint · R restart · 1-3 scene · 3 scenes · 21 differences · 7 change types each',
       W - 24, H - 28, 19, '#9fb4d8', 'right');
}

function drawWin() {
  const secs = clock();
  const stars = starsFor(state.misses, state.hintsUsed);
  box(470, PANEL_Y + 140, 340, 220, 22, 'rgba(16,24,42,.94)');
  ctx.strokeStyle = '#ffc61a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(470, PANEL_Y + 140, 340, 220, 22); ctx.stroke();
  text('SCENE COMPLETE!', 640, PANEL_Y + 176, 32, '#ffffff');
  text('★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars), 640, PANEL_Y + 220, 48, '#ffc61a');
  text(`time ${fmt(secs)} · misses ${state.misses} · hints ${state.hintsUsed}`,
       640, PANEL_Y + 258, 21, '#cfe0ff');
  text(`SCORE ${scoreFor(secs, state.misses, state.hintsUsed)}`, 640, PANEL_Y + 288, 28, '#ffffff');
  box(530, PANEL_Y + 306, 220, 44, 12, '#ffc61a');
  text(state.scene < 2 ? 'NEXT SCENE →' : 'PLAY AGAIN →', 640, PANEL_Y + 329, 23, '#241a00');
}

function frame(now) {
  ctx.fillStyle = '#0e1420'; ctx.fillRect(0, 0, W, H);
  ctx.save();
  if (now < state.shakeUntil) ctx.translate(Math.sin(now / 18) * 5, 0);
  drawPanel(0, now); drawPanel(1, now);
  ctx.restore();
  drawHud(); drawFooter();
  if (state.won) drawWin();
  requestAnimationFrame(frame);
}

// --- deterministic staging for screenshots + headless self-test --------
// ?scene=2&foundList=1,2,4,6&misses=1&missmark=1&time=63 renders that
// exact moment of the real game; ?test=1 clicks all 21 differences.
function stageFromUrl() {
  const s = Number(params.get('scene') || 1);
  reset(Math.min(2, Math.max(0, s - 1)));
  const list = (params.get('foundList') || '').split(',')
    .filter((v) => v !== '').map(Number);
  const foundCount = list.length || Number(params.get('found') || 0);
  if (list.length) for (const i of list) if (i >= 0 && i < 7) state.found.add(i);
  else for (let i = 0; i < Math.min(7, foundCount); i++) state.found.add(i);
  state.misses = Number(params.get('misses') || 0);
  state.penalty = state.misses * MISS_SECONDS;
  state.hintsUsed = Number(params.get('hintsUsed') || 0);
  state.hintsLeft = HINTS_PER_SCENE - state.hintsUsed;
  const t = Number(params.get('time') || 0);
  if (t) { state.seconds = t; state.frozen = true; }
  if (params.get('hint') === '1') {
    const open = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
    if (open.length) {
      state.hintIndex = open[0];
      state.hintUntil = performance.now() + 600000;
    }
  }
  if (params.get('win') === '1') {
    for (let i = 0; i < 7; i++) state.found.add(i);
    state.won = true; state.frozen = true;
    if (!t) state.seconds = 58;
    state.message = 'Scene complete!';
  } else if (foundCount) {
    state.message = `Found ${foundCount} of 7 — ${left()} differences still hiding`;
  }
  if (params.get('missmark') === '1')
    state.missMarks.push({ x: 520, y: 110, until: performance.now() + 600000 });
}

window.__game = { state, tapPanel, useHint, reset, SCENES, left, clock };

if (params.get('test') === '1') {
  const log = [];
  for (let s = 0; s < 3; s++) {
    reset(s);
    log.push(`scene${s + 1} diffs=${scene().diffs.length}` +
             ` types=${new Set(scene().diffs.map((d) => d.type)).size}`);
    log.push(`hint=${useHint()} hintsLeft=${state.hintsLeft}`);
    const before = clock();
    log.push(`miss=${tapPanel(300, 30)} penalty=${clock() - before}`);
    let clicks = '';
    for (const d of scene().diffs) clicks += tapPanel(d.x, d.y) + ',';
    log.push(`clicks=${clicks} left=${left()} won=${state.won}` +
             ` stars=${starsFor(state.misses, state.hintsUsed)}`);
  }
  const el = document.createElement('pre');
  el.id = 'test-result';
  el.textContent = 'TEST ' + log.join(' | ');
  document.body.appendChild(el);
} else {
  stageFromUrl();
}
requestAnimationFrame(frame);
