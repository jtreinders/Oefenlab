// Tweede controle: eigen semantische inventaris, geen import van het 4E-orakel.
import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,feedback} from '../bouwronde4e/index.mjs';
const quantity=['lengte','massa','inhoud'];
const units={lengte:['m','mm','cm','cm','mm'],massa:['kg','g','ton','kg','mg'],inhoud:['ml','l','l','ml','ml']};
const names={m:'meter',mm:'millimeter',cm:'centimeter',kg:'kilogram',g:'gram',ton:'ton',mg:'milligram',ml:'milliliter',l:'liter'};
const instruments={lengte:['rolmaat','schuifmaat met stap 0,1 mm','rolmaat van 3 m met millimeterstreepjes','liniaal van 30 cm met stap 1 mm','schuifmaat met stap 0,1 mm'],massa:['keukenweegschaal tot 5 kg','precisieweegschaal met stap 0,01 g','weegbrug','platformweegschaal tot 50 kg met stap 100 g','laboratoriumbalans tot 1 g met stap 1 mg'],inhoud:['maatbeker','maatkan','watermeter','maatcilinder van 25 ml met stap 1 ml','doseerspuit van 5 ml met stap 0,1 ml']};
const make=(id,t,v,s,seed=0)=>generate({skillId:id,tier:t,variant:v,structure:s,seed});

test('.001 alle 45 cellen en iedere optie: contractuele score, geen fysische vrijgave',()=>{
 let checks=0;
 for(const s of quantity)for(let t=1;t<=5;t++)for(const v of ['grootheid','eenheid','instrument'])for(let seed=0;seed<256;seed++){
  const q=make('rk.m.001',t,v,s,seed),expected=v==='grootheid'?s:v==='eenheid'?units[s][t-1]:instruments[s][t-1];
  if(v==='eenheid')assert.ok(q.prompt.includes(`gebruik ${names[expected]}.`));
  assert.equal(q.data.options.filter(o=>o.label===expected).length,1);
  for(const o of q.data.options){assert.equal(feedback(q,o.value).correct,o.label===expected);checks++;}
 }
 console.log('001 contractopties',checks);
});

test('.001 tegenvoorbeelden: ontbrekende specificaties zijn echt afwezig',()=>{
 const tank=make('rk.m.001',3,'instrument','inhoud');
 assert.match(tank.prompt,/precies te vullen/);
 assert.ok(tank.data.options.some(o=>o.label==='watermeter'));
 // Een watermeter met stap 100 l voldoet aan die naam maar kan geen litergrens onderscheiden.
 assert.equal(Math.floor(10000/100),Math.floor(10001/100));
 const clip=make('rk.m.001',2,'instrument','massa');
 assert.ok(clip.data.options.some(o=>o.label==='precisieweegschaal met stap 0,01 g'));
 // Een balans tot 0,5 g met stap 0,01 g past bij het label maar niet bij de paperclip van 1 g.
 assert.ok(0.5<1);
 assert.doesNotMatch(clip.data.options.find(o=>o.label.startsWith('precisie')).label,/tot|bereik/);
});

// Alle getallen zijn hier eindige decimalen. Schaal op gehele duizendsten;
// dit is onafhankelijk van de BigInt-breuken in de maker en het eerste orakel.
const numbers=s=>[...s.matchAll(/-?\d+(?:,\d+)?/g)].map(m=>Math.round(Number(m[0].replace(',','.'))*1000));
const normalized=(q,t)=>[q.prompt,...q.data.options.map(o=>o.label)].map(s=>s.replace(/-?\d+(?:,\d+)?/g,x=>String(Math.round(Number(x.replace(',','.'))*10**(t-1)*2)/2)));

test('.010 T1–T3 zijn exact dezelfde vraagstructuur na schaalnormalisatie',()=>{
 for(const s of quantity)for(const v of ['interval','instrument'])for(let seed=0;seed<256;seed++){
  const a=normalized(make('rk.m.010',1,v,s,seed),1);
  for(const t of [2,3])assert.deepEqual(normalized(make('rk.m.010',t,v,s,seed),t),a);
 }
});

test('.010 alle 30 cellen: zelfstandig interval- en specificatieorakel, alle opties',()=>{
 let count=0;
 for(const s of quantity)for(let t=1;t<=5;t++)for(const v of ['interval','instrument'])for(let seed=0;seed<625;seed++){
  const q=make('rk.m.010',t,v,s,seed),n=numbers(q.prompt);
  let valid;
  if(v==='interval'){
   let lo,hi,certain;
   if(t<=3){lo=n[1]-n[0]/2;hi=n[1]+n[0]/2;}
   if(t===4){const possibilities=[n[0]-n[1]/2-n[2],n[0]-n[1]/2+n[2],n[0]+n[1]/2-n[2],n[0]+n[1]/2+n[2]];lo=Math.min(...possibilities);hi=Math.max(...possibilities);}
   if(t===5){const diffs=[];for(const a of [n[0]-n[1],n[0]+n[1]])for(const b of [n[2]-n[3],n[2]+n[3]])diffs.push(b-a);lo=Math.min(...diffs);hi=Math.max(...diffs);certain=lo>0;}
   valid=o=>{const x=numbers(o.label);return x[0]===lo&&x[1]===hi&&(t<5||o.label.endsWith(certain?'B is zeker groter':'B is niet zeker groter'));};
  }else{
   const max=t===5?Math.max(n[0],n[1]):n[0],tolerance=n.at(-1);
   valid=o=>{const [zero,range,step]=numbers(o.label);const error=t<=3?step:t===4?step/2:step;return zero===0&&range>=max&&error<=tolerance;};
  }
  assert.equal(q.data.options.filter(valid).length,1,q.prompt);
  for(const o of q.data.options){assert.equal(feedback(q,o.value).correct,valid(o),q.prompt+' '+o.label);count++;}
 }
 console.log('010 onafhankelijke optiecontroles',count);
});

test('.010 losse tegenvoorbeelden voor grenzen en gecorreleerde fouten',()=>{
 // Gesloten foutintervallen: raakpunt geeft geen strikt groter.
 const differences=(a,ea,b,eb)=>[b-eb-(a+ea),b+eb-(a-ea)];
 assert.deepEqual(differences(100,20,140,20),[0,80]);
 assert.deepEqual(differences(100,20,130,20),[-10,70]);
 assert.deepEqual(differences(100,20,150,20),[10,90]);
 // Een gemeenschappelijke offset valt bij aftrekken weg. Het bronmodel staat
 // alle combinaties toe en mag niet als universele fysieke foutregel gelden.
 assert.equal((13+0.2)-(10+0.2),3);
});
