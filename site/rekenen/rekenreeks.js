import {deliverResult} from '../wiskunde/rekenlab/browser/delivery.js';

const TIEN=10, MAX_WACHTEND=20;
// Geen afleiding van beheersing of niveau uit deze vaste, begeleide oefeningen.
const REGELS={
 'optellen-aftrekken':['rk.g.008','rk.g.009'],
 tafels:['rk.g.012'],
 delen:['rk.g.008','rk.g.009','rk.g.012','rk.g.014'],
 staartdelen:['rk.g.014'],
 priemgetallen:['rk.g.022','rk.g.023'],
 'klassiek-cijferen':['rk.g.008','rk.g.009','rk.g.012'],
 getalproeven:['rk.g.022'],
 'klassieke-breuken':['rk.g.023','rk.g.029','rk.g.032','rk.g.034','rk.g.035','rk.v.004'],
 worteltrekken:['rk.g.048'],
 meten:['rk.m.001'],
 grafieken:['rk.b.005']
};
const uuid=()=>crypto.randomUUID();
const geldigId=x=>typeof x==='string'&&/^[\w-]{1,60}$/.test(x);
const geldigOpgave=x=>x===undefined||typeof x==='string'&&/^[\w-]{1,100}$/.test(x);
export function maakSamenvatting(id,antwoorden){
 if(!geldigId(id)||antwoorden.length!==TIEN)throw new Error('Rond eerst alle tien opgaven af.');
 const results=antwoorden.map(({skillId,correct},i)=>({
  eventId:id+':a'+i,questionId:id+':q'+i,skillId,correct,
  difficultyRelation:'appropriate',tier:1,variant:'rekenen-stap-voor-stap',helped:true
 }));
 return {contractVersion:'1.0',sessionId:id,eventId:id+':completed',status:'completed',completedTen:true,
  allTenCorrect:results.every(r=>r.correct),results,firstMasteredSkills:[],events:[]};
}

export function reeksModel(route,{storage,locks,verzend=deliverResult,maakId=uuid}={}){
 if(!Object.hasOwn(REGELS,route))throw new Error('Onbekende rekenroute.');
 const key='rekenen_beloning_v1:'+route;
 const geldigResult=r=>r&&REGELS[route].includes(r.skillId)&&typeof r.correct==='boolean'&&geldigOpgave(r.opgaveId);
 const leeg=()=>({actief:{id:maakId(),antwoorden:[]},wachtend:[],laatste:null});
 const round=(r,len)=>r&&geldigId(r.id)&&Array.isArray(r.antwoorden)&&r.antwoorden.length<=len&&r.antwoorden.every(geldigResult);
 function lees(){
  const raw=storage?.getItem(key);
  if(!raw)return null;
  const x=JSON.parse(raw);
  if(!x||!round(x.actief,9)||!Array.isArray(x.wachtend)||x.wachtend.length>MAX_WACHTEND||
    x.wachtend.some(r=>!round(r,TIEN)||r.antwoorden.length!==TIEN)||
    new Set([x.actief.id,...x.wachtend.map(r=>r.id)]).size!==x.wachtend.length+1||
    !(x.laatste===null||Number.isSafeInteger(x.laatste)&&x.laatste>=0))throw new Error('De opgeslagen reeks is onleesbaar.');
  return x;
 }
 function schrijf(x){
  const raw=JSON.stringify(x);
  storage.setItem(key,raw);
  if(storage.getItem(key)!==raw)throw new Error('Opslaan kon niet worden bevestigd.');
 }
 const verzoek=fn=>{
  // Verschillende tabbladen wijzigen dezelfde reeks niet tegelijk. De ontvanger
  // vergrendelt los daarvan zijn geldadministratie en dedupliceert per sessie-ID.
  if(typeof locks?.request!=='function')return Promise.reject(new Error('Opslagbeveiliging is niet beschikbaar.'));
  return locks.request(key,{mode:'exclusive'},fn);
 };
 const voegToe=(skillId,correct,opgaveId)=>verzoek(()=>{
  const a={skillId,correct,...(opgaveId===undefined?{}:{opgaveId})};
  if(!geldigResult(a))throw new Error('Ongeldige afgeronde opgave.');
  const x=lees()??leeg();
  if(opgaveId!==undefined&&x.actief.antwoorden.some(r=>r.opgaveId===opgaveId))return {geteld:false};
  if(x.wachtend.length>=MAX_WACHTEND)throw new Error('Verstuur eerst de opgeslagen reeksen.');
  x.actief.antwoorden.push(a);
  if(x.actief.antwoorden.length===TIEN){
   x.wachtend.push(x.actief); x.actief={id:maakId(),antwoorden:[]};
  }
  schrijf(x);return {geteld:true};
 });
 let bezig;
 function lever(){
  if(bezig)return bezig;
  bezig=(async()=>{
   let item;
   while((item=lees()?.wachtend[0])){
    const {receipt}=await verzend(maakSamenvatting(item.id,item.antwoorden));
    if(receipt?.sessionId!==item.id||!Number.isSafeInteger(receipt.total)||receipt.total<0)throw new Error('Ongeldige muntbevestiging.');
    await verzoek(()=>{
     const x=lees(); if(x?.wachtend[0]?.id!==item.id)return;
     x.wachtend.shift();x.laatste=receipt.total;schrijf(x);
    });
   }
   return lees();
  })().finally(()=>{bezig=null;});
  return bezig;
 }
 return {voegToe,lever,lees,key};
}

export function rekenreeks(wortel,route){
 const paneel=document.createElement('div'), status=document.createElement('p'), retry=document.createElement('button');
 status.className='ol-muted cf-reeks';status.setAttribute('role','status');
 retry.type='button';retry.className='ol-btn-ghost';retry.textContent='Verstuur beloning opnieuw';retry.hidden=true;
 paneel.append(status,retry);wortel.append(paneel);
 let model,versturen=false;
 function toon(){
  const state=model?.lees();
  const aantal=state?.actief.antwoorden.length??0, wachtrij=state?.wachtend.length??0;
  retry.hidden=!wachtrij||versturen;
  const delen=[];
  if(state?.laatste!==null&&state?.laatste!==undefined)delen.push(state.laatste+' munten ontvangen in je Rekenhuis.');
  if(wachtrij)delen.push(versturen?'Beloning wordt doorgestuurd…':'Reeks klaar. De muntbeloning wacht nog op bevestiging.');
  delen.push(aantal+' van 10 opgaven afgerond voor je volgende muntbeloning.');
  status.textContent=delen.join(' ');
 }
 async function stuur(){
  if(versturen||!model?.lees()?.wachtend.length)return;
  versturen=true;toon();
  try{await model.lever();}
  catch{status.textContent='Je reeks is bewaard. Rekenhuis heeft de muntbeloning nog niet bevestigd.';retry.hidden=false;return;}
  finally{versturen=false;}
  toon();
 }
 try{
  model=reeksModel(route,{storage:localStorage,locks:navigator.locks});toon();
  if(model.lees()?.wachtend.length)void stuur().catch(()=>{status.textContent='De muntbeloning is nog niet bevestigd.';retry.hidden=false;});
 }catch{model=null;status.textContent='Muntvoortgang kan op dit apparaat niet worden gelezen. Je kunt wel oefenen.';}
 retry.addEventListener('click',()=>{void stuur().catch(()=>{status.textContent='De muntbeloning is nog niet bevestigd.';});});
 return {heeftKaart(id){try{return model?.lees()?.actief.antwoorden.some(a=>a.opgaveId===id)??false;}catch{return false;}},async voltooid(skillId,correct,id){
  if(!model)return {geteld:false};
  try{const telling=await model.voegToe(skillId,correct,id);toon();void stuur().catch(()=>{status.textContent='De muntbeloning is nog niet bevestigd.';});return telling;}
  catch{status.textContent='Deze opgave kon niet voor munten worden opgeslagen. Je kunt wel verder oefenen.';return {geteld:false};}
 }};
}
