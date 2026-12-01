/* Overbrengingen – rekenkern (geen DOM). Getest in bronnen/tests/transmissielab.test.mjs.
 *
 * Drie onderdelen:
 *  - Tandwielpaar (eventueel met tussenwiel): i = z2 : z1, n2 = n1 : i, M2 = M1 · i · η.
 *  - Versnellingsbak van een auto: motor → versnelling → eindoverbrenging → wiel.
 *  - Differentieel: in een bocht draaien de wielen verschillend; n_l + n_r = 2 · n_kroonwiel.
 * Rendement η = 1 tenzij anders gegeven (model). De auto-gegevens zijn voorbeeldwaarden.
 */

export const INSTALLATIES = [
  {id: 'paar', naam: 'Tandwielpaar', kort: 'tandwielen'},
  {id: 'bak', naam: 'Versnellingsbak', kort: 'versnellingsbak'},
  {id: 'diff', naam: 'Differentieel', kort: 'differentieel'},
];
export const installatie = id => INSTALLATIES.find(x => x.id === id) || INSTALLATIES[0];

/* ---------- tandwielen ---------- */
export const PAAR = {zMin: 8, zMax: 60, nMin: 100, nMax: 3000, MMin: 5, MMax: 200};
export const verhouding = (z1, z2) => z2 / z1;
export const toerental = (n1, i) => n1 / i;
export const koppel = (M1, i, eta = 1) => M1 * i * eta;
/** Vermogen (W) bij toerental n (omw/min) en koppel M (Nm): P = 2π · n/60 · M. */
export const vermogen = (n, M) => 2 * Math.PI * n / 60 * M;
/** Draairichting van het laatste wiel in een rij tandwielen: +1 = zelfde als het eerste, −1 = tegengesteld. */
export const richting = aantalWielen => aantalWielen % 2 === 1 ? 1 : -1;
export function paar(z1, z2, n1, M1, tussen = false) {
  const i = verhouding(z1, z2);
  return {i, n2: toerental(n1, i), M2: koppel(M1, i), P1: vermogen(n1, M1), P2: vermogen(toerental(n1, i), koppel(M1, i)),
    richting: richting(tussen ? 3 : 2), soort: i > 1 ? 'vertraging' : i < 1 ? 'versnelling' : 'gelijk'};
}

/* ---------- versnellingsbak ---------- */
export const BAK = {versnellingen: [3.6, 2.1, 1.4, 1.0, 0.8], achteruit: 3.5, eind: 4.0, r: 0.30, nMin: 1000, nMax: 6000, Mmotor: 150};
/** Overbrenging van versnelling g: 1–5 vooruit, 6 = achteruit (R). */
export const ACHTERUIT = 6;
export const iVersnelling = (g, o = BAK) => g === ACHTERUIT ? o.achteruit : o.versnellingen[g - 1];
/** Snelheid (km/h) bij motortoerental n en versnelling g (1–5, of 6 = achteruit; altijd positief). */
export function autoSnelheid(n, g, o = BAK) {
  const iTot = iVersnelling(g, o) * o.eind, nWiel = n / iTot;
  return nWiel / 60 * 2 * Math.PI * o.r * 3.6;
}
/** Trekkracht (N) aan de wielen in versnelling g bij motorkoppel M. */
export function trekkracht(M, g, o = BAK) { return M * iVersnelling(g, o) * o.eind / o.r; }
export function bak(n, g, o = BAK) {
  const iv = iVersnelling(g, o), iTot = iv * o.eind, r = g === ACHTERUIT ? -1 : 1;
  // achteruit: het tussenwiel keert de draairichting om (negatief toerental)
  return {iv, iTot, nUit: r * n / iv, nWiel: r * n / iTot, achteruit: r < 0, v: autoSnelheid(n, g, o), F: trekkracht(o.Mmotor, g, o), Mwiel: o.Mmotor * iTot};
}

/* ---------- differentieel ---------- */
export const DIFF = {spoor: 1.5, Rmin: 5, Rmax: 60, v: 30};      // m, km/h
/** Toerental (omw/min) van kroonwiel, binnen- en buitenwiel bij bochtstraal R (m, Infinity = rechtdoor). */
export function diff(R, vkmh = DIFF.v, r = BAK.r, b = DIFF.spoor) {
  const nMid = vkmh / 3.6 / (2 * Math.PI * r) * 60;
  if (!Number.isFinite(R)) return {nMid, nBinnen: nMid, nBuiten: nMid, sat: 0};
  const nBinnen = nMid * (R - b / 2) / R, nBuiten = nMid * (R + b / 2) / R;
  return {nMid, nBinnen, nBuiten, sat: (nBuiten - nBinnen) / 2};
}

/* ---------- onderdelen ---------- */
export const ONDERDELEN = {
  paar: {
    drijvend: {naam: 'drijvend tandwiel', wat: 'Wordt aangedreven door de motor. Het geeft de beweging door.'},
    gedreven: {naam: 'gedreven tandwiel', wat: 'Wordt aangedreven door het andere tandwiel.'},
    tussenwiel: {naam: 'tussenwiel', wat: 'Verandert alleen de draairichting, niet de overbrengingsverhouding.'},
  },
  bak: {
    ingaand: {naam: 'ingaande as', wat: 'Komt via de koppeling van de motor.'},
    uitgaand: {naam: 'uitgaande as', wat: 'Gaat naar de eindoverbrenging en de wielen.'},
    tandwielen: {naam: 'tandwielpaar', wat: 'Elk paar geeft een andere overbrengingsverhouding.'},
    mof: {naam: 'schakelmof', wat: 'Zet één tandwiel vast op de as. Zo kies je de versnelling.'},
    koppeling: {naam: 'koppeling', wat: 'Maakt de verbinding met de motor even los, zodat je kunt schakelen.'},
    achteruit: {naam: 'achteruitversnelling', wat: 'Tandwielpaar voor achteruit, met een extra tandwiel ertussen.'},
    tussenwiel: {naam: 'tussenwiel', wat: 'Keert de draairichting van de uitgaande as om.'},
    eind: {naam: 'eindoverbrenging', wat: 'Vast tandwielpaar na de bak. Vertraagt nog eens, hier 4 keer.'},
    wiel: {naam: 'wiel', wat: 'Draait veel langzamer dan de motor: deel door de versnelling én door de eindoverbrenging.'},
  },
  diff: {
    pignon: {naam: 'pignon', wat: 'Klein tandwiel op de aandrijfas. Drijft het kroonwiel aan.'},
    kroonwiel: {naam: 'kroonwiel', wat: 'Groot tandwiel met het huis van het differentieel. Eindoverbrenging.'},
    satellieten: {naam: 'satellietwielen', wat: 'Draaien mee met het huis. In een bocht draaien ze ook om hun eigen as.'},
    zijwielen: {naam: 'zijwielen (planeetwielen)', wat: 'Zitten op de aandrijfassen naar de wielen.'},
  },
};

/* =====================================================================
 * OEFENEN
 * ===================================================================== */
export const NIVEAUS = [
  {id: 1, titel: 'Onderdelen', zin: 'Welk onderdeel is gemarkeerd?', ex: 'kroonwiel · schakelmof'},
  {id: 2, titel: 'Draairichting', zin: 'Welke kant draait het laatste tandwiel op?', ex: 'met tussenwiel'},
  {id: 3, titel: 'Overbrengingsverhouding', zin: 'i = z₂ : z₁ = n₁ : n₂', ex: 'i = 3'},
  {id: 4, titel: 'Toerental', zin: 'Hoe snel draait de uitgaande as?', ex: 'n₂ = n₁ : i'},
  {id: 5, titel: 'Koppel en vermogen', zin: 'Langzamer draaien geeft meer koppel.', ex: 'M₂ = M₁ · i'},
  {id: 6, titel: 'Versnellingsbak', zin: 'Snelheid en trekkracht in elke versnelling.', ex: 'v in de 5e'},
  {id: 7, titel: 'Differentieel en begrip', zin: 'Waarom draaien de wielen in een bocht verschillend?', ex: 'binnenbocht'},
  {id: 8, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];
const kies = (rnd, l) => l[Math.floor(rnd() * l.length)];
function schud(rnd, l) { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function keuze(rnd, titel, goed, fout, extra = {}) { const opties = schud(rnd, [goed, ...fout]); return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra}; }
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});
const ZPAREN = [[12, 36], [15, 45], [20, 60], [10, 40], [16, 48], [18, 54], [12, 30], [20, 50], [24, 36], [40, 20], [36, 12], [30, 15]];

function vraagOnderdeel(rnd) {
  const ins = kies(rnd, INSTALLATIES), O = ONDERDELEN[ins.id], d = kies(rnd, Object.keys(O));
  const fout = schud(rnd, Object.keys(O).filter(k => k !== d)).slice(0, 3).map(k => O[k].naam);
  return {niveau: 1, tag: ins.kort, vraag: `Dit is een ${ins.naam.toLowerCase()}.`, groot: 'Welk onderdeel is gemarkeerd?',
    beeld: {inst: ins.id, markeer: d, tussen: d === 'tussenwiel', voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies de naam', O[d].naam, fout, {hint: 'Volg de beweging: van de motor naar de wielen.'})],
    uitleg: `De ${O[d].naam}: ${O[d].wat}`, kort: O[d].naam};
}
function vraagRichting(rnd) {
  const n = kies(rnd, [2, 3, 4, 5]), start = kies(rnd, ['rechtsom', 'linksom']), anders = start === 'rechtsom' ? 'linksom' : 'rechtsom';
  const eind = richting(n) === 1 ? start : anders;
  return {niveau: 2, tag: `${n} tandwielen`, vraag: `${n} tandwielen grijpen in een rij in elkaar. Het eerste tandwiel draait ${start}.`, groot: 'Welke kant draait het laatste tandwiel op?',
    beeld: {inst: 'paar', wachten: true},
    stappen: [keuze(rnd, 'Twee tandwielen die in elkaar grijpen, draaien…', 'tegengesteld', ['dezelfde kant op'], {tussen: true, hint: 'Kijk naar de tanden waar ze elkaar raken: die gaan dezelfde kant op, dus de wielen draaien tegengesteld.'}),
      keuze(rnd, 'Het laatste tandwiel draait…', eind, [eind === 'rechtsom' ? 'linksom' : 'rechtsom'], {hint: 'Elk volgend wiel draait om. Tel: oneven aantal wielen = zelfde richting als het eerste.'})],
    uitleg: `Elk volgend wiel draait de andere kant op. Bij ${n} wielen draait het laatste ${eind}. ${n % 2 === 1 ? 'Een tussenwiel keert de draairichting om, maar verandert de verhouding niet.' : ''}`.trim(), kort: `${n} wielen: ${eind}`};
}
function vraagVerhouding(rnd) {
  const [z1, z2] = kies(rnd, ZPAREN), i = z2 / z1, soort = kies(rnd, ['z', 'z', 'n']);
  if (soort === 'z') return {niveau: 3, tag: 'i = z₂ : z₁', vraag: `Het drijvende tandwiel heeft ${z1} tanden. Het gedreven tandwiel heeft ${z2} tanden.`, groot: 'Bereken de overbrengingsverhouding i.',
    beeld: {inst: 'paar', z1, z2},
    stappen: [getal('i', i, {tol: 0.01, hint: 'i = z₂ : z₁ (gedreven : drijvend)'}), keuze(rnd, 'Is dit een vertraging of een versnelling?', i > 1 ? 'vertraging: de uitgaande as draait langzamer' : 'versnelling: de uitgaande as draait sneller', [i > 1 ? 'versnelling: de uitgaande as draait sneller' : 'vertraging: de uitgaande as draait langzamer'], {hint: 'i groter dan 1: langzamer. i kleiner dan 1: sneller.'})],
    uitleg: `i = ${z2} : ${z1} = ${komma(i, 2)}. ${i > 1 ? 'Groter dan 1: een vertraging.' : 'Kleiner dan 1: een versnelling.'}`, kort: `i = ${komma(i, 2)}`};
  const n1 = kies(rnd, [600, 900, 1200, 1500, 3000]), n2 = n1 / i;
  return {niveau: 3, tag: 'i = n₁ : n₂', vraag: `De ingaande as draait ${n1} omw/min. De uitgaande as draait ${komma(n2, 0)} omw/min.`, groot: 'Bereken de overbrengingsverhouding i.',
    beeld: {inst: 'paar', z1, z2},
    stappen: [getal('i', n1 / Math.round(n2), {tol: 0.01, hint: 'i = n₁ : n₂ (ingaand : uitgaand)'})],
    uitleg: `i = ${n1} : ${komma(n2, 0)} = ${komma(n1 / Math.round(n2), 2)}.`, kort: `i = ${komma(n1 / Math.round(n2), 2)}`};
}
function vraagToerental(rnd) {
  const [z1, z2] = kies(rnd, ZPAREN), n1 = kies(rnd, [600, 900, 1200, 1500, 2400, 3000]), i = z2 / z1, n2 = n1 / i;
  return {niveau: 4, tag: 'n₂ = n₁ : i', vraag: `Een motor draait ${n1} omw/min. Op de motoras zit een tandwiel met ${z1} tanden. Dat drijft een tandwiel met ${z2} tanden aan.`, groot: 'Hoe snel draait de uitgaande as?',
    beeld: {inst: 'paar', z1, z2},
    stappen: [getal('Overbrengingsverhouding i', i, {tussen: true, hint: 'i = z₂ : z₁'}), getal('Toerental n₂', n2, {eenheid: 'omw/min', hint: 'n₂ = n₁ : i'})],
    uitleg: `i = ${z2} : ${z1} = ${komma(i, 2)}. n₂ = ${n1} : ${komma(i, 2)} = ${komma(n2, 0)} omw/min.`, kort: `n₂ = ${komma(n2, 0)} omw/min`};
}
function vraagKoppel(rnd) {
  const soort = kies(rnd, ['M', 'M', 'P', 'eta']), [z1, z2] = kies(rnd, ZPAREN.filter(p => p[1] > p[0])), i = z2 / z1;
  const M1 = kies(rnd, [10, 20, 25, 40, 50]), n1 = kies(rnd, [1200, 1500, 3000]);
  if (soort === 'M') return {niveau: 5, tag: 'M₂ = M₁ · i', vraag: `Een tandwielpaar heeft ${z1} en ${z2} tanden. Op de ingaande as werkt een koppel van ${M1} Nm. Verliezen tellen niet mee.`, groot: 'Hoe groot is het koppel op de uitgaande as?',
    beeld: {inst: 'paar', z1, z2},
    stappen: [keuze(rnd, 'De uitgaande as draait langzamer. Wat gebeurt er met het koppel?', 'het koppel wordt groter', ['het koppel wordt kleiner', 'het koppel blijft gelijk'], {tussen: true, hint: 'Het vermogen blijft gelijk: P = M · ω.'}),
      getal('Koppel M₂', M1 * i, {eenheid: 'Nm', hint: 'M₂ = M₁ · i'})],
    uitleg: `M₂ = ${M1} × ${komma(i, 2)} = ${komma(M1 * i)} Nm. Langzamer draaien, meer koppel.`, kort: `M₂ = ${komma(M1 * i)} Nm`};
  if (soort === 'eta') {
    const eta = kies(rnd, [0.95, 0.96, 0.98]);
    return {niveau: 5, tag: 'met rendement', vraag: `Een tandwielpaar heeft i = ${komma(i, 2)}. Het ingaande koppel is ${M1} Nm. Het rendement is ${komma(eta * 100, 0)}%.`, groot: 'Hoe groot is het uitgaande koppel?',
      beeld: {inst: 'paar', z1, z2},
      stappen: [getal('Koppel M₂', M1 * i * eta, {eenheid: 'Nm', tol: 0.01, hint: `M₂ = M₁ · i · η = ${M1} × ${komma(i, 2)} × ${komma(eta, 2)}`})],
      uitleg: `M₂ = ${M1} × ${komma(i, 2)} × ${komma(eta, 2)} = ${komma(M1 * i * eta)} Nm. Een deel gaat verloren als warmte door wrijving.`, kort: `M₂ = ${komma(M1 * i * eta)} Nm`};
  }
  const P = vermogen(n1, M1);
  return {niveau: 5, tag: 'P = M · ω', vraag: `Een as draait ${n1} omw/min met een koppel van ${M1} Nm.`, groot: 'Hoeveel vermogen gaat er door de as?',
    beeld: {inst: 'paar', z1, z2},
    stappen: [getal('Hoeksnelheid ω', 2 * Math.PI * n1 / 60, {eenheid: 'rad/s', tussen: true, tol: 0.01, hint: 'ω = 2π · n : 60'}),
      getal('Vermogen', P, {eenheid: 'W', tol: 0.01, hint: 'P = M · ω'})],
    uitleg: `ω = 2π × ${n1} : 60 = ${komma(2 * Math.PI * n1 / 60)} rad/s. P = ${M1} × ${komma(2 * Math.PI * n1 / 60)} = ${komma(P, 0)} W. Na een tandwielpaar is het vermogen (zonder verlies) hetzelfde.`, kort: `P = ${komma(P, 0)} W`};
}
function vraagBak(rnd) {
  const soort = kies(rnd, ['v', 'v', 'F', 'kies']), g = kies(rnd, [1, 2, 3, 4, 5]), n = kies(rnd, [2000, 2500, 3000, 4000]), b = bak(n, g);
  const gegevens = `Versnelling ${g} heeft i = ${komma(b.iv, 1)}, de eindoverbrenging i = ${komma(BAK.eind, 1)}. De wielstraal is ${komma(BAK.r, 2)} m.`;
  if (soort === 'v') return {niveau: 6, tag: `${g}e versnelling`, vraag: `De motor draait ${n} omw/min. ${gegevens}`, groot: 'Hoe hard rijdt de auto (in km/h)?',
    beeld: {inst: 'bak', g, n},
    stappen: [getal('Totale overbrengingsverhouding', b.iTot, {tussen: true, hint: 'i_tot = i_versnelling × i_eind'}),
      getal('Toerental van het wiel', b.nWiel, {eenheid: 'omw/min', tussen: true, hint: 'n_wiel = n_motor : i_tot'}),
      getal('Snelheid', b.v, {eenheid: 'km/h', tol: 0.02, hint: 'v = n_wiel : 60 × 2π · r geeft m/s. Keer 3,6 geeft km/h.'})],
    uitleg: `i_tot = ${komma(b.iTot, 2)}. n_wiel = ${komma(b.nWiel, 0)} omw/min. v = ${komma(b.nWiel / 60, 2)} × 2π × ${komma(BAK.r, 2)} = ${komma(b.v / 3.6, 1)} m/s = ${komma(b.v, 0)} km/h.`, kort: `v = ${komma(b.v, 0)} km/h`};
  if (soort === 'F') return {niveau: 6, tag: 'trekkracht', vraag: `De motor levert ${BAK.Mmotor} Nm. ${gegevens}`, groot: 'Hoe groot is de trekkracht aan de wielen?',
    beeld: {inst: 'bak', g, n},
    stappen: [getal('Koppel op de wielen', b.Mwiel, {eenheid: 'Nm', tussen: true, hint: 'M_wiel = M_motor × i_tot'}), getal('Trekkracht', b.F, {eenheid: 'N', tol: 0.01, hint: 'F = M_wiel : r'})],
    uitleg: `M_wiel = ${BAK.Mmotor} × ${komma(b.iTot, 2)} = ${komma(b.Mwiel, 0)} Nm. F = ${komma(b.Mwiel, 0)} : ${komma(BAK.r, 2)} = ${komma(b.F, 0)} N.`, kort: `F = ${komma(b.F, 0)} N`};
  const vraag = kies(rnd, [{t: 'Je trekt op met een zware aanhanger, heuvel op.', g: '1e versnelling', w: 'De grootste overbrengingsverhouding geeft het meeste koppel op de wielen.'},
    {t: 'Je rijdt rustig op de snelweg en wilt een laag toerental.', g: '5e versnelling', w: 'De kleinste overbrengingsverhouding: hoge snelheid bij een laag motortoerental.'}]);
  return {niveau: 6, tag: 'welke versnelling?', vraag: vraag.t, groot: 'Welke versnelling past het best?', beeld: {inst: 'bak', g: 3, n: 2500},
    stappen: [keuze(rnd, 'Kies', vraag.g, ['3e versnelling', vraag.g === '1e versnelling' ? '5e versnelling' : '1e versnelling'], {hint: 'Grote i: veel kracht, lage snelheid. Kleine i: weinig kracht, hoge snelheid.'})],
    uitleg: vraag.w, kort: vraag.g};
}
export const BEGRIP = [
  {v: 'Waarom heeft een auto een differentieel?', goed: 'in een bocht legt het buitenwiel een langere weg af en moet het sneller draaien', fout: ['om de auto sneller te laten rijden', 'om te kunnen achteruitrijden'], w: 'Zonder differentieel zouden de banden in elke bocht slippen.'},
  {v: 'Wat doet de koppeling?', goed: 'ze maakt de motor even los van de versnellingsbak, zodat je kunt schakelen en wegrijden', fout: ['ze verandert de overbrengingsverhouding', 'ze remt de auto af'], w: 'Bij het schakelen draait de ingaande as even vrij. Dan kan de schakelmof een ander tandwiel vastzetten.'},
  {v: 'Hoe kun je met tandwielen achteruitrijden?', goed: 'met een extra tussenwiel draait de uitgaande as de andere kant op', fout: ['door de motor andersom te laten draaien', 'door de koppeling in te trappen'], w: 'Een tussenwiel keert de draairichting om. Daarom heeft de achteruitversnelling een extra tandwiel.'},
  {v: 'Een fiets heeft voor 44 tanden en achter 11. Wat klopt?', goed: 'het achterwiel draait 4 keer zo snel als de trappers, maar trappen kost meer kracht', fout: ['het achterwiel draait 4 keer zo langzaam', 'de kracht op het achterwiel wordt 4 keer zo groot'], w: 'i = 11 : 44 = 0,25: een versnelling. Sneller draaien, minder koppel.'},
  {v: 'De auto staat met één wiel op ijs. Het wiel op het ijs slipt, het andere staat stil. Hoe komt dat?', goed: 'het differentieel verdeelt het koppel gelijk; het wiel op ijs kan bijna geen koppel hebben, dus het andere ook niet', fout: ['de motor is te zwak', 'het differentieel zit vast'], w: 'Daarom hebben terreinwagens een differentieelslot of een sperdifferentieel.'},
];
function vraagDiff(rnd) {
  if (rnd() < 0.5) {
    const R = kies(rnd, [5, 8, 10, 15, 20]), nk = kies(rnd, [200, 300, 400]), nb = nk * (R - 0.75) / R, nu = 2 * nk - nb;
    return {niveau: 7, tag: 'bocht', vraag: `Een auto rijdt door een bocht. Het kroonwiel draait ${nk} omw/min. Het binnenwiel draait ${komma(nb, 0)} omw/min.`, groot: 'Hoe snel draait het buitenwiel?',
      beeld: {inst: 'diff', R},
      stappen: [keuze(rnd, 'Welke regel geldt voor een open differentieel?', 'n_binnen + n_buiten = 2 · n_kroonwiel', ['n_binnen = n_buiten', 'n_buiten = n_kroonwiel'], {tussen: true, hint: 'Het kroonwiel draait precies het gemiddelde van de twee wielen.'}),
        getal('Toerental buitenwiel', 2 * nk - Math.round(nb), {eenheid: 'omw/min', hint: `n_buiten = 2 × ${nk} − ${komma(nb, 0)}`})],
      uitleg: `n_buiten = 2 × ${nk} − ${komma(nb, 0)} = ${komma(2 * nk - Math.round(nb), 0)} omw/min. Het buitenwiel draait sneller, het binnenwiel langzamer.`, kort: `${komma(2 * nk - Math.round(nb), 0)} omw/min`};
  }
  const b = kies(rnd, BEGRIP);
  return {niveau: 7, tag: 'begrip', vraag: b.v, groot: 'Kies het goede antwoord.', beeld: {inst: b.v.includes('differentieel') || b.v.includes('ijs') ? 'diff' : b.v.includes('koppeling') ? 'bak' : 'paar', wachten: true},
    stappen: [keuze(rnd, 'Kies', b.goed, b.fout, {hint: 'Denk aan toerental, koppel en draairichting.'})], uitleg: b.w, kort: b.goed};
}
const MAKERS = {1: vraagOnderdeel, 2: vraagRichting, 3: vraagVerhouding, 4: vraagToerental, 5: vraagKoppel, 6: vraagBak, 7: vraagDiff};
export function maakVraag(niveau, rnd = Math.random) { const n = niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau; return MAKERS[n](rnd); }
export function getalGoed(stap, waarde) {
  if (!Number.isFinite(waarde)) return false;
  const a = Math.abs(stap.antwoord), tol = stap.tol ?? 0.01;
  const marge = tol === 0 ? 0.001 : a < 1 ? a * Math.max(tol, 0.01) : Math.max(a * tol, 0.05);
  return Math.abs(waarde - stap.antwoord) <= marge;
}
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/^≈/, '');
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d*(\.\d+)?$/.test(s) && /\d/.test(s) ? Number(s) : NaN;
}
