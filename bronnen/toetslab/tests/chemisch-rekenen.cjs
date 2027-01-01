'use strict';
// Toetslab-bank Chemisch rekenen. Draai: node --test bronnen/toetslab/tests/chemisch-rekenen.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const src=path.resolve(__dirname,'../src');
const lees=b=>fs.readFileSync(path.join(src,b),'utf8');
const site=path.resolve(__dirname,'../../../site');
const nl=x=>String(x).replace('.',',');

// Zelfstandig uitgewerkt uit de vraagtekst (niet uit de bank gelezen).
const antwoorden={
  'cr-m-co2':[12+2*16,'u'],'cr-m-ethanol':[2*12+6*1+16,'u'],'cr-m-mgo':[24.3+16,'u'],
  'cr-mp-limonade':[40/500*100,'%'],'cr-mp-kaas':[30/100*250,'g'],'cr-mp-zeewater':[14/3.5*100,'g'],
  'cr-vp-bier':[5/100*330,'mL'],'cr-vp-wijn':[90/750*100,'%'],'cr-vp-lucht':[21/100*50,'L'],'cr-vp-geheel':[8.4/21*100,'L'],
  'cr-v-mgo':[2*(24.3+16),'u'],
  'cr-t-mgo':[80.6/48.6*12,'g'],'cr-t-co2':[32/12*6,'g'],'cr-t-ch4':[36/16*8,'g'],
  'cr-o-mgo':[80.6/32*6,'g'],'cr-o-rest':[40-32,'g'],
};

/* Vragen die met voeg_vragen_toe.py zijn toegevoegd: de sommen staan per bank in nagerekend.json. */
const SOMMEN=JSON.parse(fs.readFileSync(path.join(__dirname,'nagerekend.json'),'utf8'));
const reken=som=>new Function('log10','return '+som)(Math.log10);

function laad(){
  const el=new Map(),opslag=new Map();
  const element=id=>{if(!el.has(id))el.set(id,{innerHTML:'',querySelectorAll:()=>[],querySelector:element,remove(){}});return el.get(id);};
  const context=vm.createContext({window:{addEventListener(){},scrollTo(){}},document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:id=>opslag.get(id),setItem:(id,x)=>opslag.set(id,x)},setTimeout(){}});
  const run=s=>vm.runInContext(s,context);
  run(lees('engine.js'));run(lees('banken/chemisch-rekenen.vragen.js'));
  return {b:run('TOETSLAB.banken[0]'),score:run('score')};
}

test('bank: leerdoelen met link naar het onderdeel Chemisch rekenen, velden compleet',()=>{
  const {b}=laad();
  assert.equal(b.id,'chemisch-rekenen');
  assert.equal(b.leerdoelen.length,7);
  for(const l of b.leerdoelen){
    assert.ok(fs.existsSync(path.resolve(site,'toetslab',l.lab[0].split('?')[0])),l.id);
    assert.ok(b.vragen.filter(q=>q.ld===l.id).length>=3,`minstens 3 vragen bij ${l.id}`);
  }
  assert.equal(new Set(b.vragen.map(q=>q.id)).size,b.vragen.length);
  for(const q of b.vragen){
    assert.ok(['R','T1','T2','I'].includes(q.rtti),q.id);assert.ok(q.uitleg,q.id);
    if(q.opts){assert.equal(new Set(q.opts).size,q.opts.length,q.id);assert.ok(q.a>=0&&q.a<q.opts.length,q.id);}
  }
});

test('getalvragen: goed met en zonder eenheid, fout bij een ander getal',()=>{
  const {b,score}=laad();
  const getal=b.vragen.filter(q=>q.type==='getal');
  for(const q of getal)if(SOMMEN[b.id][q.id])antwoorden[q.id]=[reken(SOMMEN[b.id][q.id]),q.eenheid];
  assert.equal(getal.length,Object.keys(antwoorden).length);
  for(const q of getal){
    const [precies,eh]=antwoorden[q.id];
    const afgerond=Math.round(precies*10)/10;
    assert.ok(Math.abs(q.a-afgerond)<0.051,`${q.id}: bank ${q.a}, uitgewerkt ${afgerond}`);
    assert.equal(q.eenheid,eh,q.id);
    for(const goed of [nl(afgerond),`${nl(afgerond)} ${eh}`])assert.equal(score(q,goed).pt,1,`${q.id}: ${goed}`);
    for(const fout of ['',nl(afgerond+1),`${nl(afgerond)} cm`])assert.equal(score(q,fout).pt,0,`${q.id}: ${fout}`);
    for(const [w] of q.fouten||[])assert.equal(score(q,nl(w)).pt,0,`${q.id}: bekende fout ${w} telt niet goed`);
  }
});
