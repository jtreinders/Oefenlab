import test from 'node:test';
import assert from 'node:assert/strict';
import { nieuweOvergangsloep, stelLoep, stapOvergangsloep, loepBeeld } from '../../../site/natuurkunde/waterlab/overgangsloep.js';
import {maakWater,stap,vloeibaar} from '../../../site/natuurkunde/waterlab/warmte.js';

const aantal = (b,fase) => b.deeltjes.filter(p=>p.fase===fase).length;

test('Bij 0 °C toont het model smeltend ijs en bewegend water tegelijk, niet een drempelwissel',()=>{
  const m=nieuweOvergangsloep(), S=maakWater('ijs');
  stelLoep(m,S,0);
  const mol=[...loepBeeld(m,'water').deeltjes];
  assert.equal(loepBeeld(m,'water').soort,'ijs');
  assert.ok(loepBeeld(m,'water').buren.length>=24);
  S.T=0;S.gas=true;
  const aantallen=[];
  for(let i=0;i<375;i++){
    stap(S,1);
    stapOvergangsloep(m,.034,S,vloeibaar(S));
    const b=loepBeeld(m,'water');
    assert.equal(b.deeltjes.length,mol.length);
    assert.ok(b.deeltjes.every((p,i)=>p===mol[i]));
    assert.ok(b.buren.every(([a,b])=>mol[a].fase==='ijs'&&mol[b].fase==='ijs'));
    aantallen.push(aantal(b,'ijs'));
    if(b.soort==='smelten')assert.equal(S.T,0);
  }
  assert.ok(new Set(aantallen).size>10);
  assert.ok(aantallen.every((n,i)=>i===0||n<=aantallen[i-1]));
  assert.equal(loepBeeld(m,'water').soort,'water');
});

test('Vloeibaar water verdampt al voor koken: dezelfde H₂O kruist het oppervlak',()=>{
  const m=nieuweOvergangsloep(), S=maakWater('water'), water=vloeibaar(S);
  for(let i=0;i<600;i++){
    const eerst=m.grens.map(p=>({fase:p.fase,y:p.y}));
    stapOvergangsloep(m,.02,S,water);
    const b=loepBeeld(m,'oppervlak');
    assert.ok(b.lijn!=null);
    assert.ok(b.deeltjes.every((p,i)=>p.fase!=='damp'||(p.y<b.lijn&& (eerst[i].fase==='damp'||eerst[i].fase==='over'||(eerst[i].fase==='water'&&p.beginY>=b.lijn&&eerst[i].y-p.y<8)))));
    assert.ok(b.deeltjes.every(p=>p.fase!=='water'||p.y>=b.lijn));
  }
  assert.ok(m.verdamping>=2);
  assert.equal(S.damp,0,'De schematische loep verandert het warmtemodel niet');
  assert.ok(loepBeeld(m,'lucht').deeltjes.every(p=>p.fase==='damp'));
  assert.match(loepBeeld(m,'oppervlak').bijschrift,/onder 100/);
  S.T=100;S.gas=true;stelLoep(m,S,water);
  assert.match(loepBeeld(m,'oppervlak').bijschrift,/dampbellen/);
});

test('Stilstaand beeld houdt de twee fasen en tekent geen verdamping uit vloeibaar water vóór er vloeistof is',()=>{
  const m=nieuweOvergangsloep(), S=maakWater('ijs');
  stelLoep(m,S,0,true);
  assert.equal(loepBeeld(m,'oppervlak').deeltjes.length,0);
  assert.equal(loepBeeld(m,'lucht').deeltjes.length,0);
  S.T=0;S.ijs-=2;
  stelLoep(m,S,vloeibaar(S),true);
  const b=loepBeeld(m,'water');
  assert.equal(b.soort,'smelten');
  assert.ok(aantal(b,'ijs')&&aantal(b,'water'));
  assert.equal(loepBeeld(m,'oppervlak').soort,'oppervlak');
});
