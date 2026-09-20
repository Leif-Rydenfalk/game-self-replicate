'use strict';
// node test/sim.test.js : plays the bench with a scripted layout, then lets the planet fill.
const S = require('../sim.js');
const assert = require('assert');
const G = S.newGame();
const L = G.levels[0];
for (let i = 0; i < 5; i++) { assert(S.grab(G, 0, 6, 2)); S.tick(G, 0.3); }
assert.strictEqual(L.inv.r1, 5);
const put = (t, x, y, d) => { const r = S.place(G, 0, t, x, y, d); assert(r.ok, `${t}@${x},${y}: ${r.why}`); };
put('arm', 6, 3, 1); // near scrap pile -> core
assert.strictEqual(S.place(G, 0, 'press', 4, 4, 0).ok, false); // cannot afford yet
L.inv.r1 += 200; L.inv.p1 += 60; L.inv.p2 += 30; L.inv.c += 3; // skip the grind, keep the logistics honest
put('arm', 7, 6, 3); // near wire pile -> core
put('arm', 5, 4, 0); put('press', 4, 4, 0); put('arm', 3, 4, 0); // scrap -> press -> core
put('arm', 8, 4, 2); put('winder', 9, 4, 0); put('arm', 10, 4, 2); // wire -> winder -> core
// assembler fed from the core; its output walks a brigade that turns a corner and merges into the wire line
put('arm', 7, 3, 3); put('assembler', 7, 2, 0); put('arm', 8, 2, 1); put('arm', 8, 3, 1);
// replicator fed from the core
put('arm', 8, 5, 0); put('replicator', 9, 5, 0);
const inv0 = L.inv.p1;
for (let i = 0; i < 30 * 120 && G.kits[0] < 2; i++) S.tick(G, 1 / 30);
assert(G.kits[0] >= 2, 'bench made kits: ' + JSON.stringify({ kits: G.kits, inv: L.inv, rep: L.list.find((m) => m.t === 'replicator').buf }));
assert.strictEqual(G.unlocked, 2);
assert(G.events.some((e) => e.type === 'unlock' && e.level === 1));
console.log('bench ok: 2 kits at t=%ss, rate %s/min', G.time.toFixed(0), (S.kitRate(G, 0) * 60).toFixed(2));
// a Cell at scale 1 costs one kit from scale 0
const k = G.kits[0]; const r = S.place(G, 1, 'arm', 7, 5, 0); assert(r.ok, r.why); assert.strictEqual(G.kits[0], k - 1);
assert(S.remove(G, 1, 7, 5)); assert.strictEqual(G.kits[0], k);
// save round trip
const G2 = S.deserialize(S.serialize(G)); assert.strictEqual(G2.levels[0].list.length, L.list.length); assert.strictEqual(S.at(G2.levels[0], 7, 5).t, 'core');
for (let i = 0; i < 300; i++) S.tick(G2, 1 / 30);
// planet: unlock it and check exponential fill completes
G.unlocked = 4; G.kits[2] = 2; let t = 0;
while (!G.won && t < 3600) { S.tick(G, 0.1); t += 0.1; }
assert(G.won, 'planet covered, owned=' + G.planet.owned);
console.log('planet ok: covered in %s min with no player help', (t / 60).toFixed(1));
