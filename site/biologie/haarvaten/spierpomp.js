/* De spierpomp — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een vat met twee kleppen boven elkaar en een spier ernaast. De spier knijpt: de druk tussen de kleppen stijgt, de onderste
   klep wordt dichtgeduwd en de bovenste gaat open. De spier ontspant: de bovenste klep valt dicht, de onderste gaat open en
   het vat vult zich van onderaf.

   Gebruik, in uitleghulp.js van dit lab (gedeeld/uitleghulp.js is dan al geladen door labschil.js):
     import { pompAnimatie } from './spierpomp.js';
     pompAnimatie('spierpomp-ader');
     pompAnimatie('spierpomp-lymfe', LYMFE);
   en in de hulptekst: <div data-uh-anim="spierpomp-ader"></div>
   Ader en lymfevat zijn dezelfde animatie. Het verschil is een instelling: `vat`, `vloeistof` en `spier` (met lidwoord, voor de
   zinnen), `kort` en `spierkort` (voor in het beeld), `kleur` en `model` (andere getallen voor het rekenmodel).

   Hergebruikt uit ../klepregel.js, zonder dat bestand te veranderen: de klepregel zelf (`stroom`: een klep laat alleen iets door
   als de druk ervóór hoger is), de vloeiende heuvel (`voorDruk`, hier de kracht van de spier) en de schrijfwijze van een druk
   (`kpa`). Het model `drukken` van de klepregel past niet: dat heeft één klep en een druk die is opgelegd. Hier zijn er twee
   kleppen en volgt de druk ertussen uit hoe vol het vat is.

   Geen DOM: `model`, `stand`, `momenten`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/spierpomp.test.mjs */
import { stroom, voorDruk, kpa } from '../klepregel.js';
export { kpa };

const INKT = '#16233b', ZACHT = '#4f5a6e', BLOED = '#c93a2e', DUW = '#c2410c', SPIER = ['#e3a39a', '#c8322a'];
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen van het model. Drukken in kPa, tijd van 0 tot 1 (de spier knijpt één keer en ontspant weer).
    onder, boven: de druk onder de onderste en boven de bovenste klep; die twee blijven gelijk, want daar is het vat lang.
    top: hoeveel druk de spier er op zijn hoogst bij zet · begin, piek, eind: wanneer de spier begint te knijpen, het hardst
    knijpt en weer slap is · rek: hoeveel procent inhoud het stuk tussen de kleppen kwijtraakt per kPa · volg: hoe stroef een
    open klep is · max: het eind van de schaal van de drukbalken. */
export const STANDAARD = { onder: 2.6, boven: 3.4, top: 2, begin: .09, piek: .48, eind: .87, rek: 30, volg: .0014, max: 5 };
/** De instelling voor een lymfevat: andere namen, een andere kleur en lagere drukken. */
export const LYMFE = { vat: 'het lymfevat', kort: 'lymfevat', vloeistof: 'de lymfe', spier: 'de spier', spierkort: 'spier', kleur: '#4d8a3d', model: { onder: .3, boven: 1.2, top: 2.4, rek: 20, volg: .0014, max: 2 } };
const NAMEN = { vat: 'de ader', kort: 'ader', vloeistof: 'het bloed', spier: 'de beenspier', spierkort: 'beenspier', kleur: BLOED };
export const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });

/** Een klep heet open vanaf dit drukverschil (kPa). Dat is de helft van de kleinste stap die het beeld toont. Bij een kleiner
    verschil staat ze op een kier die je niet ziet en waar bijna niets door gaat (de test bewaakt hoeveel). */
export const KIER = .05;
const STAPPEN = 4000;

/** De kracht van de spier op het vat, als druk: nul, een vloeiende heuvel tot `top`, weer nul. Dit is de aandrijving. */
export const knijp = (x, m = STANDAARD) => voorDruk(x, { laag: 0, top: m.top, begin: m.begin, piek: m.piek, eind: m.eind });
/** De druk tussen de kleppen: de druk van een vol, slap vat, plus wat de spier erbij zet, min wat wegvalt doordat het vat leger is. */
export const tussenDruk = (kn, inhoud, m = STANDAARD) => m.onder + kn - (100 - inhoud) / m.rek;
/** Wat er door de twee kleppen gaat (procent van de inhoud per tijdseenheid). Voor allebei geldt de klepregel uit klepregel.js. */
export const stromen = (tussen, m = STANDAARD) => ({ onder: stroom(m.onder, tussen, m), boven: stroom(tussen, m.boven, m) });

const tabellen = new Map();
/* Rekent de inhoud tussen de kleppen één keer door, in 4000 kleine stappen (middelpuntsmethode): erbij door de onderste klep,
   eraf door de bovenste. `in` en `uit` tellen op hoeveel er door elke klep ging. */
function tabel(m) {
  const sleutel = JSON.stringify(m); if (tabellen.has(sleutel)) return tabellen.get(sleutel);
  const h = 1 / STAPPEN, inhoud = [100], inn = [0], uit = [0], Q = (x, v) => stromen(tussenDruk(knijp(x, m), v, m), m);
  for (let i = 0; i < STAPPEN; i++) {
    const x = i * h, a = Q(x, inhoud[i]), b = Q(x + h / 2, inhoud[i] + h / 2 * (a.onder - a.boven));
    inhoud.push(inhoud[i] + h * (b.onder - b.boven)); inn.push(inn[i] + h * b.onder); uit.push(uit[i] + h * b.boven);
  }
  const T = { inhoud, in: inn, uit }; tabellen.set(sleutel, T); return T;
}
const lees = (lijst, x) => { const p = klem(x) * STAPPEN, i = Math.min(STAPPEN - 1, Math.floor(p)); return lijst[i] + (lijst[i + 1] - lijst[i]) * (p - i); };

/** Rekenmodel: alles op tijdstip x (0 tot 1). De drie drukken, de inhoud tussen de kleppen (procent van vol), de kracht van de
    spier, en per klep het drukverschil, of ze open is, de stroom en wat er tot nu toe doorheen ging. */
export function stand(x, m = STANDAARD) {
  const T = tabel(m), kn = knijp(klem(x), m), inhoud = lees(T.inhoud, x), tussen = tussenDruk(kn, inhoud, m), Q = stromen(tussen, m);
  const klep = (verschil, st, door) => ({ verschil, open: verschil >= KIER, stroom: st, door });
  return { onder: m.onder, tussen, boven: m.boven, inhoud, knijp: kn,
    klepOnder: klep(m.onder - tussen, Q.onder, lees(T.in, x)), klepBoven: klep(tussen - m.boven, Q.boven, lees(T.uit, x)) };
}

/** De vier momenten waarop een klep omklapt: { bovenOpen, bovenDicht, onderOpen, onderDicht }, elk met het tijdstip x. */
export function momenten(m = STANDAARD) {
  const uit = {}, d = { boven: i => stand(i / STAPPEN, m).klepBoven.verschil - KIER, onder: i => stand(i / STAPPEN, m).klepOnder.verschil - KIER };
  for (const k of ['boven', 'onder']) for (let i = 1; i <= STAPPEN; i++) {
    const a = d[k](i - 1), b = d[k](i); if ((a >= 0) === (b >= 0)) continue;
    const naam = k + (b >= 0 ? 'Open' : 'Dicht'); if (!uit[naam]) uit[naam] = { x: (i - 1 + a / (a - b)) / STAPPEN };
  }
  return uit;
}

export const FASEN = 6;
/** De grenzen tussen de zes fasen komen uit het model: de spier begint te knijpen, de bovenste klep gaat open, de bovenste klep
    valt dicht, de onderste klep gaat open, de onderste klep valt dicht. Bij "minder beweging" ziet de leerling x = 0, 0,2, 0,4,
    0,6, 0,8 en 1: dat is precies één beeld per fase (de test bewaakt dat, ook voor het lymfevat). */
export const grenzen = (m = STANDAARD) => { const k = momenten(m); return [m.begin, k.bovenOpen.x, k.bovenDicht.x, k.onderOpen.x, k.onderDicht.x]; };

/** Wat er op tijdstip t te zien is: de stand van het model, de fase en hoe ver elke klep open staat (0 = dicht, 1 = open).
    De slippen gaan bewegen op het moment dat de klep open heet (bij KIER) en liggen 0,12 kPa verder helemaal langs de wand. */
export function toestand(t, inst) {
  const m = model(inst), S = stand(t, m), slip = v => klem((v - KIER) / .12);
  return { ...S, fase: grenzen(m).filter(g => t >= g).length, slipOnder: slip(S.klepOnder.verschil), slipBoven: slip(S.klepBoven.verschil) };
}

const hoofd = s => s[0].toUpperCase() + s.slice(1);
/** De zes vaste zinnen, één per fase. Elk getal komt uit het model: de drukken op het stilstaande beeld van die fase. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = Array.from({ length: FASEN }, (_, i) => stand(i / (FASEN - 1), m)), d = i => kpa(S[i].tussen);
  return [
    `${hoofd(I.spier)} is ontspannen. Tussen de kleppen is de druk ${d(0)} kPa, net als eronder. Erboven is de druk ${kpa(m.boven)} kPa. Beide kleppen zijn dicht.`,
    `${hoofd(I.spier)} knijpt in ${I.vat}. De druk tussen de kleppen stijgt: ${d(1)} kPa. Dat is hoger dan eronder, dus de onderste klep wordt dichtgeduwd. De bovenste is ook nog dicht.`,
    `De druk tussen de kleppen is nu ${d(2)} kPa. Dat is hoger dan erboven (${kpa(m.boven)} kPa). ${hoofd(I.vloeistof)} duwt de bovenste klep open en stroomt omhoog.`,
    `${hoofd(I.spier)} ontspant. De druk tussen de kleppen zakt: ${d(3)} kPa. Dat is lager dan erboven. ${hoofd(I.vloeistof)} wil terugzakken en duwt de bovenste klep dicht.`,
    `De druk tussen de kleppen is nu ${d(4)} kPa. Dat is lager dan eronder (${kpa(m.onder)} kPa). ${hoofd(I.vloeistof)} duwt de onderste klep open en vult ${I.vat} van onderaf.`,
    `${hoofd(I.vat)} is weer vol. De druk tussen de kleppen is terug op ${d(5)} kPa. Beide kleppen zijn dicht. ${hoofd(I.vloeistof)} is één stap omhoog geschoven.`
  ];
}

/* Maten van de tekening (viewBox 360 × 322). Het vat staat rechtop en is boven en onder open: daar stroomt de vloeistof in en uit.
   De spier ligt links tegen het stuk tussen de kleppen. Rechts staan de drie drukken, elk op de hoogte van haar eigen ruimte. */
const CX = 150, W = 22, TOP = 30, BODEM = 292, KB = 112, KO = 214, X0 = 198, X1 = 350;
const PLEK = { boven: (TOP + KB) / 2, tussen: (KB + KO) / 2, onder: (KO + BODEM) / 2 };
const f1 = x => x.toFixed(1);

/** Hoe ver de spier de wand naar binnen duwt (in px, op het diepste punt). De oppervlakte die het stuk tussen de kleppen in de
    tekening kwijtraakt, is precies het deel van de inhoud dat volgens het model weg is. */
export const deuk = inhoud => 4 * W * (100 - inhoud) / 100;
const vorm = y => Math.sin(Math.PI * klem((y - KB) / (KO - KB))) ** 2;
/** De breedte van een drukbalk: recht evenredig met de druk, voor alle drie op dezelfde schaal. */
export const balk = (druk, m = STANDAARD) => (X1 - X0) * klem(druk / m.max);

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = toestand(t, inst), D = deuk(S.inhoud), kr = S.knijp / m.top;
  const links = y => CX - W + D * vorm(y), wand = Array.from({ length: 35 }, (_, i) => { const y = KB + (KO - KB) * i / 34; return `${f1(links(y))} ${f1(y)}`; });
  const vol = druk => (.1 + klem(druk / m.max) * .45).toFixed(3);
  let s = `<svg viewBox="0 0 360 322" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${CX}" y="19" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${I.kort}</text>`;
  /* de spier: dikker en donkerder naarmate ze harder knijpt. Haar rechterrand ligt tegen de wand van het vat. */
  const buik = 16 + 12 * kr, rand = Array.from({ length: 35 }, (_, i) => { const y = KO + 6 - (KO - KB + 12) * i / 34; return `${f1(60 - buik * Math.sin(Math.PI * i / 34))} ${f1(y)}`; });
  const kleur = SPIER.map(k => [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16))), mix = `rgb(${kleur[0].map((a, i) => Math.round(a + (kleur[1][i] - a) * kr)).join(',')})`;
  s += `<path d="M84 ${KB - 6}V62M84 ${KO + 6}V${BODEM - 30}" stroke="#b9a48a" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path data-spier="${kr.toFixed(3)}" d="M${CX - W - 4} ${KB - 6}L${wand.map(p => { const [x, y] = p.split(' '); return `${f1(x - 4)} ${y}`; }).join('L')}L${CX - W - 4} ${KO + 6}L${rand.join('L')}z" fill="${mix}" stroke="#7a2f27" stroke-width="2" stroke-linejoin="round"/>`;
  for (const y of [-26, 0, 26]) s += `<path d="M${f1(66 - buik * .55)} ${PLEK.tussen + y}h${f1(34 + buik * .5)}" stroke="#7a2f27" stroke-opacity=".35" stroke-width="2"/>`;
  s += `<text x="16" y="${KB - 28}" font-size="14" fill="${INKT}">${I.spierkort}</text>`;
  /* de vloeistof in de drie ruimtes: hoe hoger de druk, hoe voller de kleur (het getal staat er altijd bij) */
  s += `<rect x="${CX - W}" y="${TOP}" width="${2 * W}" height="${KB - TOP}" fill="${I.kleur}" fill-opacity="${vol(S.boven)}"/>`;
  s += `<path data-inhoud="${S.inhoud.toFixed(2)}" d="M${wand.join('L')}L${CX + W} ${KO}L${CX + W} ${KB}z" fill="${I.kleur}" fill-opacity="${vol(S.tussen)}"/>`;
  s += `<rect x="${CX - W}" y="${KO}" width="${2 * W}" height="${BODEM - KO}" fill="${I.kleur}" fill-opacity="${vol(S.onder)}"/>`;
  /* de wanden: links met de deuk van de spier, rechts recht */
  s += `<path data-wand d="M${CX - W} ${TOP}L${wand.join('L')}L${CX - W} ${BODEM}M${CX + W} ${TOP}V${BODEM}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`;
  /* stroming: pijlpunten die alleen opschuiven als er echt iets door een klep gaat (hun plek volgt uit wat er al doorheen ging) */
  for (const [k, van, tot] of [['Boven', PLEK.tussen, TOP + 8], ['Onder', BODEM - 8, PLEK.tussen]]) if (S['klep' + k].open) for (let j = 0; j < 3; j++) {
    const y = van + (tot - van) * ((S['klep' + k].door / 12 + j / 3) % 1), x = (links(y) + CX + W) / 2;   // midden in de doorgang, ook waar het vat smal is
    s += `<path data-stroom="${k.toLowerCase()}" d="M${f1(x - 6)} ${f1(y + 4)}l6 -7l6 7" fill="none" stroke="${ZACHT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  /* de twee kleppen: elk twee slippen die vastzitten aan de wand en naar boven wijzen. Dicht raken de punten elkaar, open liggen ze langs de wand. */
  for (const [k, y] of [['Boven', KB], ['Onder', KO]]) for (const r of [-1, 1]) {
    const o = S['slip' + k];
    s += `<path data-slip="${k.toLowerCase()}" d="M${CX + r * W} ${y}L${f1(CX + r * (1.5 + (W - 6.5) * o))} ${f1(y - 17 - 7 * o)}" stroke="${INKT}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  /* de duwpijlen van de spier: dikker als ze harder knijpt, weg als ze slap is */
  if (kr >= .02) for (const y of [-18, 18]) {
    const x1 = links(PLEK.tussen + y) - 8, dik = (2 + 3 * kr).toFixed(1);
    s += `<g data-duw><line x1="${f1(x1 - 20)}" y1="${PLEK.tussen + y}" x2="${f1(x1 - 8)}" y2="${PLEK.tussen + y}" stroke="${DUW}" stroke-width="${dik}"/><path d="M${f1(x1)} ${PLEK.tussen + y}l-9 -6.5v13z" fill="${DUW}"/></g>`;
  }
  /* rechts: per ruimte de naam, de druk en een balk; daartussen of de klep open of dicht is */
  for (const k of ['boven', 'tussen', 'onder']) {
    const y = PLEK[k];
    s += `<text x="${X0}" y="${y - 18}" font-size="14" fill="${INKT}">${k === 'tussen' ? 'tussen de kleppen' : k + ' de kleppen'}</text>`;
    s += `<text x="${X0}" y="${y + 4}" fill="${INKT}"><tspan data-druk="${k}" font-size="19" font-weight="700">${kpa(S[k])}</tspan><tspan font-size="14"> kPa</tspan></text>`;
    s += `<rect x="${X0}" y="${y + 11}" width="${X1 - X0}" height="10" fill="#fff" stroke="${ZACHT}" stroke-width="1.2"/><rect data-balk="${k}" x="${X0}" y="${y + 11}" width="${f1(balk(S[k], m))}" height="10" fill="${I.kleur}"/>`;
  }
  for (const [k, y, naam] of [['Boven', KB, 'bovenste'], ['Onder', KO, 'onderste']]) {
    const open = S['klep' + k].open;
    s += `<line x1="${CX + W + 6}" y1="${y - 8}" x2="${X0 - 6}" y2="${y - 8}" stroke="${ZACHT}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    s += `<text data-klep="${k.toLowerCase()}-${open ? 'open' : 'dicht'}" x="${X0}" y="${y - 3}" font-size="15" font-weight="700" fill="${open ? DUW : INKT}">${naam} klep: ${open ? 'open' : 'dicht'}</text>`;
  }
  /* legenda */
  s += `<line x1="14" y1="311" x2="26" y2="311" stroke="${DUW}" stroke-width="3"/><path d="M34 311l-8 -5v10z" fill="${DUW}"/><text x="41" y="316" font-size="14" fill="${INKT}">${I.spierkort} knijpt</text>`;
  s += `<path d="M${X0 + 2} 315l6 -7l6 7" fill="none" stroke="${ZACHT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="${X0 + 22}" y="316" font-size="14" fill="${INKT}">${I.vloeistof.replace(/^(de|het) /, '')} stroomt</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met de namen, de kleur en eventueel andere getallen als instelling. Doet niets buiten
    de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function pompAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const I = { ...NAMEN, ...inst };
  window.UitlegHulp.animaties[naam] = {
    duur: 24000, fasen: FASEN,
    naam: `${hoofd(I.vat)} met twee kleppen boven elkaar en ${I.spier} ernaast. ${hoofd(I.spier)} knijpt: de onderste klep is dicht en de bovenste gaat open. ${hoofd(I.spier)} ontspant: de bovenste klep valt dicht en de onderste gaat open.`,
    teken: t => beeld(t, inst)
  };
}
