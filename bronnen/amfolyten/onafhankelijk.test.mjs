import test from 'node:test';
import assert from 'node:assert/strict';
import {fosfaatUitNaH2PO4} from './fosfaat-model.mjs';
import {SYSTEMEN,verdeling} from './app.mjs';
import {reactiestap} from './proton-animatie.mjs';
import {toetsAntwoord,leesGetal,maakOpgave} from './rekenen.mjs';
import {CASUSSEN,beoordeelStap} from './casussen.mjs';
// Onafhankelijk van de loggewichten en pH-bisectie: polynoom in [H3O+].
function referentie(c){
 const a=10**-2.16,b=10**-7.21,d=10**-12.32,w=1e-14;
 const f=h=>(h*h+c*h-w)*(h**3+a*h*h+a*b*h+a*b*d)-c*h*(a*h*h+2*a*b*h+3*a*b*d);
 let lo=1e-14,hi=1;
 for(let i=0;i<200;i++){const h=(lo+hi)/2;if(f(h)>0)hi=h;else lo=h}
 return -Math.log10((lo+hi)/2);
}
test('onafhankelijke polynoomoplossing, massa, lading en drie Kz-evenwichten',()=>{
 for(const c of [1e-12,1e-8,.0001,.001,.01,.1,1,3]){
  const s=fosfaatUitNaH2PO4(c),[p0,p1,p2,p3]=s.concentraties;
  assert.ok(Math.abs(s.pH-referentie(c))<1e-8,`${c}: ${s.pH}`);
  assert.ok(Math.abs(p0+p1+p2+p3-c)<c*1e-12);
  assert.ok(Math.abs(s.H+c-s.OH-p1-2*p2-3*p3)<1e-12*Math.max(1,c));
  for(const [v,k] of [[s.H*p1/p0,10**-2.16],[s.H*p2/p1,10**-7.21],[s.H*p3/p2,10**-12.32],[s.H*s.OH,1e-14]])assert.ok(Math.abs(v/k-1)<1e-10);
 }
});
test('grafiek onafhankelijk via zuurconstanten, beide stelsels en pH 0–14',()=>{
 for(const s of Object.values(SYSTEMEN))for(let ph=0;ph<=14;ph+=.125){
  const h=10**-ph,k=s.pKas.map(x=>10**-x);let product=1;
  const gewichten=[h**k.length,...k.map((v,i)=>{product*=v;return product*h**(k.length-i-1)})],som=gewichten.reduce((a,b)=>a+b);
  const f=verdeling(ph,s.pKas);f.forEach((v,i)=>assert.ok(Math.abs(v-gewichten[i]/som)<1e-12));
 }
});
function deeltje(raw){
 const charge=(raw.match(/[⁻⁺]/)||[])[0],magnitude=raw.match(/[²³](?=[⁻⁺])/);let lading=charge?(charge==='⁺'?1:-1)*(magnitude?{'²':2,'³':3}[magnitude[0]]:1):0;
 const txt=raw.replace(/[₀₁₂₃₄₅₆₇₈₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/[²³⁻⁺]/g,'');const result={lading};
 for(const [,atom,n] of txt.matchAll(/([A-Z][a-z]?)(\d*)/g))result[atom]=(result[atom]||0)+Number(n||1);
 return result;
}
function tel(side){const sum={};for(const raw of side.split(' + ')){for(const [k,v] of Object.entries(deeltje(raw.trim())))sum[k]=(sum[k]||0)+v}return Object.fromEntries(Object.entries(sum).sort())}
test('atoom- en ladingsbalans van alle zes waterreacties en vier animaties',()=>{
 const equations=[...Object.values(SYSTEMEN).flatMap(s=>s.reacties),...['fosfaat','carbonaat'].flatMap(s=>['acid','base'].map(r=>reactiestap(s,r).tekst))];
 for(const equation of equations){const [a,b]=equation.replace(/ \(als.*$/,'').split(' ⇌ ');assert.deepEqual(tel(a),tel(b),equation)}
});
test('antwoordcontrole weigert lege tekst, samengeplakte cijfers, hexadecimaal en te ruime pH',()=>{
 for(const bad of ['', ' ',null,true,'0x10','1 0','1e','Infinity','NaN','6,2,1'])assert.ok(Number.isNaN(leesGetal(bad)),String(bad));
 assert.ok(toetsAntwoord('6,2e-8',6.2e-8));assert.ok(!toetsAntwoord('0',1e-20));
 for(const i of [1,5]){const s=maakOpgave(i).stappen[0];assert.ok(toetsAntwoord(s.antwoord.toFixed(2),s.antwoord,s.rel,s.abs));assert.ok(!toetsAntwoord(s.antwoord+.05,s.antwoord,s.rel,s.abs))}
 const s=CASUSSEN[0].stappen[3];assert.ok(beoordeelStap(s,'4,69'));assert.ok(!beoordeelStap(s,'4,70'));assert.ok(!beoordeelStap(s,'4,6'));
});
