// Weer en klimaat — vragen voor het tabblad Oefenen (leerpad met de gedeelde aardrijkskunde-oefenmotor).
// Geen DOM. Rekenvragen gebruiken de schoolvuistregels uit kern/eenheden.mjs; vergelijkvragen lezen de uitkomst
// van de rekenkern (simuleer), zodat Oefenen hetzelfde zegt als Vrij proberen.
// Vraagsoorten (zie ../../site/aardrijkskunde/oefenmotor.js):
//   keuze: {id, v, goed, fout:[[optie, feedback]], uitleg, hint, ld}
//   getal: {id, soort:'getal', v, antwoord, eenheid, marge, fouten:[[waarde, feedback]], uitleg, hint, ld}
// ld = leerdoel uit de Toetslab-bank weer-en-klimaat (afkoelen, regenschaduw, kringloop, landschap, klimaat).
import {VUISTREGEL} from '../kern/eenheden.mjs';
import {simuleer} from '../kern/pakketje.mjs';
import {LOCATIES} from '../klimaatlocaties.mjs';

const getal = n => n.toLocaleString('nl-NL', {maximumFractionDigits: 2}).replace('-', '−');
// Absolute marge voor temperaturen: de oefenmotor rekent met een relatieve marge.
const marge = (antwoord, absoluut = 0.2) => Math.abs(antwoord) < 1e-9 ? 0 : absoluut / Math.abs(antwoord);

// Kies met een eigen toevalsbron, zodat tests reproduceerbaar zijn.
export function maakToeval(zaad = Date.now()) {
  let s = (zaad >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
const kies = (lijst, r) => lijst[Math.floor(r() * lijst.length)];

// ---------- 1. Stijgende lucht koelt af en condenseert ----------
function droogStijgen(r) {
  for (;;) {
    const t0 = kies([12, 14, 16, 18, 20, 22, 25, 28], r), h = kies([300, 400, 600, 700, 800, 900, 1200], r);
    const antwoord = t0 - h / 100 * VUISTREGEL.droog;
    if (antwoord === 0) continue;
    return {id: `afk-droog-${t0}-${h}`, ld: 'afkoelen', soort: 'getal', eenheid: '°C', antwoord, marge: marge(antwoord),
      v: `Lucht zonder wolk stijgt van zeeniveau naar ${getal(h)} m. Beneden is de lucht ${t0} °C. Hoe warm is de lucht op ${getal(h)} m?`,
      hint: `Lucht zonder wolk koelt ${getal(VUISTREGEL.droog)} °C af per 100 m stijgen. Hoeveel keer 100 m stijgt de lucht?`,
      fouten: [[t0 + h / 100, 'Je telde de afkoeling op. Stijgende lucht wordt kouder, niet warmer.'],
        [t0 - h / 100 * VUISTREGEL.nat, `Je gebruikte ${getal(VUISTREGEL.nat)} °C per 100 m. Dat geldt alleen in een wolk. Hier is nog geen wolk.`],
        [t0 - h / 10, 'Je rekende met 1 °C per 10 m. Het is 1 °C per 100 m.']],
      uitleg: `${getal(h)} m is ${getal(h / 100)} × 100 m. De lucht koelt ${getal(h / 100)} °C af: ${t0} − ${getal(h / 100)} = ${getal(antwoord)} °C.`};
  }
}
function wolkenbasis(r) {
  const t = kies([16, 18, 20, 22, 24], r), verschil = kies([4, 6, 10, 12], r), td = t - verschil;
  if (td === verschil) return wolkenbasis(r);
  const antwoord = verschil * VUISTREGEL.wolkenbasis;
  return {id: `afk-basis-${t}-${td}`, ld: 'afkoelen', soort: 'getal', eenheid: 'm', antwoord, marge: 0.01,
    v: `Bij de grond is de lucht ${t} °C. Het dauwpunt is ${td} °C. Op welke hoogte begint de wolk ongeveer?`,
    hint: `Het verschil tussen temperatuur en dauwpunt is ${verschil} °C. Per 1 °C verschil ligt de wolk ${VUISTREGEL.wolkenbasis} m hoger.`,
    fouten: [[verschil * 100, `Je rekende met 100 m per °C. Gebruik ${VUISTREGEL.wolkenbasis} m per °C: het dauwpunt daalt zelf ook een beetje mee.`],
      [td * VUISTREGEL.wolkenbasis, 'Je gebruikte het dauwpunt zelf. Gebruik het verschil tussen temperatuur en dauwpunt.']],
    uitleg: `${verschil} °C verschil × ${VUISTREGEL.wolkenbasis} m = ${getal(antwoord)} m. Daar is de lucht verzadigd en condenseert de waterdamp.`};
}
// Vergelijking uit het model: bij welke luchtvochtigheid begint de wolk lager?
function vochtVergelijken(r) {
  const [laag, hoog] = kies([[50, 80], [60, 90], [55, 85], [65, 95]], r);
  const a = simuleer({rv: laag, berghoogte: 3000}).samenvatting.wolkenbasis, b = simuleer({rv: hoog, berghoogte: 3000}).samenvatting.wolkenbasis;
  const lager = b !== null && (a === null || b < a);
  const goed = lager ? `Bij ${hoog} %: de wolk begint lager` : `Bij ${laag} %: de wolk begint lager`;
  const fout = lager ? `Bij ${laag} %: de wolk begint lager` : `Bij ${hoog} %: de wolk begint lager`;
  return {id: `afk-vocht-${laag}-${hoog}`, ld: 'afkoelen',
    v: `Twee keer stroomt lucht van 15 °C van zee tegen een berg op. De ene keer is de luchtvochtigheid ${laag} %, de andere keer ${hoog} %. Wat zegt het model?`,
    goed, fout: [[fout, 'Drogere lucht moet verder afkoelen voordat ze verzadigd is. Dan moet ze dus hoger stijgen.'],
      ['Er is geen verschil: de wolk begint altijd op dezelfde hoogte', 'De hoogte van de wolk hangt af van hoeveel waterdamp er in de lucht zit.']],
    hint: 'Vochtige lucht is sneller verzadigd. Hoe ver moet de lucht dan afkoelen?',
    uitleg: `Lucht met ${hoog} % vocht is bijna verzadigd. Ze hoeft maar een beetje af te koelen. De wolk begint daardoor lager.`};
}
const AFKOELEN_VAST = [
  {id: 'afk-wolk', ld: 'afkoelen', v: 'Waaruit bestaat een wolk?', goed: 'Uit heel kleine waterdruppeltjes of ijskristallen',
    fout: [['Uit waterdamp', 'Waterdamp is een gas. Dat zie je niet. Een wolk zie je wel: dat zijn druppeltjes.'],
      ['Uit rook en stof', 'Stofjes helpen wel bij het vormen van druppels, maar de wolk zelf is water.']],
    hint: 'Kun je waterdamp zien?', uitleg: 'Waterdamp is onzichtbaar. Als waterdamp condenseert, ontstaan heel kleine druppeltjes. Samen vormen die een wolk.'},
  {id: 'afk-condens', ld: 'afkoelen', v: 'Wat betekent condenseren?', goed: 'Waterdamp wordt vloeibaar water',
    fout: [['Vloeibaar water wordt waterdamp', 'Dat is verdampen: het omgekeerde.'],
      ['Water wordt ijs', 'Dat is bevriezen. Bij condenseren gaat het om waterdamp, een gas.']],
    hint: 'Condensatie gebeurt als lucht afkoelt.', uitleg: 'Bij condenseren wordt een gas vloeibaar. In koude lucht wordt waterdamp weer water.'},
  {id: 'afk-waarom', ld: 'afkoelen', v: 'Waarom ontstaat een wolk vaak waar lucht stijgt?', goed: 'Stijgende lucht koelt af, dan condenseert de waterdamp',
    fout: [['Stijgende lucht warmt op, dan verdampt er meer water', 'Je haalt stijgen en dalen door elkaar. Stijgende lucht koelt af.'],
      ['Hoog in de lucht is meer waterdamp dan bij de grond', 'De waterdamp komt van beneden. Het verschil is de temperatuur.']],
    hint: 'Wat gebeurt er met de temperatuur als lucht stijgt?', uitleg: 'Lucht die stijgt, zet uit en koelt af. In koude lucht past minder waterdamp. De rest condenseert tot druppeltjes.'},
  {id: 'afk-dalen', ld: 'afkoelen', v: 'Lucht daalt van een berg af. Wat gebeurt er met de lucht?', goed: 'De lucht wordt warmer en droger',
    fout: [['De lucht wordt kouder', 'Je haalt stijgen en dalen door elkaar. Dalende lucht wordt warmer.'],
      ['Er ontstaan nieuwe wolken', 'In warmer wordende lucht verdampen wolkendruppels juist.']],
    hint: 'Dalen is het omgekeerde van stijgen.', uitleg: 'Dalende lucht wordt samengedrukt en warmer. Warme lucht kan meer waterdamp bevatten: het voelt droger en wolken lossen op.'},
  {id: 'afk-wolkgradient', ld: 'afkoelen', v: 'Lucht stijgt in een wolk. Waarom koelt ze daar langzamer af dan zonder wolk?', goed: 'Bij condenseren komt warmte vrij',
    fout: [['In een wolk is de zon sterker', 'Het verschil zit in de lucht zelf, niet in de zon.'],
      ['In een wolk stijgt de lucht niet meer', 'De lucht stijgt wel door. Ze koelt alleen langzamer af.']],
    hint: 'Verdampen kost warmte. Wat gebeurt er bij het omgekeerde?', uitleg: `Bij condenseren komt warmte vrij. Daardoor koelt lucht in een wolk ongeveer ${getal(VUISTREGEL.nat)} °C per 100 m af, in plaats van ${getal(VUISTREGEL.droog)} °C.`}
];

// ---------- 2. Loef en lij, föhn ----------
function fohnTop(r) {
  const t0 = kies([12, 14, 16, 18, 20], r), basis = kies([400, 600, 800, 1000], r), top = kies([1600, 2000, 2400, 2800], r);
  const opBasis = t0 - basis / 100 * VUISTREGEL.droog, antwoord = opBasis - (top - basis) / 100 * VUISTREGEL.nat;
  if (antwoord === 0) return fohnTop(r);
  return {id: `fohn-top-${t0}-${basis}-${top}`, ld: 'regenschaduw', soort: 'getal', eenheid: '°C', antwoord, marge: marge(antwoord),
    v: `Lucht van ${t0} °C stroomt van zee tegen een berg van ${getal(top)} m op. Op ${getal(basis)} m begint een wolk. Hoe warm is de lucht op de top?`,
    hint: `Tot ${getal(basis)} m: ${getal(VUISTREGEL.droog)} °C per 100 m. In de wolk, van ${getal(basis)} m tot ${getal(top)} m: ${getal(VUISTREGEL.nat)} °C per 100 m.`,
    fouten: [[t0 - top / 100 * VUISTREGEL.droog, `Je rekende de hele weg met ${getal(VUISTREGEL.droog)} °C per 100 m. In de wolk koelt de lucht maar ${getal(VUISTREGEL.nat)} °C per 100 m af.`],
      [t0 - top / 100 * VUISTREGEL.nat, `Je rekende de hele weg met ${getal(VUISTREGEL.nat)} °C per 100 m. Onder de wolk is dat ${getal(VUISTREGEL.droog)} °C per 100 m.`]],
    uitleg: `Tot de wolk: ${t0} − ${getal(basis / 100)} = ${getal(opBasis)} °C. In de wolk nog ${getal((top - basis) / 100)} × ${getal(VUISTREGEL.nat)} = ${getal((top - basis) / 100 * VUISTREGEL.nat)} °C eraf: ${getal(antwoord)} °C.`};
}
function fohnLij(r) {
  const top = kies([1500, 2000, 2500, 3000], r), tTop = kies([-4, -2, 2, 3, 4, 5], r);
  const antwoord = tTop + top / 100 * VUISTREGEL.droog;
  return {id: `fohn-lij-${top}-${tTop}`, ld: 'regenschaduw', soort: 'getal', eenheid: '°C', antwoord, marge: marge(antwoord),
    v: `Op de top van een berg van ${getal(top)} m is de lucht ${getal(tTop)} °C. Het water is eruit geregend: er is geen wolk meer. De lucht daalt aan de lijzijde tot zeeniveau. Hoe warm is de lucht beneden?`,
    hint: `Dalende lucht zonder wolk warmt ${getal(VUISTREGEL.droog)} °C op per 100 m.`,
    fouten: [[tTop + top / 100 * VUISTREGEL.nat, `Je rekende met ${getal(VUISTREGEL.nat)} °C per 100 m. Er is geen wolk meer, dus de lucht warmt ${getal(VUISTREGEL.droog)} °C per 100 m op.`],
      [tTop - top / 100, 'Je haalt dalen en stijgen door elkaar. Dalende lucht wordt warmer.']],
    uitleg: `De lucht daalt ${getal(top / 100)} × 100 m en warmt ${getal(top / 100)} °C op: ${getal(tTop)} + ${getal(top / 100)} = ${getal(antwoord)} °C. Deze warme, droge valwind heet föhn.`};
}
// Uit het model: waar valt meer regen, en wat doet een hogere berg?
function modelKant(r) {
  const wind = kies(['aanlandig', 'aflandig'], r), berg = kies([1500, 2000, 3000], r);
  const s = simuleer({berghoogte: berg, wind, rv: wind === 'aanlandig' ? 85 : 80, rvLand: 80}).samenvatting;
  const loefMeer = s.regenLoef > s.regenLij;
  const loef = wind === 'aanlandig' ? 'Aan de kant van de zee' : 'Aan de landkant';
  const lij = wind === 'aanlandig' ? 'Aan de landkant, achter de berg' : 'Aan de kant van de zee, achter de berg';
  return {id: `fohn-kant-${wind}-${berg}`, ld: 'regenschaduw',
    v: `De wind waait ${wind === 'aanlandig' ? 'van zee naar land' : 'van land naar zee'} over een berg van ${getal(berg)} m. De lucht is vochtig. Waar valt volgens het model de meeste regen?`,
    goed: loefMeer ? loef : lij,
    fout: [[loefMeer ? lij : loef, 'Je kiest de verkeerde kant. De regen valt aan de kant waar de wind vandaan komt: de loefzijde. Achter de berg daalt de lucht.'],
      ['Aan beide kanten evenveel', 'Aan de loefzijde stijgt de lucht en aan de lijzijde daalt ze. Dat geeft een groot verschil.']],
    hint: 'Waar stijgt de lucht tegen de berg op?',
    uitleg: 'Aan de loefzijde stijgt de lucht en regent het. Aan de lijzijde daalt de lucht: daar ligt de regenschaduw.'};
}
function modelHoogte(r) {
  const [laag, hoog] = kies([[1000, 2500], [1500, 3000], [800, 2000]], r);
  const a = simuleer({berghoogte: laag, rv: 85}).samenvatting.regenLoef, b = simuleer({berghoogte: hoog, rv: 85}).samenvatting.regenLoef;
  const meer = b > a;
  return {id: `fohn-hoog-${laag}-${hoog}`, ld: 'regenschaduw',
    v: `Je maakt de berg hoger: van ${getal(laag)} m naar ${getal(hoog)} m. De lucht van zee is vochtig. Wat zegt het model over de regen aan de loefzijde?`,
    goed: meer ? 'Er valt meer regen' : 'Er valt minder regen',
    fout: [[meer ? 'Er valt minder regen' : 'Er valt meer regen', 'Bij een hogere berg moet de lucht verder stijgen. Ze koelt verder af.'],
      ['Er verandert niets', 'De hoogte van de berg bepaalt hoe ver de lucht afkoelt.']],
    hint: 'Hoe ver koelt de lucht af als ze hoger moet stijgen?',
    uitleg: 'De lucht stijgt hoger en koelt verder af. Er condenseert meer waterdamp, dus er valt meer regen aan de loefzijde. Achter de berg is het dan droger.'};
}
const LOEF_VAST = [
  {id: 'fohn-loef', ld: 'regenschaduw', v: 'Wat is de loefzijde van een berg?', goed: 'De kant waar de wind vandaan komt',
    fout: [['De kant waar de wind naartoe gaat', 'Dat is de lijzijde: daar ligt de regenschaduw.'], ['De hoogste kant van de berg', 'Loef en lij gaan over de wind, niet over de hoogte.']],
    hint: 'Loef = de wind loopt tegen de berg op.', uitleg: 'Aan de loefzijde stroomt de lucht tegen de berg op. Aan de lijzijde daalt ze weer.'},
  {id: 'fohn-droog', ld: 'regenschaduw', v: 'Waarom is het achter een berg vaak droog?', goed: 'De lucht is al uitgeregend en warmt op bij het dalen',
    fout: [['De berg houdt alle lucht tegen', 'De lucht gaat wel over de berg. Alleen het vocht is er al uit.'], ['Achter de berg schijnt de zon niet', 'Het gaat om de lucht die daalt, niet om de zon.']],
    hint: 'Volg de lucht over de top en weer naar beneden.', uitleg: 'Aan de loefzijde is veel vocht als regen gevallen. Bij het dalen warmt de lucht op. Daardoor ontstaan er geen nieuwe wolken: dat is de regenschaduw.'},
  {id: 'fohn-warm', ld: 'regenschaduw', v: 'Waarom is de lucht na de berg warmer dan op dezelfde hoogte vóór de berg?', goed: 'Ze koelde in de wolk langzaam af, maar warmt bij het dalen snel op',
    fout: [['De berg geeft warmte af aan de lucht', 'De warmte komt uit de lucht zelf: bij condensatie komt warmte vrij.'], ['Achter de berg is het altijd zomer', 'Het verschil ontstaat door stijgen met wolk en dalen zonder wolk.']],
    hint: `Vergelijk ${getal(VUISTREGEL.nat)} °C per 100 m in de wolk met ${getal(VUISTREGEL.droog)} °C per 100 m zonder wolk.`, uitleg: 'Omhoog in de wolk koelt de lucht af met ongeveer 0,5 °C per 100 m. Omlaag zonder wolk warmt ze op met 1 °C per 100 m. Beneden is ze warmer en droger: föhn.'}
];

// ---------- 3. Waterkringloop ----------
const PROCESSEN = [
  ['Verdamping', 'Water uit de zee wordt onzichtbare waterdamp.'],
  ['Transpiratie', 'Planten geven via hun bladeren waterdamp af.'],
  ['Condensatie', 'Waterdamp wordt in koude lucht weer kleine druppeltjes.'],
  ['Neerslag', 'Druppels worden groot en zwaar en vallen als regen of sneeuw.'],
  ['Infiltratie', 'Regenwater zakt de bodem in.'],
  ['Afstroming', 'Regenwater stroomt over de grond naar een rivier.'],
  ['Grondwaterstroming', 'Water stroomt langzaam door de ondergrond naar een rivier of de zee.']
];
const VERWARRING = {Verdamping: 'Transpiratie', Transpiratie: 'Verdamping', Condensatie: 'Verdamping', Neerslag: 'Condensatie',
  Infiltratie: 'Afstroming', Afstroming: 'Infiltratie', Grondwaterstroming: 'Infiltratie'};
const procesVragen = () => PROCESSEN.map(([naam, tekst]) => {
  const buur = VERWARRING[naam], derde = PROCESSEN.map(p => p[0]).find(n => n !== naam && n !== buur && n !== VERWARRING[buur]);
  return {id: `kr-${naam.toLowerCase()}`, ld: 'kringloop', v: `Welk proces van de waterkringloop is dit? „${tekst}”`, goed: naam,
    fout: [[buur, `Dat lijkt erop, maar het is een ander proces. ${PROCESSEN.find(p => p[0] === buur)[1]}`],
      [derde, `${derde}: ${PROCESSEN.find(p => p[0] === derde)[1].toLowerCase()}`]],
    hint: 'Waar is het water: in de lucht, op de grond of in de bodem?', uitleg: `${naam}: ${tekst.toLowerCase()}`};
});
const KRINGLOOP_VAST = [
  {id: 'kr-volgorde', ld: 'kringloop', v: 'Welke volgorde klopt, van zee naar regen op het land?', goed: 'Verdamping → condensatie → neerslag',
    fout: [['Condensatie → verdamping → neerslag', 'Eerst moet water uit de zee in de lucht komen. Dat is verdamping.'], ['Neerslag → verdamping → condensatie', 'Neerslag is het einde van dit stuk: water valt uit de wolk.']],
    hint: 'Waar begint het water?', uitleg: 'Water verdampt uit zee, condenseert in koude lucht tot een wolk en valt als neerslag.'},
  {id: 'la-verhard', ld: 'landschap', v: 'In een dorp worden tuinen bestraat. Wat gebeurt er met regenwater?', goed: 'Meer water stroomt af, minder zakt in de bodem',
    fout: [['Meer water zakt in de bodem', 'Stenen laten weinig water door. Infiltratie wordt juist kleiner.'], ['Er valt minder regen', 'De bestrating verandert niets aan de wolken. Wel aan wat er met de regen gebeurt.']],
    hint: 'Kan water door stenen heen?', uitleg: 'Op een verharde bodem kan water minder infiltreren. Het stroomt sneller af naar sloten en rivieren.'},
  {id: 'la-bos', ld: 'landschap', v: 'Een bos wordt gekapt. Welk proces wordt daardoor vooral kleiner?', goed: 'Transpiratie',
    fout: [['Verdamping uit zee', 'De zee blijft even groot. Het gaat om water uit planten.'], ['Afstroming', 'Afstroming wordt juist groter: er zijn minder wortels die water vasthouden.']],
    hint: 'Wat doen bladeren met water?', uitleg: 'Bomen geven veel waterdamp af via hun bladeren. Zonder bos is er minder transpiratie en stroomt meer water af.'},
  {id: 'la-zand', ld: 'landschap', v: 'Waar zakt regenwater het snelst de bodem in?', goed: 'In zandgrond',
    fout: [['In kleigrond', 'Klei heeft heel kleine poriën. Water zakt er langzaam in.'], ['Op een rotsbodem', 'Door rots kan water bijna niet zakken, alleen door scheuren.']],
    hint: 'Welke bodem heeft grote ruimtes tussen de korrels?', uitleg: 'Zand heeft grote poriën. Water infiltreert snel en wordt grondwater.'},
  {id: 'la-berg', ld: 'landschap', v: 'Waar in een landschap met een berg vindt de meeste condensatie plaats?', goed: 'Boven de loefzijde van de berg',
    fout: [['Boven de lijzijde van de berg', 'Daar daalt de lucht en warmt ze op. Wolken lossen er juist op.'], ['Boven de zee', 'Boven zee verdampt veel water, maar de lucht stijgt er nauwelijks.']],
    hint: 'Waar stijgt de lucht?', uitleg: 'Tegen de loefzijde stijgt de lucht en koelt ze af. Daar condenseert de waterdamp en vormen zich wolken.'}
];

// ---------- 4. Klimaten, neerslag en wind ----------
const plek = id => LOCATIES.find(l => l.id === id);
const KLIMAAT_VAST = [
  {id: 'kl-amazone', ld: 'klimaat', v: `Waarom valt er in het ${plek('amazone').naam} het hele jaar veel regen?`, goed: 'Warme, vochtige lucht stijgt op bij de evenaar',
    fout: [['Koude lucht daalt er bij de evenaar', 'Bij de evenaar is het warm en stijgt de lucht. Dalende lucht geeft juist droogte.'], ['Er waait altijd wind van de Noordpool', 'De passaten komen uit de subtropen, niet van de pool.']],
    hint: 'Denk aan de ITCZ: de zone waar de passaten samenkomen.', uitleg: 'Bij de evenaar verwarmt de zon de lucht sterk. De warme, vochtige lucht stijgt, koelt af en geeft veel regen.'},
  {id: 'kl-sahara', ld: 'klimaat', v: `Waarom is het in de ${plek('sahara').naam} zo droog?`, goed: 'Er daalt lucht: die warmt op en vormt geen wolken',
    fout: [['De lucht stijgt er sterk op', 'Stijgende lucht geeft wolken en regen. In de Sahara daalt de lucht juist.'], ['Er is geen wind', 'Er waait wel wind, maar die komt vaak droog over land.']],
    hint: 'De Sahara ligt in de subtropische hogedrukgordel.', uitleg: 'In de subtropische hogedrukgordel daalt lucht. Dalende lucht warmt op. Er ontstaan nauwelijks wolken.'},
  {id: 'kl-griekenland', ld: 'klimaat', v: `${plek('griekenland').naam} heeft een mediterraan klimaat. Wanneer valt daar de meeste regen?`, goed: 'In de winter',
    fout: [['In de zomer', 'In de zomer ligt de subtropische hogedruk erboven. Dan daalt de lucht en is het droog.'], ['Elke maand evenveel', 'Kijk naar het klimaatdiagram: de zomer is droog.']],
    hint: 'Welke drukgordel schuift in de zomer naar het noorden?', uitleg: 'In de winter bereiken storingen met westenwind het gebied. In de zomer heeft de hogedruk meer invloed: het is droog.'},
  {id: 'kl-groenland', ld: 'klimaat', v: `In het binnenland van ${plek('groenland').naam} valt weinig neerslag. Waarom?`, goed: 'Koude lucht kan maar weinig waterdamp bevatten',
    fout: [['Het ijs houdt de wolken tegen', 'Het ijs verandert de lucht niet zo. Het gaat om de temperatuur van de lucht.'], ['Daar stijgt warme lucht op', 'Boven het ijs is de lucht juist koud en zwaar.']],
    hint: 'Hoeveel waterdamp past in koude lucht?', uitleg: 'Koude lucht bevat weinig waterdamp. Er kan dus ook weinig neerslag vallen. Toch blijft sneeuw er lang liggen als ijs.'},
  {id: 'kl-canada', ld: 'klimaat', v: `Het ${plek('canada').naam} ligt ver van zee. Wat past daarbij?`, goed: 'Strenge winters en warme zomers',
    fout: [['Zachte winters en koele zomers', 'Dat is een zeeklimaat. Zee dempt de temperatuur, maar Canada ligt ver van zee.'], ['Het hele jaar heet', 'Canada ligt ver van de evenaar.']],
    hint: 'Land warmt snel op en koelt snel af.', uitleg: 'Ver van zee warmt het land in de zomer sterk op en koelt het in de winter sterk af. Dat is een landklimaat (groep D).'},
  {id: 'kl-nederland', ld: 'klimaat', v: 'In Nederland waait de wind vaak uit het westen. Wat betekent dat voor het klimaat?', goed: 'Vochtige zeelucht: zachte winters en regen in alle seizoenen',
    fout: [['Droge woestijnlucht: weinig regen', 'Westenwind komt bij ons van de Atlantische Oceaan, niet uit een woestijn.'], ['Koude poollucht: strenge winters', 'Poollucht komt uit het noorden of oosten.']],
    hint: 'Wat ligt ten westen van Nederland?', uitleg: 'Westenwinden voeren vochtige lucht van de oceaan aan. Daardoor heeft Nederland een gematigd zeeklimaat.'}
];
// Plaats bij de beschrijving, uit het locatieregister van de wereldkaart.
const klimaatHerkennen = () => ['amazone', 'sahara', 'griekenland', 'canada', 'groenland'].map((id, i, ids) => {
  const p = plek(id), andere = ids.filter(x => x !== id).slice(0, 2).map(plek);
  return {id: `kl-herken-${id}`, ld: 'klimaat', v: `Welke plek past bij deze beschrijving? „${p.kenmerken}”`, goed: p.naam,
    fout: andere.map(a => [a.naam, `${a.naam} heeft een ander klimaat: ${a.kenmerken.toLowerCase()}`]),
    hint: 'Let op temperatuur én neerslag door het jaar.', uitleg: `${p.naam} heeft klimaat ${p.type}. ${p.kenmerken}`};
});

// Elke ronde: van elke gegenereerde soort maar een paar varianten, zodat een ronde gevarieerd blijft.
const varianten = (maker, n, r) => { const uit = new Map(); for (let k = 0; k < n * 4 && uit.size < n; k++) { const q = maker(r); uit.set(q.id, q); } return [...uit.values()]; };

export function maakLevels(r = Math.random) {
  const levels = [
    {title: 'Stijgende lucht koelt af', desc: 'Waarom ontstaan wolken als lucht stijgt? Reken de afkoeling uit.',
      vragen: () => [...AFKOELEN_VAST, ...varianten(droogStijgen, 2, r), ...varianten(wolkenbasis, 1, r), ...varianten(vochtVergelijken, 1, r)]},
    {title: 'Loef, lij en föhn', desc: 'Aan welke kant regent het? Hoe warm is de föhn achter de berg?',
      vragen: () => [...LOEF_VAST, ...varianten(fohnTop, 1, r), ...varianten(fohnLij, 1, r), ...varianten(modelKant, 1, r), ...varianten(modelHoogte, 1, r)]},
    {title: 'De waterkringloop', desc: 'Herken de processen en zie hoe bodem, bos en berg het water sturen.',
      vragen: () => [...procesVragen(), ...KRINGLOOP_VAST]},
    {title: 'Klimaten, neerslag en wind', desc: 'Koppel stijgende en dalende lucht aan natte en droge klimaten.',
      vragen: () => [...KLIMAAT_VAST, ...klimaatHerkennen()]}
  ];
  levels.push({title: 'Alles door elkaar', desc: 'Vragen uit alle niveaus, ook rekenvragen.',
    vragen: () => levels.slice(0, 4).flatMap(l => { const pool = l.vragen(); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; } return pool.slice(0, 4); })});
  return levels;
}
