/* Twee bakjes met een ladingsteller — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Twee halfcellen met een draad ertussen. Zonder zoutbrug lopen de ladingstellers op en stopt de stroom.
   Met zoutbrug schuiven er ionen bij en gaan de tellers steeds terug naar 0.

   Gebruik, in uitleghulp.js van dit lab:
     import { brugAnimatie } from './zoutbrug.js';
     brugAnimatie('alleen-draad', { brug: false, links: { metaal: 'nikkel', ion: 'Ni²⁺' }, rechts: { metaal: 'koper', ion: 'Cu²⁺' } });
   en in de hulptekst: <div data-uh-anim="alleen-draad"></div>
   De tellers worden nergens ingevuld: ze zijn de som van de ladingen van de getekende ionen.

   Geen DOM: `ronden`, `toestand`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/zoutbrug.test.mjs */
const INKT = '#16233b', ELEKTRON = '#c2410c', KLEUR = { L: '#cfe0ff', R: '#ffdccb', neg: '#d5f0d0', plus: '#ece3ff' };
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
export const STANDAARD = { brug: true, links: { metaal: 'cadmium', ion: 'Cd²⁺' }, rechts: { metaal: 'kobalt', ion: 'Co²⁺' }, plus: 'Na⁺', min: 'SO₄²⁻' };
/** De ladingen: elk metaalion 2+, het negatieve ion 2−, het positieve ion uit de zoutbrug 1+. */
export const LADING = { metaal: 2, min: -2, plus: 1 };
/** Wat er vooraf in de bakjes zit (evenveel plus als min) en hoeveel formule-eenheden zout de brug bevat. */
export const BEGIN = { L: { metaal: 1, min: 1 }, R: { metaal: 3, min: 3 }, brug: 3 };

/** Het draaiboek: wanneer een atoom reageert (twee elektronen door de draad), wanneer de
    ionen uit de brug volgen en wanneer de volgende zin komt. De stilstaande beelden (0, 1/3, 2/3 en 1) vallen elk in hun eigen zin. */
export const ronden = brug => brug
  ? { over: [[.07, .3], [.72, .86]], bij: [[.38, .56], [.78, .95]], zin: [.3, .56, .72] }
  : { over: [[.05, .26], [.49, .57], [.57, .65]], bij: [], terug: [.74, .95], zin: [.26, .48, .72] };
const VERTREK = .15, AANKOMST = .85;   // deel van een ronde waarop links het ion loskomt en rechts het ion verdwijnt
const maak = inst => ({ ...STANDAARD, ...inst });

/** Wat er op tijdstip t te zien is. De ladingen zijn sommen over de ionen in de oplossing. */
export function toestand(t, inst) {
  const m = maak(inst), P = ronden(m.brug), over = P.over.map(([a, b]) => deel(t, a, b)), bij = P.bij.map(([a, b]) => deel(t, a, b));
  const op = over.filter(u => u >= VERTREK).length, neer = over.filter(u => u >= AANKOMST).length, binnen = bij.filter(u => u >= 1).length;
  const L = { metaal: BEGIN.L.metaal + op, min: BEGIN.L.min + binnen, plus: 0 }, R = { metaal: BEGIN.R.metaal - neer, min: BEGIN.R.min, plus: 2 * binnen };
  const som = b => b.metaal * LADING.metaal + b.min * LADING.min + b.plus * LADING.plus, terug = P.terug ? deel(t, ...P.terug) : 0;
  const gestopt = !m.brug && over.every(u => u >= 1);
  return { fase: P.zin.filter(g => t >= g).length, over, bij, op, neer, binnen, L, R, lading: { L: som(L), R: som(R) }, terug, gestopt, stroom: over[0] > 0 && !gestopt };
}
/** Een lading zoals scheikundigen hem schrijven: 0, 2+ of 6−. */
export const alsLading = q => q === 0 ? '0' : `${Math.abs(q)}${q > 0 ? '+' : '−'}`;

/** De vier vaste zinnen, één per fase. De ladingen komen uit het model. */
export function teksten(inst) {
  const m = maak(inst), q = [0, 1 / 3, 2 / 3, 1].map(t => toestand(t, inst).lading), n = toestand(2 / 3, inst).op;
  if (m.brug) return [
    `Beide oplossingen zijn neutraal: de lading is ${alsLading(q[0].L)}. Dan reageert er een atoom ${m.links.metaal}.`,
    `Er gaan 2 elektronen door de draad. Links komt er ${m.links.ion} bij: de lading is daar nu ${alsLading(q[1].L)}. Rechts verdwijnt er ${m.rechts.ion}: daar is de lading ${alsLading(q[1].R)}.`,
    `De zoutbrug vult aan. ${m.min} gaat naar links en ${m.plus} gaat naar rechts. Beide ladingen zijn weer ${alsLading(q[2].L)}. In het echt gebeurt dit tegelijk met de elektronen.`,
    `Er kan dus een volgend atoom reageren, en daarna nog een. De kring is gesloten: de stroom blijft lopen.`
  ];
  return [
    `Er is een draad, maar geen zoutbrug. Beide oplossingen zijn neutraal: de lading is ${alsLading(q[0].L)}. Dan reageert er een atoom ${m.links.metaal}.`,
    `Er gaan 2 elektronen door de draad. Links is de lading nu ${alsLading(q[1].L)}, rechts ${alsLading(q[1].R)}. Er komt niets bij om dat te herstellen.`,
    `Er reageren nog ${n - 1} atomen. Dan is de lading links ${alsLading(q[2].L)} en rechts ${alsLading(q[2].R)}. In het echt is een onmeetbaar klein beetje al genoeg.`,
    `De positieve oplossing trekt het volgende elektron terug. De negatieve oplossing duwt het weg. De stroom stopt.`
  ];
}

/* De tekening (viewBox 360 × 296). */
const W = 360, BAK = { L: 12, R: 198 }, BB = 150, TOP = 108, BODEM = 222, DRAAD = 48, ELX = { L: 32, R: 328 }, BRUG = { l: 140, r: 220, y: 86, eind: 158 };
const spiegel = x => W - x, PLEK = [[62, 190], [88, 164], [114, 190], [62, 138], [88, 206], [114, 164], [62, 164], [88, 138], [114, 138], [140, 190]];
const positief = (x, y, kleur, tekst) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11.5" fill="${kleur}" stroke="${INKT}" stroke-width="1.4"/><text x="${f1(x)}" y="${f1(y + 5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">${tekst}</text>`;
const negatief = (x, y) => `<rect x="${f1(x - 11.5)}" y="${f1(y - 9.5)}" width="23" height="19" rx="3" fill="${KLEUR.neg}" stroke="${INKT}" stroke-width="1.4"/><text x="${f1(x)}" y="${f1(y + 5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">2−</text>`;
const plusje = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="7.5" fill="${KLEUR.plus}" stroke="${INKT}" stroke-width="1.4"/><text x="${f1(x)}" y="${f1(y + 4.7)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">+</text>`;
/* een punt op een gebroken lijn, op afstand s vanaf het begin */
function langs(punten, s) {
  for (let i = 1; i < punten.length; i++) { const [a, b] = [punten[i - 1], punten[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= d || i === punten.length - 1) { const k = Math.min(1, s / d); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } s -= d; }
}
const lengte = p => p.slice(1).reduce((s, b, i) => s + Math.hypot(b[0] - p[i][0], b[1] - p[i][1]), 0);
const DRAADLIJN = [[ELX.L, 118], [ELX.L, DRAAD], [ELX.R, DRAAD], [ELX.R, 118]];
const BUIS = [[BRUG.l, BRUG.eind - 14], [BRUG.l, BRUG.y], [BRUG.r, BRUG.y], [BRUG.r, BRUG.eind - 14]];
const BUISLENGTE = lengte(BUIS);
/* De zoutbrug bevat de ionen door elkaar: per SO₄²⁻ twee Na⁺. VERLAAT: welke ionen er per ronde uit gaan (één negatief, twee positief). */
const INHOUD = ['min', 'plus', 'min', 'plus', 'plus', 'min', 'plus', 'plus', 'plus'], VERLAAT = [[0, 8, 7], [2, 6, 4]];
function plekInBrug(weg) {
  const over = INHOUD.map((soort, i) => [soort, i]).filter(([, i]) => !weg.has(i)), breed = soort => soort === 'min' ? 26 : 18, som = over.reduce((a, [soort]) => a + breed(soort), 0), tussen = (BUISLENGTE + 10 - som) / over.length, uit = {};
  let x = -5; for (const [soort, i] of over) { const b = breed(soort) + tussen; uit[i] = Math.max(0, x + b / 2); x += b; }
  return uit;
}
const g = (naam, inhoud) => `<g data-ion="${naam}">${inhoud}</g>`;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst);
  let s = `<svg viewBox="0 0 ${W} 302" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><text x="12" y="20" font-size="17" font-weight="700" fill="${INKT}">${m.brug ? 'Draad én zoutbrug' : 'Alleen een draad'}</text>`;
  s += `<text x="348" y="20" font-size="14" text-anchor="end" fill="${INKT}" data-stroom="${S.stroom ? 1 : 0}">${S.gestopt ? 'de stroom stopt' : S.stroom ? 'er loopt stroom' : ''}</text>`;
  /* draad met lampje */
  s += `<path d="M${ELX.L} 72V${DRAAD}H${ELX.R}V72" fill="none" stroke="${INKT}" stroke-width="3"/>`;
  s += `<circle cx="180" cy="${DRAAD}" r="13" fill="${S.stroom ? '#ffe27a' : '#fff'}" stroke="${INKT}" stroke-width="2"/><path d="M171 ${DRAAD - 9}l18 18M189 ${DRAAD - 9}l-18 18" stroke="${INKT}" stroke-width="1.6"/>`;
  /* bakjes en elektroden: links wordt dunner, rechts dikker */
  for (const k of ['L', 'R']) {
    const x = BAK[k], d = 16 + (k === 'L' ? -1.6 * S.op : 1.6 * S.neer);
    s += `<path d="M${x} ${TOP + 10}H${x + BB}V${BODEM - 6}q0 6 -6 6H${x + 6}q-6 0 -6 -6z" fill="#eaf4fb"/><rect x="${f1(ELX[k] - d / 2)}" y="68" width="${f1(d)}" height="${BODEM - 86}" fill="${k === 'L' ? '#b9c0cc' : '#d9a37c'}" stroke="${INKT}" stroke-width="1.8"/>`;
    s += `<path d="M${x} ${TOP}V${BODEM - 6}q0 6 6 6H${x + BB - 6}q6 0 6 -6V${TOP}" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
  }
  /* de zoutbrug met zijn ionen */
  if (m.brug) {
    const buis = `M${BRUG.l} ${BRUG.eind}V${BRUG.y}H${BRUG.r}V${BRUG.eind}`;
    s += `<path d="${buis}" fill="none" stroke="${INKT}" stroke-width="35" stroke-linejoin="round"/><path d="${buis}" fill="none" stroke="#fdf6dc" stroke-width="31" stroke-linejoin="round"/>`;
  }
  const inBrug = [], uitBrug = [];
  if (m.brug) {
    const heen = [...BUIS].reverse(), weg = n => new Set(VERLAAT.slice(0, n).flat()), bezig = S.bij.findIndex(u => u > 0 && u < 1), voor = plekInBrug(weg(S.binnen)), na = bezig < 0 ? voor : plekInBrug(weg(S.binnen + 1)), v = bezig < 0 ? 0 : glad(S.bij[bezig]);
    INHOUD.forEach((soort, i) => {
      if (voor[i] === undefined) return;
      const teken = soort === 'min' ? negatief : plusje;
      if (na[i] !== undefined) { inBrug.push(g(soort, teken(...langs(BUIS, voor[i] + (na[i] - voor[i]) * v)))); return; }
      /* dit ion verlaat de brug: door de buis naar de mond en dan naar zijn plek in het bakje */
      const links = soort === 'min', route = links ? heen : BUIS, s0 = links ? BUISLENGTE - voor[i] : voor[i], rest = BUISLENGTE - s0;
      const mond = [links ? BRUG.l : BRUG.r, BRUG.eind + 6], doel = links ? PLEK[2 * bezig + 3] : plusPlek(2 * bezig + VERLAAT[bezig].indexOf(i) - 1), los = [route.at(-1), mond, doel], d = (rest + lengte(los)) * v;
      uitBrug.push(g(soort, teken(...(d < rest ? langs(route, s0 + d) : langs(los, d - rest)))));
    });
  }
  /* de ionen in de bakjes. Volgorde links: metaal, min, dan per ronde een metaalion en een min. */
  const lijstL = [['metaal', PLEK[0]], ['min', PLEK[1]]];
  S.over.forEach((u, i) => { if (u >= VERTREK) { const doel = PLEK[BEGIN.L.metaal + BEGIN.L.min + (m.brug ? 2 * i : i)], v = glad(deel(u, VERTREK, .6)); lijstL.push(['metaal', [ELX.L + 10 + (doel[0] - ELX.L - 10) * v, doel[1]]]); } });
  if (m.brug) S.bij.forEach((u, i) => { if (u >= 1) lijstL.push(['min', PLEK[BEGIN.L.metaal + BEGIN.L.min + 2 * i + 1]]); });
  for (const [soort, [x, y]] of lijstL) s += g(soort, soort === 'min' ? negatief(x, y) : positief(x, y, KLEUR.L, '2+'));
  for (let i = 0; i < BEGIN.R.min; i++) { const [x, y] = PLEK[[1, 2, 6][i]]; s += g('min', negatief(spiegel(x), y)); }
  for (let i = 0; i < BEGIN.R.metaal; i++) {
    const u = S.over[i] ?? 0; if (u >= AANKOMST) continue;
    const [x0, y0] = PLEK[[0, 3, 4][i]], v = glad(deel(u, .5, AANKOMST)); s += g('metaal', positief(spiegel(x0) + (ELX.R - 12 - spiegel(x0)) * v, y0, KLEUR.R, '2+'));
  }
  if (m.brug) S.bij.forEach((u, i) => { if (u >= 1) for (const j of [0, 1]) s += g('plus', plusje(...plusPlek(2 * i + j))); });
  s += inBrug.join('') + uitBrug.join('');
  /* de elektronen in de draad */
  const DL = lengte(DRAADLIJN), e = afstand => { const [x, y] = langs(DRAADLIJN, afstand); return `<g data-elektron><circle cx="${f1(x)}" cy="${f1(y)}" r="8.5" fill="${ELEKTRON}" stroke="#fff" stroke-width="1.5"/><text x="${f1(x)}" y="${f1(y + 5)}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">−</text></g>`; };
  for (const u of S.over) if (u > VERTREK && u < AANKOMST) { const v = deel(u, VERTREK, AANKOMST) * (DL - 20); s += e(v) + e(v + 20); }
  if (S.terug > 0 && S.terug < 1) s += e(125 * Math.sin(Math.PI * S.terug));
  /* de tellers */
  for (const [k, x] of [['L', 87], ['R', 273]]) s += `<text x="${x}" y="246" text-anchor="middle" fill="${INKT}"><tspan font-size="14">lading: </tspan><tspan data-lading="${k}" font-size="19" font-weight="700" fill="${S.lading[k] ? '#b3261e' : '#17703f'}">${alsLading(S.lading[k])}</tspan></text>`;
  /* de legenda */
  const leg = [[positief, m.links.ion, KLEUR.L], [positief, m.rechts.ion, KLEUR.R], [negatief, m.min], ...(m.brug ? [[plusje, m.plus]] : [])], stap = m.brug ? 88 : 116;
  leg.forEach(([f, naam, kleur], i) => { const x = 26 + i * stap; s += f(x, 278, kleur, '2+') + `<text x="${x + 17}" y="283" font-size="14" fill="${INKT}">${naam}</text>`; });
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/* De plekken van de kleine positieve ionen in het rechterbakje. */
function plusPlek(i) { return [[spiegel(88), 138], [spiegel(140), 180], [spiegel(113), 142], [spiegel(140), 204]][i]; }

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function brugAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const m = maak(inst);
  window.UitlegHulp.animaties[naam] = { duur: m.brug ? 20000 : 18000, fasen: FASEN,
    naam: m.brug ? 'Twee bakjes met een draad en een zoutbrug. Er gaan elektronen door de draad en ionen door de zoutbrug. De lading van beide oplossingen blijft 0.'
      : 'Twee bakjes met alleen een draad. Er gaan elektronen over. De ene oplossing wordt positief, de andere negatief, en de stroom stopt.',
    teken: t => beeld(t, inst) };
}
