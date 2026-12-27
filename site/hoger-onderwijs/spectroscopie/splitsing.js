/* De buren splitsen het signaal — één verklarende animatie voor de hulpknoppen in Uitleg (uitrol #2275, ideeën #2266).

   Spectroscopie, stap Splitsing: de n+1-regel. Eén lijn (een signaal zonder buren). Er komt steeds één buur-H bij.
   Elke buur kan met het magneetveld mee staan of ertegenin: elke lijn splitst dan in twee halve lijnen, een halve
   koppeling naar links en een halve naar rechts. Lijnen die op dezelfde plek uitkomen, stapelen op elkaar.
   Zo ontstaan 1 : 1, 1 : 2 : 1 en 1 : 3 : 3 : 1, en blijft de totale hoogte gelijk.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`):
     import { splitsAnimatie } from './splitsing.js';
     splitsAnimatie('buren-splitsen');
   en in de hulptekst: <div data-uh-anim="buren-splitsen"></div>

   De verhoudingen worden nergens ingevuld: ze volgen uit "elke lijn splitst in twee" (`stukjes`, `lijnen`).
   Geen DOM: alles hieronder draait ook in Node. Getest met: node --test bronnen/tests/splitsing-nmr.test.mjs */

const INKT = '#16233b', VAK = '#6d28d9', GRIJS = '#5b6578', ZACHT = '#ede9fe';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const glad = x => x * x * (3 - 2 * x);

export const MEEST = 3, FASEN = MEEST + 1;          // 0, 1, 2 en 3 buren: vier stilstaande beelden
export const NAMEN = ['singlet', 'doublet', 'triplet', 'kwartet'];

/* Maten van de tekening (viewBox 360 × 250). */
const B = 360, HOOG = 250, MIDDEN = 180, GROND = 196, TOP = 76, VOL = GROND - TOP, J = 46, DIK = 7;

/** De stukjes van het signaal bij n buren die er helemaal zijn, terwijl buur n + 1 erbij komt (deel 0 tot 1).
    Elke buur staat mee (+½) of tegen (−½). Een stukje is één combinatie van alle buren.
    Geeft per stukje { x, h }: de plek in eenheden van de koppeling J (0 = het midden) en de hoogte (samen 1). */
export function stukjes(n, deel = 0) {
  let lijst = [0];
  for (let i = 0; i < n; i++) lijst = lijst.flatMap(x => [x - .5, x + .5]);
  if (deel > 0) lijst = lijst.flatMap(x => [x - .5 * deel, x + .5 * deel]);
  return lijst.map(x => ({ x, h: 1 / lijst.length }));
}

/** De lijnen die je ziet bij n buren: stukjes op dezelfde plek tellen op. Geeft [{ x, h, aantal }] van links naar rechts. */
export function lijnen(n) {
  const per = new Map();
  for (const s of stukjes(n)) { const l = per.get(s.x) || { x: s.x, h: 0, aantal: 0 }; l.h += s.h; l.aantal++; per.set(s.x, l); }
  return [...per.values()].sort((a, b) => a.x - b.x);
}
/** De verhouding van de lijnen bij n buren, bijvoorbeeld [1, 2, 1]. */
export const verhouding = n => lijnen(n).map(l => l.aantal);

const RUST = .4;   // het eerste stuk van een fase staat het beeld stil: tijd om de zin te lezen
/** De tijdlijn. t = 0, 1/3, 2/3 en 1 zijn de stilstaande beelden (ook bij "minder beweging").
    Geeft het aantal buren dat er helemaal is (n) en hoe ver de volgende buur is (deel, 0 tot 1). */
export function stand(t) {
  const x = klem(t) * MEEST, n = Math.min(MEEST, Math.floor(x + 1e-9)), u = x - n;
  if (n === MEEST || u <= RUST) return { n, deel: 0 };
  return { n, deel: glad((u - RUST) / (1 - RUST)) };
}

/** De vier vaste zinnen, één per aantal buren. De verhoudingen komen uit het model. */
export function teksten() {
  const v = n => verhouding(n).join(' : ');
  return [
    'Geen buur-H: het signaal is één lijn. Dat heet een singlet.',
    `Eén buur-H. Zijn magneetje staat met het veld mee of ertegenin. Voor de helft van de moleculen schuift de lijn iets naar links, voor de andere helft naar rechts: een ${NAMEN[1]} (${v(1)}).`,
    `Twee buur-H’s. Elke lijn splitst nog een keer. De twee middelste komen op dezelfde plek uit en tellen op: een ${NAMEN[2]} (${v(2)}).`,
    `Drie buur-H’s. Weer splitst elke lijn in twee. Nu vallen er twee keer drie stukjes samen: een ${NAMEN[3]} (${v(3)}). Bij n buren krijg je n + 1 lijnen.`
  ];
}

const f1 = x => x.toFixed(1);
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = stand(t), L = stukjes(S.n, S.deel), buren = S.n + (S.deel > 0 ? 1 : 0);
  let s = `<svg viewBox="0 0 ${B} ${HOOG}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de buren: elk pijltje is één buur-H; de buur die erbij komt is paars */
  s += `<text x="14" y="26" font-size="14" fill="${INKT}">buur-H’s: <tspan data-teller="buren" font-size="19" font-weight="700">${buren}</tspan></text>`;
  for (let i = 0; i < buren; i++) {
    const x = 150 + i * 34, nieuw = S.deel > 0 && i === buren - 1;
    s += `<g data-buur="${nieuw ? 'nieuw' : 'oud'}" opacity="${nieuw ? f1(.3 + .7 * S.deel) : 1}"><circle cx="${x}" cy="21" r="13" fill="${nieuw ? ZACHT : '#fff'}" stroke="${nieuw ? VAK : INKT}" stroke-width="2"/>`
      + `<text x="${x}" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="${INKT}">H</text></g>`;
  }
  /* de grondlijn van het spectrum */
  s += `<line x1="24" x2="${B - 24}" y1="${GROND}" y2="${GROND}" stroke="${INKT}" stroke-width="2"/>`;
  /* de stukjes: elk stukje is een blokje; blokjes op (bijna) dezelfde plek stapelen */
  const getekend = [];
  for (const k of L) {
    const x = MIDDEN + k.x * J, h = k.h * VOL;
    let onder = 0;
    for (const g of getekend) onder += g.h * klem(1 - Math.abs(g.x - x) / DIK);
    getekend.push({ x, h });
    s += `<rect data-stukje="1" x="${f1(x - DIK / 2)}" y="${f1(GROND - onder - h)}" width="${DIK}" height="${f1(h)}" fill="${VAK}" stroke="#fff" stroke-width="1"/>`;
  }
  /* onder de lijnen: hoeveel stukjes er op elkaar staan (alleen in een stilstaand beeld) */
  if (S.deel === 0) {
    for (const l of lijnen(S.n)) s += `<text data-aantal="${l.aantal}" x="${f1(MIDDEN + l.x * J)}" y="${GROND + 20}" text-anchor="middle" font-size="15" font-weight="700" fill="${INKT}">${l.aantal}</text>`;
    s += `<text x="${MIDDEN}" y="${HOOG - 8}" text-anchor="middle" font-size="15" font-weight="700" fill="${VAK}">${NAMEN[S.n]}</text>`;
    if (S.n > 0) {   // de afstand tussen twee lijnen is de koppeling J
      const a = MIDDEN + lijnen(S.n)[0].x * J, y = TOP - 14;
      s += `<path data-koppeling="1" d="M${f1(a)} ${y}h${J}M${f1(a)} ${y - 5}v10M${f1(a + J)} ${y - 5}v10" fill="none" stroke="${GRIJS}" stroke-width="1.6"/><text x="${f1(a + J / 2)}" y="${y - 6}" text-anchor="middle" font-size="14" font-style="italic" fill="${GRIJS}">J</text>`;
    }
  }
  return { svg: s + '</svg>', tekst: teksten()[buren] };   // tijdens het splitsen staat de zin van de buur die erbij komt er al
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function splitsAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 24000, fasen: FASEN,
    naam: 'Eén lijn van een NMR-signaal. Er komt steeds één buur-H bij en elke lijn splitst in twee. Lijnen die samenvallen tellen op: 1 : 1, 1 : 2 : 1 en 1 : 3 : 3 : 1.',
    teken: t => beeld(t)
  };
}
