/* De raaklijn — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Twee punten op een grafiek schuiven naar elkaar toe. De lijn door die twee punten draait mee.
   Vallen de punten samen, dan is de lijn de raaklijn. De steilheid van de lijn staat er steeds als getal bij.
   De grafiek en de kleuren zijn die van het beeld van het lab (blauw: grafiek, oranje: de lijn en de punten).

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`):
     import { raaklijnAnimatie } from './raaklijn.js';
     raaklijnAnimatie('raaklijn-twee-punten');
   en in de hulptekst: <div data-uh-anim="raaklijn-twee-punten"></div>
   Een variant is een instelling, geen kopie: raaklijnAnimatie('naam', { model: { a: .5, moment: 3 } }).

   Geen DOM: `plaats`, `punten`, `steilheid`, `afstand`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/raaklijn.test.mjs */
const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', ZACHT = '#5b6578', LIJN = '#c9d4e5';   // dezelfde kleuren als het beeld van het lab
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export const FASEN = 6;
/** De getallen van het model. Tijd in s, plaats in m.
    a: de grafiek is x(t) = a·t² (een voorwerp dat optrekt) · moment: het tijdstip waar de raaklijn komt ·
    links en rechts: hoe ver het linker en het rechter punt van het moment af liggen, als veelvoud van de afstand ·
    afstanden: de afstand in elk stilstaand beeld; de laatste is 0 (de punten vallen samen).
    Links en rechts zijn bewust ongelijk: bij een parabool heeft een lijn door twee punten die even ver van het
    moment liggen altijd al de steilheid van de raaklijn. Dan zou de lijn niet draaien. */
export const STANDAARD = { a: .2, moment: 2, links: 1, rechts: 2, afstanden: [2, 1, .5, .2, .05, 0] };

/** Leest de instelling en weigert een model waar de zinnen en het beeld niet bij passen. */
export function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, d = m.afstanden;
  if (d.length !== FASEN || d[FASEN - 1] !== 0 || d.some((x, i) => i && x >= d[i - 1])) throw new Error('raaklijn: afstanden moet zes dalende getallen zijn en op 0 eindigen');
  if (!(m.a > 0) || !(m.links > 0) || !(m.rechts > 0) || m.links === m.rechts || m.moment - m.links * d[0] < 0) throw new Error('raaklijn: dit model past niet in het beeld');
  return m;
}

/** Rekenmodel, deel 1: de grafiek. */
export const plaats = (t, m = STANDAARD) => m.a * t * t;
/** De twee punten bij een afstand: links en rechts van het moment, allebei op de grafiek. */
export function punten(afstand, m = STANDAARD) {
  const tp = m.moment - m.links * afstand, tq = m.moment + m.rechts * afstand;
  return { p: [tp, plaats(tp, m)], q: [tq, plaats(tq, m)] };
}
/** De steilheid waar de lijn naartoe draait: de afgeleide van a·t² is 2·a·t. */
export const afgeleide = (t, m = STANDAARD) => 2 * m.a * t;
/** Rekenmodel, deel 2: de steilheid van de lijn door de twee punten is Δx/Δt.
    Vallen de punten samen, dan is er geen Δt meer om door te delen. De lijn is dan de raaklijn. */
export function steilheid(afstand, m = STANDAARD) {
  if (afstand === 0) return afgeleide(m.moment, m);
  const { p, q } = punten(afstand, m);
  return (q[1] - p[1]) / (q[0] - p[0]);
}

const RUST = .5;   // de eerste helft van een fase staat het beeld stil: tijd om de zin te lezen
/** De tijdlijn. Elke fase begint op haar stilstaande beeld (t = 0, 0,2, … , 1): dat zijn de beelden bij "minder beweging".
    In de tweede helft van een fase schuiven de punten gelijkmatig naar de afstand van het volgende beeld. */
export function afstand(t, m = STANDAARD) {
  const u = klem(t) * (FASEN - 1), fase = Math.min(FASEN - 1, Math.floor(u + 1e-9));
  if (fase === FASEN - 1) return { fase, afstand: 0 };
  const deel = klem((u - fase - RUST) / (1 - RUST)), d = m.afstanden;
  return { fase, afstand: d[fase] + (d[fase + 1] - d[fase]) * deel };
}

/** Wat er op tijdstip t (0 tot 1) te zien is: de fase, de twee punten, de steilheid en of de lijn al de raaklijn is. */
export function toestand(t, inst) {
  const m = model(inst), T = afstand(t, m);
  return { fase: T.fase, afstand: T.afstand, ...punten(T.afstand, m), steilheid: steilheid(T.afstand, m), raak: T.afstand === 0 };
}

/** Een steilheid zoals hij in het beeld en in de zinnen staat: twee decimalen met een komma. */
export const ms = x => x.toFixed(2).replace('.', ',');
/** Een tijdstip in een zin: zonder nullen achteraan. */
export const sec = x => String(+x.toFixed(3)).replace('.', ',');

/** De zes vaste zinnen, één per fase. Elke zin noemt de tijdstippen van zijn eigen stilstaande beeld:
    zo blijft hij waar terwijl de punten verder schuiven. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = model(inst), d = m.afstanden, bij = i => { const { p, q } = punten(d[i], m); return `t = ${sec(p[0])} s en t = ${sec(q[0])} s`; }, s = i => ms(steilheid(d[i], m)), nu = `t = ${sec(m.moment)} s`;
  return [
    `De lijn gaat door twee punten van de grafiek: bij ${bij(0)}. Haar steilheid is ${s(0)} m/s. Dat is de gemiddelde snelheid tussen die twee punten.`,
    `De punten schuiven naar ${nu} toe. De lijn draait mee. Met de punten bij ${bij(1)} is de steilheid ${s(1)} m/s.`,
    `Met de punten bij ${bij(2)} is de steilheid ${s(2)} m/s. Het stuk waarover je het gemiddelde neemt, wordt steeds korter.`,
    `Met de punten bij ${bij(3)} is de steilheid ${s(3)} m/s. De lijn draait nog maar een klein beetje.`,
    `Met de punten bij ${bij(4)} is de steilheid ${s(4)} m/s. De twee punten liggen bijna op elkaar.`,
    `De punten vallen samen op ${nu}. De lijn raakt de grafiek in één punt: dit is de raaklijn. Haar steilheid is ${s(5)} m/s. Dat is de snelheid op dat ene moment.`
  ];
}

/* Maten van de tekening (viewBox 360 × 296). */
const B = 360, H = 296, GX0 = 42, GX1 = 346, GY0 = 40, GY1 = 236, LEG = 282;
/* Een ronde stap voor de getallen langs een as: 1, 2 of 5 keer een macht van tien, met hoogstens vijf streepjes. */
const rond = max => { const macht = 10 ** Math.floor(Math.log10(max / 4)); return [1, 2, 5, 10].map(k => k * macht).find(s => max / s <= 4.5); };
/** De assen: tot waar ze lopen en bij welke getallen een streepje staat. De eerste twee punten passen er ruim in. */
export function assen(m = STANDAARD) {
  const tq = m.moment + m.rechts * m.afstanden[0], tmax = tq * 13 / 12, xmax = plaats(tq, m) * 1.1;
  const reeks = (max, stap) => Array.from({ length: Math.floor(max / stap + 1e-9) + 1 }, (_, i) => +(i * stap).toFixed(6));
  return { tmax, xmax, t: reeks(tmax, rond(tmax)), x: reeks(xmax, rond(xmax)) };
}
/** De plek in de tekening van een tijdstip en een plaats. Grafiek, punten, lijn en streepjes gebruiken deze ene functie. */
export function opGrafiek(t, x, m = STANDAARD) {
  const A = assen(m);
  return [GX0 + (GX1 - GX0) * t / A.tmax, GY1 - (GY1 - GY0) * x / A.xmax];
}
/** De lijn met een steilheid door een punt, afgeknipt op de rand van de grafiek: [[t1, x1], [t2, x2]]. */
export function lijnstuk(punt, s, m = STANDAARD) {
  const A = assen(m), x = t => punt[1] + s * (t - punt[0]);
  let t1 = 0, t2 = A.tmax;
  if (s !== 0) { const a = punt[0] + (0 - punt[1]) / s, b = punt[0] + (A.xmax - punt[1]) / s; t1 = Math.max(t1, Math.min(a, b)); t2 = Math.min(t2, Math.max(a, b)); }
  return [[t1, x(t1)], [t2, x(t2)]];
}
const f1 = x => x.toFixed(1), getal = x => String(x).replace('.', ',');

const krommen = new Map();
/* De grafiek als lijn, één keer per instelling: 60 stukjes, tot de bovenrand. */
function kromme(m) {
  const sleutel = JSON.stringify(m); if (krommen.has(sleutel)) return krommen.get(sleutel);
  const A = assen(m), eind = Math.min(A.tmax, Math.sqrt(A.xmax / m.a));
  const d = Array.from({ length: 61 }, (_, i) => opGrafiek(eind * i / 60, plaats(eind * i / 60, m), m).map(f1).join(' ')).join('L');
  krommen.set(sleutel, d); return d;
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), A = assen(m), P = (tijd, x) => opGrafiek(tijd, x, m);
  let s = `<svg viewBox="0 0 ${B} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de steilheid van de lijn, als getal */
  s += `<text x="${GX0}" y="24" fill="${INKT}"><tspan font-size="15">steilheid van de lijn: </tspan><tspan data-steilheid="${S.steilheid.toFixed(4)}" font-size="19" font-weight="700" fill="${VAK}">${ms(S.steilheid)}</tspan><tspan font-size="15"> m/s</tspan></text>`;
  /* de assen met streepjes en getallen */
  for (const g of A.t) { const [x] = P(g, 0); s += `<path d="M${f1(x)} ${GY1}v5" stroke="${ZACHT}" stroke-width="1.5"/><text data-as="t" x="${f1(x)}" y="${GY1 + 20}" font-size="14" text-anchor="middle" fill="${ZACHT}">${getal(g)}</text>`; }
  for (const g of A.x) { const [, y] = P(0, g); s += `<path d="M${GX0} ${f1(y)}h-5" stroke="${ZACHT}" stroke-width="1.5"/>${g ? `<path d="M${GX0} ${f1(y)}H${GX1}" stroke="${LIJN}" stroke-width="1"/>` : ''}<text data-as="x" x="${GX0 - 9}" y="${f1(y + 5)}" font-size="14" text-anchor="end" fill="${ZACHT}">${getal(g)}</text>`; }
  s += `<path d="M${GX0} ${GY0 - 8}V${GY1}H${GX1}" fill="none" stroke="${ZACHT}" stroke-width="1.5"/>`;
  s += `<text x="${GX0 + 8}" y="${GY0 + 2}" font-size="14" fill="${ZACHT}">x (m)</text><text x="${GX1}" y="${GY1 + 38}" font-size="14" text-anchor="end" fill="${ZACHT}">t (s)</text>`;
  /* het moment waar het om gaat: een stippellijn van de as tot de grafiek */
  const [xm, ym] = P(m.moment, plaats(m.moment, m));
  s += `<path data-moment="${f1(xm)}" d="M${f1(xm)} ${GY1}V${f1(ym)}" stroke="${ZACHT}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  /* de grafiek */
  s += `<path data-grafiek d="M${kromme(m)}" fill="none" stroke="${BLAUW}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* het stuk tijd tussen de twee punten: een balk op de tijd-as, met een stippellijn omlaag vanaf elk punt */
  const [xp, yp] = P(...S.p), [xq, yq] = P(...S.q);
  if (!S.raak) {
    s += `<path data-stuk="${f1(xq - xp)}" d="M${f1(xp)} ${GY1}H${f1(xq)}" stroke="${VAK}" stroke-width="5" stroke-linecap="round"/>`;
    for (const [x, y] of [[xp, yp], [xq, yq]]) s += `<path d="M${f1(x)} ${GY1}V${f1(y)}" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  }
  /* de lijn door de twee punten, tot de rand van de grafiek */
  const [[ta, xa], [tb, xb]] = lijnstuk(S.p, S.steilheid, m), [x1, y1] = P(ta, xa), [x2, y2] = P(tb, xb);
  s += `<line data-lijn="${S.raak ? 'raaklijn' : 'twee-punten'}" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${VAK}" stroke-width="2.5" stroke-linecap="round"/>`;
  /* de punten: twee open rondjes, of één dicht rondje als ze samenvallen */
  if (S.raak) s += `<circle data-punt="raak" cx="${f1(xp)}" cy="${f1(yp)}" r="6" fill="${VAK}" stroke="#fff" stroke-width="1.5"/>`;
  else for (const [k, x, y] of [['p', xp, yp], ['q', xq, yq]]) s += `<circle data-punt="${k}" cx="${f1(x)}" cy="${f1(y)}" r="5.5" fill="#fff" stroke="${VAK}" stroke-width="2.5"/>`;
  /* legenda */
  s += `<path d="M${GX0} ${LEG}h22" stroke="${BLAUW}" stroke-width="2.5" stroke-linecap="round"/><text x="${GX0 + 28}" y="${LEG + 5}" font-size="14" fill="${INKT}">grafiek</text>`;
  s += `<path d="M${GX0 + 92} ${LEG}h22" stroke="${VAK}" stroke-width="2.5" stroke-linecap="round"/><text data-legenda x="${GX0 + 120}" y="${LEG + 5}" font-size="14"${S.raak ? ' font-weight="700"' : ''} fill="${INKT}">${S.raak ? 'raaklijn' : 'lijn door twee punten'}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function raaklijnAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);   // een instelling die niet past, valt hier al op
  window.UitlegHulp.animaties[naam] = {
    duur: 32000, fasen: FASEN,
    naam: 'Een grafiek met een lijn door twee punten. De punten schuiven naar elkaar toe en de lijn draait mee, tot hij de raaklijn is. De steilheid van de lijn staat erbij.',
    teken: t => beeld(t, inst)
  };
}
