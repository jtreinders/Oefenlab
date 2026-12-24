/* Eiwitten in de cel – alle beelden (canvas). */
import * as M from './model.js';
import { PROCES, proces } from '../processen.js';
import { EIC, celdeel, eiwit, HF, HL, WATER } from './processen.js';
import { klem, F, meng, INK, vlak, ovaal, zweef, doorzicht, pad } from '../tekenhulp.js';
Object.assign(PROCES, EIC);
const mid = (g, tx, x, y, s = 14, kl) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: s, kleur: kl });
const balk = (g, y, h) => g.vak(0, y, 460, h, 8, g.K.wash, null);
const as = (g, x, y, w, h, xt, yt, xs, ys) => { g.lijn([[x, y - h], [x, y], [x + w, y]], INK, 1.8); g.tekst(yt, x - 30, y - h - 9, { grootte: 13 }); g.tekst(xt, x + w, y + 32, { uitlijn: 'right', grootte: 13 }); xs.forEach(([f, t]) => { g.lijn([[x + f * w, y], [x + f * w, y + 4]], INK, 1.4); mid(g, t, x + f * w, y + 17, 12); }); ys.forEach(([f, t]) => { g.lijn([[x - 4, y - f * h], [x + w, y - f * h]], '#d9e1ec', 1.2); g.tekst(t, x - 7, y - f * h + 4, { uitlijn: 'right', grootte: 12, vet: false }); }); };

/* ---------- zelf een keten vouwen (tikbaar) ---------- */
const AX = i => 30 + i * 36.4, AY = 46;
export const raakAmino = (x, y) => { const i = Math.round((x - 30) / 36.4); return Math.abs(y - AY) < 24 && i >= 0 && i < M.N ? i : null; };
function vouwproef(g, S) {
  const s = S.hp || M.VOORBEELD, v = M.besteVouw(s), t = S.stil ? 9 : g.t, u = S.vraag ? 0 : F(t, .3, 2.2); g.kader(460, 404, () => {
    g.tekst(S.vraag ? 'keten van 12 aminozuren' : 'tik op een aminozuur om het te wisselen', 14, 18, { grootte: 14 }); g.lijn([[AX(0), AY], [AX(11), AY]], INK, 5); [...s].forEach((h, i) => { g.bol(AX(i), AY, 14, h === 'H' ? HF : HL, INK, 1.6); mid(g, String(i + 1), AX(i), AY + 5, 13, h === 'H' ? INK : '#fff'); });
    g.vak(0, 76, 460, 246, 10, WATER, null); if (S.vraag) mid(g, '?', 230, 220, 54); else { let w = v.w; if (!v.vorm) { const W = M.wandelingen(); w = W[Math.floor(t / 1.6) % 40 * 137 % W.length]; } const mx = w.map(p => p[0]), my = w.map(p => p[1]), cx = (Math.min(...mx) + Math.max(...mx)) / 2, cy = (Math.min(...my) + Math.max(...my)) / 2, d = Math.min(46, 400 / (Math.max(...mx) - Math.min(...mx) + 1), 226 / (Math.max(...my) - Math.min(...my) + 1)); const P = w.map(([x, y], i) => [meng(40 + i * 34.5, 230 + (x - cx) * d, u), meng(200, 200 + (y - cy) * d, u)]);
      if (v.vorm) doorzicht(g, F(t, 2, 2.8), () => M.contacten(w, s).forEach(([a, b]) => g.lijn([P[a], P[b]], '#c2352b', 5, [5, 5]))); g.lijn(P, INK, 6); P.forEach((p, i) => { g.bol(...p, 14, s[i] === 'H' ? HF : HL, INK, 1.6); mid(g, String(i + 1), p[0], p[1] + 5, 13, s[i] === 'H' ? INK : '#fff'); }); }
    balk(g, 332, 70); if (S.vraag) return g.tekst('Oranje: waterafstotend. Blauw: trekt water aan.', 14, 372, { grootte: 15 }); g.tekst(v.vorm ? `${v.n} ${v.n === 1 ? 'contact' : 'contacten'} tussen waterafstotende delen` : 'Geen vaste vorm', 14, 358, { grootte: 17, kleur: v.vorm ? '#2f7a2f' : g.K.rood }); g.tekst(!v.vorm ? 'De keten blijft steeds van vorm wisselen.' : v.aantal === 1 ? 'Dit is de enige beste vouwing.' : `Er zijn ${v.aantal} vouwingen die even goed zijn.`, 14, 383, { grootte: 14, vet: false }); });
}

/* ---------- warmte en pH ---------- */
function warmte(g, S) {
  const T = S.T ?? 37, pH = S.pH ?? 7, brug = !!S.brug, f = M.gevouwen(T, pH, brug), K = g.K; g.kader(460, 404, () => {
    g.vak(4, 30, 220, 266, 12, '#fbf6e4', '#8fa3bd', 3); const am = (T - 10) / 90 * 4; if (S.vraag) mid(g, '?', 114, 180, 54); else for (let i = 0; i < 8; i++) { const [zx, zy] = zweef(g.t * 3, i, am), dicht = (i + .5) / 8 < f; eiwit(g, 62 + (i % 2) * 104 + zx, 66 + Math.floor(i / 2) * 62 + zy, dicht ? 1 : .08, { t: g.t, los: 7, s: 1.15 }); }
    as(g, 278, 268, 168, 200, 'temperatuur (°C)', 'gevouwen (%)', [[0, '20'], [.375, '50'], [.75, '80'], [1, '100']], [[.5, '50'], [1, '100']]); if (!S.vraag || S.lijn) { const L = Array.from({ length: 41 }, (_, i) => [278 + i / 40 * 168, 268 - 200 * M.gevouwen(20 + i * 2, pH, brug)]); g.lijn(L, K.vak, 3.4); } if (!S.vraag) g.bol(278 + (T - 20) / 80 * 168, 268 - 200 * f, 7, K.rood, INK, 1.6);
    g.tekst(`${T} °C, pH ${String(pH).replace('.', ',')}`, 8, 20, { grootte: 15 }); balk(g, 318, 84); if (S.vraag) return g.tekst('Een voorbeeldeiwit in een bekerglas.', 14, 364, { grootte: 15 }); const p = Math.round(f * 100); g.tekst(`${p}% heeft nog de goede vorm`, 14, 347, { grootte: 18, kleur: p > 60 ? '#2f7a2f' : K.rood }); g.tekst(p > 90 ? 'De bindingen houden de vorm vast.' : p > 10 ? 'Een deel van de eiwitten is gedenatureerd.' : 'Bijna alles is gedenatureerd. De eiwitten werken niet meer.', 14, 374, { grootte: 14, vet: false, max: 436 }); });
}

/* ---------- de cel: onderdelen en adressen (tikbaar) ---------- */
export const ORG = { kern: ['celkern', 'Hier maakt de cel mRNA van een gen.', 22, 176, 44], er: ['ruw ER', 'Ribosomen maken hier eiwitten. In de binnenruimte vouwen de ketens.', 104, 176, 46], golgi: ['golgisysteem', 'Past eiwitten aan, sorteert ze en verpakt ze in blaasjes.', 246, 170, 44], lys: ['lysosoom', 'Een blaasje met verterende enzymen. Het ruimt oude delen op.', 330, 276, 30], mito: ['mitochondrium', 'Maakt ATP. De meeste eiwitten komen kant-en-klaar uit het grondplasma.', 340, 62, 40], mem: ['celmembraan', 'Bevat eiwitpoorten en receptoren. Blaasjes versmelten hiermee.', 424, 180, 22] };
export const raakOrgaan = (x, y) => { const q = Object.entries(ORG).map(([k, o]) => [k, k === 'mem' ? Math.abs(x - 424) : k === 'er' ? Math.max(Math.abs(x - 104) - 20, (Math.abs(y - 176) - 100)) : Math.hypot(x - o[2], y - o[3]) - o[4] + 14]).filter(q => q[1] < 18).sort((a, b) => a[1] - b[1])[0]; return y < 330 && q ? q[0] : null; };
const mito = (g, x, y) => { ovaal(g, x, y, 42, 23, '#e58a6d', '#8e3f2a', 2.2); g.lijn(Array.from({ length: 11 }, (_, i) => [x - 30 + i * 6, y + (i % 2 ? -12 : 12) * (1 - Math.abs(i - 5) / 8)]), '#fbd9c6', 3.4); };
const PADEN = { geen: [[196, 44], [230, 40], [262, 70], [300, 130], [340, 170]], er: [[140, 122], [106, 172]], kern: [[196, 44], [120, 36], [70, 70], [48, 120], [22, 176]], mito: [[196, 44], [240, 34], [280, 46], [308, 60], [340, 62]] };
function cel(g, S) {
  const t = S.stil ? 9 : g.t; g.kader(460, 404, () => { const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); celdeel(g); mito(g, 340, 62); if (S.org && !S.adres) { const [, , x, y, r] = ORG[S.org]; doorzicht(g, .5, () => S.org === 'mem' ? g.vak(414, 0, 20, 330, 4, '#ffc21a', null) : S.org === 'er' ? g.vak(62, 66, 84, 222, 30, '#ffc21a', null) : g.bol(x, y, r + 6, '#ffc21a', null)); }
    if (S.adres) { const er = S.adres === 'er', u = S.vraag ? 0 : er ? F(t, 2.8, 5) : F(t, 1.2, 4.4), [rx, ry] = er && !S.vraag ? pad([[196, 22], [172, 54], [148, 106]], F(t, .6, 2.6)) : [196, 22], [x, y] = S.vraag ? [196, 50] : pad(PADEN[S.adres], u), los = S.adres === 'mito' ? 1 - F(t, 4.2, 5.4) : 0; ovaal(g, rx, ry - 15, 22, 9, '#b7d3e6', INK, 1.6); ovaal(g, rx, ry, 26, 15, '#8fb8d6', INK, 1.6); if (!er || S.vraag || t > 2.8) eiwit(g, x, y, S.adres === 'mito' || S.adres === 'er' ? 1 - Math.max(los, S.adres === 'er' ? 1 - F(t, 4.2, 5.4) : 0) : 1, { s: .62, los: 9 }); if (S.adres !== 'geen') doorzicht(g, 1 - (S.adres === 'kern' ? 0 : F(t, 4.4, 5)), () => g.bol(x - 14, y - 12, 7, { er: '#f08a24', kern: '#8c6aa8', mito: '#e0457b' }[S.adres], INK, 1.4)); }
    c.restore(); g.vak(0, 0, 460, 330, 10, null, g.K.line, 2); balk(g, 338, 64); if (S.adres) { const L = M.ADRES[S.adres]; g.tekst(S.vraag ? 'Waar gaat dit eiwit heen?' : `${L.n[0].toUpperCase() + L.n.slice(1)} → ${L.doel}`, 14, 364, { grootte: 17 }); if (!S.vraag) g.tekst(L.zin, 14, 388, { grootte: 14, vet: false, max: 436 }); return; }
    if (S.vraag) return g.tekst('Welk onderdeel is geel?', 14, 376, { grootte: 16 }); if (!S.org) return g.tekst('Tik op een onderdeel van de cel.', 14, 376, { grootte: 16 }); g.tekst(ORG[S.org][0], 14, 362, { grootte: 18 }); g.tekst(ORG[S.org][1], 14, 386, { grootte: 13, vet: false, max: 438 }); });
}

/* ---------- gemerkte eiwitten volgen in de tijd ---------- */
export const PKL = ['#4a7fc0', '#e0952e', '#8a5cc0', '#c2352b'];
function volg(g, S) {
  const m = S.mist || '', T = S.tijd ?? 30, c = M.volg(T, m); g.kader(460, 404, () => { as(g, 44, 206, 400, 180, 'tijd na het merken (minuten)', 'gemerkte eiwitten (%)', [0, 30, 60, 90, 120].map(v => [v / 120, String(v)]), [[.5, '50'], [1, '100']]); if (!S.vraag || S.lijn) [0, 1, 2, 3].forEach(j => { g.lijn(Array.from({ length: 41 }, (_, i) => [44 + i * 10, 206 - 180 * M.volg(i * 3, m)[j] / 100]), PKL[j], 3.4); }); g.lijn([[44 + T / 120 * 400, 206], [44 + T / 120 * 400, 20]], INK, 1.6, [5, 4]);
    balk(g, 246, 156); g.tekst(S.vraag && !S.lijn ? 'na het merken' : `na ${T} minuten`, 14, 268, { grootte: 15 }); M.PLEK.forEach((p, j) => { const y = 280 + j * 30; g.bol(20, y + 10, 7, PKL[j], INK, 1.2); g.tekst(p, 34, y + 15, { grootte: 14 }); g.vak(142, y, 250, 20, 4, '#fff', '#c9d4e5', 1.2); if (S.vraag) { if (S.lijn) mid(g, '', 260, y + 15); else mid(g, '?', 262, y + 16, 16); return; } if (c[j] >= 1) g.vak(142, y, 2.5 * c[j], 20, 4, PKL[j], null); g.tekst(`${Math.round(c[j])}%`, 448, y + 15, { uitlijn: 'right', grootte: 14 }); }); });
}

/* ---------- aanmaak en afbraak ---------- */
function hoeveel(g, S) {
  const h = S.h ?? 4, stop = 30, N = t => t < stop ? M.aantal(t, 100, h) : M.rest(M.aantal(stop, 100, h), t - stop, h), mx = 1800, K = g.K; g.kader(460, 404, () => { as(g, 52, 250, 390, 214, 'tijd (uur)', 'aantal eiwitmoleculen', [0, 15, 30, 45, 60].map(v => [v / 60, String(v)]), [500, 1000, 1500].map(v => [v / mx, String(v)])); g.vak(52, 36, 195, 214, 0, 'rgba(120,190,130,.16)', null); mid(g, 'aanmaak aan', 150, 54, 13); mid(g, 'aanmaak uit', 344, 54, 13); if (!S.vraag) { g.lijn(Array.from({ length: 121 }, (_, i) => [52 + i * 3.25, 250 - 214 * N(i / 2) / mx]), K.vak, 3.6); const t = S.stil ? 30 : (g.t * 5) % 60; g.bol(52 + t * 6.5, 250 - 214 * N(t) / mx, 7, K.rood, INK, 1.5); }
    balk(g, 306, 96); g.tekst(`halveringstijd ${String(h).replace('.', ',')} uur`, 14, 332, { grootte: 18 }); if (S.vraag) return g.tekst('De cel maakt 100 moleculen per uur.', 14, 360, { grootte: 14, vet: false }); g.tekst(`Zonder stop blijft het bij ongeveer ${Math.round(M.evenwicht(100, h) / 10) * 10} moleculen.`, 14, 358, { grootte: 14, vet: false }); g.tekst(h <= 3 ? 'Kort levend: de cel kan snel bijsturen.' : h >= 9 ? 'Lang levend: veel voorraad, maar traag bij te sturen.' : 'Na de stop halveert het aantal steeds.', 14, 384, { grootte: 15 }); });
}

/* ---------- lading en pH ---------- */
function ladingbeeld(g, S) {
  const E = M.EIW[S.eiwit || 'midden'], pH = S.pH ?? 7, q = M.lading(E.a, pH), p = M.pI(E.a), K = g.K, stil = Math.abs(q) < .25, tek = q > 0 ? 1 : -1; g.kader(460, 404, () => { g.vak(30, 28, 400, 86, 8, '#e6e0f4', '#8a7fb0', 2); [[14, '+', '#c2352b'], [446, '−', '#1d4fd8']].forEach(([x, s, k]) => { g.bol(x, 71, 13, k, INK, 1.4); mid(g, s, x, 78, 19, '#fff'); }); g.tekst(`gel met pH ${String(pH).replace('.', ',')}`, 30, 18, { grootte: 14 }); g.tekst(E.n, 430, 18, { uitlijn: 'right', grootte: 14 });
    const u = S.vraag || stil ? 0 : klem((S.stil ? 2 : g.t % 5) / 3.4), x = 230 + tek * u * Math.min(165, 40 + Math.abs(q) * 14); g.bol(x, 71, 25, '#7fb6a6', INK, 2); mid(g, S.vraag ? '?' : stil ? '0' : `${tek > 0 ? '+' : '−'}${Math.round(Math.abs(q)) || '<1'}`, x, 78, 19); if (!S.vraag && !stil) g.pijl(x + tek * 32, 71, x + tek * 62, 71, INK, 3);
    as(g, 52, 292, 390, 142, 'pH', 'netto lading', [2, 4, 6, 8, 10, 12].map(v => [(v - 2) / 10, String(v)]), [[0, '−20'], [.5, '0'], [1, '+20']]); const Y = v => 221 - v * 3.55; g.lijn([[52, 221], [442, 221]], INK, 1.4); if (!S.vraag || S.lijn) { g.lijn(Array.from({ length: 51 }, (_, i) => [52 + i * 7.8, Y(M.lading(E.a, 2 + i * .2))]), K.vak, 3.4); } if (!S.vraag) { g.bol(52 + (pH - 2) * 39, Y(q), 7, K.rood, INK, 1.5); g.lijn([[52 + (p - 2) * 39, 154], [52 + (p - 2) * 39, 288]], '#6d28d9', 2, [5, 4]); }
    balk(g, 336, 66); if (S.vraag) return g.tekst('Naar welke pool gaat dit eiwit?', 14, 374, { grootte: 15 }); g.tekst(stil ? 'Het eiwit blijft liggen' : `Het eiwit is ${tek > 0 ? 'positief' : 'negatief'} en gaat naar de ${tek > 0 ? 'min' : 'plus'}pool`, 14, 362, { grootte: 16 }); g.tekst(`Iso-elektrisch punt: pH ${p.toFixed(1).replace('.', ',')} (paarse stippellijn)`, 14, 386, { grootte: 14, vet: false }); });
}

/* ---------- 2D-gel aflezen (tikbaar) ---------- */
const VX = p => 56 + (p - 3) / 7.5 * 390, VY = m => 34 + M.diep(m) * 250;
export const raakVlek = (x, y) => { const q = M.VLEK.map(v => [v[0], Math.hypot(VX(v[1]) - x, VY(v[2]) - y)]).sort((a, b) => a[1] - b[1])[0]; return q[1] < 26 ? q[0] : null; };
function gelvlek(g, S) {
  const z = S.monster === 'ziek', K = g.K; g.kader(460, 404, () => { g.vak(56, 22, 390, 278, 6, '#ebe6f7', '#8a7fb0', 2); [4, 5, 6, 7, 8, 9, 10].forEach(p => mid(g, String(p), VX(p), 318, 13)); mid(g, 'iso-elektrisch punt (pH)', 250, 334, 13); [100, 70, 50, 30, 20, 15].forEach(m => { g.lijn([[56, VY(m)], [446, VY(m)]], '#d8d0ec', 1.2); g.tekst(String(m), 50, VY(m) + 4, { uitlijn: 'right', grootte: 13, vet: false }); }); g.tekst('massa (kDa)', 2, 16, { grootte: 13 }); g.tekst(z ? 'monster van een zieke cel' : 'monster van een gezonde cel', 446, 16, { uitlijn: 'right', grootte: 14, kleur: z ? K.rood : '#2f7a2f' });
    M.VLEK.forEach(([n, p, m, a, b]) => { const v = z ? b : a; if (S.vlek === n) g.bol(VX(p), VY(m), 23, 'rgba(255,194,26,.55)', '#c99a06', 2.4); if (v) ovaal(g, VX(p), VY(m), 8 + v * 3.4, 4 + v * 2, '#4b2e83', null); if (!S.vraag || S.namen) g.tekst(n, VX(p) + 24, VY(m) + 5, { grootte: 14 }); });
    balk(g, 344, 58); if (S.vraag) return g.tekst('Een grotere vlek betekent: meer eiwit.', 14, 379, { grootte: 15 }); const v = M.VLEK.find(q => q[0] === S.vlek); if (!v) return g.tekst('Tik op een vlek.', 14, 379, { grootte: 16 }); g.tekst(`Eiwit ${v[0]}: ${v[2]} kDa, iso-elektrisch punt ${String(v[1]).replace('.', ',')}`, 14, 368, { grootte: 16 }); g.tekst(v[3] === v[4] ? 'Evenveel in gezonde en zieke cellen.' : v[4] > v[3] ? 'Meer in zieke cellen.' : 'Ontbreekt in zieke cellen.', 14, 391, { grootte: 14, vet: false }); });
}

export const SCENES = { vouwproef, warmte, cel, volg, hoeveel, lading: ladingbeeld, gelvlek, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
