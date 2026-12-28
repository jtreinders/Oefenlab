/* Uitlegvlak wiskunde: het complexe vlak voor de animaties onder de hulpknoppen (LABSTIJL.md §7a, issue #2276, ronde 17). Laad het na uitlegbeeld.js.
     const v = WisVlak(180, 120, 24);          // plek van 0 in de tekening en px per eenheid
     v.raster(-6, 6, -4, 4) + v.pijl(3, 2) + v.punt(3, 2, '3 + 2i') + v.hoek(0, 33.7, 1.2, '33,7°')
   Punten geef je als a en b van a + bi. Hoeken in graden, linksom. Gewoon script, geen DOM. Getest in bronnen/tests/uitleghulp-ronde-17.test.mjs */
(function () {
  if (globalThis.WisVlak) return;
  const { T, L, C, boog, pijl, rij, pk, INKT, BRUIN, VAK } = globalThis.WisBeeld;
  globalThis.WisVlak = function (ox, oy, u) {
    const p = (a, b) => [ox + a * u, oy - b * u];
    return {
      p, u,
      raster(a0, a1, b0, b1, { fijn = true, re = 'reëel', im = 'imaginair' } = {}) {
        const lijn = (a, b, c, d, o) => L(...p(a, b), ...p(c, d), o), vaag = { k: '#e5e9f0', d: 1 }, as = { k: '#8a94a6', d: 1.8 };
        return (fijn ? rij(a1 - a0 + 1, i => lijn(a0 + i, b0, a0 + i, b1, vaag)) + rij(b1 - b0 + 1, i => lijn(a0, b0 + i, a1, b0 + i, vaag)) : '') + lijn(a0, 0, a1, 0, as) + lijn(0, b0, 0, b1, as)
          + (re ? T(p(a1, 0)[0], p(0, 0)[1] + 17, re, { m: 14, k: '#5a6577', a: 'end' }) : '') + (im ? T(ox + 6, p(0, b1)[1] + 11, im, { m: 14, k: '#5a6577', a: 'start' }) : '');
      },
      /* Een pijl vanaf 0, of vanaf `van` = [a, b]. */
      pijl(a, b, { van = [0, 0], k = VAK, d = 3.5, ...o } = {}) { return Math.hypot(a - van[0], b - van[1]) * u < 4 ? '' : pijl(...p(...van), ...p(a, b), { k, d, ...o }); },
      streep(a, b, c, d, o = {}) { return L(...p(a, b), ...p(c, d), { k: BRUIN, s: 1, d: 2, ...o }); },
      punt(a, b, t, { k = VAK, dx = 0, dy = -12, a: anker = 'middle', m = 16, o } = {}) { const [x, y] = p(a, b); return C(x, y, 5.5, { k, r: '#fff', d: 1.5, o }) + (t ? T(x + dx, y + dy, t, { k, a: anker, m, o }) : ''); },
      hoek(g0, g1, r, t, { k = BRUIN, m = 15, ruim = 18, o } = {}) { const w = pk(ox, oy, r * u + ruim, (g0 + g1) / 2); return Math.abs(g1 - g0) < .5 ? '' : boog(ox, oy, r * u, g0, g1, { k, d: 3, o }) + (t ? T(w[0], w[1] + 5, t, { k, m, o }) : ''); },
      cirkel(r, { k = '#8a94a6', d = 1.8, s, o } = {}) { return boog(ox, oy, r * u, 0, 360, { k, d, s, o }); }
    };
  };
  /* Een punt op afstand r en hoek g: [a, b]. */
  globalThis.WisVlak.pool = (r, g) => [r * Math.cos(g * Math.PI / 180), r * Math.sin(g * Math.PI / 180)];
  globalThis.WisVlak.INKT = INKT;
})();
