// Detailkaart: wat er binnenin een zonnecel, een elektrolyser en een brandstofcel gebeurt. Schematisch en sterk vergroot.
export const BREED = 460, HOOG = 430;
const TAU = Math.PI * 2, INK = '#18334e', ELEK = '#005a9e', PROTON = '#b3266b', ROOD = '#d8483a', WIT = '#ffffff', KATALYSE = '#c77945';
const deel = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a))), zacht = f => f * f * (3 - 2 * f), meng = (a, b, f) => a + (b - a) * f;
const punt = (pad, f) => { const L = [0]; pad.slice(1).forEach((p, i) => L.push(L[i] + Math.hypot(p[0] - pad[i][0], p[1] - pad[i][1]))); const s = Math.max(0, Math.min(1, f)) * L.at(-1); let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [meng(pad[i - 1][0], pad[i][0], u), meng(pad[i - 1][1], pad[i][1], u)]; };

/** Eén ronde: 2 H₂O ↔ O₂ + 4 H⁺ + 4 e⁻ en 4 H⁺ + 4 e⁻ ↔ 2 H₂. Geeft per tijdstip de deeltjes; richting -1 (brandstofcel) speelt dezelfde ronde terug. */
export function celronde(f, richting = 1) {
  const u = richting > 0 ? f : 1 - f;
  return { water: u < 0.3 ? 2 : 0, zuurstof: u >= 0.3 ? 1 : 0, protonen: u >= 0.3 && u < 0.72 ? 4 : 0, elektronen: u >= 0.3 && u < 0.72 ? 4 : 0, waterstof: u >= 0.72 ? 2 : 0, u };
}
export function binnentekst(o) {
  if (o.soort === 'zon') return o.licht <= 0 ? 'Er valt geen licht op de cel. Er komen geen elektronen los en er loopt geen stroom.'
    : 'Licht maakt in het silicium een elektron los. Er blijft een gat achter. Het elektrisch veld tussen de twee lagen trekt ze uit elkaar: het elektron naar boven, het gat naar beneden. Het elektron gaat via de draad en de lamp terug naar een gat. Dat is de stroom.';
  if (o.stand === 'uit') return o.tank !== undefined ? 'Het waterstof blijft in de tank. De cellen staan stil.' : 'Er loopt geen stroom. Er wordt geen water gesplitst.';
  return o.stand === 'splitsen'
    ? 'Links bij de anode splitst water: er ontstaan zuurstof, H⁺ en elektronen. De H⁺ gaan door het membraan. De elektronen kunnen daar niet door. De voeding pompt ze buitenom. Rechts bij de kathode vormen ze samen H₂.' + (o.tank !== undefined ? ' Dat gaat via de compressor naar de tank.' : '')
    : 'Nu loopt alles andersom. Waterstof uit de tank valt rechts uiteen in H⁺ en elektronen. De H⁺ gaan door het membraan. De elektronen gaan buitenom en leveren stroom. Links ontstaat met zuurstof weer water.';
}

export function tekenBinnenin(c, o, t) {
  const lijn = (p, k = INK, w = 2) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = k; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
  const vak = (x, y, w, h, r, vul, rand = INK, d = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = d; c.stroke(); } };
  const bol = (x, y, r, vul, rand = INK, w = 1.3) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (vul) { c.fillStyle = vul; c.fill(); } c.strokeStyle = rand; c.lineWidth = w; c.stroke(); };
  const tekst = (z, x, y, k = INK, a = 'left', g = 15) => { c.font = `700 ${g}px "Atkinson Hyperlegible", sans-serif`; c.textAlign = a; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3.5; c.strokeText(z, x, y); c.fillStyle = k; c.fillText(z, x, y); c.textAlign = 'left'; };
  const teken = (x, y, k, z, r = 9) => { bol(x, y, r, k, WIT, 1.5); c.font = `700 ${r * 1.6}px "Atkinson Hyperlegible", sans-serif`; c.textAlign = 'center'; c.fillStyle = WIT; c.fillText(z, x, y + r * 0.55); c.textAlign = 'left'; };
  const vaag = (a, fn) => { if (a <= 0) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
  c.save(); c.beginPath(); c.rect(0, 0, BREED, HOOG); c.clip(); c.fillStyle = '#f4f9fc'; c.fillRect(0, 0, BREED, HOOG);
  o.soort === 'zon' ? zonnecel() : pemcel();
  c.restore();

  function zonnecel() {
    const L = 20, R = 330, n0 = 150, veld = 214, p1 = 366, aan = o.licht > 0;
    vak(L, 134, R - L, 16, 3, '#d8ecf6'); vak(L, n0, R - L, veld - n0, 0, '#cfe0f5'); vak(L, veld, R - L, p1 - veld, 0, '#f6dcd5'); vak(L, p1, R - L, 14, 0, '#9aa7b3');
    for (let x = 60; x < R; x += 90) vak(x - 9, 140, 18, 12, 2, '#9aa7b3');
    c.fillStyle = 'rgba(255,214,64,.42)'; c.fillRect(L + 1, veld - 13, R - L - 2, 26); for (let x = 44; x < R; x += 36) { lijn([[x, veld - 9], [x, veld + 7]], '#8a6a00', 1.8); lijn([[x - 4, veld + 3], [x, veld + 8], [x + 4, veld + 3]], '#8a6a00', 1.8); }
    tekst('bovenste laag', L + 6, n0 + 20, INK, 'left', 14); tekst('onderste laag', L + 6, p1 - 8, INK, 'left', 14); tekst('elektrisch veld', R - 6, veld - 18, '#7a5d00', 'right', 14);
    // draad, lamp, terug
    const draad = [[R - 0, 146], [404, 146], [404, 373], [R, 373]]; lijn(draad, INK, 4); const brand = aan ? 0.25 + 0.75 * o.licht : 0; vaag(brand, () => { c.fillStyle = 'rgba(255,205,60,.55)'; c.beginPath(); c.arc(404, 258, 40, 0, TAU); c.fill(); }); bol(404, 258, 20, aan ? '#ffe07a' : '#e6ebef', INK, 2.4); lijn([[392, 246], [416, 270]], INK, 2); lijn([[416, 246], [392, 270]], INK, 2); tekst('lamp', 404, 302, INK, 'center');
    const n = aan ? Math.max(1, Math.round(1 + o.licht * 6)) : 0, plek = [90, 214, 150, 268, 58, 186, 300], duur = 7;
    for (let i = 0; i < n; i++) {
      const f = (t / duur + i / n) % 1, x = plek[i], y = veld + [18, -14, 34, 6, 26, -6, 20][i], val = deel(f, 0, 0.16);
      if (f < 0.17) { const y1 = meng(30, y, val); c.beginPath(); for (let k = 0; k <= 26; k++) { const yy = y1 - 34 + k * 1.3; c.lineTo(x + 5 * Math.sin(k * 0.9 - t * 9), yy); } c.strokeStyle = '#d99a00'; c.lineWidth = 3.4; c.stroke(); continue; }
      vaag(1 - deel(f, 0.17, 0.24), () => bol(x, y, 9 + 60 * (f - 0.17), null, '#d99a00', 3));
      const omhoog = zacht(deel(f, 0.2, 0.42)), gat = [x - 10, meng(y, p1 - 12, zacht(deel(f, 0.2, 0.5)))], einde = f > 0.86 ? zacht(deel(f, 0.86, 0.97)) : 0;
      const route = [[x + 8, y], [x + 8, 145], [R, 146], [404, 146], [404, 373], [gat[0], 373]], e = f < 0.42 ? [x + 8, meng(y, 145, omhoog)] : punt(route.slice(1), deel(f, 0.42, 0.88));
      vaag(1 - deel(f, 0.93, 0.99), () => { bol(gat[0], gat[1], 9, WIT, ROOD, 3); c.fillStyle = ROOD; c.font = '700 15px "Atkinson Hyperlegible", sans-serif'; c.textAlign = 'center'; c.fillText('+', gat[0], gat[1] + 5); c.textAlign = 'left'; teken(e[0], meng(e[1], gat[1], einde), ELEK, '−'); });
    }
    tekst('licht', 20, 30, '#8a6200'); teken(28, 408, ELEK, '−'); tekst('elektron', 44, 413); bol(150, 408, 9, WIT, ROOD, 3); tekst('+', 150, 413, ROOD, 'center', 15); tekst('gat: hier mist een elektron', 166, 413);
    if (!aan) tekst('geen licht', 175, 80, '#5a6a78', 'center', 18);
  }

  function pemcel() {
    const splits = o.stand === 'splitsen', aan = o.stand !== 'uit', k0 = 118, m0 = 190, m1 = 270, k1 = 342, y0 = 116, y1 = 330, top = 44;
    vak(20, y0, m0 - 20, y1 - y0, 8, '#d3edf4'); vak(m1, y0, 440 - m1, y1 - y0, 8, '#ece4fa'); vak(m0, y0, m1 - m0, y1 - y0, 0, '#f3e6c8'); vak(m0 - 16, y0, 16, y1 - y0, 0, KATALYSE); vak(m1, y0, 16, y1 - y0, 0, KATALYSE);
    tekst('membraan', 230, y1 + 18, INK, 'center', 14); tekst(splits ? 'anode (+)' : 'pluspool (+)', m0 - 24, y1 + 18, INK, 'right', 14); tekst(splits ? 'kathode (−)' : 'minpool (−)', m1 + 24, y1 + 18, INK, 'left', 14);
    const draad = [[m0 - 8, y0], [m0 - 8, top], [m1 + 8, top], [m1 + 8, y0]]; lijn(draad, INK, 4);
    // Eén ronde, twee keer verschoven; bij ontladen loopt de tijd in de ronde terug.
    if (aan) [0, 0.5].forEach((v, nr) => {
      const f = (t * 0.11 * (0.55 + 0.75 * o.tempo) + v) % 1, { u } = celronde(f, splits ? 1 : -1), dy = nr * 96, my = 176 + dy, kx = m0 - 26;
      const H0 = [[-11, 9], [11, 9]], komt = zacht(deel(u, 0, 0.24)), breek = zacht(deel(u, 0.26, 0.36)), gas = zacht(deel(u, 0.66, 0.94)), rand = Math.min(deel(u, 0, 0.05), 1 - deel(u, 0.95, 1));
      vaag(rand, () => {
        // zuurstofatomen: eerst elk in een watermolecuul, daarna samen O₂
        const O = [-1, 1].map(s => { const wx = meng(36, kx - 16, komt), wy = my + s * 24; return [meng(meng(wx, kx - 20, breek), 34, gas), meng(wy, meng(my + s * 8, my - 44 + s * 8, gas), breek)]; });
        O.forEach(([x, y]) => bol(x, y, 10.5, ROOD));
        // vier H: gebonden, dan als H⁺ door het membraan, dan twee H₂
        [-1, 1].forEach((s, w) => H0.forEach(([hx, hy], q) => {
          const i = w * 2 + q, wx = meng(36, kx - 16, komt), start = [wx + hx * 1.05, my + s * 24 + hy], los = zacht(deel(u, 0.28 + i * 0.03, 0.64 + i * 0.03)), paar = zacht(deel(u, 0.7, 0.78)), eind = [m1 + 30, my - 30 + i * 20], h2 = [m1 + 40 + (q ? 8 : -8) * 1, my + (w ? 18 : -18)];
          let x = meng(start[0], eind[0], los), y = meng(start[1], eind[1], los); x = meng(x, h2[0], paar); y = meng(y, h2[1], paar); const weg = zacht(deel(u, 0.78, 1)); x += weg * 100;
          const lading = u > 0.29 && u < 0.72; if (lading) teken(x, y, PROTON, '+', 7.5); else bol(x, y, 7.5, WIT);
        }));
        // elektronen buitenom, van links naar rechts
        for (let i = 0; i < 4; i++) { const g = deel(u, 0.3 + i * 0.035, 0.6 + i * 0.035); if (g > 0 && u < 0.74) { const [x, y] = punt([[m0 - 8, my], ...draad, [m1 + 8, my]], g); teken(x, y, ELEK, '−', 7.5); } }
      });
    });
    vak(196, 24, 68, 40, 8, splits ? WIT : aan ? '#ffe07a' : WIT); tekst(splits ? 'voeding' : 'apparaat', 230, 49, INK, 'center', 14);
    if (!aan) tekst(o.tank !== undefined ? 'cel staat stil' : 'geen stroom', 110, 220, '#5a6a78', 'center', 17);
    if (aan) { tekst(splits ? 'water erin' : 'zuurstof erin', 26, y0 - 10); tekst(splits ? 'waterstof eruit' : 'waterstof erin', 436, y0 - 10, '#5a3795', 'right'); }
    // tank: vulling uit het model
    if (o.tank !== undefined) { vak(362, 146, 62, 160, 26, WIT, INK, 3); c.save(); c.beginPath(); c.roundRect(365, 149, 56, 154, 23); c.clip(); const h = 154 * o.tank; c.fillStyle = `rgba(205,182,240,${0.15 + 0.75 * o.tank})`; c.fillRect(365, 149, 56, 154); const n = Math.round(o.tank * 30); for (let i = 0; i < n; i++) { const x = 374 + (i * 0.618034 % 1) * 38 + Math.sin(t * 1.7 + i) * 3, y = 158 + (i * 0.754878 % 1) * 136 + Math.cos(t * 1.9 + i * 2) * 3; bol(x - 3.6, y, 4, WIT, '#5a3795'); bol(x + 3.6, y, 4, WIT, '#5a3795'); } c.restore(); tekst('tank', 393, 324, INK, 'center', 14); }
    const y = 386; bol(26, y, 8, ROOD); tekst('zuurstof', 40, y + 5, INK, 'left', 14); bol(128, y, 7, WIT); tekst('waterstof', 141, y + 5, INK, 'left', 14); teken(232, y, PROTON, '+', 7.5); tekst('H⁺', 245, y + 5, PROTON, 'left', 14); teken(292, y, ELEK, '−', 7.5); tekst('elektron', 305, y + 5, ELEK, 'left', 14);
    if (aan) tekst(splits ? '2 H₂O → O₂ + 2 H₂' : 'O₂ + 2 H₂ → 2 H₂O', 230, 418, INK, 'center', 16);
  }
}
