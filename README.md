# The Locked Study — A Point & Click Mystery

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nomnom11/makefun-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nomnom11/makefun-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete point & click mystery in one rain-lit room: examine the portrait, open the drawer, unlock the safe, bargain with the raven, break the seal.

Built for the make.fun **"best point and click game"** bounty. All art is painted in code — no borrowed images, no network, no build step.

## The story

Rain on the glass, a cold lamp, and a letter Detective Marlowe was never meant to read. Behind the portrait of Aldous Grey hides a wall safe. Inside the safe, a sealed letter. And on the windowsill, a raven who has watched everything — and remembers everything you do.

## How to run

No build step, no network, no install. The game is 100% static files and runs fully offline in desktop Chrome.

Open `game/index.html` directly in desktop Chrome and click. Keyboard users can tab between the glowing hotspots.

## How to play

1. **Examine the portrait** — the frame swings aside and reveals the safe.
2. **Open the desk drawer** — a brass key and a silver button.
3. **Unlock the safe** — the sealed letter is yours.
4. **Bargain with the raven** — it loves shiny things, and it knows who did it.
5. **Break the letter's seal** — case closed.

Wrong moves never dead-end you: the game answers with a story hint instead. The raven's later lines quote what you already did — feed it the button and it will remind you, on your next visit, that it saw you take the key.

## What the cover shows

The first screenshot is the game itself, all in one frame: the painted study with the lamp as its focal point, Marlowe's silhouette, four glowing hotspots, a dialogue line, and an inventory strip holding exactly two objects. Screenshots 2–4 show different states: the safe revealed, the raven remembering your gift, and the case closed.

## Structure

- `game/index.html` — the stage: canvas scene, hotspot layer, dialogue box, inventory strip.
- `game/styles.css` — the HUD: glowing hotspots, dialogue, inventory.
- `game/main.js` — boots one case: paints, wires hotspots, inventory, puzzle.
- `game/engine/scene-painter.js` — procedural painting helpers (gradients, glow, grain, silhouettes).
- `game/engine/hotspot-engine.js` — visible, clickable, keyboard-reachable hotspots.
- `game/dialogue-memory.js` — the NPC memory: flags, history, best-line picks.
- `game/puzzles/story-puzzle.js` — the story puzzle: scripted beats, never combine-everything.
- `game/scenes/detective-scene.js` — the study: painting, hotspots, actions, icons.
- `screenshots/` — four real renders of the game's own code (cover first).
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts` (the kit's copy, unchanged).
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## Run it yourself

```sh
# hand the entry in (writes game/, screenshots/, dossier.json)
MAKEFUN_OUTPUT_DIR=/tmp/out-test node main.ts

# run it twice and compare — both runs must write identical bytes
MAKEFUN_OUTPUT_DIR=/tmp/out-a node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out-b node main.ts
diff -r /tmp/out-a /tmp/out-b
```

Node 22, standard library only. No network, no randomness, no timestamps in the output — the same input always writes the same bytes.

## License

MIT — see `LICENSE`.
