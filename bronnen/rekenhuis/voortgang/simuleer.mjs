// Deterministisch verwachtingsmodel; geen productie-mutatie of leerlingopslag.
// Node >=20. --check schrijft niets en controleert alle afgeleide bestanden.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {basis,items,proposals,sets,levels,rights,label,threshold,proofNeed,masteryNeed,economies,profiles,multiplier,levelOf,isBuild,awardSets,extraCoins,growthProof} from './ontwerp.mjs';
import {catalog,building,rules} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {outdoorProjects} from '../../../site/wiskunde/rekenhuis/estate-config.mjs';
import {fitsOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';
import {newGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
// Eén traject per JSON-regel houdt de volledige dataset controleerbaar in een PR.
const jsonDocument=value=>'{\n'+Object.entries(value).map(([key,part])=>'  '+JSON.stringify(key)+': '+(Array.isArray(part)?'[\n'+part.map(row=>'    '+JSON.stringify(row)).join(',\n')+'\n  ]':JSON.stringify(part))).join(',\n')+'\n}\n';
const out=new URL('../../../overdracht/rekenhuis-fase5f/',import.meta.url);
const weekly=[3,5,10,21],caps=[2,3,5,Infinity],models=['A','B','C'];
const fmt=n=>Number(n.toFixed(2)),csv=rows=>rows.map(row=>row.map(v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v??'').join(',')).join('\n')+'\n';
const table=(head,rows)=>'| '+head.join(' | ')+' |\n| '+head.map(()=>'---').join(' | ')+' |\n'+rows.map(r=>'| '+r.join(' | ')+' |').join('\n')+'\n';
const week=(n,f)=>n===null?'niet bereikt':fmt(n/f);
const nameCap=x=>Number.isFinite(x)?String(x):'geen';
const startState=()=>({coins:25,earned:0,spent:0,xp:0,proofs:0,mastered:0,owned:new Set(),awards:new Map()});
const reading=sets.find(s=>s.id==='reading');
function actions(economy){return [
 ...reading.ids.map(id=>({id,price:items.find(i=>i.id===id).price,item:true})),
 {id:'build:small',price:economy.small,mark:'room'},
 {id:'parcel:projects',price:economy.parcel,mark:'parcel'},
 ...outdoorProjects.find(p=>p.id==='sport-football').stages.map((s,i)=>({id:'sport-football:'+(i+1),price:s.price*economy.factor,mark:i===0?'sportStart':i===2?'football':null}))
];}
export function simulate({profile,frequency,model='C',cap=2,economy='A',gate='hybride',policy='album',legacy=false,setsEnabled=true,learning=true,booster=1,compound=false,horizon=520,seed=null}){
 const s=startState(),shop=legacy?items.filter(i=>!i.proposed):items,route=actions(economies[economy]);
 let routeIndex=policy==='album'?route.length:0;
 const completion=[{id:'build:large',price:economies[economy].large},{id:'build:floor',price:economies[economy].floor},{id:'parcel:garden',price:economies[economy].parcel},...outdoorProjects.filter(p=>p.id!=='sport-football').flatMap(p=>p.stages.map((stage,i)=>({id:p.id+':'+(i+1),price:stage.price*economies[economy].factor})))];
 let completionIndex=0,furnitureSpent=0;
 const times={room:null,parcel:null,sportStart:null,football:null,catalog:null,allSets:null,cap:null,completeContent:null},levelTimes=Array(20).fill(null),setTimes={},purchaseTimes={},trace=[];levelTimes[0]=0;
 let snap52=null,boostersBought=0,randomState=seed??1,remainder=0;
 const random=()=>{randomState=(Math.imul(1664525,randomState)+1013904223)>>>0;return randomState/4294967296;};
 const buy=(id,price,step)=>{assert.ok(s.coins+1e-8>=price);s.coins-=price;s.spent+=price;if(step?.item||!step){s.owned.add(id);furnitureSpent+=price;}if(step?.mark)times[step.mark]??=t;if(isBuild(id))purchaseTimes[id]??=t;};
 let t=0;
 for(t=1;t<=horizon*frequency;t++){
  const previousMultiplier=multiplier(model,s.awards.size,cap);
  let temp=1;
  if(booster>1&&s.coins>=rules.boosters[booster===2?'double':'triple'].price){const price=rules.boosters[booster===2?'double':'triple'].price;s.coins-=price;s.spent+=price;temp=booster;boostersBought++;}
  const newMastery=learning?Math.min(28,Math.floor((t/frequency+1e-9)/profile.masteryEvery)):0;
  const masteryBonus=(newMastery-s.mastered)*rules.mastery;s.mastered=newMastery;
  s.proofs=learning?Math.max(newMastery,Math.min(28,Math.floor((t/frequency+1e-9)/profile.growthEvery))):0;
  let answerBase=profile.answers,eligibleBase=profile.eligible,seriesBonus=profile.bonuses;
  if(seed!==null){answerBase=0;eligibleBase=0;let correct=0;for(let i=0;i<10;i++)if(random()<profile.p){correct++;const base=i<profile.below?rules.answers.below:rules.answers.appropriate;answerBase+=base;if(i>=profile.below)eligibleBase+=base;}seriesBonus=rules.completed+(correct===10?rules.perfect:0);}
  let permanentExtra=eligibleBase*(previousMultiplier-1);
  if(seed!==null){const paid=extraCoins(eligibleBase,Math.round(previousMultiplier*10000),remainder);permanentExtra=paid.extra;remainder=paid.remainder;}
  const temporaryExtra=eligibleBase*(temp-1)*(compound?previousMultiplier:1);
  const income=answerBase+seriesBonus+permanentExtra+temporaryExtra+masteryBonus;
  s.coins+=income;s.earned+=income;
  // XP telt uitsluitend niet-vermenigvuldigde passende/hogere antwoorden en reeksbonussen.
  s.xp+=eligibleBase+seriesBonus;
  const level=levelOf(s,gate);
  for(let n=1;n<=level;n++)levelTimes[n-1]??=t;
  const open=new Set([...rights].filter(([id,l])=>gate==='geen'||(gate==='hybride'&&isBuild(id)?s.xp>=threshold(l):level>=l)).map(([id])=>id));
  // Aankopen na resultaat; geen bonus op de reeks waarmee een set wordt gekocht.
  if(policy!=='album'&&routeIndex<route.length){
   while(routeIndex<route.length){const a=route[routeIndex];if(a.item&&s.owned.has(a.id)){routeIndex++;continue;}if(!open.has(a.id)||s.coins+1e-8<a.price)break;buy(a.id,a.price,a);routeIndex++;}
  }
  if(routeIndex===route.length||policy==='mix'){
   while(true){
    const available=shop.filter(i=>!s.owned.has(i.id)&&open.has(i.id));if(!available.length)break;
    // Eerst de goedkoopste afmaakbare set; daarna goedkoopste los artikel.
    const completable=setsEnabled?sets.filter(set=>!s.awards.has(set.id)&&open.has('set:'+set.id)&&set.ids.every(id=>s.owned.has(id)||open.has(id))).map(set=>({...set,missing:set.ids.filter(id=>!s.owned.has(id))})).filter(set=>set.missing.length):[];
    completable.sort((a,b)=>a.missing.reduce((n,id)=>n+items.find(i=>i.id===id).price,0)-b.missing.reduce((n,id)=>n+items.find(i=>i.id===id).price,0));
    const targets=completable.length?available.filter(i=>completable[0].missing.includes(i.id)):available;
    targets.sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id,'en'));
    const next=targets[0],budget=routeIndex===route.length?Infinity:Math.max(0,25+.25*s.earned-furnitureSpent);if(!next||s.coins+1e-8<next.price||budget+1e-8<next.price)break;buy(next.id,next.price);
   }
  }
  if(setsEnabled)for(const set of sets)if(!s.awards.has(set.id)&&open.has('set:'+set.id)&&set.ids.every(id=>s.owned.has(id))){s.awards.set(set.id,t);setTimes[set.id]=t;}
  const m=multiplier(model,s.awards.size,cap);
  if(Number.isFinite(cap)&&m===cap)times.cap??=t;
  if(shop.every(i=>s.owned.has(i.id)))times.catalog??=t;
  if(s.awards.size===sets.length)times.allSets??=t;
  if(policy!=='album'&&times.catalog!==null&&routeIndex===route.length){while(completionIndex<completion.length){const action=completion[completionIndex];if(!open.has(action.id)||s.coins+1e-8<action.price)break;buy(action.id,action.price,action);completionIndex++;}if(completionIndex===completion.length)times.completeContent??=t;}
  assert.ok(s.coins>=-1e-7&&Math.abs(s.coins-(25+s.earned-s.spent))<1e-6);if(seed!==null){assert.ok(Number.isSafeInteger(s.coins));assert.ok(Number.isSafeInteger(s.earned));}
  if(t%frequency===0&&t/frequency<=52)trace.push({week:t/frequency,earned:fmt(s.earned),coins:fmt(s.coins),xp:fmt(s.xp),level,sets:s.awards.size,multiplier:m,items:s.owned.size,room:times.room!==null,football:times.football!==null});
  if(t===52*frequency)snap52={level,sets:s.awards.size,multiplier:m,items:s.owned.size,coins:fmt(s.coins),earned:fmt(s.earned),xp:fmt(s.xp),proofs:s.proofs,mastered:s.mastered,nextIncome:fmt(profile.answers+profile.bonuses+profile.eligible*(m-1)),boostersBought};
  if(t>=52*frequency&&times.catalog!==null&&(!setsEnabled||times.allSets!==null)&&(policy==='album'||times.completeContent!==null))break;
 }
 return {profile:profile.id,frequency,model,cap:nameCap(cap),economy,gate,policy,legacy,learning,booster,compound,seed,at52:snap52,times,levelTimes,setTimes,purchaseTimes,trace,stopWeek:fmt(Math.min(t,horizon*frequency)/frequency)};
}
// Alleen in-memory geometrieproef met de echte huidige plaatsingsfunctie.
const geometric=newGame();geometric.estate.parcels.push({id:'proefgrond',x:20,y:-4,width:24,depth:24,kind:'projects',name:'Proef'});
for(const [type,x,y]of [['sport-football',20,-4],['sport-pool',30,-4],['sport-tennis',20,3],['sport-basketball',28,3],['sport-skate',34,3],['sport-stand',38,-4]]){
 assert.ok(fitsOutdoor(geometric,{id:'project:'+type,catalogId:type},x,y,0),type);
 geometric.estate.projects.push({id:type,type,phase:outdoorProjects.find(p=>p.id===type).stages.length,placement:{roomId:'outdoors',x,y,rotation:0}});
}
const priorE=JSON.parse(fs.readFileSync(new URL('../../../overdracht/rekenhuis-fase5e/resultaten.json',import.meta.url),'utf8'));
assert.deepEqual(proposals.map(i=>[i.name,i.price]),priorE.items);
// Structurele controles voorkomen verborgen artikelvoorstellen en dubbel getelde rechten.
assert.equal(rights.size,levels.reduce((n,l)=>n+l.unlocks.length,0));
assert.ok(levels.every(l=>l.unlocks.length===4));
for(const i of items)assert.ok(rights.has(i.id));
for(const s of sets){assert.ok(rights.has('set:'+s.id));for(const id of s.ids)assert.ok(items.some(i=>i.id===id));}
for(const p of outdoorProjects)for(let n=1;n<=p.stages.length;n++)assert.ok(rights.has(p.id+':'+n));
for(let n=2;n<=20;n++)assert.ok(threshold(n)-threshold(n-1)>threshold(n-1)-threshold(n-2));
// Terugwerkende ontwerperkenning van geldig huidig bezit, zonder muntbetaling.
for(const [ownedIds,expectedCount,expectedFactor]of [[catalog.filter(i=>i.style==='cozy-nature').map(i=>i.id),3,1.45],[catalog.map(i=>i.id),9,1.95]]){
 const old=startState();old.owned=new Set(ownedIds);awardSets(old,'geen',0);assert.equal(old.awards.size,expectedCount);assert.equal(multiplier('C',old.awards.size,2),expectedFactor);assert.equal(old.coins,25);assert.equal(old.earned,0);
}
// Afronding over meerdere ontvangsten en level-uitgaven onafhankelijk van saldo.
let carry=0,paid=0;for(let n=0;n<20;n++){const next=extraCoins(1,11500,carry);carry=next.remainder;paid+=next.extra;}assert.equal(paid,3);assert.equal(carry,0);
assert.deepEqual(extraCoins(15,20000),{extra:15,remainder:0});
assert.throws(()=>extraCoins(1,9000));
const state=startState();state.owned=new Set(reading.ids);state.xp=threshold(4);const once=awardSets(state,'hybride',1);assert.deepEqual(once,['reading']);assert.deepEqual(awardSets(state,'hybride',2),[]);state.owned.clear();assert.deepEqual(awardSets(state,'hybride',2),[]);assert.equal(state.awards.size,1);
assert.equal(levelOf({...state,coins:0}),levelOf({...state,coins:1000}));
assert.ok(!growthProof(Array.from({length:20},(_,i)=>({correct:true,helped:true,relation:'appropriate',skillId:'a.mul',eventId:'a'+i,questionId:'q'+i,variant:String(i%2),session:String(i%2)}))));
assert.ok(growthProof(Array.from({length:4},(_,i)=>({correct:true,helped:false,relation:'appropriate',skillId:'a.mul',eventId:'a'+i,questionId:'q'+i,variant:String(i%2),session:String(i%2)}))));
const runs=[];
for(const model of models)for(const cap of caps)for(const economy of Object.keys(economies))for(const profile of profiles)for(const frequency of weekly)for(const policy of ['album','bouw','mix'])runs.push(simulate({model,cap,economy,profile,frequency,policy}));
const baselines=[];
for(const economy of Object.keys(economies))for(const profile of profiles)for(const frequency of weekly)for(const policy of ['album','bouw','mix'])for(const legacy of [true,false])for(const learning of [false,true])baselines.push(simulate({model:'geen',cap:Infinity,economy,profile,frequency,policy,gate:'geen',legacy,setsEnabled:false,learning}));
const gates=[];
for(const gate of ['munten','beheersing','hybride'])for(const profile of profiles)for(const frequency of weekly)gates.push(simulate({gate,profile,frequency,economy:'A',policy:'album'}));
const noLearning=weekly.map(frequency=>simulate({profile:profiles[1],frequency,learning:false,economy:'A'}));
const boosterRuns=[];
for(const profile of profiles)for(const frequency of [5,10])for(const booster of [1,2,3])for(const compound of [false,true])boosterRuns.push(simulate({profile,frequency,booster,compound,economy:'A',policy:'mix'}));
const feedback=[];
for(const profile of profiles)for(const frequency of weekly){
 const control=simulate({profile,frequency,model:'geen',cap:Infinity,economy:'C',policy:'mix'});
 for(const model of models){const active=runs.find(r=>r.model===model&&r.cap===(model==='B'?'geen':'2')&&r.profile===profile.id&&r.frequency===frequency&&r.economy==='C'&&r.policy==='mix');
 const nth=(r,n)=>{const earned=Object.values(r.setTimes).toSorted((a,b)=>a-b);return week(earned[n-1]??null,frequency);};
 feedback.push([model,profile.id,frequency,nth(control,1),nth(active,1),nth(control,5),nth(active,5),nth(control,10),nth(active,10),week(control.times.catalog,frequency),week(active.times.catalog,frequency)]);
 }
}
const monteCarlo=[];
for(const model of models)for(const profile of profiles)for(const frequency of weekly){
 const samples=Array.from({length:32},(_,i)=>simulate({profile,frequency,model,cap:model==='B'?Infinity:2,economy:'C',policy:'mix',horizon:52,seed:1729+i}));
 const percentile=(values,q)=>{const sorted=values.toSorted((a,b)=>a-b);return fmt(sorted[Math.floor((sorted.length-1)*q)]);};
 const distribution=key=>[.1,.5,.9].map(q=>percentile(samples.map(r=>r.at52[key]),q)).join(' / ');
 monteCarlo.push([model,profile.id,frequency,distribution('earned'),distribution('sets'),samples.filter(r=>r.times.room!==null).length,samples.filter(r=>r.times.football!==null).length,samples.filter(r=>r.times.catalog!==null).length]);
}
const head=['Model','Maximum','Economie','Profiel','Reeksen/week','Kooppad','Level week52','Sets week52','M week52','Munten/reeks na52 zonder beheersing/booster','Eerste kamer (wk)','Voetbal af (wk)','Alle 46 items (wk)','Alle sets (wk)','Maximum bereikt (wk)','Alle inhoud éénmaal (wk)'];
const asRow=r=>[r.model,r.cap,r.economy,r.profile,r.frequency,r.policy,r.at52.level,r.at52.sets,r.at52.multiplier,r.at52.nextIncome,week(r.times.room,r.frequency),week(r.times.football,r.frequency),week(r.times.catalog,r.frequency),week(r.times.allSets,r.frequency),week(r.times.cap,r.frequency),week(r.times.completeContent,r.frequency)];
const preferred=r=>r.model==='C'&&r.cap==='2'&&r.gate==='hybride';
const files={};
files['zelfversterking.md']='# Kopen volgende sets met eerdere bonussen\n\nE3, mixpad. Controle heeft dezelfde levels, setrechten en leerbewijsschema’s maar nul permanente uitbetaling. A/C hebben maximum2; B is onbegrensd. Sets worden in beide gevallen pas na echte betaling toegekend. Datums zijn actieve weken; de vijfde/tiende set is volgorde van verwerving, niet een specifieke set-ID.\n\n'+table(['Model','Profiel','Reeksen/week','Set1 zonder','Set1 met','Set5 zonder','Set5 met','Set10 zonder','Set10 met','Catalogus zonder','Catalogus met'],feedback);
files['stochastisch.md']='# Gevoeligheid voor wisselende antwoorden\n\n32 reproduceerbare seeds per combinatie, 1152 trajecten van 52 weken. Onafhankelijke antwoorden met dezelfde vaste kansen; identieke externe leerschema’s als hoofdmodel. E3, mixpad (25% artikelbudget tijdens bouwen). A/C maximum2, B zonder maximum. P10 / mediaan / P90 zijn simulatiekwantielen, geen betrouwbaarheidsintervallen over echte leerlingen. Integer uitbetaling met bewaarde afrondingsrest. Aantallen rechts: bereikt vóór of op week52 uit 32.\n\n'+table(['Model','Profiel','Reeksen/week','Verdiend week52 P10/P50/P90','Sets week52 P10/P50/P90','Kamer','Voetbal','Alle46'],monteCarlo);
files['levelgrenzen.md']='# Twintig levels — vier unieke rechten per level\n\nXP zijn voorgestelde onvermengde voortgangspunten; geen uitgeefbaar saldo. Bouwrechten volgen de XP-grens ook als het leerbewijs nog ontbreekt. Zie hoofdrapport.\n\n'+table(['Level','XP totaal','XP extra','Verschillende groeibewijzen','Beheersingen in uitsluitend-beheersingsmodel','Vier ontgrendelingen'],levels.map(l=>[l.level,l.xp,l.level===1?0:l.xp-threshold(l.level-1),l.proofs,l.mastery,l.unlocks.map(id=>`${label(id)} (${id})`).join('; ')]));
files['levelvarianten.md']='# Twintig, dertig of veertig levels\n\nZelfde eindgrens 3040 XP en maximaal vier leerbewijzen. Genormaliseerde grenzen voor 30/40 zijn uitsluitend vergelijkingscurven, geen extra inhoud. Twintig concrete levels met vier rechten verbruiken alle 80 huidige/5E/album/bouwrechten. Daaronder zijn dertien vervolgfasen van sport; het zijn 67 verschillende hele doelen, geen tachtig verschillende producten. Bij 30 levels ontbreken minimaal 40 en bij 40 ontbreken minimaal 80 rechten voor vier echte ontgrendelingen per level. Die worden niet bijverzonnen.\n\n'+table(['Levels','Grensformule','Beschikbaar per level gemiddeld','Minimaal tekort voor 4 rechten per level','Hele doelen per level (67 totaal)','XP kwart / helft / drie kwart / slot'],[20,30,40].map(n=>[n,`round(3040 × (L−1) × L / (${n-1} × ${n}))`,fmt(80/n),Math.max(0,4*n-80),fmt(67/n),[Math.ceil(n/4),Math.ceil(n/2),Math.ceil(3*n/4),n].map(l=>Math.round(3040*(l-1)*l/((n-1)*n))).join(' / ')]));
files['sets.md']='# Exacte setdefinities\n\nIeder artikel één keer in eigen bezit; hetzelfde exemplaar mag in verschillende sets tellen. Catalogusprijs hieronder is de som zonder overlapkorting. Geen bundelaankoop.\n\n'+table(['Set-ID','Naam','Exacte vereiste artikel-ID’s','Losse totaalprijs','Albumrecht vanaf level'],sets.map(s=>[s.id,s.name,s.ids.join(', '),s.ids.reduce((n,id)=>n+items.find(i=>i.id===id).price,0),rights.get('set:'+s.id)]));
files['einddoelen.md']='# Blijven grote doelen betekenisvol bij een hoge factor?\n\nVanaf nul saldo, al ontgrendeld, geen nieuwe sets, beheersing of tijdelijke boosters. Voetbal en zwembad hieronder zijn herhaalde projecten op reeds betaalde vrije sportgrond. Tijd in hele reeksen en actieve weken bij vijf/tien per week.\n\n'+table(['Profiel','M','Kleine kamer C 400','Tuinhuisje 750','Voetbal A 3000','Voetbal C 1500','Zwembad A 5000','Zwembad C 2500'],profiles.flatMap(p=>[1,2,3,5].map(m=>[p.id,m,...[400,750,3000,1500,5000,2500].map(cost=>{const n=Math.ceil(cost/(p.answers+p.bonuses+p.eligible*(m-1)));return `${n} reeksen; ${fmt(n/5)} / ${fmt(n/10)} wk`;})])));
files['multipliers.md']='# Multiplier na werkelijk verdiende sets\n\nA: +0,15 per set; B: ×1,15 per set; C: viermaal +0,15, viermaal +0,075, daarna +0,05. De eerste tien sets zijn concreet ontworpen. Rijen boven tien zijn uitsluitend uitbreidingsstresstest, geen nieuwe sets. Afronden multiplier naar beneden op vier decimalen.\n\n'+table(['Sets','A max2','A max3','A max5','A vrij','B max2','B max3','B max5','B vrij','C max2','C max3','C max5','C vrij'],[0,1,2,3,4,5,6,7,8,9,10,12,20,30,40].map(n=>[n,...models.flatMap(model=>caps.map(cap=>multiplier(model,n,cap)))]));
files['simulaties.csv']=csv([head,...runs.map(asRow)]);
files['voorkeursmodel.md']='# C met maximum ×2 — alle profielen en frequenties\n\nActieve weken; extra simulatie na week 52 loopt maximaal tot week 520. Niet bereikt betekent geen voltooiing binnen die grens. Bouwpad koopt leeshoek, kamer, sportgrond, voetbal en daarna overige artikelen. Mixpad besteedt tijdens bouwen maximaal 25% van de inkomsten plus start25 aan artikelen; daarna vervalt die grens. Dit is een rekenstrategie, geen spelregel. Albumpad koopt alleen artikelen. Daarna koopt bouw/mix ook de overige voorzieningen eenmaal.\n\n'+table(head,runs.filter(preferred).map(asRow));
files['modelvergelijking.md']='# A/B/C — eerlijke vergelijking van maxima\n\nGemiddeld antwoordprofiel, vijf reeksen/week, alle drie bouwprijslijsten, drie kooppaden; alle combinaties staan in CSV.\n\n'+table(head,runs.filter(r=>r.profile==='gemiddeld'&&r.frequency===5).map(asRow));
files['baselines.md']='# Referenties zonder 5F-levels of permanente bonussen\n\nOude catalogus: 36 artikelen. E1/E2/E3: dezelfde A/B/C-bouwtotalen met 46 artikelen uit 5E. Beheersingsschema aan/uit afzonderlijk vermeld; uit stemt overeen met de aanname van 5D. Bouwpad koopt eerst leeshoek 33, kleine kamer, sportkavel en voetbal; dit is een ander beginpakket dan de historische 5D-route van 285.\n\n'+table(['Economie','Catalogus','Profiel','Reeksen/week','Kooppad','Leerschema','Kamer wk','Voetbal wk','Hele catalogus wk','Alle inhoud éénmaal wk'],baselines.map(r=>[r.economy+(r.legacy?'':' / E'+({A:1,B:2,C:3}[r.economy])),r.legacy?'36 bestaand':'46 incl. 5E',r.profile,r.frequency,r.policy,r.learning?'aan':'uit',week(r.times.room,r.frequency),week(r.times.football,r.frequency),week(r.times.catalog,r.frequency),week(r.times.completeContent,r.frequency)]));
files['levelmodellen.md']='# Ontgrendeling op munten, beheersing of hybride\n\nC-bonus max2 en bouwprijzen A bij alle drie modellen. De leerbewijsschema’s zijn externe aannames, geen door oefenen veroorzaakte beheersingsvoorspelling.\n\n'+table(['Model','Profiel','Reeksen/week','Level week52','Sets week52','Volledige catalogus wk','Level20 wk'],gates.map(r=>[r.gate,r.profile,r.frequency,r.at52.level,r.at52.sets,week(r.times.catalog,r.frequency),week(r.levelTimes[19],r.frequency)]))+'\n## Nul nieuwe leerbewijzen\n\n'+table(['Reeksen/week','Level week52','XP week52','Sets week52','Catalogus wk'],noLearning.map(r=>[r.frequency,r.at52.level,r.at52.xp,r.at52.sets,week(r.times.catalog,r.frequency)]));
files['tijdlijnen.md']='# Eerste bereikmomenten — voorkeursmodel, economie A\n\nElke cel: actieve weken vanaf nieuw profiel. Leerbewijs is een afzonderlijke aanname.\n\n'+table(['Profiel','Reeksen/week','Kooppad',...levels.map(l=>'L'+l.level),...sets.map(s=>s.id)],runs.filter(r=>preferred(r)&&r.economy==='A').map(r=>[r.profile,r.frequency,r.policy,...r.levelTimes.map(n=>week(n,r.frequency)),...sets.map(s=>week(r.setTimes[s.id]??null,r.frequency))]));
files['boosters.md']='# Tijdelijke boosters — aparte gevoeligheidsproef\n\nC max2, economie A, mixpad (25% artikelbudget tijdens bouwen). Telkens kopen vóór een reeks indien betaalbaar; geen gratis startbooster gerekend. Stapelen nee: permanente en tijdelijke extra’s onafhankelijk over de basis. Stapelen ja: permanente factor vermenigvuldigt ook tijdelijke extra’s. Prijzen/duur blijven de bestaande; dit is geen koopadvies.\n\n'+table(['Profiel','Reeksen/week','Tijdelijke factor','Extra’s vermenigvuldigen','Gekocht in52wk','Saldo week52','Verdiend week52','Kamer wk','Voetbal wk','Catalogus wk'],boosterRuns.map(r=>[r.profile,r.frequency,r.booster,r.compound?'ja':'nee',r.at52.boostersBought,r.at52.coins,r.at52.earned,week(r.times.room,r.frequency),week(r.times.football,r.frequency),week(r.times.catalog,r.frequency)]));
const scopes=[];
for(const p of profiles)for(const m of [1,2,3,5])for(const temp of [1,2,3]){
 const t=p.eligible*(temp-1),answerOnly=p.answers+p.bonuses+p.eligible*(m-1)+t;
 scopes.push([p.id,m,temp,fmt(answerOnly),fmt(p.answers*m+p.bonuses+t),fmt(answerOnly+p.bonuses*(m-1)),fmt(answerOnly+20),fmt(answerOnly+20*m),fmt(p.answers+p.bonuses+p.eligible*(m*temp-1))]);
}
const constructionIds=['build:small','build:large','build:floor','parcel:projects','parcel:garden',...outdoorProjects.flatMap(p=>[p.id+':1',p.id+':'+p.stages.length])];
const constructionRows=runs.filter(r=>preferred(r)&&r.policy==='mix').map(r=>[r.economy,r.profile,r.frequency,...constructionIds.map(id=>week(r.purchaseTimes[id]??null,r.frequency))]);
const constructionHead=['Prijslijst','Profiel','Reeksen/week',...constructionIds.map(id=>label(id))];
files['bouwmomenten.md']='# Werkelijk betaalde bouwmomenten — voorkeursmodel, mixpad\n\nActieve weken tot maximaal520. Eerste kamer, sportgrond en voetbal vóór de overige catalogus; daarna grote kamer, verdieping, extra tuin en de vijf overige projecten in catalogusvolgorde. Andere volgorden geven andere aankoopmomenten. Dit zijn betaalde stappen op dit pad, geen voorspelling van de vroegst mogelijke datum voor ieder los doel. Bij ieder sportproject staan eerste en laatste oude hoofdfase; 5E-deelstappen zijn nog niet geïmplementeerd.\n\n'+table(constructionHead,constructionRows);
files['bouwmomenten.csv']=csv([constructionHead,...constructionRows]);
files['bonusgrondslag.md']='# Waarover wordt vermenigvuldigd?\n\nVerwachtingsmunten per reeks vóór boosterkoopprijs, met hoogstens één nieuwe beheersing in de twee beheersingskolommen. Geen beheersing in de andere kolommen. Antwoordkeuze in de eerste kolom is uitsluitend goed passend/hoger.\n\n'+table(['Profiel','Permanent','Tijdelijk','Alleen passende/hogere antwoordbasis','Alle antwoordbasis incl. onder','Ook reeksbonussen','Beheersing ongewijzigd +20','Beheersing ook ×M','Ook tijdelijke extra’s ×M'],scopes);
// Graphs: generated standalone SVG, all fonts local/system, no runtime scripts.
const colors=['#1d4fd8','#17703f','#8a5a00','#6d28d9'];
const graph=(title,series,key,maxY)=>{const x=w=>65+w/52*720,y=v=>390-v/maxY*310;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 470" role="img" aria-label="${title}"><rect width="1000" height="470" fill="white"/><g font-family="sans-serif" font-size="14" fill="#16233b"><text x="35" y="30" font-size="22">${title}</text>${[0,13,26,39,52].map(w=>`<path d="M${x(w)} 60V390" stroke="#ddd"/><text x="${x(w)-8}" y="415">${w} wk</text>`).join('')}${[0,.25,.5,.75,1].map(f=>`<text x="5" y="${y(f*maxY)}">${Math.round(f*maxY)}</text>`).join('')}${series.map((s,i)=>`<polyline points="${[{week:0,[key]:0},...s.trace].flatMap((p,i,list)=>key==='build'&&i?[{week:p.week,[key]:list[i-1][key]},p]:[p]).map(p=>`${x(p.week)},${y(p[key])}`).join(' ')}" stroke="${colors[i]}" stroke-width="3" fill="none"/><text x="${70+(i%2)*400}" y="${440+Math.floor(i/2)*20}" fill="${colors[i]}">${s.name}</text>`).join('')}</g></svg>\n`;};
const graphRuns=models.map(model=>({...runs.find(r=>r.model===model&&r.cap===(model==='C'?'2':'geen')&&r.economy==='A'&&r.profile==='gemiddeld'&&r.frequency===5&&r.policy==='mix'),name:`${model} ${model==='C'?'max2':'onbegrensd'}: totaal verdiend`}));
graphRuns.push({...baselines.find(r=>r.economy==='A'&&r.profile==='gemiddeld'&&r.frequency===5&&r.policy==='mix'&&!r.legacy&&r.learning),name:'E1 zonder levels of permanente bonus'});
files['muntengroei.svg']=graph('52 actieve weken: gemiddeld, 5 reeksen/week, bouwprijzen A',graphRuns,'earned',Math.ceil(Math.max(...graphRuns.flatMap(r=>r.trace.map(p=>p.earned)))/1000)*1000);
const buildSelected=[3,5,10,21].map(frequency=>({...runs.find(r=>preferred(r)&&r.economy==='C'&&r.profile==='gemiddeld'&&r.frequency===frequency&&r.policy==='mix'),name:`${frequency} reeksen/week`}));
// 0 leeshoek; 1 kamer af; 2 sportgrond; 3 eerste voetbalfase; 4 voetbal af.
for(const r of buildSelected)r.trace=r.trace.map(p=>({...p,build:p.week>=((r.times.football??Infinity)/r.frequency)?4:p.week>=((r.times.sportStart??Infinity)/r.frequency)?3:p.week>=((r.times.parcel??Infinity)/r.frequency)?2:p.room?1:0}));
files['bouwvoortgang.svg']=graph('Mixpad E3 + C max2: 1 kamer, 2 grond, 3 grondwerk, 4 voetbal',buildSelected,'build',4);

// Summary JSON deliberately omits most long traces; detailed preferred traces retained.
files['prototype-data.js']='// Voorbeeldgegevens; geen leerlingopslag. Gegenereerd door simuleer.mjs.\nwindow.rekenhuisOntwerp='+JSON.stringify({items:items.map(i=>({id:i.id,name:i.name,price:i.price,proposed:!!i.proposed,view:i.visual?.views?.[0]??null})),sets,levels,labels:Object.fromEntries([...rights.keys()].map(id=>[id,label(id)]))})+';\n';
files['resultaten.json']=jsonDocument({basis,method:'hoofdmatrix deterministische verwachtingsgroei; aparte 1152 gezaaide trajecten in stochastisch.md',profiles:profiles.map(p=>({...p,masteryEvery:Number.isFinite(p.masteryEvery)?p.masteryEvery:null})),levels,sets,items:items.map(({id,name,price,proposed})=>({id,name,price,proposed:!!proposed})),runs:runs.map(({trace,...r})=>r),baselines:baselines.map(({trace,...r})=>r),gates:gates.map(({trace,...r})=>r),noLearning:noLearning.map(({trace,...r})=>r),boosterRuns:boosterRuns.map(({trace,...r})=>r),traces:runs.filter(r=>preferred(r)&&r.economy==='A'&&r.policy==='mix').map(r=>({profile:r.profile,frequency:r.frequency,trace:r.trace}))});
for(const [name,content]of Object.entries(files)){const target=new URL(name,out);if(process.argv.includes('--check'))assert.equal(fs.readFileSync(target,'utf8'),content,name);else fs.writeFileSync(target,content);}
console.log(`${runs.length} modeltrajecten, ${baselines.length} referenties, ${gates.length} levelvergelijkingen, ${noLearning.length} nul-groeiproeven, ${boosterRuns.length} boosterproeven; 1152 stochastische 52-weektrajecten; ${Object.keys(files).length} bestanden ${process.argv.includes('--check')?'gecontroleerd':'gegenereerd'}.`);
console.log(table(['Economie','Profiel','Per week','Kamer','Voetbal','Catalogus','Sets52','M52'],runs.filter(r=>preferred(r)&&r.policy==='mix').map(r=>[r.economy,r.profile,r.frequency,week(r.times.room,r.frequency),week(r.times.football,r.frequency),week(r.times.catalog,r.frequency),r.at52.sets,r.at52.multiplier])));
