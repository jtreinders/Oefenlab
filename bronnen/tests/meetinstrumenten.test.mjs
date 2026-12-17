// Meetinstrumenten aflezen: schalen, vragen, nakijken, denkfouten en tekeningen (zonder browser).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/meetinstrumenten/kern.js';
import * as B from '../../site/natuurkunde/meetinstrumenten/beeld.js';
const ids=K.ONDERDELEN.map(o=>o.id);
const heel=x=>Math.abs(x-Math.round(x))<1e-9;

test('schalen: getallen en grenzen vallen op streepjes',()=>{
  for(const s of K.SCHALEN){assert(heel(s.getal/s.stap),s.id);assert(heel((s.max-s.min)/s.getal),s.id);assert(K.ins(s.ins),s.id);}
});
test('gekozen waarden staan op een streepje en niet bij een getal',()=>{
  for(const s of K.SCHALEN)for(let i=0;i<400;i++){const w=K.kiesWaarde(s);assert(heel((w-s.min)/s.stap),`${s.id} ${w}`);assert(!heel((w-s.min)/s.getal),`${s.id} ${w}`);assert(w>s.min&&w<s.max);}
});
test('nakijken: komma, punt, minteken en eenheid; een streepje ernaast is fout',()=>{
  assert.equal(K.lees('3,4 cm'),3.4);assert.equal(K.lees('−8 °C'),-8);assert(Number.isNaN(K.lees('')));assert(Number.isNaN(K.lees('abc')));
  for(const s of K.SCHALEN){const w=K.kiesWaarde(s),st={soort:'getal',schaal:s.id,goed:w};assert(K.klopt(st,K.nl(w,K.decimalen(s))));assert(!K.klopt(st,String(w+s.stap)));assert(!K.klopt(st,String(w-s.stap)));assert(!K.klopt(st,''));}
});
test('denkfouten krijgen een passende aanwijzing en verklappen het antwoord niet',()=>{
  const a=K.schaal('mc100'),b=K.schaal('buiten'),c=K.schaal('mc10');
  assert.match(K.leesTip(a,26,23),/elk streepje als 1/);assert.match(K.leesTip(c,6.4,6.2),/als 0,1/);
  assert.match(K.leesTip(b,-8,8),/onder nul/);assert.match(K.leesTip(a,26,28),/één streepje naast/);assert.match(K.leesTip(a,26,80),/tussen 20 en 30/);
  for(const s of K.SCHALEN)for(let i=0;i<80;i++){const w=K.kiesWaarde(s);for(const f of [w+s.stap,w-s.stap,w+3*s.stap,0,999,-w])if(!K.goedAfgelezen(s,w,f)){const t=K.leesTip(s,w,f);assert(t&&!t.includes('undefined')&&!t.includes('NaN'));assert(!t.includes(K.toonWaarde(s,w)+'.')||/streepje/.test(t),t);}}
});
test('elke vraag is oplosbaar met uitleg en unieke keuzes',()=>{
  for(let n=0;n<60;n++)for(const q of K.vragenVoor('mix')){assert(q.kort&&q.soort,q.id);for(const s of q.stappen){
    assert(s.hint&&s.waarom,q.id);assert(K.klopt(s,s.goed),q.id);
    if(s.soort==='keuze'){assert(s.opties.length>=2);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,q.id+JSON.stringify(s.opties));}
    if(s.soort==='plaatje')assert(s.ids.includes(s.goed)&&new Set(s.ids).size===4,q.id);}}
});
test('nulpunt: eind min begin is de lengte en alles past op de liniaal',()=>{
  for(let n=0;n<300;n++)for(const q of K.vragenVoor('precies').filter(q=>q.label==='nulpunt')){const {begin,lengte}=q.beeld;assert(Math.abs(q.stappen[0].goed-begin-lengte)<1e-9);assert(begin+lengte<=8);assert.equal(q.stappen[1].goed,lengte);}
});
test('rondes: zes verschillende soorten vragen; de mix bevat alle onderdelen',()=>{
  for(const id of [...ids,'mix'])for(let n=0;n<200;n++){const r=K.maakRonde(id);assert.equal(r.length,6,id);assert.equal(new Set(r.map(q=>q.soort)).size,6,id);if(id==='mix')assert.equal(new Set(r.map(q=>q.ond)).size,4);}
});
test('uitleg: getallen in de tekst kloppen met het beeld',()=>{
  for(const id of ids){assert(K.UITLEG[id].length>=5);for(const u of K.UITLEG[id])if(u.b.k==='schaal'){const s=K.schaal(u.b.id);assert(heel((u.b.waarde-s.min)/s.stap),u.h);if(u.b.tussen)assert.equal(u.b.tussen[1]-u.b.tussen[0],s.getal,u.h);}}
});
test('tekeningen: wijzer en vloeistof op de goede plek, geen lege waarden',()=>{
  const beelden=[];for(const s of K.SCHALEN)for(const w of [s.min,K.kiesWaarde(s),s.max])beelden.push(B.schaalBeeld(s.id,w));
  for(const i of K.INSTRUMENTEN)beelden.push(B.instrument(i.id));
  for(const d of K.DIGITAAL)beelden.push(B.digitaal(d.ins,d.scherm));
  for(const h of [-1,0,1])beelden.push(B.oog({hoogte:h,lijn:true}));
  for(const p of Object.keys(B.PAREN))beelden.push(B.paar(p,10));
  for(const svg of beelden){assert(!/undefined|NaN|Infinity/.test(svg),svg.slice(0,200));for(const [,u] of svg.matchAll(/url\(#([^)]+)\)/g))assert(svg.includes(`id="${u}"`),u);}
  assert.match(B.oog({hoogte:0,lijn:true}),/leest 50 mL/);
  const g=h=>Number(B.oog({hoogte:h,lijn:true}).match(/leest ([\d,]+) mL/)[1].replace(',','.'));assert(g(.9)>50&&g(-.9)<50);
});
