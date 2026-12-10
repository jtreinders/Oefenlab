// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaten as pakketA} from './a/index.js';
import {kandidaten as pakketB} from './b/index.js';

import {kandidaten as pakketC} from '../opgaven4y/a/index.js';
import {kandidaten as pakketD} from '../opgaven4y/b/index.js';

const makers = new Map([...pakketA,...pakketB,...pakketC,...pakketD].map(maker=>[maker.id,maker]));
const definities = [
 ['rk.g.047','Machten met gehele exponenten','G',['rk.g.012'],
  ['Kwadraten','Tweede en derde machten','Nul en positieve machten','Ook negatieve grondtallen bij gegeven exponent','Negatieve machten']],
 ['rk.g.048','Vierkantswortels berekenen en schatten','G',['rk.g.047'],
  ['Kleine hoofdwortels','Wortels tot 10','Wortels tot 16','Wortels bij tienden','Wortels bij honderdsten']],
 ['rk.g.049','Grote en kleine getalnotaties','G',['rk.g.042'],
  ['Hele coëfficiënten','Kommagetallen','Miljard en grotere exponenten','Kleine getallen','Kleine getallen met grotere negatieve exponenten']],
 ['rk.v.021','Oppervlakte en inhoud bij schalen','V',['rk.v.020','rk.g.047'],
  ['Kleine vergrotingen','Oppervlakte- en inhoudsfactoren','Grotere factoren','Ook verkleinen','Lengtefactor afleiden en toepassen']],
 ['rk.v.026','Wisselkoersen en vaste kosten','V',['rk.v.004'],
  ['Van euro naar buitenlands geld','Ook naar euro','Grotere bedragen','Nauwkeurigere koers','Grotere bedragen en vaste kosten']],
 ['rk.g.051','Rekenwijze en hulpmiddel kiezen','G',['rk.g.020'],
  ['Rekenwijze en middelen','Optellen rond een duizendtal','Grotere vermenigvuldigingen','Grotere getalgebieden','Exact rekenen in verschillende situaties']],
 ['rk.g.052','Rekenmachine-invoer en uitkomst controleren','G',['rk.g.019'],
  ['Haakjes in de teller','Grotere tellers','Ook haakjes in de noemer','Grotere quotiënten','Controle met grotere waarden']],
 ['rk.g.053','Afronden in een situatie','G',['rk.g.038'],
  ['Geld, decimeters en hele kilo’s','Grotere bedragen en maten','Ook centimeters','Grotere contexten','Nauwkeurigheid en veilige grenzen']],
 ['rk.g.017','Een rest in een situatie interpreteren','G',['a.remainder'],
  ['Kleine groepen','Meer personen of voorwerpen','Grotere delers','Grotere groepen','Ook grote aantallen']],
 ['rk.b.002','Tabelgegevens vergelijken','C',['rk.b.001'],
  ['Vier rijen vergelijken','Verschillen en uitersten','Vijf rijen','Veranderingen tussen dagen','Veranderingen met teken']],
 ['rk.b.008','Een formule invullen','C',['c.formula'],
  ['Positieve invoer','Grotere invoer','Ook negatieve invoer','Halve coëfficiënten','Grotere getallen en tekens']],
 ['rk.b.009','Een lineaire regel opstellen','C',['c.fill'],
  ['Gegeven beginwaarde','Verandering per eenheid','Ook zonder x = 0','Ongelijke stappen','Grotere verschillen']],
 ['rk.b.011','Grafiekwaarden en extrema lezen','C',['rk.b.006'],
  ['Hele coördinaten','Grotere verschillen','Andere horizontale schaal','Ook negatieve waarden','Grotere intervallen']],
 ['rk.b.012','Grafiekverloop en perioden','C',['rk.b.011'],
  ['Eén stap','Grotere hoogteverschillen','Andere horizontale schaal','Ook negatieve x-waarden','Grotere perioden']],
 ['rk.b.013','Verandering over een interval','C',['rk.b.011'],
  ['Verschil met teken','Meer begin- en eindpunten','Intervallen in meerdere stappen','Exact gemiddelde','Grotere intervallen en tekens']],
];

export const round4xIds = [...makers.keys()];
export const round4xRows = definities.map(([id,label,module,prerequisites,tiers])=>({
 id,label,module,prerequisites,tiers,variants:makers.get(id).vormen,
}));
export const round4xPolicies = Object.fromEntries(round4xRows.map(({id,variants})=>[
 id,{minContents:4,minStructures:2,allowedStructures:variants},
]));

const visueleInhoudIds = new Set(['rk.b.002', 'rk.b.009', 'rk.b.012']);

export function makeRound4xQuestion(skillId,tier,variant,trek,herzien){
 const {vraag,oplossingen,fouten,signalen,hints,uitleg} = makers.get(skillId).make(tier,variant,trek,herzien);
 const exactBreuk = ['rk.g.047','rk.v.021','rk.b.013'].includes(skillId);
 const fields = vraag.velden.map(({id,label,options,notation})=>({
  id,label,options,notation,kind:options?'keuze':exactBreuk?'tekst':'decimaal',
 }));
 return {
  prompt:vraag.prompt,
  instruction:exactBreuk?'Vul een exact getal in. Je mag een breuk gebruiken.':'Vul de gevraagde velden in.',
  presentation:'structured-fields',
  data:{fields,...(vraag.visual?{round4xVisual:vraag.visual}:{})},
  answer:{kind:'round4s-fields',hints,explanation:uitleg,oplossingen,fouten,velden:vraag.velden},
  features:{
   contentKey:herzien&&vraag.visual&&visueleInhoudIds.has(skillId)?JSON.stringify([vraag.prompt,vraag.visual]):vraag.prompt,coverageKey:variant,coverageSignals:signalen,
   operations:signalen,steps:fields.length,conceptualComplexity:`t${tier}`,
   contextComplexity:['rk.g.051','rk.g.053','rk.v.021','rk.v.026'].includes(skillId)?1:0,
  },
  patterns:[],
 };
}
