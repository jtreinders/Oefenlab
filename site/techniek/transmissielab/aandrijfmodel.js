/* Rekenmodellen voor de aandrijflijn (geen DOM). Getest in bronnen/techniek-c1/model.test.mjs.
 *  - Planeetwielstel: regel van Willis, zz·nz + zr·nr = (zz + zr)·nd.
 *  - Koppelomvormer: voorbeeldkarakteristiek met koppelversterking en een vrijloop onder het leidwiel.
 *  - Automaat: Simpsonstel, twee planeetwielstellen met één gezamenlijk zonnewiel.
 *  - CVT: twee poelies met vaste asafstand en een band van constante lengte.
 *  - Riem en ketting: krachten in de twee delen, met Euler–Eytelwein voor de V-riem.
 *  - Glijlager: korte-lagertheorie van Ocvirk voor de oliefilm.
 */
export const grens = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
const RAD = Math.PI / 180;
export const zoek = (f, laag, hoog, stappen = 60) => {   // nulpunt van een stijgende functie
  for (let i = 0; i < stappen; i++) { const m = (laag + hoog) / 2; if (f(m) < 0) laag = m; else hoog = m; }
  return (laag + hoog) / 2;
};

/* ---------- planeetwielstel ---------- */
export const RINGTANDEN = 72;
export const STANDEN = ['Ringwiel staat vast', 'Zonnewiel staat vast', 'Drager staat vast', 'Zonnewiel en ringwiel gekoppeld'];
export function planeet({zon, stand, rpm, koppel}) {
  const zz = Number(zon), zr = RINGTANDEN, zp = (zr - zz) / 2, k = zz + zr;
  const geval = STANDEN.indexOf(stand);
  const n = geval === 0 ? {zon: rpm, ring: 0, drager: rpm * zz / k}
    : geval === 1 ? {zon: 0, ring: rpm, drager: rpm * zr / k}
    : geval === 2 ? {zon: rpm, ring: -rpm * zz / zr, drager: 0}
    : {zon: rpm, ring: rpm, drager: rpm};
  const rol = [{zon: 'in', ring: 'vast', drager: 'uit'}, {zon: 'vast', ring: 'in', drager: 'uit'},
    {zon: 'in', ring: 'uit', drager: 'vast'}, {zon: 'in', ring: 'in', drager: 'uit'}][geval];
  const uit = geval === 2 ? n.ring : n.drager;
  const i = rpm / uit;
  const uitKoppel = koppel * i;
  // Alle koppels op het stel zijn samen nul: het vaste deel houdt het verschil tegen.
  return {zz, zr, zp, n, rol, i, uit, uitKoppel, steun: Math.abs(uitKoppel - koppel),
    planeet: n.drager - (n.zon - n.drager) * zz / zp};
}

/* ---------- koppelomvormer ---------- */
export const KOPPELPUNT = 0.86, VERSTERKING = 2.1;
export const versterking = sr => sr >= KOPPELPUNT ? 1 : VERSTERKING - (VERSTERKING - 1) * sr / KOPPELPUNT;
export function omvormer({pomp, verhouding, brug}) {
  const dicht = brug === 'Gesloten', sr = dicht ? 1 : verhouding / 100;
  const K = dicht ? 1 : versterking(sr);
  // Het opgenomen koppel groeit met het kwadraat van het toerental (voorbeeldwaarde 22 Nm bij 1000 omw/min en stilstaande turbine).
  const opgenomen = 22 * (pomp / 1000) ** 2 * (dicht ? 1 - KOPPELPUNT ** 4 : 1 - sr ** 4);
  const uit = opgenomen * K, turbine = pomp * sr, hoek = 2 * Math.PI / 60;
  const pIn = opgenomen * pomp * hoek / 1000, pUit = uit * turbine * hoek / 1000;
  const leidwiel = dicht ? pomp : sr > KOPPELPUNT ? turbine * (sr - KOPPELPUNT) / (1 - KOPPELPUNT) : 0;
  return {sr, K, opgenomen, uit, turbine, leidwiel, pIn, pUit, warmte: pIn - pUit, rendement: K * sr, dicht,
    stand: dicht ? 'Draait mee' : sr < KOPPELPUNT ? 'Vastgehouden door de vrijloop' : 'Draait vrij mee'};
}

/* ---------- automaat met twee planeetwielstellen (Simpson) ---------- */
export const SIMPSON = {zon: 36, ring: 72, k: 2};     // k = ring : zon
export const EIND = 3.4, WIEL = 0.31;                  // eindoverbrenging en wielstraal (m)
export const OPSCHAKELEN = [g => 15 + 0.40 * g, g => 32 + 0.88 * g];   // km/h bij gaspedaal g (%)
export const ELEMENTEN = [['K1', 'Koppeling vooruit'], ['K2', 'Koppeling direct'], ['B1', 'Rem op zonnewiel'], ['B2', 'Rem op achterste drager']];
const TABEL = {'1e versnelling': ['K1', 'B2'], '2e versnelling': ['K1', 'B1'], '3e versnelling': ['K1', 'K2'], Achteruit: ['K2', 'B2'], Neutraal: [], Parkeren: []};
export function automaat({hendel, snelheid, gas}) {
  const k = SIMPSON.k;
  const trap = hendel === 'D' ? `${OPSCHAKELEN.filter(f => snelheid >= f(gas)).length + 1}e versnelling` : {R: 'Achteruit', N: 'Neutraal', P: 'Parkeren'}[hendel];
  const i = {'1e versnelling': 2 + 1 / k, '2e versnelling': 1 + 1 / k, '3e versnelling': 1, Achteruit: -k}[trap] ?? 0;
  const v = hendel === 'P' ? 0 : hendel === 'R' ? Math.min(snelheid, 30) : snelheid;
  const uit = (hendel === 'R' ? -1 : 1) * v / 3.6 / (2 * Math.PI * WIEL) * 60 * EIND;
  const stationair = 700, vrij = !i;
  const ingaand = vrij ? stationair : i * uit;
  // Voorste stel: ring 1 aan de ingaande as (via K1), drager 1 = ring 2 = uitgaande as. Zonnewiel gezamenlijk.
  const zon = {'1e versnelling': -k * uit, '2e versnelling': 0, '3e versnelling': uit, Achteruit: ingaand}[trap] ?? 0;
  const ring1 = ((1 + k) * uit - zon) / k;
  const drager2 = (zon + k * uit) / (1 + k);
  return {trap, i, v, ingaand, uit, zon, ring1, drager2, aan: TABEL[trap], vrij,
    grensen: OPSCHAKELEN.map(f => f(gas))};
}

/* ---------- traploze transmissie ---------- */
export const CVT = {as: 160, r0: 52, flank: 11, wrijving: 0.09};   // mm, graden
export function bandlengte(r1, r2, C = CVT.as) {
  const g = Math.asin((r2 - r1) / C);
  return 2 * C * Math.cos(g) + Math.PI * (r1 + r2) + 2 * g * (r2 - r1);
}
const BAND = bandlengte(CVT.r0, CVT.r0);
export function cvt({i, rpm, koppel}) {
  const r1 = zoek(r => bandlengte(r, i * r) - BAND, 15, 90), r2 = i * r1;
  return {r1, r2, i, uit: rpm / i, uitKoppel: koppel * i, vermogen: koppel * rpm * 2 * Math.PI / 60000,
    knijp: koppel * Math.cos(CVT.flank * RAD) / (2 * CVT.wrijving * r1 / 1000) / 1000};
}

/* ---------- riem en ketting ---------- */
export const RIEMEN = ['V-riem', 'Tandriem', 'Rollenketting'];
export const STEEK = {Tandriem: 8, Rollenketting: 12.7};
export const RIEMAS = 340;                                  // asafstand in mm
export function riem({type, d1, d2, rpm, koppel, span}) {
  const F = 2000 * koppel / d1;
  const hoek = Math.PI - 2 * Math.asin((d2 - d1) / (2 * RIEMAS));             // omspannen boog kleine of eerste schijf
  const boog = Math.min(hoek, 2 * Math.PI - hoek);
  if (type === 'V-riem') {
    const e = Math.exp(0.3 / Math.sin(19 * RAD) * boog);                       // Euler–Eytelwein in een groef van 38°
    const max = 2 * span * (e - 1) / (e + 1), slipt = F > max;
    const slip = slipt ? 1 : 0.02 * F / max;
    const over = Math.min(F, max);
    return {type, F, max, boog, i: d2 / d1, slip, slipt, uit: slipt ? 0 : rpm * d1 / d2 * (1 - slip),
      strak: span + over / 2, slap: span - over / 2, z1: 0, z2: 0,
      stand: slipt ? 'De riem slipt door' : 'De riem neemt de schijf mee'};
  }
  const p = STEEK[type];
  const tanden = d => type === 'Tandriem' ? Math.round(Math.PI * d / p) : Math.round(Math.PI / Math.asin(p / d));
  const z1 = tanden(d1), z2 = tanden(d2);
  const los = type === 'Tandriem' && F > 2 * span;
  const strak = type === 'Tandriem' ? Math.max(F, span + F / 2) : F;
  return {type, F, max: 0, boog, i: z2 / z1, slip: 0, slipt: false, uit: rpm * z1 / z2, strak, slap: strak - F, z1, z2,
    ongelijk: type === 'Rollenketting' ? 100 * (1 - Math.cos(Math.PI / z1)) : 0,
    stand: los ? 'Te slap: tanden kunnen overslaan' : 'De tanden grijpen in'};
}

/* ---------- glijlager ---------- */
export const LAGER = {R: 0.025, L: 0.025, c: 40e-6, ruw: 0.8e-6, droog: 0.12};    // m
/** Draagkracht (N) bij excentriciteit e volgens de korte-lagertheorie. */
export const draagkracht = (e, eta, U) => eta * U * LAGER.L ** 3 / (4 * LAGER.c ** 2) * e / (1 - e * e) ** 2 * Math.sqrt(16 * e * e + Math.PI ** 2 * (1 - e * e));
/** Druk (Pa) midden in het lager. hoek vanaf de dikste film, met de draairichting mee. */
export const filmdruk = (hoek, e, eta, U) => { const s = Math.sin(hoek); return s <= 0 ? 0 : eta * U / (LAGER.R * LAGER.c ** 2) * (LAGER.L ** 2 / 4) * 3 * e * s / (1 + e * Math.cos(hoek)) ** 3; };
export function glijlager({rpm, kracht, olie}) {
  const eta = olie / 1000, U = rpm / 60 * 2 * Math.PI * LAGER.R;
  const e = U ? Math.min(0.9999, zoek(x => draagkracht(x, eta, U) - kracht, 0, 0.9999)) : 1;
  const film = LAGER.c * (1 - e), lambda = film / LAGER.ruw;
  const stand = U ? Math.atan2(Math.PI * Math.sqrt(1 - e * e), 4 * e) : 0;    // hoek tussen belasting en dunste film
  const raak = grens((3 - lambda) / 2);
  const vloeistof = U ? eta * U * 2 * Math.PI * LAGER.R * LAGER.L / (LAGER.c * Math.sqrt(1 - e * e)) / kracht : 0;
  const mu = raak * LAGER.droog + (1 - raak) * vloeistof;
  let piek = 0;
  if (U) for (let i = 1; i < 180; i++) piek = Math.max(piek, filmdruk(i * RAD, e, eta, U));
  return {e, film, lambda, stand, raak, mu, U, piek, warmte: mu * kracht * U,
    regime: !U ? 'As staat stil: metaal op metaal' : lambda < 1 ? 'Grenssmering' : lambda < 3 ? 'Gemengde smering' : 'Volledige oliefilm'};
}
