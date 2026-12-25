/* Gelijktijdigheid — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een lamp midden in een wagon gaat aan. Boven: gezien vanuit de trein. De wagon staat stil en het licht is tegelijk
   bij de achterwand en bij de voorwand. Onder: gezien vanaf het perron. De wagon rijdt, de achterwand komt het licht
   tegemoet en de voorwand rijdt ervoor weg. Het licht is eerst bij de achterwand.
   Zoals bij de lichtklok (uitleghulp.js) gaat het licht in beide delen even snel over het scherm: het tweede postulaat.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`):
     import { gelijktijdigAnimatie } from './gelijktijdigheid.js';
     gelijktijdigAnimatie('gelijktijdig-wagon');
   en in de hulptekst: <div data-uh-anim="gelijktijdig-wagon"></div>
   Een variant is een instelling, geen kopie: gelijktijdigAnimatie('naam', { model: { beta: .8, lengte: 30 } }).

   Geen DOM: `aankomst`, `plek`, `tijdlijn`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/gelijktijdigheid.test.mjs */
const INKT = '#16233b', VAK = '#c2410c', LICHT = '#f0b41e', LAMP = '#fff3bf', GRIJS = '#5b6578', PERRON = '#e9edf3';   // dezelfde kleuren als de lichtklok
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/** De getallen van het model. Afstanden in meter, tijden in nanoseconde (ns).
    c: de lichtsnelheid in m per ns (afgerond) · beta: de snelheid van de wagon als deel van c ·
    lengte: de lengte van de wagon voor de reiziger (de wagon staat voor hem stil). */
export const STANDAARD = { c: .3, beta: .6, lengte: 24 };
export const gamma = beta => 1 / Math.sqrt(1 - beta * beta);
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });

/** Per stelsel: hoe snel de wagon rijdt en hoe ver de wanden van de lamp af zitten.
    Vanuit de trein staat de wagon stil. Vanaf het perron rijdt hij met beta·c en is hij korter (lengtekrimp). */
export function stelsel(naam, m = STANDAARD) {
  return naam === 'trein' ? { v: 0, helft: m.lengte / 2, perron: -m.beta * m.c } : { v: m.beta * m.c, helft: m.lengte / gamma(m.beta) / 2, perron: 0 };
}

/** Rekenmodel: wanneer is het licht bij een wand? Het licht gaat in elk stelsel met c, naar beide kanten.
    Het licht en de wand zijn op dezelfde plek als  c·t = helft − v·t  (achterwand, komt tegemoet)
    of  c·t = helft + v·t  (voorwand, rijdt weg). Dat is het hele model. */
export function aankomst(m = STANDAARD) {
  const uit = {};
  for (const naam of ['trein', 'perron']) { const S = stelsel(naam, m); uit[naam] = { achter: S.helft / (m.c + S.v), voor: S.helft / (m.c - S.v) }; }
  return uit;
}

/** Waar alles is op een tijdstip (ns) in een stelsel, in meter vanaf de plek waar de lamp aanging.
    Het licht stopt bij de wand: `bereikt` zegt of het er al is. */
export function plek(naam, tijd, m = STANDAARD) {
  const S = stelsel(naam, m), A = aankomst(m)[naam], midden = S.v * tijd;
  return {
    lamp: midden, achterwand: midden - S.helft, voorwand: midden + S.helft, waarnemer: S.perron * tijd,
    licht: { achter: -m.c * Math.min(tijd, A.achter), voor: m.c * Math.min(tijd, A.voor) },
    bereikt: { achter: tijd >= A.achter - 1e-9, voor: tijd >= A.voor - 1e-9 }
  };
}

export const FASEN = 6;
const LOOP = .15;   // het langste stuk beweging duurt 0,15 van de hele animatie; de rest van een fase staat het beeld stil
/** De tijdlijn. Elke fase begint op haar stilstaande beeld (t = 0, 0,2, … , 1): dat zijn de beelden bij "minder beweging".
    Aan het eind van een fase loopt de klok naar het volgende beeld. De klok loopt in beide delen even snel (`tempo`, in ns
    per hele animatie), dus het licht gaat in beide delen even snel over het scherm.
    Geeft de fase en de tijd op de klok van elk deel; `perron` is null zolang dat deel nog niet begonnen is. */
export function tijdlijn(t, m = STANDAARD) {
  const A = aankomst(m), tempo = Math.max(A.trein.voor, A.perron.achter, A.perron.voor - A.perron.achter) / LOOP;
  const loop = (eind, van, tot) => klem(tot - (eind - t) * tempo, van, tot);   // loopt van `van` naar `tot` en is er precies op t = eind
  const fase = Math.min(FASEN - 1, Math.floor(klem(t) * (FASEN - 1) + 1e-9));
  return { fase, tempo, trein: loop(.2, 0, A.trein.voor), perron: fase < 2 ? null : t < .6 ? loop(.6, 0, A.perron.achter) : loop(.8, A.perron.achter, A.perron.voor) };
}

/** Wat er op tijdstip t (0 tot 1) te zien is: de fase, en per deel de klok en de plekken. */
export function toestand(t, inst) {
  const m = model(inst), T = tijdlijn(t, m);
  return { fase: T.fase, trein: { tijd: T.trein, ...plek('trein', T.trein, m) }, perron: { tijd: T.perron, wacht: T.perron === null, ...plek('perron', T.perron || 0, m) }, oordeel: T.fase === FASEN - 1 };
}

/** Een tijd zoals hij in het beeld en in de zinnen staat: heel als het kan, anders één decimaal met een komma. */
export const ns = x => Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : x.toFixed(1).replace('.', ',');
/* De lopende klok telt in hele ns; op het moment van een aankomst staat er precies de aankomsttijd. */
const klok = (tijd, A) => [A.achter, A.voor].some(a => Math.abs(a - tijd) < 1e-6) ? ns(tijd) : String(Math.floor(tijd + 1e-9));

/** De zes vaste zinnen, één per fase. Elk getal is een aankomsttijd uit het model. */
export function teksten(inst) {
  const A = aankomst(model(inst));
  return [
    'Gezien vanuit de trein. De wagon staat stil. De lamp in het midden gaat aan. Het licht gaat naar voren en naar achteren.',
    `De twee wanden zijn even ver weg. Na ${ns(A.trein.achter)} ns is het licht bij de achterwand én bij de voorwand. Voor de reiziger is dat tegelijk.`,
    'Nu hetzelfde, gezien vanaf het perron. De wagon rijdt naar rechts. De lamp gaat aan. Het licht gaat naar beide kanten even snel.',
    `De achterwand rijdt het licht tegemoet. Na ${ns(A.perron.achter)} ns is het licht daar al. Bij de voorwand is het nog niet.`,
    `De voorwand rijdt voor het licht weg. Het licht moet verder. Pas na ${ns(A.perron.voor)} ns is het bij de voorwand.`,
    `Vanuit de trein: twee keer ${ns(A.trein.voor)} ns, dus tegelijk. Vanaf het perron: ${ns(A.perron.achter)} ns en ${ns(A.perron.voor)} ns, dus niet tegelijk. Het licht ging steeds even snel.`
  ];
}

/* Maten van de tekening (viewBox 360 × 296): twee delen onder elkaar, met dezelfde schaal en de lamp op dezelfde plek. */
const B = 360, RAND = 14, DEEL = 136;
/** Schaal van de tekening: px per meter, en de x van de plek waar de lamp aanging. Alles wat beweegt past binnen de randen. */
export function schaal(m = STANDAARD) {
  const A = aankomst(m), links = m.lengte / 2, rechts = Math.max(m.lengte / 2, m.c * A.perron.voor);
  const s = (B - 2 * RAND) / (links + rechts);
  return { s, x0: RAND + links * s };
}
const f1 = x => x.toFixed(1);
const NAAM = { trein: 'Vanuit de trein', perron: 'Vanaf het perron' }, OORDEEL = { trein: 'tegelijk', perron: 'niet tegelijk' };

/* Eén deel: de titel, de klok, de wagon in doorsnede, het licht en het perron met de waarnemer. */
function deel(naam, P, m, y, oordeel) {
  const { s: S, x0 } = schaal(m), A = aankomst(m)[naam], px = x => x0 + x * S, ST = stelsel(naam, m);
  const xa = px(P.achterwand), xv = px(P.voorwand), xl = px(P.lamp), xw = px(P.waarnemer), yl = y + 50, aan = !P.wacht;
  let s = `<g data-deel="${naam}"${P.wacht ? ' opacity=".4"' : ''}>`;
  s += `<text x="${RAND}" y="${y + 20}" font-size="15" font-weight="700" fill="${INKT}">${NAAM[naam]}${oordeel ? `: <tspan data-oordeel="${naam}" fill="${VAK}">${OORDEEL[naam]}</tspan>` : ''}</text>`;
  /* de klok van dit stelsel */
  if (aan) s += `<circle cx="${B - RAND - 62}" cy="${y + 14}" r="8" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M${B - RAND - 62} ${y + 9}v5h4" fill="none" stroke="${INKT}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<text x="${B - RAND}" y="${y + 21}" text-anchor="end" fill="${INKT}"><tspan data-tijd="${naam}" font-size="19" font-weight="700">${klok(P.tijd, A)}</tspan><tspan font-size="14"> ns</tspan></text>`;
  /* het perron met de waarnemer: hij staat op de plek waar de lamp aanging */
  s += `<rect x="0" y="${y + 106}" width="${B}" height="24" fill="${PERRON}"/><line x1="0" y1="${y + 106}" x2="${B}" y2="${y + 106}" stroke="${INKT}" stroke-width="2"/>`;
  s += `<g data-waarnemer="${naam}" data-x="${f1(xw)}"><circle cx="${f1(xw)}" cy="${y + 113}" r="4.5" fill="${INKT}"/><path d="M${f1(xw)} ${y + 118}v10" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/></g>`;
  if (ST.perron) s += `<path data-pijl="perron" d="M${f1(xw - 12)} ${y + 120}h-16m6 -5l-6 5l6 5" fill="none" stroke="${GRIJS}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* de wagon in doorsnede: dak, vloer, twee wanden, wielen. De wanden zijn de plek waar het licht aankomt. */
  s += `<rect x="${f1(xa)}" y="${y + 32}" width="${f1(xv - xa)}" height="60" fill="#fff"/>`;
  s += `<path d="M${f1(xa)} ${y + 32}H${f1(xv)}M${f1(xa)} ${y + 92}H${f1(xv)}" stroke="${INKT}" stroke-width="2.5"/>`;
  for (const k of [.22, .78]) s += `<circle cx="${f1(xa + (xv - xa) * k)}" cy="${y + 99}" r="6" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>`;
  if (ST.v) s += `<path data-pijl="wagon" d="M${f1(xl - 13)} ${y + 76}h26m-6 -5l6 5l-6 5" fill="none" stroke="${GRIJS}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* de lamp hangt midden in de wagon: licht van kleur als hij aan is, en achter het licht getekend */
  s += `<line x1="${f1(xl)}" y1="${y + 32}" x2="${f1(xl)}" y2="${y + 41}" stroke="${INKT}" stroke-width="2"/><circle data-lamp="${naam}" cx="${f1(xl)}" cy="${yl}" r="9" fill="${aan ? LAMP : '#fff'}" stroke="${INKT}" stroke-width="2"/>`;
  /* het licht: twee puntjes met een korte staart, vanaf de plek waar de lamp aanging. Bij de wand houdt het op. */
  if (aan) for (const [k, r] of [['achter', -1], ['voor', 1]]) {
    const x = px(P.licht[k]), weg = Math.abs(x - x0);
    if (P.bereikt[k]) continue;
    if (weg > 0) s += `<line x1="${f1(x - r * Math.min(weg, 18))}" y1="${yl}" x2="${f1(x)}" y2="${yl}" stroke="${LICHT}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<circle data-licht="${naam}-${k}" cx="${f1(x)}" cy="${yl}" r="6" fill="${LICHT}" stroke="${INKT}" stroke-width="1.5"/>`;
  }
  /* de wanden: een wand waar het licht al is, heeft een geel blokje en de tijd van aankomst */
  for (const [k, x, r] of [['achter', xa, 1], ['voor', xv, -1]]) {
    s += `<line data-wand="${naam}-${k}" x1="${f1(x)}" y1="${y + 31}" x2="${f1(x)}" y2="${y + 93}" stroke="${INKT}" stroke-width="5"/>`;
    if (aan && P.bereikt[k]) s += `<rect data-plek="${naam}-${k}" data-x="${f1(x)}" x="${f1(x - 5)}" y="${yl - 13}" width="10" height="26" rx="4" fill="${LICHT}" stroke="${INKT}" stroke-width="1.5"/>`
      + `<text x="${f1(x + r * 8)}" y="${y + 84}" text-anchor="${r > 0 ? 'start' : 'end'}" fill="${INKT}"><tspan data-aankomst="${naam}-${k}" font-size="19" font-weight="700">${ns(A[k])}</tspan><tspan font-size="14"> ns</tspan></text>`;
  }
  return s + '</g>';
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst);
  const yL = 2 * DEEL + 12, woord = (x, w) => `<text x="${x}" y="${yL + 5}" font-size="14" fill="${INKT}">${w}</text>`;
  const legenda = `<circle cx="${RAND + 8}" cy="${yL}" r="7" fill="${LAMP}" stroke="${INKT}" stroke-width="2"/>${woord(RAND + 21, 'lamp')}`
    + `<circle cx="${RAND + 72}" cy="${yL}" r="6" fill="${LICHT}" stroke="${INKT}" stroke-width="1.5"/>${woord(RAND + 84, 'licht')}`
    + `<circle cx="${RAND + 136}" cy="${yL - 5}" r="4.5" fill="${INKT}"/><path d="M${RAND + 136} ${yL}v8" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/>${woord(RAND + 147, 'iemand op het perron')}`;
  const svg = `<svg viewBox="0 0 ${B} ${2 * DEEL + 24}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${deel('trein', S.trein, m, 0, S.oordeel)}${deel('perron', S.perron, m, DEEL, S.oordeel)}${legenda}</svg>`;
  return { svg, tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function gelijktijdigAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: 'Een lamp midden in een wagon gaat aan. Boven: gezien vanuit de trein is het licht tegelijk bij beide wanden. Onder: gezien vanaf het perron is het licht eerst bij de achterwand.',
    teken: t => beeld(t, inst)
  };
}
