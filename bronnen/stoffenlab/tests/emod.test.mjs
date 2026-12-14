// Fysische controle van de E-modulusvragen in Materiaaleigenschappen (src/items3.js, GEN.emod).
// Een vraag mag nooit gaan over een draad die volgens de treksterkte al zou breken (kwaliteitsronde r4, 14-12-2026).
// Draai: node --test bronnen/stoffenlab/tests/emod.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const src=f=>fs.readFileSync(fileURLToPath(new URL('../src/'+f,import.meta.url)),'utf8');
// Alleen het deel van items3.js over rek, spanning en E-modulus (tot de gaswetten).
const items3=src('items3.js').split('/* ============================================================\n   HAVO/VWO: GASWETTEN')[0];
const ctx={Math,Number,String,Array,Object,JSON};vm.createContext(ctx);
vm.runInContext(`const GEN={};
const pick=a=>a[Math.floor(Math.random()*a.length)];const rnd=(a,b)=>a+Math.random()*(b-a);
const near=(a,b,t)=>Number.isFinite(a)&&Math.abs(a-b)<=t;const nearRel=(a,b,r=.02)=>Number.isFinite(a)&&Math.abs(a-b)<=Math.abs(b)*r+1e-12;
const nl=(x,d)=>d==null?String(x).replace('.',','):x.toFixed(d).replace('.',',');const sci=x=>x.toExponential(2);const sciHTML=sci;
const ch=(title,opts,right,o={})=>Object.assign({t:'choice',title,opts,right},o);const nf=(title,fields,o={})=>Object.assign({t:'num',title,fields},o);
const vSVG=(s,c)=>({html:s,cap:c});const wireSVG=()=>'';const cap=t=>t;
${items3}
this.T={GEN,EMOD,TREK,TREK_E,EMOD_VEILIG,emodCombis,G};`,ctx);
const {GEN,EMOD,TREK,TREK_E,EMOD_VEILIG,emodCombis,G}=ctx.T;

test('elk metaal uit de E-tabel heeft een treksterkte; gedeelde metalen gelijk aan TREK',()=>{
  for(const met in EMOD) assert.ok(TREK_E[met]>0,`${met} mist een treksterkte`);
  for(const met in TREK) if(met in TREK_E) assert.equal(TREK_E[met],TREK[met],met);
});

test('alle combinaties blijven onder de treksterkte en geven een meetbare uitrekking',()=>{
  for(const met in EMOD) for(const soort of ['wie','dl']){
    const c=emodCombis(met,soort);
    assert.ok(c.length>=5,`${met} (${soort}): te weinig combinaties (${c.length})`);
    for(const {l0,d,m} of c){
      const s=m*G/(Math.PI*(d/2000)**2), dl=s/EMOD[met]*l0*1000;
      assert.ok(s<=EMOD_VEILIG*TREK_E[met],`${met} ${d} mm ${m} kg: σ = ${s.toExponential(2)} Pa`);
      assert.ok(s<TREK_E[met],`${met} breekt`);
      assert.ok(dl>=.5&&dl<=30,`${met}: Δℓ = ${dl} mm`);
    }
  }
});

test('gegenereerde vragen (beide varianten) gaan nooit over een brekende draad',()=>{
  let n=0;
  for(let i=0;i<3000;i++){
    const q=GEN.emod('high','havo');
    const met=Object.keys(EMOD).find(k=>q.key.slice(1).startsWith(k));
    assert.ok(met,q.key);
    const getal=q.prompt.match(/van ([\d,]+) m met een (?:dikte|diameter) van ([\d,]+) mm/);
    const massa=q.prompt.match(/(?:als je er|Je hangt er) ([\d,]+) kg/);
    assert.ok(getal&&massa,q.prompt);
    const d=+getal[2].replace(',','.'), m=+massa[1].replace(',','.');
    const s=m*G/(Math.PI*(d/2000)**2);
    assert.ok(s<=EMOD_VEILIG*TREK_E[met],`${q.prompt}: σ = ${s.toExponential(2)} Pa > ½ · ${TREK_E[met]}`);
    n++;
  }
  assert.equal(n,3000);
});

test('"welk metaal?": de berekende E ligt het dichtst bij het goede metaal',()=>{
  for(let i=0;i<1000;i++){
    const q=GEN.emod('high','havo'); const st=q.steps.find(s=>s.t==='choice'); if(!st) continue;
    const E2=q.steps.find(s=>s.t==='num'&&s.fields[0].id==='E').fields[0].want;
    const dichtst=Object.keys(EMOD).reduce((a,b)=>Math.abs(Math.log(EMOD[b]/E2))<Math.abs(Math.log(EMOD[a]/E2))?b:a);
    assert.equal(dichtst,st.right,q.prompt);
  }
});
