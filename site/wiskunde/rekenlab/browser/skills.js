// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {meetRows} from './opgaven5d/runtime.js';
import {algebraRows,algebraPolicies} from './opgaven5c/runtime.js';
import {dataRows,dataPolicies} from './opgaven5b/runtime.js';
import {ruimteRows,ruimtePolicies} from './opgaven5a/runtime.js';
import {meetkundeRows,meetkundePolicies} from './opgaven4z/runtime.js';
import {round4xRows,round4xPolicies} from './opgaven4x/runtime.js';
import {round4vRows,round4vPolicies} from './opgaven4v/runtime.js';
import {round4uRows,round4uPolicies} from './opgaven4u/runtime.js';
import {round4tRows,round4tPolicies} from './opgaven4t/runtime.js';
import {round4sRows,round4sPolicies} from './opgaven4s/runtime.js';
import {statisticsRows,statisticsPolicies} from './gegevens4q/index.js';
import {geometryRows,geometryPolicies} from './meetkunde4p/runtime.js';
import {round4oRows,round4oPolicies} from './breuken4o/runtime.js';
import {fractionRows,fractionPolicies} from './breuken4n/runtime.js';
import {foundationRows,foundationPolicies} from './rekenen4m/runtime.js';
import {arithmeticRows,arithmeticPolicies} from './rekenen4j/runtime.js';
import {measureRows,measurePolicies} from './meten4e/runtime.js';
import {percentChangeRows,percentChangePolicies} from './procentverandering4d/runtime.js';
import {percentRows,percentPolicies} from './procenten4c/runtime.js';
import {ratio4bRows,ratio4bPolicies} from './verhoudingen4b/runtime.js';
import {ratioRows,ratioPolicies} from './verhoudingen/runtime.js';
import {decimalRows,decimalPolicies} from './kommagetallen/bouwronde2a/index.js';
import {skills as productSkills} from './kommagetallen/bouwronde2b/runtime.js';
// Alleen daadwerkelijk geïmplementeerde proefvaardigheden; geen 157-doelenbank.
const rows=[
 ['a.mul','A','Vermenigvuldigen met tafels',[],['direct','context']],
 ['a.divide','A','Exact delen',['a.mul'],['direct','inverse']],
 ['a.missing','A','Ontbrekende factor',['a.mul'],['left','right']],
 ['a.remainder','A','Delen met rest',['a.divide'],['direct','context']],
 ['a.context','A','Een bewerking kiezen',['a.mul'],['multiply','divide']],
 ['a.order','A','Bewerkingsvolgorde',['a.mul'],['product-first','parentheses']],
 ['b.recognize','B','Breuken herkennen',[],['strip','numberline']],
 ['b.equivalent','B','Gelijkwaardige breuken',['b.recognize'],['expand','missing']],
 ['b.simplify','B','Breuken vereenvoudigen',['b.equivalent'],['proper','improper']],
 ['b.compare','B','Breuken vergelijken',['b.equivalent'],['same','different']],
 ['b.order','B','Breuken ordenen',['b.compare'],['ascending','descending']],
 ['b.add','B','Breuken optellen',['b.equivalent'],['same','different']],
 ['b.subtract','B','Breuken aftrekken',['b.equivalent'],['same','different']],
 ['b.quantity','B','Breuk van een hoeveelheid',['a.divide','b.recognize'],['direct','context']],
 ['c.read','C','Tabel aflezen',[],['row','context']],
 ['c.fill','C','Tabel aanvullen',['c.read'],['next','gap']],
 ['c.point','C','Punten plaatsen',['c.read'],['one','two']],
 ['c.formula','C','Formule naar tabel',['c.fill','a.mul'],['positive','negative']],
 ['c.graph','C','Lineaire grafiek tekenen',['c.formula','c.point'],['positive','negative']],
 ['c.interpret','C','Grafiek interpreteren',['c.read'],['value','growth']]
];
export const skills=Object.fromEntries(rows.map(([id,module,label,prerequisites,variants])=>[id,{id,module,label,prerequisites,variants}]));
// Alleen de oude variantnamen voor reproduceerbaarheid, geen tweede doelenbank.
export const legacyVariants=Object.fromEntries(rows.map(([id,,,,variants])=>[id,[...variants]]));
skills['b.equivalent'].variants=['expand','missing','denominator'];
skills['b.compare'].variants=['same','different','same-numerator','benchmark'];
skills['c.formula'].variants=['regel','verband'];
skills['c.graph'].variants=['regel','verband'];
export const v2Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const prototypeSkills=Object.fromEntries(Object.keys(v2Variants).map(id=>[id,skills[id]]));
export const coveragePolicies=Object.fromEntries(rows.map(([id])=>[id,{minContents:id==='a.mul'?6:4,minStructures:2}]));

// Alleen de zes goedgekeurde primaire handelingen; geen import van de centrale bank.
const integerRows=[
 {
  "id": "rk.g.003",
  "module": "G",
  "label": "Plaatswaarde van gehele getallen",
  "prerequisites": [],
  "variants": [
   "digit-value",
   "place-transform"
  ],
  "tiers": [
   "0–99: eenheden/tientallen; standaardontbinding, samenstellen met gegeven posities, nul heeft waarde nul.",
   "0–999: honderden en nul op een positie; dezelfde opdrachtvormen met expliciet H/T/E.",
   "0–9999: wisselende doelpositie, meerdere nulposities en hergroepering zoals 3 honderden + 12 tientallen + 7 eenheden; alle bewijsstructuren bereikbaar.",
   "0–99999: standaard en niet-standaard ontbinding binnen gegeven plaatswaarden; terug van plaatswaarden naar getal zonder tussenposities te vergeten.",
   "0–999999: gecombineerde plaatswaardetransformaties met hergroepering over twee posities; eenvoudige ankers blijven mogelijk."
  ]
 },
 {
  "id": "rk.g.004",
  "module": "G",
  "label": "Gehele getallen vergelijken en ordenen",
  "prerequisites": [
   "rk.g.003"
  ],
  "variants": [
   "compare",
   "order"
  ],
  "tiers": [
   "0–20: twee waarden vergelijken, korte oplopende/aflopende lijsten en gelijkheid; geen onbekend rekenresultaat vergelijken.",
   "0–100: verschillend aantal cijfers, nul en getallen met omgewisselde cijfers; lijsten van drie.",
   "0–1000: zelfde/andere cijfers, eerste beslissende positie verder rechts, drie à vier waarden; alle vijf bewijsstructuren bereikbaar.",
   "0–10000: nabije waarden met interne nullen, vier à vijf waarden; richting expliciet en afwisselend.",
   "0–1000000: rangorde met lange gemeenschappelijke prefix, vier tot zes waarden; niet alleen grotere afstand tussen de waarden."
  ]
 },
 {
  "id": "rk.g.006",
  "module": "G",
  "label": "Gehele getallen afronden",
  "prerequisites": [
   "rk.g.003"
  ],
  "variants": [
   "round-direct",
   "choose-rounded"
  ],
  "tiers": [
   "0–100 op tientallen; beide buuruitkomsten en exacte veelvouden met duidelijke doeleenheid.",
   "0–1000 op tientallen of honderdtallen; de afrondingseenheid wisselt, ook overschrijding van een honderdgrens.",
   "0–10000: beslissend cijfer lokaliseren, verder-rechts-cijfers negeren voor halve grens; lager/hoger/precies-half allemaal bereikbaar.",
   "0–100000: doeleenheid als expliciete plaatswaarde in korte functionele context; leerling kiest niet zelf de nauwkeurigheid.",
   "0–1000000: verschillende afrondingseenheden en overgang naar nieuwe leidende plaatswaarde, bijvoorbeeld 999500 naar 1000000 op duizendtallen."
  ]
 },
 {
  "id": "rk.g.007",
  "module": "G",
  "label": "Optel- en aftrekfeiten tot 20",
  "prerequisites": [],
  "variants": [
   "direct-fact",
   "missing-number"
  ],
  "tiers": [
   "0–5: samenvoegen, verschil en eenvoudige onbekende term; geen negatieve uitkomst.",
   "0–10: nul, verwisselde addenden en alle onbekendrollen met kleine waarden; geen twee vraagtekens.",
   "0–20: getalfamilies zonder moeilijke tientaloverschrijding, beide bewerkingen en alle drie onbekendrollen bereikbaar.",
   "0–20 met tientalovergang; strategie via tien mag als hint worden aangeboden, gebruik ervan wordt niet uit antwoord afgeleid.",
   "Getalfamilies met dezelfde feiten in verschillende rolvragen en zonder contextsteun; één numeriek antwoord, geen nieuwe grotere getallen als enige differentiatie."
  ]
 },
 {
  "id": "rk.g.008",
  "module": "G",
  "label": "Optellen van gehele getallen",
  "prerequisites": [
   "rk.g.007"
  ],
  "variants": [
   "sum",
   "missing-addend"
  ],
  "tiers": [
   "Uitkomst 21–100, meestal zonder tientaloverdracht; eenvoudige tientallen en eenheden, onbekende addend mogelijk.",
   "Uitkomst <=100: één tientaloverdracht; compenseren zoals 39+6 of aanvullen wordt aangeboden, maar methode vrij.",
   "Uitkomst <=1000: plaatswaardemenging, enkele/meervoudige overdracht (zoals 299+6) en inverse sommen; alle vier structuren bereikbaar.",
   "Uitkomst <=10000: interne nullen en hergroepering over meerdere posities, gekozen getallen lokken splitsen/compensatie uit.",
   "Uitkomst <=100000: gemengde korte toepassingen en ontbrekende term met selectie van hoogstens één relevant optelverband; geen meerstaps-contextclaim."
  ]
 },
 {
  "id": "rk.g.009",
  "module": "G",
  "label": "Aftrekken van gehele getallen",
  "prerequisites": [
   "rk.g.007"
  ],
  "variants": [
   "difference",
   "missing-number"
  ],
  "tiers": [
   "Aftrektal 21–100, aftrekker 0..aftrektal; vooral zonder lenen, verschil en onbekendrollen eenvoudig.",
   "Aftrektal <=100 met één tientalwisseling en aanvullen als alternatief; ook verschil 0.",
   "Aftrektal <=1000 met lenen door nul (zoals 400-27); direct en beide inversehandelingen bereikbaar.",
   "Aftrektal <=10000: meerdere nullen en lange hergroepering, nabij elkaar gelegen waarden geschikt voor aanvullen.",
   "Aftrektal <=100000: korte verschil-/aanvulcontext en gemengde onbekendrollen; algoritme vrij, geen negatieve uitkomst."
  ]
 }
];
for(const s of integerRows)skills[s.id]=s;
export const integerIds=integerRows.map(s=>s.id);
export const integerCoverage={"rk.g.003": ["digit-value", "decompose", "compose", "regroup"], "rk.g.004": ["less", "greater", "equal", "ascending", "descending"], "rk.g.006": ["lower", "upper", "tie"], "rk.g.007": ["sum", "difference", "missing-addend", "missing-minuend", "missing-subtrahend"], "rk.g.008": ["no-carry", "one-carry", "chain-carry", "missing-addend"], "rk.g.009": ["no-borrow", "one-borrow", "zero-chain-borrow", "missing-minuend", "missing-subtrahend"]};
for(const id of integerIds)coveragePolicies[id]={minContents:6,minStructures:integerCoverage[id].length,allowedStructures:integerCoverage[id]};
export const v21Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const readingIds=["rk.g.002", "rk.g.005"];
const readingRows=[
 {
  "id": "rk.g.002",
  "module": "G",
  "label": "Gehele getallen lezen en schrijven",
  "prerequisites": [],
  "variants": [
   "word-to-number",
   "number-to-name-choice"
  ],
  "tiers": [
   "0–20: woord naar cijfers en juiste getalnaam kiezen.",
   "21–99: omgekeerde woordvolgorde eenheden/tientallen en samengestelde namen.",
   "0–999: honderd/tiental/eenheid met nulposities, alle structuren bereikbaar.",
   "0–9999: duizend en honderden onderscheiden met eenduidige standaardgetalnamen.",
   "0–999999: grotere groepen met nulvakken en wisselende woordstructuur; grotere namen niet enige moeilijkheid, dicht bij elkaar liggende afleiders."
  ]
 },
 {
  "id": "rk.g.005",
  "module": "G",
  "label": "Gehele getallen op een getallenlijn",
  "prerequisites": [
   "rk.g.004"
  ],
  "variants": [
   "read-mark",
   "missing-label"
  ],
  "tiers": [
   "0–20 met eenheidsstappen en alle referentie-eindpunten.",
   "0–100 met stappen 2, 5 of 10 en expliciet beginpunt.",
   "Bereik <=1000 met niet-nul-begin, ontbrekende tussenlabels en stap bepalen; alle structuren bereikbaar.",
   "Schalen met spaarzame labels en gegeven gelijkmatige intervallen; gehele stap uit bereik/intervalaantal afleiden.",
   "Lijnen met grotere getallen tot 1000000 maar korte zichtbare uitsnede, verschil tussen positie en waarde essentieel; geen negatieve/decimale coördinaten."
  ]
 }
];
for(const s of readingRows)skills[s.id]=s;
export const readingCoverage={"rk.g.002":["small-name","reversed-tens","hundreds-or-more"],"rk.g.005":["read-mark","missing-label","infer-step"]};
for(const id of readingIds)coveragePolicies[id]={minContents:6,minStructures:3,allowedStructures:readingCoverage[id]};
export const v22Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const s of decimalRows){skills[s.id]={...s,module:'D'};coveragePolicies[s.id]=decimalPolicies[s.id];}
for(const s of Object.values(productSkills)){
 skills[s.id]={id:s.id,module:'D',label:s.label,prerequisites:[],variants:[...s.variants],tiers:Object.values(s.tiers)};
 // Tier is already part of relevance. Context and the bare calculation share one structure.
 const structures=s.id==='rk.g.040'?['product','missing','estimate']:s.id==='rk.g.041'?['exact','round']:['to-decimal','to-fraction','equivalent','approximate'];
 coveragePolicies[s.id]={minContents:6,minStructures:structures.length,allowedStructures:structures};
}
export const decimalIds=Object.keys(skills).filter(id=>skills[id].module==='D');
export const v23Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const ratioIds=ratioRows.map(s=>s.id);
for(const s of ratioRows){skills[s.id]=s;coveragePolicies[s.id]=ratioPolicies[s.id];}
export const v24Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const ratio4bIds=ratio4bRows.map(s=>s.id);
for(const s of ratio4bRows){skills[s.id]=s;coveragePolicies[s.id]=ratio4bPolicies[s.id];}
export const v25Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const percentIds=percentRows.map(s=>s.id);
for(const s of percentRows){skills[s.id]=s;coveragePolicies[s.id]=percentPolicies[s.id];}
export const v26Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const percentChangeIds=percentChangeRows.map(s=>s.id);
for(const s of percentChangeRows){skills[s.id]=s;coveragePolicies[s.id]=percentChangePolicies[s.id];}
export const v27Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const measureIds=measureRows.map(s=>s.id);
for(const s of measureRows){skills[s.id]=s;coveragePolicies[s.id]=measurePolicies[s.id];}
export const v28Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
skills['rk.m.010']={id:'rk.m.010',module:'M',label:'Meetprecisie en begrensde meetfouten',prerequisites:['rk.g.038'],variants:['vorm-a','vorm-b'],tiers:['Schaalstap en wijzerwaarde, visueel of serieel','Afronden en bekende afwijking corrigeren','Gesloten meetinterval, breedte en toetswaarde','Begrensde fouten combineren en resolutiebudget','Meetverschillen en instrumentbudgetten numeriek onderbouwen']};
coveragePolicies['rk.m.010']={minContents:4,minStructures:2,allowedStructures:['vorm-a','vorm-b'],signalPolicy:{minContents:2,maxAgeDays:7,signals:Object.fromEntries(Array.from({length:5},(_,i)=>['vorm-a','vorm-b'].map(variant=>[`meetprecisie:t${i+1}:${variant}`,{minTier:i+1,tier:i+1,variant,separateRepresentations:i===0}])).flat())}};
export const v29Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const s of arithmeticRows){skills[s.id]=s;coveragePolicies[s.id]=arithmeticPolicies[s.id];}
export const v210Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const s of foundationRows){skills[s.id]=s;coveragePolicies[s.id]=foundationPolicies[s.id];}
export const v211Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const s of fractionRows){skills[s.id]=s;coveragePolicies[s.id]=fractionPolicies[s.id];}
export const v212Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const s of round4oRows){skills[s.id]=s;coveragePolicies[s.id]=round4oPolicies[s.id];}
export const v213Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const s of geometryRows.filter(s=>s.id!=='rk.m.025')){skills[s.id]=s;coveragePolicies[s.id]=geometryPolicies[s.id];}
export const v214Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const s of statisticsRows){skills[s.id]=s;coveragePolicies[s.id]=statisticsPolicies[s.id];}
export const v215Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
const classification=geometryRows.find(s=>s.id==='rk.m.025');
skills[classification.id]=classification;
coveragePolicies[classification.id]=geometryPolicies[classification.id];
export const v216Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const skill of round4sRows){skills[skill.id]=skill;coveragePolicies[skill.id]=round4sPolicies[skill.id];}
export const v217Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const skill of round4tRows){skills[skill.id]=skill;coveragePolicies[skill.id]=round4tPolicies[skill.id];}
export const v218Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
for(const skill of round4uRows){skills[skill.id]=skill;coveragePolicies[skill.id]=round4uPolicies[skill.id];}
export const v219Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const v219CoveragePolicies={...coveragePolicies};
export const v219SkillDefinitions={...skills};
for(const skill of round4vRows){
 const prior=skills[skill.id],policy=round4vPolicies[skill.id];
 if(prior){
  const original=coveragePolicies[skill.id];
  skills[skill.id]={...prior,variants:[...prior.variants,...skill.variants]};
  coveragePolicies[skill.id]={...original,
   allowedStructures:[...original.allowedStructures,...policy.allowedStructures],
   signalPolicy:{...policy.signalPolicy,...original.signalPolicy,
    signals:{...original.signalPolicy?.signals,...policy.signalPolicy.signals}}};
 }else{
  skills[skill.id]=skill;
  coveragePolicies[skill.id]=policy;
 }
}
export const v220Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const v220CoveragePolicies={...coveragePolicies};
export const v220SkillDefinitions={...skills};
for(const skill of round4xRows){
 skills[skill.id]=skill;
 coveragePolicies[skill.id]=round4xPolicies[skill.id];
}
export const v221Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const v221CoveragePolicies={...coveragePolicies};
export const v221SkillDefinitions={...skills};
for(const skill of meetkundeRows){
 skills[skill.id]=skill;
 coveragePolicies[skill.id]=meetkundePolicies[skill.id];
}
export const v222Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const v222CoveragePolicies={...coveragePolicies};
for(const skill of ruimteRows){
 skills[skill.id]=skill;
 coveragePolicies[skill.id]=ruimtePolicies[skill.id];
}
export const v223Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const v223CoveragePolicies={...coveragePolicies};
for(const skill of dataRows){
 skills[skill.id]=skill;
 coveragePolicies[skill.id]=dataPolicies[skill.id];
}
export const v224Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const v224CoveragePolicies={...coveragePolicies};
for(const skill of algebraRows){
 skills[skill.id]=skill;
 coveragePolicies[skill.id]=algebraPolicies[skill.id];
}
export const v225Variants=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]]));
export const v225CoveragePolicies={...coveragePolicies};
for(const skill of meetRows){
 skills[skill.id]=skill;
 coveragePolicies[skill.id]={minContents:4,minStructures:2,allowedStructures:skill.variants};
}
export const v228CoveragePolicies={...coveragePolicies};
// Vanaf 2.31.0 beschrijven de twee hoogste stappen de nieuwe mengopgaven.
// Maak een nieuwe definitie: oudere snapshots behouden de historische labels.
skills['rk.v.022']={
 ...skills['rk.v.022'],
 tiers:[...skills['rk.v.022'].tiers.slice(0,3),'Geheel in liters of recept schalen','Uit één ingrediënt terugrekenen of recept schalen'],
};
const assenbeleid = coveragePolicies['rk.b.005'];
coveragePolicies['rk.b.005'] = {
 ...assenbeleid,
 signalPolicy:{
  ...assenbeleid.signalPolicy,
  signals:{
   ...assenbeleid.signalPolicy.signals,
   'asgrootheden-en-eenheden':{minTier:1,tier:1,variant:'as-lezen'},
  },
 },
};
export const tableBands=[[1,2,5,10],[1,2,3,4,5,10],[1,2,3,4,5,6,8,10],[1,2,3,4,5,6,7,8,9,10],[2,3,4,5,6,7,8,9,10,11,12]];
export function prerequisiteFor(id,diagnostic){
 if(id.startsWith('rk.v.'))return null; // Conceptuele fouten bewijzen geen tekort in een andere vaardigheid.
 if(id==='rk.g.005')return null; // Schaal-/telfouten zijn geen aangetoond sorteertekort.
 if(id.startsWith('rk.g.')){
  if(['rk.g.003','rk.g.007'].includes(id))return null;
  if(id==='rk.g.004'&&diagnostic==='symbol-direction')return null;
  return skills[id].prerequisites[0]||null;
 }
 if(id==='a.order')return null; // Volgorde is geen aangetoond tekort aan tafels.
 if(diagnostic==='not-simplified')return 'b.equivalent';
 if(diagnostic==='denominator-order')return 'b.recognize';
 if(diagnostic==='quantity-divide-only')return 'b.recognize';
 if(diagnostic==='remainder-meaning')return null;
 return skills[id].prerequisites[0]||null;
}
export const modules={A:'Tafels en delen',B:'Breuken',C:'Verbanden',G:'Getallen',D:'Kommagetallen',V:'Verhoudingen',M:'Meten en maten'};
export const defaults={window:20,minAnswers:12,correctPercent:85,independentPercent:70,minVariants:2,promoteStreak:3,errorStreak:3,prerequisiteSuccesses:2,reviewAfterDays:7,coveragePolicies,tableErrorEvidence:2,tableReviewSuccesses:3,tableReviewFacts:2};
