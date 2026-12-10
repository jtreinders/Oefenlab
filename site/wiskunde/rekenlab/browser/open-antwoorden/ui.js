// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {storageKey,readSnapshot,saveSnapshot} from './storage.js';
import {unitOptions} from './contract.js';import {taskIds,task,assessResponse,taskVersions,openSchattingIds} from './assessment.js';import {createRecord,submit,markHelp,review,recordEvent} from './review-record.js';import {readArchive,writeArchive} from './archive.js';
const el=id=>document.getElementById(id);const records=new Map(),drafts=new Map();let current,record;
let storageWritable=true, lastSaved;
function persist(){
 if(!storageWritable||!current)return;
 records.set(current.id,record);drafts.set(current.id,Object.fromEntries(new FormData(el('answer'))));
 try{lastSaved=saveSnapshot(localStorage,lastSaved,records,drafts,current.id);}
 catch{storageWritable=false;el('import-feedback').textContent='! Automatisch bewaren lukt niet. Download je dossier om het te behouden.';}
}
function restore(){
 try{const text=localStorage.getItem(storageKey);lastSaved=text;if(text===null)return;const saved=readSnapshot(text);for(const [id,r]of saved.records)records.set(id,r);for(const [id,d]of saved.drafts)drafts.set(id,d);if(available.includes(saved.active))el('task').value=saved.active;}
 catch{storageWritable=false;el('import-feedback').textContent='! Lokale opslag niet geladen en niet overschreven. Je kunt oefenen en dossiers downloaden.';}
}
function option(select,value,label=value){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);}
const requested = new URLSearchParams(location.search).get('opdracht');
const published = document.body.hasAttribute('data-open-antwoorden');
const estimatePage = published && requested==='schatten';
const available = published ? estimatePage ? openSchattingIds : ['eigen-meetplan'] : taskIds;
if(estimatePage)el('task').closest('label').hidden=false;
for(const id of available)option(el('task'),id,id==='eigen-meetplan'?'Eigen meetplan':id==='meetplan'?'Meetplan met instrumentkaarten':task(id).title??id.replace('schatting-','Schatting: '));
function field(name,label,options=null,textarea=false,decimal=true){const l=document.createElement('label');l.textContent=label;const input=document.createElement(options?'select':textarea?'textarea':'input');input.name=name;input.id=name;if(options){option(input,'','Kies');for(const x of options)option(input,x.value??x,x.label??x);}else if(textarea)input.maxLength=2000;else if(decimal)input.inputMode='decimal';else input.maxLength=200;l.append(input);return l;}
function remember(){if(current){drafts.set(current.id,Object.fromEntries(new FormData(el('answer'))));records.set(current.id,record);}}
function showResponse(){const a=record.attempts.find(a=>a.id===el('attempt').value);if(!a){el('response').textContent='Nog geen antwoord.';return;}const r=a.response,notes=record.reviews.filter(n=>n.attemptId===a.id).map(n=>(n.origin==='import-unverified'?'Ongeverifieerde docentnotitie\n':'Lokale docentnotitie\n')+Object.entries(n.ratings).map(([c,v])=>`${c}: ${v}`).join('; ')+'\n'+n.feedback).join('\n');let text;if(current.kind==='plan')text=Object.entries(current.rubric).map(([k,label])=>label+'\n'+(r[k]??'')).join('\n\n');else if(current.kind==='open-estimate'){
 text=`Schatting: ${r.estimate.value} ${r.estimate.unit}\nEigen referentie: ${r.reference.id} (${r.reference.value} ${r.reference.unit}) × ${r.reference.count}\nToelichting: ${r.explanation}`;
}else{const check=assessResponse(current.id,r);text=`Schatting: ${r.estimate?.value??''} ${r.estimate?.unit??''}\nReferentie: ${r.reference?.value??''} ${r.reference?.unit??''} × ${r.reference?.count??''}\nOnderbouwing: ${r.explanation??''}\n\nDeelcontrole: ${check.number==='reasonable'?'binnen een taakband':check.number==='outside-model'?'buiten de modelband; andere aannamen vragen docentbeoordeling':'getalinvoer controleren'}. Eenheid: ${check.unit==='compatible'?'past bij de grootheid':'controleren'}. Samenhang: ${check.coherence==='consistent'?'past bij het taakmodel':'bespreken'}.\nVrije onderbouwing vraagt altijd docentbeoordeling.`;}el('response').textContent=text+'\n\nDocentnotities:\n'+(notes||'Nog geen notities.');}
function selectReviewVersion(){
 el('teacher').reset();
 el('review-feedback').textContent='';
 el('teacher').querySelector('button').disabled=!el('attempt').value;
 showResponse();
}
function refresh(){el('attempt').replaceChildren();record.attempts.forEach((a,i)=>option(el('attempt'),a.id,`Versie ${i+1} · ${a.helped?'geholpen':'zelfstandig'}`));el('attempt').value=record.attempts.at(-1)?.id??'';selectReviewVersion();el('first').textContent=record.attempts.length?`Eerste antwoord bewaard (${record.attempts[0].helped?'geholpen':'zelfstandig'}). ${record.attempts.length} versie(s).`:'';}
function load(){current=task(el('task').value);record=records.get(current.id)??createRecord(current.id,taskVersions[current.id]);el('title').textContent=current.kind==='plan'?'Eigen meetplan':current.title??'Open schatting';el('prompt').textContent=current.prompt;el('fields').replaceChildren();
 if(current.kind==='plan')for(const [key,label]of Object.entries(current.fields??current.rubric)){
  const input=field(key,label,null,true);
  input.querySelector('textarea').required=true;
  el('fields').append(input);
 }
 else if(current.kind==='open-estimate'){
  for(const [name,label,options,textarea] of [
   ['value','Je schatting'],['unit','Eenheid van je schatting',unitOptions],
   ['reference','Wat gebruik je als referentiemaat?'],['ref-value','Maatgetal van je referentie'],
   ['ref-unit','Eenheid van je referentie',unitOptions],['count','Hoeveel keer past je referentiemaat?'],
   ['explanation','Waarom past deze referentie en hoe kom je tot je schatting?',null,true],
  ])el('fields').append(field(name,label,options,textarea,name!=='reference'));
 }
 else{for(const [name,label,options,textarea]of [['value','Eigen schatting'],['unit','Eenheid',unitOptions],['reference','Referentiemodel',[...current.model.references.map(r=>({value:r.id,label:r.label})),{value:'custom',label:'Eigen referentie'}]],['ref-value','Maatgetal van de referentie'],['ref-unit','Eenheid van de referentie',unitOptions],['count','Aantal referentiematen'],['explanation','Onderbouwing en eigen aannamen',null,true]])el('fields').append(field(name,label,options,textarea));}
 const draft=drafts.get(current.id);if(draft)for(const [key,value]of Object.entries(draft)){const input=el('answer').elements.namedItem(key);if(input)input.value=value;}
 el('rubric').replaceChildren();for(const [key,label]of Object.entries(current.rubric)){
 const criterion=field('rating-'+key,label,['voldoende','bespreken','onvoldoende']);
 criterion.querySelector('select').required=true;
 el('rubric').append(criterion);
}for(const id of ['feedback','hint-text','review-feedback'])el(id).textContent='';for(const [id,kind]of [['hint-text','hint'],['feedback','feedback']])el(id).textContent=record.events.filter(e=>e.kind===kind).at(-1)?.text??'';refresh();
}
el('task').onchange=()=>{remember();load();persist();};
el('answer').oninput=persist;el('attempt').onchange=selectReviewVersion;
el('hint').onclick=()=>{record=markHelp(record,current.hint);records.set(current.id,record);el('hint-text').textContent=current.hint;persist();};
el('answer').onsubmit=event=>{event.preventDefault();const data=Object.fromEntries(new FormData(event.target)),response=current.kind==='plan'?data:{estimate:{value:data.value,unit:data.unit},reference:{id:data.reference,value:data['ref-value'],unit:data['ref-unit'],count:data.count},explanation:data.explanation};
 const result=assessResponse(current.id,response);
 if(current.kind==='open-estimate'&&result.decision==='revise'){
  el('feedback').textContent=result.problems.join(' ');
  persist();
  return;
 }
 record=submit(record,response);records.set(current.id,record);refresh();
 el('feedback').textContent=current.kind==='open-estimate'
 ? 'Schatting bewaard voor docentfeedback.'
 :current.kind==='plan'?'! Plan bewaard. Docentbeoordeling vereist.':result.number==='invalid'?'! Vul een positief getal met komma of punt in.':result.unit!=='compatible'?'! Kies een eenheid voor de gevraagde grootheid.':`${result.number==='reasonable'?'✓ Binnen een taakband.':'! Buiten de taakband: andere aannamen kunnen verdedigbaar zijn.'} ${result.reference==='supported'?'De referentiemaat past bij een taakmodel.':'Bespreek de referentiemaat met de docent.'} ${result.coherence==='consistent'?'De referentierekening past bij je schatting.':'Controleer de samenhang met je referentierekening.'} Een docent beoordeelt je redenering; dit is geen beheersingsscore.`;record=recordEvent(record,'feedback',el('feedback').textContent);records.set(current.id,record);persist();};
el('teacher').onsubmit=event=>{event.preventDefault();try{const ratings=Object.fromEntries(Object.keys(current.rubric).map(k=>[k,el('rating-'+k).value]));record=review(record,el('attempt').value,ratings,el('comment').value);records.set(current.id,record);selectReviewVersion();el('review-feedback').textContent='✓ Feedback bij deze versie bewaard. Geen automatisch beheersingsbewijs.';persist();}catch(error){el('review-feedback').textContent='! '+error.message;}};
el('download').onclick=()=>{const url=URL.createObjectURL(new Blob([writeArchive(record)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=`${current.id}-antwoorddossier.json`;a.click();URL.revokeObjectURL(url);};
el('upload').onchange=async()=>{try{const file=el('upload').files[0];if(!file||file.size>1000000)throw Error('Te groot');const imported=readArchive(await file.text(),available);if(records.get(imported.taskId)?.attempts.length)throw Error('Deze taak heeft al lokale antwoorden. Gebruik een apart browserprofiel, of download eerst je huidige dossier voordat je lokale gegevens wist.');remember();records.set(imported.taskId,imported);el('task').value=imported.taskId;load();persist();el('import-feedback').textContent='✓ Lokaal dossier geopend. Herkomst en docentidentiteit zijn niet geverifieerd. Automatische beoordeling wordt opnieuw uit taakgegevens berekend.';}catch(error){el('import-feedback').textContent='! Dossier niet geladen: '+error.message;}};for(const [id,event]of [['hint','onclick'],['answer','onsubmit'],['download','onclick']]){
 const action=el(id)[event];el(id)[event]=e=>{const previous=record;try{return action(e);}catch(error){e?.preventDefault();record=previous;records.set(current.id,record);persist();refresh();el('hint-text').textContent='';el('feedback').textContent='! '+error.message;}};
}
restore();
if(estimatePage)el('back-to-lab').href='../index.html?module=M&vaardigheid=rk.m.002&tab=vrij';
if(available.includes(requested))el('task').value=requested;
load();
