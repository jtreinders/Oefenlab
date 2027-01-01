/* Luchtdruk – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/luchtdruk.test.mjs.
   Druk in hPa, tenzij de naam iets anders zegt. Hoogte in m. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', extra: 'rekenen met de hoogte van een vloeistofkolom'}];
export const vanaf = (nv, min) => nv === 'hv' || min !== 'hv';
const k = komma, rond = (x, n = 1) => Math.round(x / n) * n, hoofd = t => t.replace(/^./, q => q.toUpperCase());

/* ---------- lucht ---------- */
export const P0 = 1013;
/** Gemiddelde luchtdruk op hoogte h (standaardatmosfeer, tot 11 km). */
export const druk = h => P0 * (1 - h / 44330) ** 5.255;
/** Kookpunt van water bij druk p (formule van Antoine). */
export const kook = p => 1730.63 / (8.07131 - Math.log10(p * .750062)) - 233.426;
/** Vanaf 10 000 met een spatie. */
export const n0 = x => Math.abs(x) < 9999.5 ? String(Math.round(x)) : String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

/* ---------- vloeistofkolom ---------- */
export const G = {vmbo: 10, hv: 9.81};
export const STOF = {kwik: {naam: 'kwik', rho: 13600}, water: {naam: 'water', rho: 1000}};
/** Hoogte in m van een vloeistofkolom bij een drukverschil in hPa. */
export const kolom = (dp, stof, g = 9.81) => 100 * dp / (STOF[stof].rho * g);

/* ---------- over- en onderdruk ---------- */
/** Kracht in N door een drukverschil in hPa op A in cm². 100 hPa = 1 N/cm². */
export const kracht = (dp, A) => dp / 100 * A;
export const DING = {
  band: {naam: 'fietsband', De: 'In een fietsband', p: 4000}, pan: {naam: 'snelkookpan', De: 'In een snelkookpan', p: 1800}, ballon: {naam: 'ballon', De: 'In een ballon', p: 1040},
  zuig: {naam: 'stofzuiger', De: 'In een stofzuiger', p: 800}, koffie: {naam: 'vacuüm pak koffie', De: 'In een vacuüm pak koffie', p: 100}, pot: {naam: 'potje jam', De: 'In een dicht potje jam', p: 600}
};

/* ---------- weer ---------- */
/** Luchtdruk in de loop van drie dagen: hoog, dan een lagedrukgebied, dan weer stijgend. t in uren. */
export const verloop = t => 1013 + 13 * Math.cos((t - 4) / 60 * 2 * Math.PI) - 5 * Math.exp(-(((t - 34) / 9) ** 2));
export const weer = p => p >= 1020 ? 'zon' : p >= 1009 ? 'wissel' : 'regen';
export const WEERNAAM = {zon: 'vaak droog en rustig weer', wissel: 'wisselend weer', regen: 'vaak wolken, regen en wind'};

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/^kracht\|(Bereken|Reken) het drukverschil/, /\|Reken de druk om/, /\|Welke formule/];
export const LEVELS = [
  {id: 'overal', titel: 'Druk van alle kanten', ex: 'waarom voel je niets?', desc: 'Wat doet de lucht om je heen?'},
  {id: 'hoogte', titel: 'Hoger in de lucht', ex: 'op een berg', desc: 'Lees de luchtdruk af bij een hoogte.'},
  {id: 'barometer', titel: 'De barometer', ex: 'kwik omhoog, kwik omlaag', desc: 'Hoe meet je luchtdruk?'},
  {id: 'eenheid', titel: 'hPa, Pa, bar en N/cm²', ex: '1013 hPa = 101 300 Pa', desc: 'Reken luchtdruk om.'},
  {id: 'over', titel: 'Overdruk en onderdruk', ex: 'fietsband en stofzuiger', desc: 'Vergelijk de druk binnen en buiten.'},
  {id: 'kracht', titel: 'Hoe hard duwt de lucht?', ex: 'zuignap: F = p · A', desc: 'Reken met een drukverschil.'},
  {id: 'weer', titel: 'Hoge en lage druk bij het weer', ex: 'H en L op de weerkaart', desc: 'Voorspel wind en weer.'},
  {id: 'vloeistof', titel: 'Rekenen met een kolom', ex: 'p = ρ · g · h', desc: 'Hoe hoog komt kwik of water?', min: 'hv'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const PLEK = [['op de Vaalserberg', 320], ['in een skidorp', 1500], ['op een hoge pas in de Alpen', 2500], ['op de Mont Blanc', 4800], ['op de Kilimanjaro', 5900], ['op de Mount Everest', 8850], ['in een vliegtuig op grote hoogte, buiten de cabine', 10500]];
const MAKERS = {
  overal(nv, r) {
    const [v, goed, fout, hint, beeld, samen] = kies([
      ['De lucht drukt met 10 N op elke vierkante centimeter van je hand. Toch voel je dat niet. Waarom?', 'De lucht drukt van alle kanten even hard.', ['Lucht heeft geen massa.', 'Je huid houdt de lucht tegen.'], 'Kijk naar de pijlen aan alle kanten van het blikje. Bij je hand is dat net zo.', {scene: 'overal', binnen: 1}, 'Aan alle kanten is de druk even groot. De krachten heffen elkaar op.'],
      ['Uit een blikje wordt alle lucht gepompt. Wat gebeurt er?', 'De buitenlucht drukt het blikje in elkaar.', ['Het blikje zwelt op.', 'De onderdruk trekt het blikje naar binnen.'], 'Binnen botsen er geen deeltjes meer tegen de wand. Buiten nog wel.', {scene: 'overal', binnen: 0}, 'Een onderdruk trekt niet. De lucht buiten duwt.'],
      ['Waardoor ontstaat luchtdruk op een wand?', 'Luchtdeeltjes botsen steeds tegen de wand.', ['Luchtdeeltjes plakken aan de wand.', 'De wand zuigt luchtdeeltjes aan.'], 'Volg één deeltje in het beeld.', {scene: 'overal', binnen: 1}, 'Al die kleine botsingen samen geven een druk.'],
      ['Je drinkt met een rietje. Wat duwt het drinken omhoog?', 'de lucht die op het drinken in het glas drukt', ['jouw mond, die aan het drinken trekt', 'het rietje, dat het drinken optilt'], 'In je mond maak je de druk lager. Waar is de druk dan het grootst?', {scene: 'rietje', p: 1003}, 'Jij maakt de druk in je mond kleiner. De buitenlucht duwt het drinken omhoog.'],
      ['Waarom blijft een zuignap op een gladde tegel zitten?', 'De lucht buiten drukt hem tegen de tegel.', ['Onder de zuignap zit lijm.', 'De lucht onder de zuignap trekt aan het rubber.'], 'Onder de zuignap zit bijna geen lucht. Erbuiten wel.', {scene: 'zuignap', p: 200, A: 20, m: 2}, 'De druk buiten is groter dan de druk onder de zuignap.']], r);
    return {tag: 'luchtdruk', prompt: v, beeld, samen, stappen: [keuze('Kies de beste uitleg.', goed, fout, r, {hint})]};
  },
  hoogte(nv, r) {
    const [waar, h] = kies(PLEK, r), p = rond(druk(h), 10), t = r();
    if (t < .4) return {tag: 'aflezen', prompt: `Je staat ${waar} op ${n0(h)} m hoogte. Lees de luchtdruk af.`.replace('Je staat in een vliegtuig op grote hoogte, buiten de cabine op', 'Een vliegtuig vliegt op').replace('Lees de luchtdruk af.', h > 1e4 ? 'Lees de luchtdruk buiten af.' : 'Lees de luchtdruk af.'), beeld: {scene: 'hoogte', h, geheim: true}, samen: `Op ${n0(h)} m is de luchtdruk ongeveer ${n0(p)} hPa.`, stappen: [
      keuze('Is de druk hier hoger of lager dan aan zee?', 'lager', ['hoger', 'lager', 'even hoog'], r, {hint: 'Boven je hoofd zit nu minder lucht.'}),
      getal('Lees de luchtdruk af.', p, 'hPa', 'Ga vanaf de hoogte recht opzij naar de lijn. Ga dan recht omlaag.', {geheim: false}, [[P0, 'Dat is de druk aan zee.']], {tol: .07})]};
    if (t < .7) { const a = Math.floor(r() * 6), b = a + 1, [A, B] = [PLEK[a], PLEK[b]], hoog = r() < .5; return {tag: 'vergelijken', prompt: `Waar is de luchtdruk het ${hoog ? 'laagst' : 'hoogst'}: ${A[0]} (${n0(A[1])} m) of ${B[0]} (${n0(B[1])} m)?`, beeld: {scene: 'hoogte', h: hoog ? B[1] : A[1], geheim: true}, samen: `Hoe hoger je komt, hoe minder lucht er boven je zit. De druk is ${hoog ? 'het laagst' : 'het hoogst'} ${hoog ? B[0] : A[0]}.`, stappen: [keuze(`Waar is de druk het ${hoog ? 'laagst' : 'hoogst'}?`, hoog ? B[0] : A[0], [A[0], B[0]], r, {hint: 'Hoe hoger, hoe lager de luchtdruk.', toon: {geheim: false}})]}; }
    const [v, goed, fout, hint] = kies([['Je neemt een dichte zak chips mee een hoge berg op. Wat gebeurt er met de zak?', 'Hij gaat bol staan.', ['Hij wordt platter.', 'Er verandert niets.'], 'De druk in de zak blijft bijna gelijk. De druk buiten wordt kleiner.'], ['Waarom kookt water op een hoge berg al onder de 100 °C?', 'De luchtdruk is daar lager, dus dampbellen ontstaan makkelijker.', ['Het is daar kouder, dus water kookt sneller.', 'Er zit daar minder water in de pan.'], 'De lucht drukt op het water en houdt dampbellen tegen.'], ['Waarom doen je oren soms pijn als een vliegtuig daalt?', 'De druk buiten stijgt en duwt je trommelvlies naar binnen.', ['De lucht wordt daar te droog.', 'Het vliegtuig maakt dan meer lawaai.'], 'Lager in de lucht is de druk groter.']], r);
    return {tag: 'gevolgen', prompt: v, beeld: {scene: 'hoogte', h: 4800, zak: true}, samen: goed, stappen: [keuze('Kies het goede antwoord.', goed, fout, r, {hint})]};
  },
  barometer(nv, r) {
    const p = kies([980, 990, 1000, 1010, 1020, 1030, 1040], r), t = r(), h = 1000 * kolom(p, 'kwik');
    if (t < .4) return {tag: 'kwikbarometer', prompt: `Dit is een kwikbarometer. Lees de hoogte van het kwik af in millimeter.`, beeld: {scene: 'kwik', p, geheim: true}, samen: `Het kwik staat op ${Math.round(h)} mm. Dat hoort bij ${n0(p)} hPa.`, stappen: [
      getal('Hoe hoog staat het kwik?', Math.round(h), 'mm', 'Meet vanaf het kwik in de bak. Elk streepje is 5 mm.', {geheim: false}, [], {tol: .006}),
      keuze('Is de luchtdruk hoger of lager dan gemiddeld (760 mm)?', h > 760 ? 'hoger' : 'lager', ['hoger', 'lager'], r, {hint: 'Een hogere kolom hoort bij een hogere luchtdruk.'})]};
    if (t < .7) { const op = r() < .5; return {tag: 'verandering', prompt: `De luchtdruk ${op ? 'stijgt' : 'daalt'}. Wat gebeurt er met het kwik in de buis?`, beeld: {scene: 'kwik', p: op ? 990 : 1030, geheim: true}, samen: `De lucht drukt ${op ? 'harder' : 'minder hard'} op het kwik in de bak. Het kwik in de buis ${op ? 'stijgt' : 'daalt'}.`, stappen: [
      keuze('Wat doet de lucht op het kwik in de bak?', op ? 'die drukt harder' : 'die drukt minder hard', ['die drukt harder', 'die drukt minder hard'], r, {hint: 'Luchtdruk is de druk van de lucht op het kwik.'}), keuze('Wat doet het kwik in de buis?', op ? 'het stijgt' : 'het daalt', ['het stijgt', 'het daalt', 'het blijft staan'], r, {hint: 'Harder duwen in de bak duwt het kwik verder omhoog.', toon: {p: op ? 1030 : 990, geheim: false}})]}; }
    const [v, goed, fout, hint, beeld] = kies([
      ['Wat zit er boven het kwik in de buis?', 'bijna niets: vacuüm', ['gewone lucht', 'water'], 'De buis was eerst helemaal vol met kwik.', {scene: 'kwik', p: 1013}],
      ['Waarom gebruik je geen water in zo’n barometer?', 'De buis moet dan ruim 10 meter lang zijn.', ['Water is te zwaar.', 'Water voelt geen luchtdruk.'], 'Kwik heeft een 13,6 keer zo grote dichtheid als water.', {scene: 'kwik', p: 1013, stof: 'water'}],
      ['Wat gebeurt er met het doosje in een doosbarometer als de luchtdruk stijgt?', 'Het wordt verder ingedrukt.', ['Het zet uit.', 'Het loopt vol met lucht.'], 'In het doosje zit bijna geen lucht. De lucht erbuiten duwt.', {scene: 'doos', p: 1030}]], r);
    return {tag: 'zo werkt het', prompt: v, beeld, samen: hoofd(goed).replace(/\.?$/, '.'), stappen: [keuze('Kies het goede antwoord.', goed, fout, r, {hint})]};
  },
  eenheid(nv, r) {
    const p = kies([980, 995, 1000, 1013, 1020, 1035], r), t = r(), B = {scene: 'doos', p};
    if (t < .35) return {tag: 'naar pascal', prompt: `De barometer wijst ${n0(p)} hPa aan. Hoeveel pascal is dat?`, beeld: B, samen: `${n0(p)} · 100 = ${n0(p * 100)} Pa.`, stappen: [getal('Reken om.', p * 100, 'Pa', 'Hecto betekent honderd. 1 hPa = 100 Pa.', {}, [[p / 100, 'Je hebt gedeeld. Een kleinere eenheid geeft een groter getal.'], [p * 1000, '1 hPa is 100 Pa, niet 1000 Pa.']], {tol: .001})]};
    if (t < .7) return {tag: 'naar N/cm²', prompt: `De luchtdruk is ${n0(p)} hPa. Hoeveel newton drukt er op elke vierkante centimeter?`, beeld: B, samen: `${n0(p)}/100 = ${k(p / 100)} N/cm².`, stappen: [getal('Reken om naar N/cm².', p / 100, 'N/cm²', '100 hPa = 1 N/cm².', {}, [[p * 100, 'Dat is in pascal.'], [p / 1000, 'Dat is in bar.']], {tol: .006})]};
    const b = kies([2, 2.5, 4, 6, 8], r); return {tag: 'naar hPa', prompt: `In een band is de druk ${k(b)} bar. Hoeveel hectopascal is dat?`, beeld: {scene: 'meter', p: b * 1000, geheim: true}, samen: `${k(b)} · 1000 = ${n0(b * 1000)} hPa.`, stappen: [getal('Reken om.', b * 1000, 'hPa', '1 bar = 1000 hPa.', {geheim: false}, [[b * 100, '1 bar is 1000 hPa.'], [b * 1e5, 'Dat is in pascal.']], {tol: .001})]};
  },
  over(nv, r) {
    const id = kies(Object.keys(DING), r), D = DING[id], op = D.p > 1000, v = Math.abs(D.p - 1000);
    return {tag: D.naam, prompt: `${D.De} is de druk ${n0(D.p)} hPa. De lucht buiten heeft een druk van 1000 hPa. Is er binnen overdruk of onderdruk, en hoe groot is die?`, beeld: {scene: 'meter', p: D.p, buiten: 1000, geheim: true}, samen: `Binnen is ${op ? 'overdruk' : 'onderdruk'}: het verschil is ${n0(v)} hPa.`, stappen: [
      keuze('Waar is de druk het grootst?', op ? 'binnen' : 'buiten', ['binnen', 'buiten'], r, {hint: 'Vergelijk de twee getallen.'}), keuze('Hoe heet dat?', op ? 'overdruk' : 'onderdruk', ['overdruk', 'onderdruk'], r, {hint: 'Overdruk: binnen meer dan buiten. Onderdruk: binnen minder dan buiten.'}),
      getal('Hoe groot is het verschil?', v, 'hPa', 'Trek de twee drukken van elkaar af.', {geheim: false}, [[D.p, 'Dat is de druk binnen. Vergelijk met buiten.'], [D.p + 1000, 'Je hebt opgeteld. Zoek het verschil.']])]};
  },
  kracht(nv, r) {
    const A = kies([10, 20, 25, 30, 50], r), p = kies([100, 200, 400, 500], r), dp = 1000 - p, F = kracht(dp, A), g = 10, m = Math.floor(F / g);
    if (r() < .6) return {tag: 'zuignap', prompt: `Een zuignap hangt aan het plafond. Onder het rubber is de druk ${n0(p)} hPa, buiten is het 1000 hPa. De zuignap heeft een oppervlakte van ${A} cm². Bereken de kracht waarmee de lucht hem omhoog drukt.`, beeld: {scene: 'zuignap', p, A, m: 0, geheim: true}, samen: `F = ${k(dp / 100)} · ${A} = ${k(F)} N. Daar kun je hoogstens ${k(F / g)} kg aan hangen.`, stappen: [
      getal('Bereken het drukverschil.', dp, 'hPa', 'Trek de druk onder het rubber af van de druk buiten.', {}, [[1000 + p, 'Je hebt opgeteld. Zoek het verschil.']]),
      getal('Reken het drukverschil om naar N/cm².', dp / 100, 'N/cm²', '100 hPa = 1 N/cm².', {}, [[dp * 100, 'Dat is in pascal.']]),
      getal('Bereken de kracht.', F, 'N', 'F = p · A. Neem voor p het drukverschil.', {geheim: false}, [[10 * A, 'Gebruik het drukverschil, niet de hele luchtdruk.'], [dp / 100 / A, 'Vermenigvuldig met de oppervlakte.']]) ]};
    const B = kies([40, 50, 60], r), q = kies([500, 600, 700, 800], r), d = 1000 - q; return {tag: 'potje jam', prompt: `In een dicht potje jam is de druk ${q} hPa. Buiten is de druk 1000 hPa. Het deksel is ${B} cm². Met welke kracht drukt de lucht het deksel aan?`, beeld: {scene: 'meter', p: q, buiten: 1000}, samen: `F = ${k(d / 100)} · ${B} = ${k(d / 100 * B)} N. Daarom gaat een nieuw potje zo moeilijk open.`, stappen: [
      getal('Bereken het drukverschil in N/cm².', d / 100, 'N/cm²', 'Trek af en deel daarna door 100.', {}, [[d, 'Dat is in hPa. Reken om naar N/cm².']]), getal('Bereken de kracht op het deksel.', d / 100 * B, 'N', 'F = p · A', {}, [[10 * B, 'Gebruik het drukverschil.']])]};
  },
  weer(nv, r) {
    const t = r(); if (t < .4) { const L = r() < .5; return {tag: L ? 'lagedrukgebied' : 'hogedrukgebied', prompt: `Boven Nederland ligt een ${L ? 'lage' : 'hoge'}drukgebied. Volg de lucht. Welk weer hoort daarbij?`, beeld: {scene: 'doorsnee', wijs: L ? 'L' : 'H'}, samen: L ? 'De lucht stijgt en koelt af. Er ontstaan wolken en vaak regen.' : 'De lucht daalt en wordt warmer. Wolken lossen op. Het is vaak droog.', stappen: [
      keuze('Wat doet de lucht hier?', L ? 'die stijgt' : 'die daalt', ['die stijgt', 'die daalt'], r, {hint: 'Kijk naar de bewegende stippen.'}), keuze('Wat gebeurt er met de temperatuur van die lucht?', L ? 'die daalt' : 'die stijgt', ['die daalt', 'die stijgt'], r, {hint: 'Lucht die uitzet, koelt af. Lucht die wordt samengeperst, wordt warmer.'}), keuze('Welk weer past daarbij?', L ? 'wolken en vaak regen' : 'vaak droog en zonnig', ['wolken en vaak regen', 'vaak droog en zonnig'], r, {hint: 'In koude lucht wordt waterdamp druppels.'})]}; }
    if (t < .7) { const op = r() < .5; return {tag: 'barometer thuis', prompt: `De barometer in de gang ${op ? 'stijgt van 1000 naar 1025' : 'daalt van 1022 naar 998'} hPa. Wat voor weer verwacht je?`, beeld: {scene: 'doos', p: op ? 1025 : 998, was: op ? 1000 : 1022}, samen: op ? 'Er komt een hogedrukgebied aan. Het wordt waarschijnlijk droger en rustiger.' : 'Er komt een lagedrukgebied aan. Er is meer kans op wolken, regen en wind.', stappen: [keuze('Wat komt eraan?', op ? 'een hogedrukgebied' : 'een lagedrukgebied', ['een hogedrukgebied', 'een lagedrukgebied'], r, {hint: 'Een dalende barometer betekent: de luchtdruk wordt lager.'}), keuze('Welk weer verwacht je?', op ? 'droger en rustiger' : 'meer kans op regen en wind', ['droger en rustiger', 'meer kans op regen en wind'], r, {hint: 'Bij lage druk stijgt de lucht. Dan ontstaan wolken.'})]}; }
    const [v, goed, fout, hint, beeld] = kies([
      ['Tussen welke gebieden waait de wind bij de grond?', 'van hoge druk naar lage druk', ['van lage druk naar hoge druk', 'van warm naar droog'], 'Lucht gaat van veel druk naar weinig druk.', {scene: 'kaart', d: 40}],
      ['Op de weerkaart liggen de isobaren dicht bij elkaar. Wat betekent dat?', 'Het waait hard.', ['Het is windstil.', 'Het is erg warm.'], 'Over een korte afstand is het drukverschil dan groot.', {scene: 'kaart', d: 22}],
      ['Wat verbindt een isobaar op een weerkaart?', 'plaatsen met dezelfde luchtdruk', ['plaatsen met dezelfde temperatuur', 'plaatsen met evenveel regen'], 'Kijk naar het getal bij een lijn.', {scene: 'kaart', d: 32}],
      ['Hoe draait de lucht in Nederland om een lagedrukgebied?', 'tegen de wijzers van de klok in', ['met de wijzers van de klok mee', 'recht naar het midden'], 'Volg de stippen rond de L.', {scene: 'kaart', d: 32}]], r);
    return {tag: 'weerkaart', prompt: v, beeld, samen: hoofd(goed).replace(/\.?$/, '.'), stappen: [keuze('Kies het goede antwoord.', goed, fout, r, {hint})]};
  },
  vloeistof(nv, r) {
    const st = kies(['kwik', 'water'], r), rho = STOF[st].rho, w = st === 'kwik';
    if (r() < .5) { const p = kies([950, 980, 1000, 1013, 1040], r), h = 100 * p / (rho * 9.81); return {tag: `barometer met ${st}`, prompt: `De luchtdruk is ${n0(p)} hPa. De dichtheid van ${st} is ${w ? '13,6·10³' : '1,00·10³'} kg/m³. Bereken hoe hoog het ${st} in een barometer komt.`, beeld: {scene: 'kwik', p, stof: st, geheim: true}, samen: `h = p/(ρ·g) = ${k(p / 10)}·10³/(${w ? '13,6' : '1,00'}·10³ · 9,81) = ${k(h)} m.`, stappen: [
      getal('Reken de druk om naar pascal.', p * 100, 'Pa', '1 hPa = 100 Pa.', {}, [[p * 1000, '1 hPa is 100 Pa.']], {tol: .001}), getal(`Bereken de hoogte van het ${st}.`, h, 'm', 'p = ρ · g · h, dus h = p/(ρ · g).', {geheim: false}, [[1 / h, 'Je hebt omgekeerd gedeeld.'], [h * 9.81, 'Deel ook door g.'], [h / 100, 'Gebruik de druk in pascal.']])]}; }
    const hh = w ? kies([.2, .3, .5], r) : kies([.5, 1, 2, 5, 8], r), q = rho * 9.81 * hh; return {tag: 'opzuigen', prompt: `Je zuigt ${st} op in een buis tot ${k(hh)} m boven het oppervlak. De dichtheid is ${w ? '13,6·10³' : '1,00·10³'} kg/m³. Hoeveel lager moet de druk bovenin de buis zijn dan de luchtdruk buiten?`, beeld: {scene: 'kwik', p: 1013, stof: st, top: 1013 - q / 100, geheim: true}, samen: `Δp = ρ·g·h = ${k(q / 1000)} kPa.`, stappen: [
      keuze('Welke formule gebruik je?', 'Δp = ρ · g · h', ['Δp = ρ · h/g', 'Δp = h/(ρ · g)'], r, {hint: 'Een hogere kolom en een grotere dichtheid vragen allebei een groter drukverschil.'}), getal('Bereken het drukverschil.', q / 1000, 'kPa', 'Je vindt pascal. Deel door 1000 voor kPa.', {geheim: false}, [[q, 'Dat is in pascal. Reken om naar kPa.'], [q / 9810, 'Vermenigvuldig ook met g.']])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
