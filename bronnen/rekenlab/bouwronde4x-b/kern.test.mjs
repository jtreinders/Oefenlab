import assert from 'node:assert/strict';
import {test} from 'node:test';
import {beoordeel} from '../bouwronde4s-a/opgave.mjs';
import {kandidaten} from './index.mjs';

const orakels = {
 'rk.g.051': ({prompt,variant})=>{
  const aanpak=prompt.includes('vlak onder')?'Hoofdrekenen'
   : prompt.includes('tussenstappen op papier')?'Schriftelijk rekenen':'Rekenmachine';
  if(variant==='aanpak-kiezen')return {aanpak};
  const [,a,bewerking,b]=prompt.match(/bij (\d+) (\+|×) (\d+)\?/);
  return {aanpak,waarde:bewerking==='+'?Number(a)+Number(b):Number(a)*Number(b)};
 },
 'rk.g.052': ({prompt,variant})=>{
  if(variant==='invoer-kiezen'){
   const [,boven,onder]=prompt.match(/staat ([\d +]+)\. Onder de streep staat ([\d +]+)\./);
   return {invoer:boven.includes('+')?`(${boven}) ÷ ${onder}`:`${boven} ÷ (${onder})`};
  }
  const [,a,b,c,getoond]=prompt.match(/meldt dat \(?(\d+) [+÷] \(?(\d+)\)? [+÷] (\d+)\)? = (\d+)/)
   .map(Number);
  const waarde=prompt.includes('meldt dat (')?(a+b)/c:a/(b+c);
  return {klopt:waarde===getoond?'Ja':'Nee',waarde};
 },
 'rk.g.053': ({prompt,variant})=>{
  const [getal]=prompt.match(/\d+,\d+/);
  const [geheel,decimalen]=getal.split(',');
  if(variant==='veiligheidsgrens')return {waarde:geheel};
  const plaatsen=prompt.includes('op decimeters')?1:2;
  const start=Number(geheel+decimalen.slice(0,plaatsen));
  const eind=start+(Number(decimalen[plaatsen])>=5?1:0);
  return {waarde:(eind/(10**plaatsen)).toFixed(plaatsen)};
 },
};
for(const maker of kandidaten)for(const variant of maker.vormen)for(let tier=1;tier<=5;tier++){
 test(`${maker.id} · ${variant} · niveau ${tier}`,()=>{
  const prompts=new Set();
  for(let i=0;i<18;i++){
   const seed=Math.imul(i+1,2654435761)>>>0;
   const model=maker.generate(tier,variant,seed);
   const {vraag}=model;
   prompts.add(vraag.prompt);
   const antwoord=orakels[vraag.id](vraag);
   assert.deepEqual(model,maker.generate(tier,variant,seed));
   assert.ok(model.hints.every(Boolean));
   assert.equal(beoordeel(model,antwoord).correct,true,JSON.stringify({vraag,antwoord}));
   for(const {id,options} of vraag.velden){
    const fout=beoordeel(model,{...antwoord,[id]:options?.find(keuze=>keuze!==antwoord[id])??'onjuist'});
    assert.equal(fout.correct,false);
    assert.ok(fout.feedback[id]);
   }
  }
  assert.ok(prompts.size>1);
 });
}
