/* Brug onder vuur — eenvoudige veer-en-staafsimulatie (geen externe bibliotheek).
   Knopen hebben massa, staven zijn stijve veren. Positieve kracht = trek (uitgerekt), negatieve = druk (ingedrukt).
   Een kabel neemt alleen trek op. Een staaf breekt als de kracht groter wordt dan wat het materiaal aankan. */
(function (wereld) {
  'use strict';
  const G = 300;            // zwaartekracht in beeldpunten per s²

  /* Materialen. k = stijfheid, trek/druk = maximale kracht, prijs per beeldpunt, dicht = massa per beeldpunt.
     Verhoudingen volgen de materiaaltabel van Bruggen en constructies: staal sterk op trek en druk,
     hout licht maar zwakker, kabel alleen trek, het wegdek (asfalt op hout) gemiddeld. */
  const MAT = {
    weg:   { naam: 'Wegdek', k: 40000, trek: 520,  druk: 520,  prijs: 2.0, dicht: 0.0020, max: 120, kleur: '#4b4f5c', dik: 9 },
    hout:  { naam: 'Hout',   k: 30000, trek: 700,  druk: 560,  prijs: 1.2, dicht: 0.0008, max: 160, kleur: '#b07a3e', dik: 6 },
    staal: { naam: 'Staal',  k: 70000, trek: 1600, druk: 1350, prijs: 3.5, dicht: 0.0016, max: 160, kleur: '#9aa6b8', dik: 6 },
    kabel: { naam: 'Kabel',  k: 45000, trek: 1100, druk: 0,    prijs: 1.8, dicht: 0.0004, max: 320, kleur: '#d8c48a', dik: 3 }
  };

  function nieuw() { return { knopen: [], staven: [], tijd: 0 }; }

  function knoop(W, x, y, vast) {
    const n = { x, y, vx: 0, vy: 0, vast: !!vast, m: 0.05, last: 0, fx: 0, fy: 0 };
    W.knopen.push(n); return n;
  }
  function staaf(W, a, b, mat) {
    const s = { a, b, mat, L0: Math.hypot(b.x - a.x, b.y - a.y), F: 0, kapot: false, belast: 0 };
    herplaats(W, s);
    return s;
  }
  function herplaats(W, s) {
    const massa = s.L0 * MAT[s.mat].dicht / 2;
    s.a.m += massa; s.b.m += massa;
    W.staven.push(s);
  }
  function weg(W, s) {
    const M = MAT[s.mat]; s.a.m -= s.L0 * M.dicht / 2; s.b.m -= s.L0 * M.dicht / 2;
    W.staven.splice(W.staven.indexOf(s), 1);
  }

  /* Eén tijdstap. Geeft de staven terug die in deze stap braken. */
  function stap(W, dt) {
    const gebroken = [];
    for (const n of W.knopen) { n.fx = 0; n.fy = n.m * G + n.last; }
    for (const s of W.staven) {
      if (s.kapot) continue;
      const a = s.a, b = s.b, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1e-6;
      const ux = dx / L, uy = dy / L, M = MAT[s.mat];
      let F = M.k * (L - s.L0) / s.L0;
      if (s.mat === 'kabel' && F < 0) F = 0;
      const rel = (b.vx - a.vx) * ux + (b.vy - a.vy) * uy;          // demping langs de staaf
      let Fd = F + rel * 6 * Math.sqrt(M.k / 1000);
      // een kabel kan nooit duwen: slap = geen kracht, ook niet via de demping
      if (s.mat === 'kabel') Fd = L <= s.L0 ? 0 : Math.max(0, Fd);
      s.F = F;
      a.fx += ux * Fd; a.fy += uy * Fd; b.fx -= ux * Fd; b.fy -= uy * Fd;
    }
    for (const n of W.knopen) {
      if (n.vast) { n.vx = n.vy = 0; continue; }
      n.vx += n.fx / n.m * dt; n.vy += n.fy / n.m * dt;
      n.vx *= 1 - 0.8 * dt; n.vy *= 1 - 0.8 * dt;
      n.x += n.vx * dt; n.y += n.vy * dt;
    }
    for (const s of W.staven) {
      if (s.kapot) continue;
      const M = MAT[s.mat], cap = s.F >= 0 ? M.trek : M.druk;
      s.belast = s.mat === 'kabel' && s.F <= 0 ? 0 : Math.abs(s.F) / (cap || 1);
      if (s.belast > 1) { s.kapot = true; gebroken.push(s); }
    }
    W.tijd += dt;
    return gebroken;
  }

  wereld.BrugFysica = { G, MAT, nieuw, knoop, staaf, herplaats, weg, stap };
  if (typeof module !== 'undefined') module.exports = wereld.BrugFysica;
})(typeof window !== 'undefined' ? window : globalThis);
