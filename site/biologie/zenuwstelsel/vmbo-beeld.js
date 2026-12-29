/* Zenuwstelsel en reflexen, vmbo – de beelden (canvas). Processen en hersenen komen uit beeld.js. */
import * as M from './vmbo-model.js';
import { SCENES as VWO, raakGebied } from './beeld.js';
import { SCENES as CEL } from '../zenuwcellen/beeld.js';
import { PROCES, proces } from '../processen.js';
import { variant } from '../niveaukeuze.js';
import { SENS, MOT, SCH, HUID, zenuw, impuls, brein, cellijf } from './processen.js';
import { meng, INK, ovaal, vlak, label, doorzicht, rond, maat } from '../tekenhulp.js';

Object.assign(PROCES, {
  v_trek: variant(PROCES.trek, [[0, 'Je raakt een hete pan aan. Zintuigen in je huid maken impulsen.'], [1.6, 'Een gevoelszenuwcel brengt de impulsen naar je ruggenmerg.'], [5, 'Een schakelcel geeft ze door aan een bewegingszenuwcel.'], [6.4, 'Je armspier trekt samen. Je hand gaat van de pan af.'], [10.4, 'Andere impulsen gaan naar je hersenen. Nu pas voel je pijn.']], { biceps: 'armspier' }),
  v_knie: variant(PROCES.knie, [[0, 'Een tik op de kniepees rekt de spier in je bovenbeen een beetje uit.'], [3.2, 'Zintuigen in de spier merken dat. Er gaan impulsen naar je ruggenmerg.'], [6.8, 'Daar gaan de impulsen meteen naar een bewegingszenuwcel.'], [9.8, 'Een schakelcel zorgt dat de spier aan de achterkant ontspannen blijft.'], [12.6, 'De strekspier trekt samen. Je onderbeen schiet omhoog.'], [15.8, 'Ook je hersenen krijgen bericht. Jij merkt het pas daarna.']], { spierspoeltje: 'zintuig', spierspoeltjes: 'zintuigen', 'schakelcel remt': 'schakelcel' }),
  v_baan: variant(PROCES.baan, [[0, 'Je linkerhersenhelft geeft de opdracht: knijp met je rechterhand.'], [2.8, 'In de hersenstam gaat de weg naar de andere kant.'], [5, 'Via het ruggenmerg en een zenuw komen de impulsen bij je hand. Je knijpt.'], [10.2, 'Iets raakt je rechterhand. Die impulsen gaan omhoog en steken ook over.'], [14.4, 'Je linkerhersenhelft voelt dus je rechterhand.']], { 'motorische schors': 'bewegingscentrum', 'sensorische schors': 'gevoelscentrum' })
});
const balk = (g, kop, zin) => { g.vak(0, 336, 460, 68, 8, g.K.wash, null); g.tekst(kop, 12, 359, { grootte: 18, kleur: g.K.vak }); g.tekst(zin, 12, 381, { grootte: 14, vet: false, max: 436 }); };
const inRand = (g, fn) => { const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); fn(); c.restore(); g.vak(0, 0, 460, 330, 10, null, g.K.line, 2); };

/* ---------- het hele zenuwstelsel in een lichaam ---------- */
export const lijf = (g, X = 200) => { const L = (P, w) => { g.lijn(P, INK, w + 4); g.lijn(P, HUID, w); }; [-1, 1].forEach(s => { L([[X + s * 38, 100], [X + s * 62, 158], [X + s * 78, 216]], 18); L([[X + s * 19, 206], [X + s * 24, 270], [X + s * 26, 316]], 24); }); g.vak(X - 43, 84, 86, 134, 26, HUID, INK, 2.4); g.vak(X - 13, 70, 26, 22, 4, HUID, null); ovaal(g, X, 42, 36, 40, HUID, INK, 2.4); };
const X = 200;
const TAK = s => [rond([[X, 100], [X + s * 34, 106], [X + s * 60, 158], [X + s * 77, 214]]), rond([[X, 190], [X + s * 14, 206], [X + s * 23, 268], [X + s * 25, 314]]), [[X, 122], [X + s * 34, 134]], [[X, 146], [X + s * 34, 158]], [[X, 168], [X + s * 32, 182]]];
/** Heenweg (voelen in de hand) en terugweg (bewegen van het been). */
const HEEN = rond([[X + 77, 214], [X + 60, 158], [X + 34, 106], [X + 3, 100], [X + 2, 70], [X, 36]]), TERUG = rond([[X, 36], [X - 2, 70], [X - 3, 130], [X - 3, 190], [X - 14, 206], [X - 23, 268], [X - 25, 314]]);
function stelsel(g, S) {
  const t = S.stil ? 3 : g.t, d = S.deel, aan = k => !d || d === k || (d === 'centraal' && M.DEEL[k].c), w = k => aan(k) ? 1 : .22, puls = S.stil ? .7 : .6 + .3 * Math.sin(g.t * 3); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f3ee'); lijf(g);
      doorzicht(g, w('zenuwen'), () => [-1, 1].forEach(s => TAK(s).forEach(P => zenuw(g, P, SENS, 4))));
      doorzicht(g, w('merg'), () => { if (d && aan('merg')) doorzicht(g, puls, () => g.lijn([[X, 74], [X, 194]], '#ffc21a', 20)); g.lijn([[X, 62], [X, 194]], '#a58a55', 11); g.lijn([[X, 62], [X, 194]], '#fbeccb', 8); });
      doorzicht(g, w('hersenen'), () => { if (d && aan('hersenen')) doorzicht(g, puls, () => ovaal(g, X, 32, 38, 32, '#ffc21a', null)); ovaal(g, X, 32, 28, 23, '#f1c9c0', '#a5685a', 2.2); g.lijn([[X, 10], [X, 54]], '#a5685a', 1.6); [-1, 1].forEach(s => g.lijn(rond([[X + s * 6, 20], [X + s * 16, 26], [X + s * 10, 36], [X + s * 20, 42]]), '#a5685a', 1.6)); });
      if (S.weg && !S.vraag) { const u = t % 8, m1 = maat(HEEN), m2 = maat(TERUG); g.lijn(rond([[X + 118, 198], [X + 100, 208], [X + 88, 216]]), '#e2872b', 4); if (u < 1) g.bol(X + 82, 216, 8 + 10 * u, `rgba(255,194,26,${1 - u})`, null); for (let i = 0; i < 4; i++) { impuls(g, m1, (u - .6 - i * .28) / 2, 7); impuls(g, m2, (u - 4 - i * .28) / 2, 7); } if (u > 2.6 && u < 4.6) doorzicht(g, .6, () => ovaal(g, X, 32, 34, 28, '#ffc21a', null)); const st = u < 3 ? 0 : u < 4.4 ? 1 : 2; [['1', 'Iets kriebelt aan je hand. Impulsen gaan naar je hersenen.'], ['2', 'Je hersenen verwerken de informatie.'], ['3', 'Impulsen gaan naar spieren in je been. Je loopt weg.']].forEach(([n, z], i) => { const y = 60 + i * 88, a = S.stil || i === st; g.bol(326, y, 13, a ? g.K.vak : '#c9d4e5', null); g.tekst(n, 326, y + 5, { uitlijn: 'center', grootte: 15, kleur: a ? '#fff' : INK }); g.tekst(z, 346, y + 5, { grootte: 13.5, max: 106, vet: a }); }); }
      else if (!S.vraag) { if (aan('hersenen')) label(g, 'hersenen', 330, 34, X + 28, 30); if (aan('merg')) label(g, 'ruggenmerg', 338, 132, X + 5, 128); if (aan('zenuwen')) label(g, 'zenuwen', 334, 260, X + 24, 272); }
      if (S.vraag && d) g.tekst('?', 360, 180, { uitlijn: 'center', grootte: 60, kleur: g.K.soft });
    });
    if (S.vraag) return; if (S.weg) return balk(g, 'Naar binnen en naar buiten', 'Je zenuwstelsel verbindt je zintuigen met je spieren.'); if (d === 'centraal') return balk(g, 'centraal zenuwstelsel', 'Hersenen, hersenstam en ruggenmerg samen.'); d ? balk(g, M.DEEL[d].n, M.DEEL[d].doet) : balk(g, 'Het zenuwstelsel', 'Het centrale zenuwstelsel (hersenen en ruggenmerg) en de zenuwen.');
  });
}
/* ---------- grote hersenen, kleine hersenen, hersenstam ---------- */
const GROOT = rond([[8, 165], [8, 130], [22, 85], [58, 45], [112, 18], [180, 6], [250, 6], [322, 26], [372, 62], [406, 110], [424, 160], [424, 205], [404, 232], [350, 238], [290, 246], [230, 266], [172, 276], [132, 266], [120, 240], [100, 230], [60, 234], [26, 212], [8, 165]]), VLEK = { klein: [344, 252, 66, 36, -.12], stam: [262, 288, 19, 42, .06] };
export const raakHersen = (x, y) => { const k = raakGebied(x - 12, y - 2, 'buiten'); return k === 'klein' || k === 'stam' ? k : ((x - 200) / 195) ** 2 + ((y - 130) / 130) ** 2 < 1 ? 'groot' : undefined; };
function hersenen(g, S) {
  if (S.centrum) return VWO.hersenen(centrumG(g), { ...S, aanzicht: 'buiten', gebied: S.centrum });
  const s = S.deel, a = S.stil ? .5 : .4 + .2 * Math.sin(g.t * 3); g.kader(460, 404, () => {
    inRand(g, () => { g.ctx.save(); g.ctx.translate(12, 2); brein(g); const kl = k => s === k ? `rgba(255,186,20,${a})` : 'rgba(40,90,170,.18)'; if (!s || s === 'groot') { const c = g.ctx; c.beginPath(); GROOT.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.fillStyle = kl('groot'); c.fill(); } Object.entries(VLEK).forEach(([k, [x, y, p, q, h]]) => { if (!s || s === k) ovaal(g, x, y, p, q, kl(k), s === k ? '#a55a00' : '#1d4f8f', s === k ? 3 : 1.6, h); }); g.ctx.restore();
      if (S.letters) [['groot', 190, 110], ['klein', 362, 256], ['stam', 274, 296]].forEach(([k, x, y]) => { const i = S.letters.indexOf(k); if (i < 0) return; g.bol(x, y, 13, '#fff', INK, 2); g.tekst('ABC'[i], x, y + 5.5, { uitlijn: 'center', grootte: 15 }); }); else if (!S.vraag) { if (!s || s === 'groot') label(g, 'grote hersenen', 200, 122); if (!s || s === 'klein') label(g, 'kleine hersenen', 392, 316, 372, 282); if (!s || s === 'stam') label(g, 'hersenstam', 190, 316, 266, 300); } g.tekst('voorkant', 8, 322, { grootte: 13, kleur: g.K.soft });
    });
    if (S.vraag || S.letters) return; s ? balk(g, M.HERSEN[s].n, M.HERSEN[s].doet) : g.tekst('Tik op een deel', 230, 372, { uitlijn: 'center', grootte: 16, kleur: g.K.soft });
  });
}
/* Zelfde beeld als op vwo, met de namen van het vmbo. */
import { GEBIED } from './model.js';
const NAAM = Object.fromEntries(Object.entries(M.CENTRUM).flatMap(([k, v]) => [[GEBIED[k].n, v.n], [GEBIED[k].doet, v.doet]]));
const centrumG = g => { const G = Object.create(g); G.tekst = (w, ...r) => g.tekst(NAAM[w] ?? w, ...r); G.kader = (w, h, fn) => { g.kader(w, h, () => { G.W = g.W; G.H = g.H; fn(); }); }; return G; };
/* ---------- een zenuwcel en drie soorten ---------- */
const DEELTEKST = { cellichaam: 'cellichaam', dendriet: 'korte uitlopers', axon: 'lange uitloper', kern: 'celkern' };
const metNaam = (g, map) => { const G = Object.create(g); G.tekst = (w, ...r) => { const n = map[w] ?? w; if (n !== '') g.tekst(n, ...r); }; G.kader = (w, h, fn) => g.kader(w, h, () => { G.W = g.W; G.H = g.H; fn(); }); return G; };
const cel = (g, S) => { g.kader(460, 404, () => { const c = g.ctx; c.save(); c.translate(0, 26); const H = g.H; g.H = 330; const G = metNaam(g, {}); G.kader = (w, h, fn) => fn(); CEL.neuron(G, { ...S, namen: false, nummers: false, deel: undefined, impuls: !S.vraag }); g.H = H; const N = { dendriet: [66, 30, 58, 112], cellichaam: [66, 312, 104, 198], kern: [176, 72, 122, 168], axon: [290, 116, 280, 172], eind: [398, 316, 430, 240] }; if (!S.vraag) Object.entries({ ...DEELTEKST, eind: 'uiteinden' }).forEach(([k, n]) => label(g, n, ...N[k], { grootte: 16 })); else if (S.deel) { const [x, y] = N[S.deel]; g.lijn([[x, y - 4], N[S.deel].slice(2)], INK, 2); g.bol(x, y - 6, 15, '#fff', INK, 2); g.tekst('?', x, y, { uitlijn: 'center', grootte: 17 }); } c.restore(); }); };
const KL = { s: SENS, k: SCH, m: MOT };
function drie(g, S) {
  const t = S.stil ? 4 : g.t, u = S.vraag ? 0 : t % 7; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f3ee'); g.vak(286, 14, 160, 300, 60, '#fbeccb', '#a58a55', 3); g.tekst('ruggenmerg', 366, 40, { uitlijn: 'center', grootte: 14 }); g.vak(12, 60, 56, 34, 8, '#f3cdb0', '#a5683a', 2); g.tekst('huid', 40, 82, { uitlijn: 'center', grootte: 14 }); g.vak(12, 230, 62, 40, 18, '#d8665c', '#8e3b36', 2.4); g.tekst('spier', 43, 255, { uitlijn: 'center', grootte: 14, kleur: '#fff' });
      const A = rond([[70, 78], [150, 78], [230, 78], [330, 104]]), B = rond([[342, 112], [388, 160], [352, 216]]), C = rond([[340, 226], [250, 250], [160, 250], [76, 250]]), w = k => !S.deel || S.deel === k ? 1 : .25;
      doorzicht(g, w('s'), () => { zenuw(g, A, KL.s, 7); g.lijn([[232, 80], [232, 56]], KL.s, 5); cellijf(g, 232, 48, KL.s, 13); }); doorzicht(g, w('k'), () => { zenuw(g, B, KL.k, 7); cellijf(g, 384, 160, KL.k, 13); }); doorzicht(g, w('m'), () => { zenuw(g, C, KL.m, 7); cellijf(g, 336, 226, KL.m, 13); });
      for (let i = 0; i < 3; i++) { impuls(g, maat(A), (u - .3 - i * .35) / 2, 8); impuls(g, maat(B), (u - 2.4 - i * .35) / 1.2, 8); impuls(g, maat(C), (u - 3.7 - i * .35) / 2, 8); }
      [['s', 150, 118], ['k', 372, 290], ['m', 176, 290]].forEach(([k, x, y], i) => { if (S.vraag) { g.bol(x, y - 5, 14, '#fff', INK, 2); g.tekst('ABC'[i], x, y, { uitlijn: 'center', grootte: 15 }); } else if (!S.deel || S.deel === k) label(g, M.CEL[k].n, x, y, undefined, undefined, { kleur: KL[k], grootte: 15 }); });
    });
    if (S.vraag) return; S.deel ? balk(g, M.CEL[S.deel].n, M.CEL[S.deel].doet) : balk(g, 'Drie soorten zenuwcellen', 'Samen geven ze een signaal door van een zintuig naar een spier.');
  });
}
/* ---------- drie soorten zenuwen (dwars doorgesneden) ---------- */
export const ZENUW = { gevoel: { n: 'gevoelszenuw', doet: 'Alleen uitlopers van gevoelszenuwcellen. Voorbeeld: de oogzenuw.' }, beweging: { n: 'bewegingszenuw', doet: 'Alleen uitlopers van bewegingszenuwcellen. Voorbeeld: de zenuw naar je oogspieren.' }, gemengd: { n: 'gemengde zenuw', doet: 'Uitlopers van beide soorten. Voorbeeld: de zenuw naar je arm.' } };
function bundel(g, S) {
  const t = S.stil ? 1 : g.t, soort = S.soort || 'gemengd'; g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#f6f3ee'); g.vak(-20, 60, 500, 210, 105, '#f4dfc0', '#a58a55', 4); for (let i = 0; i < 7; i++) { const y = 84 + i * 27, s = soort === 'gevoel' || (soort === 'gemengd' && i % 2 === 0), kl = s ? SENS : MOT; g.lijn([[-10, y], [470, y]], '#fff', 17); g.lijn([[-10, y], [470, y]], kl, 8); for (let k = 0; k < 3; k++) { const f = (t * .22 + k / 3 + i * .13) % 1, x = s ? meng(-10, 470, f) : meng(470, -10, f); g.bol(x, y, 7, '#ffc21a', INK, 1.4); } } if (soort !== 'beweging') g.pijl(150, 34, 310, 34, SENS, 4); if (soort !== 'gevoel') g.pijl(310, 296, 150, 296, MOT, 4); if (!S.vraag) { if (soort !== 'beweging') g.tekst('naar het ruggenmerg of de hersenen', 230, 22, { uitlijn: 'center', grootte: 14, kleur: SENS }); if (soort !== 'gevoel') g.tekst('naar de spieren', 230, 320, { uitlijn: 'center', grootte: 14, kleur: MOT }); } });
    if (S.vraag) return g.tekst('links: zintuigen en spieren · rechts: ruggenmerg', 230, 366, { uitlijn: 'center', grootte: 15 }); balk(g, ZENUW[soort].n, ZENUW[soort].doet);
  });
}
/* ---------- reflex tegen bewuste reactie ---------- */
function wedstrijd(g, S) {
  const t = S.stil ? 9 : g.t, u = Math.min(1, (t % 9) / 6), ms = u * 240; g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#fbf6ec'); g.tekst('tijd sinds de prikkel', 230, 28, { uitlijn: 'center', grootte: 15 }); if (!S.vraag) g.tekst(`${Math.round(ms)} ms`, 230, 58, { uitlijn: 'center', grootte: 24, kleur: g.K.vak }); [['reflex', 'huid → ruggenmerg → spier', M.WEG.reflex.t, 104], ['bewuste reactie', 'oog → hersenen → ruggenmerg → spier', M.WEG.bewust.t, 206]].forEach(([n, weg, T, y]) => { g.tekst(n, 20, y, { grootte: 17 }); g.tekst(weg, 20, y + 20, { grootte: 13.5, vet: false }); g.vak(20, y + 32, 420, 28, 8, '#fff', g.K.line, 2); if (S.vraag) return; const f = Math.min(1, ms / T), w = 420 * T / 240; g.vak(20, y + 32, Math.max(4, w * f), 28, 8, f >= 1 ? '#f4b03c' : '#ffe2a3', INK, 1.6); if (f >= 1) g.tekst(`${Math.round(T)} ms: spier beweegt`, T < 100 ? 26 + w + 6 : 34, y + 52, { grootte: 14 }); }); g.tekst('0', 20, 292, { grootte: 13 }); g.tekst('240 ms', 440, 292, { uitlijn: 'right', grootte: 13 }); });
    if (!S.vraag) balk(g, 'Een reflex is veel sneller', 'De weg is korter en er zijn minder zenuwcellen bij nodig. 1000 ms is 1 seconde.');
  });
}
export const SCENES = { stelsel, hersenen, cel, drie, bundel, wedstrijd, reflex: VWO.reflex, uitval: VWO.uitval, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
