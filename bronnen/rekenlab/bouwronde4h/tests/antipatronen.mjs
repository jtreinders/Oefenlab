// Alleen antwoordvorm en oppervlakkige kenmerken; geen opgavewaarden als solverinvoer.
import {generate,publicQuestion,variantsByTier} from '../index.mjs';
import {parse,equal} from '../../../../site/wiskunde/rekenlab/rational.mjs';
const canon=(p,raw)=>JSON.stringify(p.fields.map(f=>f.kind==='number'?(()=>{const x=parse(raw[f.id]);return x?`${x.n}/${x.d}`:null;})():raw[f.id]??null));
export function probe(count=300){
 const rows=[];
 for(let tier=1;tier<=5;tier++){
  const train=[],sample=[];for(let seed=0;seed<count*2;seed++){const q=generate({tier,seed,structure:['lengte','massa','inhoud'][seed%3]});(seed<count?train:sample).push(q);}
  // Empirische kansbaseline: een volledig antwoordvector trekken uit een apart
  // trainingscorpus van dezelfde vorm. Exacte open invoer heeft geen uniforme kans.
  const strategies=['eerste','laatste','kortste','langste','numeriek-kleinste','numeriek-grootste','modaal-train','trek-train'];
  const correct=Object.fromEntries(strategies.map(x=>[x,0]));let baseline=0;
  for(const q of sample){const p=publicQuestion(q),same=train.filter(x=>x.variant===q.variant),freq=new Map();for(const x of same){const key=canon(p,x.expected);freq.set(key,(freq.get(key)??0)+1);}const key=canon(p,q.expected);baseline+=(freq.get(key)??0)/same.length;
   const modal=[...freq].sort((a,b)=>b[1]-a[1])[0]?.[0];
   for(const name of strategies){let raw={};
    if(name==='modaal-train'){if(key===modal)correct[name]++;continue;}
    if(name==='trek-train')raw=same[q.seed%same.length].expected;
    else for(const f of p.fields){const choices=f.kind==='number'?['0','1','2','5','10','100']:f.options;
     raw[f.id]=name==='eerste'?choices[0]:name==='laatste'?choices.at(-1):name==='kortste'?[...choices].sort((a,b)=>a.length-b.length)[0]:name==='langste'?[...choices].sort((a,b)=>b.length-a.length)[0]:name==='numeriek-kleinste'?choices[0]:choices.at(-1);
    }
    if(canon(p,raw)===key)correct[name]++;
   }
  }
  rows.push({tier,trials:sample.length,baselineExpectedCorrect:baseline,strategies:correct});
 }
 return {scope:'Volledig antwoord vereist; geen partiële beslissingsscore als beheersing',baseline:'Empirische volledige antwoordvector uit onafhankelijk trainingsdeel, gestratificeerd naar vorm. Geen uniforme kans op open getallen.',rows};
}
