// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten } from './index.js';
import schaalUitleg from './uitleg.js';
import { kandidaat, keuze } from '../opgaven4s/a/opgave.js';
import { maakVeldOpgave } from '../opgaven4z/runtime.js';

// De referenties voor deur, tafel, water, kan en gang volgen het schatten-prototype.
const scenarios = [
  ['een deur', 'lengte', 'm', 'hoe hoog de deur is', 'een persoon van 1,8 m', 1.8],
  ['een tafel', 'lengte', 'cm', 'hoe lang het tafelblad is', 'de lange kant van een A4 van 30 cm', 30],
  ['een fles water', 'massa', 'kg', 'hoe zwaar het water is', 'een liter water van 1 kg', 1],
  ['een kan', 'inhoud', 'mL', 'hoeveel water erin past', 'een glas van 250 mL', 250],
  ['een gang', 'lengte', 'm', 'hoe lang de gang is', 'een stap van 0,75 m', 0.75],
  ['een mand appels', 'massa', 'g', 'hoe zwaar de appels samen zijn', 'een appel van 180 g', 180],
];
const eenhedenPerMaat = {
  m: ['cm', 100], cm: ['mm', 10], kg: ['g', 1000], g: ['mg', 1000], mL: ['cL', 0.1],
};
const getalTekst = n => n.toLocaleString('nl-NL', {useGrouping:false,maximumFractionDigits:4});

function opties(correct, fout, trek) {
  const opties = [...fout];
  opties.splice(trek(0, opties.length), 0, correct);
  return opties;
}
const meten = kandidaat('rk.m.001', ['grootheid', 'eenheid'], (tier, variant, trek) => {
  const index = trek(0, scenarios.length - 1);
  const [object, grootheid, eenheid, doel] = scenarios[index];
  const richtwaarden = [2, 120, 1, 1500, 12, 900];
  const maatkeuzes = {m:['cm','km'], cm:['m','km'], kg:['g','ton'], g:['mg','kg'], mL:['L','m³']};
  const metRichtwaarde = variant === 'eenheid' && tier >= 3;
  const grootheden = ['lengte', 'massa', 'inhoud'];
  const eenheden = {lengte:'cm', massa:'kg', inhoud:'mL'};
  const isGrootheid = variant === 'grootheid';
  const correct = isGrootheid ? grootheid : eenheid;
  const fout = metRichtwaarde ? maatkeuzes[eenheid] : grootheden.filter(g => g !== grootheid).map(g => isGrootheid ? g : eenheden[g]);
  const hint = 'Bedenk of je afmetingen, de massa of de ruimte voor een vloeistof bepaalt.';
  const feedback = isGrootheid ? 'Lees het meetdoel opnieuw. Je onderzoekt ' + doel + ' bij ' + object + '.' :
    metRichtwaarde ? 'Vul de gekozen eenheid achter ' + richtwaarden[index] + ' in. Past die maat bij ' + object + '?' :
    'Voor dit meetdoel heb je een eenheid voor ' + grootheid + ' nodig.';
  const uitleg = 'Je bepaalt ' + grootheid + '. Daarbij past de eenheid ' + eenheid + '.';
  return {prompt:'Je onderzoekt ' + object + ' en wilt weten ' + doel + '. ' +
    (isGrootheid ? 'Welke grootheid bepaal je?' : metRichtwaarde ? 'De gemeten waarde is ongeveer ' + richtwaarden[index] + '. Met welke eenheid is dat aannemelijk?' : 'Welke van deze eenheden past daarbij?'),
    velden:[keuze('keuze','Jouw keuze', feedback, opties(correct, fout, trek))],
    oplossingen:{keuze:correct}, hints:[hint], uitleg, signalen:[variant]};
});
const metenSamen = kandidaat('rk.m.001', meten.vormen, (tier, variant, trek, herzien) => {
  const index = trek(0, scenarios.length - 1);
  const [object, grootheid, eenheid, doel] = scenarios[index];
  const grootheden = ['lengte', 'massa', 'inhoud'];
  const richtwaarde = [2, 120, 1, 1500, 12, 900][index];
  const afleiden = herzien && tier >= 4;
  const [andereEenheid, omrekenfactor] = eenhedenPerMaat[eenheid];
  const gemeten = getalTekst(richtwaarde * omrekenfactor);
  const maatkeuzes = {m:['cm','km'],cm:['m','km'],kg:['g','ton'],g:['mg','kg'],mL:['L','m³']};
  const eenheidsfouten = afleiden && tier === 4 ? [andereEenheid, maatkeuzes[eenheid].find(u => u !== andereEenheid)]
    : tier >= 3 ? maatkeuzes[eenheid]
    : grootheden.filter(g => g !== grootheid).map(g => ({lengte:'cm',massa:'kg',inhoud:'mL'})[g]);
  const meetdoel = `Je onderzoekt ${object} en wilt weten ${doel}.`;
  const vraag = variant === 'eenheid' ? 'Kies de passende eenheid en de grootheid die je meet.' : 'Kies de grootheid die je meet en een passende eenheid.';
  const meting = afleiden ? `Je meet ${gemeten} ${andereEenheid}. In het formulier staat al ${richtwaarde}. `
    : tier >= 3 ? `De gemeten waarde is ongeveer ${richtwaarde}. ` : '';
  const aanwijzing = `Zet ${gemeten} ${andereEenheid} om. Zoek de eenheid waarbij het getal ${richtwaarde} past.`;
  return {
    prompt: `${meetdoel} ${meting}${vraag}`,
    velden: [
      keuze('grootheid','Grootheid','Wat wil je weten: een lengte, een massa of hoeveel erin past?',opties(grootheid,grootheden.filter(g => g !== grootheid),trek)),
      keuze('eenheid','Eenheid',afleiden ? aanwijzing : tier >= 3 ? `Zet de eenheid achter ${richtwaarde}. Past die maat bij ${object}?` : 'Zoek een eenheid voor de grootheid die bij het meetdoel hoort.',opties(eenheid,eenheidsfouten,trek)),
    ],
    oplossingen:{grootheid,eenheid},
    hints:['Lees wat je wilt meten. Kies daarna een eenheid bij die grootheid en let op de grootte van de maat.'],
    uitleg:afleiden ? `Je bepaalt ${grootheid}. ${gemeten} ${andereEenheid} = ${richtwaarde} ${eenheid}.` : `Je bepaalt ${grootheid}. Hier past ${eenheid} bij.`,
    signalen:['grootheid','eenheid'],
  };
});
const toepassingen = [
  ['De deur is ongeveer even hoog als de persoon.', () => 1],
  ['De lange kant van het A4 past meerdere keren langs de tafel.', (tier,trek) => trek(3,4+tier)],
  ['Het water in de fles vult ongeveer een halve liter.', () => .5],
  ['De kan vult meerdere glazen.', (tier,trek) => trek(3,4+tier)],
  ['Je loopt de gang van begin tot eind.', (tier,trek) => trek(8,10+tier)],
  ['Je telt de appels in de mand.', (tier,trek) => trek(4,6+tier)],
];
function schatOpgave(tier,variant,trek,herzien=false,inContext=false){
  const index = trek(0, scenarios.length - 1);
  const [object, grootheid, eenheid, doel, referentie, maat] = scenarios[index];
  const isReferentie = variant === 'referentie';
  const [situatie, passendAantal] = toepassingen[index];
  const aantal = inContext ? passendAantal(tier,trek) : trek(2, 3 + tier);
  const toon = n => n.toLocaleString('nl-NL',{useGrouping:false,maximumFractionDigits:4}) + ' ' + eenheid;
  if (herzien && isReferentie && tier >= 4) {
    const schatting = aantal * maat;
    const [andereEenheid, omrekenfactor] = eenhedenPerMaat[eenheid];
    const tonen = n => tier === 5 ? getalTekst(n * omrekenfactor) + ' ' + andereEenheid : toon(n);
    const gekozen = tonen(schatting);
    const referenties = [tonen(schatting / 2), tonen(schatting * 2)];
    const hint = `Reken eerst ${aantal} × ${toon(maat)} uit. Vergelijk de maten daarna in dezelfde eenheid.`;
    return {
      prompt: `Je schat bij ${object} ${doel}. Je gebruikt ${referentie}. Er passen ongeveer ${getalTekst(aantal)} van deze referentiematen. Welke maat komt het dichtst bij de schatting?`,
      velden: [keuze('keuze', 'Passende maat', hint, opties(gekozen, referenties, trek))],
      oplossingen: {keuze: gekozen}, hints: [hint], uitleg: `${aantal} × ${toon(maat)} = ${toon(schatting)}${tier === 5 ? ' = ' + gekozen : ''}.`,
      signalen: [variant],
    };
  }
  const correct = isReferentie ? referentie : toon(aantal * maat);
  const fout = isReferentie ? [...new Map(scenarios.filter(s => s[1] !== grootheid).map(s => [s[1],s[4]])).values()] :
    [toon(aantal * maat / 10), toon(aantal * maat * 10)];
  const hint = isReferentie ? 'Kies een bekende maat van dezelfde grootheid.' : 'Vermenigvuldig het geschatte aantal met de maat van één referentie.';
  const uitleg = isReferentie ? 'Voor ' + grootheid + ' helpt ' + referentie + '.' :
    aantal + ' keer ' + toon(maat) + ' is ongeveer ' + correct + '.';
  const feedback = isReferentie ? 'Deze referentie hoort bij een andere grootheid. Zoek een maat voor ' + grootheid + '.' :
    'Controleer de factor tien. Eén referentie is ' + toon(maat) + ' en je hebt er ongeveer ' + aantal + '.';
  return {prompt:isReferentie ? 'Je schat bij ' + object + ' ' + doel + '. Welke referentiemaat helpt?' :
    (inContext ? situatie + ' ' : '') +
    'Bij het schatten gebruik je ' + referentie + '. Je schat de totale maat op ongeveer ' + aantal.toLocaleString('nl-NL') + ' keer deze referentie. Welke uitkomst past?',
    velden:[keuze('keuze','Jouw keuze',feedback,opties(correct,fout,trek))], oplossingen:{keuze:correct}, hints:[hint], uitleg, signalen:[variant]};
}
const vormenSchatten = ['referentie','grootteorde'];
const schatten = kandidaat('rk.m.002', vormenSchatten, schatOpgave);
const contextSchatten = kandidaat(schatten.id, vormenSchatten, (tier,variant,trek,herzien)=>schatOpgave(tier,variant,trek,herzien,true));
const makers = [meten, schatten, ...kandidaten];
const labels = ['Grootheid en eenheid kiezen','Schatten met referentiematen','Meetschalen aflezen'];
const niveaus = [
  ['Kies de grootheid of eenheid', 'Herken lengte, massa en inhoud', 'Kies een aannemelijke eenheid', 'Herken dezelfde maat in een andere eenheid', 'Vergelijk eenheden van dezelfde grootheid'],
  ['Kies een referentiemaat', 'Gebruik een aantal referentiematen', 'Vergelijk ordes van grootte', 'Bereken een schatting met een referentiemaat', 'Vergelijk schattingen na omrekenen'],
  ['Lees een meetschaal af', 'Tel gelijke intervallen', 'Gebruik een schaalstap', 'Lees vanuit een verschoven begin', 'Bereken met kleinere schaalstappen'],
];
export const meetRows = makers.map((m,i)=>({id:m.id,label:labels[i],module:'M',prerequisites:[],variants:m.vormen,
  tiers:niveaus[i]}));
export const meetUitleg = {...schaalUitleg,
  'rk.m.001':{titel:labels[0],uitleg:'Kies eerst wat je wilt meten. Zoek vervolgens een eenheid voor die grootheid.',voorbeeld:'Hoeveel sap past in een fles? Je meet de inhoud. Liter past bij inhoud.'},
  'rk.m.002':{titel:labels[1],uitleg:'Kies een bekende maat voor dezelfde grootheid. Schat hoeveel keer die maat past.',voorbeeld:'Vier glazen van ongeveer 250 mL vullen een kan. De kan bevat ongeveer 4 × 250 = 1000 mL.'}};
export function maakMeetVraag(id,tier,variant,trek,{samenKiezen=false,schattenInContext=false,herzien=false}={}) {
  const maker = id === meten.id && samenKiezen ? metenSamen
    : id === schatten.id && schattenInContext ? contextSchatten : makers.find(m=>m.id===id);
  const vraag = maakVeldOpgave(maker,tier,variant,trek,1,herzien);
  vraag.instruction = id === 'rk.m.008' ? 'Vul een getal in. Gebruik een komma voor decimalen.' : maker === metenSamen ? 'Maak in beide velden een keuze.' : 'Kies één antwoord.';
  return vraag;
}
