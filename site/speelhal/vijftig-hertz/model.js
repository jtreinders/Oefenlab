/* 50 HERTZ: rekenkern. Vermogens zijn spelgetallen (ongeveer procenten van een klein stroomnet). */
(function (doel) {
  'use strict';
  const EV = {
    wolk: { kop: 'WOLKEN!', tip: 'Minder zon', dag: true, duur: 7 }, zon: { kop: 'VOLLE ZON', tip: 'Veel zonnestroom', dag: true, duur: 6 },
    storm: { kop: 'STORM', tip: 'Molens draaien hard', duur: 7 }, stil: { kop: 'WINDSTIL', tip: 'Molens staan stil', duur: 7 },
    koken: { kop: 'IEDEREEN KOOKT', tip: 'Meer stroom nodig', uur: [16.5, 20], duur: 8 }, rust: { kop: 'RUST BIJ VOETBAL', tip: 'Waterkokers aan!', uur: [19, 23], duur: 4 },
    laden: { kop: 'AUTO’S AAN DE LADER', tip: 'Meer stroom nodig', uur: [18, 30], duur: 8 }, storing: { kop: 'CENTRALE VALT UIT', tip: 'Snel gas erbij', duur: 5, laat: true }, fabriek: { kop: 'FABRIEK STOPT', tip: 'Te veel stroom', duur: 6, uur: [8, 18] }
  };
  const glad = (a, b, k) => a + (b - a) * Math.min(1, k);
  function nieuw(rnd) { return { t: 0, uur: 6.5, dag: 1, f: 50, gas: .5, hendel: .5, wind: 14, zon: 0, vraag: 50, accu: 100, wijken: 5, score: 0, combo: 1, reeks: 0, best: 1, ev: [], straks: null, wacht: 4.5, rust: 0, uit: null, rnd: rnd || Math.random, d: { wind: 14, zonf: 1, extra: 0, weg: 0 } }; }
  function vraagUur(u) { u %= 24; const p = (m, b, h) => h * Math.exp(-(((u - m + 36) % 24 - 12) ** 2) / b); return 44 + p(8, 4, 12) + p(13, 14, 7) + p(18.5, 7, 20) - p(3, 9, 12); }
  const zonUur = u => { u %= 24; return u > 6 && u < 20 ? 34 * Math.sin((u - 6) / 14 * Math.PI) ** 1.3 : 0; };
  function kies(s) { const u = s.uur % 24, k = Object.keys(EV).filter(i => { const e = EV[i]; if (s.laatste === i || e.laat && s.t < 25) return false; if (e.dag && (u < 8.5 || u > 17.5)) return false; return !e.uur || (u >= e.uur[0] && u <= e.uur[1]) || (u + 24 <= e.uur[1]); }); return k[Math.floor(s.rnd() * k.length)]; }
  function stap(s, dt, inv) { // inv: { op, neer, accu, zet }
    const tempo = 1 + Math.min(1.2, s.t / 110); s.t += dt; s.uur += dt * .32; if (s.uur >= 6.5 + 24 * s.dag) { s.dag++; s.nieuwedag = true; }
    if (inv.zet != null) s.hendel = inv.zet; if (inv.op) s.hendel += dt * .62; if (inv.neer) s.hendel -= dt * .62; s.hendel = Math.max(0, Math.min(1, s.hendel)); const dg = s.hendel - s.gas; s.gas += Math.max(-.55 * dt, Math.min(.55 * dt, dg));
    s.wacht -= dt; if (s.straks) { s.straks.t -= dt; if (s.straks.t <= 0) { const id = s.straks.id; s.ev.push({ id, t: EV[id].duur }); s.start = id; s.straks = null; } } else if (s.wacht <= 0) { const id = kies(s); s.laatste = id; s.straks = { id, t: 1.8 }; s.wacht = (6.2 + s.rnd() * 2) / tempo + 1.8; }
    s.ev = s.ev.filter(e => (e.t -= dt) > 0); const h = i => s.ev.some(e => e.id === i);
    const d = { wind: h('storm') ? 31 : h('stil') ? 2 : 13 + 4 * Math.sin(s.t * .37), zonf: h('wolk') ? .22 : h('zon') ? 1.35 : 1, extra: (h('koken') ? 15 : 0) + (h('rust') ? 20 : 0) + (h('laden') ? 13 : 0) - (h('fabriek') ? 14 : 0), weg: h('storing') ? 16 : 0 };
    for (const k in d) s.d[k] = glad(s.d[k], d[k], dt * (k === 'weg' ? 5 : 1.5)); s.wind = s.d.wind; s.zon = zonUur(s.uur) * s.d.zonf; s.vraag = (vraagUur(s.uur) + s.d.extra) * (.5 + .1 * s.wijken);
    s.lever = s.gas * 72 + s.wind + s.zon + 10 - s.d.weg; let p = s.lever - s.vraag; s.boost = 0;
    if (inv.accu && s.accu > 0) { const w = Math.max(-26, Math.min(26, -(p + (s.f - 50) * 40))); s.boost = w; p += w; s.accu = Math.max(0, s.accu - dt * 24); } s.p = p;
    if (s.rust > 0) { s.rust -= dt; s.f = glad(s.f, 50, dt * 3); } else s.f += dt * (p / 40 - (s.f - 50) * .3);
    const a = Math.abs(s.f - 50); s.zone = a < .2 ? 0 : a < .6 ? 1 : 2;
    if (s.zone === 0) { s.reeks += dt; const c = Math.min(9, 1 + Math.floor(s.reeks / 3)); if (c > s.combo) s.omhoog = true; s.combo = c; s.best = Math.max(s.best, c); s.score += dt * 10 * c; if (!inv.accu) s.accu = Math.min(100, s.accu + dt * 5); if (s.reeks > 26 && s.wijken < 5) { s.wijken++; s.reeks = 12; s.terug = true; } } else if (s.zone === 2 || a > .35) { s.reeks = Math.max(0, s.reeks - dt * 6); s.combo = Math.min(s.combo, 1 + Math.floor(s.reeks / 3)); }
    if (a >= 1 && s.rust <= 0) { s.uit = s.f < 50 ? 'laag' : 'hoog'; s.wijken--; s.f = s.f < 50 ? 49.2 : 50.8; s.rust = 2.4; s.reeks = 0; s.combo = 1; }
    return s;
  }
  doel.Hertz = { EV, nieuw, stap, zonUur, vraagUur };
})(typeof window === 'undefined' ? globalThis : window);
