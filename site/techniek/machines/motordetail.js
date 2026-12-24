// Inverter en motor van binnen, voor de elektrische auto en de trein. Eén beeld dat bij remmen omkeert.
// Schematisch en sterk vertraagd: twee magneetpolen op de rotor, drie spoelparen, geschakeld in zes stappen.
const TAU = Math.PI * 2, INK = '#25364a', NOORD = '#c8372d', ZUID = '#2563a8', GEEL = '#f0b41e';
export const FASEN = [['U', '#b6521c', 0], ['V', '#0b7a6d', TAU / 3], ['W', '#6d3fb0', 2 * TAU / 3]];
export const BREED = 460, HOOG = 668;
/** Hoek tussen het veld van de spoelen en de rotor. Aandrijven: het veld loopt voor. Remmen: het veld loopt achter.
 *  Bij een kwart slag is het koppel het grootst en lopen stroom en spanning per spoelpaar gelijk op. */
export const VOOR = Math.PI / 2;
/** stand: 'aandrijven', 'remmen' of 'uit'. Geeft rotorhoek, veldhoek, stroom (in de motor) en spanning per spoelpaar. */
export function motorstand({stand, draait = true, sterkte = 1}, t) {
  const rotor = draait ? t * 1.35 : 0.5, teken = stand === 'aandrijven' ? 1 : stand === 'remmen' ? -1 : 0, veld = rotor + teken * VOOR;
  return {rotor, veld, teken, fase: FASEN.map(([naam, kleur, as]) => ({naam, kleur, as,
    stroom: teken ? sterkte * Math.cos(veld - as) : 0, spanning: Math.cos(rotor + Math.PI / 2 - as)}))};
}
/** Zin onder het beeld. bron: waar de energie heen gaat bij remmen. aandrijver: wat de rotor dan ronddraait. */
export function motortekst({stand, draait = true, bron, aandrijver = 'De wielen draaien', generator = false, omvormer = 'inverter'}) {
  if (generator) return stand === 'uit' ? 'De generator levert nu geen stroom.'
    : `${aandrijver} de rotor. De magneten wekken in elke spoel een wisselstroom op. De gelijkrichter maakt er gelijkstroom van voor ${bron}. Hoe meer stroom, hoe zwaarder de generator draait.`;
  if (stand === 'aandrijven') return draait
    ? `De ${omvormer} maakt van de gelijkstroom drie wisselstromen. Die geven in de spoelen een magneetveld dat ronddraait. Het veld loopt voor op de magneten van de rotor en trekt ze mee.`
    : 'De rotor staat nog stil. Het veld van de spoelen staat dwars op de magneten en trekt er al wel aan. Zo is er kracht om weg te rijden.';
  if (stand === 'remmen') return `${aandrijver} nu de rotor. De magneten wekken stroom op in de spoelen: de motor is een generator. Het veld van de spoelen loopt achter en remt de rotor af. De ${omvormer} stuurt de stroom naar ${bron}.`;
  return 'Er loopt geen stroom door de spoelen. Er is geen draaiend magneetveld en geen kracht op de rotor.';
}

export function tekenMotor(c, o, t) {
  const m = motorstand(o, t);
  const lijn = (p, k = INK, w = 2, stip) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = k; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; if (stip) { c.setLineDash(stip); c.lineDashOffset = -t * 38; } c.stroke(); c.setLineDash([]); };
  const rond = (x, y, r, vul, rand = INK, w = 2) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = w; c.stroke(); } };
  const vak = (x, y, w, h, r, vul, rand = INK, d = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = d; c.stroke(); } };
  const tekst = (s, x, y, g = 16, k = INK, a = 'center') => { c.font = `700 ${g}px "Atkinson Hyperlegible", sans-serif`; c.fillStyle = k; c.textAlign = a; c.fillText(s, x, y); c.textAlign = 'left'; };
  const punt = (x, y, h, k, r = 9) => { c.beginPath(); c.moveTo(x + r * Math.cos(h), y + r * Math.sin(h)); c.lineTo(x + r * Math.cos(h + 2.5), y + r * Math.sin(h + 2.5)); c.lineTo(x + r * Math.cos(h - 2.5), y + r * Math.sin(h - 2.5)); c.closePath(); c.fillStyle = k; c.fill(); };
  const boog = (x, y, r, a, b, k, w) => { c.beginPath(); c.arc(x, y, r, a, b); c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'butt'; c.stroke(); };
  c.fillStyle = '#f8fafc'; c.fillRect(0, 0, BREED, HOOG);

  /* ---------- inverter: zes schakelaars tussen de gelijkspanning en de drie spoelparen ---------- */
  vak(112, 8, 338, 236, 10, '#ffffff', '#9fb0c0', 1.5); tekst(o.generator ? 'Gelijkrichter' : o.omvormer ? 'Omvormer' : 'Inverter', 124, 30, 17, INK, 'left'); tekst('6 schakelaars', 440, 30, 14, '#4f5f70', 'right');
  const P = 52, N = 216, X = [178, 268, 358];
  if (o.leidingen?.[0] === o.leidingen?.[1] && o.leidingen) { vak(6, 84, 88, 100, 6, '#f0c98d'); tekst('rem-', 50, 130, 14); tekst('weerstand', 50, 147, 14); }
  else if (o.leidingen) [[84, o.leidingen[0]], [154, o.leidingen[1]]].forEach(([y0, w]) => { vak(6, y0, 88, 30, 6, '#dfe8ef'); tekst(w, 50, y0 + 20, 14); });
  else { vak(12, 84, 74, 100, 8, '#dfe8ef'); for (let i = 0; i < 4; i++) vak(20, 122 + i * 14, 58, 10, 2, '#5b9cc0', null); tekst('accu', 49, 104, 14); }
  tekst('+', 98, 46, 20, NOORD); tekst('−', 98, 236, 20, ZUID);
  lijn([[49, 84], [49, P], [392, P]], INK, 4); lijn([[49, 184], [49, N], [392, N]], INK, 4);
  const wegen = [];
  m.fase.forEach((f, i) => {
    const x = X[i], uit = x + 34, boven = f.spanning > 0, aan = m.teken !== 0;
    // uitgaande draad, met een brug over de minleiding
    lijn([[x, 134], [uit, 134], [uit, N - 9]], f.kleur, 4); boog(uit, N, 9, -Math.PI / 2, Math.PI / 2, f.kleur, 4); lijn([[uit, N + 9], [uit, 262]], f.kleur, 4);
    [[P, 78, 114, aan && boven], [N, 190, 154, aan && !boven]].forEach(([bus, a, b, dicht]) => { lijn([[x, bus], [x, a]], INK, 4); lijn([[x, b], [x, 134]], INK, 4); lijn([[x, a], dicht ? [x, b] : [x - 17, meng(a, b, .86)]], dicht ? '#0f7a4d' : '#7c8b99', 5); rond(x, a, 4, '#fff'); rond(x, b, 4, '#fff'); });
    rond(x, 134, 4, INK); tekst(f.naam, uit + 12, 154, 16, f.kleur, 'left');
    if (Math.abs(f.stroom) > .16) { const lus = boven ? [[49, 84], [49, P], [x, P], [x, 134], [uit, 134], [uit, 262]] : [[49, 184], [49, N], [x, N], [x, 134], [uit, 134], [uit, 262]]; wegen.push([f.stroom > 0 ? lus : lus.slice().reverse(), Math.abs(f.stroom)]); }
  });
  wegen.forEach(([w, s]) => lijn(w, GEEL, 1.6 + 1.6 * s, [7, 11]));
  if (m.teken) { const naar = m.teken > 0 ? 0 : Math.PI; punt(118, P, naar, GEEL, 11); lijn([[104, P], [114, P]], GEEL, 0.1); }

  /* ---------- motor in doorsnede ---------- */
  const x = 230, y = 408, R = 138;
  m.fase.forEach((f, i) => { const uit = X[i] + 34, h = [-1.7, -1.02, -.62][i]; lijn([[uit, 262], [uit, 268], [x + R * Math.cos(h), y + R * Math.sin(h)]], f.kleur, 4); });
  rond(x, y, R, '#b9c5d0'); rond(x, y, R - 7, '#cfd8e0', '#8fa0b0', 1.2); rond(x, y, 94, '#f8fafc');
  const v = m.veld, kracht = Math.abs(o.sterkte ?? 1);
  if (m.teken) { c.globalAlpha = .35 + .65 * kracht; boog(x, y, 99, v - .85, v + .85, ZUID, 10); boog(x, y, 99, v + Math.PI - .85, v + Math.PI + .85, NOORD, 10); c.globalAlpha = 1; }
  // Spoeldraden: een punt is stroom naar je toe, een kruis is stroom van je af.
  m.fase.forEach(f => [-1, 1].forEach(s => { const h = f.as + s * Math.PI / 2, px = x + 121 * Math.cos(h), py = y + 121 * Math.sin(h), naarToe = f.stroom * -s > 0, g = Math.abs(f.stroom); rond(px, py, 14, '#fff', f.kleur, 3.4); if (g > .06) { c.globalAlpha = .35 + .65 * g; if (naarToe) rond(px, py, 2.5 + 3.5 * g, f.kleur, null); else { const k = 4 + 4 * g; lijn([[px - k, py - k], [px + k, py + k]], f.kleur, 3.2); lijn([[px + k, py - k], [px - k, py + k]], f.kleur, 3.2); } c.globalAlpha = 1; } }));
  // rotor met magneten en as
  const r = m.rotor; rond(x, y, 84, '#e3e9ee'); [[0, NOORD, 'N'], [Math.PI, ZUID, 'Z']].forEach(([d, k, l]) => { boog(x, y, 72, r + d - 1.05, r + d + 1.05, k, 20); tekst(l, x + 72 * Math.cos(r + d), y + 72 * Math.sin(r + d) + 6.5, 18, '#fff'); });
  rond(x, y, 17, '#8d9cab'); lijn([[x, y], [x + 13 * Math.cos(r), y + 13 * Math.sin(r)]], '#fff', 3);
  // het magneetveld van de spoelen
  if (m.teken) { const L = 34 + 18 * kracht, k = '#8a2be2'; c.globalAlpha = .8; [[24, L]].forEach(([a, b]) => { lijn([[x + a * Math.cos(v), y + a * Math.sin(v)], [x + b * Math.cos(v), y + b * Math.sin(v)]], k, 7); lijn([[x - a * Math.cos(v), y - a * Math.sin(v)], [x - b * Math.cos(v), y - b * Math.sin(v)]], k, 7); punt(x + (b + 4) * Math.cos(v), y + (b + 4) * Math.sin(v), v, k, 12); }); c.globalAlpha = 1; }
  // kracht op de magneten: mee met de draairichting, of ertegenin
  if (m.teken) [0, Math.PI].forEach(d => { const a = r + d + m.teken * .18, b = a + m.teken * (.25 + .4 * kracht), k = m.teken > 0 ? '#0f7a4d' : '#b6461c'; boog(x, y, 49 + 7, Math.min(a, b), Math.max(a, b), k, 6); punt(x + 56 * Math.cos(b), y + 56 * Math.sin(b), b + m.teken * Math.PI / 2, k, 10); });
  if (o.draait !== false) { boog(x, y, R + 12, 2.6, 3.5, INK, 3); punt(x + (R + 12) * Math.cos(3.54), y + (R + 12) * Math.sin(3.54), 3.54 + Math.PI / 2, INK, 10); }
  tekst('spoelen', 20, 300, 15, INK, 'left'); lijn([[52, 306], [x + 121 * Math.cos(-2.62) - 12, y + 121 * Math.sin(-2.62)]], INK, 1.4); tekst('rotor met', 446, 508, 15, INK, 'right'); tekst('magneten', 446, 526, 15, INK, 'right'); lijn([[374, 508], [x + 62, y + 48]], INK, 1.4);

  /* ---------- wat de pijlen betekenen ---------- */
  const leg = (px, py, k, s) => { lijn([[px, py - 5], [px + 16, py - 5]], k, 5); punt(px + 22, py - 5, 0, k, 9); tekst(s, px + 36, py, 14, INK, 'left'); };
  leg(14, 582, '#8a2be2', 'magneetveld van de spoelen'); leg(250, 582, m.teken < 0 ? '#b6461c' : '#0f7a4d', m.teken < 0 ? 'kracht remt de rotor' : 'kracht op de rotor');

  /* ---------- de drie wisselstromen ---------- */
  const g0 = 604, gh = 24; vak(12, 594, 436, 66, 6, '#ffffff', '#9fb0c0', 1.2); lijn([[12, g0 + gh], [448, g0 + gh]], '#c5d0da', 1);
  m.fase.forEach(f => { const p = []; for (let i = 0; i <= 80; i++) { const dx = i / 80 * 372, h = m.teken ? kracht * Math.cos(m.veld - (o.draait === false ? 0 : (1 - i / 80) * 8.6) - f.as) : 0; p.push([20 + dx, g0 + gh - h * (gh - 2)]); } lijn(p, f.kleur, 2.6); const e = p.at(-1); rond(e[0], e[1], 4, f.kleur, '#fff', 1.2); });
  tekst('stroom', 420, 624, 13); tekst('nu', 420, 640, 13);
}
const meng = (a, b, f) => a + (b - a) * f;
