/* De badkuip — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een bad met een kraan en een afvoer. Stroomt er evenveel in als uit, dan blijft het peil gelijk.
   Daarna verandert er één ding: er gaat een extra kraantje open (het peil stijgt), of de kraan gaat dicht (het peil zakt).

   Gebruik, in de uitleghulp.js van een lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { badAnimatie } from '../badkuip.js';
     badAnimatie('badkuip');
   en in de hulptekst: <div data-uh-anim="badkuip"></div>
   Een variant is een instelling, geen kopie:
     badAnimatie('bad-halveren', { model: { begin: 80, vast: 0, halveer: 5, extra: 0, dicht: true, wissel: 10, stap: 5 } });
   `model` verandert getallen van het rekenmodel (zie STANDAARD), `eenheid` en `tijd` de woorden bij de getallen.
   Het peil komt altijd uit `bad`: het wordt nergens met de hand ingevuld.

   Geen DOM: `bad`, `modeltijd`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/badkuip.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', WATER = '#3f74d8', TEKEN = '#c2410c';   // inkt, bijtekst, water (zoals in het labbeeld van Kringlopen), vergelijking
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen van het model. Hoeveelheden in liter, tijd in minuten.
    begin: het peil aan het begin · vast: wat er per minuut door de afvoer gaat, wat het peil ook is · halveer: de tijd waarin het
    peil halveert als er niets bij komt (0 = de afvoer hangt niet van het peil af) · extra: wat het extra kraantje per minuut geeft
    · dicht: true = op het wisselmoment gaat de kraan dicht · wissel: het moment waarop het extra kraantje opengaat of de kraan
    dichtgaat · stap: de tijd tussen twee stilstaande beelden · max: de inhoud van het bad.
    De kraan staat niet in de lijst: hij geeft precies wat er aan het begin door de afvoer gaat. Zo begint het bad altijd in balans. */
export const STANDAARD = { begin: 50, vast: 20, halveer: 0, extra: 4, dicht: false, wissel: 4, stap: 2, max: 100 };
export const FASEN = 6;
const STAPPEN = 4000;

/** Wat er per minuut door de afvoer gaat bij een peil: een vast deel, plus een deel dat meegroeit met het peil. Een leeg bad geeft niets. */
export const afvoer = (peil, m = STANDAARD) => peil > 0 ? m.vast + (m.halveer ? peil * Math.LN2 / m.halveer : 0) : 0;
/** Wat de kraan per minuut geeft als hij open is: evenveel als de afvoer aan het begin. */
export const kraan = (m = STANDAARD) => afvoer(m.begin, m);
/** Wat er op tijdstip tau (in minuten) per minuut in het bad komt, per kraan. */
export const toevoer = (tau, m = STANDAARD) => ({ kraan: m.dicht && tau >= m.wissel ? 0 : kraan(m), extra: m.extra && tau >= m.wissel ? m.extra : 0 });
/** Hoe snel het peil verandert: wat erin komt, min wat eruit gaat. Dit is het hele model. */
export const helling = (tau, peil, m = STANDAARD) => { const i = toevoer(tau, m); return i.kraan + i.extra - afvoer(peil, m); };
/** De tijd die de animatie doorloopt, in minuten. */
export const duur = (m = STANDAARD) => (FASEN - 1) * m.stap;

const tabellen = new Map();
/* Rekent het peil één keer door, in 4000 kleine stappen (middelpuntsmethode). `door` telt op hoeveel er door elke opening ging. */
function tabel(m) {
  const sleutel = JSON.stringify(m); if (tabellen.has(sleutel)) return tabellen.get(sleutel);
  const h = duur(m) / STAPPEN, peil = [m.begin], door = { kraan: [0], extra: [0], afvoer: [0] };
  for (let i = 0; i < STAPPEN; i++) {
    const tm = (i + .5) * h, half = Math.max(0, peil[i] + h / 2 * helling(i * h, peil[i], m)), inn = toevoer(tm, m), uit = afvoer(half, m);
    peil.push(Math.max(0, peil[i] + h * (inn.kraan + inn.extra - uit)));
    door.kraan.push(door.kraan[i] + h * inn.kraan); door.extra.push(door.extra[i] + h * inn.extra); door.afvoer.push(door.afvoer[i] + h * uit);
  }
  const T = { peil, door }; tabellen.set(sleutel, T); return T;
}
const lees = (lijst, x) => { const p = klem(x) * STAPPEN, i = Math.min(STAPPEN - 1, Math.floor(p)); return lijst[i] + (lijst[i + 1] - lijst[i]) * (p - i); };

/** Rekenmodel: het bad op tijdstip tau (in minuten). Het peil, wat er per minuut in komt (per kraan) en uit gaat,
    en wat er tot nu toe door elke opening is gegaan. */
export function bad(tau, m = STANDAARD) {
  const T = tabel(m), x = tau / duur(m), peil = lees(T.peil, x), i = toevoer(tau, m);
  return { peil, kraan: i.kraan, extra: i.extra, uit: afvoer(peil, m), door: { kraan: lees(T.door.kraan, x), extra: lees(T.door.extra, x), afvoer: lees(T.door.afvoer, x) } };
}

/* Tijdlijn. De animatie loopt naar een rond moment (0, 1, 2 … keer `stap` minuten), staat daar even stil en loopt dan door.
   Bij "minder beweging" toont de leerling t = 0, 0,2, 0,4, 0,6, 0,8 en 1: dat zijn precies die ronde momenten. */
const RUST = .03;
/** De tijd in het model (in minuten) die bij tijdstip t van de animatie (0 tot 1) hoort. */
export function modeltijd(t, m = STANDAARD) {
  const n = FASEN - 1, k = Math.round(klem(t) * n), d = klem(t) - k / n;
  if (Math.abs(d) <= RUST) return k * m.stap;
  const van = d > 0 ? k : k - 1;
  return (van + (klem(t) - van / n - RUST) / (1 / n - 2 * RUST)) * m.stap;
}
/** De tijdstippen waarop een nieuwe fase begint: de momenten waarop de animatie op een rond moment aankomt. */
export const GRENZEN = Array.from({ length: FASEN - 1 }, (_, i) => (i + 1) / (FASEN - 1) - RUST);

function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) };
  if (m.dicht && !(m.halveer > 0 && m.vast === 0 && m.stap === m.halveer && !m.extra)) throw new Error('badkuip: kraan dicht vraagt halveer > 0, vast = 0, extra = 0 en stap = halveer');
  if (!m.dicht && !(m.extra > 0)) throw new Error('badkuip: zonder kraan dicht is er een extra kraantje nodig');
  if (m.wissel !== 2 * m.stap) throw new Error('badkuip: het wisselmoment is het derde beeld (wissel = 2 × stap)');
  return m;
}
/** Wat er op tijdstip t te zien is: de tijd in het model, de fase, het bad, en of het peil stijgt (1), gelijk blijft (0) of zakt (−1). */
export function toestand(t, inst) {
  const m = model(inst), tau = modeltijd(t, m), B = bad(tau, m), netto = B.kraan + B.extra - B.uit;
  return { ...B, tau, fase: Math.min(FASEN - 1, Math.floor(tau / m.stap + 1e-9)), richting: Math.abs(netto) < 1e-9 ? 0 : Math.sign(netto) };
}

/** Een getal zoals het in het beeld en in de zinnen staat: heel als het heel is, anders één decimaal met een komma. */
export const getal = x => Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : x.toFixed(1).replace('.', ',');
/** Het peil zoals het in het beeld staat: hele liters. */
export const liters = x => String(Math.round(x));
const NAMEN = { eenheid: 'liter', tijd: ['minuut', 'minuten'] };

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model, op het stilstaande beeld van die fase. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), e = I.eenheid, [min, minuten] = I.tijd, per = `${e} per ${min}`;
  const S = Array.from({ length: FASEN }, (_, i) => bad(i * m.stap, m)), na = i => `${getal(i * m.stap)} ${minuten}`;
  const begin = [
    `In het bad zit ${liters(S[0].peil)} ${e}. Uit de kraan komt ${getal(S[0].kraan)} ${per}. Door de afvoer gaat ook ${getal(S[0].uit)} ${per} weg.`,
    `Na ${na(1)} zit er nog steeds ${liters(S[1].peil)} ${e} in het bad. Er stroomt evenveel in als uit, dus het peil blijft gelijk.`
  ];
  if (m.dicht) return [...begin,
    `Na ${na(2)} gaat de kraan dicht. Er komt niets meer in. Door de afvoer gaat nog ${getal(S[2].uit)} ${per} weg.`,
    `${getal(m.stap)} ${minuten} later is het peil gehalveerd: ${liters(S[3].peil)} ${e}. Bij een lager peil stroomt er minder weg: nog ${getal(S[3].uit)} ${per}.`,
    `Weer ${getal(m.stap)} ${minuten} later is het peil opnieuw gehalveerd: ${liters(S[4].peil)} ${e}. Door de afvoer gaat nog ${getal(S[4].uit)} ${per} weg.`,
    `En weer ${getal(m.stap)} ${minuten} later: ${liters(S[5].peil)} ${e}. Het peil halveert elke ${getal(m.halveer)} ${minuten}. Het bad raakt dus steeds langzamer leeg.`
  ];
  return [...begin,
    `Na ${na(2)} gaat er een extra kraantje open. Daar komt ${getal(S[2].extra)} ${per} uit. Door de afvoer gaat nog steeds ${getal(S[2].uit)} ${per} weg.`,
    `Er komt nu ${getal(S[3].kraan + S[3].extra)} ${per} in en er gaat ${getal(S[3].uit)} uit. Het peil stijgt: na ${na(3)} is het ${liters(S[3].peil)} ${e}.`,
    `Na ${na(4)} is het peil ${liters(S[4].peil)} ${e}. Er komt nog steeds meer in dan er uit gaat.`,
    `Na ${na(5)} is het peil ${liters(S[5].peil)} ${e}. Het peil stijgt door, zolang het extra kraantje open staat.`
  ];
}

/* Maten van de tekening (viewBox 360 × 264). Het bad is van boven open; de afvoer zit in de bodem en is van onderen open. */
const X0 = 14, X1 = 346, BX0 = 64, BX1 = 250, BY0 = 104, BY1 = 194, MID = 157, PIJP = 9, UIT = 226, LEIDING = 64, TUIT = 78;
const KRAAN = { kraan: { x: 100, van: X0, dik: 7, knop: 54 }, extra: { x: 214, van: X1, dik: 5, knop: 292 } };
const f1 = x => x.toFixed(1);
/** De hoogte van het wateroppervlak in de tekening bij een peil. */
export const peilY = (peil, m = STANDAARD) => BY1 - klem(peil / m.max) * (BY1 - BY0);
/** De breedte van een straal water: breder bij meer liter per minuut. */
export const straal = stroom => 2 + stroom * .3;
const RICHTING = { '1': ['stijgt', '&gt;'], '0': ['blijft gelijk', '='], '-1': ['zakt', '&lt;'] };

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = toestand(t, inst), y = peilY(S.peil, m), [woord, teken] = RICHTING[S.richting];
  /* pijlpunten naast een straal: ze schuiven alleen op als er water stroomt (hun plek volgt uit wat er al doorheen ging) */
  const punten = (naam, x, y0, y1) => Array.from({ length: 2 }, (_, j) => { const py = y0 + 4 + (y1 - y0 - 12) * ((S.door[naam] / m.max * 9 + j / 2) % 1); return `<path data-punt="${naam}" d="M${x - 5} ${f1(py)}l5 6l5 -6" fill="none" stroke="${ZACHT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');
  let s = `<svg viewBox="0 0 360 264" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-richting="${S.richting}" x="${X0}" y="22" font-size="17" font-weight="700" fill="${INKT}">Het peil ${woord}</text>`;
  s += `<text x="${X1}" y="22" text-anchor="end" fill="${INKT}"><tspan font-size="14">na </tspan><tspan data-tijd font-size="19" font-weight="700">${Math.floor(S.tau + 1e-9)}</tspan><tspan font-size="14"> ${I.tijd[1]}</tspan></text>`;
  /* het water in het bad, met het peil aan het begin als stippellijn */
  s += `<rect data-water x="${BX0}" y="${f1(y)}" width="${BX1 - BX0}" height="${f1(BY1 - y)}" fill="${WATER}" fill-opacity=".3"/>`;
  s += `<line x1="${BX0}" y1="${f1(y)}" x2="${BX1}" y2="${f1(y)}" stroke="${WATER}" stroke-width="2.5"/>`;
  s += `<line data-begin x1="${BX0}" y1="${f1(peilY(m.begin, m))}" x2="${BX1}" y2="${f1(peilY(m.begin, m))}" stroke="${ZACHT}" stroke-width="1.6" stroke-dasharray="6 4"/>`;
  /* de kranen: een leiding met een knop erin (streep mee met de leiding = open, dwars = dicht) en een straal tot op het water */
  for (const naam of ['kraan', 'extra']) {
    const K = KRAAN[naam], links = naam === 'kraan', stroom = S[naam];
    if (!links && !(m.extra && S.tau >= m.wissel)) continue;   // het extra kraantje komt er pas bij op het wisselmoment
    if (stroom > 0) s += `<rect data-straal="${naam}" x="${f1(K.x - straal(stroom) / 2)}" y="${TUIT}" width="${f1(straal(stroom))}" height="${f1(y - TUIT)}" fill="${WATER}"/>` + punten(naam, K.x + (links ? 14 : -14), TUIT, y);
    s += `<path d="M${K.van} ${LEIDING}H${K.x}V${TUIT}" fill="none" stroke="${INKT}" stroke-width="${K.dik}" stroke-linejoin="round"/>`;
    const kx = K.knop; s += `<circle cx="${kx}" cy="${LEIDING}" r="8" fill="#fff" stroke="${INKT}" stroke-width="2"/><path data-knop="${naam}" data-stand="${stroom > 0 ? 'open' : 'dicht'}" d="${stroom > 0 ? `M${kx - 5} ${LEIDING}h10` : `M${kx} ${LEIDING - 5}v10`}" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/>`;
    s += links
      ? `<text x="${X0}" y="48" fill="${INKT}"><tspan font-size="15">kraan </tspan><tspan data-stroom="kraan" font-size="19" font-weight="700">${getal(stroom)}</tspan></text>`
      : `<text x="${X1}" y="48" text-anchor="end" fill="${INKT}"><tspan font-size="15">extra kraantje </tspan><tspan data-stroom="extra" font-size="19" font-weight="700">${getal(stroom)}</tspan></text>`;
  }
  /* de afvoer: een open pijp in de bodem */
  if (S.uit > 0) s += `<rect data-straal="afvoer" x="${f1(MID - Math.min(PIJP * 2 - 4, straal(S.uit)) / 2)}" y="${BY1 - 1}" width="${f1(Math.min(PIJP * 2 - 4, straal(S.uit)))}" height="${UIT - BY1 + 9}" fill="${WATER}"/>` + punten('afvoer', MID - PIJP - 12, BY1 + 2, UIT + 8);
  /* het bad: wanden en bodem, met een opening waar de afvoer zit */
  s += `<path d="M${BX0 - 7} ${BY0}H${BX0}V${BY1}H${MID - PIJP}V${UIT}M${MID + PIJP} ${UIT}V${BY1}H${BX1}V${BY0}H${BX1 + 7}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  /* de getallen: het peil rechts naast het bad, op de hoogte van het water, de afvoer naast de pijp, en de vergelijking tussen wat erin komt en eruit gaat */
  s += `<text x="${BX1 + 14}" y="${f1(y + 6)}" fill="${INKT}"><tspan data-peil font-size="19" font-weight="700">${liters(S.peil)}</tspan><tspan font-size="14"> ${I.eenheid}</tspan></text>`;
  s += `<text x="${MID + PIJP + 10}" y="220" fill="${INKT}"><tspan font-size="15">afvoer </tspan><tspan data-stroom="afvoer" font-size="19" font-weight="700">${getal(S.uit)}</tspan></text>`;
  s += `<text data-teken x="${X0}" y="220" font-size="16" font-weight="700" fill="${TEKEN}">in ${teken} uit</text>`;
  /* legenda */
  s += `<line x1="${X0}" y1="241" x2="${X0 + 24}" y2="241" stroke="${ZACHT}" stroke-width="1.6" stroke-dasharray="6 4"/><text x="${X0 + 32}" y="246" font-size="14" fill="${INKT}">peil aan het begin</text>`;
  s += `<text x="${X0}" y="260" font-size="14" fill="${INKT}">getallen bij kraan en afvoer: ${I.eenheid} per ${I.tijd[0]}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met eventueel andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function badAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const dicht = model(inst).dicht;
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: `Een bad met een kraan en een afvoer. Eerst stroomt er evenveel in als uit en blijft het peil gelijk. Daarna ${dicht ? 'gaat de kraan dicht en zakt het peil' : 'gaat er een extra kraantje open en stijgt het peil'}.`,
    teken: t => beeld(t, inst)
  };
}
