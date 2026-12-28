/* Uitlegrooster wiskunde: een assenstelsel met grafieken voor de animaties onder de hulpknoppen (LABSTIJL.md §7a, uitrol #2276, ronde 15).
   Hoort bij uitlegbeeld.js (WisBeeld) en wordt daarna geladen ("scripts" in meta.json van een wiskundelab).
     const S = WisRooster.stelsel({ x: [-1, 6], y: [-2, 8] });       // l, b, w, h: het vak op het vel van 360 breed
     S.raster({ xs: [2, 4], ys: [4, 8] })   // rooster, assen en de getallen die je noemt
     S.graf(x => 2 * x + 1, { k: VAK })     // grafiek, afgeknipt op het vak; van en tot mogen erbij
     S.X(3), S.Y(7), S.P(3, 7)              // van getallen naar plekken op het vel
   Gewoon script, geen DOM. Getest in bronnen/tests/uitleghulp-ronde-15.test.mjs */
(function () {
  if (globalThis.WisRooster) return;
  const { T, L, lijnpad, INKT, nl } = globalThis.WisBeeld;
  function stelsel({ x: [x0, x1], y: [y0, y1], l = 44, b = 16, w = 286, h = 160, stap = 1, ystap }) {
    const sy = ystap || stap, X = v => l + w * (v - x0) / (x1 - x0), Y = v => b + h * (y1 - v) / (y1 - y0), P = (x, y) => [X(x), Y(y)];
    const reeks = (a, z, s) => { const uit = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= z + 1e-9; v += s) uit.push(+v.toFixed(6)); return uit; };
    /* Rooster en assen. xs en ys: de getallen die bij de assen komen te staan (liefst weinig: de letters zijn 14 px). */
    function raster({ xs = [], ys = [], xnaam = 'x', ynaam = 'y' } = {}) {
      const ax = Math.max(y0, Math.min(y1, 0)), ay = Math.max(x0, Math.min(x1, 0));
      return reeks(x0, x1, stap).map(v => L(X(v), b, X(v), b + h, { k: '#d5dbe5', d: 1 })).join('') + reeks(y0, y1, sy).map(v => L(l, Y(v), l + w, Y(v), { k: '#d5dbe5', d: 1 })).join('')
        + L(l, Y(ax), l + w, Y(ax), { d: 2 }) + L(X(ay), b, X(ay), b + h, { d: 2 })
        + xs.map(v => T(X(v), Y(ax) + 17, nl(v, Number.isInteger(v) ? 0 : 1), { m: 14 })).join('') + ys.map(v => T(X(ay) - 7, Y(v) + 5, nl(v, Number.isInteger(v) ? 0 : 1), { m: 14, a: 'end' })).join('')
        + (xnaam ? T(l + w + 4, Y(ax) + 5, xnaam, { m: 14, a: 'start' }) : '') + (ynaam ? T(X(ay), b - 3, ynaam, { m: 14 }) : '');
    }
    /* De punten van een grafiek die binnen het vak vallen, in losse stukken. */
    function stukken(f, van = x0, tot = x1, n = 72) {
      const uit = []; let nu = null;
      for (let i = 0; i <= n; i++) { const x = van + (tot - van) * i / n, y = f(x); if (y >= y0 - 1e-9 && y <= y1 + 1e-9) { if (!nu) uit.push(nu = []); nu.push([x, y]); } else nu = null; }
      return uit.filter(s => s.length > 1);
    }
    const graf = (f, o = {}, van, tot) => tot !== undefined && tot - (van ?? x0) < 1e-6 ? '' : stukken(f, van, tot).map(s => lijnpad(s.map(([x, y]) => P(x, y)), { d: 3, ...o })).join('');
    return { X, Y, P, raster, graf, stukken, x: [x0, x1], y: [y0, y1], vak: { l, b, w, h } };
  }
  globalThis.WisRooster = { stelsel };
})();
