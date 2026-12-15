// WARUNG SENJA: Tap Either Twin — Every Find Rings Both Pictures.
// Click a difference in EITHER picture and a gold ring appears on BOTH.
// 3 scenes, 21 differences, 7 change types in every scene, 3 hints per
// scene, 3 stars for a clean sweep, +5s on the clock for every miss.
import { SCENES, HINTS_PER_SCENE, MISS_PENALTY_SECONDS, starsFor, scoreFor } from './data.js';
import { PAINTERS, PANEL_W, PANEL_H } from './scenes.js';

const W = 1280, H = 720;
const HUD_H = 104, FOOT_H = 56;
const PANEL_Y = HUD_H + 14;
const PANEL_X = [24, 656];
const SCALE = PANEL_W / 600; // panels are drawn 600x500, shown 600x500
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
  state.scene = sceneIndex;
  state.found = new Set();
  state.hintsLeft = HINTS_PER_SCENE; state.hintsUsed = 0;
  state.misses = 0; state.seconds = 0; state.penalty = 0;
  state.startedAt = performance.now(); state.frozen = false;
  state.won = false; state.hintIndex = -1; state.missMarks = [];
  state.message = 'Tap a difference in either picture — both twins ring!';
}
function scene() { return SCENES[state.scene]; }
function left() { return scene().diffs.length - state.found.size; }
function clock() {
  const live = state.frozen ? state.seconds
    : Math.floor((performance.now() - state.startedAt) / 1000);
  return live + state.penalty;
}
function fmt(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

// ------------------------------------------------------------ WebAudio
let audio = null;
function beep(freq, dur, type, gain, when) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + (when || 0);
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + dur);
  } catch (e) { /* sound is decoration; never break the game */ }
}
const sndFind = () => { beep(880, 0.14, 'sine', 0.14); beep(1318, 0.2, 'sine', 0.12, 0.09); };
const sndMiss = () => beep(160, 0.22, 'sawtooth', 0.08);
const sndHint = () => beep(1174, 0.16, 'triangle', 0.1);
const sndWin = () => [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.28, 'triangle', 0.13, i * 0.13));

// ------------------------------------------------------------ gameplay
function tapPanel(localX, localY) {
  if (state.won) return 'won';
  const diffs = scene().diffs;
  for (let i = 0; i < diffs.length; i++) {
    const d = diffs[i];
    const dist = Math.hypot(localX - d.x, localY - d.y);
    if (dist <= Math.max(d.r, 38)) {
      if (state.found.has(i)) return 'already';
      state.found.add(i);
      state.lastFindAt = performance.now();
      if (state.hintIndex === i) state.hintIndex = -1;
      sndFind();
      if (left() === 0) {
        state.won = true; state.frozen = true;
        state.seconds = Math.floor((performance.now() - state.startedAt) / 1000);
        sndWin();
        state.message = 'Scene complete!';
        return 'win';
      }
      state.message = 'Found: ' + d.label + ' (' + d.type + ') — ' + left() + ' left';
      return 'found';
    }
  }
  state.misses += 1;
  state.penalty += MISS_PENALTY_SECONDS;
  state.missMarks.push({ x: localX, y: localY, until: performance.now() + 900 });
  state.shakeUntil = performance.now() + 320;
  state.message = 'Miss! +' + MISS_PENALTY_SECONDS + 's on the clock';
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
  state.message = 'Hint: look inside the cyan rings (' + state.hintsLeft + ' hints left)';
  sndHint();
  return state.hintIndex;
}

canvas.addEventListener('pointerdown', (ev) => {
  const rect = canvas.getBoundingClientRect();
  const x = (ev.clientX - rect.left) * (W / rect.width);
  const y = (ev.clientY - rect.top) * (H / rect.height);
  if (state.won && y > PANEL_Y + 300 && y < PANEL_Y + 360 && x > 520 && x < 760) {
    reset((state.scene + 1) % SCENES.length); return;
  }
  for (let p = 0; p < 2; p++) {
    if (x >= PANEL_X[p] && x < PANEL_X[p] + PANEL_W && y >= PANEL_Y && y < PANEL_Y + PANEL_H) {
      tapPanel((x - PANEL_X[p]) / SCALE, (y - PANEL_Y) / SCALE);
      return;
    }
  }
  if (y > H - FOOT_H && x > W - 300) useHint();
});

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r') reset(state.scene);
  else if (k === 'n' && state.won) reset((state.scene + 1) % SCENES.length);
  else if (['1', '2', '3'].includes(k)) reset(Number(k) - 1);
});

// ------------------------------------------------------------ drawing
function rr(x, y, w, h, r, col) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
function text(s, x, y, size, col, align) {
  ctx.fillStyle = col; ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
  ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}
function goldRing(x, y, r, pulse) {
  ctx.strokeStyle = 'rgba(30,20,0,.85)'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#ffc61a'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  if (pulse) {
    ctx.strokeStyle = 'rgba(255,198,26,.45)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, r + 9, 0, 7); ctx.stroke();
  }
}

function drawPanel(p, now) {
  const x0 = PANEL_X[p];
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x0, PANEL_Y, PANEL_W, PANEL_H, 16); ctx.clip();
  ctx.translate(x0, PANEL_Y); ctx.scale(SCALE, SCALE);
  PAINTERS[state.scene](ctx, p);
  ctx.restore();
  ctx.strokeStyle = '#0e1420'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(x0, PANEL_Y, PANEL_W, PANEL_H, 16); ctx.stroke();
  text(p === 0 ? 'PICTURE A' : 'PICTURE B', x0 + 66, PANEL_Y + 24, 20, '#ffffff');
  // found rings on BOTH panels, at the same coordinates
  for (const i of state.found) {
    const d = scene().diffs[i];
    const fresh = now - state.lastFindAt < 500;
    goldRing(x0 + d.x * SCALE, PANEL_Y + d.y * SCALE, Math.max(34, d.r * 0.82), fresh);
  }
  // hint rings, cyan and pulsing, also on both panels
  if (state.hintIndex >= 0 && now < state.hintUntil + 60000) {
    const d = scene().diffs[state.hintIndex];
    const r = 46 + Math.sin(now / 160) * 7;
    ctx.strokeStyle = 'rgba(0,40,50,.85)'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.arc(x0 + d.x, PANEL_Y + d.y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#19e3ff'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x0 + d.x, PANEL_Y + d.y, r, 0, 7); ctx.stroke();
  }
  // miss X marks
  for (const m of state.missMarks) {
    if (now > m.until) continue;
    const x = x0 + m.x, y = PANEL_Y + m.y;
    ctx.strokeStyle = '#ff3355'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 20, y - 20); ctx.lineTo(x + 20, y + 20);
    ctx.moveTo(x + 20, y - 20); ctx.lineTo(x - 20, y + 20);
    ctx.stroke();
    text('+' + MISS_PENALTY_SECONDS + 's', x, y - 42, 30, '#ff3355');
  }
}

function drawHud(now) {
  rr(0, 0, W, HUD_H, 0, '#141c2e');
  // the counter is the largest thing on screen after the pictures
  text(left() + ' LEFT', 138, 52, 62, '#ffc61a');
  text('FOUND ' + state.found.size + '/7', 348, 34, 32, '#ffffff');
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i < state.found.size ? '#ffc61a' : '#3a4763';
    ctx.beginPath(); ctx.arc(272 + i * 26, 74, 10, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0e1420'; ctx.lineWidth = 2; ctx.stroke();
  }
  text(scene().name, 648, 32, 26, '#ffffff');
  text('tap either twin — every find rings BOTH pictures', 648, 66, 18, '#9fb4d8');
  text('TIME ' + fmt(clock()), 972, 34, 34, '#ffffff');
  text('MISS x' + state.misses + ' (+' + MISS_PENALTY_SECONDS + 's)', 972, 72, 20, state.misses ? '#ff8fa3' : '#9fb4d8');
  rr(1108, 18, 148, 68, 14, state.hintsLeft ? '#0e5a6d' : '#2a3348');
  text('HINT x' + state.hintsLeft, 1182, 52, 32, state.hintsLeft ? '#19e3ff' : '#7787a5');
}

function drawFooter() {
  rr(0, H - FOOT_H, W, FOOT_H, 0, '#141c2e');
  text(state.message, 28, H - 28, 22, '#e8eefc', 'left');
  text('H hint · R restart · 1-3 scene · 3 scenes · 21 differences · 7 change types each',
    W - 24, H - 28, 19, '#9fb4d8', 'right');
}

function drawWin() {
  const secs = clock();
  const stars = starsFor(state.misses, state.hintsUsed);
  const score = scoreFor(secs, state.misses, state.hintsUsed);
  rr(470, PANEL_Y + 140, 340, 220, 22, 'rgba(16,24,42,.94)');
  ctx.strokeStyle = '#ffc61a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(470, PANEL_Y + 140, 340, 220, 22); ctx.stroke();
  text('SCENE COMPLETE!', 640, PANEL_Y + 176, 32, '#ffffff');
  text('★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars), 640, PANEL_Y + 220, 48, '#ffc61a');
  text('time ' + fmt(secs) + ' · misses ' + state.misses + ' · hints ' + state.hintsUsed,
    640, PANEL_Y + 258, 21, '#cfe0ff');
  text('SCORE ' + score, 640, PANEL_Y + 288, 28, '#ffffff');
  rr(530, PANEL_Y + 306, 220, 44, 12, '#ffc61a');
  text(state.scene < 2 ? 'NEXT SCENE →' : 'PLAY AGAIN →', 640, PANEL_Y + 329, 23, '#241a00');
}

function frame(now) {
  ctx.fillStyle = '#0e1420'; ctx.fillRect(0, 0, W, H);
  ctx.save();
  if (now < state.shakeUntil) ctx.translate(Math.sin(now / 18) * 5, 0);
  drawPanel(0, now); drawPanel(1, now);
  ctx.restore();
  drawHud(now); drawFooter();
  if (state.won) drawWin();
  requestAnimationFrame(frame);
}

// ------------------------------------------------- staging + self-test
// ?scene=1&found=3&misses=1&hintsUsed=1&hint=1&time=47&win=1 sets an exact
// state so screenshots are reproducible renders of the real game.
function stageFromUrl() {
  const s = Number(params.get('scene') || 1);
  reset(Math.min(2, Math.max(0, s - 1)));
  const list = (params.get('foundList') || '').split(',').filter((v) => v !== '').map(Number);
  const found = list.length || Number(params.get('found') || 0);
  if (list.length) for (const i of list) if (i >= 0 && i < 7) state.found.add(i);
  else for (let i = 0; i < Math.min(7, found); i++) state.found.add(i);
  state.misses = Number(params.get('misses') || 0);
  state.penalty = state.misses * MISS_PENALTY_SECONDS;
  state.hintsUsed = Number(params.get('hintsUsed') || 0);
  state.hintsLeft = HINTS_PER_SCENE - state.hintsUsed;
  const t = Number(params.get('time') || 0);
  if (t) { state.seconds = t; state.frozen = true; }
  if (params.get('hint') === '1') {
    const open = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
    if (open.length) { state.hintIndex = open[0]; state.hintUntil = performance.now() + 600000; }
  }
  if (params.get('win') === '1') {
    for (let i = 0; i < 7; i++) state.found.add(i);
    state.won = true; state.frozen = true;
    if (!t) state.seconds = 58;
    state.message = 'Scene complete!';
  } else if (found) {
    state.message = 'Found ' + found + ' of 7 — ' + left() + ' differences still hiding';
  }
  if (params.get('missmark') === '1') {
    state.missMarks.push({ x: 520, y: 110, until: performance.now() + 600000 });
  }
}

window.__game = { state, tapPanel, useHint, reset, SCENES, left, clock };

if (params.get('test') === '1') {
  // Headless playtest: click every one of the 21 differences, plus a
  // miss, a hint and a win, and write the verdict into the DOM.
  const log = [];
  for (let s = 0; s < 3; s++) {
    reset(s);
    log.push('scene' + (s + 1) + ' diffs=' + scene().diffs.length +
      ' types=' + new Set(scene().diffs.map((d) => d.type)).size);
    log.push('hint=' + useHint() + ' hintsLeft=' + state.hintsLeft);
    const before = clock();
    log.push('miss=' + tapPanel(300, 30) + ' penalty=' + (clock() - before));
    let results = '';
    for (const d of scene().diffs) results += tapPanel(d.x, d.y) + ',';
    log.push('clicks=' + results + ' left=' + left() + ' won=' + state.won +
      ' stars=' + starsFor(state.misses, state.hintsUsed));
  }
  const el = document.createElement('pre');
  el.id = 'test-result'; el.textContent = 'TEST ' + log.join(' | ');
  document.body.appendChild(el);
} else {
  stageFromUrl();
}
requestAnimationFrame(frame);
