/* Breking – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/breking.test.mjs.
   Hoeken in graden, gemeten vanaf de normaal. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', extra: 'brekingsindex, wet van Snellius en de grenshoek berekenen'}];
export const vanaf = (nv, min) => nv === 'hv' || min !== 'hv';
const G = Math.PI / 180, k = komma;

/* ---------- natuurkunde ---------- */
/** Brekingsindex, afgerond op twee decimalen (geel licht). */
export const STOF = {lucht: {n: 1, naam: 'lucht'}, water: {n: 1.33, naam: 'water'}, perspex: {n: 1.49, naam: 'perspex'}, glas: {n: 1.52, naam: 'glas'}, diamant: {n: 2.42, naam: 'diamant'}};
/** Hoek van breking; NaN als al het licht terugkaatst. */
export const breek = (i, n1, n2) => Math.asin(n1 * Math.sin(i * G) / n2) / G;
/** Grenshoek van een stof met index n1 naar een stof met index n2; NaN als die er niet is. */
export const grens = (n1, n2 = 1) => n1 > n2 ? Math.asin(n2 / n1) / G : NaN;
/** Deel van het licht dat terugkaatst (Fresnel, ongepolariseerd). */
export function terug(i, n1, n2) {
  const r = breek(i, n1, n2); if (Number.isNaN(r)) return 1;
  const a = Math.cos(i * G), b = Math.cos(r * G), s = ((n1 * a - n2 * b) / (n1 * a + n2 * b)) ** 2, p = ((n1 * b - n2 * a) / (n1 * b + n2 * a)) ** 2; return (s + p) / 2;
}
/** Zijwaartse verschuiving door een plaat met dikte d. */
export const schuif = (i, n, d) => { const r = breek(i, 1, n); return d * Math.sin((i - r) * G) / Math.cos(r * G); };
/** Kleuren in het prisma. De index loopt van rood naar violet sterker op dan bij echt glas: zo zie je het verschil. */
export const KLEUR = [['rood', '#d42020', 1.5], ['oranje', '#f08a00', 1.515], ['geel', '#e8c800', 1.53], ['groen', '#2f9e44', 1.55], ['blauw', '#2563eb', 1.575], ['violet', '#7c3aed', 1.6]];
/** Straal door een prisma met tophoek A (graden). i1 = hoek van inval. Geeft r1, i2, r2 en de afbuiging. */
export function prisma(i1, n, A = 60) { const r1 = breek(i1, 1, n), i2 = A - r1, r2 = breek(i2, n, 1); return {r1, i2, r2, afb: i1 + r2 - A}; }
/** Oog op hoogte h boven water op x = 0; voorwerp op diepte d en afstand x. Plaats waar de straal het water verlaat. */
export function breekpunt(x, h, d, n) { let a = 0, b = x; for (let j = 0; j < 60; j++) { const m = (a + b) / 2; Math.sin(Math.atan(m / h)) > n * Math.sin(Math.atan((x - m) / d)) ? b = m : a = m; } return (a + b) / 2; }

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Waar meet je/, /\|Wat verwacht je/, /\|Bereken sin r/];
export const LEVELS = [
  {id: 'hoeken', titel: 'De hoek van inval', ex: 'meet vanaf de normaal', desc: 'Vind de hoek van inval en de hoek van breking.'},
  {id: 'richting', titel: 'Welke kant breekt het licht op?', ex: 'naar de normaal toe of ervan af', desc: 'Kies de goede straal na het grensvlak.'},
  {id: 'kleur', titel: 'Kleuren uit een prisma', ex: 'violet breekt het sterkst', desc: 'Voorspel waar de kleuren komen.'},
  {id: 'schijn', titel: 'Lijkt het ondiep?', ex: 'kijken in water', desc: 'Leg uit waar je iets onder water ziet.'},
  {id: 'grenshoek', titel: 'Breekt het licht of kaatst het terug?', ex: 'vergelijk i met de grenshoek', desc: 'Kan het licht de stof uit?'},
  {id: 'snellius', titel: 'De hoek van breking berekenen', ex: 'sin i / sin r = n', desc: 'Reken van lucht naar een stof.', min: 'hv'},
  {id: 'index', titel: 'De brekingsindex bepalen', ex: 'n = sin i / sin r', desc: 'Welke stof is het?', min: 'hv'},
  {id: 'uit', titel: 'Van een stof naar lucht', ex: 'sin r = n · sin i', desc: 'Reken nu de andere kant op.', min: 'hv'},
  {id: 'grensreken', titel: 'De grenshoek berekenen', ex: 'sin g = 1/n', desc: 'Bereken wanneer al het licht terugkaatst.', min: 'hv'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const STOFFEN = ['water', 'perspex', 'glas', 'diamant'], NIETLUCHT = ['water', 'perspex', 'glas'], toe = 'naar de normaal toe', af = 'van de normaal af', door = 'rechtdoor';
const rad = x => [x * G, 'Je rekenmachine staat op radialen. Zet hem op graden.'];
const MAKERS = {
  hoeken(nv, r) {
    const stof = kies(NIETLUCHT, r), n = STOF[stof].n, i = kies([25, 30, 35, 40, 50, 55, 60, 65, 70], r), b = Math.round(breek(i, 1, n)), v = 90 - i;
    if (r() < .55) return {tag: 'hoek van inval', prompt: `Een lichtstraal valt op ${stof}. De hoek tussen de straal en het oppervlak is ${v}°. Hoe groot is de hoek van inval?`, beeld: {scene: 'vlak', van: 'lucht', naar: stof, i, vlakhoek: true, zonderR: true}, samen: `De normaal staat loodrecht op het oppervlak. i = 90° − ${v}° = ${i}°.`, stappen: [
      keuze('Waar meet je de hoek van inval?', 'tussen de straal en de normaal', ['tussen de straal en de normaal', 'tussen de straal en het oppervlak'], r, {hint: 'De normaal is de stippellijn loodrecht op het oppervlak.'}),
      getal('Hoe groot is de hoek van inval?', i, '°', 'De normaal en het oppervlak maken samen een hoek van 90°.', {klaar: true}, [[v, 'Dat is de hoek met het oppervlak.']], {tol: 0})]};
    return {tag: 'hoeken aanwijzen', prompt: `Een lichtstraal gaat van lucht naar ${stof}. In het beeld staan vier hoeken. Welke letter is de hoek van breking?`, beeld: {scene: 'vlak', van: 'lucht', naar: stof, i, letters: true}, samen: `De hoek van breking r zit in het ${stof}, tussen de gebroken straal en de normaal. Hier is r = ${b}°.`, stappen: [
      keuze('Welke letter is de hoek van inval?', 'A', ['A', 'B', 'C', 'D'], r, {hint: 'Zoek de straal die aankomt. Meet vanaf de normaal.', foutbij: {B: 'Dat is de hoek met het oppervlak.', D: 'Dat is de hoek met het oppervlak.', C: 'Die hoek zit na het grensvlak.'}}),
      keuze('Welke letter is de hoek van breking?', 'C', ['A', 'B', 'C', 'D'], r, {hint: 'Zoek de straal na het grensvlak. Meet weer vanaf de normaal.', foutbij: {D: 'Dat is de hoek met het oppervlak.'}, toon: {klaar: true, letters: false}})]};
  },
  richting(nv, r) {
    const stof = kies(NIETLUCHT, r), n = STOF[stof].n, in_ = r() < .55, recht = r() < .15, i = recht ? 0 : in_ ? kies([35, 40, 45, 50, 55, 60], r) : kies([20, 25, 30, 35], r), [van, naar] = in_ ? ['lucht', stof] : [stof, 'lucht'], g = recht ? door : in_ ? toe : af;
    return {tag: `van ${van} naar ${naar}`, prompt: recht ? `Een lichtstraal valt loodrecht op het oppervlak. Hij gaat van ${van} naar ${naar}. Hoe gaat hij verder?` : `Een lichtstraal gaat schuin van ${van} naar ${naar}. Welke kant breekt hij op?`, beeld: {scene: 'vlak', van, naar, i, geheim: true, kandidaten: !recht}, samen: recht ? 'Een straal langs de normaal breekt niet. Hij gaat rechtdoor.' : `Licht gaat in ${in_ ? stof + ' langzamer dan in lucht. Het breekt naar de normaal toe: r is kleiner dan i.' : 'lucht sneller dan in ' + stof + '. Het breekt van de normaal af: r is groter dan i.'}`, stappen: [
      keuze(`Waar gaat het licht langzamer?`, `in ${stof}`, [`in ${stof}`, 'in lucht'], r, {hint: 'Licht gaat het snelst in een vacuüm. In lucht is het bijna net zo snel. In elke andere stof is het langzamer.'}),
      keuze('Hoe gaat de straal verder?', g, [toe, af, door], r, {hint: recht ? 'Hoe groot is de hoek van inval hier?' : 'Wordt het licht langzamer, dan breekt het naar de normaal toe. Wordt het sneller, dan breekt het ervan af.', toon: {geheim: false, kandidaten: false, klaar: true}})]};
  },
  kleur(nv, r) {
    const t = r(), i = kies([45, 48, 50, 53], r);
    if (t < .4) { const [a, b] = kies([['rood', 'violet'], ['rood', 'groen'], ['geel', 'blauw'], ['oranje', 'blauw'], ['groen', 'violet']], r); return {tag: 'prisma', prompt: `Wit licht valt op een prisma. Welke kleur breekt sterker: ${a} of ${b}?`, beeld: {scene: 'prisma', i, geheim: true}, samen: `${b[0].toUpperCase() + b.slice(1)} breekt sterker dan ${a}. De volgorde is rood, oranje, geel, groen, blauw, violet. Violet breekt het sterkst.`, stappen: [keuze('Welke kleur breekt sterker?', b, [a, b, 'even sterk'], r, {hint: 'Rood breekt het minst. Violet breekt het sterkst.', toon: {geheim: false}})]}; }
    if (t < .7) return {tag: 'spectrum', prompt: 'Achter een prisma staat een scherm. Je ziet zes kleuren onder elkaar. Boven staat de kleur die het minst gebroken is. Wat staat er helemaal onderaan?', beeld: {scene: 'prisma', i, geheim: true}, samen: 'Van boven naar beneden: rood, oranje, geel, groen, blauw, violet. Dit heet een spectrum.', stappen: [
      keuze('Welke kleur staat bovenaan?', 'rood', ['rood', 'groen', 'violet'], r, {hint: 'Bovenaan staat de kleur die het minst breekt.'}), keuze('Welke kleur staat onderaan?', 'violet', ['geel', 'groen', 'violet'], r, {hint: 'Onderaan staat de kleur die het sterkst breekt.', toon: {geheim: false}})]};
    const naam = kies(['rood', 'groen', 'blauw'], r); return {tag: 'één kleur', prompt: `Een laser geeft alleen ${naam} licht. De straal gaat door een prisma. Wat zie je op het scherm?`, beeld: {scene: 'prisma', i, alleen: naam, geheim: true}, samen: `Je ziet één ${naam === 'rood' ? 'rode' : naam === 'groen' ? 'groene' : 'blauwe'} stip. Het prisma maakt geen kleuren. Het haalt kleuren uit elkaar die al in het licht zitten.`, stappen: [
      keuze('Wat zie je op het scherm?', `alleen ${naam}`, [`alleen ${naam}`, 'alle kleuren van de regenboog', 'een witte stip'], r, {hint: 'Welke kleuren zitten er in het licht van deze laser?', toon: {geheim: false}})]};
  },
  schijn(nv, r) {
    const [wat, de] = kies([['munt', 'De munt'], ['vis', 'De vis'], ['steen', 'De steen']], r), d = kies([85, 95, 105], r);
    if (r() < .5) return {tag: 'schijnbare plaats', prompt: `Je kijkt schuin in het water naar een ${wat}. Waar lijkt de ${wat} te liggen?`, beeld: {scene: 'water', d, wat, geheim: true}, samen: `Het licht breekt bij het water van de normaal af. Je ogen volgen de straal recht terug. ${de} lijkt hoger te liggen dan in het echt.`, stappen: [
      keuze('Welke kant gaat het licht op?', `van de ${wat} naar je oog`, [`van de ${wat} naar je oog`, `van je oog naar de ${wat}`], r, {hint: 'Je oog maakt zelf geen licht.'}), keuze(`Waar lijkt de ${wat} te liggen?`, 'hoger', ['hoger', 'lager', 'op de echte plek'], r, {hint: 'Je hersenen denken dat licht altijd rechtdoor gaat. Trek de straal in de lucht recht door in het water.', toon: {geheim: false}})]};
    const [zin, vraag, goed, fout, hint] = kies([
      ['Je staat naast een zwembad en kijkt schuin naar de bodem.', 'Hoe diep lijkt het water?', 'minder diep dan het is', ['dieper dan het is', 'precies zo diep als het is'], 'De bodem lijkt hoger te liggen.'],
      ['Een reiger ziet een vis onder water. Hij kijkt schuin naar beneden.', 'Waar moet hij prikken?', 'lager dan waar hij de vis ziet', ['hoger dan waar hij de vis ziet', 'precies waar hij de vis ziet'], 'De vis lijkt hoger te zwemmen dan in het echt.'],
      ['Een rietje staat schuin in een glas water. Je kijkt van opzij en van boven.', 'Hoe ziet het rietje eruit?', 'geknikt bij het water', ['helemaal recht', 'dunner bij het water'], 'Alleen het deel onder water lijkt hoger te liggen.']], r);
    return {tag: 'kijken in water', prompt: `${zin} ${vraag}`, beeld: {scene: 'water', d, wat: zin.includes('reiger') ? 'vis' : 'steen', geheim: true}, samen: `Door breking lijkt alles onder water hoger te liggen. Het goede antwoord is: ${goed}.`, stappen: [
      keuze('Welke kant breekt het licht op als het uit het water komt?', af, [toe, af, door], r, {hint: 'Het licht gaat van water naar lucht. Het wordt sneller.', toon: {geheim: false}}), keuze(vraag, goed, fout, r, {hint})]};
  },
  grenshoek(nv, r) {
    const stof = kies(STOFFEN, r), n = STOF[stof].n, g = Math.round(grens(n)), t = r();
    if (t < .2) return {tag: 'grensvlak', prompt: `Licht gaat van lucht naar ${stof}. De hoek van inval is 70°. Kan al het licht terugkaatsen?`, beeld: {scene: 'vlak', van: 'lucht', naar: stof, i: 70, geheim: true}, samen: `Nee. Totale terugkaatsing kan alleen als het licht van een langzame naar een snelle stof gaat, zoals van ${stof} naar lucht.`, stappen: [
      keuze('Gaat het licht hier naar een snellere of een langzamere stof?', 'langzamere', ['snellere', 'langzamere'], r, {hint: `In ${stof} gaat licht langzamer dan in lucht.`}), keuze('Kan al het licht terugkaatsen?', 'nee', ['ja', 'nee'], r, {hint: 'Het licht breekt hier naar de normaal toe. Die straal past er altijd.', toon: {geheim: false, klaar: true}})]};
    const kan = [g - 15, g - 8, g + 6, g + 14, g + 22].filter(x => x > 5 && x < 80), i = kies(kan, r), tot = i > g;
    return {tag: 'grenshoek', prompt: `Licht gaat van ${stof} naar lucht. De grenshoek van ${stof} is ${g}°. De hoek van inval is ${i}°. Wat gebeurt er?`, beeld: {scene: 'vlak', van: stof, naar: 'lucht', i, geheim: true}, samen: tot ? `${i}° is groter dan ${g}°. Al het licht kaatst terug: totale terugkaatsing.` : `${i}° is kleiner dan ${g}°. Het licht breekt naar buiten. Een klein deel kaatst terug.`, stappen: [
      keuze('Vergelijk de hoek van inval met de grenshoek.', tot ? 'i is groter' : 'i is kleiner', ['i is groter', 'i is kleiner'], r, {hint: `Vergelijk ${i}° met ${g}°.`}), keuze('Wat gebeurt er met het licht?', tot ? 'alles kaatst terug' : 'het breekt naar buiten', ['alles kaatst terug', 'het breekt naar buiten'], r, {hint: 'Boven de grenshoek kan het licht er niet uit.', toon: {geheim: false, klaar: true}})]};
  },
  snellius(nv, r) {
    const stof = kies(STOFFEN, r), n = STOF[stof].n, i = kies([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70], r), s = Math.sin(i * G) / n, b = breek(i, 1, n);
    return {tag: `lucht naar ${stof}`, prompt: `Een lichtstraal gaat van lucht naar ${stof} (n = ${k(n)}). De hoek van inval is ${i}°. Bereken de hoek van breking.`, beeld: {scene: 'vlak', van: 'lucht', naar: stof, i, geheim: true}, samen: `sin r = sin ${i}°/${k(n)} = ${k(s)}. Dus r = ${k(b)}°.`, stappen: [
      getal('Bereken sin r.', s, '', `sin i / sin r = n, dus sin r = sin i / n = sin ${i}°/${k(n)}.`, {}, [[Math.sin(i * G) * n, 'Je hebt vermenigvuldigd. Deel door n.'], [Math.abs(Math.sin(i)) / n, 'Je rekenmachine staat op radialen. Zet hem op graden.']]),
      getal('Bereken r.', b, '°', 'Gebruik de knop sin⁻¹. Controleer: r is hier kleiner dan i.', {geheim: false, klaar: true}, [rad(b), [i / n, 'Deel niet de hoeken, maar de sinussen.']])]};
  },
  index(nv, r) {
    const stof = kies(STOFFEN, r), n = STOF[stof].n, i = kies([30, 35, 40, 45, 50, 55, 60, 65], r), b = +breek(i, 1, n).toFixed(1), x = Math.sin(i * G) / Math.sin(b * G);
    return {tag: 'onbekende stof', prompt: `Een lichtstraal gaat van lucht naar een onbekende stof. Je meet i = ${i}° en r = ${k(b)}°. Welke stof is het?`, beeld: {scene: 'vlak', van: 'lucht', naar: stof, i, onbekend: true, klaar: true}, samen: `n = sin ${i}°/sin ${k(b)}° = ${k(x)}. Dat past bij ${stof}.`, stappen: [
      getal('Bereken de brekingsindex.', x, '', 'n = sin i / sin r. De brekingsindex heeft geen eenheid.', {}, [[1 / x, 'Je hebt omgekeerd gedeeld.'], [i / b, 'Deel de sinussen, niet de hoeken.']]),
      keuze('Welke stof is het?', `${stof} (${k(n)})`, STOFFEN.map(q => `${q} (${k(STOF[q].n)})`), r, {hint: 'Kies de stof met de brekingsindex die het dichtst bij je antwoord ligt.', toon: {onbekend: false}})]};
  },
  uit(nv, r) {
    const stof = kies(STOFFEN, r), n = STOF[stof].n, i = kies([10, 12, 15, 18, 20, 22, 25, 30, 35, 40].filter(q => q < grens(n) - 1.5), r), s = n * Math.sin(i * G), b = breek(i, n, 1);
    return {tag: `${stof} naar lucht`, prompt: `Een lichtstraal gaat van ${stof} (n = ${k(n)}) naar lucht. De hoek van inval is ${i}°. Bereken de hoek van breking.`, beeld: {scene: 'vlak', van: stof, naar: 'lucht', i, geheim: true}, samen: `sin r = ${k(n)}·sin ${i}° = ${k(s)}. Dus r = ${k(b)}°.`, stappen: [
      keuze('Wat verwacht je?', 'r is groter dan i', ['r is groter dan i', 'r is kleiner dan i'], r, {hint: 'Het licht wordt sneller. Het breekt van de normaal af.'}),
      getal('Bereken sin r.', s, '', `Nu geldt sin i / sin r = 1/n. Dus sin r = n·sin i.`, {}, [[Math.sin(i * G) / n, 'Je hebt gedeeld door n. Dat geldt van lucht naar een stof. Hier is het omgekeerd.']]),
      getal('Bereken r.', b, '°', 'Gebruik de knop sin⁻¹.', {geheim: false, klaar: true}, [rad(b), [i * n, 'Vermenigvuldig de sinus, niet de hoek.']])]};
  },
  grensreken(nv, r) {
    const [naam, n] = kies([...STOFFEN.map(s => [s, STOF[s].n]), ['zwaar glas', 1.75], ['ijs', 1.31], ['saffier', 1.77]], r), g = grens(n), i = Math.round(g) + kies([-9, -5, 6, 12], r), bek = STOF[naam], tot = i > g;
    return {tag: 'grenshoek', prompt: `Licht gaat van ${naam} (n = ${k(n)}) naar lucht met een hoek van inval van ${i}°. Komt er licht naar buiten?`, beeld: {scene: 'vlak', van: bek ? naam : 'glas', naar: 'lucht', i, n1: n, naam1: naam, geheim: true}, samen: `sin g = 1/${k(n)}, dus g = ${k(g)}°. ${i}° is ${tot ? 'groter: al het licht kaatst terug' : 'kleiner: het licht breekt naar buiten'}.`, stappen: [
      getal('Bereken de grenshoek.', g, '°', `Bij de grenshoek is r = 90°. Dan is sin g = 1/n = 1/${k(n)}.`, {}, [rad(g), [1 / n, 'Dat is sin g. Gebruik nog sin⁻¹.']]),
      keuze('Komt er licht naar buiten?', tot ? 'nee, alles kaatst terug' : 'ja, het breekt naar buiten', ['ja, het breekt naar buiten', 'nee, alles kaatst terug'], r, {hint: 'Vergelijk i met de grenshoek.', toon: {geheim: false, klaar: true}})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
