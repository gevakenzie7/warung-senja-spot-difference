# WARUNG SENJA: Tap Either Twin — Every Find Rings Both Pictures. 3 Scenes, 21 Differences, 7 Change Types in Every Scene, 3 Hints, 3 Stars, +5s Misses

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gevakenzie7/warung-senja-spot-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gevakenzie7/warung-senja-spot-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

Entry for the make.fun **Best Spot the Difference Game** bounty ($100 prize pool, 50 paid places):
https://make.fun/c/best-spot-the-difference-game-20261215-0400

Two near-identical Indonesian scenes sit side by side. **Tap a difference in
either picture and a gold ring appears on BOTH twins at once** — no squinting
back and forth to confirm. The big counter always shows how many are left.

## The numbers in the title are the game

- **3 scenes** — Warung Senja (dusk coffee stall), Pasar Pagi (morning
  market), Pelabuhan Fajar (dawn harbour), all drawn procedurally on canvas
- **21 differences** — exactly 7 hidden in every scene
- **7 change types in every scene** — one each of: missing, added, colour,
  moved, size, direction, and a changed number on a board. Picture B is an
  exact copy of picture A with only those 7 mutations applied
- **3 hints** per scene (H key or the HINT button): pulsing cyan rings on
  both pictures around one unfound difference
- **3 stars** for a clean sweep (at most 1 miss, no hint), plus a score
- **+5s misses** — a wrong tap shakes the frame, stamps a red X with "+5s",
  and adds five seconds to the running clock

Also: found dots that fill in, a live timer, WebAudio find/miss/hint/win
sounds (no audio files), keyboard play (H hint, R restart, 1–3 scene,
N next), and a scene-complete card over the fully ringed twins.

## Play locally

Open `game/index.html` through any static server, e.g.:

```sh
cd game && python3 -m http.server 8080
```

Then open http://localhost:8080 — no network, no build step, no assets.

Screenshot staging is deterministic: `?scene=1&foundList=0,4,6&time=47`,
`?scene=2&foundList=1,2,4,6&misses=1&missmark=1&time=63`,
`?scene=3&foundList=0,1,2,3,4&hintsUsed=1&hint=1&time=81`, `?scene=1&win=1&misses=1&time=58`.
`?test=1` runs a headless playtest that clicks all 21 differences.

## Structure

- `game/src/data.js` — the 3 scenes, 21 differences, 7 change types, stars/score rules
- `game/src/scenes.js` — procedural canvas painters; B = A + exactly 7 mutations
- `game/src/main.js` — tap-either-twin logic, HUD counter, hints, +5s misses, sound
- `main.ts` — Node 22 hand-in program; writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — 4 real renders of the game (see `shots.json`)

MIT licensed.
