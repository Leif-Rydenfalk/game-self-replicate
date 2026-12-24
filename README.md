# game-self-replicate

Replicate: an automation game. You start as one small robot arm on a bench, build a
body that can copy itself, and zoom out. The bench becomes one tile of a factory
floor, the floor one tile of a region, the region one dot on a planet, and the planet
fills with copies linked into a supply network.

Play: open `index.html` in a browser, or `python3 -m http.server 8641 --bind 127.0.0.1`
and go to http://localhost:8641/. No build step, no dependencies. Progress saves in
the browser.

On a phone or tablet the game switches to a touch shell: tap a part, tap the board to
place it, drag to lay a row, and use the Rotate, Remove, Hand, Zoom and Help buttons
beside the board. Pinch to magnify the board and drag with an empty hand to move
around. Append `?touch=1` or `?touch=0` to force either shell.

- [docs/RECURSION.md](docs/RECURSION.md): how the scales connect, with the code that carries each rule
- `sim.js`: the simulation, DOM-free
- `ui.js`: canvas renderer, input, HUD
- `test/sim.test.js`: `node test/sim.test.js` plays the bench and fills the planet
- `test/shots.sh`: photographs every scale with headless Chrome, opens no window
- `test/demo.js`: states for those photographs (`index.html?demo=bench|floor|zoom|region|planet|input`)

Name: domain `game`, and it says what the player does. Licence: [AGPL-3.0](LICENSE).
