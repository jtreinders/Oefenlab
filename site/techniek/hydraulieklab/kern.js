/* Hydrauliek – rekenkern (geen DOM). Getest in bronnen/tests/hydraulieklab.test.mjs.
 *
 * Twee installaties:
 *  - Hydraulische krik: wet van Pascal, kleine en grote zuiger met terugslagkleppen.
 *  - Hefplatform: pomp, overdrukventiel, 4/3-ventiel (tandem-middenstand) en een dubbelwerkende cilinder.
 * Eenheden: druk in bar, kracht in N of kN, oppervlakte in cm², debiet in L/min.
 * 1 bar = 10 N/cm². Olie is onsamendrukbaar (model). Geen leidingverliezen, geen wrijving behalve
 * een kleine vaste tegendruk bij het zakken (zie ZAK_BAR).
 */

export const G = 9.81;
/** Oppervlakte (cm²) van een zuiger met diameter d in mm. */
export const opp = dmm => Math.PI / 4 * (dmm / 10) ** 2;
/** Kracht (N) bij druk p (bar) op oppervlakte A (cm²). */
export const kracht = (pbar, Acm2) => pbar * 10 * Acm2;
/** Druk (bar) die nodig is om kracht F (N) te leveren met oppervlakte A (cm²). */
export const druk = (FN, Acm2) => FN / (10 * Acm2);
/** Snelheid (m/s) van een cilinder bij debiet Q (L/min) en oppervlakte A (cm²). */
export const snelheid = (Qlmin, Acm2) => Qlmin * 1000 / 60 / Acm2 / 100;
/** Hydraulisch vermogen (W) bij p (bar) en Q (L/min): P = p · Q. */
export const vermogen = (pbar, Qlmin) => pbar * 1e5 * Qlmin / 1000 / 60;

/* =====================================================================
 * KRIK (Pascal)
 * ===================================================================== */
export const KRIK = {slag1: 50, d1Min: 10, d1Max: 30, d2Min: 40, d2Max: 120, F1Min: 50, F1Max: 600, mMin: 200, mMax: 3000};
/** Een pompslag: druk, kracht op de grote zuiger, hoogte per slag, of de last omhoog gaat. */
export function krik(d1, d2, F1, mkg) {
  const A1 = opp(d1), A2 = opp(d2), p = druk(F1, A1), F2 = kracht(p, A2), Flast = mkg * G;
  return {A1, A2, p, F2, Flast, tillen: F2 >= Flast, s2: KRIK.slag1 * A1 / A2, factor: A2 / A1,
    nodigF1: Flast * A1 / A2};
}

/* =====================================================================
 * HEFPLATFORM
 * ===================================================================== */
export const HEF = {slag: 500, Dmin: 40, Dmax: 100, Qmin: 5, Qmax: 40, pmaxMin: 40, pmaxMax: 200, Fmin: 0, Fmax: 120};  // mm, L/min, bar, kN
export const STANG = 0.5;                // stangdiameter = helft van de zuigerdiameter (model)
export const ZAK_BAR = 5;                // tegendruk bij het zakken (bar)
export const STANDEN = {
  uit: {id: 'uit', naam: 'heffen', wat: 'P naar A, B naar T: de cilinder gaat uit'},
  midden: {id: 'midden', naam: 'middenstand', wat: 'P naar T, A en B dicht: de cilinder staat stil, de pomp draait drukloos rond'},
  in: {id: 'in', naam: 'zakken', wat: 'P naar B, A naar T: de cilinder gaat in'},
};
/** De toestand van het systeem bij een ventielstand en de stand x (0 = in, 1 = helemaal uit). */
export function hef(o, stand, x = 0.5) {
  const Az = opp(o.D), As = opp(o.D * STANG), Ar = Az - As, F = o.F * 1000;
  const r = {Az, As, Ar, pNodig: 0, p: 0, v: 0, beweegt: false, overdruk: false, Qover: 0, PW: 0, stand};
  if (stand === 'midden') return r;                      // pomp drukloos naar de tank
  if (stand === 'uit') {
    r.pNodig = druk(F, Az);
    const eind = x >= 1 - 1e-9;
    if (r.pNodig > o.pmax || eind) { r.p = o.pmax; r.overdruk = true; r.Qover = o.Q; }
    else { r.p = r.pNodig; r.v = snelheid(o.Q, Az); r.beweegt = true; }
  } else {
    r.pNodig = ZAK_BAR;
    const eind = x <= 1e-9;
    if (eind) { r.p = o.pmax; r.overdruk = true; r.Qover = o.Q; }
    else { r.p = ZAK_BAR; r.v = -snelheid(o.Q, Ar); r.beweegt = true; }
  }
  r.PW = vermogen(r.p, o.Q);
  return r;
}
/** Maximale last (kN) die het platform kan heffen. */
export const maxLast = o => kracht(o.pmax, opp(o.D)) / 1000;
/** Tijd (s) voor een hele slag uit of in. */
export const slagTijd = (o, stand) => HEF.slag / 1000 / Math.abs(snelheid(o.Q, stand === 'in' ? opp(o.D) - opp(o.D * STANG) : opp(o.D)));

/* ---------- onderdelen ---------- */
export const ONDERDELEN = {
  krik: {
    hendel: {naam: 'pomphendel', wat: 'Hiermee duw je de kleine zuiger omlaag.'},
    klein: {naam: 'kleine zuiger', wat: 'Kleine oppervlakte: een kleine kracht geeft al een hoge druk.'},
    groot: {naam: 'grote zuiger', wat: 'Grote oppervlakte: dezelfde druk geeft een grote kracht.'},
    zuigklep: {naam: 'zuigklep', wat: 'Een terugslagklep. Laat olie van het reservoir naar de kleine cilinder, maar niet terug.'},
    persklep: {naam: 'persklep', wat: 'Een terugslagklep. Laat olie naar de grote cilinder, maar niet terug. Zo zakt de last niet.'},
    reservoir: {naam: 'oliereservoir', wat: 'Voorraad olie voor de pomp.'},
    aftap: {naam: 'aftapkraan', wat: 'Laat de olie terug naar het reservoir. Dan zakt de last.'},
  },
  hef: {
    tank: {naam: 'tank', wat: 'Voorraad olie. Alle olie komt hier weer terug.'},
    motor: {naam: 'elektromotor', wat: 'Drijft de pomp aan.'},
    filter: {naam: 'retourfilter', wat: 'Vangt vuil uit de olie op voordat die terug in de tank komt.'},
    pomp: {naam: 'pomp', wat: 'Pompt olie: maakt een debiet. De druk ontstaat pas door de last.'},
    overdruk: {naam: 'overdrukventiel', wat: 'Gaat open als de druk te hoog wordt. Beveiligt pomp en leidingen.'},
    ventiel: {naam: 'stuurventiel (4/3)', wat: 'Stuurt de olie naar de ene of de andere kant van de cilinder. Veren zetten het terug in de middenstand.'},
    cilinder: {naam: 'dubbelwerkende cilinder', wat: 'Olie duwt de zuiger uit of in. Zet druk om in kracht.'},
    manometer: {naam: 'manometer', wat: 'Meet de druk in de persleiding.'},
  },
};
export const INSTALLATIES = [
  {id: 'krik', naam: 'Hydraulische krik', kort: 'krik'},
  {id: 'hef', naam: 'Hefplatform met cilinder', kort: 'hefplatform'},
];

/* =====================================================================
 * OEFENEN
 * ===================================================================== */
export const NIVEAUS = [
  {id: 1, titel: 'Onderdelen', zin: 'Welk onderdeel is gemarkeerd?', ex: 'overdrukventiel · terugslagklep'},
  {id: 2, titel: 'Wat gebeurt er?', zin: 'Ventielstand, leidingen en beweging.', ex: 'P naar A: heffen'},
  {id: 3, titel: 'Druk en kracht', zin: 'F = p · A, met 1 bar = 10 N/cm².', ex: 'F = 50 kN'},
  {id: 4, titel: 'Pascal en de krik', zin: 'Kleine kracht, grote kracht, korte weg.', ex: 'F₂ = F₁ · A₂ : A₁'},
  {id: 5, titel: 'Debiet en snelheid', zin: 'v = Q : A', ex: 'v = 0,1 m/s'},
  {id: 6, titel: 'Vermogen en de stangzijde', zin: 'P = p · Q, en waarom zakken sneller gaat.', ex: 'P = 2 kW'},
  {id: 7, titel: 'Begrijpen en storingen', zin: 'Waarom werkt het zo, en wat is er mis?', ex: 'overdrukventiel te laag'},
  {id: 8, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];
const kies = (rnd, l) => l[Math.floor(rnd() * l.length)];
function schud(rnd, l) { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function keuze(rnd, titel, goed, fout, extra = {}) { const opties = schud(rnd, [goed, ...fout]); return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra}; }
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});

function vraagOnderdeel(rnd) {
  const i = kies(rnd, INSTALLATIES), O = ONDERDELEN[i.id], d = kies(rnd, Object.keys(O));
  const fout = schud(rnd, Object.keys(O).filter(k => k !== d)).slice(0, 3).map(k => O[k].naam);
  return {niveau: 1, tag: i.kort, vraag: `Dit is een ${i.naam.toLowerCase()}.`, groot: 'Welk onderdeel is gemarkeerd?',
    beeld: {inst: i.id, markeer: d, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies de naam', O[d].naam, fout, {hint: 'Volg de olie: van de tank of het reservoir, via de pomp, naar de cilinder.'})],
    uitleg: `De ${O[d].naam}: ${O[d].wat}`, kort: O[d].naam};
}
function vraagGebeurt(rnd) {
  const st = kies(rnd, ['uit', 'midden', 'in']), S = STANDEN[st];
  const wat = {uit: 'de cilinder gaat uit: het platform gaat omhoog', midden: 'de cilinder staat stil: het platform blijft staan', in: 'de cilinder gaat in: het platform zakt'};
  const druk = {uit: 'A (onder de zuiger)', midden: 'geen van beide: A en B zijn dicht', in: 'B (aan de stangzijde)'};
  return {niveau: 2, tag: S.naam, vraag: `Het stuurventiel staat in de stand ${S.naam}: ${S.wat.split(':')[0]}.`, groot: 'Wat doet de cilinder?',
    beeld: {inst: 'hef', stand: st, voorAntwoord: true},
    stappen: [keuze(rnd, 'Naar welke kant van de zuiger gaat de olie van de pomp?', druk[st], Object.values(druk).filter(x => x !== druk[st]), {tussen: true, hint: 'P is de pomp, T de tank. A zit onder de zuiger, B aan de stangkant.'}),
      keuze(rnd, 'Wat doet de cilinder?', wat[st], Object.values(wat).filter(x => x !== wat[st]), {hint: 'Olie onder de zuiger duwt hem omhoog. Olie aan de stangkant duwt hem omlaag.'})],
    uitleg: `In de stand ${S.naam}: ${S.wat}.`, kort: `${S.naam}: ${wat[st].split(':')[0]}`};
}
function vraagKracht(rnd) {
  const soort = kies(rnd, ['F', 'F', 'p', 'd']);
  const D = kies(rnd, [40, 50, 63, 80, 100]), A = opp(D);
  if (soort === 'F') {
    const p = kies(rnd, [50, 80, 100, 120, 160, 200]);
    return {niveau: 3, tag: 'F = p · A', vraag: `Een cilinder heeft een zuigerdiameter van ${D} mm. De druk is ${p} bar.`, groot: 'Hoe groot is de kracht van de cilinder?',
      beeld: {inst: 'hef', wachten: true},
      stappen: [getal('Oppervlakte van de zuiger', A, {eenheid: 'cm²', tussen: true, tol: 0.02, hint: `A = ¼ · π · d². Reken d eerst om: ${D} mm = ${komma(D / 10)} cm.`}),
        getal('Kracht', kracht(p, A) / 1000, {eenheid: 'kN', tol: 0.02, denkfouten: [[p, 'Dit getal geeft de druk. Gebruik ook het zuigeroppervlak om de kracht te vinden.']], hint: `1 bar = 10 N/cm². F = ${p} × 10 × ${komma(A, 1)} N.`})],
      uitleg: `A = ¼ · π · ${komma(D / 10)}² = ${komma(A, 1)} cm². F = ${p} × 10 × ${komma(A, 1)} = ${komma(kracht(p, A), 0)} N = ${komma(kracht(p, A) / 1000)} kN.`, kort: `F = ${komma(kracht(p, A) / 1000)} kN`};
  }
  if (soort === 'p') {
    const F = kies(rnd, [10, 20, 30, 40, 50]);
    return {niveau: 3, tag: 'p = F : A', vraag: `Een cilinder met een zuigerdiameter van ${D} mm moet een last van ${F} kN optillen.`, groot: 'Hoeveel druk is daarvoor nodig?',
      beeld: {inst: 'hef', wachten: true},
      stappen: [getal('Oppervlakte van de zuiger', A, {eenheid: 'cm²', tussen: true, tol: 0.02, hint: 'A = ¼ · π · d², met d in cm.'}),
        getal('Druk', druk(F * 1000, A), {eenheid: 'bar', tol: 0.02, hint: `p = F : (10 × A) = ${F * 1000} : (10 × ${komma(A, 1)})`})],
      uitleg: `p = ${F * 1000} N : (10 × ${komma(A, 1)} cm²) = ${komma(druk(F * 1000, A))} bar.`, kort: `p = ${komma(druk(F * 1000, A))} bar`};
  }
  const p = kies(rnd, [100, 160, 200]), F = kies(rnd, [20, 40, 60, 80]), Anodig = F * 1000 / (10 * p);
  const opties = [40, 50, 63, 80, 100, 125], goed = opties.find(d => opp(d) >= Anodig);
  return {niveau: 3, tag: 'cilinder kiezen', vraag: `Je hebt ${F} kN kracht nodig. De pomp kan ${p} bar leveren. Cilinders zijn er met een diameter van 40, 50, 63, 80, 100 of 125 mm.`, groot: 'Welke cilinder is de kleinste die past?',
    beeld: {inst: 'hef', wachten: true},
    stappen: [getal('Nodige oppervlakte', Anodig, {eenheid: 'cm²', tussen: true, tol: 0.02, hint: `A = F : (10 × p) = ${F * 1000} : ${10 * p}`}),
      keuze(rnd, 'Kies de cilinder', `${goed} mm`, opties.filter(d => d !== goed).slice(0, 3).map(d => `${d} mm`), {hint: 'Reken van een paar diameters de oppervlakte uit: ¼ · π · d².'})],
    uitleg: `Nodig: ${komma(Anodig, 1)} cm². ${goed} mm geeft ${komma(opp(goed), 1)} cm². De diameter daaronder is te klein.`, kort: `${goed} mm`};
}
function vraagPascal(rnd) {
  const soort = kies(rnd, ['F2', 'F2', 'F1', 's2']);
  const d1 = kies(rnd, [10, 12, 15, 20]), d2 = kies(rnd, [50, 60, 80, 100]), k = krik(d1, d2, 0, 0), fac = k.factor;
  const beeld = {inst: 'krik', d1, d2, wachten: true};
  if (soort === 'F2') {
    const F1 = kies(rnd, [100, 150, 200, 250, 300]);
    return {niveau: 4, tag: 'Pascal', vraag: `Een krik heeft een kleine zuiger van ${d1} mm en een grote zuiger van ${d2} mm. Je duwt met ${F1} N op de kleine zuiger.`, groot: 'Hoe groot is de kracht op de grote zuiger?', beeld,
      stappen: [getal('Hoeveel keer groter is A₂ dan A₁?', fac, {tussen: true, tol: 0.02, hint: `Bij cirkels: (d₂ : d₁)² = (${d2} : ${d1})²`}),
        getal('Kracht op de grote zuiger', F1 * fac, {eenheid: 'N', tol: 0.02, denkfouten: [[F1 / fac, 'Controleer de volgorde van de oppervlakken. Welk oppervlak hoort bij de gevraagde kracht?']], hint: 'De druk is overal gelijk (Pascal). F₂ = F₁ × A₂ : A₁.'})],
      uitleg: `A₂ : A₁ = (${d2} : ${d1})² = ${komma(fac, 2)}. F₂ = ${F1} × ${komma(fac, 2)} = ${komma(F1 * fac, 0)} N.`, kort: `F₂ = ${komma(F1 * fac, 0)} N`};
  }
  if (soort === 'F1') {
    const m = kies(rnd, [500, 800, 1000, 1500, 2000]), Fl = m * G;
    return {niveau: 4, tag: 'kracht nodig', vraag: `Met een krik (kleine zuiger ${d1} mm, grote zuiger ${d2} mm) wil je ${m} kg optillen. Neem g = 9,81 N/kg.`, groot: 'Met hoeveel kracht moet je minstens op de kleine zuiger duwen?', beeld,
      stappen: [getal('Gewicht van de last', Fl, {eenheid: 'N', tussen: true, hint: 'F = m · g'}),
        getal('Kracht op de kleine zuiger', Fl / fac, {eenheid: 'N', tol: 0.02, hint: `F₁ = F₂ × A₁ : A₂ = F₂ : ${komma(fac, 2)}`})],
      uitleg: `F₂ = ${m} × 9,81 = ${komma(Fl, 0)} N. F₁ = ${komma(Fl, 0)} : ${komma(fac, 2)} = ${komma(Fl / fac, 0)} N.`, kort: `F₁ = ${komma(Fl / fac, 0)} N`};
  }
  const s1 = 50;
  return {niveau: 4, tag: 'weg per slag', vraag: `Een krik heeft een kleine zuiger van ${d1} mm en een grote zuiger van ${d2} mm. De kleine zuiger gaat per pompslag ${s1} mm omlaag.`, groot: 'Hoeveel mm gaat de grote zuiger per slag omhoog?', beeld,
    stappen: [keuze(rnd, 'Waarom gaat de grote zuiger minder ver?', 'hetzelfde volume olie verdeelt zich over een grotere oppervlakte', ['de olie wordt samengeperst', 'de terugslagklep remt de olie af'], {tussen: true, hint: 'Olie is (bijna) niet samendrukbaar.'}),
      getal('Weg van de grote zuiger', s1 / fac, {eenheid: 'mm', tol: 0.02, hint: `s₂ = s₁ × A₁ : A₂ = ${s1} : ${komma(fac, 2)}`})],
    uitleg: `Volume gelijk: s₂ = ${s1} : ${komma(fac, 2)} = ${komma(s1 / fac, 2)} mm. Kracht maal weg blijft gelijk: je krijgt geen arbeid cadeau.`, kort: `s₂ = ${komma(s1 / fac, 2)} mm`};
}
function vraagSnelheid(rnd) {
  const soort = kies(rnd, ['v', 'v', 't']);
  const D = kies(rnd, [40, 50, 63, 80]), Q = kies(rnd, [10, 12, 15, 20, 25, 30]), A = opp(D), v = snelheid(Q, A);
  if (soort === 'v') return {niveau: 5, tag: 'v = Q : A', vraag: `Een pomp levert ${Q} L/min. De cilinder heeft een zuigerdiameter van ${D} mm.`, groot: 'Hoe snel gaat de cilinder uit (in m/s)?',
    beeld: {inst: 'hef', stand: 'uit', D, Q},
    stappen: [getal('Debiet in cm³ per seconde', Q * 1000 / 60, {eenheid: 'cm³/s', tussen: true, tol: 0.02, hint: '1 L = 1000 cm³, 1 min = 60 s'}),
      getal('Oppervlakte van de zuiger', A, {eenheid: 'cm²', tussen: true, tol: 0.02, hint: '¼ · π · d², met d in cm'}),
      getal('Snelheid', v, {eenheid: 'm/s', tol: 0.02, hint: 'v = Q : A geeft cm/s. Deel door 100 voor m/s.'})],
    uitleg: `Q = ${komma(Q * 1000 / 60, 1)} cm³/s. v = ${komma(Q * 1000 / 60, 1)} : ${komma(A, 1)} = ${komma(v * 100, 2)} cm/s = ${komma(v, 3)} m/s.`, kort: `v = ${komma(v, 3)} m/s`};
  const slag = kies(rnd, [200, 300, 500]), t = slag / 1000 / v;
  return {niveau: 5, tag: 'tijd voor een slag', vraag: `Een cilinder (diameter ${D} mm, slag ${slag} mm) krijgt ${Q} L/min olie.`, groot: 'Hoeveel seconden duurt het uitgaan?',
    beeld: {inst: 'hef', stand: 'uit', D, Q},
    stappen: [getal('Volume van de slag', A * slag / 10, {eenheid: 'cm³', tussen: true, tol: 0.02, hint: `V = A × slag = ${komma(A, 1)} cm² × ${slag / 10} cm`}),
      getal('Tijd', t, {eenheid: 's', tol: 0.02, hint: `t = V : Q, met Q = ${komma(Q * 1000 / 60, 1)} cm³/s`})],
    uitleg: `V = ${komma(A * slag / 10, 0)} cm³. t = ${komma(A * slag / 10, 0)} : ${komma(Q * 1000 / 60, 1)} = ${komma(t, 1)} s.`, kort: `t = ${komma(t, 1)} s`};
}
function vraagVermogen(rnd) {
  const soort = kies(rnd, ['P', 'P', 'zakken']);
  if (soort === 'P') {
    const p = kies(rnd, [50, 80, 100, 150, 200]), Q = kies(rnd, [10, 12, 20, 30, 40]), P = vermogen(p, Q);
    return {niveau: 6, tag: 'P = p · Q', vraag: `Een pomp levert ${Q} L/min bij ${p} bar.`, groot: 'Hoeveel hydraulisch vermogen levert de pomp?',
      beeld: {inst: 'hef', stand: 'uit'},
      stappen: [getal('Druk in Pa', p * 1e5, {eenheid: 'Pa', tussen: true, tol: 0, hint: '1 bar = 100 000 Pa'}),
        getal('Debiet in m³/s', Q / 1000 / 60, {eenheid: 'm³/s', tussen: true, tol: 0.02, hint: '1 L = 0,001 m³, 1 min = 60 s'}),
        getal('Vermogen', P, {eenheid: 'W', tol: 0.02, hint: 'P = p · Q (Pa × m³/s = W)'})],
      uitleg: `P = ${p * 1e5} × ${komma(Q / 60000, 6)} = ${komma(P, 0)} W. Handig: P (kW) = p (bar) × Q (L/min) : 600.`, kort: `P = ${komma(P, 0)} W`};
  }
  const D = kies(rnd, [50, 63, 80, 100]), Q = kies(rnd, [15, 20, 30]), Az = opp(D), Ar = Az - opp(D * STANG);
  return {niveau: 6, tag: 'stangzijde', vraag: `Een cilinder heeft een zuiger van ${D} mm en een stang van ${D * STANG} mm. De pomp levert ${Q} L/min.`, groot: 'Hoeveel keer sneller gaat de cilinder in dan uit?',
    beeld: {inst: 'hef', stand: 'in', D, Q},
    stappen: [getal('Ringoppervlak aan de stangzijde', Ar, {eenheid: 'cm²', tussen: true, tol: 0.02, hint: 'A_ring = A_zuiger − A_stang'}),
      getal('Verhouding snelheid in : uit', Az / Ar, {tol: 0.02, hint: 'Dezelfde olie op een kleiner oppervlak geeft een grotere snelheid: v_in : v_uit = A_zuiger : A_ring.'})],
    uitleg: `A_zuiger = ${komma(Az, 1)} cm², A_ring = ${komma(Ar, 1)} cm². ${komma(Az, 1)} : ${komma(Ar, 1)} = ${komma(Az / Ar, 2)}. Met de stang half zo dik als de zuiger is dat altijd 4 : 3. Uitgaan geeft wel meer kracht.`, kort: `${komma(Az / Ar, 2)} keer sneller`};
}
export const BEGRIP = [
  {v: 'Een hefplatform tilt een zware last niet op. De pomp draait en de manometer wijst steeds de instelling van het overdrukventiel aan. Wat is er waarschijnlijk aan de hand?', goed: 'de last is te zwaar voor de ingestelde druk: de olie gaat over het overdrukventiel', fout: ['de pomp is kapot', 'er zit te veel olie in de tank'], w: 'Nodige druk = F : A. Is die hoger dan de instelling, dan opent het overdrukventiel en gaat alle olie terug naar de tank.'},
  {v: 'Waarom zit er altijd een overdrukventiel in een hydraulisch systeem?', goed: 'als de cilinder vastloopt of aan het eind is, kan de olie nergens heen en wordt de druk anders gevaarlijk hoog', fout: ['om de olie te koelen', 'om de cilinder sneller te maken'], w: 'Een tandwielpomp blijft olie pompen. Zonder uitweg stijgt de druk tot er iets knapt.'},
  {v: 'Waarom gebruik je olie en geen lucht in een krik?', goed: 'olie is bijna niet samen te persen, dus de last staat stevig en de beweging is precies', fout: ['olie is lichter dan lucht', 'lucht kan geen druk doorgeven'], w: 'Lucht veert. Daarom gebruik je pneumatiek voor snelle, lichte bewegingen en hydrauliek voor grote krachten.'},
  {v: 'Het platform zakt heel langzaam, ook als het stuurventiel in de middenstand staat. Wat is de meest waarschijnlijke oorzaak?', goed: 'een lekkende afdichting in de cilinder of het ventiel', fout: ['het overdrukventiel staat te hoog', 'de pomp levert te weinig debiet'], w: 'In de middenstand zijn A en B dicht. Zakt de last toch, dan lekt er ergens olie langs.'},
  {v: 'De pomp levert meer debiet. Wat verandert er?', goed: 'de cilinder gaat sneller, de kracht blijft gelijk', fout: ['de cilinder krijgt meer kracht', 'de druk wordt hoger'], w: 'Debiet bepaalt de snelheid (v = Q : A). De last bepaalt de druk (p = F : A).'},
  {v: 'Je wilt met een krik dezelfde last tillen, maar met minder kracht op de hendel. Wat helpt?', goed: 'een kleinere zuiger aan de pompkant', fout: ['een kleinere grote zuiger', 'dikkere olie'], w: 'F₁ = F₂ × A₁ : A₂. Een kleinere A₁ geeft minder kracht, maar je moet wel vaker pompen.'},
  {v: 'Waarom ontstaat er bijna geen druk als de cilinder zonder last uitschuift?', goed: 'de druk ontstaat door de weerstand: zonder last is er weinig weerstand', fout: ['de pomp draait dan langzamer', 'het overdrukventiel staat open'], w: 'Een pomp maakt debiet, geen druk. De druk is zo hoog als nodig is om de last te bewegen.'},
];
function vraagBegrip(rnd) {
  const b = kies(rnd, BEGRIP);
  return {niveau: 7, tag: 'begrip', vraag: b.v, groot: 'Kies het goede antwoord.', beeld: {inst: b.v.includes('krik') ? 'krik' : 'hef', wachten: true},
    stappen: [keuze(rnd, 'Kies', b.goed, b.fout, {hint: 'Druk komt van de last (p = F : A). Snelheid komt van het debiet (v = Q : A).'})], uitleg: b.w, kort: b.goed};
}
const MAKERS = {1: vraagOnderdeel, 2: vraagGebeurt, 3: vraagKracht, 4: vraagPascal, 5: vraagSnelheid, 6: vraagVermogen, 7: vraagBegrip};
export function maakVraag(niveau, rnd = Math.random) { const n = niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau; return MAKERS[n](rnd); }
// Getalcontrole: gedeeld met de andere techniek-labs (afrondingsbewust, kelvin met 273 of 273,15).
export {getalGoed, getalDenkfout, getalMetEenheid} from '../oefenen/getal.js';
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/^≈/, '');
  if (/e/i.test(s)) { const x = Number(s.replace(',', '.')); return Number.isFinite(x) ? x : NaN; }
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d*(\.\d+)?$/.test(s) && /\d/.test(s) ? Number(s) : NaN;
}
