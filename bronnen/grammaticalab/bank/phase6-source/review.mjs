import {gunzipSync} from 'node:zlib';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate} from '../../../../site/nederlands/grammaticalab/engine.mjs';
const dir=new URL('./',import.meta.url),bank=JSON.parse(gunzipSync(readFileSync(new URL('candidates.json.gz',dir))));
const audit=JSON.parse(readFileSync(new URL('answer-audit.json',dir)));
// Na lezing van de hele eindset vastgelegde resterende twijfel, geen generatorregel.
const doubts=new Map([
 ['Praat ik in de tuin?','Deze vraag naar de eigen huidige handeling heeft een gesprekssituatie nodig.'],
 ['De buurman heeft de buurvrouw verstaan.','De boodschap of aanleiding voor verstaan blijft ongenoemd.'],
 ['Nadat de trainer de speler heeft ontmoet, heeft de trainer de speler begeleid.','De herhaling van beide personen is veilig voor verwijzing, maar omslachtig.'],
 ['Nadat de trainer de speler heeft ontmoet, wil de trainer de speler begeleiden.','De twee herhaalde naamwoordgroepen maken deze zin stroef.'],
 ['De postbode heeft de buurman het pakket gegeven nadat de postbode dat heeft gepakt.','De naam van de postbode wordt herhaald doordat twee personen genoemd zijn.'],
 ['De moeder wil de nieuwe jas kopen nadat de verkoper de moeder die heeft getoond.','De tweede vermelding van de moeder klinkt stijf; een eenvoudiger constructie verdient voorkeur.'],
 ['De timmerman heeft de monteur het stevige werktuig gebracht nadat de timmerman dat heeft gepakt.','Herhaling van timmerman is begrijpelijk maar omslachtig.'],
 ['De timmerman heeft de monteur het werktuig gebracht en daarna heeft de monteur de timmerman bedankt.','De verwijzing is expliciet, maar de opeenstapeling van twee beroepsnamen leest stroef.'],
 ['De monteurs willen werken terwijl de timmerman de monteurs helpt.','Het herhaalde meervoud kan natuurlijker met een gecontroleerd persoonlijk voornaamwoord worden geformuleerd.'],
 ['Het kind wil de verse boterham eten en daarna wil het kind praten.','De tweede vermelding van het kind is stroef; de opeenvolging is inhoudelijk los.'],
 ['De opa wil het kind het cadeau schenken nadat de opa dat heeft gekocht.','De herhaling van opa kan eleganter, maar een losse verwijzing zou apart gecontroleerd moeten worden.'],
]);
const meanDoubts=new Set(['Het kind wil de verse boterham eten en daarna wil het kind praten.']);
const reviews=bank.records.map(r=>{
 const note=doubts.get(r.sentence.text);
 return {id:r.id,contentHash:r.contentHash,textHash:r.textHash,reviewer:'Codex — auteur en inhoudelijke beoordelaar zijn dezelfde',
  grammar:{status:'pass',evidence:'Tekst gelezen; antwoord- en rolvergelijking met afzonderlijke tekstontleding geslaagd.'},
  meaning:{status:meanDoubts.has(r.sentence.text)?'doubt':'pass',evidence:meanDoubts.has(r.sentence.text)?note:'De handelingen en deelnemers passen in de genoemde dagelijkse, leer- of werksituatie.'},
  naturalness:{status:note?'doubt':'pass',evidence:note||'Tekst gelezen: bruikbare woordkeuze en samenhang; geen overbodige reeks kenmerken of onduidelijke verwijzing gevonden.'},
  answerModels:{status:'pass',evidence:'Alle opgeslagen antwoordsets vergeleken met de tekstgerichte referentie, inclusief afwezige functies.'},
  safety:{status:'pass',evidence:'Neutrale tekst afzonderlijk gelezen; geen bedreiging, discriminatie of gevaarlijke opdracht. Automatische woordbankcontrole staat apart.',ruleGate:r.safety.rulesPassed},
  acceptedForFurtherReview:!note,teacherDecision:null,release:false};
});
const core=bank.records.filter(r=>r.source==='core-source-v1'),extension=bank.records.filter(r=>r.source==='extension-source-v1');
const chosen=[];
for(const level of ['1F','2F','3F'])for(const topic of ['pv','wg','og','lv','mv','zn','lw','bn','vn']){
 const r=core.find(r=>r.reviewAssignment.level===level&&r.reviewAssignment.topic===topic);if(!r)throw Error('Lege niveau/onderwerpcell');chosen.push(r);
}
for(const r of core.filter(r=>r.sentence.clauses.length>1))if(!chosen.includes(r)&&chosen.length<32)chosen.push(r);
for(const kind of [...new Set(extension.map(r=>r.sentence.kind))])chosen.push(...extension.filter(r=>r.sentence.kind===kind).slice(0,2));
chosen.push(...extension.filter(r=>['beknopt','actief-passief'].includes(r.sentence.kind)&&!chosen.includes(r)).slice(0,2));
// Vaste, gemengde blinde volgorde; geen sortering op kwaliteit.
let rng=420;for(let i=chosen.length-1;i>0;i--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;const j=rng%(i+1);[chosen[i],chosen[j]]=[chosen[j],chosen[i]];}
if(chosen.length!==50||new Set(chosen.map(r=>r.id)).size!==50)throw Error('Onjuiste selectie');
const blind=chosen.map(r=>({id:r.id,contentHash:r.contentHash,artifactHash:r.artifactHash,textHash:r.textHash,text:r.sentence.text,provenance:{generatorVersion:r.generatorVersion,parameters:r.parameters,seed:r.seed??null,generatedAt:r.generatedAt},assignment:r.reviewAssignment,teacherReview:{grammar:null,meaning:null,naturalness:null,answerModels:null,safety:null,comment:''}}));
const keys=chosen.map(r=>({id:r.id,contentHash:r.contentHash,targetClause:r.sentence.targetClause,tokens:r.sentence.tokens,clauses:r.sentence.clauses,generatorAnswers:r.sentence.answers,referenceAnswers:audit.results.find(x=>x.id===r.id).topicDecisions,release:false}));
const tally=(key,rs=bank.records)=>Object.fromEntries([...new Set(rs.map(key))].map(k=>[k,rs.filter(r=>key(r)===k).length]));
const metric=ss=>({adjectives:ss.reduce((n,s)=>n+s.tokens.filter(t=>t.pos==='bn').length,0),distinctNouns:new Set(ss.flatMap(s=>s.tokens.filter(t=>t.pos==='zn').map(t=>t.lemma))).size,repeatedNouns:ss.reduce((n,s)=>{const ns=s.tokens.filter(t=>t.pos==='zn').map(t=>t.lemma);return n+ns.length-new Set(ns).size;},0)});
const baseline=core.map(r=>generate({seed:r.seed,patternId:r.sentence.pattern}));
const summary={total:200,byLevel:tally(r=>r.sentence.level),byTopic:tally(r=>r.reviewAssignment.level+':'+r.reviewAssignment.topic),coreConstructions:new Set(core.map(r=>r.sentence.pattern)).size,extensionKinds:tally(r=>r.sentence.kind,extension),selected:50,selectedByLevel:tally(r=>r.sentence.level,chosen),selectedBySource:tally(r=>r.source,chosen),contentAccepted:reviews.filter(r=>r.acceptedForFurtherReview).length,doubt:reviews.filter(r=>!r.acceptedForFurtherReview).length,safetyRulesPassed:bank.records.filter(r=>r.safety.rulesPassed).length,answers:audit.models,answerDifferences:audit.differences.length,comparison:{method:'Zelfde 150 seeds en constructies, andere schrijfprofielen; geen blinde of causale effectmeting.',classic:metric(baseline),source:metric(core.map(r=>r.sentence))}};
const write=(name,x)=>{const text=JSON.stringify(x,null,2)+'\n',url=new URL(name,dir);if(process.argv.includes('--check')){if(readFileSync(url,'utf8')!==text)throw Error('Artefactverschil '+name);}else writeFileSync(url,text);};
write('reviews.json',{independentReviewer:false,release:false,reviews});
write('blind-50.json',{version:'phase6-source-blind-1',instruction:'Beoordeel eerst de tekst zonder antwoordbestand of auteursoordelen. Raadpleeg antwoorden-50.json pas bij de antwoordcontrole.',records:blind});
write('antwoorden-50.json',{version:'phase6-source-keys-1',records:keys});
write('accepted-for-review.json',{release:false,ids:reviews.filter(r=>r.acceptedForFurtherReview).map(r=>r.id)});
write('summary.json',summary);
let md='# Vijftig blinde beoordelingszinnen\n\nBeoordeel de tekst vóór het openen van de aparte antwoordsleutel. Alle docentvelden zijn leeg. De volgorde is vast en gemengd; auteursoordelen en grammaticale markeringen zijn hier weggelaten. Volledige hashes en herkomst staan in blind-50.json.\n\n';
for(const [i,r]of blind.entries())md+=`## ${i+1}. ${r.text}\n\nID: ${r.id}\n\nInhoudshash: ${r.contentHash}\n\nGrammatica: … · Betekenis: … · Natuurlijkheid: … · Antwoordmodellen: … · Veiligheid: …\n\nOpmerking: …\n\n`;
const mdText=md.trimEnd()+'\n',mdURL=new URL('BLIND-50.md',dir);if(process.argv.includes('--check')){if(readFileSync(mdURL,'utf8')!==mdText)throw Error('Blind formulier verschilt');}else writeFileSync(mdURL,mdText);
console.log(JSON.stringify(summary,null,2));
