// Uitsluitend offline ontwerpberekeningen; geen leerlingdata of productiemutaties.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {rules,building} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {estateRules,outdoorProjects} from '../../../site/wiskunde/rekenhuis/estate-config.mjs';
const dir=new URL('../../../overdracht/rekenhuis-fase5e/',import.meta.url);
const mean=p=>p*10*rules.answers.appropriate+rules.completed+rules.perfect*p**10;
const profiles=[{name:'Hulp',income:.5*(4*rules.answers.below+6*rules.answers.appropriate)+rules.completed+rules.perfect*.5**10},{name:'Gemiddeld',income:mean(.75)},{name:'Sterk',income:mean(.9)}];
const prior=JSON.parse(fs.readFileSync(new URL('../../../overdracht/rekenhuis-fase5d/resultaten.json',import.meta.url),'utf8'));
for(const [i,p]of profiles.entries())assert.ok(Math.abs(p.income-prior.profiles[i].coins)<1e-9);
const weekly=[3,5,10];
const scenarios={A:{small:building.small.price,parcel:estateRules.parcelPrice,factor:1},B:{small:600,parcel:1200,factor:1},C:{small:400,parcel:750,factor:.5}};
const variants={E1:{...scenarios.A,large:1500,floor:2000},E2:{...scenarios.B,large:1500,floor:2000},E3:{...scenarios.C,large:900,floor:1200}};
const items=[['Leesfauteuil',40],['Lage vitrinekast',50],['Ronde eettafel',60],['Werkbank',70],['Plantenrek',80],['Dressoir',90],['Grote hoekbank',100],['Muziekmeubel',120],['Tafelvoetbaltafel',150],['Vleugelpiano',200]];
// Eerste huis-/grondbetaling 50, daarna <=100; geen extra kosten boven totaal.
const chunks=(total,first=false)=>{const out=[];if(first){out.push(50);total-=50;}while(total>0){const n=Math.min(100,total);out.push(n);total-=n;}return out;};
const count=(cost,income,start=25)=>Math.ceil(Math.max(0,cost-start)/income);
const f=x=>Number(x.toFixed(2));
const table=(head,rows)=>'| '+head.join(' | ')+' |\n| '+head.map(()=>'---').join(' | ')+' |\n'+rows.map(r=>'| '+r.join(' | ')+' |').join('\n')+'\n';
const rows=[];
for(const [variant,s]of Object.entries({...scenarios,...variants}))for(const p of profiles)for(const n of weekly){
 const football=outdoorProjects.find(p=>p.id==='sport-football').price*s.factor;
 for(const [goal,cost,start]of [['Kleine kamer los',s.small,25],['Voetbal + volledige grond los',s.parcel+football,25],['Route: inrichting + tuin + kamer + grond + voetbal',285+s.small+s.parcel+football,25],['Rijkere route: ook fauteuil + eettafel',385+s.small+s.parcel+football,25],['Volgende bouwstap 50',50,0],['Volgende bouwstap 100',100,0]]){
 const series=count(cost,p.income,start);rows.push({variant,profile:p.name,weekly:n,goal,cost,start,series,weeks:f(series/n)});
 }
}
for(const variant of ['A','B','C']){
 const row=rows.find(r=>r.variant===variant&&r.profile==='Gemiddeld'&&r.weekly===5&&r.goal.startsWith('Route:'));
 const old=prior.milestones.find(r=>r.scenario===variant&&r.profile==='gemiddeld'&&r.goal==='Route: daarna sportgrond + voetbal');
 assert.equal(row.cost,old.cost);assert.equal(row.series,old.series);assert.equal(row.weeks,old.weeks);
}
const phaseImages={
 'sport-basketball':[['Grondstrook 1','Grondstrook 2'],['Sportvloer links','Sportvloer rechts','Basket links','Basket rechts'],['Speellijnen','Lage rand']],
 'sport-football':[['Bodemstrook 1','Bodemstrook 2','Bodemstrook 3'],[...Array.from({length:7},(_,i)=>`Grasstrook ${i+1}`),'Doel links','Doel rechts'],['Speellijnen','Hekdeel links','Hekdeel rechts']],
 'sport-tennis':[['Bodemstrook 1','Bodemstrook 2','Bodemstrook 3'],[...Array.from({length:6},(_,i)=>`Baandeel ${i+1}`),'Netpalen','Net'],['Speellijnen','Hekdeel links','Hekdeel rechts']],
 'sport-pool':[['Uitgraving links','Uitgraving rechts'],[...Array.from({length:4},(_,i)=>`Kuipdeel ${i+1}`),...Array.from({length:4},(_,i)=>`Tegeldeel ${i+1}`),...Array.from({length:4},(_,i)=>`Waterdeel ${i+1}`)],Array.from({length:7},(_,i)=>`Terrasstrook ${i+1}`),['Vaste ligstoel links','Vaste ligstoel rechts','Vaste plantenbak']],
 'sport-skate':[['Grondstrook 1','Grondstrook 2'],['Vloerdeel links','Vloerdeel rechts','Ramp links','Ramp rechts','Rail links','Rail rechts'],['Randafwerking','Vaste zitplek']],
 'sport-stand':[['Fundament'],['Zitrij 1','Zitrij 2','Zitrij 3'],['Dak en randafwerking']]
};
phaseImages['sport-pool'][1].push('Ladder');
const houseImages={small:['Funderingsvloer','Buitenwanden','Kozijnen en raam','Dakconstructie','Deur en binnenafwerking'],large:['Fundering','Wanddeel links','Wanddeel rechts','Kozijndeel links','Kozijndeel rechts','Dakdeel links','Dakdeel rechts','Vloer','Plinten','Deur en aansluiting'],floor:['Draagconstructie','Vloerbalken links','Vloerbalken rechts','Vloerdeel links','Vloerdeel rechts','Overloopwand links','Overloopwand rechts','Kozijn links','Kozijn rechts','Dakdeel links','Dakdeel rechts','Dakbedekking','Trap en aansluiting']};
const subdivide=(labels,index,total)=>{
 const base=Math.floor(index*labels.length/total);
 const indices=Array.from({length:total},(_,j)=>j).filter(j=>Math.floor(j*labels.length/total)===base);
 return `${labels[base]}: ruimtelijk deel ${indices.indexOf(index)+1}/${indices.length}`;
};
const phases=[];
for(const [variant,s]of Object.entries(variants)){
 for(const [type,total]of [['small',s.small],['large',s.large],['floor',s.floor],['parcel',s.parcel]]){
 const steps=chunks(total,true);assert.equal(steps.reduce((a,b)=>a+b,0),total);steps.forEach((price,i)=>{
 const image=type==='parcel'?`Bruikbare grondstrook ${Math.floor(24*i/steps.length)}–${Math.floor(24*(i+1)/steps.length)} vanaf aansluitrand`:variant==='E3'?houseImages[type][i]:i===0?'Funderingsvloer / draagconstructie':i===steps.length-1?'Deur of trap en binnenafwerking':subdivide(type==='floor'?['Vloerbalken','Vloerdelen','Overloopwand en kozijnen','Dakconstructie en bedekking']:['Buitenwand','Kozijn en raam','Dakconstructie','Vloer en plinten'],i-1,steps.length-2);
 assert.ok(image);phases.push({variant,type,step:i+1,price,cumulative:steps.slice(0,i+1).reduce((a,b)=>a+b,0),image});
 });
 }
 for(const p of outdoorProjects){let cumulative=0,step=0;
 for(const [i,stage]of p.stages.entries()){
 const steps=chunks(stage.price*s.factor);assert.equal(steps.reduce((a,b)=>a+b,0),stage.price*s.factor);
 for(const [j,price]of steps.entries()){cumulative+=price;const image=variant==='E3'?phaseImages[p.id][i][j]:subdivide(phaseImages[p.id][i],j,steps.length);assert.ok(image);phases.push({image,variant,type:p.id,legacyPhase:i+1,segment:j+1,segments:steps.length,step:++step,price,cumulative});}
 }assert.equal(cumulative,p.price*s.factor);
 }
}
assert.ok(phases.every(p=>p.price>0&&p.price<=100));
const migrationRows=[];
for(const [variant,s]of Object.entries(variants))for(const p of outdoorProjects)for(let oldPhase=1;oldPhase<=p.stages.length;oldPhase++){
 const paidSteps=phases.filter(r=>r.variant===variant&&r.type===p.id&&r.legacyPhase<=oldPhase);
 const remaining=phases.filter(r=>r.variant===variant&&r.type===p.id&&r.legacyPhase>oldPhase);
 const historical=p.stages.slice(0,oldPhase).reduce((n,r)=>n+r.price,0);
 const cost=remaining.reduce((n,r)=>n+r.price,0);
 assert.equal(cost,p.stages.slice(oldPhase).reduce((n,r)=>n+r.price*s.factor,0));
 if(oldPhase===p.stages.length)assert.equal(cost,0);
 migrationRows.push([variant,p.id,oldPhase,historical,paidSteps.length,remaining.length,cost]);
}
const files={
 'migratiecontrole.md':'# Ontwerpmapping oude sportfasen\n\nDit is een controle van de voorgestelde mapping, geen uitgevoerde save-migratie. Historische bedragen blijven ongewijzigd. Voldane stappen krijgen geen nieuwe betalingsbon. Resterend exclusief grond: oude kavels zijn al volledig betaald.\n\n'+table(['Variant','Project','Oude fase','Historisch betaald','Nieuwe stappen voldaan','Nieuwe stappen over','Nog te betalen'],migrationRows),
 'spaartijden.md':'# Spaartijden — alle frequenties en antwoordprofielen\n\nActieve weken; startsaldo één keer per losse route. Gemeenschappelijke route 285 = inrichting 90 + tuin 195. Zie rapport voor aannames.\n\n'+table(['Variant','Antwoordprofiel','Reeksen/week','Doel','Kosten','Startsaldo','Reeksen','Weken'],rows.map(r=>Object.values(r))),
 'bouwstappen.md':'# Alle betaalde bouwstappen\n\nElke rij is één zichtbare toevoeging volgens de beeldregels in het hoofdrapport. Cumulatief is exclusief grond bij sport. Oude fasegrenzen blijven herkenbaar voor migratie.\n\n'+table(['Variant','Type','Stap','Oude fase','Onderdeel binnen fase','Prijs','Cumulatief','Zichtbare toevoeging'],phases.map(r=>[r.variant,r.type,r.step,r.legacyPhase??'—',r.segment?`${r.segment}/${r.segments}`:'—',r.price,r.cumulative,r.image])),
 'artikelen-spaartijd.md':'# Interieurdoelen vanaf nul saldo\n\n'+table(['Artikel','Prijs','Hulp: reeksen / weken bij 3 · 5 · 10','Gemiddeld: idem','Sterk: idem'],items.map(([name,price])=>[name,price,...profiles.map(p=>{const k=count(price,p.income,0);return `${k} / ${weekly.map(n=>f(k/n)).join(' · ')}`;})])),
 'resultaten.json':JSON.stringify({basis:'ced58de05d7d215d4fde8902e293b9daaed98c96',profiles,weekly,scenarios,variants,items,rows,phases},null,2)+'\n',
 'spaartijden.csv':'variant,profiel,reeksen_per_week,doel,kosten,startsaldo,reeksen,weken\n'+rows.map(r=>Object.values(r).join(',')).join('\n')+'\n'
};
for(const [name,content]of Object.entries(files)){const path=new URL(name,dir);if(process.argv.includes('--check'))assert.equal(fs.readFileSync(path,'utf8'),content,name);else fs.writeFileSync(path,content);}
console.log(`${rows.length} spaaruitkomsten; ${phases.length} bouwstappen; 6 bestanden ${process.argv.includes('--check')?'gecontroleerd':'gegenereerd'}.`);
console.log(table(['Variant','Kamer','Sport + grond','Route','Route weken 3/5/10 gemiddeld'],Object.entries(variants).map(([name,s])=>{const sport=s.parcel+3000*s.factor,cost=285+s.small+sport,k=count(cost,profiles[1].income);return [name,s.small,sport,cost,weekly.map(n=>f(k/n)).join(' / ')];})));
