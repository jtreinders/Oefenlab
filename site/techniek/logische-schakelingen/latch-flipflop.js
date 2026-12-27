/* Latch en flipflop naast elkaar — één verklarende animatie voor de hulpknoppen in Uitleg (uitrol #2275, ideeën #2266).

   Digitale techniek, stap Latch en flipflop. Een tijdvolgordediagram met vier lijnen: de klok, de ingang D, de uitgang
   van een D-latch en de uitgang van een D-flipflop. Ze krijgen dezelfde klok en dezelfde D. Een streep loopt van links
   naar rechts. De latch volgt D zolang de klok hoog is. De flipflop neemt D alleen over op de flank (klok van 0 naar 1).

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`):
     import { latchAnimatie } from './latch-flipflop.js';
     latchAnimatie('latch-flipflop');
   en in de hulptekst: <div data-uh-anim="latch-flipflop"></div>

   De uitgangen worden nergens ingevuld: ze volgen uit de klok en D (`latch`, `flipflop`). De flipflop gebruikt
   `ffVolgende('D', …)` uit kern.js van het lab.
   Geen DOM: alles hieronder draait ook in Node. Getest met: node --test bronnen/tests/latch-flipflop.test.mjs */
import { ffVolgende } from './kern.js';

const INKT = '#16233b', GRIJS = '#5b6578', LATCH = '#1d4fd8', FLIP = '#c2410c';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export const DUUR = 16, FASEN = 5;            // 16 tijdstappen; een stilstaand beeld na elke 4
/** De klok: hoog van 1 tot 3, van 5 tot 7, van 9 tot 11 en van 13 tot 15. De flanken (0 → 1) zijn op 1, 5, 9 en 13. */
export const klok = tijd => (((tijd % 4) + 4) % 4 >= 1 && ((tijd % 4) + 4) % 4 < 3 ? 1 : 0);
export const FLANKEN = [1, 5, 9, 13];
/** De ingang D: de momenten waarop D verandert, met de nieuwe waarde. D begint op 0. */
export const D_WISSELS = [[3.5, 1], [6, 0], [10, 1], [10.6, 0], [11.5, 1]];   // van 10 tot 10,6 een korte puls
export const dIn = tijd => D_WISSELS.reduce((d, [m, v]) => (tijd >= m ? v : d), 0);

/** Alle momenten waarop iets kan veranderen, op volgorde. */
export const MOMENTEN = [...new Set([0, ...D_WISSELS.map(w => w[0]), ...[0, 1, 2, 3].flatMap(i => [4 * i + 1, 4 * i + 3]), DUUR])].sort((a, b) => a - b);

/** Rekenmodel van de D-latch: de uitgang is D zolang de klok hoog is; is de klok laag, dan blijft de uitgang wat hij was. */
export function latch(tijd) {
  let q = 0;
  for (const m of MOMENTEN) { if (m > tijd) break; if (klok(m)) q = dIn(m); }
  return q;
}
/** Rekenmodel van de D-flipflop: alleen op een flank wordt de uitgang gelijk aan D (regel van het lab: ffVolgende). */
export function flipflop(tijd) {
  let q = 0;
  for (const f of FLANKEN) { if (f > tijd) break; q = ffVolgende('D', q, { D: dIn(f) }); }
  return q;
}
export const SIGNALEN = [
  { id: 'klok', naam: 'klok', f: klok, kleur: INKT },
  { id: 'd', naam: 'D', f: dIn, kleur: INKT },
  { id: 'latch', naam: 'latch', f: latch, kleur: LATCH },
  { id: 'flipflop', naam: 'flipflop', f: flipflop, kleur: FLIP }
];

/** De vijf vaste zinnen. Zin i hoort bij het stuk van tijdstap 4(i − 1) tot 4i; zin 0 bij het lege begin. */
export const TEKSTEN = [
  'Van boven naar beneden: de klok, de ingang D, de uitgang van een latch en de uitgang van een flipflop. Ze krijgen dezelfde klok en dezelfde D.',
  'De klok is even hoog geweest, maar D was 0: beide uitgangen blijven 0. Daarna wordt D 1 terwijl de klok laag is. Er gebeurt nog niets.',
  'De klok gaat omhoog en beide uitgangen nemen de 1 over. Dan wordt D weer 0 terwijl de klok nog hoog is. De latch volgt meteen. De flipflop blijft 1.',
  'Bij de volgende flank neemt de flipflop de 0 over. Daarna komt er een korte puls op D. De latch laat hem door. De flipflop merkt er niets van.',
  'D werd 1 terwijl de klok laag was. Pas bij de flank worden beide uitgangen 1. De flipflop veranderde alleen op de streepjeslijnen: de flanken.'
];
/** Welke zin hoort bij tijdstip t (0 tot 1)? */
export const zinNr = t => (klem(t) <= 0 ? 0 : Math.min(FASEN - 1, Math.ceil(klem(t) * (FASEN - 1) - 1e-9)));

/* Maten van de tekening (viewBox 360 × 236). */
const B = 360, HOOG = 236, X0 = 78, X1 = 346, RIJ = 50, Y0 = 44, SLAG = 22;
const xVan = tijd => X0 + (X1 - X0) * tijd / DUUR;
const f1 = x => x.toFixed(1);

/** Het pad van één signaal van tijd 0 tot `tot`: een blokgolf. */
export function pad(f, tot, yLaag) {
  const y = v => yLaag - v * SLAG;
  let d = `M${f1(xVan(0))} ${f1(y(f(0)))}`, vorig = f(0);
  for (const m of MOMENTEN) {
    if (m === 0) continue; if (m > tot) break;
    const v = f(m); d += `H${f1(xVan(m))}`; if (v !== vorig) { d += `V${f1(y(v))}`; vorig = v; }
  }
  return d + `H${f1(xVan(tot))}`;
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const nu = klem(t) * DUUR;
  let s = `<svg viewBox="0 0 ${B} ${HOOG}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de flanken: streepjeslijnen over de hele hoogte, zodra de streep er voorbij is */
  for (const f of FLANKEN) if (f <= nu) s += `<line data-flank="${f}" x1="${f1(xVan(f))}" x2="${f1(xVan(f))}" y1="14" y2="${HOOG - 12}" stroke="${GRIJS}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  SIGNALEN.forEach((sig, i) => {
    const y = Y0 + i * RIJ;
    s += `<text x="${X0 - 10}" y="${y - 6}" text-anchor="end" font-size="14" font-weight="700" fill="${sig.kleur}">${sig.naam}</text>`
      + `<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" stroke="#dfe5ee" stroke-width="1"/>`
      + `<path data-signaal="${sig.id}" d="${pad(sig.f, nu, y)}" fill="none" stroke="${sig.kleur}" stroke-width="${i < 2 ? 2.2 : 3.2}" stroke-linejoin="round"/>`
      + `<text data-waarde="${sig.id}" x="${f1(Math.min(xVan(nu) + 6, X1 - 4))}" y="${y - SLAG - 5}" font-size="14" font-weight="700" fill="${sig.kleur}" text-anchor="${xVan(nu) > X1 - 20 ? 'end' : 'start'}">${sig.f(nu)}</text>`;
  });
  /* de streep die het moment aanwijst */
  s += `<line data-nu="1" x1="${f1(xVan(nu))}" x2="${f1(xVan(nu))}" y1="14" y2="${HOOG - 12}" stroke="${INKT}" stroke-width="1.6"/>`;
  return { svg: s + '</svg>', tekst: TEKSTEN[zinNr(t)] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function latchAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 32000, fasen: FASEN,
    naam: 'Vier lijnen in de tijd: de klok, de ingang D, de uitgang van een latch en de uitgang van een flipflop. De latch volgt D zolang de klok hoog is. De flipflop verandert alleen op een flank.',
    teken: t => beeld(t)
  };
}
