/* Impulsen optellen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   De spanning van één spiervezel, vijf keer op dezelfde tijdas van één seconde: na één impuls, en daarna bij steeds meer impulsen
   per seconde. Eerst losse trekkingen, dan trekkingen die optellen, dan één vloeiende samentrekking.
   Onder de grafiek trekt de vezel aan een veer: hoe meer spanning, hoe verder de veer uitrekt.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { impulsAnimatie } from './impulsen-optellen.js';
     impulsAnimatie('impulsen-optellen');
   en in de hulptekst, bij elke stap waar ze hoort: <div data-uh-anim="impulsen-optellen"></div>
   Een variant is een instelling, geen kopie:
     impulsAnimatie('impulsen-anders', { model: { tempo: [3, 10, 20, 58] } });
   Een instelling waarbij de zinnen niet meer kloppen (bijvoorbeeld een vezel die bij het eerste tempo niet ontspant) wordt geweigerd.

   Het rekenmodel is dat van het lab zelf: `spanning` in model.js. Het labbeeld ernaast en deze animatie rekenen dus hetzelfde.
   Dat model telt de losse trekkingen op en vlakt af: een vezel kan niet eindeloos harder trekken.
   De opzet (losse bijdragen gestippeld, de som als dikke lijn, fasen die lopen en dan stilstaan) komt van
   ../zenuwcellen/summatie-animatie.js. Een drempel is er hier niet.
   Geen DOM: `impulsen`, `top`, `dal`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/impulsen-optellen.test.mjs */
import { spanning, reeks, soort } from './model.js';
const INKT = '#16233b', ZACHT = '#4f5a6e', LIJN = '#c2352b', VEZEL = '#e0574b', STREEP = '#a5382f', IMPULS = '#e08a00', WAND = '#9aa5b8';   // lijn, vezel en impuls zoals in het labbeeld
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen. Tijd in ms, spanning in trekkingen (1 = de top van één losse trekking).
    tempo: het aantal impulsen per seconde in de vier fasen na de eerste · start: het moment van de eerste impuls ·
    tmax: het eind van de tijdas (één seconde, zodat het aantal streepjes het aantal impulsen per seconde is) · hoog: de schaal van de grafiek. */
export const STANDAARD = { tempo: [2, 9, 18, 55], start: 10, tmax: 1000, hoog: 3.1 };

/** De tijden van de impulsen in een fase. Fase 0 is één impuls; daarna komen ze met gelijke tussentijd. */
export const impulsen = (fase, m = STANDAARD) => fase ? reeks(m.tempo[fase - 1], m.start, m.tmax) : [m.start];
/** De hoogste spanning tot en met tijdstip ms. */
export function top(P, m = STANDAARD, ms = m.tmax) { let h = 0; for (let t = 0; t <= ms; t++) h = Math.max(h, spanning(t, P)); return h; }
/** De laagste spanning tussen twee impulsen, in de tweede helft van de seconde (dan is de opbouw voorbij). */
export function dal(P, m = STANDAARD) { let l = Infinity; for (let t = m.tmax / 2; t <= P[P.length - 1]; t++) l = Math.min(l, spanning(t, P)); return l; }

const modellen = new Map();
/** Het model bij een instelling. Weigert getallen waarbij de vaste zinnen niet meer kloppen. */
export function model(inst) {
  const sleutel = JSON.stringify((inst && inst.model) || {}); if (modellen.has(sleutel)) return modellen.get(sleutel);
  const m = { ...STANDAARD, ...(inst && inst.model) }, P = f => impulsen(f, m), eis = (goed, wat) => { if (!goed) throw new Error(`impulsen-optellen: ${wat}; de zinnen kloppen dan niet`); };
  eis(m.tempo.length === FASEN - 1 && m.tempo.every((f, i) => Number.isInteger(f) && (!i || f > m.tempo[i - 1])), 'het tempo loopt niet op in vier hele getallen');
  m.tempo.forEach((f, i) => eis(P(i + 1).length === f, 'het aantal streepjes is niet het aantal impulsen per seconde'));
  eis(m.tempo[0] > 1 && soort(m.tempo[0]) === 'los', 'bij het eerste tempo ontspant de vezel niet helemaal');
  eis(soort(m.tempo[1]) === 'getand' && dal(P(2), m) < 1 && top(P(2), m) > 1.1, 'bij het tweede tempo beginnen de trekkingen niet halverwege de vorige');
  eis(soort(m.tempo[2]) === 'getand' && dal(P(3), m) > 1, 'bij het derde tempo zakt de spanning onder de top van één trekking');
  eis(soort(m.tempo[3]) === 'glad', 'bij het vierde tempo is de lijn niet vlak');
  eis(top(P(4), m) < m.hoog, 'de lijn past niet in de grafiek');
  modellen.set(sleutel, m); return m;
}

export const FASEN = 5;
/** Fase 0 is één trekking, meteen af. Daarna vier fasen die elk op GRENS beginnen, BEWEEG lang lopen en dan stilstaan.
    Bij "minder beweging" toont de leerling t = 0, 0,25, 0,5, 0,75 en 1: elk valt in de stilstand van een eigen fase. */
export const GRENS = [.05, .28, .53, .78], BEWEEG = .185;

/** Wat er op tijdstip t (0 tot 1) te zien is: de fase, de impulsen, de tijd in het model (ms) en de spanning. */
export function toestand(t, inst) {
  const m = model(inst), fase = GRENS.filter(g => t >= g).length, P = impulsen(fase, m);
  const ms = fase ? m.tmax * klem((t - GRENS[fase - 1]) / BEWEEG) : m.tmax;
  return { fase, P, ms, klaar: ms >= m.tmax, geweest: P.filter(p => p <= ms), spanning: spanning(ms, P) };
}

/** Hoe vaak zo hoog als één trekking: één decimaal, met een komma (een heel getal zonder decimaal). */
export const keer = x => x.toFixed(1).replace('.0', '').replace('.', ',');
export const titels = inst => { const m = model(inst); return ['1 impuls', ...m.tempo.map(f => `${f} impulsen per seconde`)]; };

/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = model(inst), f = m.tempo, h = i => keer(top(impulsen(i, m), m));
  return [
    'Eén impuls geeft één trekking. De spanning loopt op en zakt weer weg. De streepjeslijn is de top van één trekking.',
    `Bij ${f[0]} impulsen per seconde ontspant de vezel helemaal voor de volgende impuls komt. Je ziet losse trekkingen, allemaal even hoog.`,
    `Bij ${f[1]} per seconde komt elke impuls voordat de vezel ontspannen is. De nieuwe trekking begint bovenop de rest van de vorige. De top komt ${h(2)} keer zo hoog als bij één trekking.`,
    `Bij ${f[2]} per seconde zakt de spanning nog maar een klein stukje tussen twee impulsen. De lijn ligt hoog en heeft een kartelrand. De top is ${h(3)} keer zo hoog.`,
    `Bij ${f[3]} per seconde is er geen tijd om te ontspannen. De trekkingen vloeien samen tot één bijna vlakke lijn, ${h(4)} keer zo hoog als één trekking. De impulsen zelf zijn niet groter geworden.`
  ];
}

/* Maten van de tekening (viewBox 360 × 330). Boven de grafiek met de rij impulsen, eronder de vezel aan de veer. */
const GX0 = 20, GX1 = 284, GY0 = 58, GY1 = 188, RIJ = 205, VY = 284, WL = 20, WR = 340, RUST = 214, REK = 24;
const f1 = x => x.toFixed(1);
/** Plek in de grafiek: tijd (ms) naar x, spanning (in trekkingen) naar y. Lijn, stippellijnen en streepjes gebruiken ze allemaal. */
export const opAs = (ms, m = STANDAARD) => GX0 + (GX1 - GX0) * ms / m.tmax;
export const opHoogte = (s, m = STANDAARD) => GY1 - (GY1 - GY0) * s / m.hoog;
/** Het punt waar de vezel aan de veer vastzit. De veer rekt evenredig uit met de spanning. */
export const haak = s => RUST - REK * s;

/** Zo lang (ms) is een losse trekking in het beeld te zien: daarna is er minder dan 1% van over. */
export const DUUR = 320;
/* De punten van een lijn, van `van` tot `tot` ms, met de knik bij elke impuls er precies in. */
function lijn(P, van, tot, m) {
  const T = new Set([van, tot, ...P.filter(p => p > van && p < tot)]); for (let x = Math.ceil(van / 4) * 4; x < tot; x += 4) T.add(x);
  return [...T].sort((a, b) => a - b).map(x => `${f1(opAs(x, m))} ${f1(opHoogte(spanning(x, P), m))}`).join('L');
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), y1 = opHoogte(1, m), nu = opAs(S.ms, m);
  const [n, ...rest] = titels(inst)[S.fase].split(' ');
  let s = `<svg viewBox="0 0 360 330" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-fase="${S.fase}" x="14" y="24" font-weight="700" fill="${INKT}"><tspan data-tempo font-size="21">${n}</tspan><tspan font-size="17"> ${rest.join(' ')}</tspan></text>`;

  /* ---- de grafiek: de spanning van de vezel ---- */
  s += `<path d="M${GX0} ${GY0 - 6}V${GY1}H${GX1 + 4}" fill="none" stroke="${INKT}" stroke-width="2"/><text x="14" y="${GY0 - 11}" font-size="14" fill="${ZACHT}">spanning</text>`;
  s += `<line data-een x1="${GX0}" y1="${f1(y1)}" x2="${GX1 + 4}" y2="${f1(y1)}" stroke="${ZACHT}" stroke-width="1.6" stroke-dasharray="5 4"/><text x="${GX1 + 9}" y="${f1(y1 - 4)}" font-size="14" fill="${ZACHT}">één<tspan x="${GX1 + 9}" dy="16">trekking</tspan></text>`;
  /* elke trekking apart (stippellijn): wat die ene impuls alleen zou doen. In de laatste fase liggen ze te dicht op elkaar om te tekenen. */
  if (S.fase > 0 && S.fase < FASEN - 1) for (const p of S.geweest) if (S.ms > p) s += `<path data-los="${f1(p)}" d="M${lijn([p], p, Math.min(S.ms, p + DUUR), m)}" fill="none" stroke="${LIJN}" stroke-opacity=".75" stroke-width="1.4" stroke-dasharray="2 3"/>`;
  s += `<path data-spanning d="M${lijn(S.P, 0, S.ms, m)}" fill="none" stroke="${LIJN}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (!S.klaar) s += `<circle data-nu="${S.ms.toFixed(1)}" cx="${f1(nu)}" cy="${f1(opHoogte(S.spanning, m))}" r="4.5" fill="${LIJN}" stroke="#fff" stroke-width="1.5"/>`;
  /* de rij impulsen: elk streepje is even groot, want een impuls is altijd even sterk */
  for (const p of S.geweest) s += `<rect data-impuls x="${f1(opAs(p, m) - 1.1)}" y="${RIJ - 8}" width="2.2" height="16" fill="${IMPULS}"/>`;
  s += `<text x="${GX1 + 9}" y="${RIJ + 5}" font-size="14" fill="${INKT}">impulsen</text>`;
  s += `<path d="M${GX0} ${RIJ + 14}v8M${GX0} ${RIJ + 18}H${GX1}M${GX1} ${RIJ + 14}v8" fill="none" stroke="${ZACHT}" stroke-width="1.5"/><text x="${GX1 + 9}" y="${RIJ + 23}" font-size="14" fill="${ZACHT}">1 seconde</text>`;

  /* ---- de vezel aan de veer: links en rechts vast. De vezel wordt korter en dikker, de veer rekt uit. ---- */
  const h = haak(S.spanning), d = 14 + 2.4 * S.spanning, v0 = WL + 4, veer0 = h + 12, veer1 = WR - 10, W = 9;
  s += `<text x="14" y="${VY - 32}" font-size="14" font-weight="700" fill="${INKT}">spiervezel</text><text x="${WR + 6}" y="${VY - 32}" font-size="14" font-weight="700" text-anchor="end" fill="${INKT}">veer</text>`;
  for (const x of [WL - 6, WR]) s += `<rect x="${x}" y="${VY - 26}" width="8" height="52" rx="2" fill="${WAND}" stroke="${INKT}" stroke-width="1.4"/>`;
  s += `<path data-rust d="M${RUST} ${VY - 26}V${VY + 26}" stroke="${ZACHT}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  s += `<rect data-vezel="${S.spanning.toFixed(3)}" x="${WL + 2}" y="${f1(VY - d)}" width="${f1(h - WL - 2)}" height="${f1(2 * d)}" rx="9" fill="${VEZEL}" stroke="${INKT}" stroke-width="1.5"/>`;
  for (let i = 1; i < 16; i++) { const x = v0 + (h - v0) * i / 16; s += `<line x1="${f1(x)}" y1="${f1(VY - d + 2)}" x2="${f1(x)}" y2="${f1(VY + d - 2)}" stroke="${STREEP}" stroke-width="2"/>`; }
  let z = `M${f1(h)} ${VY}H${f1(veer0)}`; for (let i = 0; i < W * 2; i++) z += `L${f1(veer0 + (veer1 - veer0) * (i + .5) / (W * 2))} ${VY + (i % 2 ? 11 : -11)}`;
  s += `<path data-veer="${f1(h)}" d="${z}L${veer1} ${VY}H${WR}" fill="none" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
  s += `<text x="${RUST}" y="${VY + 41}" font-size="14" text-anchor="middle" fill="${ZACHT}">ontspannen</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function impulsAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);   // een instelling die niet past, valt hier al om
  window.UitlegHulp.animaties[naam] = {
    duur: 34000, fasen: FASEN,
    naam: 'Een grafiek van de spanning van een spiervezel in één seconde, met een streepje voor elke impuls. Het aantal impulsen per seconde wordt steeds groter. Eronder trekt de vezel aan een veer.',
    teken: t => beeld(t, inst)
  };
}
