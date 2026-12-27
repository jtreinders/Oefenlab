/* De bal en de trein — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Een tennisbal botst tegen de voorkant van een rijdende trein. Boven: gezien vanuit de trein. De trein staat stil,
   de bal komt aan en kaatst even snel terug. Onder: dezelfde botsing gezien vanaf het perron. De trein rijdt, en de bal
   gaat na de botsing veel sneller dan ervoor. Zo werkt de zwaartekrachtslinger: Jupiter is de trein, de sonde de bal,
   de zon het perron.

   Gebruik, in uitleghulp.js van dit lab:
     import { treinAnimatie } from './bal-en-trein.js';
     treinAnimatie('bal-en-trein');
   Een variant is een instelling, geen kopie: treinAnimatie('naam', { bal: 5, trein: 15 }).

   Het rekenmodel: in het stelsel van de trein keert de snelheid van de bal om (de trein is veel zwaarder). Tussen de twee
   stelsels zit alleen de snelheid van de trein. De plekken in beide delen volgen uit dezelfde klok en dezelfde schaal.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/gravitatie-animaties.test.mjs */
const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GRIJS = '#5b6578', PERRON = '#e9edf3', GEEL = '#d7e84a';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);

/** Snelheden in m/s, gezien vanaf het perron: de bal vliegt naar links, de trein rijdt naar rechts. `duur`: seconden vóór en na de botsing. */
export const STANDAARD = { bal: 10, trein: 20, duur: 0.5 };
export const FASEN = 6;
const model = inst => ({ ...STANDAARD, ...inst });

/** De snelheden van de bal (naar rechts is positief), vóór en na de botsing, in beide stelsels. */
export function snelheden(inst) {
  const m = model(inst), V = m.trein, perronVoor = -m.bal;
  const treinVoor = perronVoor - V;            // naar de trein: de snelheid van de trein gaat eraf
  const treinNa = -treinVoor;                  // in het stelsel van de trein keert de bal om, even snel
  const perronNa = treinNa + V;                // terug naar het perron: de snelheid van de trein komt erbij
  return { V, trein: { voor: treinVoor, na: treinNa }, perron: { voor: perronVoor, na: perronNa } };
}
/** Waar alles is (m) op `tijd` seconden na de botsing (negatief: ervoor), gezien vanuit een stelsel.
    De botsing is op plek 0 en tijd 0. `paal` is een vast punt op het perron. */
export function plek(stelsel, tijd, inst) {
  const S = snelheden(inst), v = S[stelsel], perron = stelsel === 'perron';
  return { bal: (tijd < 0 ? v.voor : v.na) * tijd, trein: perron ? S.V * tijd : 0, paal: perron ? 0 : -S.V * tijd, vBal: tijd < 0 ? v.voor : v.na, vTrein: perron ? S.V : 0, vPaal: perron ? 0 : -S.V };
}

/* Draaiboek. De klok loopt in beide delen even snel: `duur` seconden in STUK van de animatie. */
const STUK = .07;
export const DRAAIBOEK = { trein: .06, perron1: .5, perron2: .66, fasen: [.13, .26, .56, .66, .9] };
/** De tijd op de klok van elk deel. `perron` is null zolang dat deel nog niet begonnen is. */
export function tijdlijn(t, inst) {
  const m = model(inst), D = DRAAIBOEK, loop = (van, n) => klem((t - van) / (n * STUK)); t = klem(t);
  const fase = D.fasen.filter(g => t >= g).length;
  const perron = fase < 2 ? null : t < D.perron2 ? -m.duur * (1 - loop(D.perron1, 1)) : m.duur * loop(D.perron2, 1);
  return { fase, trein: -m.duur + 2 * m.duur * loop(D.trein, 2), perron };
}
export function toestand(t, inst) {
  const L = tijdlijn(t, inst);
  return { fase: L.fase, trein: { tijd: L.trein, ...plek('trein', L.trein, inst) }, perron: { tijd: L.perron, wacht: L.perron === null, ...plek('perron', L.perron === null ? -model(inst).duur : L.perron, inst) } };
}
const ms = v => `${Math.abs(v).toFixed(0)} m/s`;

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const S = snelheden(inst), m = model(inst), g = x => Math.abs(x).toFixed(0);
  return [
    `Gezien vanuit de trein. Voor de machinist staat de trein stil. De bal komt op hem af met ${g(m.bal)} + ${g(S.V)} = ${ms(S.trein.voor)}.`,
    `De bal kaatst terug met dezelfde snelheid: ${ms(S.trein.na)}. Voor de machinist is er niets bijzonders gebeurd.`,
    `Nu dezelfde botsing, gezien vanaf het perron. De trein rijdt met ${ms(S.V)} naar rechts. De bal vliegt hem tegemoet met ${ms(S.perron.voor)}.`,
    `De bal raakt de trein. Vanuit de trein gezien ging hij weg met ${ms(S.trein.na)}. Maar de trein rijdt zelf ook nog ${ms(S.V)}.`,
    `Vanaf het perron tel je de snelheid van de trein erbij: ${g(S.trein.na)} + ${g(S.V)} = ${ms(S.perron.na)}. De bal is veel sneller geworden.`,
    `Vanuit de trein: ${g(S.trein.voor)} heen en ${g(S.trein.na)} terug. Vanaf het perron: ${g(S.perron.voor)} heen en ${g(S.perron.na)} terug. Jupiter is de trein, de sonde is de bal en de zon is het perron.`
  ];
}

/* Maten van de tekening (viewBox 360 × 300): twee delen onder elkaar, met dezelfde schaal. */
const B = 360, DEEL = 144, X0 = 170;
/** px per meter: de bal past na de botsing nog in het onderste deel. */
export function schaal(inst) { const S = snelheden(inst), m = model(inst); return (B - X0 - 16) / (Math.max(Math.abs(S.perron.na), Math.abs(S.trein.voor)) * m.duur); }
const NAAM = { trein: 'Vanuit de trein', perron: 'Vanaf het perron' };
const pijl = (x, y, v, kleur, s0) => { const L = Math.sign(v) * (12 + Math.abs(v) * s0 * .12), k = Math.sign(v) * 6; return `<path d="M${f1(x)} ${y}h${f1(L)}m${-k} -5l${k} 5l${-k} 5" fill="none" stroke="${kleur}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`; };

function deel(naam, P, y, inst) {
  const s0 = schaal(inst), px = x => X0 + x * s0, xt = px(P.trein), xb = px(P.bal) + 7, yb = y + 62, m = model(inst);
  let s = `<g data-deel="${naam}"${P.wacht ? ' opacity=".4"' : ''}>`;
  s += `<text x="8" y="${y + 19}" font-size="15" font-weight="700" fill="${INKT}">${NAAM[naam]}</text>`;
  /* het perron met paaltjes op vaste afstand: in het stelsel van de trein schuiven ze naar links */
  s += `<rect x="0" y="${y + 104}" width="${B}" height="26" fill="${PERRON}"/><line x1="0" y1="${y + 104}" x2="${B}" y2="${y + 104}" stroke="${INKT}" stroke-width="2"/>`;
  const stap = 10, eerste = Math.ceil((-X0 / s0 - P.paal) / stap) * stap;
  for (let q = eerste; px(P.paal + q) < B; q += stap) s += `<path data-paal="${naam}" d="M${f1(px(P.paal + q))} ${y + 104}v-13" stroke="${GRIJS}" stroke-width="4" stroke-linecap="round"/>`;
  if (naam === 'perron') s += `<g data-waarnemer="${naam}" data-x="${f1(px(P.paal + 20))}"><circle cx="${f1(px(P.paal + 20))}" cy="${y + 111}" r="4.5" fill="${INKT}"/><path d="M${f1(px(P.paal + 20))} ${y + 116}v10" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/></g>`;
  /* de trein: de voorkant is de plek waar de bal botst */
  s += `<path data-trein="${naam}" data-x="${f1(xt)}" d="M-20 ${y + 36}H${f1(xt - 16)}Q${f1(xt)} ${y + 38} ${f1(xt)} ${y + 62}V${y + 92}H-20Z" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>`;
  s += `<rect x="${f1(xt - 44)}" y="${y + 46}" width="26" height="18" rx="3" fill="${PERRON}" stroke="${INKT}" stroke-width="2"/>`;
  for (const k of [28, 78]) s += `<circle cx="${f1(xt - k)}" cy="${y + 97}" r="6.5" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>`;
  if (!P.wacht) {
    s += P.vTrein ? pijl(xt - 38, y + 79, P.vTrein, BLAUW, s0) + `<text data-snelheid="trein-${naam}" x="${f1(xt - 42)}" y="${y + 84}" font-size="14" text-anchor="end" fill="${BLAUW}">${ms(P.vTrein)}</text>`
      : `<text data-snelheid="trein-${naam}" x="${f1(xt - 52)}" y="${y + 84}" font-size="14" text-anchor="end" fill="${BLAUW}">staat stil</text>`;
    if (P.vPaal) s += pijl(B - 12, y + 118, P.vPaal, GRIJS, s0) + `<text x="${B - 58}" y="${y + 123}" font-size="14" text-anchor="end" fill="${INKT}">het perron: ${ms(P.vPaal)}</text>`;
    /* de bal met zijn snelheid erboven */
    /* op het moment van de botsing zelf staat er geen snelheid bij de bal */
    const lang = Math.sign(P.vBal) * (12 + Math.abs(P.vBal) * s0 * .12), xp = Math.min(xb, B - 8 - Math.max(0, lang));   // de pijl blijft binnen het beeld
    if (Math.abs(P.tijd) > 1e-9) s += pijl(xp, yb - 16, P.vBal, VAK, s0) + `<text data-snelheid="bal-${naam}" x="${f1(klem(xp + lang / 2, 30, B - 30))}" y="${yb - 26}" font-size="15" font-weight="700" text-anchor="middle" fill="${VAK}">${ms(P.vBal)}</text>`;
  }
  s += `<circle data-bal="${naam}" data-x="${f1(xb - 7)}" cx="${f1(xb)}" cy="${yb}" r="7" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/>`;
  return s + '</g>';
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst);
  const svg = `<svg viewBox="0 0 ${B} ${2 * DEEL + 8}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${deel('trein', S.trein, 0, inst)}${deel('perron', S.perron, DEEL + 6, inst)}</svg>`;
  return { svg, tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function treinAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 30000, fasen: FASEN,
    naam: 'Een tennisbal botst tegen de voorkant van een trein. Boven: gezien vanuit de trein kaatst de bal even snel terug. Onder: gezien vanaf het perron is de bal na de botsing veel sneller.',
    teken: t => beeld(t, inst)
  };
}
