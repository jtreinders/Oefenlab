/* Stoom en warmte – rekenkern (geen DOM). Getest in bronnen/tests/stoomlab.test.mjs.
 *
 * Drie machines:
 *  - Stoommachine: liggende, dubbelwerkende cilinder met een D-schuif op een excentriek.
 *    Krukhoek θ in graden. 0° = linker dode punt (zuiger bij het cilinderdeksel), de zuiger gaat dan naar rechts.
 *  - Stirlingmotor (alfa-type): een hete en een koude cilinder op één kruk, 90° na elkaar.
 *    Rekenwijze volgens de isotherme analyse van Schmidt (ideale regenerator).
 *  - Stoomturbine in een centrale: kringloop ketel – turbine – condensor – pomp. Alleen energie en Carnot.
 *
 * Eenheden: druk in bar (absoluut), volume in liter, arbeid in joule (1 bar · 1 L = 100 J).
 */

export const MACHINES = [
  {id: 'stoommachine', naam: 'Stoommachine', kort: 'stoommachine'},
  {id: 'stirling', naam: 'Stirlingmotor', kort: 'Stirlingmotor'},
  {id: 'centrale', naam: 'Stoomturbine in een centrale', kort: 'stoomturbine'},
];
export const machine = id => MACHINES.find(m => m.id === id) || MACHINES[0];

const rad = g => g * Math.PI / 180;
export const mod = (a, n) => ((a % n) + n) % n;
export const BAR_L = 100;                     // 1 bar · 1 L = 10⁵ Pa · 10⁻³ m³ = 100 J
export const kelvin = c => c + 273;
export const celsius = T => T - 273;

/** Weg van een zuiger vanaf zijn dode punt (kruk-drijfstangmechanisme). */
export function krukweg(theta, S, L) {
  const r = S / 2, t = rad(theta), s = Math.sin(t);
  return r * (1 - Math.cos(t)) + L - Math.sqrt(L * L - r * r * s * s);
}

/* =====================================================================
 * STOOMMACHINE
 * ===================================================================== */
export const STOOM = {D: 100, S: 150, L: 300, dood: 0.08};   // mm; dode ruimte als deel van het slagvolume
/** Slagvolume van één kant in liter. */
export const slagvolumeL = (D = STOOM.D, S = STOOM.S) => Math.PI / 4 * D * D * S / 1e6;
const VS = slagvolumeL(), VD = STOOM.dood * VS;
/** Zuigerweg vanaf het linker dode punt (mm). */
export const zuigerweg = theta => krukweg(theta, STOOM.S, STOOM.L);
/** Volume aan de linkerkant (deksel) en de rechterkant (krukkant) van de zuiger, in liter. */
export const volLinks = theta => VD + VS * zuigerweg(theta) / STOOM.S;
export const volRechts = theta => VD + VS * (1 - zuigerweg(theta) / STOOM.S);
export const richting = theta => mod(theta, 360) < 180 ? 'naar rechts' : 'naar links';

export const VOORLOOP = 5;                    // de schuif laat de stoom 5° vóór het dode punt al binnen
export const OVERDEKKING = 1;                 // overdekking (lap) van de schuif, in modeleenheden
export const VULLING_MIN = 0.15, VULLING_MAX = 0.8;

/** Krukhoek (0–180°) waarbij de zuiger een deel f van de slag heeft afgelegd. */
export function hoekBijFractie(f) {
  let a = 0, b = 180;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (zuigerweg(m) / STOOM.S < f) a = m; else b = m; }
  return (a + b) / 2;
}
/** Instelling van de schuif bij een gekozen vulling: hoek van de excentriek δ en uitslag E.
 *  De schuifstand is u = E · sin(θ + δ). Links: stoom bij u > overdekking, uitlaat bij u < 0. Rechts gespiegeld. */
export function schuif(vulling) {
  const f = Math.min(VULLING_MAX, Math.max(VULLING_MIN, vulling));
  const af = hoekBijFractie(f), delta = (180 + VOORLOOP - af) / 2;
  const E = OVERDEKKING / Math.sin(rad(delta - VOORLOOP));
  return {vulling: f, afsluit: af, delta, E,
    uitlaatOpen: 180 - delta,                 // linkerkant: de uitlaat gaat open (expansie voorbij)
    uitlaatDicht: 360 - delta};               // linkerkant: de uitlaat sluit, de rest wordt samengeperst
}
export const schuifStand = (theta, s) => s.E * Math.sin(rad(theta + s.delta));
/** Wat er aan één kant van de zuiger gebeurt: 'stoom', 'expansie', 'uitlaat' of 'compressie'. */
export function fase(zijde, theta, s) {
  const t = mod(theta - (zijde === 'rechts' ? 180 : 0) + VOORLOOP, 360) - VOORLOOP;   // −5 … 355
  if (t < s.afsluit) return 'stoom';
  if (t < s.uitlaatOpen) return 'expansie';
  if (t < s.uitlaatDicht) return 'uitlaat';
  return 'compressie';
}
export const FASENAAM = {stoom: 'stoom stroomt in', expansie: 'stoom zet uit', uitlaat: 'stoom stroomt weg', compressie: 'restje stoom wordt samengeperst'};
/** Poortstand aan een kant volgens de schuif (moet kloppen met fase). */
export function poort(zijde, theta, s) {
  const u = schuifStand(theta, s) * (zijde === 'rechts' ? -1 : 1);
  return u > OVERDEKKING ? 'stoom' : u < 0 ? 'uitlaat' : 'dicht';
}
const vol = (zijde, theta) => zijde === 'rechts' ? volRechts(theta) : volLinks(theta);
/** Druk (bar, absoluut) aan één kant van de zuiger. Model: expansie en compressie volgens pV = constant. */
export function druk(zijde, theta, s, pk, pu) {
  const sh = zijde === 'rechts' ? 180 : 0;
  const t = mod(theta - sh + VOORLOOP, 360) - VOORLOOP, V = vol(zijde, theta);
  const Vaf = vol(zijde, s.afsluit + sh);
  if (t < s.afsluit) return pk;
  const pr = pk * Vaf / vol(zijde, s.uitlaatOpen + sh);
  if (t < s.uitlaatOpen) return pk * Vaf / V;
  const uit = x => pu + (pr - pu) * Math.exp(-(x - s.uitlaatOpen) / 12);
  if (t < s.uitlaatDicht) return uit(t);
  const pe = uit(s.uitlaatDicht);
  return Math.min(pk, pe * vol(zijde, s.uitlaatDicht + sh) / V);
}
/** Arbeid per omwenteling (J) van beide kanten samen, en per kant. */
export function arbeidStoom(vulling, pk, pu) {
  const s = schuif(vulling); let wl = 0, wr = 0; const d = 0.25;
  for (let t = 0; t < 360; t += d) {
    const m = t + d / 2;
    wl += druk('links', m, s, pk, pu) * (volLinks(t + d) - volLinks(t));
    wr += druk('rechts', m, s, pk, pu) * (volRechts(t + d) - volRechts(t));
  }
  return {links: wl * BAR_L, rechts: wr * BAR_L, totaal: (wl + wr) * BAR_L};
}
/* Verzadigde stoom (afgeronde waarden uit de stoomtabel): druk (bar), temperatuur (°C), dichtheid (kg/m³ = g/L). */
export const STOOMTABEL = [
  [0.2, 60.1, 0.131], [0.5, 81.3, 0.309], [1, 99.6, 0.590], [2, 120.2, 1.129], [4, 143.6, 2.162],
  [6, 158.8, 3.167], [8, 170.4, 4.161], [10, 179.9, 5.145], [12, 188.0, 6.124], [15, 198.3, 7.587],
];
function tabel(p, k) {
  const T = STOOMTABEL;
  if (p <= T[0][0]) return T[0][k];
  for (let i = 1; i < T.length; i++) if (p <= T[i][0]) { const f = (p - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][k] + f * (T[i][k] - T[i - 1][k]); }
  return T.at(-1)[k];
}
export const kookpunt = p => tabel(p, 1);
export const stoomdichtheid = p => tabel(p, 2);
/** Verse stoom per omwenteling (gram): wat er bij elke vulling bij komt, minus het restje dat al in de dode ruimte zat. */
export function stoomPerOmw(vulling, pk, pu) {
  const s = schuif(vulling), rho = stoomdichtheid(pk) / pk;   // g per (bar·L), zelfde model als pV = constant
  let m = 0;
  for (const [z, sh] of [['links', 0], ['rechts', 180]]) {
    const pRest = druk(z, sh - VOORLOOP - 0.001 + 360, s, pk, pu);
    m += rho * (pk * vol(z, s.afsluit + sh) - pRest * vol(z, sh - VOORLOOP));
  }
  return m;
}
export const KETEL_MIN = 2, KETEL_MAX = 12;
export const UITLATEN = {
  buiten: {id: 'buiten', naam: 'naar buiten (1 bar)', p: 1},
  condensor: {id: 'condensor', naam: 'naar een condensor (0,2 bar)', p: 0.2},
};

/* =====================================================================
 * STIRLINGMOTOR (alfa-type, analyse van Schmidt)
 * ===================================================================== */
export const STIR = {S: 40, L: 100, Vsw: 0.10, Vdh: 0.02, Vdk: 0.02, Vr: 0.03};   // mm en liter
export const TH_MIN = 100, TH_MAX = 700, TK_MIN = 10, TK_MAX = 90;
/** Volume van de hete en de koude ruimte (L). De hete zuiger loopt 90° vóór. */
export const volHeet = theta => STIR.Vdh + STIR.Vsw * krukweg(theta, STIR.S, STIR.L) / STIR.S;
export const volKoud = theta => STIR.Vdk + STIR.Vsw * krukweg(theta - 90, STIR.S, STIR.L) / STIR.S;
/** Gemiddelde gastemperatuur in de regenerator (K). */
export const tRegen = (Th, Tk) => Th === Tk ? Th : (Th - Tk) / Math.log(Th / Tk);
/** Gashoeveelheid (als p·V/T): gevuld met 1 bar bij de koude temperatuur, in de stand θ = 0. */
const MR = Tk => 1 * (volHeet(0) + STIR.Vr + volKoud(0)) / Tk;
/** Druk (bar) in de Stirlingmotor. Th en Tk in kelvin. */
export function drukStirling(theta, Th, Tk) {
  return MR(Tk) / (volHeet(theta) / Th + STIR.Vr / tRegen(Th, Tk) + volKoud(theta) / Tk);
}
/** Deel van het gas in de hete ruimte, de regenerator en de koude ruimte. */
export function gasVerdeling(theta, Th, Tk) {
  const h = volHeet(theta) / Th, r = STIR.Vr / tRegen(Th, Tk), k = volKoud(theta) / Tk, s = h + r + k;
  return {heet: h / s, regen: r / s, koud: k / s};
}
/** Arbeid, opgenomen en afgestane warmte per omwenteling (J). */
export function kringStirling(Th, Tk) {
  let wh = 0, wk = 0; const d = 0.25;
  for (let t = 0; t < 360; t += d) {
    const p = drukStirling(t + d / 2, Th, Tk);
    wh += p * (volHeet(t + d) - volHeet(t)); wk += p * (volKoud(t + d) - volKoud(t));
  }
  const Qin = wh * BAR_L, Quit = -wk * BAR_L;
  return {W: Qin - Quit, Qin, Quit, eta: (Qin - Quit) / Qin};
}
/** Wat er gebeurt in een kwart omwenteling. */
export function stirlingFase(theta) {
  return ['verwarmen', 'uitzetten', 'afkoelen', 'samenpersen'][Math.floor(mod(theta, 360) / 90)];
}
export const STIRFASE = {
  verwarmen: 'verwarmen: het gas schuift van koud naar heet',
  uitzetten: 'uitzetten: het hete gas duwt beide zuigers weg',
  afkoelen: 'afkoelen: het gas schuift van heet naar koud',
  samenpersen: 'samenpersen: het koude gas wordt samengeperst',
};

/* =====================================================================
 * WARMTE, ARBEID EN RENDEMENT
 * ===================================================================== */
/** Carnot: het hoogst haalbare rendement tussen twee temperaturen (°C). */
export const carnot = (tHeet, tKoud) => 1 - kelvin(tKoud) / kelvin(tHeet);
export const rendement = (W, Qin) => W / Qin;
export const CTR_TH_MIN = 120, CTR_TH_MAX = 620, CTR_TK_MIN = 20, CTR_TK_MAX = 100;

/* ---------- onderdelen ---------- */
export const ONDERDELEN = {
  stoommachine: {
    ketel: {naam: 'ketel', wat: 'Hier kookt het water. De stoom krijgt een hoge druk.'},
    vuur: {naam: 'vuurhaard', wat: 'Hier verbrandt de brandstof, buiten de cilinder.'},
    schuif: {naam: 'schuif', wat: 'Schuift heen en weer en stuurt de stoom naar de ene of de andere kant van de zuiger.'},
    cilinder: {naam: 'cilinder', wat: 'De buis waarin de zuiger heen en weer beweegt.'},
    zuiger: {naam: 'zuiger', wat: 'De stoom duwt erop, afwisselend van links en van rechts.'},
    kruishout: {naam: 'kruishoofd', wat: 'Geleidt de zuigerstang recht heen en weer.'},
    drijfstang: {naam: 'drijfstang', wat: 'Verbindt het kruishoofd met de kruk.'},
    vliegwiel: {naam: 'vliegwiel', wat: 'Zwaar wiel dat blijft draaien en de beweging gelijkmatig maakt.'},
    excentriek: {naam: 'excentriek', wat: 'Schijf die niet in het midden van de as zit. Beweegt de schuif heen en weer.'},
    uitlaat: {naam: 'uitlaat', wat: 'Hierdoor gaat de gebruikte stoom weg.'},
    'schuif-kast': {naam: 'schuifkast', wat: 'Kast vol stoom uit de ketel. De schuif bedekt hierin de stoomkanalen.'},
    kanalen: {naam: 'stoomkanalen', wat: 'Twee kanalen van de schuifkast naar beide kanten van de cilinder.'},
    stoomleiding: {naam: 'stoomleiding', wat: 'Brengt de stoom van de ketel naar de schuifkast.'},
    zuigerstang: {naam: 'zuigerstang', wat: 'Verbindt de zuiger met het kruishoofd.'},
    pakkingbus: {naam: 'pakkingbus', wat: 'Dichting waar de zuigerstang de cilinder uit gaat. Zo lekt er geen stoom.'},
    kruk: {naam: 'kruk', wat: 'Arm op de as. Maakt van heen en weer een draaiing.'},
    veiligheidsklep: {naam: 'veiligheidsklep', wat: 'Gaat open als de druk in de ketel te hoog wordt. Dat helpt een ontploffing voorkomen.'},
    manometer: {naam: 'manometer', wat: 'Meet de druk van de stoom.'},
  },
  stirling: {
    heet: {naam: 'hete cilinder', wat: 'Wordt van buiten verwarmd. Het gas zet hier uit.'},
    brander: {naam: 'brander', wat: 'Verwarmt de hete cilinder van buiten.'},
    koud: {naam: 'koude cilinder', wat: 'Wordt gekoeld met ribben. Het gas wordt hier samengeperst.'},
    regenerator: {naam: 'regenerator', wat: 'Slaat warmte tijdelijk op als het gas naar de koude kant gaat, en geeft die terug.'},
    vliegwiel: {naam: 'vliegwiel', wat: 'Houdt de motor draaiend tussen de arbeidsslagen.'},
    zuigerH: {naam: 'hete zuiger', wat: 'Zuiger in de hete cilinder. Het hete gas duwt hem weg.'},
    zuigerK: {naam: 'koude zuiger', wat: 'Zuiger in de koude cilinder. Perst het koude gas samen.'},
    drijfstangen: {naam: 'drijfstangen', wat: 'Verbinden beide zuigers met dezelfde kruk, een kwart omwenteling na elkaar.'},
    kruk: {naam: 'kruk', wat: 'Arm op de as van het vliegwiel. Beide drijfstangen zitten eraan vast.'},
  },
  centrale: {
    ketel: {naam: 'ketel', wat: 'Maakt van water stoom met een hoge druk en temperatuur.'},
    turbine: {naam: 'turbine', wat: 'De stoom stroomt langs schoepen en laat de as snel draaien.'},
    generator: {naam: 'generator', wat: 'Maakt van de draaiing elektrische energie.'},
    condensor: {naam: 'condensor', wat: 'Koelt de stoom af tot water. Daardoor is de druk hier laag.'},
    pomp: {naam: 'pomp', wat: 'Pompt het water terug naar de ketel.'},
    oververhitter: {naam: 'oververhitter', wat: 'Buizen in de hete rookgassen. Maken de stoom nog heter, zodat er geen druppels in de turbine komen.'},
    transformator: {naam: 'transformator', wat: 'Maakt de spanning van de generator heel hoog voor het transport.'},
    net: {naam: 'stroomnet', wat: 'Brengt de elektrische energie naar de gebruikers.'},
    koeltoren: {naam: 'koeltoren', wat: 'Koelt het koelwater met buitenlucht. De warme waterdamp gaat de lucht in.'},
  },
};
export const onderdelenVan = id => Object.keys(ONDERDELEN[id]);

/* =====================================================================
 * OEFENEN
 * ===================================================================== */
export const NIVEAUS = [
  {id: 1, titel: 'Onderdelen', zin: 'Welk onderdeel is gemarkeerd?', ex: 'schuif · regenerator · condensor'},
  {id: 2, titel: 'Wat zie je gebeuren?', zin: 'Kijk naar de stoommachine en de Stirlingmotor.', ex: 'stoom links · afkoelen'},
  {id: 3, titel: 'Warmte en arbeid', zin: 'Energie gaat niet verloren: Q_in = W + Q_uit.', ex: 'Q_uit = 600 J'},
  {id: 4, titel: 'Rendement', zin: 'Welk deel van de warmte wordt arbeid?', ex: 'η = W : Q_in'},
  {id: 5, titel: 'Kelvin en Carnot', zin: 'Het hoogst haalbare rendement tussen twee temperaturen.', ex: 'η_max = 1 − T_k : T_h'},
  {id: 6, titel: 'Arbeid en vermogen', zin: 'Rekenen met druk, volume, arbeid en vermogen.', ex: 'W = p · ΔV'},
  {id: 7, titel: 'Begrijpen en herkennen', zin: 'Welke machine is het, en waarom werkt het zo?', ex: 'condensor · vulling'},
  {id: 8, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];

const kies = (rnd, lijst) => lijst[Math.floor(rnd() * lijst.length)];
const tussen = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
function schud(rnd, lijst) { const a = lijst.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function keuze(rnd, titel, goed, fout, extra = {}) {
  const opties = schud(rnd, [goed, ...fout]);
  return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra};
}
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});

/* 1. onderdelen */
const HOEK_ONDERDEEL = {stoommachine: 60, stirling: 135, centrale: 0};
function vraagOnderdeel(rnd) {
  const m = kies(rnd, MACHINES), lijst = onderdelenVan(m.id), deel = kies(rnd, lijst), O = ONDERDELEN[m.id];
  const fout = schud(rnd, lijst.filter(k => k !== deel)).slice(0, 3).map(k => O[k].naam);
  return {niveau: 1, tag: m.kort, vraag: `Dit is een ${m.naam.toLowerCase().replace('stirlingmotor', 'Stirlingmotor')}.`, groot: 'Welk onderdeel is gemarkeerd?',
    beeld: {machine: m.id, hoek: HOEK_ONDERDEEL[m.id], markeer: deel, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies de naam', O[deel].naam, fout, {hint: 'Kijk waar het gele kader staat. Wat doet dat onderdeel?'})],
    uitleg: `De ${O[deel].naam}: ${O[deel].wat}`, kort: O[deel].naam};
}

/* 2. wat zie je gebeuren */
const STD = schuif(0.4);
function vraagBeeldStoom(rnd) {
  const zijde = kies(rnd, ['links', 'rechts']), hoek = tussen(rnd, 8, Math.floor(STD.afsluit) - 6) + (zijde === 'rechts' ? 180 : 0);
  const r = richting(hoek), ander = zijde === 'links' ? 'rechts' : 'links';
  return {niveau: 2, tag: 'stoommachine', vraag: 'Je ziet een stoommachine. De pijl geeft aan hoe de zuiger beweegt.', groot: 'Waar stroomt nu verse stoom de cilinder in?',
    beeld: {machine: 'stoommachine', hoek, pijl: true, voorAntwoord: true},
    stappen: [
      keuze(rnd, 'Beweegt de zuiger naar links of naar rechts?', r, [r === 'naar links' ? 'naar rechts' : 'naar links'], {tussen: true, hint: 'Kijk naar de pijl bij de zuiger.'}),
      keuze(rnd, 'Aan welke kant van de zuiger komt verse stoom binnen?', `${zijde} van de zuiger`, [`${ander} van de zuiger`, 'aan geen van beide kanten'],
        {hint: 'De stoom duwt de zuiger. Hij komt dus binnen aan de kant waar de zuiger vandaan beweegt.'}),
      keuze(rnd, `En wat gebeurt er ${ander} van de zuiger?`, 'de gebruikte stoom stroomt weg', ['daar komt ook verse stoom binnen', 'daar zit geen stoom'],
        {hint: 'De schuif verbindt die kant met de uitlaat.'}),
    ], uitleg: `De zuiger gaat ${r}. Verse stoom duwt ${zijde === 'links' ? 'van links' : 'van rechts'}. Aan de andere kant stroomt de gebruikte stoom weg. Zo werkt de stoom in beide richtingen: dubbelwerkend.`, kort: `stoom ${zijde}`};
}
function vraagBeeldStirling(rnd) {
  const f = kies(rnd, ['verwarmen', 'uitzetten', 'afkoelen', 'samenpersen']), q = ['verwarmen', 'uitzetten', 'afkoelen', 'samenpersen'].indexOf(f);
  const hoek = q * 90 + tussen(rnd, 30, 60);
  const dh = volHeet(hoek + 1) > volHeet(hoek) ? 'groter' : 'kleiner', dk = volKoud(hoek + 1) > volKoud(hoek) ? 'groter' : 'kleiner';
  return {niveau: 2, tag: 'Stirlingmotor', vraag: 'Je ziet een Stirlingmotor. Links de hete cilinder, boven de koude.', groot: 'Wat gebeurt er nu met het gas?',
    beeld: {machine: 'stirling', hoek, pijl: true, voorAntwoord: true},
    stappen: [
      keuze(rnd, 'Wordt de ruimte in de hete cilinder groter of kleiner?', dh, [dh === 'groter' ? 'kleiner' : 'groter'], {tussen: true, hint: 'Kijk naar de pijl bij de hete zuiger.'}),
      keuze(rnd, 'En de ruimte in de koude cilinder?', dk, [dk === 'groter' ? 'kleiner' : 'groter'], {tussen: true, hint: 'Kijk naar de pijl bij de koude zuiger.'}),
      keuze(rnd, 'Wat gebeurt er met het gas?', STIRFASE[f], Object.keys(STIRFASE).filter(x => x !== f).map(x => STIRFASE[x]),
        {hint: 'Eén ruimte groter en één kleiner: het gas schuift. Beide groter: uitzetten. Beide kleiner: samenpersen.'}),
    ], uitleg: `Heet: ${dh}, koud: ${dk}. Dus: ${STIRFASE[f]}.`, kort: `Stirling ${hoek}° → ${f}`};
}
const vraagBeeld = rnd => rnd() < 0.5 ? vraagBeeldStoom(rnd) : vraagBeeldStirling(rnd);

/* 3. energiebalans */
const CONTEXT = [
  {machine: 'stoommachine', wie: 'Een stoommachine', per: 'per seconde', e: 'kJ', w: [20, 40, 60, 80], eta: [0.05, 0.08, 0.1, 0.12]},
  {machine: 'stirling', wie: 'Een Stirlingmotor', per: 'per omwenteling', e: 'J', w: [20, 30, 45, 60], eta: [0.2, 0.25, 0.3]},
  {machine: 'centrale', wie: 'Een centrale', per: 'per seconde', e: 'MJ', w: [400, 500, 600, 800], eta: [0.36, 0.4, 0.42, 0.45]},
];
function getallen(rnd) {
  const c = kies(rnd, CONTEXT), W = kies(rnd, c.w), eta = kies(rnd, c.eta), Qin = Math.round(W / eta), Quit = Qin - W;
  return {c, W, Qin, Quit, eta: W / Qin};
}
function vraagBalans(rnd) {
  const {c, W, Qin, Quit} = getallen(rnd), soort = kies(rnd, ['uit', 'uit', 'W', 'in']);
  const beeld = {machine: c.machine, hoek: 45, naEnergie: c.machine !== 'stoommachine', speel: true};
  if (soort === 'uit') return {niveau: 3, tag: 'afgestane warmte', vraag: `${c.wie} krijgt ${c.per} ${Qin} ${c.e} warmte en levert ${W} ${c.e} arbeid.`, groot: 'Hoeveel warmte geeft hij af aan de omgeving?',
    beeld, stappen: [
      keuze(rnd, 'Welke regel gebruik je?', 'Q_in = W + Q_uit', ['W = Q_in + Q_uit', 'Q_uit = Q_in + W'], {tussen: true, hint: 'Energie gaat niet verloren. De warmte die erin gaat, komt eruit als arbeid of als warmte.'}),
      getal('Afgestane warmte Q_uit', Quit, {eenheid: c.e, hint: `Q_uit = Q_in − W = ${Qin} − ${W}`})],
    uitleg: `Q_uit = Q_in − W = ${Qin} − ${W} = ${Quit} ${c.e}. Die warmte gaat naar de omgeving${c.machine === 'centrale' ? ' (koelwater of koeltoren)' : ''}.`, kort: `Q_uit = ${Quit} ${c.e}`};
  if (soort === 'W') return {niveau: 3, tag: 'arbeid', vraag: `${c.wie} krijgt ${c.per} ${Qin} ${c.e} warmte. Hij geeft ${Quit} ${c.e} warmte af aan de omgeving.`, groot: 'Hoeveel arbeid levert hij?',
    beeld, stappen: [getal('Arbeid W', W, {eenheid: c.e, hint: `W = Q_in − Q_uit = ${Qin} − ${Quit}`})],
    uitleg: `W = Q_in − Q_uit = ${Qin} − ${Quit} = ${W} ${c.e}.`, kort: `W = ${W} ${c.e}`};
  return {niveau: 3, tag: 'opgenomen warmte', vraag: `${c.wie} levert ${c.per} ${W} ${c.e} arbeid en geeft ${Quit} ${c.e} warmte af.`, groot: 'Hoeveel warmte krijgt hij?',
    beeld, stappen: [getal('Opgenomen warmte Q_in', Qin, {eenheid: c.e, hint: 'Q_in = W + Q_uit'})],
    uitleg: `Q_in = W + Q_uit = ${W} + ${Quit} = ${Qin} ${c.e}.`, kort: `Q_in = ${Qin} ${c.e}`};
}

/* 4. rendement */
function vraagRendement(rnd) {
  const {c, W, Qin, eta} = getallen(rnd), soort = kies(rnd, ['eta', 'eta', 'W', 'in']);
  const beeld = {machine: c.machine, hoek: 45, naEnergie: c.machine !== 'stoommachine', speel: true}, pct = Math.round(eta * 1000) / 10;
  if (soort === 'eta') return {niveau: 4, tag: 'rendement', vraag: `${c.wie} krijgt ${c.per} ${Qin} ${c.e} warmte en levert ${W} ${c.e} arbeid.`, groot: 'Bereken het rendement in procent.',
    beeld, stappen: [
      getal('Rendement als kommagetal (W : Q_in)', eta, {tussen: true, tol: 0.02, hint: `${W} : ${Qin}`}),
      getal('Rendement in procent', eta * 100, {eenheid: '%', tol: 0.02, hint: 'Vermenigvuldig met 100.'})],
    uitleg: `η = W : Q_in = ${W} : ${Qin} = ${komma(eta, 3)} = ${komma(eta * 100)}%.`, kort: `η = ${komma(eta * 100)}%`};
  if (soort === 'W') return {niveau: 4, tag: 'arbeid uit rendement', vraag: `${c.wie} heeft een rendement van ${komma(pct)}%. Hij krijgt ${c.per} ${Qin} ${c.e} warmte.`, groot: 'Hoeveel arbeid levert hij?',
    beeld, stappen: [getal('Arbeid W', pct / 100 * Qin, {eenheid: c.e, tol: 0.02, hint: `W = η · Q_in = ${komma(pct / 100, 3)} × ${Qin}`})],
    uitleg: `W = ${komma(pct / 100, 3)} × ${Qin} = ${komma(pct / 100 * Qin)} ${c.e}.`, kort: `W = ${komma(pct / 100 * Qin)} ${c.e}`};
  return {niveau: 4, tag: 'warmte uit rendement', vraag: `${c.wie} heeft een rendement van ${komma(pct)}%. Hij levert ${c.per} ${W} ${c.e} arbeid.`, groot: 'Hoeveel warmte krijgt hij?',
    beeld, stappen: [getal('Opgenomen warmte Q_in', W / (pct / 100), {eenheid: c.e, tol: 0.02, hint: `Q_in = W : η = ${W} : ${komma(pct / 100, 3)}`})],
    uitleg: `Q_in = W : η = ${W} : ${komma(pct / 100, 3)} = ${komma(W / (pct / 100))} ${c.e}.`, kort: `Q_in = ${komma(W / (pct / 100))} ${c.e}`};
}

/* 5. kelvin en Carnot */
const PAREN = [
  {wie: 'Een oude stoommachine', h: 170, k: 100, m: 'stoommachine'}, {wie: 'Een stoommachine met condensor', h: 180, k: 60, m: 'stoommachine'},
  {wie: 'Een Stirlingmotor op een kookplaat', h: 227, k: 27, m: 'stirling'}, {wie: 'Een Stirlingmotor met een zonnespiegel', h: 627, k: 27, m: 'stirling'},
  {wie: 'Een moderne centrale', h: 600, k: 30, m: 'centrale'}, {wie: 'Een kerncentrale', h: 285, k: 25, m: 'centrale'},
  {wie: 'Een centrale aan een warme rivier', h: 540, k: 35, m: 'centrale'},
];
function vraagCarnot(rnd) {
  const p = kies(rnd, PAREN), Th = kelvin(p.h), Tk = kelvin(p.k), eta = carnot(p.h, p.k), soort = kies(rnd, ['max', 'max', 'kan']);
  const beeld = {machine: p.m, hoek: 45, naEnergie: p.m !== 'stoommachine', th: p.h, tk: p.k, speel: true, uitlaat: p.wie.includes('condensor') ? 'condensor' : 'buiten'};
  if (soort === 'kan') {
    const claim = kies(rnd, [Math.round(eta * 100) + tussen(rnd, 5, 15), Math.max(3, Math.round(eta * 100) - tussen(rnd, 5, 15))]), kan = claim / 100 < eta;
    return {niveau: 5, tag: 'kan dat?', vraag: `${p.wie} werkt tussen ${p.h} °C en ${p.k} °C. De maker zegt: het rendement is ${claim}%.`, groot: 'Kan dat?',
      beeld, stappen: [
        getal('Maximaal rendement in procent', eta * 100, {eenheid: '%', tol: 0.02, tussen: true, hint: `η_max = 1 − ${Tk} : ${Th}. Reken eerst om naar kelvin: + 273 (of + 273,15).`}),
        keuze(rnd, `Kan een rendement van ${claim}% hier?`, kan ? 'ja, het is lager dan het maximum' : 'nee, het is hoger dan het maximum', [kan ? 'nee, het is hoger dan het maximum' : 'ja, het is lager dan het maximum'],
          {hint: 'Geen enkele machine haalt meer dan het Carnot-rendement.'})],
      uitleg: `η_max = 1 − ${Tk} : ${Th} = ${komma(eta * 100)}%. ${kan ? `${claim}% is lager, dus volgens Carnot kan het. ${p.m === 'centrale' ? 'Maar in het echt haalt een stoomcentrale ongeveer 45%. Wees dus kritisch op zo\'n claim.' : 'Een echte machine haalt wel duidelijk minder dan dit maximum.'}` : `${claim}% is hoger. Dat kan niet: de maker overdrijft.`}`, kort: `max ${komma(eta * 100)}%: ${kan ? `kan volgens Carnot${p.m === 'centrale' ? ' (een echte stoomcentrale haalt ongeveer 45%)' : ''}` : 'kan niet'}`};
  }
  return {niveau: 5, tag: 'Carnot', vraag: `${p.wie} werkt tussen ${p.h} °C (heet) en ${p.k} °C (koud).`, groot: 'Wat is het hoogst haalbare rendement?',
    beeld, stappen: [
      getal('Hete temperatuur T_h', Th, {eenheid: 'K', tol: 0, tussen: true, hint: 'T (in K) = t (in °C) + 273 (of + 273,15)'}),
      getal('Koude temperatuur T_k', Tk, {eenheid: 'K', tol: 0, tussen: true, hint: 'T (in K) = t (in °C) + 273 (of + 273,15)'}),
      getal('Maximaal rendement in procent', eta * 100, {eenheid: '%', tol: 0.02, hint: `η_max = 1 − T_k : T_h = 1 − ${Tk} : ${Th}`})],
    uitleg: `η_max = 1 − ${Tk} : ${Th} = ${komma(eta, 3)} = ${komma(eta * 100)}%. Een echte machine haalt minder.`, kort: `η_max = ${komma(eta * 100)}%`};
}

/* 6. arbeid en vermogen */
function vraagArbeid(rnd) {
  const soort = kies(rnd, ['pdv', 'pdv', 'vermogen', 'stoomvolume']);
  if (soort === 'pdv') {
    const p = kies(rnd, [2, 3, 4, 5, 6, 8, 10]), dV = kies(rnd, [0.5, 1, 1.2, 1.5, 2, 2.5, 3]), W = p * 1e5 * dV / 1000;
    return {niveau: 6, tag: 'W = p · ΔV', vraag: `Stoom met een constante druk van ${p} bar duwt een zuiger weg. Het volume wordt ${komma(dV)} L groter.`, groot: 'Hoeveel arbeid levert de stoom?',
      beeld: {machine: 'stoommachine', hoek: 30, pv: true},
      stappen: [
        getal('Druk in pascal', p * 1e5, {eenheid: 'Pa', tol: 0, tussen: true, hint: '1 bar = 100 000 Pa'}),
        getal('Volumeverandering in m³', dV / 1000, {eenheid: 'm³', tol: 0.01, tussen: true, hint: '1 L = 0,001 m³'}),
        getal('Arbeid W', W, {eenheid: 'J', hint: 'W = p · ΔV (Pa × m³ = J). Snelle regel: 1 bar · 1 L = 100 J.'})],
      uitleg: `W = ${p * 1e5} Pa × ${komma(dV / 1000, 4)} m³ = ${komma(W, 0)} J. In het pV-diagram is dat de oppervlakte onder de lijn.`, kort: `W = ${komma(W, 0)} J`};
  }
  if (soort === 'vermogen') {
    const W = kies(rnd, [150, 200, 250, 300, 400, 500]), n = kies(rnd, [60, 90, 120, 150, 180, 240]), P = W * n / 60;
    return {niveau: 6, tag: 'vermogen', vraag: `Een stoommachine levert ${W} J arbeid per omwenteling. Hij draait ${n} omwentelingen per minuut.`, groot: 'Bereken het vermogen.',
      beeld: {machine: 'stoommachine', hoek: 0, speel: true, pv: true},
      stappen: [
        getal('Omwentelingen per seconde', n / 60, {tussen: true, hint: `${n} : 60`}),
        getal('Vermogen P', P, {eenheid: 'W', hint: 'P = arbeid per seconde = W × omwentelingen per seconde'})],
      uitleg: `${n} : 60 = ${komma(n / 60, 2)} omw/s. P = ${W} × ${komma(n / 60, 2)} = ${komma(P, 0)} W.`, kort: `P = ${komma(P, 0)} W`};
  }
  const m = kies(rnd, [1, 2, 5, 10]), V = m * 1673 / 1000;
  return {niveau: 6, tag: 'water wordt stoom', vraag: `Bij 1 bar en 100 °C neemt 1 g stoom ongeveer 1,67 L in. 1 g water is 1 mL.`, groot: `Hoeveel liter stoom maak je van ${m} mL water?`,
    beeld: {machine: 'stoommachine', hoek: 30, namen: true},
    stappen: [
      getal('Volume stoom', 1.673 * m, {eenheid: 'L', tol: 0.02, hint: `${m} g × 1,67 L per g`}),
      keuze(rnd, 'Hoeveel keer groter is dat dan het water?', 'ongeveer 1700 keer', ['ongeveer 17 keer', 'ongeveer 170 keer'], {hint: '1,67 L = 1670 mL.'})],
    uitleg: `${m} mL water geeft ${komma(V, 2)} L stoom: ongeveer 1700 keer zo veel ruimte. Daarom kan stoom zo hard duwen.`, kort: `${komma(V, 2)} L stoom`};
}

/* 7. begrijpen en herkennen */
export const KENMERKEN = [
  {t: 'Stoom duwt afwisselend aan beide kanten op de zuiger.', goed: 'stoommachine', w: 'Dat heet dubbelwerkend: twee arbeidsslagen per omwenteling.'},
  {t: 'Een schuif stuurt de stoom naar de goede kant van de zuiger.', goed: 'stoommachine', w: 'De excentriek beweegt de schuif heen en weer.'},
  {t: 'Het gas blijft altijd in de motor. De warmte komt van buiten.', goed: 'Stirlingmotor', w: 'Een Stirlingmotor heeft een gesloten hoeveelheid gas, bijvoorbeeld lucht of helium.'},
  {t: 'Heeft een regenerator die warmte tijdelijk opslaat.', goed: 'Stirlingmotor', w: 'De regenerator maakt de motor zuiniger.'},
  {t: 'Stoom stroomt langs schoepen en laat een as heel snel draaien.', goed: 'stoomturbine', w: 'Een turbine draait rond, zonder zuiger die heen en weer gaat.'},
  {t: 'Drijft in een centrale een generator aan met duizenden omwentelingen per minuut.', goed: 'stoomturbine', w: 'Bijna alle centrales met stoom gebruiken een turbine.'},
  {t: 'De brandstof verbrandt ín de cilinder.', goed: 'verbrandingsmotor', w: 'Bij een stoommachine, Stirlingmotor en turbine komt de warmte van buiten.'},
];
const MACH4 = ['stoommachine', 'Stirlingmotor', 'stoomturbine', 'verbrandingsmotor'];
export const BEGRIP = [
  {v: 'Waarom heeft een centrale een condensor?', goed: 'de stoom wordt water: de druk achter de turbine wordt laag en de turbine levert meer arbeid',
   fout: ['zo komt er geen stoom in de lucht, verder maakt het niets uit', 'de condensor maakt de stoom heter'], w: 'Hoe lager de druk achter de turbine, hoe meer arbeid de stoom kan leveren. En water pompen kost veel minder arbeid dan stoom samenpersen.', m: 'centrale'},
  {v: 'Bij een stoommachine maak je de vulling kleiner. De stoom wordt dus eerder afgesloten. Wat gebeurt er?', goed: 'minder arbeid per slag, maar meer arbeid per gram stoom',
   fout: ['meer arbeid per slag en meer stoom per slag', 'de machine staat stil'], w: 'De stoom zet daarna verder uit en levert dan nog arbeid. Je haalt meer uit elke gram stoom. Kijk in Vrij proberen naar de schuif voor de vulling.', m: 'stoommachine'},
  {v: 'Hoe kun je het Carnot-rendement van een machine hoger maken?', goed: 'de hete kant heter of de koude kant kouder maken',
   fout: ['de machine groter maken', 'de machine sneller laten draaien'], w: 'η_max = 1 − T_k : T_h hangt alleen af van de twee temperaturen.', m: 'centrale'},
  {v: 'Een Stirlingmotor staat op een kopje koffie. Hete en koude kant zijn even warm geworden. Wat gebeurt er?', goed: 'de motor stopt, want er stroomt geen warmte meer',
   fout: ['de motor draait sneller', 'de motor draait door zolang het vliegwiel draait'], w: 'Een warmtemotor heeft een temperatuurverschil nodig. Zonder verschil is het rendement 0.', m: 'stirling'},
  {v: 'Waarom geeft elke warmtemotor warmte af aan de omgeving?', goed: 'dat kan niet anders: alleen een deel van de warmte kan arbeid worden',
   fout: ['omdat de machine slecht gebouwd is', 'omdat er wrijving is, zonder wrijving geeft hij geen warmte af'], w: 'Ook een perfecte machine geeft warmte af aan de koude kant. Dat zegt het Carnot-rendement.', m: 'centrale'},
  {v: 'Hoe heet het geval dat de stoom in een stoommachine na het afsluiten verder uitzet en nog arbeid levert?', goed: 'expansie', fout: ['condensatie', 'compressie'], w: 'Bij expansie daalt de druk, terwijl het volume groter wordt.', m: 'stoommachine'},
];
function vraagBegrip(rnd) {
  if (rnd() < 0.5) {
    const k = kies(rnd, KENMERKEN);
    return {niveau: 7, tag: 'welke machine?', vraag: k.t, groot: 'Welke machine is dit?',
      beeld: {machine: 'centrale', hoek: 0, wachten: true},
      stappen: [keuze(rnd, 'Kies', k.goed, MACH4.filter(x => x !== k.goed), {hint: 'Waar komt de warmte vandaan, en wat beweegt er: een zuiger of een schoepenwiel?'})],
      uitleg: k.w, kort: `${k.goed}`};
  }
  const b = kies(rnd, BEGRIP);
  return {niveau: 7, tag: 'begrip', vraag: b.v, groot: 'Kies het goede antwoord.',
    beeld: {machine: b.m, hoek: 45, speel: true, energie: b.m !== 'stoommachine', pv: b.m === 'stoommachine'},
    stappen: [keuze(rnd, 'Kies', b.goed, b.fout, {hint: 'Denk aan het pV-diagram of aan de energiestroom.'})],
    uitleg: b.w, kort: b.goed};
}

const MAKERS = {1: vraagOnderdeel, 2: vraagBeeld, 3: vraagBalans, 4: vraagRendement, 5: vraagCarnot, 6: vraagArbeid, 7: vraagBegrip};
export function maakVraag(niveau, rnd = Math.random) {
  const n = niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau;
  return MAKERS[n](rnd);
}
// Getalcontrole: gedeeld met de andere techniek-labs (afrondingsbewust, kelvin met 273 of 273,15).
export {getalGoed, getalDenkfout, getalMetEenheid} from '../oefenen/getal.js';
/** Lees een getal zoals een leerling het typt: komma of punt, spaties, %. */
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/^≈/, '').replace(/%$/, '');
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d*(\.\d+)?$/.test(s) && /\d/.test(s) ? Number(s) : NaN;
}
