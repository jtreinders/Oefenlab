// Offline onderzoeksmodel. Wijzigt geen spelstaat op schijf of productiecode.
// Node >=20; uitvoeren vanuit elke map. --check vergelijkt alle afgeleide bestanden.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {rules,catalog,building,categories} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {estateRules,outdoorProjects,areaTypes} from '../../../site/wiskunde/rekenhuis/estate-config.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {newGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
const dir=fileURLToPath(new URL('../../../overdracht/rekenhuis-fase5d/',import.meta.url));
const profiles=[
 {id:'hulp',name:'Veel hulp',p:.5,below:4,weekly:3,minutes:20},
 {id:'gemiddeld',name:'Gemiddeld',p:.75,below:0,weekly:5,minutes:12},
 {id:'sterk',name:'Sterk',p:.9,below:0,weekly:5,minutes:8},
 {id:'dag10',name:'Dagelijks 10 sommen',p:.75,below:0,weekly:7,minutes:12},
 {id:'dag30',name:'Dagelijks 30 sommen',p:.75,below:0,weekly:21,minutes:12}
];
function result(mask,profile){return {contractVersion:'1.0',sessionId:'onderzoek',eventId:'onderzoek:result',status:'completed',completedTen:true,allTenCorrect:mask===1023,firstMasteredSkills:[],events:[],results:Array.from({length:10},(_,i)=>({eventId:'a'+i,questionId:'q'+i,skillId:'a.mul',tier:2,variant:'direct',helped:profile.id==='hulp',correct:!!(mask&(1<<i)),difficultyRelation:i<profile.below?'below':'appropriate'}))};}
// Exacte opsomming van alle 1024 goed/foutpatronen; dus geen toevallige seed.
for(const p of profiles){
 p.coins=0;p.eligible=0;p.variance=0;let square=0;
 for(let mask=0;mask<1024;mask++){
  const r=result(mask,p),good=r.results.filter(x=>x.correct).length,prob=p.p**good*(1-p.p)**(10-good);
  const receipt=reward(newGame(),r);p.coins+=prob*receipt.total;square+=prob*receipt.total**2;
  p.eligible+=prob*r.results.filter(x=>x.correct&&rules.boostedRelations.includes(x.difficultyRelation)).reduce((s,x)=>s+rules.answers[x.difficultyRelation],0);
 }
 p.variance=square-p.coins**2;
 const formula=p.p*(p.below*rules.answers.below+(10-p.below)*rules.answers.appropriate)+rules.completed+rules.perfect*p.p**10;
 assert.ok(Math.abs(p.coins-formula)<1e-9);
}
const scenarios={A:{small:building.small.price,large:building.large.price,floor:building.floor.price,parcel:estateRules.parcelPrice,factor:1},B:{small:600,large:building.large.price,floor:building.floor.price,parcel:1200,factor:1},C:{small:400,large:900,floor:1200,parcel:750,factor:.5}};
const price=id=>{const p=catalog.find(x=>x.id===id);assert.ok(p,id);return p.price;};
const roomIds=['chair','desk','plant','bed','cabinet','lamp','sofa','rug','side-table','wall-art'];
const gardenIds=['garden-tree','garden-flowers','garden-shrub','garden-bench','garden-path'];
const room=roomIds.reduce((s,id)=>s+price(id),0),garden=gardenIds.reduce((s,id)=>s+price(id),0);
const football=outdoorProjects.find(x=>x.id==='sport-football');
const series=(cost,p,start=rules.startCoins)=>Math.max(0,Math.ceil((cost-start-1e-9)/p.coins));
const f=n=>Number(n.toFixed(2));
const table=(head,rows)=>'| '+head.join(' | ')+' |\n| '+head.map(()=>'---').join(' | ')+' |\n'+rows.map(r=>'| '+r.join(' | ')+' |').join('\n')+'\n';
const files={};
files['profielen.md']=table(['Leerling','Kans goed','Onder/passend','Reeksen/week','Minuten/reeks','Munten/reeks','Munten/week','Netto ×2 / ×3 per gekochte booster'],profiles.map(p=>[p.name,p.p,`${p.below}/${10-p.below}`,p.weekly,p.minutes,f(p.coins),f(p.coins*p.weekly),`${f(p.eligible*(rules.boosters.double.multiplier-1)-rules.boosters.double.price)} / ${f(p.eligible*(rules.boosters.triple.multiplier-1)-rules.boosters.triple.price)}`]));
const milestones=[];
for(const [scenario,s]of Object.entries(scenarios))for(const p of profiles){
 const goals={'Eerste aankoop (plant)':price('plant'),'Eerste kleine kamer los':s.small,'Ingerichte kamer (10 objecten)':room,'Tuin (5 objecten)':garden,'Voetbalveld + sportkavel los':s.parcel+football.price*s.factor,'Route: kamer + tuin':room+garden,'Route: daarna kleine kamer':room+garden+s.small,'Route: daarna sportgrond + voetbal':room+garden+s.small+s.parcel+football.price*s.factor};
 for(const [goal,cost]of Object.entries(goals)){const n=series(cost,p);milestones.push({scenario,profile:p.id,goal,cost,series:n,weeks:f(n/p.weekly),practiceMinutes:n*p.minutes});}
}
files['voortgang.md']=table(['Scenario','Leerling','Doel','Kosten','Reeksen','Weken'],milestones.map(r=>[r.scenario,profiles.find(p=>p.id===r.profile).name,r.goal,r.cost,r.series,r.weeks]));
files['catalogus.md']=table(['ID / artikel','Prijs','Categorie','Beschikbaarheid / fasen','Reeksen hulp / gemiddeld / sterk (vanaf 0)'],[
 ...catalog.map(i=>[`${i.id} — ${i.name}`,i.price,categories[i.category]||i.category,i.locations.includes('indoor')?'Binnen; direct koopbaar':'Buiten; gratis starttuin',profiles.slice(0,3).map(p=>series(i.price,p,0)).join(' / ')]),
 ...Object.entries(rules.boosters).map(([id,i])=>[id,i.price,'Booster',`${i.series} geschikte reeks; één actief`,profiles.slice(0,3).map(p=>series(i.price,p,0)).join(' / ')]),
 ...Object.entries(building).map(([id,i])=>[i.name,i.price,'Bouwen','Direct bij voldoende saldo en vrije ruimte',profiles.slice(0,3).map(p=>series(i.price,p,0)).join(' / ')]),
 ['Buitenkavel',estateRules.parcelPrice,'Grond','Tuin of sport; aansluitend; max. 16 incl. start',profiles.slice(0,3).map(p=>series(estateRules.parcelPrice,p,0)).join(' / ')],
 ...outdoorProjects.map(i=>[`${i.id} — ${i.name}`,i.price,'Sportproject',i.stages.map(s=>`${s.name}: ${s.price}`).join('; ')+`; sportgrond +${estateRules.parcelPrice} vereist`,profiles.slice(0,3).map(p=>series(i.price+estateRules.parcelPrice,p,0)).join(' / ')]),
 ...Object.values(areaTypes).filter(x=>!x.enabled).map(i=>[i.name,'—','Gereserveerd','Niet beschikbaar; geen prijs/fasen','—'])]);
files['projectfasen.md']=table(['Scenario','Project / fase','Faseprijs','Cumulatief incl. sportkavel','Reeksen gemiddeld vanaf 0','Wachttijd fase in weken (gemiddeld, vanaf leeg saldo)'],Object.entries(scenarios).flatMap(([key,s])=>outdoorProjects.flatMap(i=>{let total=s.parcel;return i.stages.map(stage=>{const cost=stage.price*s.factor;total+=cost;return [key,`${i.name}: ${stage.name}`,cost,total,series(total,profiles[1],0),f(series(cost,profiles[1],0)/5)];});})));
files['gevoeligheid.md']=table(['Kans goed (alle passend)','Munten/reeks','Voetbal + grond: reeksen A','Weken bij 5 reeksen/week'],[.3,.5,.6,.75,.9,1].map(p=>{const coins=10*rules.answers.appropriate*p+rules.completed+rules.perfect*p**10,n=Math.ceil((estateRules.parcelPrice+football.price-rules.startCoins)/coins);return [p,f(coins),n,f(n/5)];}));
files['resultaten.json']=JSON.stringify({basis:'5956f1498b06d20491337522319618f42c05beba',rules,profiles,scenarios,roomIds,gardenIds,room,garden,skillCount:Object.keys(skills).length,milestones},null,2)+'\n';
files['voortgang.csv']='scenario,profiel,doel,kosten,reeksen,weken,minuten\n'+milestones.map(r=>[r.scenario,r.profile,r.goal,r.cost,r.series,r.weeks,r.practiceMinutes].join(',')).join('\n')+'\n';
const colors=['#9b2c2c','#1d4fd8','#17703f','#7a5a12','#6d28d9'];
function plot(title,maxY,lines,thresholds=[],maxWeeks=52){const W=1000,H=520,x=w=>80+w/maxWeeks*720,y=c=>440-c/maxY*360;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}"><rect width="1000" height="520" fill="white"/><g font-family="sans-serif" font-size="14" fill="#202938"><text x="40" y="30" font-size="22">${title}</text>${[0,maxWeeks/4,maxWeeks/2,maxWeeks*3/4,maxWeeks].map(w=>`<path d="M${x(w)} 70V440" stroke="#ddd"/><text x="${x(w)}" y="465">${w} weken</text>`).join('')}${[0,.25,.5,.75,1].map(t=>`<text x="8" y="${y(t*maxY)}">${Math.round(t*maxY)}</text>`).join('')}${thresholds.map(([label,cost])=>`<path d="M80 ${y(cost)}H800" stroke="#777" stroke-dasharray="5 5"/><text x="805" y="${y(cost)}">${label} ${cost}</text>`).join('')}${lines.map((l,i)=>`<polyline fill="none" stroke="${colors[i]}" stroke-width="3" points="${Array.from({length:maxWeeks+1},(_,w)=>`${x(w)},${y(l.value(w))}`).join(' ')}"/><text x="${90+(i%3)*280}" y="${490+Math.floor(i/3)*20}" fill="${colors[i]}">${l.name}</text>`).join('')}</g></svg>\n`;}
files['muntengroei.svg']=plot('A: verwachte munten zonder aankopen of boosters',30000,profiles.map(p=>({name:p.name,value:w=>rules.startCoins+w*p.weekly*p.coins})));
files['aankoopmogelijkheden.svg']=plot('Gemiddelde leerling: spaargroei en volledige bouwroute',7500,[{name:'Verwacht beschikbaar zonder uitgaven',value:w=>rules.startCoins+w*5*profiles[1].coins}],Object.entries(scenarios).map(([key,s])=>[`${key}: route`,room+garden+s.small+s.parcel+football.price*s.factor]),64);
files['beheersing.md']=table(['Eerste beheersingen (eenmalig)','Bonus','Voetbal + grond A, gemiddelde leerling: reeksen','Weken'],[0,1,5,Object.keys(skills).length].map(n=>[n,n*rules.mastery,series(estateRules.parcelPrice+football.price,profiles[1],rules.startCoins+n*rules.mastery),f(series(estateRules.parcelPrice+football.price,profiles[1],rules.startCoins+n*rules.mastery)/5)]));
if(!process.argv.includes('--check'))fs.mkdirSync(dir,{recursive:true});
for(const [name,content]of Object.entries(files)){if(process.argv.includes('--check'))assert.equal(fs.readFileSync(dir+name,'utf8'),content,name);else fs.writeFileSync(dir+name,content);}
console.log(`${Object.keys(files).length} bestanden ${process.argv.includes('--check')?'gecontroleerd':'gegenereerd'}; 5120 beloningspatronen doorgerekend; formule bevestigd.`);
