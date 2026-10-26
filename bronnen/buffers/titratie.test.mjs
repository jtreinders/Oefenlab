import test from 'node:test';
import assert from 'node:assert/strict';
import {titrate,curves,comparison,Ka,pKa} from './titratie.mjs';
const c={kind:'buffer',volume:25,acid:.1,base:.1,titrant:.1};
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t,`${a} ≠ ${b}`);
test('Onafhankelijk pH-bisectie-orakel, massabalans, ladingsbalans en Kw: 270 toestanden',()=>{
 for(const kind of ['buffer','weak','strong'])for(const concentration of [0,1e-10,1e-7,1e-4,.1,1])for(const v of [0,.05,12.5,25,50])for(const volume of [1,25,1000]){
  const config={...c,kind,volume,acid:concentration,base:concentration};const r=titrate(config,v),V=(volume+v)/1000;
  const ct=kind==='strong'?0:concentration*volume/1000*(kind==='buffer'?2:1)/V;
  const sodium=((kind==='buffer'?concentration*volume:0)+.1*v)/1000/V;
  const chloride=kind==='strong'?concentration*volume/1000/V:0;
  const residual=p=>{const H=10**-p;return H+sodium-1e-14/H-chloride-ct*Ka/(Ka+H);};
  let lo=-2,hi=16;for(let i=0;i<100;i++){let m=(lo+hi)/2;if(residual(m)>0)lo=m;else hi=m;}
  near(r.pH,(lo+hi)/2,1e-9);near(r.acid+r.base,ct,1e-12);near(r.H+r.Na-r.OH-r.base-r.Cl,0,1e-11);near(r.H*r.OH,1e-14,1e-26);
  if(ct)near(r.base*r.H/r.acid,Ka,1e-14);
  for(const k of ['H','OH','acid','base','Na','Cl'])assert.ok(Number.isFinite(r[k])&&r[k]>=0);
 }
});
test('Referentiepunten: begin, kleine toevoeging, half-equivalentie, equivalentie, overmaat',()=>{
 const weak={...c,kind:'weak'};
 near(titrate({...c,kind:'strong'}).pH,1,1e-10);
 near(titrate({...c,kind:'strong'},25).pH,7);
 near(titrate(weak).pH,2.883,0.002);
 near(titrate(weak,12.5).pH,pKa,.001);
 near(titrate(weak,25).pH,8.730,.003);
 near(titrate(weak,50).pH,12.523,.002);
 assert.ok(titrate(c,.1).pH-titrate(c).pH < titrate(weak,.1).pH-titrate(weak).pH);
 assert.equal(titrate(c,25).exhausted,true);
});
test('Grafiekdata, marker en vergelijking delen hetzelfde model en eenheden',()=>{
 const data=curves(c);assert.equal(data.length,201);
 data.forEach((r,i)=>{assert.deepEqual(r,titrate(c,i/4));if(i)assert.ok(r.pH>=data[i-1].pH);});
 const comp=comparison(c);near(comp.acid,c.acid+c.base);near(comp.volume,c.volume);assert.notEqual(titrate(comp).pH,titrate(c).pH);
 near(titrate(c,12.5).volume,.0375);
});
test('Ongeldige invoer wordt geweigerd',()=>{
 for(const added of [-1,51,NaN,Infinity])assert.throws(()=>titrate(c,added));
 for(const k of ['volume','acid','base','titrant'])assert.throws(()=>titrate({...c,[k]:NaN}));
 assert.throws(()=>titrate({...c,titrant:0}));assert.throws(()=>titrate({...c,volume:0}));
});
