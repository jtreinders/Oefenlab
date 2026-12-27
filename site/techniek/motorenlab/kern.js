/* Motorenlab – rekenkern (geen DOM). Getest in bronnen/tests/motorenlab.test.mjs.
 *
 * Krukhoek θ in graden. 0° = bovenste dode punt (BDP).
 *  - Viertakt: 0–720°. 0° is het BDP aan het begin van de inlaatslag.
 *  - Tweetakt: 0–360°. 0° is het BDP waar de verbranding begint.
 *
 * Kleptijden: representatieve waarden voor een gewone personenautomotor
 * (Ferguson & Kirkpatrick, Internal Combustion Engines, 3e druk, tabel 5.1).
 * Poorttijden tweetakt: modelwaarden. Uitlaat- en spoelpoort liggen symmetrisch
 * rond het ODP, omdat de zuiger ze opent en sluit. De inlaat van het carter is
 * een membraanklep; die is open zolang er onderdruk in het carter is.
 */

export const GEOM = {D: 80, S: 86, L: 145};   // boring, slag, lengte drijfstang (mm)

export const MOTOREN = [
  {id: 'viertakt-benzine', naam: 'Viertakt-benzinemotor', kort: 'viertakt-benzine', takt: 4, cyclus: 720,
   brandstof: 'benzine', ontsteking: 'bougie', epsStd: 10},
  {id: 'viertakt-diesel', naam: 'Viertakt-dieselmotor', kort: 'viertakt-diesel', takt: 4, cyclus: 720,
   brandstof: 'diesel', ontsteking: 'zelfontbranding', epsStd: 18},
  {id: 'tweetakt', naam: 'Tweetakt-benzinemotor', kort: 'tweetakt', takt: 2, cyclus: 360,
   brandstof: 'benzine', ontsteking: 'bougie', epsStd: 9},
];
export const motor = id => MOTOREN.find(m => m.id === id) || MOTOREN[0];

export const EPS_MIN = 6, EPS_MAX = 24;

/* ---------- kruk-drijfstangmechanisme ---------- */
const rad = g => g * Math.PI / 180;
export const mod = (a, n) => ((a % n) + n) % n;

/** Afstand van de zuiger tot het BDP in mm (0 bij BDP, S bij ODP). */
export function zuigerweg(theta, S = GEOM.S, L = GEOM.L) {
  const r = S / 2, t = rad(theta), s = Math.sin(t);
  return r * (1 - Math.cos(t)) + L - Math.sqrt(L * L - r * r * s * s);
}
/** Slagvolume van één cilinder in cm³ (D en S in mm). */
export function slagvolume(D, S) { return Math.PI / 4 * D * D * S / 1000; }
/** Compressievolume (cm³) bij een slagvolume en compressieverhouding. */
export function compressievolume(Vs, eps) { return Vs / (eps - 1); }
/** Compressieverhouding ε = (Vs + Vc) / Vc. */
export function compressieverhouding(Vs, Vc) { return (Vs + Vc) / Vc; }
/** Cilindervolume boven de zuiger in cm³. */
export function volume(theta, eps, D = GEOM.D, S = GEOM.S) {
  const Vs = slagvolume(D, S);
  return compressievolume(Vs, eps) + Math.PI / 4 * D * D * zuigerweg(theta, S) / 1000;
}
/** Beweegt de zuiger omhoog of omlaag? */
export function richting(theta) { return mod(theta, 360) < 180 ? 'omlaag' : 'omhoog'; }
/** Snelheidsverhouding: de nokkenas draait half zo snel als de krukas. */
export const nokkenasToerental = n => n / 2;
/** Arbeidsslagen per minuut voor één cilinder. */
export const arbeidsslagenPerMinuut = (takt, n, cil = 1) => (takt === 4 ? n / 2 : n) * cil;

/* ---------- kleppen en poorten ---------- */
export const KLEPPEN = {        // viertakt, in graden krukhoek (0–720)
  inlaat: {open: 715, dicht: 225},  // 5° vóór BDP open, 45° na ODP dicht
  uitlaat: {open: 495, dicht: 10},  // 45° vóór ODP open, 10° na BDP dicht
};
export const POORTEN = {        // tweetakt, in graden krukhoek (0–360)
  uitlaat: {open: 100, dicht: 260},
  spoel: {open: 120, dicht: 240},
  inlaat: {open: 250, dicht: 20},   // membraanklep onder in het carter: open bij onderdruk (zuiger omhoog)
};
/** Positie t (0–1) binnen een open-venster, of -1 als het dicht is. */
function venster(v, theta, n) {
  const duur = mod(v.dicht - v.open, n), t = mod(theta - v.open, n);
  return t <= duur ? t / duur : -1;
}
/** Kleplichting 0–1 (viertakt). */
export function lichting(naam, theta, kleppen = KLEPPEN) {
  const t = venster(kleppen[naam], mod(theta, 720), 720);
  return t < 0 ? 0 : (1 - Math.cos(2 * Math.PI * t)) / 2;
}
export function klepOpen(naam, theta, kleppen = KLEPPEN) {
  const t = venster(kleppen[naam], mod(theta, 720), 720);
  return t > 0 && t < 1;
}
export const poortOpen = (naam, theta) => { const t = venster(POORTEN[naam], mod(theta, 360), 360); return t > 0 && t < 1; };
/** Duur (graden krukhoek) dat een klep open is. */
export const klepDuur = naam => mod(KLEPPEN[naam].dicht - KLEPPEN[naam].open, 720);
/** Klepoverlap rond het BDP tussen uitlaat- en inlaatslag. */
export const klepOverlap = () => mod(KLEPPEN.uitlaat.dicht - KLEPPEN.inlaat.open, 720);

/* ---------- ontsteking ---------- */
export const ONTSTEKINGSVOLGORDE = [1, 3, 4, 2];
export const ONTSTEKING = 345;                       // vonk 15° vóór BDP (benzine)
export const INSPUITING = {begin: 350, eind: 380};   // diesel
/** Verbrandingsfractie 0–1 in de arbeidscyclus. st = storing, cyc = nummer van de werkcyclus. */
export function verbrand(m, theta, st = 'geen', cyc = 0) {
  const c = m.cyclus, th = mod(theta, c);
  if (!ontsteekt(m, st, brandCyclus(m, th, cyc))) return 0;
  const vt = vertraging(st);
  const [b, e] = m.brandstof === 'diesel' ? [352 + vt, 400 + vt] : [ONTSTEKING, 385];
  let x = th;                               // tweetakt: 345–385 loopt over 0° heen
  if (c === 360 && x < 180) x += 360;
  if (x <= b) return 0; if (x >= e) return 1;
  const t = (x - b) / (e - b); return t * t * (3 - 2 * t);
}

/* ---------- slagen en processen ---------- */
export const SLAGEN4 = ['inlaat', 'compressie', 'arbeid', 'uitlaat'];
export const SLAGNAAM = {inlaat: 'inlaatslag', compressie: 'compressieslag', arbeid: 'arbeidsslag', uitlaat: 'uitlaatslag'};
/** De slag waarin de zuiger zit. Tweetakt: arbeid (omlaag) of compressie (omhoog). */
export function slag(m, theta) {
  if (m.takt === 2) return mod(theta, 360) < 180 ? 'arbeid' : 'compressie';
  return SLAGEN4[Math.floor(mod(theta, 720) / 180)];
}
/** Wat er boven de zuiger van een tweetakt gebeurt. */
export function proces2(theta) {
  const th = mod(theta, 360);
  if (poortOpen('spoel', th)) return 'spoelen';
  if (poortOpen('uitlaat', th)) return 'uitlaat';
  if (th < 180) return 'arbeid';
  return 'compressie';
}
/** Wat er in het carter van een tweetakt gebeurt. */
export function carter2(theta) {
  const th = mod(theta, 360);
  if (poortOpen('inlaat', th)) return 'aanzuigen';
  if (poortOpen('spoel', th)) return 'overstromen';
  return th < 180 ? 'voorcompressie' : 'onderdruk';
}

/* ---------- druk (vereenvoudigd model voor het pV-diagram) ---------- */
const N = 1.35;
/** Druk in bar (model). */
export function druk(m, theta, eps, st = 'geen', cyc = 0, kleppen = KLEPPEN) {
  const p = drukNormaal(m, theta, eps, st, cyc, kleppen), lek = lekverlies(st);
  let q = 1 + (p - 1) * (1 - lek);
  if (sid(st) === 'pingelen' && ontsteekt(m, st, brandCyclus(m, theta, cyc))) {
    let x = mod(theta, m.cyclus); if (m.cyclus === 360 && x < 180) x += 360;
    if (x > 362 && x < 430) q *= 1 + 0.18 * Math.sin((x - 362) * 0.6) * Math.exp(-(x - 362) / 25);
  }
  return q;
}
function drukNormaal(m, theta, eps, st, cyc, kleppen) {
  const c = m.cyclus, th = mod(theta, c), V = volume(th, eps);
  const K = ontsteekt(m, st, brandCyclus(m, th, cyc)) ? (m.brandstof === 'diesel' ? 2.4 : 3.6) : 1;
  if (m.takt === 4) {
    const V1 = volume(kleppen.inlaat.dicht, eps);
    const poly = (k) => k * Math.pow(V1 / V, N);
    if (th < kleppen.inlaat.dicht) return 1;
    if (th < kleppen.uitlaat.open) { const x = verbrand(m, th, st, cyc); return poly(1) + x * (poly(K) - poly(1)); }
    if (th < 540) { const pe = K * Math.pow(V1 / volume(kleppen.uitlaat.open, eps), N);
      const t = (th - kleppen.uitlaat.open) / (540 - kleppen.uitlaat.open); return 1.08 + (pe - 1.08) * Math.pow(1 - t, 2); }
    return th < kleppen.inlaat.open - 3 ? 1.08 : 1;
  }
  const V1 = volume(POORTEN.uitlaat.dicht, eps);
  const poly = k => k * Math.pow(V1 / V, N);
  if (th >= POORTEN.uitlaat.dicht || th < POORTEN.uitlaat.open) { const x = verbrand(m, th, st, cyc); return poly(1) + x * (poly(K) - poly(1)); }
  const pe = K * Math.pow(V1 / volume(POORTEN.uitlaat.open, eps), N);
  if (th < POORTEN.spoel.open) { const t = (th - POORTEN.uitlaat.open) / (POORTEN.spoel.open - POORTEN.uitlaat.open); return 1.1 + (pe - 1.1) * Math.pow(1 - t, 2); }
  return 1.1;
}
/** Temperatuur van de lucht aan het eind van de compressie (°C, model: T1 = 320 K, n = 1,35). */
export function eindtemperatuur(eps) { return 320 * Math.pow(eps, N - 1) - 273; }
/** Waarschuwing bij een compressieverhouding buiten de gebruikelijke waarden. */
export function epsOordeel(m, eps) {
  if (m.brandstof === 'diesel') {
    if (eps < 12) return {soort: 'bad', tekst: 'Te laag voor een dieselmotor. De lucht wordt niet heet genoeg: de motor start slecht of niet.'};
    if (eps > 22) return {soort: 'hint', tekst: 'Hoger dan bij de meeste dieselmotoren. De druk wordt erg hoog en de motor moet zwaar gebouwd zijn.'};
    return {soort: 'good', tekst: 'Gebruikelijk voor een dieselmotor (ongeveer 12 tot 22).'};
  }
  if (eps > 12) return {soort: 'bad', tekst: 'Te hoog voor een gewone benzinemotor. Het mengsel kan vanzelf ontbranden vóór de vonk: de motor gaat pingelen (klopt).'};
  if (eps < 7) return {soort: 'hint', tekst: 'Laag. De motor werkt, maar haalt minder arbeid uit de brandstof.'};
  return {soort: 'good', tekst: 'Gebruikelijk voor een benzinemotor (ongeveer 8 tot 12).'};
}

/* ---------- inhoud van de cilinder (voor de deeltjes in het beeld) ---------- */
const smooth = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
/** Hoeveelheid vers mengsel/lucht en verbrand gas (0–1, 1 = volle vulling).
 *  Bij een storing: zonder ontsteking blijft het mengsel onverbrand (telt als vers),
 *  met een verstopt luchtfilter komt er minder vers gas binnen. */
export function inhoud(m, theta, eps, st = 'geen', cyc = 0, kleppen = KLEPPEN) {
  const r = inhoudNormaal(m, theta, eps, st, cyc, kleppen), th = mod(theta, m.cyclus);
  if (!ontsteekt(m, st, brandCyclus(m, th, cyc)) && (m.takt === 4 ? th >= 385 : th < 260)) {
    r.vers += r.verbrand * 0.8; r.verbrand *= 0.2;
  }
  if (sid(st) === 'luchtfilter') r.vers *= 0.7;
  return r;
}
function inhoudNormaal(m, theta, eps, st, cyc, kleppen) {
  const c = m.cyclus, th = mod(theta, c), x = verbrand(m, th, st, cyc);
  if (m.takt === 4) {
    const r = 0.1, Vc = volume(0, eps), Vmax = volume(180, eps), Vic = volume(kleppen.inlaat.dicht, eps);
    if (th >= kleppen.inlaat.open || th < kleppen.inlaat.dicht) {
      const f = th >= kleppen.inlaat.open ? 0 : smooth((volume(th, eps) - Vc) / (Vic - Vc));
      const rest = th < kleppen.uitlaat.dicht || th >= kleppen.inlaat.open ? r + 0.05 * (1 - f) : r;
      return {vers: (1 - r) * f, verbrand: rest, carter: 0};
    }
    if (th < kleppen.uitlaat.open) return {vers: (1 - r) * (1 - x), verbrand: r + (1 - r) * x, carter: 0};
    if (th < 540) return {vers: 0, verbrand: 1 - 0.35 * smooth((th - kleppen.uitlaat.open) / (540 - kleppen.uitlaat.open)), carter: 0};
    return {vers: 0, verbrand: r + (0.65 - r) * (volume(th, eps) - Vc) / (Vmax - Vc), carter: 0};
  }
  // tweetakt
  let cil;
  if (poortOpen('spoel', th)) { const s = smooth((th - POORTEN.spoel.open) / (POORTEN.spoel.dicht - POORTEN.spoel.open)); cil = {vers: 0.75 * s, verbrand: 0.6 - 0.35 * s}; }
  else if (poortOpen('uitlaat', th) && th < 180) { cil = {vers: 0, verbrand: 1 - 0.4 * smooth((th - POORTEN.uitlaat.open) / (POORTEN.spoel.open - POORTEN.uitlaat.open))}; }
  else cil = {vers: 0.75 * (1 - x), verbrand: 0.25 + 0.75 * x};
  let car;
  if (th >= POORTEN.inlaat.open) car = 0.25 + 0.75 * smooth((th - POORTEN.inlaat.open) / (360 - POORTEN.inlaat.open));
  else if (th < POORTEN.spoel.open) car = 1;
  else if (th < POORTEN.spoel.dicht) car = 1 - 0.75 * smooth((th - POORTEN.spoel.open) / (POORTEN.spoel.dicht - POORTEN.spoel.open));
  else car = 0.25;
  return {...cil, carter: car};
}

/* ---------- storingen ---------- */
const ALLE = ['viertakt-benzine', 'viertakt-diesel', 'tweetakt'];
export const SOORTEN = ['de ontsteking', 'de brandstof', 'de smering', 'de afdichting van de cilinder', 'de luchttoevoer'];
export const STORINGEN = [
  {id: 'geen', naam: 'Geen storing', motoren: ALLE},
  {id: 'bougie', naam: 'De bougie geeft geen vonk', soort: 'de ontsteking', motoren: ['viertakt-benzine', 'tweetakt'],
   merk: ['De motor slaat niet aan. De startmotor draait hem wel rond.', 'Je ruikt benzine bij de uitlaat.'],
   binnen: 'Het mengsel wordt aangezogen en samengeperst, maar niets steekt het aan. Er is geen arbeidsslag. Het onverbrande mengsel gaat bij de uitlaat naar buiten.',
   doe: 'Draai de bougie eruit. Kijk of hij nat, vuil of versleten is. Controleer of er een vonk komt (bougiekabel, bobine).'},
  {id: 'diesel-in-benzine', naam: 'Diesel getankt in een benzinemotor', soort: 'de brandstof', motoren: ['viertakt-benzine', 'tweetakt'],
   merk: ['Vlak na het tanken gaat de motor haperen en slaat hij af.', 'Er komt veel donkere rook uit de uitlaat.'],
   binnen: 'Dieselolie verdampt slecht. De vonk krijgt het mengsel vaak niet aan. Wat wel brandt, verbrandt half en gaat als rook naar buiten.',
   doe: 'Stop en rijd niet verder. Laat de tank leegpompen en tank de goede brandstof. Controleer daarna de bougies.'},
  {id: 'benzine-in-diesel', naam: 'Benzine getankt in een dieselmotor', soort: 'de brandstof', motoren: ['viertakt-diesel'],
   merk: ['Vlak na het tanken start de motor slecht en loopt hij onregelmatig.', 'De motor klopt en verliest vermogen.'],
   binnen: 'Benzine ontbrandt slecht vanzelf in hete lucht. Soms gebeurt er niets, soms ontbrandt de brandstof te laat. Benzine smeert de brandstofpomp ook niet.',
   doe: 'Start de motor niet (meer). Laat de tank leegpompen en het brandstofsysteem doorspoelen.'},
  {id: 'pingelen', naam: 'Benzine met een te laag octaangetal (pingelen)', soort: 'de brandstof', motoren: ['viertakt-benzine', 'tweetakt'],
   merk: ['Bij optrekken hoor je een metalig tikken.', 'Op den duur raakt de zuiger beschadigd.'],
   binnen: 'Een deel van het mengsel ontbrandt vanzelf, voordat de vlam van de bougie er is. De vlammen botsen en de druk springt op en neer.',
   doe: 'Tank benzine met het octaangetal uit de handleiding. Laat ook de ontsteking controleren: te vroeg geeft hetzelfde.'},
  {id: 'olie', naam: 'Te weinig motorolie', soort: 'de smering', motoren: ['viertakt-benzine', 'viertakt-diesel'],
   merk: ['Het oliedruklampje gaat branden.', 'De motor gaat tikken, wordt heet en loopt ten slotte vast.'],
   binnen: 'Zonder oliefilm schuren de zuiger en de lagers van de krukas droog langs het metaal. Ze worden heet, slijten snel en lopen vast.',
   doe: 'Zet de motor direct af. Meet het oliepeil met de peilstok, vul bij en zoek het lek.'},
  {id: 'mengsmering', naam: 'Tweetakt getankt met benzine zonder olie', soort: 'de smering', motoren: ['tweetakt'],
   merk: ['Vlak na het tanken wordt de motor heet en verliest hij vermogen.', 'Na korte tijd loopt hij vast (een vreter).'],
   binnen: 'Een tweetakt krijgt zijn smering uit de olie in de benzine. Zonder olie schuurt de zuiger droog langs de cilinderwand en vreet hij vast.',
   doe: 'Zet de motor direct af. Tank mengsmering in de verhouding uit de handleiding. Laat zuiger en cilinder controleren.'},
  {id: 'zuigerveren', naam: 'Versleten zuigerveren', soort: 'de afdichting van de cilinder', motoren: ALLE,
   merk: ['De motor start slecht en heeft minder vermogen.', 'Er komt blauwe rook uit de uitlaat: de motor verbruikt olie.'],
   binnen: 'De veren dichten de zuiger niet goed af. Bij compressie en arbeid lekt gas langs de zuiger naar het carter. Olie komt in de verbrandingsruimte en verbrandt.',
   doe: 'Doe een compressietest. Is de druk te laag, dan moeten de zuigerveren worden vervangen.'},
  {id: 'klep', naam: 'Uitlaatklep sluit niet goed', soort: 'de afdichting van de cilinder', motoren: ['viertakt-benzine', 'viertakt-diesel'],
   merk: ['De motor loopt onrustig en heeft minder vermogen.', 'Je hoort sissen of knallen in de uitlaat.'],
   binnen: 'Door de spleet onder de klep ontsnapt gas tijdens de compressieslag en de arbeidsslag. De druk in de cilinder blijft lager.',
   doe: 'Doe een compressietest. Controleer de klepspeling. Laat de klep zo nodig vervangen.'},
  {id: 'luchtfilter', naam: 'Verstopt luchtfilter', soort: 'de luchttoevoer', motoren: ALLE,
   merk: ['De motor heeft minder vermogen en verbruikt meer brandstof.', 'Er komt zwarte rook (roet) uit de uitlaat.'],
   binnen: 'Er komt te weinig lucht binnen. Voor de brandstof is er te weinig zuurstof: het mengsel is te rijk. Een deel verbrandt niet helemaal en wordt roet.',
   doe: 'Reinig of vervang het luchtfilter.'},
];
export const storing = id => STORINGEN.find(s => s.id === id) || STORINGEN[0];
export const storingenVan = m => STORINGEN.filter(s => s.motoren.includes(m.id));
const sid = st => typeof st === 'string' ? st : (st && st.id) || 'geen';
/** Gaat de brandstof in deze werkcyclus branden? (modelpatroon bij een haperende motor) */
export function ontsteekt(m, st, cyc) {
  const id = sid(st);
  if (id === 'bougie') return false;
  if (id === 'diesel-in-benzine') return mod(cyc, 3) === 0;
  if (id === 'benzine-in-diesel') return mod(cyc, 3) !== 1;
  return true;
}
/** Bij welke werkcyclus hoort de verbranding op deze krukhoek? Tweetakt: de verbranding loopt over 0° heen. */
export const brandCyclus = (m, theta, cyc) => m.takt === 2 && mod(theta, 360) < 300 ? cyc - 1 : cyc;
export const vertraging = st => sid(st) === 'benzine-in-diesel' ? 18 : 0;
/** Deel van de overdruk dat weglekt of niet wordt opgebouwd. */
export const lekverlies = st => ({zuigerveren: 0.35, klep: 0.4, luchtfilter: 0.25})[sid(st)] || 0;
/** Smeerstoring: de motor loopt warm en vast. */
export const smeerstoring = st => ['olie', 'mengsmering'].includes(sid(st));
/** Welke rook komt er uit de uitlaat? */
export function rook(m, st, theta, cyc) {
  const id = sid(st);
  if (!ontsteekt(m, st, brandCyclus(m, theta, cyc))) return 'onverbrand';
  if (id === 'luchtfilter' || id === 'diesel-in-benzine') return 'zwart';
  if (id === 'zuigerveren') return 'blauw';
  return 'normaal';
}

/* ---------- onderdelen ---------- */
export const ONDERDELEN = {
  zuiger: {naam: 'zuiger', wat: 'Beweegt op en neer in de cilinder. Het gas duwt erop.'},
  drijfstang: {naam: 'drijfstang', wat: 'Verbindt de zuiger met de krukas.'},
  krukas: {naam: 'krukas', wat: 'Maakt van de op-en-neerbeweging een draaibeweging.'},
  cilinder: {naam: 'cilinder', wat: 'De buis waarin de zuiger beweegt.'},
  inlaatklep: {naam: 'inlaatklep', wat: 'Laat vers mengsel of lucht de cilinder in.', takt: 4},
  uitlaatklep: {naam: 'uitlaatklep', wat: 'Laat het verbrande gas de cilinder uit.', takt: 4},
  nokkenas: {naam: 'nokkenas', wat: 'Duwt de kleppen open. Draait half zo snel als de krukas.', takt: 4},
  bougie: {naam: 'bougie', wat: 'Geeft een vonk die het mengsel aansteekt.', brandstof: 'benzine'},
  verstuiver: {naam: 'verstuiver', wat: 'Spuit dieselolie in de hete lucht.', brandstof: 'diesel'},
  carter: {naam: 'carter', wat: 'De ruimte onder de zuiger rond de krukas.'},
  uitlaatpoort: {naam: 'uitlaatpoort', wat: 'Opening in de cilinderwand voor het verbrande gas.', takt: 2},
  spoelpoort: {naam: 'spoelpoort', wat: 'Opening waardoor vers mengsel uit het carter de cilinder in stroomt.', takt: 2},
};
export function onderdelenVan(m) {
  return Object.keys(ONDERDELEN).filter(k => {
    const o = ONDERDELEN[k];
    if (o.takt && o.takt !== m.takt) return false;
    if (o.brandstof && o.brandstof !== m.brandstof) return false;
    return true;
  });
}

/* ---------- Oefenen: vragen maken ---------- */
export const NIVEAUS = [
  {id: 1, titel: 'Onderdelen', zin: 'Welk onderdeel is gemarkeerd?', ex: 'zuiger · drijfstang · nokkenas'},
  {id: 2, titel: 'Wat zie je gebeuren?', zin: 'Kijk naar de zuiger, de kleppen of de poorten. Viertakt en tweetakt.', ex: 'inlaatslag · spoelen · carter'},
  {id: 3, titel: 'Kleppen en nokkenas', zin: 'Welke klep is wanneer open, en hoe snel draait de nokkenas?', ex: 'klepoverlap · n/2'},
  {id: 4, titel: 'Krukhoek en slag', zin: 'Van de krukhoek naar de slag of het vonkmoment.', ex: '400° → arbeidsslag'},
  {id: 5, titel: 'Benzine of diesel, twee- of viertakt', zin: 'Herken de motor aan een kenmerk.', ex: 'bougie → benzine'},
  {id: 6, titel: 'Rekenen', zin: 'Slagvolume, cilinderinhoud, compressieverhouding en arbeidsslagen.', ex: 'Vs = π/4 · D² · S'},
  {id: 7, titel: 'Storingen zoeken', zin: 'Wat merk je, en wat is de oorzaak?', ex: 'geen vonk · te weinig olie'},
  {id: 8, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];

const kies = (rnd, lijst) => lijst[Math.floor(rnd() * lijst.length)];
const tussen = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
function schud(rnd, lijst) { const a = lijst.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/** Keuzestap: opties worden geschud; goed is de index van het goede antwoord. */
function keuze(rnd, titel, goed, fout, extra = {}) {
  const opties = schud(rnd, [goed, ...fout]);
  return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra};
}
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});

function vraagOnderdeel(rnd) {
  const m = kies(rnd, MOTOREN), lijst = onderdelenVan(m), deel = kies(rnd, lijst);
  const fout = schud(rnd, lijst.filter(k => k !== deel)).slice(0, 3).map(k => ONDERDELEN[k].naam);
  return {niveau: 1, tag: m.naam.toLowerCase(), vraag: `Dit is een ${m.naam.toLowerCase()}.`, groot: 'Welk onderdeel is gemarkeerd?',
    beeld: {motor: m.id, hoek: m.takt === 4 ? 300 : 330, markeer: deel, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies de naam', ONDERDELEN[deel].naam, fout, {hint: 'Kijk waar het gele kader staat. Wat doet dat onderdeel?'})],
    uitleg: `De ${ONDERDELEN[deel].naam}: ${ONDERDELEN[deel].wat}`, kort: ONDERDELEN[deel].naam};
}
const SLAGVENSTER = {inlaat: [35, 155], compressie: [245, 335], arbeid: [385, 475], uitlaat: [565, 695]};
export const PROCES2 = {arbeid: 'arbeid: het gas duwt de zuiger omlaag', uitlaat: 'uitlaat: het gas stroomt weg', spoelen: 'spoelen: vers mengsel duwt het gas eruit', compressie: 'compressie: het mengsel wordt samengeperst'};
export const CARTER2 = {aanzuigen: 'aanzuigen: vers mengsel stroomt binnen', voorcompressie: 'voorcompressie: het mengsel wordt samengeperst', overstromen: 'overstromen: het mengsel stroomt naar boven'};
const VENSTER2 = {arbeid: [20, 85], uitlaat: [104, 116], spoelen: [140, 220], compressie: [275, 335]};
const VENSTERC = {aanzuigen: [275, 350], voorcompressie: [40, 110], overstromen: [140, 220]};
function poortStand(th) { return poortOpen('spoel', th) ? 'uitlaat- en spoelpoort' : poortOpen('uitlaat', th) ? 'alleen de uitlaatpoort' : 'geen poort'; }
function vraagTweetaktBeeld(rnd) {
  const m = motor('tweetakt'), r0 = rnd() < 0.6;
  if (r0) {
    const p = kies(rnd, Object.keys(VENSTER2)), hoek = tussen(rnd, ...VENSTER2[p]), r = richting(hoek), ps = poortStand(hoek);
    return {niveau: 2, tag: 'tweetakt, boven de zuiger', vraag: 'Je ziet een tweetaktmotor. De pijl geeft aan hoe de zuiger beweegt.', groot: 'Wat gebeurt er boven de zuiger?',
      beeld: {motor: m.id, hoek, pijl: true, voorAntwoord: true},
      stappen: [
        keuze(rnd, 'Beweegt de zuiger omhoog of omlaag?', r, [r === 'omhoog' ? 'omlaag' : 'omhoog'], {tussen: true, hint: 'Kijk naar de pijl bij de zuiger.'}),
        keuze(rnd, 'Welke poorten zijn vrij (niet bedekt door de zuiger)?', ps, ['geen poort', 'alleen de uitlaatpoort', 'uitlaat- en spoelpoort'].filter(x => x !== ps), {tussen: true, hint: 'De uitlaatpoort zit rechts, hoger dan de spoelpoort links.'}),
        keuze(rnd, 'Wat gebeurt er boven de zuiger?', PROCES2[p], Object.keys(PROCES2).filter(x => x !== p).map(x => PROCES2[x]),
          {hint: 'Poorten dicht: omlaag = arbeid, omhoog = compressie. Alleen de uitlaat open: uitlaat. Beide open: spoelen.'}),
      ], uitleg: `De zuiger gaat ${r} en ${ps === 'geen poort' ? 'de poorten zijn bedekt' : ps === 'alleen de uitlaatpoort' ? 'alleen de uitlaatpoort is vrij' : 'de uitlaat- en de spoelpoort zijn vrij'}. Dus: ${PROCES2[p]}.`, kort: `tweetakt ${hoek}° → ${p}`};
  }
  const c = kies(rnd, Object.keys(VENSTERC)), hoek = tussen(rnd, ...VENSTERC[c]), r = richting(hoek);
  return {niveau: 2, tag: 'tweetakt, in het carter', vraag: 'Je ziet een tweetaktmotor. Kijk naar het carter onder de zuiger.', groot: 'Wat gebeurt er in het carter?',
    beeld: {motor: m.id, hoek, pijl: true, voorAntwoord: true},
    stappen: [
      keuze(rnd, 'Beweegt de zuiger omhoog of omlaag?', r, [r === 'omhoog' ? 'omlaag' : 'omhoog'], {tussen: true, hint: 'Gaat de zuiger omhoog, dan wordt de ruimte in het carter groter.'}),
      keuze(rnd, 'Wat gebeurt er in het carter?', CARTER2[c], Object.keys(CARTER2).filter(x => x !== c).map(x => CARTER2[x]),
        {hint: 'Membraan open: aanzuigen. Spoelpoort vrij: overstromen. Alles dicht en zuiger omlaag: voorcompressie.'}),
    ], uitleg: `De zuiger gaat ${r}. In het carter: ${CARTER2[c]}.`, kort: `carter ${hoek}° → ${c}`};
}
function vraagSlagBeeld(rnd) {
  if (rnd() < 0.35) return vraagTweetaktBeeld(rnd);
  const m = kies(rnd, MOTOREN.filter(x => x.takt === 4)), s = kies(rnd, SLAGEN4), [a, b] = SLAGVENSTER[s], hoek = tussen(rnd, a, b);
  const klep = klepOpen('inlaat', hoek) ? 'de inlaatklep' : klepOpen('uitlaat', hoek) ? 'de uitlaatklep' : 'geen van beide';
  const r = richting(hoek);
  return {niveau: 2, tag: 'uit het beeld', vraag: `Je ziet een ${m.naam.toLowerCase()}. De pijl geeft aan hoe de zuiger beweegt.`, groot: 'Welke slag is dit?',
    beeld: {motor: m.id, hoek, pijl: true, voorAntwoord: true},
    stappen: [
      keuze(rnd, 'Beweegt de zuiger omhoog of omlaag?', r, [r === 'omhoog' ? 'omlaag' : 'omhoog'], {tussen: true, hint: 'Kijk naar de pijl bij de zuiger.'}),
      keuze(rnd, 'Welke klep is open?', klep, ['de inlaatklep', 'de uitlaatklep', 'geen van beide'].filter(x => x !== klep), {tussen: true, hint: 'Een open klep staat los van zijn zitting: er is een spleet.'}),
      keuze(rnd, 'Welke slag is dit?', SLAGNAAM[s], SLAGEN4.filter(x => x !== s).map(x => SLAGNAAM[x]),
        {hint: 'Omlaag + inlaat open = inlaatslag. Omhoog + uitlaat open = uitlaatslag. Kleppen dicht: omhoog = compressie, omlaag = arbeid.'}),
    ],
    uitleg: `De zuiger gaat ${r} en ${klep === 'geen van beide' ? 'beide kleppen zijn dicht' : klep + ' is open'}. Dat is de ${SLAGNAAM[s]}.`, kort: `${hoek}° → ${SLAGNAAM[s]}`};
}
const KLEPSTAND = {inlaat: 'alleen de inlaatklep', compressie: 'geen van beide', arbeid: 'geen van beide', uitlaat: 'alleen de uitlaatklep'};
function vraagKleppen(rnd) {
  const soort = kies(rnd, ['slag', 'slag', 'nok', 'overlap', 'nokduur']);
  if (soort === 'nok') {
    const n = kies(rnd, [1200, 1600, 2000, 2400, 3000, 3600, 4200, 5000, 6000]);
    return {niveau: 3, tag: 'nokkenas', vraag: `De krukas van een viertaktmotor draait ${n} omwentelingen per minuut.`, groot: 'Hoe snel draait de nokkenas?',
      beeld: {motor: 'viertakt-benzine', hoek: 0, namen: true, speel: true},
      stappen: [
        keuze(rnd, 'Hoeveel omwentelingen maakt de krukas in één werkcyclus van vier slagen?', '2', ['1', '4'], {tussen: true, hint: 'Eén slag is een halve omwenteling.'}),
        getal('Toerental van de nokkenas', n / 2, {eenheid: 'omw/min', hint: 'Elke klep gaat één keer per werkcyclus open. De nokkenas draait dus één keer per twee krukasomwentelingen.'}),
      ], uitleg: `In één werkcyclus draait de krukas 2 keer en de nokkenas 1 keer. ${n} : 2 = ${n / 2} omw/min.`, kort: `nokkenas ${n / 2} omw/min`};
  }
  if (soort === 'overlap') return {niveau: 3, tag: 'klepoverlap', vraag: 'Rond het BDP tussen de uitlaatslag en de inlaatslag zijn beide kleppen even tegelijk open.', groot: 'Hoe heet dat?',
    beeld: {motor: 'viertakt-benzine', hoek: 0, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies het goede woord', 'klepoverlap', ['klepspeling', 'voorontsteking', 'compressie'], {hint: 'De open-tijden van de twee kleppen lopen een stukje over elkaar heen.'})],
    uitleg: `Klepoverlap. De uitlaatklep sluit pas ${KLEPPEN.uitlaat.dicht}° na het BDP, de inlaatklep opent al ${720 - KLEPPEN.inlaat.open}° ervoor. Zo spoelt de stroming de cilinder beter leeg en vol.`, kort: 'klepoverlap'};
  if (soort === 'nokduur') {
    const naam = kies(rnd, ['inlaat', 'uitlaat']), k = KLEPPEN[naam];
    const tekst = naam === 'inlaat' ? `opent ${720 - k.open}° vóór het BDP en sluit ${k.dicht - 180}° na het ODP` : `opent ${540 - k.open}° vóór het ODP en sluit ${k.dicht}° na het BDP`;
    return {niveau: 3, tag: 'kleptijden', vraag: `De ${naam}klep ${tekst}.`, groot: 'Hoeveel graden krukhoek is de klep open?',
      beeld: {motor: 'viertakt-benzine', hoek: naam === 'inlaat' ? 90 : 630, diagram: true},
      stappen: [getal('Openingsduur', klepDuur(naam), {eenheid: '°', tol: 0, hint: 'Eén slag duurt 180°. Tel daar de graden vóór en na bij op.'})],
      uitleg: `Eén slag is 180°. ${naam === 'inlaat' ? `${720 - k.open} + 180 + ${k.dicht - 180}` : `${540 - k.open} + 180 + ${k.dicht}`} = ${klepDuur(naam)}°. De klep is langer open dan één slag. Zo kan er meer gas in en uit.`, kort: `${naam}klep ${klepDuur(naam)}°`};
  }
  const s = kies(rnd, SLAGEN4), goed = KLEPSTAND[s];
  return {niveau: 3, tag: 'klepstand', vraag: `Een viertaktmotor zit midden in de ${SLAGNAAM[s]}.`, groot: 'Welke kleppen zijn open?',
    beeld: {motor: 'viertakt-benzine', hoek: 0, wachten: true, naAntwoord: {hoek: (SLAGVENSTER[s][0] + SLAGVENSTER[s][1]) / 2}},
    stappen: [keuze(rnd, 'Kies', goed, ['alleen de inlaatklep', 'alleen de uitlaatklep', 'geen van beide', 'allebei'].filter(x => x !== goed),
      {hint: 'Bij compressie en arbeid moet de cilinder dicht zijn. Anders ontsnapt het gas.'})],
    uitleg: `Midden in de ${SLAGNAAM[s]}: ${goed}. ${s === 'compressie' || s === 'arbeid' ? 'De cilinder moet dicht zijn, anders ontsnapt de druk.' : s === 'inlaat' ? 'Vers mengsel of lucht stroomt naar binnen.' : 'De zuiger duwt het verbrande gas naar buiten.'}`, kort: `${SLAGNAAM[s]}: ${goed}`};
}
function vraagKrukhoek(rnd) {
  if (rnd() < 0.22) {
    const i = tussen(rnd, 1, 3);
    const hoek = i * 180;
    const opties = ONTSTEKINGSVOLGORDE.map(n => `Cilinder ${n}`);
    const goed = opties[i];
    return {niveau: 4, tag: 'viercilinder', vraag: 'Cilinder 1 vonkt bij 0°. De volgorde is 1–3–4–2. Er komt elke 180° een vonk.',
      groot: `Welke cilinder vonkt bij ${hoek}°?`,
      beeld: {motor: 'viertakt-benzine', hoek: 0, wachten: true, naAntwoord: {hoek, meer: true}},
      stappen: [keuze(rnd, 'Kies de cilinder', goed, opties.filter(naam=>naam!==goed), {hint: 'Deel de hoek door 180°. Elke hele stap gaat één plaats verder in de volgorde.'})],
      uitleg: `${hoek}° : 180° = ${i}. Tel ${i} stap(pen) vanaf cilinder 1. Je komt bij ${goed.toLowerCase()}.`,
      kort: `${hoek}° → ${goed}`};
  }

  if (rnd() < 0.6) {
    const s = kies(rnd, SLAGEN4), hoek = tussen(rnd, ...SLAGVENSTER[s].map(x => Math.round(x / 5))) * 5;
    return {niveau: 4, tag: 'viertakt', vraag: `Viertaktmotor. Bij 0° staat de zuiger in het BDP aan het begin van de inlaatslag. De krukas is ${hoek}° gedraaid.`, groot: 'In welke slag zit de zuiger?',
      beeld: {motor: 'viertakt-benzine', hoek: 0, wachten: true, naAntwoord: {hoek, diagram: true}},
      stappen: [
        getal('Hoeveel graden krukhoek duurt één slag?', 180, {eenheid: '°', tol: 0, tussen: true, hint: 'Eén slag = van BDP naar ODP = een halve omwenteling.'}),
        keuze(rnd, 'Welke slag?', SLAGNAAM[s], SLAGEN4.filter(x => x !== s).map(x => SLAGNAAM[x]), {hint: '0–180° inlaat, 180–360° compressie, 360–540° arbeid, 540–720° uitlaat.'}),
      ], uitleg: `${hoek} : 180 = ${komma(hoek / 180, 2)}. Dat valt in slag ${Math.floor(hoek / 180) + 1}: de ${SLAGNAAM[s]}.`, kort: `${hoek}° → ${SLAGNAAM[s]}`};
  }
  const m = motor('tweetakt'), hoek = kies(rnd, [tussen(rnd, 8, 16) * 5, tussen(rnd, 44, 64) * 5]), s = slag(m, hoek);
  const sn = {arbeid: 'arbeidsslag (zuiger omlaag)', compressie: 'compressieslag (zuiger omhoog)'};
  return {niveau: 4, tag: 'tweetakt', vraag: `Tweetaktmotor. Bij 0° staat de zuiger in het BDP en begint de verbranding. De krukas is ${hoek}° gedraaid.`, groot: 'In welke slag zit de zuiger?',
    beeld: {motor: m.id, hoek: 0, wachten: true, naAntwoord: {hoek, diagram: true}},
    stappen: [
      keuze(rnd, 'Hoeveel slagen heeft een tweetakt per omwenteling?', '2', ['1', '4'], {tussen: true, hint: 'De naam zegt het al.'}),
      keuze(rnd, 'Welke slag?', sn[s], [sn[s === 'arbeid' ? 'compressie' : 'arbeid']], {hint: '0–180°: zuiger omlaag. 180–360°: zuiger omhoog.'}),
    ], uitleg: `Een tweetakt doet alles in één omwenteling (360°). ${hoek}° valt in ${s === 'arbeid' ? '0–180°: de zuiger gaat omlaag' : '180–360°: de zuiger gaat omhoog'}.`, kort: `${hoek}° → ${sn[s]}`};
}
export const KENMERKEN = [
  {t: 'Heeft een bougie die een vonk geeft.', goed: 'benzinemotor', fout: 'dieselmotor', w: 'Een benzinemotor steekt het mengsel aan met een vonk.'},
  {t: 'Zuigt alleen lucht aan, zonder brandstof.', goed: 'dieselmotor', fout: 'benzinemotor', w: 'De diesel spuit de brandstof pas in als de lucht heet is.'},
  {t: 'De brandstof ontbrandt vanzelf in hete lucht.', goed: 'dieselmotor', fout: 'benzinemotor', w: 'Dat heet zelfontbranding (compressieontsteking).'},
  {t: 'Compressieverhouding van ongeveer 18.', goed: 'dieselmotor', fout: 'benzinemotor', w: 'Een diesel moet de lucht heel sterk samenpersen om hem heet genoeg te maken.'},
  {t: 'Compressieverhouding van ongeveer 10.', goed: 'benzinemotor', fout: 'dieselmotor', w: 'Veel hoger gaat bij benzine niet: dan ontbrandt het mengsel vanzelf en gaat de motor pingelen. Moderne benzinemotoren met directe inspuiting halen ongeveer 11 tot 14.'},
  {t: 'Heeft wel een verstuiver, maar geen bougie.', goed: 'dieselmotor', fout: 'benzinemotor', w: 'De verstuiver spuit dieselolie in de hete lucht. Een vonk is niet nodig. Sommige benzinemotoren hebben ook een verstuiver in de cilinder, maar altijd met een bougie.'},
  {t: 'Eén arbeidsslag per omwenteling van de krukas.', goed: 'tweetakt', fout: 'viertakt', w: 'Bij een viertakt is dat één arbeidsslag per twee omwentelingen.'},
  {t: 'Heeft kleppen en een nokkenas.', goed: 'viertakt', fout: 'tweetakt', w: 'Een eenvoudige tweetakt heeft poorten in de cilinderwand in plaats van kleppen.'},
  {t: 'Het vers mengsel gaat eerst door het carter.', goed: 'tweetakt', fout: 'viertakt', w: 'Dat heet carterspoeling.'},
  {t: 'De zuiger opent en sluit zelf de poorten.', goed: 'tweetakt', fout: 'viertakt', w: 'Als de zuiger laag staat, zijn de poorten vrij.'},
  {t: 'Smeerolie wordt gemengd met de benzine.', goed: 'tweetakt', fout: 'viertakt', w: 'Het carter zit vol mengsel en kan geen oliebad hebben. De olie gaat mee met de benzine.'},
  {t: 'Twee omwentelingen voor één werkcyclus.', goed: 'viertakt', fout: 'tweetakt', w: 'Vier slagen van elk een halve omwenteling.'},
];
function vraagKenmerk(rnd) {
  const k = kies(rnd, KENMERKEN);
  return {niveau: 5, tag: k.goed === 'tweetakt' || k.goed === 'viertakt' ? 'twee- of viertakt' : 'benzine of diesel', vraag: k.t, groot: 'Welke motor is dit?',
    beeld: {motor: 'viertakt-benzine', hoek: 0, wachten: true},
    stappen: [keuze(rnd, 'Kies', k.goed, [k.fout], {hint: k.goed.includes('takt') ? 'Denk aan kleppen of poorten, en aan het aantal omwentelingen.' : 'Denk aan hoe de brandstof ontbrandt.'})],
    uitleg: k.w, kort: `${k.t} → ${k.goed}`};
}
function vraagRekenen(rnd) {
  const soort = kies(rnd, ['vs', 'inhoud', 'eps', 'vc', 'arbeid']);
  if (soort === 'vs' || soort === 'inhoud') {
    const D = tussen(rnd, 14, 20) * 5, S = tussen(rnd, 14, 20) * 5, Vs = slagvolume(D, S), cil = kies(rnd, [2, 3, 4, 6]);
    const st = [
      getal('Hoeveel cm is de boring D?', D / 10, {tussen: true, eenheid: 'cm', hint: '10 mm = 1 cm. Reken de slag S op dezelfde manier om.'}),
      getal(soort === 'vs' ? 'Slagvolume van één cilinder' : 'Slagvolume van één cilinder', Vs, {tussen: soort === 'inhoud', eenheid: 'cm³', hint: `Vs = π/4 · D² · S = 0,785 · ${komma(D / 10)}² · ${komma(S / 10)}`}),
    ];
    if (soort === 'inhoud') st.push(getal('Cilinderinhoud van de hele motor', Vs * cil, {eenheid: 'cm³', hint: `Vermenigvuldig met het aantal cilinders (${cil}).`}));
    return {niveau: 6, tag: soort === 'vs' ? 'slagvolume' : 'cilinderinhoud', vraag: `Boring D = ${D} mm. Slag S = ${S} mm.${soort === 'inhoud' ? ` De motor heeft ${cil} cilinders.` : ''}`,
      groot: soort === 'vs' ? 'Bereken het slagvolume in cm³.' : 'Bereken de cilinderinhoud in cm³.',
      beeld: {motor: 'viertakt-benzine', hoek: 180, maten: true},
      stappen: st, uitleg: `Vs = π/4 · ${komma(D / 10)}² · ${komma(S / 10)} = ${komma(Vs)} cm³${soort === 'inhoud' ? `. Met ${cil} cilinders: ${komma(Vs)} × ${cil} = ${komma(Vs * cil)} cm³` : ''}.`,
      kort: soort === 'vs' ? `Vs = ${komma(Vs)} cm³` : `inhoud = ${komma(Vs * cil)} cm³`};
  }
  if (soort === 'eps') {
    const Vs = kies(rnd, [250, 300, 400, 450, 500, 600]), eps = kies(rnd, [8, 9, 10, 11, 16, 18, 20]), Vc = Vs / (eps - 1);
    const Vcr = Math.round(Vc * 10) / 10;
    return {niveau: 6, tag: 'compressieverhouding', vraag: `Slagvolume Vs = ${Vs} cm³. Compressievolume Vc = ${komma(Vcr)} cm³.`, groot: 'Bereken de compressieverhouding ε.',
      beeld: {motor: eps > 13 ? 'viertakt-diesel' : 'viertakt-benzine', hoek: 0, maten: true},
      stappen: [getal('Totaal volume als de zuiger in het ODP staat', Vs + Vcr, {tussen: true, eenheid: 'cm³', hint: 'Vs + Vc'}),
        getal('Compressieverhouding ε', (Vs + Vcr) / Vcr, {eenheid: '', hint: 'ε = (Vs + Vc) : Vc'})],
      uitleg: `ε = (${Vs} + ${komma(Vcr)}) : ${komma(Vcr)} = ${komma((Vs + Vcr) / Vcr)}. ${eps > 13 ? 'Zo hoog: dit is een dieselmotor.' : 'Gebruikelijk voor een benzinemotor.'}`, kort: `ε = ${komma((Vs + Vcr) / Vcr)}`};
  }
  if (soort === 'vc') {
    const Vs = kies(rnd, [300, 400, 450, 500, 550]), eps = kies(rnd, [9, 10, 11, 17, 21]);
    return {niveau: 6, tag: 'compressievolume', vraag: `Slagvolume Vs = ${Vs} cm³. Compressieverhouding ε = ${eps}.`, groot: 'Bereken het compressievolume Vc.',
      beeld: {motor: eps > 13 ? 'viertakt-diesel' : 'viertakt-benzine', hoek: 0, maten: true},
      stappen: [getal('Compressievolume Vc', Vs / (eps - 1), {eenheid: 'cm³', hint: 'Uit ε = (Vs + Vc) : Vc volgt Vc = Vs : (ε − 1).'})],
      uitleg: `Vc = ${Vs} : (${eps} − 1) = ${komma(Vs / (eps - 1))} cm³.`, kort: `Vc = ${komma(Vs / (eps - 1))} cm³`};
  }
  const takt = kies(rnd, [2, 4]), n = kies(rnd, [1500, 2000, 3000, 3600, 4000, 6000]), cil = takt === 2 ? 1 : kies(rnd, [1, 4]);
  return {niveau: 6, tag: 'arbeidsslagen', vraag: `Een ${takt === 2 ? 'tweetaktmotor met 1 cilinder' : `viertaktmotor met ${cil} cilinder${cil > 1 ? 's' : ''}`} draait ${n} omw/min.`, groot: 'Hoeveel arbeidsslagen per minuut?',
    beeld: {motor: takt === 2 ? 'tweetakt' : 'viertakt-benzine', hoek: 0, speel: true},
    stappen: [
      keuze(rnd, 'Hoeveel arbeidsslagen per omwenteling, per cilinder?', takt === 2 ? '1' : '½', takt === 2 ? ['½', '2'] : ['1', '2'], {tussen: true, hint: takt === 2 ? 'Tweetakt: elke keer dat de zuiger omlaag gaat.' : 'Viertakt: één arbeidsslag per twee omwentelingen.'}),
      getal('Arbeidsslagen per minuut', arbeidsslagenPerMinuut(takt, n, cil), {eenheid: 'per minuut', tol: 0, hint: cil > 1 ? 'Reken eerst voor één cilinder. Vermenigvuldig dan met het aantal cilinders.' : 'Gebruik het toerental.'}),
    ], uitleg: `${takt === 2 ? `${n} × 1` : `${n} : 2${cil > 1 ? ` × ${cil}` : ''}`} = ${arbeidsslagenPerMinuut(takt, n, cil)} arbeidsslagen per minuut.`, kort: `${arbeidsslagenPerMinuut(takt, n, cil)} per minuut`};
}
function vraagStoring(rnd) {
  const m = kies(rnd, MOTOREN), lijst = storingenVan(m).filter(x => x.id !== 'geen'), st = kies(rnd, lijst);
  const fout = schud(rnd, lijst.filter(x => x !== st)).slice(0, 3).map(x => x.naam);
  return {niveau: 7, tag: m.naam.toLowerCase(), vraag: `${m.naam}. ${st.merk.join(' ')}`, groot: 'Wat is de oorzaak?',
    beeld: {motor: m.id, hoek: 0, speel: true, storing: st.id, voorAntwoord: true},
    stappen: [
      keuze(rnd, 'Waar zit het probleem?', st.soort, schud(rnd, SOORTEN.filter(x => x !== st.soort)).slice(0, 2), {tussen: true, hint: 'Lees wat je merkt. Gaat het om de vonk, de brandstof, de olie, het lekken van gas of de lucht?'}),
      keuze(rnd, 'Wat is de oorzaak?', st.naam, fout, {hint: 'Kijk ook naar het beeld: komt er een vonk, welke kleur heeft de rook, wordt iets rood van de hitte?'}),
    ], uitleg: `${st.binnen} Wat doe je? ${st.doe}`, kort: st.naam};
}
const MAKERS = {1: vraagOnderdeel, 2: vraagSlagBeeld, 3: vraagKleppen, 4: vraagKrukhoek, 5: vraagKenmerk, 6: vraagRekenen, 7: vraagStoring};
export function maakVraag(niveau, rnd = Math.random) {
  const n = niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau;
  return MAKERS[n](rnd);
}
// Getalcontrole: gedeeld met de andere techniek-labs (afrondingsbewust, kelvin met 273 of 273,15).
export {getalGoed, getalDenkfout, getalMetEenheid} from '../oefenen/getal.js';
/** Lees een getal zoals een leerling het typt: komma of punt, spaties. */
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/^≈/, '');
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');   // 1.234,5
  s = s.replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}
