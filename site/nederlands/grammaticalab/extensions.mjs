// Afzonderlijke uitbreidingsgenerator. Geen automatische opname in production.mjs.
import {check} from './answers.mjs';
export const extensionKinds = ['hoofd-bijzin','nevenschikking','onderschikking','betrekkelijk','beknopt','actief-passief','naamwoordelijk','voorzetsel-bepaling'];
// Samenhangende situaties: handelende persoon, voorwerp, werkwoord en voltooid deelwoord.
export const situations = [
 ['De kok','de soep','maakt','gemaakt'], ['De monteur','de fiets','controleert','gecontroleerd'],
 ['De leerling','het verslag','schrijft','geschreven'], ['De tuinier','de heg','knipt','geknipt'],
 ['De bakker','het brood','bakt','gebakken'], ['De schilder','de deur','verft','geverfd'],
 ['De fotograaf','de foto','bewerkt','bewerkt'], ['De docent','de toets','bespreekt','besproken'],
 ['De muzikant','het lied','speelt','gespeeld'], ['De ontwerper','het model','tekent','getekend'],
 ['De timmerman','de kast','bouwt','gebouwd'], ['De student','de tekst','vertaalt','vertaald'],
 ['De redacteur','het artikel','leest','gelezen'], ['De onderzoeker','het monster','bekijkt','bekeken'],
 ['De vrijwilliger','de tafel','reinigt','gereinigd'],
];
const backgrounds = [['de pan','pruttelt'],['het wiel','draait'],['de printer','zoemt'],['de zon','schijnt'],['de oven','brandt'],['de verf','droogt'],['de computer','rekent'],['de klas','luistert'],['het publiek','luistert'],['de klant','wacht'],['de lijm','droogt'],['de computer','zoemt'],['de telefoon','rinkelt'],['de centrifuge','draait'],['de vloer','droogt']];
const reasons = [['de gast','wacht'],['de rem','hapert'],['de deadline','nadert'],['de doorgang','dichtgroeit'],['de klant','wacht'],['de lak','afbladdert'],['de klant','wacht'],['de klas','twijfelt'],['het publiek','wacht'],['de klant','wacht'],['de klant','wacht'],['de deadline','nadert'],['de deadline','nadert'],['de uitslag','ontbreekt'],['het oppervlak','kleeft']];
const lower=s=>s[0].toLowerCase()+s.slice(1);
export function generateExtension({kind=extensionKinds[0],variant=0,edition='classic'}={}) {
 if(!['classic','source-v1'].includes(edition))throw Error('Onbekende uitbreidingseditie');
 if(!extensionKinds.includes(kind)||!Number.isInteger(variant)||variant<0||variant>=situations.length) throw Error('Onbekende uitbreiding of variant');
 const source=edition==='source-v1';
 const [agent,object,verb,part]=situations[variant];
 const background=source&&variant===5?['de radio','speelt']:backgrounds[variant],reason=reasons[variant];
 const npClasses=()=> 'lw zn';
 const s={id:`${source?'fase6-source':'fase6'}-${kind}-${variant}`,version:source?'extensions-source-1':'extensions-1',kind,level:'3F',targetClause:'main',tokens:[],clauses:[],relations:[],release:'review-only'};
 if(source){s.edition=edition;s.variant=variant;}
 const clause=(id,type,extra={})=>{const c={id,type,tokens:[],subject:[],pv:[],wg:[],lv:[],mv:[],nwg:[],vv:[],bwb:[],bvb:[],...extra};s.clauses.push(c);return c;};
 clause('main','hoofdzin');
 const add=(text,classes,cid='main',roles=[],extra={})=>{
  const ws=text.split(' '),ps=classes.split(' ');if(ws.length!==ps.length)throw Error('Annotatielengte');
  const c=s.clauses.find(c=>c.id===cid),ids=[];
  ws.forEach((text,i)=>{const id=`${s.id}:${s.tokens.length}`;s.tokens.push({id,text,pos:ps[i],clause:cid,roles:[...roles],...extra});ids.push(id);if(c){c.tokens.push(id);for(const role of roles)c[role].push(id);}});return ids;
 };
 const subj=(text=agent,c='main')=>add(text,'lw zn',c,['subject']);
 const obj=(c='main')=>add(object,'lw zn',c,['lv']);
 const finite=(text=verb,c='main',role='wg')=>add(text,'ww',c,['pv',role],{verbForm:'persoonsvorm'});
 const punct=text=>add(text,'punct',null);
 if(kind==='hoofd-bijzin'||kind==='onderschikking'){
  subj();finite();if(source)add('vandaag','bw','main',['bwb']);obj();clause('sub','bijzin',{function:'bwb',parent:'main'});
  add(kind==='hoofd-bijzin'?'terwijl':'omdat','vw','sub',[],{subtype:'onderschikkend'});
  const pair=kind==='hoofd-bijzin'?background:reason;
  add(pair[0],npClasses(pair[0]),'sub',['subject']);finite(pair[1],'sub');
  s.clauses[0].bwb.push(...s.clauses[1].tokens);s.relations.push({type:'onderschikking',parent:'main',child:'sub'});
 } else if(kind==='nevenschikking'){
  subj();finite();if(source)add('vandaag','bw','main',['bwb']);obj();add('en','vw',null,[],{subtype:'nevenschikkend'});clause('second','hoofdzin');
  add(background[0],npClasses(background[0]),'second',['subject']);
  finite(background[1],'second');s.relations.push({type:'nevenschikking',clauses:['main','second']});
 } else if(kind==='betrekkelijk'){
  subj();punct(',');clause('relative','betrekkelijke bijzin',{parent:'main',function:'bvb',antecedent:s.clauses[0].subject.at(-1)});
  const rel=add('die','vn','relative',['subject'],{subtype:'betrekkelijk',antecedent:s.clauses[0].subject.at(-1)});
  if(source){const item=['het recept','de handleiding','de opdracht','het plan','het recept','het ontwerp','de foto','de opdracht','het programma','het plan','het ontwerp','de opdracht','de tekst','het protocol','de planning'][variant];add(item,'lw zn','relative',['lv']);finite('bekijkt','relative');}
  else{add('vandaag','bw','relative',['bwb']);finite('werkt','relative');}
  punct(',');finite();obj();
  s.clauses[0].subject.splice(2,0,...s.clauses[1].tokens);s.clauses[0].bvb.push(...s.clauses[1].tokens);
  s.relations.push({type:'betrekkelijk',parent:'main',child:'relative',antecedent:s.tokens.find(t=>t.id===rel[0]).antecedent});
 } else if(kind==='beknopt'){
  subj();finite();obj();clause('reduced','beknopte bijzin',{parent:'main',function:'bwb',implicitSubject:[...s.clauses[0].subject]});
  add('om','vw','reduced');
  if(source){
   const purpose=[['de gasten','voeden'],['de veiligheid','beoordelen'],['de resultaten','beschrijven'],['de doorgang','verbreden'],['de klanten','bedienen'],['het hout','beschermen'],['de kleuren','verbeteren'],['de fouten','verklaren'],['het publiek','vermaken'],['het voorstel','verduidelijken'],['de kamer','inrichten'],['de lezers','helpen'],['de inhoud','beoordelen'],['de samenstelling','onderzoeken'],['het buurthuis','verzorgen']][variant];
   add(purpose[0],'lw zn','reduced',['lv']);add('te','infinitiefmarkeerder','reduced');add(purpose[1],'ww','reduced',['wg'],{verbForm:'infinitief'});
  }else{add('op tijd','vz zn','reduced',['bwb']);add('te','infinitiefmarkeerder','reduced');add('stoppen','ww','reduced',['wg'],{verbForm:'infinitief'});}s.clauses[0].bwb.push(...s.clauses[1].tokens);
  s.relations.push({type:'controle',controller:s.clauses[0].subject,child:'reduced'});
 } else if(kind==='actief-passief'){
  add(object[0].toUpperCase()+object.slice(1),'lw zn','main',['subject']);finite(source?'is':'wordt');
  add('door '+lower(agent),'vz lw zn','main',['bwb'],{function:'handelende persoon'});
  add(part,'ww','main',['wg'],{verbForm:'voltooid deelwoord'});s.voice='passief';s.activeCounterpart=`${agent} ${verb} ${object}.`;
 } else if(kind==='naamwoordelijk'){
  subj();finite(source?'was':'is','main','nwg');add('tevreden','bn','main',['nwg'],{function:'naamwoordelijk deel'});s.predicateType='naamwoordelijk';
 } else {
  subj();finite(source?'rekent':'wacht');add('op hulp','vz zn','main',['vv']);
  const place=source?['keuken','garage','bibliotheek','tuin','bakkerij','woning','studio','lokaal','concertzaal','kantoor','werkplaats','bibliotheek','redactie','laboratorium','buurthuis'][variant]:'werkplaats';
  const det=['lokaal','kantoor','laboratorium','buurthuis'].includes(place)?'het':'de';
  add(`in ${det} ${place}`,'vz lw zn','main',['bwb']);
 }
 punct('.');s.text=s.tokens.reduce((t,w)=>t+(t&&w.pos!=='punct'?' ':'')+w.text,'');
 s.supportedTopics=['pv','wg','og','lv','mv','zn','lw','bn','vn','nwg','vv','bwb','bvb','hoofdzin','bijzin'];
 s.answers=Object.fromEntries(s.supportedTopics.map(t=>[t,extensionAnswer(s,t)]));
 validateExtension(s);return s;
}
export function extensionAnswer(s,topic,cid=s.targetClause){
 const c=s.clauses.find(c=>c.id===cid);if(!c)throw Error('Onbekende deelzin');
 if(['zn','lw','bn','vn'].includes(topic))return {woorden:s.tokens.filter(t=>t.pos===topic).map(t=>t.id)};
 if(topic==='og')return {onderwerp:c.subject,gezegde:c.nwg.length?c.nwg:c.wg};
 if(['hoofdzin','bijzin'].includes(topic))return {woorden:s.clauses.filter(c=>topic==='hoofdzin'?c.type==='hoofdzin':c.type!=='hoofdzin').flatMap(c=>c.tokens)};
 if(!['pv','wg','lv','mv','nwg','vv','bwb','bvb'].includes(topic))throw Error('Onbekend onderwerp');
 return {woorden:c[topic]};
}
export function validateExtension(s){
 const ids=new Set(s.tokens.map(t=>t.id));if(ids.size!==s.tokens.length)throw Error('Dubbel token');
 for(const c of s.clauses){
  for(const role of ['tokens','subject','pv','wg','lv','mv','nwg','vv','bwb','bvb'])if(!Array.isArray(c[role])||c[role].some(id=>!ids.has(id)))throw Error('Ongeldige rol');
  if(c.type==='beknopte bijzin'){if(c.pv.length||!c.implicitSubject.length)throw Error('Beknopte bijzin zonder controle');}
  else if(c.pv.length!==1||!c.subject.length)throw Error('Onvolledige deelzin');
  if(c.nwg.length&&(c.wg.length||c.lv.length))throw Error('Onverenigbare gezegdes');
 }
 for(const t of s.tokens)if(t.antecedent&&!ids.has(t.antecedent))throw Error('Ongebonden verwijzing');
 for(const [topic,a] of Object.entries(s.answers||{}))if(!check(extensionAnswer(s,topic),a).correct)throw Error('Afwijkend antwoord');
 return true;
}
export {check as checkExtension};
