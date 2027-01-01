/* Medische beeldvorming – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/medische-beeldvorming.test.mjs.
   Halveringsdiktes in cm, berekend uit verzwakkingscoëfficiënten van NIST en afgerond. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'rekenen met de formule voor halveringsdikte, de golflengte van ultrageluid en de frequentie bij MRI'}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const k = komma;

/* ---------- röntgenstraling ---------- */
export const DHALF = {50: {spier: 2.9, bot: .85, lood: .0076}, 100: {spier: 3.9, bot: 1.9, lood: .011}};
/** Deel van de straling dat door een laag komt. */
export const doorlaat = (d, dh) => .5 ** (d / dh);
/** Doorsnede van een been, in cm: ovaal van spier met een bot erin en eventueel een metalen pen. */
export const BEEN = {rx: 5.5, ry: 3, bot: 1.3, pen: .35};
const koorde = (x, a, b) => Math.abs(x) >= a ? 0 : 2 * b * Math.sqrt(1 - (x / a) ** 2);
/** Lagen op plaats x (cm vanaf het midden) en het deel dat de detector haalt. */
export function door(x, E, pen) { const p = pen ? koorde(x, BEEN.pen, BEEN.pen) : 0, b = koorde(x, BEEN.bot, BEEN.bot) - p, s = koorde(x, BEEN.rx, BEEN.ry) - b - p; return {spier: s, bot: b, pen: p, deel: p > .05 ? .002 : doorlaat(s, DHALF[E].spier) * doorlaat(b, DHALF[E].bot)}; }

/* ---------- CT: beeld opbouwen uit metingen in n richtingen (gefilterde terugprojectie) ---------- */
export const CTN = 46;
/** Doorsnede van een borstkas; plaats van −1 tot 1. */
export function borst(x, y) { const e = (a, b, p, q) => ((x - a) / p) ** 2 + ((y - b) / q) ** 2 < 1; if (!e(0, 0, .92, .66)) return 0; if (e(0, .4, .13, .15)) return 1.7; if (e(-.36, .16, .07, .07)) return 1.05; if (e(-.42, .02, .28, .42) || e(.45, .02, .27, .42)) return .3; return 1; }
const bewaard = new Map();
export function ct(n) {
  if (bewaard.has(n)) return bewaard.get(n);
  const M = 64, ds = 2 / M, beeld = new Float64Array(CTN * CTN);
  for (let a = 0; a < n; a++) {
    const h = Math.PI * a / n, c = Math.cos(h), s = Math.sin(h), p = [], q = [];
    for (let i = 0; i < M; i++) { const u = -1 + (i + .5) * ds; let som = 0; for (let j = 0; j < M; j++) { const v = -1 + (j + .5) * ds; som += borst(u * c - v * s, u * s + v * c); } p.push(som * ds); }
    for (let i = 0; i < M; i++) { let som = p[i] / 4; for (let j = 0; j < M; j++) if ((i - j) % 2) som -= p[j] / (Math.PI * (i - j)) ** 2; q.push(som / ds); }
    for (let r = 0; r < CTN; r++) for (let m = 0; m < CTN; m++) { const x = -1 + 2 * (m + .5) / CTN, y = -1 + 2 * (r + .5) / CTN, w = (x * c + y * s + 1) / ds - .5, i = Math.floor(w), z = w - i; if (i >= 0 && i < M - 1) beeld[r * CTN + m] += (q[i] * (1 - z) + q[i + 1] * z) * Math.PI / n; }
  }
  bewaard.set(n, beeld); return beeld;
}

/* ---------- echo, MRI, kernen, dosis ---------- */
export const VGELUID = 1540;                                   // m/s in zacht weefsel, gemiddeld
export const echotijd = cm => 2 * cm / 100 / VGELUID * 1e6;    // µs
export const echodiepte = us => VGELUID * us * 1e-6 / 2 * 100; // cm
export const GAMMA = 42.58;                                    // MHz per tesla, waterstofkern
export const larmor = B => GAMMA * B;
export const ISO = {tc: {naam: 'technetium-99m', T: 6, een: 'uur'}, f: {naam: 'fluor-18', T: 110, een: 'minuten'}, i: {naam: 'jood-131', T: 8, een: 'dagen'}};
export const over = (t, T) => .5 ** (t / T);
/** Dosis in mSv, afgeronde gemiddelden. Bron per rij: zie Voor de docent. */
export const DOSIS = [['foto van arm of been', .01, '< 0,01'], ['foto van de longen', .04, '0,04'], ['CT-scan van het hoofd', 2, '2'], ['1 jaar leven in Nederland', 2.8, '2,8'], ['botscan', 4, '4'], ['CT-scan van de buik', 10, '10']];

/* ---------- technieken ---------- */
export const TECHNIEK = {
  rontgen: {naam: 'röntgenfoto', ion: true, van: 'van buiten'}, ct: {naam: 'CT-scan', ion: true, van: 'van buiten'}, echo: {naam: 'echografie', ion: false}, mri: {naam: 'MRI-scan', ion: false},
  scinti: {naam: 'botscan', ion: true, van: 'van binnenuit'}, pet: {naam: 'PET-scan', ion: true, van: 'van binnenuit'}
};
const NAMEN = Object.values(TECHNIEK).map(q => q.naam);

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoe vaak is de straling gehalveerd/, /\|Hoeveel halveringsdiktes/, /\|Bereken n\b/, /\|Welke afstand legt het geluid/, /\|Hoeveel meter legt het geluid/, /\|Hoeveel halveringstijden/, /\|Bereken de dosis D/];
export const LEVELS = [
  {id: 'techniek', titel: 'Welke techniek?', ex: 'foto, scan of echo', desc: 'Kies de techniek die past bij de vraag van de arts.'},
  {id: 'rontgen', titel: 'Röntgenfoto en CT-scan', ex: 'waarom is bot wit?', desc: 'Verklaar wat je op het beeld ziet.'},
  {id: 'halvering', titel: 'Halveringsdikte', ex: 'I = I₀ · (½)ⁿ', desc: 'Bereken hoeveel straling erdoorheen komt.'},
  {id: 'echo', titel: 'Echografie', ex: 's = v · t', desc: 'Bereken de diepte uit de tijd van de echo.'},
  {id: 'mri', titel: 'MRI', ex: 'magneet en radiogolven', desc: 'Leg uit hoe een MRI-scan werkt.'},
  {id: 'tracer', titel: 'Stoffen die stralen', ex: 'botscan en PET', desc: 'Volg een radioactieve stof in het lichaam.'},
  {id: 'dosis', titel: 'Dosis', ex: 'D = E / m', desc: 'Reken en vergelijk hoeveel straling iemand krijgt.'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const vraag = (r, tag, [v, g, fo, h, beeld, toon]) => ({tag, prompt: v, beeld, samen: g, stappen: [keuze('Kies de beste uitleg.', g, fo, r, {hint: h, toon})]});
const MAKERS = {
  techniek(nv, r) {
    const [id, v, h, niet = []] = kies([
      ['rontgen', 'Iemand is gevallen. De arts wil snel weten of een bot in de pols gebroken is. Welke techniek kiest de arts meestal als eerste?', 'Bot houdt veel röntgenstraling tegen. Eén opname is genoeg.', ['botscan', 'CT-scan']],
      ['echo', 'Een verloskundige wil een baby in de buik zien bewegen, zonder ioniserende straling. Welke techniek past?', 'Denk aan geluid dat terugkaatst.', ['MRI-scan']],
      ['ct', 'Na een ongeluk wil de arts binnen een minuut doorsneden van de hele romp zien. Welke techniek past?', 'Je zoekt veel röntgenopnamen rondom het lichaam.', ['röntgenfoto', 'PET-scan']],
      ['mri', 'De arts wil kraakbeen en banden diep in de knie zien. Er is een half uur tijd. Ioniserende straling is niet gewenst. Welke techniek past?', 'Zacht weefsel met veel water zie je goed met een sterke magneet.', ['echografie']],
      ['scinti', 'De arts wil in één keer zien waar in het hele skelet het bot extra actief is. De patiënt krijgt een stof die zich in bot ophoopt. Welke techniek is dit?', 'De stof zendt gammastraling uit. Een gammacamera vangt die op.', ['PET-scan']],
      ['pet', 'De patiënt krijgt suiker met een radioactief atoom eraan. De scanner zoekt cellen die veel suiker gebruiken. Welke techniek is dit?', 'Er komen steeds twee gammafotonen tegelijk vrij, in tegengestelde richting.', ['botscan']]], r), T = TECHNIEK[id];
    const s2 = r() < .5 || !T.ion ? keuze('Krijgt de patiënt hierbij ioniserende straling?', T.ion ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: 'Röntgen- en gammastraling zijn ioniserend. Geluid en radiogolven zijn dat niet.'}) : keuze('Waar komt de straling vandaan?', T.van, ['van buiten', 'van binnenuit'], r, {hint: 'Is er een buis die straling maakt, of zit er een stof in het lichaam?'});
    return {tag: 'kiezen', prompt: v, beeld: {scene: 'platen'}, samen: `Een ${T.naam}. ${T.ion ? `De ioniserende straling komt ${T.van}.` : 'Hierbij is er geen ioniserende straling.'}`, stappen: [keuze('Kies de techniek.', T.naam, NAMEN.filter(q => !niet.includes(q)), r, {hint: h, toon: {wijs: id}}), s2]};
  },
  rontgen(nv, r) {
    return vraag(r, 'verklaren', kies([
      ['Waarom is bot wit op een röntgenfoto?', 'Bot houdt veel straling tegen. Er komt daar weinig op de detector.', ['Bot zendt zelf licht uit.', 'Bot laat alle straling door.', 'Bot kaatst de straling terug naar de detector.'], 'Waar veel straling aankomt, wordt de foto zwart.', {scene: 'rontgen', E: 50, geheim: true}, {geheim: false}],
      ['Waar op de foto is het beeld het donkerst?', 'Naast het been: daar komt alle straling aan.', ['Achter het bot: daar is het dikst.', 'Achter de spier: die is zacht.'], 'Zwart betekent: veel straling op de detector.', {scene: 'rontgen', E: 50, geheim: true}, {geheim: false}],
      ['De laborant gebruikt fotonen met meer energie: 100 keV in plaats van 50 keV. Wat verandert er?', 'Er komt meer straling door, en het verschil tussen bot en spier wordt kleiner.', ['Er komt minder straling door, en het verschil wordt kleiner.', 'Er komt meer straling door, en het verschil wordt groter.', 'Er verandert niets.'], 'Vergelijk de halveringsdiktes. Bij spier gaat die van 2,9 naar 3,9 cm. Bij bot van 0,85 naar 1,9 cm.', {scene: 'rontgen', E: 50}, {E: 100}],
      ['Voor een foto van de darmen drinkt de patiënt een papje met barium. Waarom?', 'Barium houdt veel röntgenstraling tegen. Zo wordt de darm zichtbaar.', ['Barium is radioactief en geeft zelf licht.', 'Barium maakt de darm schoon, zodat er meer straling door kan.'], 'Darm en spier houden bijna evenveel straling tegen. Er is dus weinig verschil te zien.', {scene: 'rontgen', E: 50}],
      ['Op een gewone foto liggen hart, ribben en longen over elkaar heen. Hoe lost een CT-scan dat op?', 'De CT-scan meet vanuit veel richtingen. Een computer berekent daaruit een doorsnede.', ['De CT-scan gebruikt sterkere magneten.', 'De CT-scan maakt één foto met heel veel straling.', 'De CT-scan gebruikt geluid in plaats van straling.'], 'De buis draait om de patiënt.', {scene: 'ct', n: 6}, {n: 60}],
      ['Een CT-scan meet vanuit 4 richtingen. Het beeld is slecht. Wat helpt?', 'Vanuit meer richtingen meten.', ['Alleen vanuit één richting meten.', 'De patiënt sneller door de scanner schuiven.', 'De computer uitzetten.'], 'Elke richting geeft nieuwe informatie over wat waar zit.', {scene: 'ct', n: 4}, {n: 60}]], r));
  },
  halvering(nv, r) {
    const [stof, naam] = kies([['spier', 'spierweefsel'], ['bot', 'bot'], ['lood', 'lood']], r), E = kies([50, 100], r), dh = DHALF[E][stof], mm = stof === 'lood', H = mm ? +(dh * 10).toPrecision(2) : dh, een = mm ? 'mm' : 'cm', intro = `Bij fotonen van ${E} keV is de halveringsdikte van ${naam} ${k(H)} ${een}.`, B = {scene: 'laag', stof, E}, t = r();
    if (r() < .2) { const [H, max, naam] = kies([[1.5, 6, 'aluminium'], [3, 15, 'spierweefsel'], [2, 10, 'een kunststof'], [2.5, 10, 'water'], [4, 20, 'vet']], r), n = kies([2, 3], r); return {tag: 'doorlaatkromme', prompt: `Je ziet de doorlaatkromme van een soort röntgenstraling in ${naam}.`, beeld: {scene: 'kromme', soort: 'doorlaat', H, max, een: 'cm'}, samen: `Bij 50 % lees je ${k(H)} cm af. Na ${k(n * H)} cm is er ${k(100 * .5 ** n)} % over.`, stappen: [
      getal('Lees de halveringsdikte af.', H, 'cm', 'Zoek 50 % op de verticale as. Ga naar de kromme en dan recht naar beneden.', {lees: 'klaar'}, [[2 * H, 'Dat hoort bij 25 %.']], {tol: .05}), getal(`Hoeveel procent komt er door ${k(n * H)} cm?`, 100 * .5 ** n, '%', `${k(n * H)} cm is ${n} keer de halveringsdikte.`, {}, [[100 / (2 * n), 'Halveer steeds opnieuw.']])]}; }
    if (t < .45) { const n = kies([1, 2, 3, 4], r), d = +(n * H).toPrecision(3); return {tag: 'hele halveringen', prompt: `${intro} De straling gaat door ${k(d)} ${een}.`, beeld: {...B, n, geheim: true}, samen: `n = ${n}. Er komt (½)${'⁰¹²³⁴'[n]} = ${k(100 * .5 ** n)} % door.`, stappen: [
      getal('Hoeveel halveringsdiktes zijn dat?', n, '', 'Deel de dikte door de halveringsdikte.', {}), getal('Hoeveel procent van de straling komt erdoorheen?', 100 * .5 ** n, '%', `Halveer ${n === 1 ? 'één keer' : n + ' keer'}. Begin bij 100 %.`, {geheim: false}, [[100 - 100 * .5 ** n, 'Dat is het deel dat wordt tegengehouden.'], [100 / (n + 1), 'Halveer steeds opnieuw.']])]}; }
    if (nv === 'vwo' && t < .75) { const n = kies([.4, .6, 1.5, 2.5, .8], r), d = +(n * H).toPrecision(2), p = 100 * doorlaat(d, H); return {tag: 'met de formule', prompt: `${intro} De straling gaat door ${k(d)} ${een}. Hoeveel procent komt erdoorheen?`, beeld: {...B, n: d / H, geheim: true}, samen: `n = ${k(d)}/${k(H)} = ${k(d / H)}. I = 100 · (½)ⁿ = ${k(p)} %.`, stappen: [
      getal('Bereken n.', d / H, '', 'n = d/d½.', {}, [[H / d, 'Je hebt omgekeerd gedeeld.']]), getal('Bereken het percentage.', p, '%', 'I = 100 · (½)ⁿ. Tik in: 100 × 0,5^n.', {geheim: false}, [[100 - p, 'Dat is het deel dat wordt tegengehouden.'], [50 * d / H, 'Vermenigvuldigen werkt hier niet. Gebruik een macht.']])]}; }
    if (nv === 'vwo' && t > .87) { const p = kies([10, 5, 20, 1, 30], r), n = Math.log(100 / p) / Math.LN2; return {tag: 'dikte zoeken', prompt: `${intro} Hoe dik moet de laag zijn om nog maar ${p} % door te laten?`, beeld: {...B, n, geheim: true}, samen: `n = log(${k(p / 100)})/log(½) = ${k(n)}. d = n · d½ = ${k(n * H)} ${een}.`, stappen: [
      getal('Hoeveel halveringsdiktes zijn nodig?', n, '', `(½)ⁿ = ${k(p / 100)}. Neem de logaritme of gebruik je rekenmachine.`, {}), getal('Bereken de dikte.', n * H, een, 'd = n · d½.', {geheim: false})]}; }
    const p = kies([50, 25, 12.5, 6.25], r), n = Math.log2(100 / p); return {tag: 'dikte zoeken', prompt: `${intro} Er komt nog ${k(p)} % van de straling door een laag. Hoe dik is de laag?`, beeld: {...B, n, geheim: true}, samen: `Dat zijn ${n} halveringen. d = ${n} · ${k(H)} = ${k(n * H)} ${een}.`, stappen: [
      getal(`Hoe vaak is de straling gehalveerd?`, n, 'keer', `100 → 50 → 25 → … Tel de stappen tot ${k(p)}.`, {}), getal('Bereken de dikte.', n * H, een, 'Vermenigvuldig het aantal halveringen met de halveringsdikte.', {geheim: false})]};
  },
  echo(nv, r) {
    const t = r(), d = kies([2, 3.5, 5, 6, 8, 10, 12], r), us = +echotijd(d).toPrecision(3);
    if (t < .35) return {tag: 'diepte', prompt: `Een echo komt ${k(us)} µs na het uitzenden terug. De geluidssnelheid in het lichaam is 1540 m/s. Hoe diep ligt de grens?`, beeld: {scene: 'echo', d, geheim: true}, samen: `s = 1540 · ${k(us)}·10⁻⁶ = ${k(2 * echodiepte(us))} cm heen en terug. De grens ligt op ${k(echodiepte(us))} cm.`, stappen: [
      getal('Welke afstand legt het geluid af in cm?', 2 * echodiepte(us), 'cm', 's = v · t. 1 µs = 10⁻⁶ s en 1 m = 100 cm.', {}, [[echodiepte(us) / 50, 'Dat is in meter. Reken om naar cm.']]), getal('Hoe diep ligt de grens in cm?', echodiepte(us), 'cm', 'Het geluid gaat heen en terug.', {geheim: false}, [[2 * echodiepte(us), 'Dat is heen en terug samen.']])]};
    if (t < .6) return {tag: 'tijd', prompt: `Een orgaan begint ${k(d)} cm onder de huid. De geluidssnelheid is 1540 m/s. Na hoeveel µs komt de echo terug?`, beeld: {scene: 'echo', d, geheimtijd: true}, samen: `t = s/v = ${k(2 * d / 100)}/1540 = ${k(echotijd(d))} µs.`, stappen: [
      getal('Hoeveel meter legt het geluid af?', 2 * d / 100, 'm', 'Reken heen én terug. Deel door 100 voor meters.', {}, [[d / 100, 'Vergeet de terugweg niet.'], [2 * d, 'Dat is in cm.']]), getal('Bereken de tijd in µs.', echotijd(d), 'µs', 't = s/v. 1 s = 10⁶ µs.', {geheimtijd: false}, [[echotijd(d) / 1e6, 'Dat is in seconden.']])]};
    if (t < .8 && nv === 'vwo') { const f = kies([2, 3, 5, 7.5, 10], r), l = VGELUID / f / 1e6 * 1000; return {tag: 'golflengte', prompt: `Een echoapparaat gebruikt ultrageluid van ${k(f)} MHz. De geluidssnelheid is 1540 m/s.`, beeld: {scene: 'echo', d: 6}, samen: `λ = v/f = ${k(l)} mm.`, stappen: [
      getal('Bereken de golflengte in mm.', l, 'mm', 'λ = v/f. 1 MHz = 10⁶ Hz.', {}, [[l / 1000, 'Dat is in meter.']]), keuze('Waarom kiest de arts soms een hogere frequentie?', 'De golflengte is dan kleiner. Je ziet kleinere details.', ['Het geluid komt dan dieper.', 'Het geluid gaat dan sneller.'], r, {hint: 'Details kleiner dan de golflengte zie je niet.'})]}; }
    return vraag(r, 'verklaren', kies([
      ['Waarom smeert de arts gel op de huid?', 'Zonder gel zit er lucht tussen. Op de grens met lucht kaatst bijna al het geluid terug.', ['De gel maakt het geluid harder.', 'De gel koelt de huid tegen de straling.', 'De gel geeft licht in het beeld.'], 'Bekijk het beeld. Er gaat geen puls het lichaam in.', {scene: 'echo', d: 6, gel: false}, {gel: true}],
      ['Waardoor ontstaat een echo in het lichaam?', 'Op de grens tussen twee weefsels kaatst een deel van het geluid terug.', ['Elk weefsel maakt zelf geluid.', 'Het geluid wordt door bot versterkt.'], 'Kijk waar de puls zich splitst.', {scene: 'echo', d: 6}],
      ['Waarom is echografie geschikt voor een ongeboren kind?', 'Ultrageluid is geen ioniserende straling.', ['Ultrageluid gaat niet door water.', 'De röntgenstraling is heel zwak.'], 'Welke soort straling kan cellen beschadigen?', {scene: 'echo', d: 6}]], r));
  },
  mri(nv, r) {
    if (nv === 'vwo' && r() < .45) { const B = kies([.5, 1, 1.5, 3, 7], r); return {tag: 'frequentie', prompt: `Een MRI-scanner heeft een magneetveld van ${k(B)} T. Waterstofkernen reageren op 42,58 MHz per tesla.`, beeld: {scene: 'mri', B, f: larmor(B), geheim: true}, samen: `f = 42,58 · ${k(B)} = ${k(larmor(B))} MHz.`, stappen: [
      getal('Welke frequentie moeten de radiogolven hebben?', larmor(B), 'MHz', 'Vermenigvuldig de frequentie per tesla met het aantal tesla.', {geheim: false}, [[GAMMA / B, 'Je hebt gedeeld in plaats van vermenigvuldigd.']]), keuze('Wat gebeurt er bij een heel andere frequentie?', 'De kernen reageren niet.', ['De kernen kantelen sneller.', 'De magneet gaat uit.'], r, {hint: 'Dit heet resonantie: alleen de passende frequentie werkt.'})]}; }
    return vraag(r, 'verklaren', kies([
      ['Welke deeltjes in het lichaam zorgen voor het MRI-signaal?', 'Waterstofkernen, vooral in water en vet.', ['Radioactieve kernen die zijn ingespoten.', 'IJzeratomen in het bloed.', 'Elektronen in de botten.'], 'Het lichaam bestaat voor een groot deel uit water.', {scene: 'mri', B: 1.5, f: larmor(1.5)}],
      ['Wat doet de korte puls radiogolven?', 'Die kantelt de waterstofkernen. Daarna zenden ze zelf een signaal uit.', ['Die maakt de kernen radioactief.', 'Die houdt de magneet koud.', 'Die gaat door het lichaam en maakt een schaduw.'], 'Kijk wat er met de pijlen gebeurt tijdens en na de puls.', {scene: 'mri', B: 1.5, f: larmor(1.5)}],
      ['Waarom moet je je sleutels afgeven voordat je de MRI-kamer in gaat?', 'De sterke magneet trekt ijzeren voorwerpen met grote kracht aan.', ['Sleutels worden radioactief.', 'Sleutels geven een echo.'], 'Een MRI-scanner is een heel sterke magneet. Die staat altijd aan.', {scene: 'mri', B: 1.5, f: larmor(1.5)}],
      ['Krijgt een patiënt ioniserende straling bij een MRI-scan?', 'Nee. Radiogolven hebben te weinig energie om te ioniseren.', ['Ja, net zoveel als bij een CT-scan.', 'Ja, maar alleen bij een sterk magneetveld.'], 'Waar liggen radiogolven in het elektromagnetisch spectrum?', {scene: 'mri', B: 1.5, f: larmor(1.5)}],
      ['Waarom zie je het verschil tussen vet en hersenweefsel goed op een MRI-scan?', 'De kernen kantelen in elk weefsel in een ander tempo terug.', ['Vet houdt meer röntgenstraling tegen.', 'Vet heeft geen waterstofkernen.'], 'Het signaal dooft uit. Hoe snel dat gaat, hangt af van de omgeving van de kernen.', {scene: 'mri', B: 1.5, f: larmor(1.5)}],
      ['Wat is de relaxatietijd bij een MRI-scan?', 'De tijd die de kernen nodig hebben om terug te kantelen.', ['De tijd dat de patiënt stil moet liggen.', 'De tijd waarin de helft van de kernen vervalt.'], 'Kijk wat er na de puls gebeurt. In elk weefsel duurt dat anders.', {scene: 'mri', B: 1.5, f: larmor(1.5)}]], r));
  },
  tracer(nv, r) {
    const t = r();
    if (t < .16) { const [id, max] = kies([['tc', 30], ['f', 500], ['i', 40]], r), I = ISO[id], n = kies([2, 3], r); return {tag: 'vervalkromme', prompt: 'Je ziet de vervalkromme van een radioactieve stof die in het ziekenhuis wordt gebruikt.', beeld: {scene: 'kromme', soort: 'verval', H: I.T, max, een: I.een}, samen: `De halveringstijd is ${I.T} ${I.een}. De stof is ${I.naam}. Na ${I.T * n} ${I.een} is er ${k(100 * .5 ** n)} % over.`, stappen: [
      getal('Lees de halveringstijd af.', I.T, I.een, 'Zoek 50 % op de verticale as. Ga naar de kromme en dan recht naar beneden.', {lees: 'klaar'}, [[2 * I.T, 'Dat hoort bij 25 %.']], {tol: .08}), getal(`Hoeveel procent van de activiteit is er over na ${I.T * n} ${I.een}?`, 100 * .5 ** n, '%', `Dat zijn ${n} halveringstijden.`, {}, [[100 / (2 * n), 'Halveer steeds opnieuw.']])]}; }
    if (t < .5) { const id = kies(['tc', 'f', 'i'], r), I = ISO[id], n = kies(nv === 'vwo' ? [1, 2, 3, 1.5, 2.5, 4] : [1, 2, 3, 4], r), A = kies([200, 400, 600, 800], r), u = I.T * n; return {tag: 'activiteit', prompt: `Een patiënt krijgt ${I.naam} met een activiteit van ${A} MBq. De halveringstijd is ${I.T} ${I.een}. Hoe groot is de activiteit na ${k(u)} ${I.een}?`, beeld: {scene: id === 'f' ? 'pet' : 'scinti', deel: 1}, samen: `n = ${k(n)}. A = ${A} · (½)ⁿ = ${k(A * .5 ** n)} MBq.`, stappen: [
      getal('Hoeveel halveringstijden zijn voorbij?', n, '', 'Deel de tijd door de halveringstijd.', {}), getal('Bereken de activiteit.', A * .5 ** n, 'MBq', 'A = A₀ · (½)ⁿ.', {deel: .5 ** n}, [[A / n, 'Halveer steeds opnieuw. Delen door n werkt niet.'], [A - A * .5 ** n, 'Dat is wat er verdwenen is.']])]}; }
    return vraag(r, 'verklaren', kies([
      ['Waarom gebruikt een arts voor een scan een stof die gammastraling uitzendt, en geen alfastraling?', 'Gammastraling komt door het lichaam naar buiten. Alfastraling niet.', ['Alfastraling is niet ioniserend.', 'Gammastraling blijft in het lichaam en geeft daar het beeld.'], 'De camera staat buiten het lichaam.', {scene: 'scinti', deel: 1}],
      ['De halveringstijd van technetium-99m is 6 uur. Waarom is dat handig?', 'Lang genoeg voor de scan, en daarna is de stof snel weg.', ['Zo blijft de stof jaren werken.', 'De patiënt merkt er dan iets van.'], 'Wat gebeurt er bij een halveringstijd van 1 seconde? En bij 100 jaar?', {scene: 'scinti', deel: 1}],
      ['Bij een PET-scan komen er steeds twee fotonen vrij. Wat is er bijzonder aan hun richting?', 'Ze gaan in tegengestelde richting. De bron ligt op de lijn ertussen.', ['Ze gaan dezelfde kant op.', 'Ze gaan altijd recht omhoog.'], 'Kijk naar de twee plekken in de ring die tegelijk oplichten.', {scene: 'pet', deel: 1}],
      ['Bij fluor-18 komt een positron vrij. Hoe ontstaan daaruit twee fotonen?', 'Het positron ontmoet een elektron. Samen verdwijnen ze. Hun energie wordt twee fotonen.', ['Het positron botst tegen de detector.', 'Het positron valt uiteen in twee elektronen.'], 'Een positron is het antideeltje van een elektron.', {scene: 'pet', deel: 1}],
      ['Wat laat een botscan zien wat een röntgenfoto niet laat zien?', 'Hoe actief het bot is.', ['Of iemand kleuren kan zien.', 'De vorm van het bot tot op een tiende millimeter.'], 'De stof hoopt zich op waar bot wordt aangemaakt.', {scene: 'scinti', deel: 1}]], r));
  },
  dosis(nv, r) {
    const t = r();
    if (t < .35) { const m = kies([50, 60, 70, 80], r), D = kies([2, 4, 5, 8], r), E = D * m; return {tag: 'D = E/m', prompt: `Het lichaam van een patiënt van ${m} kg neemt ${E} mJ röntgenstraling op, verdeeld over het hele lichaam. Voor röntgenstraling is de weegfactor 1.`, beeld: {scene: 'dosis'}, samen: `D = E/m = ${E}/${m} = ${D} mGy. H = 1 · ${D} = ${D} mSv.`, stappen: [
      getal('Bereken de dosis D in mGy.', D, 'mGy', 'D = E/m. 1 Gy is 1 J per kg. Met mJ krijg je mGy.', {}, [[E * m, 'Je hebt vermenigvuldigd. Deel door de massa.'], [m / E, 'Je hebt omgekeerd gedeeld.']]), getal('Hoe groot is de equivalente dosis H in mSv?', D, 'mSv', 'H = weegfactor · D.', {})]}; }
    if (t < .6) { const m = kies([.1, .2, .5], r), E = kies([1, 2, 4], r), D = E / m; return {tag: 'alfastraling', prompt: `Een stukje weefsel van ${k(m * 1000)} g neemt ${E} mJ op van alfastraling. De weegfactor van alfastraling is 20.`, beeld: {scene: 'dosis'}, samen: `D = ${E}/${k(m)} = ${k(D)} mGy. H = 20 · ${k(D)} = ${k(20 * D)} mSv.`, stappen: [
      getal('Bereken de dosis D in mGy.', D, 'mGy', 'Reken de massa om naar kg. D = E/m.', {}, [[E / m / 1000, 'Je hebt gram gebruikt. Reken om naar kg.']]), getal('Bereken de equivalente dosis H in mSv.', 20 * D, 'mSv', 'H = weegfactor · D.', {}, [[D, 'Vergeet de weegfactor van 20 niet.']])]}; }
    if (t < .8) { const [a, b] = kies([[5, 1], [2, 1], [5, 3], [4, 1]], r), A = DOSIS[a], B = DOSIS[b], x = A[1] / B[1]; return {tag: 'vergelijken', prompt: `Een ${A[0]} geeft gemiddeld ${A[2]} mSv. ${b === 3 ? `In één jaar krijg je in Nederland gemiddeld ${B[2]} mSv.` : `Een ${B[0]} geeft ${B[2]} mSv.`}`, beeld: {scene: 'dosis', wijs: [a, b]}, samen: `${A[2]}/${B[2]} = ${k(x)}.`, stappen: [getal(b === 3 ? 'Met hoeveel jaar gewone straling komt de scan overeen?' : 'Hoeveel longfoto’s geven samen dezelfde dosis?', x, b === 3 ? 'jaar' : 'foto’s', 'Deel de grote dosis door de kleine.', {}, [[1 / x, 'Je hebt omgekeerd gedeeld.']])]}; }
    return vraag(r, 'verklaren', kies([
      ['De laborant gaat achter een wand met lood staan. De patiënt niet. Waarom is dat verschil logisch?', 'De laborant maakt elke dag veel foto’s en heeft er zelf geen voordeel van.', ['De laborant is gevoeliger voor straling.', 'De straling gaat alleen naar de laborant.'], 'Tel de dosis over een heel jaar op.', {scene: 'dosis'}],
      ['Waarom maakt een arts niet voor de zekerheid een CT-scan bij elke patiënt?', 'Ioniserende straling vergroot de kans op kanker een klein beetje. Het moet dus nut hebben.', ['Een CT-scan werkt maar één keer per persoon.', 'Een CT-scan maakt de patiënt radioactief.'], 'Weeg het nut af tegen het risico.', {scene: 'dosis', wijs: [5]}],
      ['Is een patiënt na een röntgenfoto radioactief?', 'Nee. De straling is weg zodra de buis uitgaat.', ['Ja, een paar uur.', 'Ja, maar alleen op de plek van de foto.'], 'Bestraling is iets anders dan besmetting.', {scene: 'dosis', wijs: [1]}]], r));
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
