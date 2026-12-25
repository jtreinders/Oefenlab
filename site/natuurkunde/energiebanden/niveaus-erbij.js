/* Niveaus erbij — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Energiebanden, stap Heel veel atomen. Rechts komt er steeds één atoom bij. Links komt er dan in elke strook één
   energieniveau bij. Het nieuwe niveau komt tussen de andere in: de strook blijft even breed en de niveaus komen
   steeds dichter op elkaar te liggen. Op het laatst zie je de strepen niet meer los: dat is een band.
   Een teller toont het aantal atomen en het aantal niveaus per strook.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`):
     import { niveausAnimatie } from './niveaus-erbij.js';
     niveausAnimatie('niveaus-erbij');
   en in de hulptekst: <div data-uh-anim="niveaus-erbij"></div>
   Een variant is een instelling, geen kopie: niveausAnimatie('naam', { model: { afstand: .9, stappen: [1, 4, 7, 14, 28, 56] } }).

   De plek van de niveaus komt uit het rekenmodel van het lab zelf (`banden` in model.js): hetzelfde als in het labbeeld ernaast.
   Geen DOM: `niveaus`, `randen`, `overgang`, `stand`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/niveaus-erbij.test.mjs */
import { banden } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', GRIJS = '#5b6578', ATOOM = '#dfe5ee';
const KLEUR = { onder: '#1d4fd8', boven: '#6d28d9' }, ZACHT = { onder: '#e6edfc', boven: '#efe8fc' };   // dezelfde kleuren als de niveaus in het labbeeld
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const glad = x => x * x * (3 - 2 * x);
export const STROKEN = ['boven', 'onder'], NAAM = { onder: 'n = 1', boven: 'n = 2' };

/** De getallen van het model.
    afstand: de afstand tussen de atomen, zoals de schuif in Vrij proberen (0,7 is de stand van de uitlegstap) ·
    stappen: het aantal atomen in de zes stilstaande beelden. Het eerste is 1, daartussen komt er steeds één atoom bij. */
export const STANDAARD = { afstand: .7, stappen: [1, 4, 9, 18, 36, 72] };
export const FASEN = 6, MEEST = 72;   // er passen 72 atomen in het vak rechts

/* Maten van de tekening (viewBox 360 × 296). */
const B = 360, HOOG = 296, X1 = 62, X2 = 226, BOVEN = 58, ONDER = 256, LIJN = 1.6;
const KOLOMMEN = 6, AX = 252, STAP = 16, STRAAL = 5.5;

/** Rekenmodel: de energie (eV) van de niveaus bij N atomen, per strook van laag naar hoog. Dit is het model van het lab:
    één atoom geeft één niveau; bij N atomen liggen er N niveaus op gelijke afstanden tussen twee vaste randen. */
export function niveaus(N, m = STANDAARD) { const b = banden(N, m.afstand); return { onder: b.b1, boven: b.b2 }; }
/** De randen van een strook (eV) en de band-gap ertussen. Ze hangen niet af van het aantal atomen. */
export function randen(m = STANDAARD) {
  const b = banden(2, m.afstand);
  return { onder: { laag: b.b1[0], hoog: b.b1[1] }, boven: { laag: b.b2[0], hoog: b.b2[1] }, gap: b.gap };
}
/** De afstand (eV) tussen twee buren in een strook bij N atomen. */
export const tussenruimte = (N, strook, m = STANDAARD) => { const r = randen(m)[strook]; return (r.hoog - r.laag) / (N - 1); };

/** Schaal van de tekening: px per eV, en de y van een energie. Beide stroken en de gap passen tussen BOVEN en ONDER. */
export function schaal(m = STANDAARD) {
  const r = randen(m), s = (ONDER - BOVEN) / (r.boven.hoog - r.onder.laag);
  return { s, y: E => ONDER - (E - r.onder.laag) * s };
}
/** Zijn de strepen in een strook niet meer los te zien? Dan liggen ze dichter op elkaar dan een streep dik is. */
export const dicht = (N, strook, m = STANDAARD) => N > 1 && tussenruimte(N, strook, m) * schaal(m).s <= LIJN;

/** Controleert een instelling. Past ze niet bij de zinnen of bij de tekening, dan is dat een fout. */
export function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, S = m.stappen;
  if (!Array.isArray(S) || S.length !== FASEN || S[0] !== 1 || S.some((n, i) => !Number.isInteger(n) || (i && n <= S[i - 1])) || S[FASEN - 1] > MEEST) throw new Error('niveaus-erbij: stappen moet zes oplopende hele getallen zijn, van 1 tot hoogstens ' + MEEST);
  if (!(randen(m).gap * schaal(m).s >= 40)) throw new Error('niveaus-erbij: bij deze afstand is er geen duidelijke band-gap');
  if (dicht(S[3], 'onder', m) || !dicht(S[4], 'onder', m) || dicht(S[4], 'boven', m) || !dicht(S[5], 'boven', m)) throw new Error('niveaus-erbij: de zinnen over dichte stroken kloppen niet bij deze stappen');
  return m;
}

/** Waar komt het nieuwe niveau als er bij N atomen één bij komt? Het volgnummer van laag naar hoog, in de rij van N + 1.
    Bij één atoom splitst de streep in tweeën; daarna komt het nieuwe niveau in het midden van de strook, tussen twee buren. */
export const plekNieuw = N => N === 1 ? 1 : Math.floor((N + 1) / 2);

/** De niveaus van één strook terwijl het atoom met nummer N + 1 erbij komt. deel loopt van 0 (nog N niveaus) tot 1 (N + 1).
    Het nieuwe niveau verschijnt eerst midden tussen zijn twee buren (bij één atoom: op de streep zelf). Daarna schuiven
    alle niveaus naar hun nieuwe plek. De randen blijven staan. Geeft per niveau { E, nieuw, zicht }. */
export function overgang(N, deel, strook, m = STANDAARD) {
  const oud = niveaus(N, m)[strook];
  if (deel <= 0) return oud.map(E => ({ E, nieuw: false, zicht: 1 }));
  const straks = niveaus(N + 1, m)[strook], k = plekNieuw(N), schuif = glad(klem((deel - .3) / .7)), zicht = klem(deel / .3);
  const begin = N === 1 ? oud[0] : (oud[k - 1] + oud[k]) / 2;
  return straks.map((E, j) => j === k ? { E: begin + (E - begin) * schuif, nieuw: true, zicht } : { E: oud[j < k ? j : j - 1] + (E - oud[j < k ? j : j - 1]) * schuif, nieuw: false, zicht: 1 });
}

const RUST = .35;   // het eerste stuk van een fase staat het beeld stil: tijd om de zin te lezen
/** De tijdlijn. Elke fase begint op haar stilstaande beeld (t = 0, 0,2, … , 1): dat zijn de beelden bij "minder beweging".
    Daarna komen de atomen er één voor één bij, in een vast tempo, tot het aantal van het volgende beeld.
    Geeft de fase, het aantal atomen dat er helemaal is (N) en hoe ver het volgende is (deel, 0 tot bijna 1). */
export function stand(t, m = STANDAARD) {
  const S = m.stappen, x = klem(t) * (FASEN - 1), fase = Math.min(FASEN - 1, Math.floor(x + 1e-9)), u = x - fase;
  if (fase === FASEN - 1 || u <= RUST) return { fase, N: S[fase], deel: 0 };
  const v = (u - RUST) / (1 - RUST) * (S[fase + 1] - S[fase]), heel = Math.min(S[fase + 1] - S[fase] - 1, Math.floor(v));
  return { fase, N: S[fase] + heel, deel: klem(v - heel, 0, 1) };
}

/** Wat er op tijdstip t (0 tot 1) te zien is. `atomen` is wat er getekend is: het atoom dat erbij komt telt meteen mee,
    net als zijn niveau in elke strook. `gap`: het woord band-gap staat erbij zodra de onderste strook dicht is. */
export function toestand(t, inst) {
  const m = model(inst), T = stand(t, m), bezig = T.deel > 0;
  return { fase: T.fase, N: T.N, deel: T.deel, bezig, atomen: T.N + (bezig ? 1 : 0),
    onder: overgang(T.N, T.deel, 'onder', m), boven: overgang(T.N, T.deel, 'boven', m), gap: T.fase >= FASEN - 2 };
}

/** De zes vaste zinnen, één per fase. Elk getal is een aantal atomen uit het model. */
export function teksten(inst) {
  const S = model(inst).stappen;
  return [
    'Bij één atoom heeft het elektron maar twee mogelijkheden: de energie van de onderste of van de bovenste streep. Elke streep is één energieniveau.',
    `Bij ${S[1]} atomen is elke streep gesplitst in ${S[1]} niveaus. Samen vormen ze een strook. Het laagste en het hoogste niveau zijn de randen.`,
    `Bij ${S[2]} atomen liggen er ${S[2]} niveaus in elke strook. De randen staan nog op dezelfde plek. Elk nieuw niveau kwam ertussen.`,
    `Bij ${S[3]} atomen is elke strook nog even breed. De ${S[3]} niveaus liggen dus dichter op elkaar.`,
    `Bij ${S[4]} atomen zie je in de onderste strook de strepen niet meer los van elkaar. Tussen de twee stroken blijft het leeg.`,
    `Bij ${S[5]} atomen is ook de bovenste strook dicht. Zo’n strook heet een energieband. Het lege stuk ertussen is de band-gap. Een echte stof heeft nog veel meer atomen.`
  ];
}

const f1 = x => x.toFixed(1);
/** De plek van atoom nummer i (vanaf 0) in het vak rechts: rijen van zes, van boven naar beneden. */
export const atoomPlek = i => ({ x: AX + STAP / 2 + (i % KOLOMMEN) * STAP, y: BOVEN + STAP / 2 + Math.floor(i / KOLOMMEN) * STAP });

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), { y } = schaal(m), R = randen(m);
  let s = `<svg viewBox="0 0 ${B} ${HOOG}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de tellers */
  s += `<text x="14" y="26" fill="${INKT}"><tspan font-size="14">atomen </tspan><tspan data-teller="atomen" font-size="19" font-weight="700">${S.atomen}</tspan></text>`;
  s += `<text x="${B - 14}" y="26" text-anchor="end" fill="${INKT}"><tspan font-size="14">niveaus per strook </tspan><tspan data-teller="niveaus" font-size="19" font-weight="700">${S.onder.length}</tspan></text>`;
  /* de energie-as */
  s += `<path d="M10 ${ONDER + 4}V${BOVEN}m-5 7l5 -8l5 8" fill="none" stroke="${INKT}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="4" y="${BOVEN - 10}" font-size="15" font-weight="700" fill="${INKT}">E</text>`;
  /* de twee stroken: een lichte achtergrond van het laagste tot het hoogste niveau, en daarin de niveaus */
  for (const naam of STROKEN) {
    const L = S[naam], vast = L.filter(n => !n.nieuw), laag = y(vast[0].E), hoog = y(vast[vast.length - 1].E);
    s += `<g data-strook="${naam}">`;
    if (vast.length > 1) s += `<rect data-vlak="${naam}" x="${X1}" y="${f1(hoog)}" width="${X2 - X1}" height="${f1(laag - hoog)}" fill="${ZACHT[naam]}"/>`;
    for (const n of L.filter(n => !n.nieuw)) s += `<line data-niveau="${naam}" x1="${X1}" x2="${X2}" y1="${f1(y(n.E))}" y2="${f1(y(n.E))}" stroke="${KLEUR[naam]}" stroke-width="${LIJN}"/>`;
    for (const n of L.filter(n => n.nieuw)) s += `<line data-niveau="${naam}" data-nieuw="${naam}" x1="${X1}" x2="${X2}" y1="${f1(y(n.E))}" y2="${f1(y(n.E))}" stroke="${VAK}" stroke-width="3" opacity="${n.zicht.toFixed(2)}"/>`;
    s += `<text x="20" y="${f1(y((R[naam].laag + R[naam].hoog) / 2) + 5)}" font-size="14" fill="${KLEUR[naam]}" font-weight="700">${NAAM[naam]}</text></g>`;
  }
  /* de band-gap: het lege stuk tussen de stroken */
  if (S.gap) {
    const a = y(R.boven.laag), b = y(R.onder.hoog), xm = (X1 + X2) / 2, ym = (a + b) / 2;
    s += `<line data-gap="1" x1="${xm}" x2="${xm}" y1="${f1(a + 4)}" y2="${f1(b - 4)}" stroke="${VAK}" stroke-width="2" stroke-dasharray="4 4"/>`
      + `<rect x="${xm - 40}" y="${f1(ym - 12)}" width="80" height="24" rx="4" fill="#fff"/><text x="${xm}" y="${f1(ym + 5)}" text-anchor="middle" font-size="14" font-weight="700" fill="${VAK}">band-gap</text>`;
  }
  /* de atomen: elk rondje is één atoom; het atoom dat erbij komt is oranje */
  for (let i = 0; i < S.atomen; i++) {
    const p = atoomPlek(i), nieuw = S.bezig && i === S.atomen - 1;
    s += `<circle data-atoom="${nieuw ? 'nieuw' : 'oud'}" cx="${p.x}" cy="${p.y}" r="${STRAAL}" fill="${nieuw ? VAK : ATOOM}" stroke="${INKT}" stroke-width="1.4"/>`;
  }
  /* de legenda */
  const yl = HOOG - 14, woord = (x, w) => `<text x="${x}" y="${yl + 5}" font-size="14" fill="${INKT}">${w}</text>`;
  s += `<circle cx="20" cy="${yl}" r="${STRAAL}" fill="${ATOOM}" stroke="${INKT}" stroke-width="1.4"/>${woord(31, 'atoom')}`
    + `<line x1="92" x2="112" y1="${yl}" y2="${yl}" stroke="${GRIJS}" stroke-width="${LIJN + .6}"/>${woord(118, 'niveau')}`
    + `<circle cx="188" cy="${yl}" r="${STRAAL}" fill="${VAK}" stroke="${INKT}" stroke-width="1.4"/><line x1="198" x2="218" y1="${yl}" y2="${yl}" stroke="${VAK}" stroke-width="3"/>${woord(224, 'komt erbij')}`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function niveausAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);
  window.UitlegHulp.animaties[naam] = {
    duur: 30000, fasen: FASEN,
    naam: 'Rechts komt er steeds één atoom bij. Links komt er dan in elke strook één energieniveau tussen. De stroken blijven even breed, tot de strepen niet meer los te zien zijn: een band.',
    teken: t => beeld(t, inst)
  };
}
