'use strict';
// Builds states to photograph: index.html?demo=bench|floor|zoom|region|planet. Used by test/shots.sh only.
window.DEMO = function (G, which, api) {
  if (which === 'input') { // drive the real pointer and key handlers, report in the title
    setTimeout(() => {
      const cv = document.getElementById('cv'), g = window.__game, out = [];
      const ev = (type, x, y, o) => cv.dispatchEvent(new PointerEvent(type, Object.assign({ clientX: x, clientY: y, bubbles: true, pointerId: 1 }, o)));
      const click = (tx, ty, o) => { const [x, y] = g.xy(tx, ty); ev('pointermove', x, y); ev('pointerdown', x, y, o); window.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: y })); };
      const key = (k) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k }));
      key('Escape'); // close help
      for (let i = 0; i < 6; i++) { click(6, 2); g.G.levels[0].grabCd = 0; }
      out.push('grab=' + g.G.levels[0].inv.r1);
      key('1'); key('r'); click(6, 3); out.push('arm=' + JSON.stringify(g.S.at(g.G.levels[0], 6, 3)));
      key('Escape'); click(6, 3); out.push('rotated=' + g.S.at(g.G.levels[0], 6, 3).d);
      click(6, 3, { button: 2 }); out.push('removed=' + (g.S.at(g.G.levels[0], 6, 3) === null));
      document.title = out.join(' | ');
    }, 300);
    return;
  }
  const S = window.S, put = (n, t, x, y, d) => { const r = S.place(G, n, t, x, y, d); if (!r.ok) console.warn(n, t, x, y, r.why); };
  const L0 = G.levels[0]; Object.assign(L0.inv, { r1: 300, r2: 50, p1: 80, p2: 40, c: 6 });
  [['arm', 6, 3, 1], ['arm', 7, 6, 3], ['arm', 5, 4, 0], ['press', 4, 4, 0], ['arm', 3, 4, 0], ['arm', 8, 4, 2], ['winder', 9, 4, 0], ['arm', 10, 4, 2],
    ['arm', 7, 3, 3], ['assembler', 7, 2, 0], ['arm', 8, 2, 1], ['arm', 8, 3, 1], ['arm', 8, 5, 0], ['replicator', 9, 5, 0]].forEach((a) => put(0, ...a));
  api.tick(which === 'bench' ? 20 : 150);
  if (which === 'bench') return;
  const L1 = G.levels[1]; Object.assign(L1.inv, { r1: 400, r2: 100, p1: 100, p2: 60, c: 10 }); G.kits[0] += 12;
  [['arm', 7, 5, 0], ['belt', 6, 5, 0], ['belt', 5, 5, 0], ['belt', 4, 5, 0], ['belt', 3, 5, 0], ['extractor', 2, 5, 0],
    ['arm', 8, 4, 3], ['press', 8, 3, 0], ['arm', 9, 3, 0], ['belt', 10, 3, 1], ['belt', 10, 4, 1], ['belt', 10, 5, 2],
    ['arm', 10, 6, 0], ['winder', 11, 6, 0], ['arm', 8, 7, 1], ['assembler', 8, 8, 0], ['arm', 9, 7, 1], ['replicator', 9, 8, 0]].forEach((a) => put(1, ...a));
  api.tick(40); G.cur = 1;
  if (which === 'floor') return;
  if (which === 'zoom') { api.trans({ a: 0, b: 1, t: 0.45, dur: 1e9 }); return; }
  G.unlocked = 3; G.kits[1] = 6; const L2 = G.levels[2]; Object.assign(L2.inv, { r1: 200, p1: 50 });
  [['arm', 9, 7, 0], ['belt', 8, 7, 0], ['belt', 7, 7, 0], ['arm', 12, 6, 2], ['belt', 13, 6, 2], ['belt', 14, 6, 2], ['bridge', 15, 6, 2], ['bridge', 16, 6, 2], ['belt', 17, 6, 2]].forEach((a) => put(2, ...a));
  api.tick(10); G.cur = 2;
  if (which === 'region') return;
  G.unlocked = 4; G.kits[2] = 40; api.tick(240); G.cur = 3; api.facePlanet();
};
