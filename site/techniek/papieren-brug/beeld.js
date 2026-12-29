/* Papieren brug – het beeld. Alles geeft svg-tekst terug; hoogtes, volgorde en bezwijklast komen uit kern.js. */
import * as K from './kern.js';
import {INKT, ROOD, GOED, FOUT, f, tekst, lijn, vlak, rond, pad, pijl, klem, tussen, schijn, deel, raakvlak, groep} from '../onderbouw/teken.js';
export const DRUK = '#d9694a', TREK = '#3f7fb8', PAP = '#fffaf0', BOEK = '#cbb893';

/** Doorsnede op schaal, midden (cx, cy). kleur: laat zien waar het papier gedrukt (rood) en getrokken (blauw) wordt. */
export function doorsnede(id, cx, cy, {z = 1, kleur = false, dik = 4, knik = 0, neutraal = false, vellen = 1, breedte = 0} = {}) {
  const D = K.doorsnede(id, vellen), xs = D.S.flatMap(s => [s.x1, s.x2]), b = Math.max(...xs) - Math.min(...xs), h = D.boven - D.onder; if (breedte) z = Math.min(z, breedte / b);
  const X = x => cx + (x - Math.min(...xs) - b / 2) * z, Y = y => cy - (y - (D.boven + D.onder) / 2) * z, hoog = Math.max(D.boven - D.y0, D.y0 - D.onder), d = dik * (vellen > 1 ? 1.7 : 1); let s = '';
  for (const q of D.S) {
    const n = Math.max(1, Math.round(q.l * z / 8)), knikt = knik && (q.y1 + q.y2) / 2 > D.y0 + h * .2;
    for (let i = 0; i < n; i++) { const P = u => { const x = q.x1 + (q.x2 - q.x1) * u, y = q.y1 + (q.y2 - q.y1) * u, w = knikt ? knik * Math.sin(u * Math.PI * (Math.abs(q.y1 - q.y2) < 1 ? 1 : .5)) * 9 : 0; return [X(x) + (Math.abs(q.y1 - q.y2) < 1 ? 0 : w), Y(y) + (Math.abs(q.y1 - q.y2) < 1 ? w : 0)]; }, a = P(i / n), e = P((i + 1) / n), m = (q.y1 + (q.y2 - q.y1) * (i + .5) / n - D.y0) / hoog;
      s += lijn(...a, ...e, kleur ? (Math.abs(m) < .18 ? '#94a3b8' : m > 0 ? DRUK : TREK) : INKT, d); }
  }
  if (neutraal) s += lijn(cx - b * z / 2 - 16, Y(D.y0), cx + b * z / 2 + 16, Y(D.y0), ROOD, 2, ' stroke-dasharray="8 5"');
  return {s, b: b * z, h: h * z, y0: Y(D.y0), top: Y(D.boven), onder: Y(D.onder), links: cx - b * z / 2, rechts: cx + b * z / 2};
}
/** Klein plaatje van een profiel voor een keuzeknop. */
export const optie = id => `<svg viewBox="0 0 150 80" role="img" aria-label="Doorsnede: ${K.PROFIELEN[id].kort}">${doorsnede(id, 75, 40, {z: .95, breedte: 134}).s}</svg>`;

const boeken = (x, y, b = 62) => [0, 1, 2, 3].map(i => vlak(x + (i % 2 ? 3 : 0), y + i * 15, b - (i % 2 ? 5 : 0), 15, ['#b9c6d6', BOEK, '#c5b3c9', '#b7cbb4'][i], 1.8)).join('');
/** Zijaanzicht. u = belasting ten opzichte van het maximum (0 tot 1), kapot = 0 tot 1. L in mm bepaalt de afstand tussen de steunen. */
export function zij(id, {u = 0, kapot = 0, L = 200, y = 108, gram = null, x = 240, pijlen = false, vellen = 1, eigen = 0} = {}) {
  const half = L * .72, h = Math.max(4, (K.doorsnede(id, vellen).boven - K.doorsnede(id, vellen).onder) * .75), buig = q => (1 - q * q) * (16 * u + eigen) + kapot * 46 * (1 - Math.abs(q)), H = q => h * (1 - .55 * kapot * (1 - Math.min(1, Math.abs(q) * 5)));
  const n = 24, Q = Array.from({length: n + 1}, (_, i) => -1 + 2 * i / n), P = q => x + q * half, ver = 26;
  const boven = [[x - half - ver, y - h], ...Q.map(q => [P(q), y + buig(q) - H(q)]), [x + half + ver, y - h]], onder = [[x - half - ver, y], ...Q.map(q => [P(q), y + buig(q)]), [x + half + ver, y]];
  let s = boeken(x - half - 62, y + 1) + boeken(x + half, y + 1) + lijn(x - half - 78, y + 62, x + half + 78, y + 62, INKT, 3);
  s += pad([...boven, ...[...onder].reverse()], INKT, 2.5, PAP, true);
  if (h > 8) s += pad(Q.map(q => [P(q), y + buig(q) - H(q) * .5]), '#c9b88f', 1.5);
  const top = y + buig(0) - H(0), by = top - 40;
  if (gram !== null) s += vlak(x - 34, by, 68, 38, '#8393a8', 2.5) + `<path d="M${x - 9} ${f(by)}v-8h18v8" fill="none" stroke="${INKT}" stroke-width="3"/>` + tekst(x, by + 25, gram, {b: 1, k: '#fff', s: 16}).replace('fill="#fff"', `fill="${INKT}"`);
  if (pijlen) s += pijl(x - 78, top - 6, x - 44, top - 3, DRUK, 5) + pijl(x + 78, top - 6, x + 44, top - 3, DRUK, 5) + pijl(x - 30, y + buig(0) + 12, x - 74, y + buig(0) + 9, TREK, 5) + pijl(x + 30, y + buig(0) + 12, x + 74, y + buig(0) + 9, TREK, 5);
  return s;
}
const balk = (x, y, b, u, k, naam, t) => tekst(x, y - 7, naam, {a: 'start', s: 14, b: 1}) + vlak(x, y, b, 20, '#fff', 1.5, '#7d8ca6') + vlak(x, y, Math.max(1.5, b * klem(u)), 20, k, 0) + tekst(x + b, y - 7, t, {a: 'end', s: 14});
const wrap = (t, n) => { const w = t.split(' '), uit = ['']; for (const x of w) (uit.at(-1) + ' ' + x).length > n ? uit.push(x) : uit[uit.length - 1] = (uit.at(-1) + ' ' + x).trim(); return uit; };

function cyclus(aan, tot = 99) { // zeven stappen in een kring
  const n = K.FASEN.length, cx = 240, cy = 165, R = [165, 118]; let s = '';
  const P = i => { const a = -Math.PI / 2 + i / n * 2 * Math.PI; return [cx + R[0] * Math.cos(a), cy + R[1] * Math.sin(a)]; };
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${R[0]}" ry="${R[1]}" fill="none" stroke="#c9d3e0" stroke-width="5"/>`;
  K.FASEN.forEach((x, i) => { const [a, b] = P(i), op = aan === 'alles' || i === aan, w = i > tot ? ['?'] : wrap(x.t, 14); s += `<rect x="${f(a - 62)}" y="${f(b - 23)}" width="124" height="46" rx="10" fill="${op ? '#475569' : '#fff'}" stroke="${INKT}" stroke-width="2"/>` + w.map((q, j) => tekst(a, b + 5 + (j - (w.length - 1) / 2) * 17, q, {b: 1, s: 14, k: op ? '#fff' : INKT})).join(''); });
  return s + tekst(cx, cy - 4, 'ontwerpen', {b: 1, s: 18}) + tekst(cx, cy + 18, 'gaat in rondjes', {s: 14});
}
const MIS = {
  knik: k => ({t: ['midden: bovenkant', 'knikt naar binnen'], k, x: 240}), open: k => ({t: ['de plakrand', 'springt open'], k}), uit: k => ({t: ['de vouwen', 'schuiven uit elkaar'], k}), steun: k => ({t: ['de buis deukt in', 'op de steun'], k}), twee: k => ({t: ['andere vouw én', 'ander papier'], k}), eis: k => ({t: ['190, 210 en', '185 gram'], k})
};
export const delenBrug = {druk: ['Bovenkant: druk', 'Hier wordt het papier in de lengte samengedrukt. Dun papier klapt dan opzij: het knikt.'], trek: ['Onderkant: trek', 'Hier wordt het papier uitgerekt. Papier kan daar goed tegen.'], wand: ['Wanden', 'De wanden houden boven- en onderkant uit elkaar. Zo krijgt de brug hoogte.'], neutraal: ['Neutrale lijn', 'Hier wordt het papier niet korter en niet langer. Het doet weinig mee.']};

export function teken(B) {
  if (B.scene === 'cyclus') return B.speel ? {vast: '', los: t => cyclus(Math.floor(t / 1.6) % 7), eind: 0, label: 'Zeven stappen in een kring: ' + K.FASEN.map(x => x.t.toLowerCase()).join(', ') + '. Ze lichten één voor één op.'} : {vast: cyclus(B.aan, B.tot), label: 'Zeven stappen in een kring: ' + K.FASEN.map((x, i) => i > (B.tot ?? 99) ? 'nog verborgen' : x.t.toLowerCase()).join(', ') + '.'};
  if (B.scene === 'eisen') {
    let s = zij('zigzag', {gram: '200 g', u: .3, y: 112}); const y = 206;
    s += lijn(96, 190, 384, 190, INKT, 1.6) + pijl(130, 190, 97, 190, INKT, 1.6) + pijl(350, 190, 383, 190, INKT, 1.6) + `<rect x="205" y="179" width="70" height="22" fill="#fff"/>` + tekst(240, 195, '20 cm', {b: 1});
    const R = B.goed ? [['te vaag', B.vaag, FOUT, '✗'], ['meetbaar', B.goed, GOED, '✓']] : B.vaag ? [['te vaag', B.vaag, FOUT, '✗']] : [['eis', 'moet echt, en je kunt het nagaan', INKT, '!'], ['wens', 'leuk als het lukt', INKT, '+']];
    R.forEach(([a, b, k, t], i) => { const w = wrap(b, 42); s += vlak(30, y + 10 + i * 52, 420, 46, '#f7f9fc', 1.5, '#c9d3e0') + rond(54, y + 33 + i * 52, 14, '#fff', 2.5, k) + tekst(54, y + 39 + i * 52, t, {b: 1, k, s: 17}) + tekst(78, y + 38 + i * 52, a, {a: 'start', b: 1, s: 14, k}) + w.slice(0, 2).map((q, j) => tekst(150, y + 38 + i * 52 + (j - (Math.min(2, w.length) - 1) / 2) * 17, q, {a: 'start', s: 14})).join(''); });
    return {vast: s, label: `Een papieren brug over een gat van 20 centimeter met een last van 200 gram. ${R.map(q => q[0] + ': ' + q[1]).join('. ')}.`};
  }
  if (B.scene === 'vergelijk') {
    const n = B.ids.length, L = i => B.LL?.[i] || 200, v = i => B.VV?.[i] || 1, F = B.ids.map((id, i) => K.draagkracht(id, {L: L(i), vellen: v(i)}).gram), top = Math.max(...F, 1), rij = n > 2 ? 100 : 145;
    const s = t => B.ids.map((id, i) => { const y = 20 + i * rij, m = Math.min(1, rij / 120); return doorsnede(id, 110, y + rij * .46, {z: m, breedte: 150, vellen: v(i)}).s + (i ? lijn(20, y - 6, 460, y - 6, '#c9d3e0', 1.5) : '') + balk(220, y + rij * .4, 235, F[i] / top * tussen(t, .2, 1.8), F[i] === top && !B.LL ? GOED : '#7f93ad', K.PROFIELEN[id].naam + (B.LL ? `, gat ${L(i) / 10} cm` : B.VV ? `, ${v(i) === 1 ? '1 vel' : '2 vellen'}` : ''), t < 1.8 ? '…' : F[i] ? '± ' + K.gewicht(K.ruw(F[i])) : 'zakt al door'); }).join('');
    if (B.dicht) return {vast: B.ids.map((id, i) => { const y = 20 + i * rij; return doorsnede(id, 110, y + rij * .46, {z: Math.min(1, rij / 120), breedte: 150, vellen: v(i)}).s + (i ? lijn(20, y - 6, 460, y - 6, '#c9d3e0', 1.5) : '') + balk(220, y + rij * .4, 235, 0, '#fff', K.PROFIELEN[id].naam + (B.LL ? `, gat ${L(i) / 10} cm` : B.VV ? `, ${v(i) === 1 ? '1 vel' : '2 vellen'}` : ''), '?'); }).join(''), label: 'Doorsneden van: ' + B.ids.map(id => K.PROFIELEN[id].kort).join(', ') + '. De uitkomst is nog verborgen.'};
    return {vast: '', los: s, eind: 4, label: 'Schatting van het model: ' + B.ids.map((id, i) => `${K.PROFIELEN[id].kort} ${F[i] ? 'ongeveer ' + K.gewicht(K.ruw(F[i])) : 'zakt al door'}`).join(', ') + '.'};
  }
  if (B.scene === 'krachten') {
    const laag = t => { const u = B.speel ? tussen(t % 9, .5, 3) : .75 + .25 * Math.sin(t * 1.2), k = B.knik ? (B.speel ? tussen(t % 9, 4, 6) : .8) : 0, d = doorsnede(B.id, 130, 258, {z: 1.25, kleur: B.druk && B.trek, knik: k, neutraal: B.neutraal, breedte: 160});
      return zij(B.id, {u: u * (1 - k), kapot: k * .5, gram: '', y: 100}) + (B.druk ? pijl(150, 34 + 14 * u, 192, 34 + 14 * u, DRUK, 6) + pijl(330, 34 + 14 * u, 288, 34 + 14 * u, DRUK, 6) + tekst(112, 39 + 14 * u, 'druk', {b: 1, k: '#9c3f24'}) : '') + (B.trek ? pijl(225, 128 + 14 * u, 172, 128 + 14 * u, TREK, 6) + pijl(255, 128 + 14 * u, 308, 128 + 14 * u, TREK, 6) + tekst(338, 135 + 14 * u, 'trek', {b: 1, k: '#23567f'}) : '')
        + d.s + tekst(130, 202, 'doorsnede in het midden', {s: 14}); };
    const r = [B.druk && ['boven: korter', 'druk', '#9c3f24'], B.trek && ['onder: langer', 'trek', '#23567f'], B.neutraal && ['midden: even lang', 'neutraal', ROOD], B.knik && ['bovenkant klapt weg', 'knik', FOUT]].filter(Boolean);
    return {vast: r.map(([a, b, k], i) => tekst(258, 222 + i * 27, b, {a: 'start', b: 1, k}) + tekst(332, 222 + i * 27, a, {a: 'start', s: 14})).join(''), los: laag, eind: B.speel ? 8.5 : 1.3, label: `Een brug (${K.PROFIELEN[B.id].kort}) buigt door onder een last. ${B.druk ? 'Boven wordt het papier samengedrukt. ' : ''}${B.trek ? 'Onder wordt het uitgerekt. ' : ''}${B.knik ? 'De bovenkant knikt weg.' : ''}`, legenda: [B.druk && [DRUK, 'druk'], B.trek && [TREK, 'trek']].filter(Boolean)};
  }
  if (B.scene === 'meting') {
    const top = Math.max(...B.m, B.eis || 0) * 1.2, Y = v => 270 - v / top * 215; let s = lijn(70, 270, 440, 270, INKT, 2.5) + lijn(70, 40, 70, 270, INKT, 2.5) + tekst(70, 28, 'gram', {s: 14});
    const stap = [10, 20, 50, 100, 200, 500, 1000, 2000].find(q => top / q <= 6) || 5000; for (let v = 0; v <= top; v += stap) s += lijn(65, Y(v), 70, Y(v), INKT, 2) + tekst(58, Y(v) + 5, v, {a: 'end', s: 14});
    B.m.forEach((v, i) => { s += vlak(100 + i * 85, Y(v), 55, 270 - Y(v), '#9db0c8', 2) + tekst(127 + i * 85, Y(v) + 20, v, {b: 1}) + tekst(127 + i * 85, 291, 'test ' + (i + 1), {s: 14}); });
    if (B.eis) s += lijn(70, Y(B.eis), 440, Y(B.eis), FOUT, 2.5, ' stroke-dasharray="9 5"') + tekst(440, Y(B.eis) + (B.gem > B.eis || (!B.gem && B.m.some(v => v > B.eis)) ? 18 : -7), 'eis', {a: 'end', b: 1, k: FOUT});
    if (B.gem) s += lijn(70, Y(B.gem), 440, Y(B.gem), GOED, 3) + tekst(440, Y(B.gem) + (B.eis > B.gem ? 18 : -7), 'gemiddeld', {a: 'end', b: 1, k: GOED, s: 14});
    return {vast: s, label: `Staafdiagram met drie metingen: ${B.m.join(', ')} gram.${B.eis ? ` De eis is ${B.eis} gram.` : ''}${B.gem ? ` Gemiddeld ${B.gem} gram.` : ''}`};
  }
  if (B.scene === 'oneerlijk') {
    const w = B.w, een = w.startsWith('De breedte') ? [200, 150] : [170, 170], ids = w.startsWith('De plek') ? ['zigzag', 'goot'] : w.startsWith('De breedte') ? ['zigzag', 'vierkant'] : ['vierkant', 'buis'];
    const s = ids.map((id, i) => groep(0, i * 158, `<g transform="translate(48 8) scale(.8)">${zij(id, {L: een[i], y: 100, gram: w.startsWith('De plek') && i ? null : '', u: .4, vellen: w.startsWith('De dikte') && i ? 2 : 1, kapot: w.startsWith('Of') && i ? .3 : 0})}${w.startsWith('De plek') && i ? vlak(116, 46, 60, 38, '#8393a8', 2.5) : ''}</g>` + tekst(12, 26, 'proef ' + (i + 1), {a: 'start', b: 1}) + (B.klaar ? tekst(468, 26, w.startsWith('De breedte') ? `gat ${een[i] / 10} cm` : w.startsWith('De dikte') ? (i ? 'dik papier' : 'dun papier') : w.startsWith('De plek') ? (i ? 'last bij de steun' : 'last in het midden') : i ? 'al gebruikt' : 'nieuw', {a: 'end', b: 1, k: FOUT, s: 14}) : ''))).join('');
    return {vast: s + lijn(20, 164, 460, 164, '#c9d3e0', 1.5), label: 'Twee proeven onder elkaar. Ze verschillen op twee punten.' + (B.klaar ? ' Niet gelijk gebleven: ' + w.toLowerCase() + '.' : '')};
  }
  if (B.scene === 'twee') { // eigen metingen van twee ontwerpen naast elkaar
    const R = B.reeks.map(m => K.meetreeks(m)), alles = B.reeks.flat().filter(Number.isFinite), top = Math.max(10, ...alles, B.eis || 0) * 1.15, Y = v => 262 - v / top * 215;
    let s = lijn(64, 262, 460, 262, INKT, 2.5) + lijn(64, 40, 64, 262, INKT, 2.5) + tekst(64, 28, 'gram', {s: 14}); const stap = [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(q => top / q <= 6) || 10000; for (let v = 0; v <= top; v += stap) s += lijn(59, Y(v), 64, Y(v), INKT, 2) + tekst(53, Y(v) + 5, v, {a: 'end', s: 14});
    B.reeks.forEach((m, d) => { const x = 82 + d * 195; m.forEach((v, i) => { if (Number.isFinite(v)) s += vlak(x + i * 56, Y(v), 48, 262 - Y(v), d ? '#e2c48f' : '#9db0c8', 2) + (262 - Y(v) > 24 ? tekst(x + 24 + i * 56, Y(v) + 18, v, {s: 14, b: 1}) : ''); }); if (R[d]) s += lijn(x - 6, Y(R[d].gem), x + 166, Y(R[d].gem), GOED, 4); s += tekst(x + 80, 284, 'ontwerp ' + 'AB'[d], {b: 1}) + tekst(x + 80, 304, K.PROFIELEN[B.ids[d]].naam.toLowerCase(), {s: 14}); });
    if (B.eis) s += lijn(64, Y(B.eis), 470, Y(B.eis), FOUT, 2.5, ' stroke-dasharray="9 5"') + tekst(472, Y(B.eis) - 6, 'eis', {a: 'end', b: 1, k: FOUT});
    return {vast: s, label: 'Staafdiagram van jouw metingen. ' + R.map((q, i) => `Ontwerp ${'AB'[i]}: ${q ? `gemiddeld ${Math.round(q.gem)} gram uit ${q.n} metingen` : 'nog geen metingen'}.`).join(' '), legenda: [[GOED, 'gemiddelde'], ...(B.eis ? [[FOUT, 'eis']] : [])]};
  }
  if (B.scene === 'pergram') {
    const top = Math.max(B.A[1], B.B[1]); let s = ''; [['A', B.A], ['B', B.B]].forEach(([n, [g, l]], i) => { const y = 40 + i * 150; s += tekst(24, y, 'brug ' + n, {a: 'start', b: 1, s: 18}) + balk(120, y + 24, 330, g / 25, BOEK, 'weegt', g + ' gram') + balk(120, y + 74, 330, l / top * .95, '#9db0c8', 'draagt', l + ' gram') + (B.klaar ? tekst(24, y + 90, String(Math.round(l / g * 10) / 10).replace('.', ','), {a: 'start', b: 1, s: 24, k: i ? INKT : GOED}) + tekst(24, y + 108, 'per gram', {a: 'start', s: 14}) : ''); });
    return {vast: s + lijn(20, 166, 460, 166, '#c9d3e0', 1.5), label: `Brug A weegt ${B.A[0]} gram en draagt ${B.A[1]} gram. Brug B weegt ${B.B[0]} gram en draagt ${B.B[1]} gram.`};
  }
  if (B.scene === 'storing') {
    const M = MIS[B.w](1), steun = B.w === 'steun', d = doorsnede(B.id, 130, 262, {z: 1.2, breedte: 150, knik: B.w === 'knik' ? .9 : 0}); let s = zij(B.id, {gram: '', u: .5, kapot: B.w === 'knik' ? .45 : B.w === 'uit' ? .3 : B.w === 'open' ? .25 : 0, y: 104});
    const [px, py] = steun ? [104, 78] : B.w === 'open' ? [300, 96] : [240, 78]; if (!['twee', 'eis'].includes(B.w)) s += rond(px, py, 26, 'none', 3.5, FOUT, ' stroke-dasharray="7 5"');
    if (steun) s += pad([[92, 84], [104, 96], [117, 84]], INKT, 3);
    return {vast: s + (B.w === 'open' ? pad([[104, 233], [104, 291], [161, 291], [161, 233], [112, 222]], INKT, 4) : d.s) + tekst(130, 200, 'doorsnede', {s: 14}) + M.t.map((q, i) => tekst(258, 246 + i * 21, q, {a: 'start', b: 1, k: ['twee', 'eis'].includes(B.w) ? INKT : FOUT, s: 16})).join(''), label: `Een geteste brug: ${M.t.join(' ')}.`};
  }
  // bank: testbank in Vrij proberen; doos: grote doorsnede met druk en trek
  const D = K.draagkracht(B.id, {vellen: B.vellen, L: B.L}), g = B.gram, stuk = g > D.gram;
  if (B.scene === 'doos') {
    const d = doorsnede(B.id, 240, 150, {z: 3, breedte: 340, kleur: true, neutraal: B.id !== 'plat', dik: 7, vellen: B.vellen});
    const p = (n, x, y, b, h) => deel(n, delenBrug[n][0], '', raakvlak(x, y, b, h)), H = d.onder - d.top, l = Math.max(10, d.links - 14), b = Math.min(460, d.b + 28);
    return {vast: d.s, boven: B.id === 'plat' ? '' : p('druk', l, d.top - 12, b, Math.max(20, H * .24)) + p('trek', l, d.onder - H * .24 + 8, b, Math.max(20, H * .24)) + p('wand', l, d.top + H * .24 - 10, b, Math.max(8, d.y0 - d.top - H * .24 - 1)) + p('neutraal', l, d.y0 - 9, b, 18), delen: delenBrug, label: `Doorsnede van ${K.PROFIELEN[B.id].kort}. Boven de neutrale lijn druk, eronder trek.`, legenda: [[DRUK, 'druk'], [TREK, 'trek'], ['#94a3b8', 'bijna niets']]};
  }
  const label = `${K.PROFIELEN[B.id].naam} over een gat van ${B.L / 10} centimeter met ${K.gewicht(g)} erop. ${stuk ? 'De brug bezwijkt.' : 'De brug houdt het.'}`;
  const onder = d => doorsnede(B.id, 120, 270, {z: 1.15, breedte: 190, kleur: g > 0, vellen: B.vellen, knik: d}).s + tekst(120, 206, 'doorsnede', {s: 14}) + balk(260, 252, 195, stuk ? 1 : D.gram ? g / D.gram : 0, stuk ? FOUT : g / D.gram > .8 ? '#c98a1b' : GOED, 'belasting', stuk ? 'te veel' : g ? Math.round(g / D.gram * 100) + '%' : '0%');
  if (stuk) return {vast: '', los: t => { const k = tussen(t, .5, 1.3); return zij(B.id, {L: B.L, u: 1 - k, kapot: k, gram: g ? K.gewicht(g).replace(' gram', ' g') : null, y: 104, vellen: B.vellen, eigen: D.reden === 'slap' ? 10 : 0}) + onder(D.reden === 'slap' ? 0 : k); }, eind: 2, label, legenda: [[DRUK, 'druk'], [TREK, 'trek']]};
  return {vast: zij(B.id, {L: B.L, u: D.gram ? g / D.gram : 0, gram: g ? K.gewicht(g).replace(' gram', ' g') : null, y: 104, vellen: B.vellen, eigen: D.reden === 'slap' ? 22 : 0}) + onder(0), label, legenda: [[DRUK, 'druk'], [TREK, 'trek']]};
}
