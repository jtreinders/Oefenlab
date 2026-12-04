// Modeltests voor Isotopen en Gemiddelde atoommassa (src/isotopen.js, #597).
// Draai: node --test bronnen/stoffenlab/tests/isotopen.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const src=f=>fs.readFileSync(fileURLToPath(new URL('../src/'+f,import.meta.url)),'utf8');
const elem=src('deeltjes.js').match(/const ELEM=\[[\s\S]*?\];\s*\n/)[0];
const ctx={Math,Number,String,Array,Object,Set,JSON};vm.createContext(ctx);
vm.runInContext(`${elem}
const num=s=>+String(s).replace(',','.');const EL={};ELEM.forEach(([z,s,n,m,g,p])=>EL[s]={z,s,n,m,mass:num(m),g,p});
const GEN={},LABFN={},SAMV={};let buildWalks=()=>({});const dlSt={};let NIV='havo';
const pick=a=>a[Math.floor(Math.random()*a.length)];const shuffle=a=>a.slice().sort(()=>Math.random()-.5);
const near=(a,b,t)=>Number.isFinite(a)&&Math.abs(a-b)<=t;const nl=(x,d)=>d==null?String(x):x.toFixed(d).replace('.',',');
const qtxt=q=>q>0?(q===1?'+':q+'+'):(q===-1?'−':(-q)+'−');const cap=t=>t;const cap1=s=>s[0].toUpperCase()+s.slice(1);
const ch=(title,opts,right,o={})=>Object.assign({t:'choice',title,opts:opts.map(x=>typeof x==='string'?{v:x}:x),right},o);
const nf=(title,fields,o={})=>Object.assign({t:'num',title,fields},o);
const vSVG=(svg,c)=>({html:svg,cap:c});const vPS=(o,c)=>({html:'',cap:c});const atomSVG=()=>'<svg viewBox="0 0 300 240"></svg>';
const segHTML=()=>'';const wireSeg=()=>{};const $=()=>null;const showView=()=>{};
${src('isotopen.js')}
this.T={ISO,ATG,EL,gemM,GEN,SAMV,walks:buildWalks()};`,ctx);
const {ISO,ATG,EL,gemM,GEN,SAMV,walks}=ctx.T;

test('percentages tellen op tot 100%',()=>{
  for(const s in ISO){ const som=ISO[s].reduce((t,r)=>t+r[2],0); assert.ok(Math.abs(som-100)<0.01,`${s}: ${som}`); }
});

test('gewogen gemiddelde = standaard atoommassa (IUPAC) en Binas-waarde in het lab',()=>{
  for(const s in ISO){
    assert.ok(Math.abs(gemM(s)-ATG[s])<0.01,`${s}: ${gemM(s)} ≠ ${ATG[s]}`);
    assert.ok(Math.abs(gemM(s)-EL[s].mass)<0.06,`${s}: ${gemM(s)} ≠ ${EL[s].mass} (lab)`);
  }
  assert.equal(+gemM('Cl').toFixed(2),35.45);
  assert.equal(+gemM('B').toFixed(2),10.81);
  assert.equal(+gemM('Cu').toFixed(2),63.55);
});

test('massagetal en isotopenmassa verschillen, maar minder dan 0,1 u',()=>{
  for(const s in ISO)for(const [A,m] of ISO[s]){
    assert.ok(Math.abs(m-A)<0.1,`${s}-${A}: ${m}`);
    assert.ok(A>=EL[s].z,`${s}-${A}: massagetal kleiner dan atoomnummer`);
  }
  assert.equal(ISO.C[0][1],12); // koolstof-12 is per definitie precies 12 u
});

test('terugrekenen geeft het echte percentage terug',()=>{
  for(const s of ['Li','B','Cl','Cu','Ga','Br','Ag']){
    const [[,m1,p1],[,m2]]=ISO[s], M=gemM(s), x=(m2-M)/(m2-m1)*100;
    assert.ok(Math.abs(x-p1)<1e-6,`${s}: ${x} ≠ ${p1}`);
  }
});

test('elke gegenereerde opgave heeft een goed antwoord dat bij de opgave hoort',()=>{
  for(const id of ['iso','gam'])for(const niv of ['vmbo','havo'])for(const sup of ['full','some','none'])for(let i=0;i<400;i++){
    const it=GEN[id](sup,niv);
    assert.ok(it.steps.length>0&&!/undefined|NaN/.test(it.prompt+it.label),it.label);
    for(const st of it.steps){
      if(st.t==='choice'){ assert.ok(st.opts.some(o=>o.v===st.right),`${it.label}: ${st.title}`); assert.equal(new Set(st.opts.map(o=>o.v)).size,st.opts.length,`${it.label}: dubbele keuze`); }
      if(st.t==='num')for(const f of st.fields){ assert.ok(Number.isFinite(f.want),`${it.label}: ${f.id}`); if(f.msg) assert.equal(typeof f.msg(f.want+1000),'string'); }
    }
    const v1=it.view({done:false}),v2=it.view({done:true});
    assert.ok(!/undefined|NaN/.test(v1.html+v2.html+v1.cap+v2.cap),`${it.label}: beeld`);
  }
});

test('uitleg en samenvatting zijn er voor beide onderdelen',()=>{
  for(const id of ['iso','gam']){ assert.ok(walks[id].length>=5,id); assert.ok(SAMV[id]().length>100,id); }
});
