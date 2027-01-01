/* Maxwell en elektromagnetische golven – rekenmodel en opgaven (hbo/wo). Geen DOM; getest in bronnen/tests/elektromagnetisme.test.mjs. */
import {EPS0, MU0, C0, vanaf, leerpad, komma, min, mac, kies, keuze, getal} from '../elektromagnetisme.js';
export {vanaf, komma};
export const NIVEAUS = [{id: 'ho', naam: 'hbo/wo'}];
export {leesGetal, puntAanwijzing, kloptStap} from '../elektromagnetisme.js';
const k = min, {PI, sqrt, cos, abs} = Math;

/* ---------- natuurkunde (SI) ---------- */
/** Ronde condensator met straal R die laadt met stroom I: magnetisch veld op afstand r van de as. */
export const laadB = (I, R, r) => r <= R ? MU0 * I * r / (2 * PI * R * R) : MU0 * I / (2 * PI * r);
/** Hoe snel het elektrische veld tussen de platen groeit, in V/(m·s). */
export const dEdt = (I, R) => I / (EPS0 * PI * R * R);
export const bolI = (P, r) => P / (4 * PI * r * r), topE = I => sqrt(2 * I / (EPS0 * C0)), topB = E => E / C0, intens = E => EPS0 * C0 * E * E / 2;
/** Stralingsdruk; w = 0 is alles opnemen, w = 1 is alles terugkaatsen. */
export const druk = (I, w) => (1 + w) * I / C0;
export const index = er => sqrt(er), malus = g => cos(g * PI / 180) ** 2;
export const ZON = 1361;
/** De vier wetten. */
export const WET = {
  ge: {naam: 'Gauss voor E', f: '∮ E · dA = Q/ε₀', zin: 'Lading is de bron van elektrische veldlijnen.'},
  gb: {naam: 'Gauss voor B', f: '∮ B · dA = 0', zin: 'Magnetische veldlijnen zijn altijd gesloten.'},
  fa: {naam: 'Faraday', f: '∮ E · dℓ = −dΦ/dt', zin: 'Een veranderend magnetisch veld maakt een elektrisch wervelveld.'},
  am: {naam: 'Ampère-Maxwell', f: '∮ B · dℓ = μ₀·(I + ε₀·dΦ(E)/dt)', zin: 'Een stroom of een veranderend elektrisch veld maakt een magnetisch wervelveld.'}
};

/* ---------- leerpad ---------- */
const LEVELS = [
  {id: 'verplaatsing', titel: 'De verplaatsingsstroom', ex: 'ε₀·dΦ/dt', desc: 'Bereken het magnetische veld tussen de platen van een condensator.'},
  {id: 'wetten', titel: 'De vier wetten', ex: 'welke wet hoort erbij?', desc: 'Koppel een situatie aan de juiste wet van Maxwell.'},
  {id: 'golf', titel: 'De golf', ex: 'E = c·B', desc: 'Reken aan golflengte, velden en richting.'},
  {id: 'energie', titel: 'Intensiteit', ex: 'I = ½·ε₀·c·E²', desc: 'Van het vermogen van een bron naar de sterkte van het veld.'},
  {id: 'druk', titel: 'Stralingsdruk', ex: 'p = 2·I/c', desc: 'Hoe hard duwt licht tegen een zonnezeil?'},
  {id: 'medium', titel: 'Door een stof', ex: 'n = √εᵣ', desc: 'Wat verandert er als de golf een stof in gaat?'}
];
const SIT = [
  ['ge', 'Een geladen ballon trekt papiersnippers aan, ook als niets beweegt.', 'de flux door een vlak om de ballon hangt af van zijn lading', ['de flux door een vlak om de ballon is altijd nul', 'er moet een stroom lopen']],
  ['ge', 'Vlak buiten een geladen metalen plaat staat het veld loodrecht op de plaat. De sterkte is σ/ε₀.', 'de veldlijnen beginnen op de lading', ['de veldlijnen zijn gesloten kringen', 'het veld ontstaat door een verandering']],
  ['gb', 'Je breekt een staafmagneet doormidden. Je krijgt geen losse noordpool, maar twee kleinere magneten.', 'door elk gesloten vlak gaan evenveel veldlijnen in als uit', ['de halve magneet heeft een magnetische lading', 'het veld verdwijnt na het breken']],
  ['gb', 'De veldlijnen van een spoel lopen buitenom terug naar de andere kant.', 'er is nergens een begin of einde van een veldlijn', ['ze eindigen in de verte', 'ze beginnen bij de elektronen in de draad']],
  ['fa', 'Je beweegt een magneet naar een ring van koper. In de ring gaat een stroom lopen.', 'de magnetische flux door de ring verandert', ['de ring krijgt een netto lading', 'de magnetische flux door de ring is groot']],
  ['fa', 'Een inductiekookplaat maakt de bodem van een pan warm.', 'een snel wisselend magnetisch veld wekt een elektrisch wervelveld op', ['de plaat geeft lading af aan de pan', 'een constant magnetisch veld verwarmt de pan']],
  ['am', 'Rond een lange stroomdraad draait een kompasnaald tot hij langs een cirkel wijst.', 'de kring om de draad omsluit een stroom', ['de draad heeft een netto lading', 'het elektrische veld van de draad draait de naald']],
  ['am', 'Een condensator wordt opgeladen. Tussen de platen loopt geen stroom, maar er is wel een magnetisch veld.', 'het elektrische veld tussen de platen verandert', ['er springen elektronen over', 'het elektrische veld tussen de platen is constant']],
  ['am', 'In de lege ruimte maakt het wisselende elektrische veld van een lichtgolf steeds opnieuw een magnetisch veld.', 'ook zonder stroom kan B ontstaan', ['daarvoor is altijd een stroom nodig', 'daarvoor is altijd lucht nodig']]
];
const MAKERS = {
  verplaatsing(r) {
    const I = kies([.5, 1, 2, 3, 5, 10], r), R = kies([2, 4, 5, 8, 10], r), q = kies([.25, .5, .75, 2], r), rr = R * q, in_ = q < 1, dE = dEdt(I, R / 100), Is = in_ ? I * q * q : I, B = laadB(I, R / 100, rr / 100) * 1e6;
    return {tag: 'laden', prompt: `Een condensator met ronde platen (straal ${R} cm) wordt geladen met een stroom van ${k(I)} A. Hoe sterk is het magnetische veld tussen de platen, op ${k(rr)} cm van de as?`, beeld: {scene: 'cond', R, r: rr, dicht: true}, samen: `Door de kring gaat ${k(Is)} A verplaatsingsstroom. B = ${k(B)} µT.`, stappen: [
      getal('Hoe groot is de totale verplaatsingsstroom tussen de platen, in A?', I, 'A', 'ε₀·dΦ/dt is precies gelijk aan de stroom in de draad. De stroom gaat als het ware door.', {}),
      getal('Hoe snel groeit het elektrische veld? Geef dE/dt in 10¹² V/(m·s).', dE / 1e12, '·10¹²', 'I = ε₀·A·dE/dt, met A = π·R² in m².', {}, [[dE / 1e12 * PI, 'Vergeet π niet in de oppervlakte.'], [dE / 1e16, 'Reken cm² om naar m².']]),
      getal(`Hoeveel verplaatsingsstroom gaat er door een kring met straal ${k(rr)} cm, in A?`, Is, 'A', in_ ? 'Het veld is gelijk verdeeld. Neem het deel van het oppervlak: r²/R².' : 'De kring is groter dan de platen. Alles gaat erdoor.', {}, in_ ? [[I * q, 'Het oppervlak gaat met het kwadraat van de straal.'], [I, 'Een deel gaat buiten de kring om.']] : [[I * q * q, 'Buiten de platen is er geen extra veld.']]),
      getal('Bereken het magnetische veld op die plek in µT.', B, 'µT', 'B·2π·r = μ₀·I(door de kring)', {dicht: false}, [[B / 100, 'Reken cm om naar m.'], ...(in_ ? [[MU0 * I / (2 * PI * rr / 100) * 1e6, 'Gebruik alleen de stroom door de kring.']] : [])])]};
  },
  wetten(r) {
    const [id, zin, goed, fout] = kies(SIT, r), W = Object.values(WET), g = WET[id];
    return {tag: 'welke wet?', prompt: zin, beeld: {scene: 'vier', dicht: true}, samen: `${g.naam}: ${g.f}. ${g.zin}`, stappen: [
      keuze('Welke wet verklaart dit het meest direct?', g.naam, W.map(w => w.naam), r, {hint: id === 'ge' ? 'Het gaat om lading als bron van het veld.' : id === 'gb' ? 'Het gaat om losse magnetische polen.' : id === 'fa' ? 'Het gaat om een magnetisch veld dat verandert.' : 'Het gaat om het ontstaan van een magnetisch veld.', toon: {dicht: false, kies: id}}),
      keuze('Welke formule hoort bij die wet?', g.f, W.map(w => w.f), r, {hint: g.zin}),
      keuze('Welke uitspraak past bij deze situatie?', goed, fout, r, {hint: g.zin})]};
  },
  golf(r) {
    const [nm, f, e, fac] = kies([['Een fm-zender', 100, 'MHz', 1e6], ['Een wifi-router', 2.4, 'GHz', 1e9], ['Een wifi-router', 5, 'GHz', 1e9], ['Een magnetron', 2.45, 'GHz', 1e9], ['Een gps-satelliet', 1.575, 'GHz', 1e9], ['Een digitale radiozender', 220, 'MHz', 1e6]], r), E = kies([.5, 2, 6, 15, 30, 60, 300], r), la = C0 / (f * fac), cm = la < 1, lw = cm ? la * 100 : la, u = cm ? 'cm' : 'm', B = topB(E) * 1e9;
    const R = kies([['omhoog', 'naar rechts', 'naar je toe'], ['omlaag', 'naar rechts', 'van je af'], ['omhoog', 'naar links', 'van je af'], ['omlaag', 'naar links', 'naar je toe']], r);
    return {tag: 'vlakke golf', prompt: `${nm} zendt uit op ${k(f)} ${e}. Ver weg is de top van het elektrische veld ${k(E)} V/m. Op een bepaald moment wijst E ${R[0]}. De golf gaat ${R[1]}.`, beeld: {scene: 'golf', dicht: true}, samen: `λ = ${k(lw)} ${u}, B = ${k(B)} nT en B wijst ${R[2]}.`, stappen: [
      getal(`Bereken de golflengte in ${u}.`, lw, u, 'λ = c/f, met c = 2,998·10⁸ m/s.', {}, [[cm ? la : la * 100, cm ? 'Dat is in m.' : 'Dat is in cm.'], [1 / lw, 'Deel c door f.']]),
      getal('Bereken de top van het magnetische veld in nT.', B, 'nT', 'B = E/c', {}, [[B / 1e3, 'Dat is in µT.'], [E * C0, 'Deel E door c.']]),
      keuze('Welke kant wijst B op dat moment op?', R[2], ['naar je toe', 'van je af', R[0]], r, {hint: 'E × B wijst in de richting waarin de golf gaat. Rechterhand: vingers langs E, buig ze naar B, duim langs de golf.', toon: {dicht: false}})]};
  },
  energie(r) {
    const [nm, P, e, fac] = kies([['Een lamp', 5, 'W', 1], ['Een zendmast', 20, 'kW', 1e3], ['Een zendmast', 50, 'kW', 1e3], ['Een telefoon', .5, 'W', 1], ['Een bouwlamp', 100, 'W', 1]], r), d = fac > 1 ? kies([100, 500, 1000, 2000], r) : kies([.5, 1, 2, 3], r), I = bolI(P * fac, d), mi = I < .5, Iw = mi ? I * 1e3 : I, u = mi ? 'mW/m²' : 'W/m²', E = topE(I);
    return {tag: 'bron naar alle kanten', prompt: `${nm} zendt ${k(P)} ${e} aan straling uit, gelijk verdeeld over alle richtingen. Bereken de top van het elektrische veld op ${k(d)} m.`, beeld: {scene: 'bol', dicht: true}, samen: `I = ${k(Iw)} ${u} en E = ${k(E)} V/m.`, stappen: [
      getal(`Bereken de intensiteit in ${u}.`, Iw, u, 'I = P/(4π·r²)', {}, [[Iw * 4, 'Het oppervlak van een bol is 4π·r².'], [Iw * d, 'De afstand staat in het kwadraat.']]),
      getal('Bereken de top van het elektrische veld in V/m.', E, 'V/m', 'I = ½·ε₀·c·E², dus E = √(2·I/(ε₀·c)). Vul I in W/m² in.', {dicht: false}, [[E / sqrt(2), 'Dat is de effectieve waarde. Je zoekt de top.'], [E * E, 'Neem nog de wortel.'], [E * sqrt(1000), 'Vul I in W/m² in, niet in mW/m².']]),
      keuze('Je gaat twee keer zo ver weg staan. Wat gebeurt er met E?', 'die halveert', ['die wordt vier keer zo klein', 'die blijft gelijk'], r, {hint: 'De intensiteit wordt vier keer zo klein. E gaat met de wortel daarvan.'})]};
  },
  druk(r) {
    const A = kies([32, 86, 200, 800, 1600], r), w = r() < .6 ? 1 : 0, af = kies([1, 1, .5, 2], r), I = ZON / (af * af), m = kies([5, 10, 15, 50], r), p = druk(I, w) * 1e6, F = p * A / 1e3, a = F / m;
    return {tag: w ? 'spiegelend zeil' : 'zwart zeil', prompt: `Een zonnezeil van ${A} m² ${w ? 'kaatst al het licht terug' : 'neemt al het licht op'}. De afstand tot de zon is ${af === 1 ? 'gelijk aan die van de aarde' : `${k(af)} keer die van de aarde`}. De intensiteit bij de aarde is 1361 W/m². Het ruimteschip heeft een massa van ${m} kg.`, beeld: {scene: 'zeil', w, dicht: true}, samen: `p = ${k(p)} µPa, F = ${k(F)} mN en a = ${k(a)} mm/s².`, stappen: [
      ...(af === 1 ? [] : [getal('Bereken de intensiteit op die afstand in W/m².', I, 'W/m²', 'De intensiteit gaat met 1/r².', {}, [[ZON / af, 'De afstand staat in het kwadraat.'], [ZON * af * af, 'Dichter bij de zon is de intensiteit groter.']])]),
      getal('Bereken de stralingsdruk in µPa.', p, 'µPa', w ? 'Bij terugkaatsen is p = 2·I/c.' : 'Bij opnemen is p = I/c.', {}, [[w ? p / 2 : p * 2, w ? 'Bij terugkaatsen verandert de impuls twee keer zoveel.' : 'De factor 2 hoort bij terugkaatsen.'], [p / 1e6, 'Dat is in Pa.']]),
      getal('Bereken de kracht op het zeil in mN.', F, 'mN', 'F = p·A', {dicht: false}, [[F * 1e3, 'Dat is in µN.'], [F / 1e3, 'Dat is in N.']]),
      getal('Bereken de versnelling in mm/s².', a, 'mm/s²', 'a = F/m. mN gedeeld door kg is mm/s².', {})]};
  },
  medium(r) {
    const er = kies([1.77, 2.1, 2.25, 2.56, 4, 5.8], r), f0 = kies([450, 532, 589, 633, 700], r), n = index(er), v = C0 / n / 1e8, la = f0 / n;
    return {tag: 'licht in een stof', prompt: `Licht met een golflengte van ${f0} nm in vacuüm gaat een doorzichtige stof in. Bij deze frequentie is εᵣ = ${k(er)}. De stof is niet magnetisch.`, beeld: {scene: 'medium', n, dicht: true}, samen: `n = ${k(n)}, v = ${k(v)}·10⁸ m/s en λ = ${k(la)} nm.`, stappen: [
      getal('Bereken de brekingsindex n.', n, '', 'n = √εᵣ', {}, [[er, 'Neem nog de wortel.'], [er / 2, 'Neem de wortel, niet de helft.']]),
      getal('Bereken de snelheid in de stof, in 10⁸ m/s.', v, '·10⁸ m/s', 'v = c/n', {}, [[n * 2.998, 'In een stof gaat licht langzamer. Deel door n.']]),
      getal('Bereken de golflengte in de stof, in nm.', la, 'nm', 'De frequentie blijft gelijk. Dus λ gaat even hard omlaag als v.', {dicht: false}, [[f0 * n, 'De golflengte wordt korter, niet langer.'], [f0, 'De frequentie blijft gelijk, de golflengte niet.']]),
      keuze('Welke grootheid verandert niet als de golf de stof in gaat?', 'de frequentie', ['de golflengte', 'de snelheid'], r, {hint: 'Aan de grens moeten de velden aan beide kanten even snel trillen.'})]};
  }
};
export const {levelsVoor, maakVraag} = leerpad(LEVELS, MAKERS);
