# English Town

A portrait pixel-art English learning game for phone browsers.
Everything is in `index.html` (version 5, 10 Dec 2026: 6 rooms, Word Boards, quests, emotes) — no server, no build step, no AI calls.

## Run it
- Double-click `index.html`, or upload it to any static host (GitHub Pages, Netlify, Vercel).
- For mic, speech check and the Speaking room, use a local server: from `projects/english-town` run
  `node serve.js English-Town 8765`, then open `http://localhost:8765` in Chrome.
- Live copy: https://claude.ai/artifact/TGzmvqtuEFSTu2cr5hG8Mf
- Design notes: https://claude.ai/artifact/A9NuqKFHgiJZcBoNEkSBjn
- Game design pages (User / Room / Quest / Knowledge): https://claude.ai/artifact/EzR6hcTze8iao9xpmsmhZj
- Test the Speaking room "Repairing" mode: add `?repair=1` to the address.

## Folder
- `index.html` — the current game (code, content, art, audio all inside)
- `history/` — earlier versions 1–3 for reference
- `assets/grandma-reference.png` — the original Grandma picture
- `assets/grandma.webp` — the cut-out copy embedded in the game
- `iso/` — a copy of the current isometric game (made in `../English-Town-Iso/`)
- `assets/logo.svg` — the game logo (16×16 pixel house with an "E"); used as the browser tab icon

## Edit tips
- Rooms, Word Board words, quests and quest talks: `const ROOMS`, `const ROOM_WORDS`, `const QUESTS`, `const TALKS` (block "CONTENT: ROOMS, WORDS, QUESTS")
- Room maps: `buildZoo`, `buildFarm`, `buildGrocery`, `buildPark`, `buildCoffee`, `buildWork`; town map: `buildTown`
- Grocery role-play dialogues: `const CONVOS`
- Grandma quiz words: `const XMAS`, `const HALLOWEEN`, `const FOODS` (plus the room words)
- Emotes: `const EMOTES`
- Save data is stored in the browser under the key `englishTown.v1`
- After changing rooms or quests, run `node game-design/tools/make-data.js` from `projects/english-town` to refresh the design pages.

## Look
- The game is drawn by code only (pixel art). The painted look (with images) was removed on 2026-12-22. It is still in git: commit `891186f`.
- Add `?debug=1` to see walk blocks (red), doors (blue), quest spots (pink) and a 20-unit grid.

## Controls
- Phone: drag anywhere to move (joystick). Tap TALK / TAKE / HELP.
- Desktop: click the ground to walk there (hold the mouse and move to steer). Click a person, Grandma or a quest thing: you walk to it and TALK / TAKE / HELP starts by itself. Arrow keys / WASD and E still work.
- Talking with Grandma: the camera zooms in close on you and Grandma, and people walking near you fade out.

## Speaking room look (11 Dec 2026)
- The Speaking room is now a red TELEPHONE box covered in pink, red and orange roses (idea from a photo the owner sent).
- Drawn by code in `buildTown` (block "SPEAKING ROOM"), with falling petals and a LIVE plate on the roof.
