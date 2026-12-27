/* De overboeking — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Boven: karretje A botst op karretje B. Onder: drie rijen blokjes. Elk blokje is 1 kg m/s impuls.
   Tijdens de botsing schuift er blokje voor blokje impuls van de rij van A naar de rij van B.
   De rij "samen" verandert niet. Dat is impulsbehoud, getekend als de overboeking uit de hulptekst.

   Gebruik, in uitleghulp.js van dit lab:
     import { overboekAnimatie } from './overboeking.js';
     overboekAnimatie('overboeking');
   en in de hulptekst: <div data-uh-anim="overboeking"></div>
   Een variant is een instelling, geen kopie: overboekAnimatie('veer', { model: { mA: 2, vA: 3, mB: 2, e: 1 } }).

   Het rekenmodel is dat van het lab: `botsing()` uit model.js geeft de snelheden na de botsing. De kracht tijdens de
   botsing is een halve sinus, zoals bij `stoot()` in het lab. De impulsen worden nergens ingevuld: ze volgen uit
   *impuls erbij = kracht × tijd* voor B, en dezelfde kracht de andere kant op voor A.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/impuls-animaties.test.mjs */
import { botsing } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GEEL = '#f2c230', GEELRAND = '#8a6a00', BRUIN = '#8a5a00', GRIJS = '#5b6578';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);
const glad = u => u * u * (3 - 2 * u);

/** De getallen van het model. Massa in kg, snelheid in m/s (naar rechts is positief), e = 0 samen verder, e = 1 veer,
    duur = hoe lang de karretjes elkaar raken (s). */
export const STANDAARD = { mA: 2, vA: 5, mB: 3, vB: 0, e: 0, duur: 0.1 };
export const FASEN = 4;

/** Vóór en na de botsing. De snelheden na komen uit het model van het lab. J is de impuls die B erbij krijgt.
    Weigert een instelling die niet in hele blokjes te tekenen is. */
export function botsModel(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, na = botsing(m.mA, m.vA, m.mB, m.vB, m.e);
  const uit = { ...m, uA: na.u1, uB: na.u2, pA: m.mA * m.vA, pB: m.mB * m.vB, J: m.mB * (na.u2 - m.vB) };
  const heel = x => Math.abs(x - Math.round(x)) < 1e-9;
  if (!(m.vA > m.vB) || uit.pB < 0 || uit.pA - uit.J < -1e-9 || ![uit.pA, uit.pB, uit.J].every(heel) || uit.pA + uit.pB > 10 || uit.J < 1)
    throw new Error('overboeking: kies getallen waarbij A op B botst en alle impulsen hele, positieve blokjes zijn (samen hoogstens 10)');
  return uit;
}
/** De kracht op B op het deel s (0 tot 1) van de botsing, in N. Op A werkt dezelfde kracht de andere kant op (derde wet). */
export const kracht = (s, m) => s <= 0 || s >= 1 ? 0 : m.J * Math.PI / (2 * m.duur) * Math.sin(Math.PI * s);
/** De impuls die tot dan toe is overgegaan: de oppervlakte onder de kracht, van het begin van de botsing tot s. */
export const overdracht = (s, m) => m.J * (1 - Math.cos(Math.PI * klem(s))) / 2;
/** Impuls en snelheid van A en B op tijd T (s). T = 0 is het begin van de botsing. */
export function opTijd(T, m) {
  const s = klem(T / m.duur), J = overdracht(s, m), pA = m.pA - J, pB = m.pB + J;
  /* de plek volgt uit de snelheid: tijdens de botsing is dat de snelheid van dat moment, opgeteld over de tijd */
  const wegJ = m.J * m.duur / 2 * (s - Math.sin(Math.PI * s) / Math.PI) + (T > m.duur ? m.J * (T - m.duur) : 0);
  return { s, J, pA, pB, vA: pA / m.mA, vB: pB / m.mB, xA: m.vA * T - wegJ / m.mA, xB: m.vB * T + wegJ / m.mB, F: kracht(T / m.duur, m) };
}

/* Draaiboek: aanrijden, de botsing (vertraagd), wegrijden, en stilstaan bij de som. */
const VOOR = 0.3, NA = 0.5;
export const DRAAIBOEK = { rijden: [.06, .2], botsen: [.2, 7 / 15], weg: [7 / 15, .9] };
/** De tijd in het model (s) op tijdstip t van de animatie (0 tot 1), en de fase. */
export function tijdlijn(t, m) {
  const D = DRAAIBOEK, u = (a, b) => klem((t - a) / (b - a));
  const T = t < D.botsen[0] ? -VOOR * (1 - u(...D.rijden)) : t < D.botsen[1] ? m.duur * u(...D.botsen) : m.duur + NA * u(...D.weg);
  return { T, fase: t < D.botsen[0] ? 0 : t < D.botsen[1] ? 1 : t < D.weg[1] ? 2 : 3 };
}
export function toestand(t, inst) { const m = botsModel(inst), L = tijdlijn(klem(t), m); return { ...L, ...opTijd(L.T, m), m }; }

/** Een getal zoals het in het beeld staat: heel als het kan, anders één decimaal met een komma. */
export const getal = x => Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : x.toFixed(1).replace('.', ',');
const imp = x => `${getal(x)} kg m/s`;

/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = botsModel(inst), stil = Math.abs(m.vB) < 1e-9;
  return [
    `Vóór de botsing. A rijdt met ${getal(m.vA)} m/s en heeft ${imp(m.pA)} impuls. B ${stil ? 'staat stil en heeft geen impuls' : `heeft ${imp(m.pB)}`}. Samen: ${imp(m.pA + m.pB)}.`,
    'Tijdens de botsing (vertraagd getekend). A en B duwen even hard op elkaar. Elk blokje impuls dat bij A weggaat, komt er bij B bij.',
    `Na de botsing. A heeft nog ${imp(m.pA - m.J)}. B heeft ${imp(m.pB + m.J)}.`,
    `A verloor ${imp(m.J)}. B kreeg er ${imp(m.J)} bij. Samen is het nog steeds ${imp(m.pA + m.pB)}: de totale impuls is gelijk gebleven.`
  ];
}

/* Maten van de tekening (viewBox 360 × 250). */
const X0 = 150, PXM = 60, KAR = 56, BUF = 18, YB = 74;          // baan: plek van de botsing, px per meter
const BX = 100, CEL = 20, RIJ = { A: 122, B: 160, S: 206 }, CH = 24;   // blokjes
/** Waar de blokjes staan: per blokje de rij, de plek en of het onderweg is. Blokje k (van rechts geteld bij A) gaat als k-de over. */
export function blokjes(S) {
  const m = S.m, uit = [];
  for (let i = 0; i < m.pA; i++) {
    const k = m.pA - 1 - i, f = k < m.J ? klem(S.J - k) : 0, g = glad(f);
    const van = { x: BX + i * CEL, y: RIJ.A }, naar = { x: BX + (m.pB + k) * CEL, y: RIJ.B };
    uit.push({ van: 'A', bij: f > 1 - 1e-9 ? 'B' : f > 1e-9 ? 'onderweg' : 'A', x: van.x + (naar.x - van.x) * g, y: van.y + (naar.y - van.y) * g });
  }
  for (let i = 0; i < m.pB; i++) uit.push({ van: 'B', bij: 'B', x: BX + i * CEL, y: RIJ.B });
  return uit;
}

function kar(x, naam, massa, kleur, rand) {
  return `<rect x="${f1(x)}" y="${YB - 34}" width="${KAR}" height="26" rx="4" fill="${kleur}" stroke="${rand}" stroke-width="2"/>`
    + `<circle cx="${f1(x + 12)}" cy="${YB - 5}" r="5" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cx="${f1(x + KAR - 12)}" cy="${YB - 5}" r="5" fill="#fff" stroke="${INKT}" stroke-width="2"/>`
    + `<text x="${f1(x + KAR / 2)}" y="${YB - 15}" font-size="15" font-weight="700" text-anchor="middle" fill="${kleur === BLAUW ? '#fff' : INKT}">${naam} ${getal(massa)} kg</text>`;
}
const pijl = (x, y, lengte, kleur) => Math.abs(lengte) < 2 ? '' : `<path d="M${f1(x)} ${y}h${f1(lengte)}m${lengte > 0 ? -6 : 6} -5l${lengte > 0 ? 6 : -6} 5l${lengte > 0 ? -6 : 6} 5" fill="none" stroke="${kleur}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst), m = S.m;
  const xA = X0 + PXM * S.xA - KAR, xB = X0 + BUF + PXM * S.xB, gat = xB - (xA + KAR);
  let s = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de baan met de twee karretjes en de buffer ertussen */
  s += `<line x1="0" y1="${YB}" x2="360" y2="${YB}" stroke="${INKT}" stroke-width="2"/>`;
  const veer = Math.min(BUF, gat), n = 4, stap = veer / n;
  s += `<path data-buffer="${f1(veer)}" d="M${f1(xB)} ${YB - 21}${Array.from({ length: n }, (_, i) => `l${f1(-stap / 2)} ${i % 2 ? 6 : -6}l${f1(-stap / 2)} ${i % 2 ? -6 : 6}`).join('')}" fill="none" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
  s += `<g data-kar="A" data-x="${f1(xA + KAR)}">${kar(xA, 'A', m.mA, BLAUW, INKT)}</g><g data-kar="B" data-x="${f1(xB)}">${kar(xB, 'B', m.mB, GEEL, GEELRAND)}</g>`;
  /* snelheid boven elk karretje; tijdens de botsing de twee krachten: even lang, tegengesteld */
  const snel = (x, v, naam) => `<text data-snelheid="${naam}" x="${f1(x + KAR / 2)}" y="${YB - 42}" font-size="14" text-anchor="middle" fill="${INKT}">${Math.abs(v) < .05 ? 'staat stil' : `${v.toFixed(1).replace('.', ',')} m/s`}</text>`;
  s += snel(xA, S.vA, 'A') + snel(xB, S.vB, 'B');
  if (S.F > 0) { const L = 14 + 40 * S.F / kracht(.5, m);
    s += `<g data-kracht="${f1(L)}">${pijl(xA + KAR / 2, 14, -L, BRUIN)}${pijl(xB + KAR / 2, 14, L, BRUIN)}</g>`
      + `<text x="${f1((xA + KAR + xB) / 2)}" y="19" font-size="14" text-anchor="middle" fill="${BRUIN}">kracht</text>`; }
  /* de blokjes: elk blokje is 1 kg m/s */
  s += `<text x="14" y="${RIJ.A - 12}" font-size="14" fill="${INKT}">Impuls: elk blokje is 1 kg m/s</text>`;
  for (const [rij, naam] of [['A', 'A'], ['B', 'B'], ['S', 'samen']]) s += `<text x="14" y="${RIJ[rij] + 17}" font-size="15" font-weight="700" fill="${INKT}">${naam}</text>`;
  s += `<line x1="14" y1="${RIJ.S - 9}" x2="346" y2="${RIJ.S - 9}" stroke="${INKT}" stroke-width="1.5"/>`;
  const cel = (x, y, vul, rand, streep, extra) => `<rect ${extra} x="${f1(x + 1)}" y="${f1(y)}" width="${CEL - 2}" height="${CH}" rx="3" fill="${vul}" stroke="${rand}" stroke-width="1.6"${streep ? ' stroke-dasharray="4 3"' : ''}/>`;
  const B = blokjes(S);
  for (const b of B.filter(b => b.bij !== 'onderweg')) s += cel(b.x, b.y, b.bij === 'A' ? BLAUW : GEEL, b.bij === 'A' ? INKT : GEELRAND, false, `data-blokje="${b.bij}"`);
  for (const b of B.filter(b => b.bij === 'onderweg')) s += cel(b.x, b.y, '#fff', BRUIN, true, 'data-blokje="onderweg"');
  for (let i = 0; i < m.pA + m.pB; i++) s += cel(BX + i * CEL, RIJ.S, '#fff', VAK, false, 'data-blokje="samen"');
  const waarde = (rij, p, naam) => `<text data-impuls="${naam}" x="346" y="${RIJ[rij] + 17}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">${p.toFixed(1).replace('.', ',').replace(',0', '')}</text>`;
  s += waarde('A', S.pA, 'A') + waarde('B', S.pB, 'B') + waarde('S', S.pA + S.pB, 'samen');
  s += `<text x="346" y="${RIJ.S + 38}" font-size="14" text-anchor="end" fill="${INKT}">kg m/s</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function overboekAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 20000, fasen: FASEN,
    naam: 'Karretje A botst op karretje B. Eronder staan blokjes impuls. Tijdens de botsing gaan er blokjes van A naar B. Het totaal blijft gelijk.',
    teken: t => beeld(t, inst)
  };
}
