'use strict';
// Banken met soorten:true: op elk niveau genoeg vragen Toepassen en Inzicht (besluit JT 2-1-2027, zie banken/LEESMIJ.txt).
// Draai: node --test bronnen/toetslab/tests/soorten.cjs   Met STAND=1 zie je de aantallen van alle banken.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site/toetslab');
const element=()=>({value:'',querySelectorAll:()=>[],querySelector:element,append(){},setAttribute(){}});
const context=vm.createContext({console,URLSearchParams,setTimeout(){},location:{search:''},window:{addEventListener(){},scrollTo(){}},
  localStorage:{getItem:()=>null,setItem(){}},document:{body:{dataset:{}},querySelector:element,createElement:element,head:element()}});
for(const [,bestand,script] of fs.readFileSync(path.join(site,'toetslab.html'),'utf8').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
  if(!bestand||bestand.startsWith('banken/')) vm.runInContext(bestand?fs.readFileSync(path.join(site,bestand),'utf8'):script,context);
const MINIMUM=5;
const tel=vm.runInContext(`(b,niv,denk)=>aantalFamilies(b.vragen.filter(q=>forNiv(q,niv)&&denkOf(q)===denk))`,context);
const banken=vm.runInContext('TOETSLAB.banken',context);

test('nagelopen banken hebben op elk niveau genoeg vragen Toepassen en Inzicht',()=>{
  const af=banken.filter(b=>b.soorten), mist=[];
  assert(af.length>0);
  for(const b of af)for(const niv of b.niveaus)for(const denk of ['toepassen','inzicht']){
    const n=tel(b,niv,denk); if(n<MINIMUM) mist.push(`${b.id} ${niv}: ${n} ${denk}`);}
  assert.deepEqual(mist,[]);
});
if(process.env.STAND)for(const b of banken)console.log([b.soorten?'af':'-',b.vak,b.id,...b.niveaus.map(n=>n+' '+['weten','toepassen','inzicht'].map(d=>tel(b,n,d)).join('/'))].join('\t'));
