// Veilig werken en practicummateriaal: leerstof, vragen, nakijken en tekeningen (zonder browser).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as K from '../../site/natuurkunde/veilig-werken/kern.js';
import * as B from '../../site/natuurkunde/veilig-werken/beeld.js';
import {branderToestand} from '../../site/gedeeld/brander.js';

const ids=K.ONDERDELEN.map(o=>o.id);
test('elk onderdeel heeft uitleg en genoeg vragen',()=>{
  for(const id of ids){assert(K.UITLEG[id].length>=5,id);const q=K.vragenVoor(id);assert(q.length>=12,id);assert.equal(new Set(q.map(x=>x.id)).size,q.length);}
});
test('elke stap is oplosbaar, heeft uitleg en unieke keuzes',()=>{
  for(let n=0;n<40;n++)for(const q of K.vragenVoor('mix'))for(const s of q.stappen){
    assert(s.hint&&s.waarom&&s.tip,q.id);
    if(s.soort==='keuze'){assert(s.opties.some(o=>o.v===s.goed),q.id);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,q.id);}
    if(s.soort==='plaatje')assert(q.beeld.ids.includes(s.goed)&&new Set(q.beeld.ids).size===q.beeld.ids.length,q.id);
    if(s.soort!=='instellen')assert(K.klopt(s,s.goed),q.id);else assert(!K.klopt(s,s.start),q.id+' staat al goed');
  }
});
test('hints noemen de naam van het gevraagde materiaal niet',()=>{
  for(const q of [...K.vragenVoor('materiaal'),...K.vragenVoor('middelen')]){const s=q.stappen[0];const goed=s.soort==='keuze'?s.opties.find(o=>o.v===s.goed).t:K.mat(s.goed).naam;
    assert(!s.hint.toLowerCase().includes(goed.toLowerCase()),`${q.id}: ${s.hint}`);}
});
test('rondes: zes verschillende vragen; de mix bevat alle onderdelen',()=>{
  for(const id of [...ids,'mix'])for(let n=0;n<200;n++){const r=K.maakRonde(id);assert.equal(r.length,K.ROUND_LEN,id);assert.equal(new Set(r.map(q=>q.id)).size,6,id);if(id==='mix')assert.equal(new Set(r.map(q=>q.ond)).size,5);}
});
test('vlamstanden zijn gelijk aan de gedeelde brander',()=>{
  for(let l=0;l<=100;l++)for(const g of [0,.02,.03,.5,1])assert.equal(K.vlamSoort(l/100,g),branderToestand(l/100,g).soort);
});
test('opstelling: alleen precies het juiste materiaal is goed',()=>{
  for(const o of K.OPSTELLINGEN){const s={soort:'meer',goed:o.nodig};assert(K.klopt(s,[...o.nodig].reverse()));assert(!K.klopt(s,o.nodig.slice(1)));assert(!K.klopt(s,[...o.nodig,o.extra[0]]));
    for(const x of [...o.nodig,...o.extra])assert(K.mat(x),x);assert(!o.nodig.some(x=>o.extra.includes(x)));}
});
test('tekeningen bestaan, hebben eigen verloop-ids en geen lege plekken',()=>{
  for(const m of K.MATERIAAL){assert(B.materiaal(m.id).length>200,m.id);for(const x of m.lijkt)assert(K.mat(x)&&x!==m.id,m.id);}
  for(const m of K.MIDDELEN){assert(B.middelTekening(m.id).length>100,m.id);assert(B.MIDDELPLEK[m.id],m.id);}
  for(const s of K.SITUATIES){if(s.plek)assert(B.PLEKKEN[s.plek],s.id);if(s.beeld)assert(B.situatieTekening(s.beeld).length>100,s.id);assert(s.plek||s.beeld,s.id);}
  const a=B.lokaal({open:Object.keys(B.PLEKKEN)}),b=B.lokaal({});assert.notEqual(a,b);
  for(const svg of [a,b,B.branderNummers('voet'),...K.OPSTELLINGEN.map(o=>B.opstelling(o.id,o.nodig))]){assert(!/undefined|NaN/.test(svg));for(const [,u] of svg.matchAll(/url\(#([^)]+)\)/g))assert(svg.includes(`id="${u}"`),u);}
  assert.deepEqual(Object.keys(B.BRANDERPUNT),K.BRANDERDELEN.map(d=>d.id));
});
test('foto’s staan goedgekeurd in de catalogus',()=>{
  const c=JSON.parse(readFileSync(new URL('../../site/img/catalogus/afbeeldingen.json',import.meta.url)));
  for(const m of K.MATERIAAL.filter(m=>m.foto))assert.equal(c.find(a=>a.id===m.foto)?.status,'goedgekeurd',m.foto);
});
