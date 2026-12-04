// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten } from './index.js';
import schaalUitleg from './uitleg.js';
import { kandidaat, keuze } from '../opgaven4s/a/opgave.js';
import { maakVeldOpgave } from '../opgaven4z/runtime.js';

// De referenties voor deur, tafel, water, kan en gang volgen het schatten-prototype.
const scenarios = [
  ['een deur', 'lengte', 'm', 'de hoogte', 'een persoon van 1,8 m', 1.8],
  ['een tafel', 'lengte', 'cm', 'de lengte', 'de lange kant van een A4 van 30 cm', 30],
  ['een fles water', 'massa', 'kg', 'hoe zwaar het water is', 'een liter water van 1 kg', 1],
  ['een kan', 'inhoud', 'mL', 'hoeveel water erin past', 'een glas van 250 mL', 250],
  ['een gang', 'lengte', 'm', 'de lengte', 'een stap van 0,75 m', 0.75],
  ['een mand appels', 'massa', 'g', 'hoe zwaar de appels samen zijn', 'een appel van 180 g', 180],
];
function opties(correct, fout, trek) {
  const opties = [...fout];
  opties.splice(trek(0, opties.length), 0, correct);
  return opties;
}
const meten = kandidaat('rk.m.001', ['grootheid', 'eenheid'], (tier, variant, trek) => {
  const [object, grootheid, eenheid, doel] = scenarios[trek(0, scenarios.length - 1)];
  const grootheden = ['lengte', 'massa', 'inhoud'];
  const eenheden = {lengte:'cm', massa:'kg', inhoud:'mL'};
  const isGrootheid = variant === 'grootheid';
  const correct = isGrootheid ? grootheid : eenheid;
  const fout = grootheden.filter(g => g !== grootheid).map(g => isGrootheid ? g : eenheden[g]);
  const hint = 'Bedenk of je een afstand, een hoeveelheid ruimte of een gewicht bepaalt.';
  const uitleg = 'Je bepaalt ' + grootheid + '. Daarbij past de eenheid ' + eenheid + '.';
  return {prompt:'Je onderzoekt ' + object + ' en wilt weten ' + doel + '. ' +
    (isGrootheid ? 'Welke grootheid bepaal je?' : 'Welke van deze eenheden past daarbij?'),
    velden:[keuze('keuze','Jouw keuze', hint, opties(correct, fout, trek))],
    oplossingen:{keuze:correct}, hints:[hint], uitleg, signalen:[variant]};
});
const schatten = kandidaat('rk.m.002', ['referentie','grootteorde'], (tier, variant, trek) => {
  const [object, grootheid, eenheid, doel, referentie, maat] = scenarios[trek(0, scenarios.length - 1)];
  const isReferentie = variant === 'referentie';
  const aantal = trek(2, 3 + tier);
  const toon = n => n.toLocaleString('nl-NL',{useGrouping:false,maximumFractionDigits:4}) + ' ' + eenheid;
  const correct = isReferentie ? referentie : toon(aantal * maat);
  const fout = isReferentie ? [...new Map(scenarios.filter(s => s[1] !== grootheid).map(s => [s[1],s[4]])).values()] :
    [toon(aantal * maat / 10), toon(aantal * maat * 10)];
  const hint = isReferentie ? 'Kies een bekende maat van dezelfde grootheid.' : 'Vermenigvuldig het geschatte aantal met de maat van één referentie.';
  const uitleg = isReferentie ? 'Voor ' + grootheid + ' helpt ' + referentie + '.' :
    aantal + ' keer ' + toon(maat) + ' is ongeveer ' + correct + '.';
  return {prompt:isReferentie ? 'Je schat bij ' + object + ' ' + doel + '. Welke referentiemaat helpt?' :
    'Bij het schatten gebruik je ' + referentie + '. Je schat de totale maat op ongeveer ' + aantal + ' keer deze referentie. Welke uitkomst past?',
    velden:[keuze('keuze','Jouw keuze',hint,opties(correct,fout,trek))], oplossingen:{keuze:correct}, hints:[hint], uitleg, signalen:[variant]};
});
const makers = [meten, schatten, ...kandidaten];
const labels = ['Grootheid en eenheid kiezen','Schatten met referentiematen','Meetschalen aflezen'];
export const meetRows = makers.map((m,i)=>({id:m.id,label:labels[i],module:'M',prerequisites:[],variants:m.vormen,
  tiers:Array.from({length:5},(_,j)=>labels[i]+' · stap '+(j+1))}));
export const meetUitleg = {...schaalUitleg,
  'rk.m.001':{titel:labels[0],uitleg:'Kies eerst wat je wilt meten. Zoek vervolgens een eenheid voor die grootheid.',voorbeeld:'Hoeveel sap past in een fles? Je meet de inhoud. Liter past bij inhoud.'},
  'rk.m.002':{titel:labels[1],uitleg:'Kies een bekende maat voor dezelfde grootheid. Schat hoeveel keer die maat past.',voorbeeld:'Vier glazen van ongeveer 250 mL vullen een kan. De kan bevat ongeveer 4 × 250 = 1000 mL.'}};
export function maakMeetVraag(id,tier,variant,trek) {
  return maakVeldOpgave(makers.find(m=>m.id===id),tier,variant,trek,1);
}
