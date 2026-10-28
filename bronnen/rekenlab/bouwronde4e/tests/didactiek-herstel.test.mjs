import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,publicQuestion,feedback} from '../index.mjs';
import {solve,labelCorrect,answerFromPublic,read,eq} from './orakel.mjs';
const visible=q=>({...publicQuestion(q),skillId:q.skillId});

test('.001: alle eenheden zijn expliciete rapportage-afspraken, geen afkeuring van een alternatieve schaal',()=>{
 const expected={lengte:['m','mm','cm','cm','mm'],massa:['kg','g','ton','kg','mg'],inhoud:['ml','l','l','ml','ml']};
 for(const structure of Object.keys(expected))for(let tier=1;tier<=5;tier++)for(let seed=0;seed<64;seed++){
  const q=generate({skillId:'rk.m.001',tier,variant:'eenheid',structure,seed}),p=visible(q);
  assert.match(p.prompt,/De rapportage-afspraak is: gebruik [a-z]+\./);
  const options=p.data.options,solution=solve(p);
  assert.equal(solution.label,expected[structure][tier-1]);
  for(const o of options)assert.equal(feedback(q,o.value).correct,o.label===expected[structure][tier-1]);
 }
 const plank=generate({skillId:'rk.m.001',tier:3,variant:'eenheid',structure:'lengte',seed:17}),p=visible(plank);
 assert.match(p.prompt,/gebruik centimeter/);
 assert.ok(p.data.options.some(o=>o.label==='mm'));
 // De onafhankelijke beoordeling volgt de vraag, niet het oude plankanker.
 const changed={...p,prompt:p.prompt.replace('gebruik centimeter','gebruik millimeter')};
 assert.equal(solve(changed).label,'mm');
 assert.equal(feedback(plank,answerFromPublic(changed)).correct,false);
});

test('.001: ieder instrument en iedere afleider op alle vijf tiers afzonderlijk',()=>{
 // Afzonderlijke inhoudelijke review: ruim bereik en fijn genoeg voor de gegeven taak.
 const accepted={
  lengte:['rolmaat','schuifmaat met stap 0,1 mm','rolmaat van 3 m met millimeterstreepjes','liniaal van 30 cm met stap 1 mm','schuifmaat met stap 0,1 mm'],
  massa:['keukenweegschaal tot 5 kg','precisieweegschaal met stap 0,01 g','weegbrug','platformweegschaal tot 50 kg met stap 100 g','laboratoriumbalans tot 1 g met stap 1 mg'],
  inhoud:['maatbeker','maatkan','watermeter','maatcilinder van 25 ml met stap 1 ml','doseerspuit van 5 ml met stap 0,1 ml']
 };
 for(const structure of Object.keys(accepted))for(let tier=1;tier<=5;tier++)for(let seed=0;seed<64;seed++)for(const variant of ['grootheid','instrument']){
  const q=generate({skillId:'rk.m.001',tier,variant,structure,seed}),p=visible(q),label=variant==='grootheid'?structure:accepted[structure][tier-1];
  assert.equal(p.data.options.filter(o=>o.label===label).length,1);
  for(const o of p.data.options)assert.equal(feedback(q,o.value).correct,o.label===label);
  if(variant==='instrument')assert.match(p.prompt,/Welk van deze meetinstrumenten/);
 }
});

test('.010: handmatige tegenvoorbeelden voor gecombineerde fout, verschil en bereik',()=>{
 const cases=[
  {prompt:'In dit rekenmodel is de aflezing 12,4 cm, afgerond op 0,2 cm. Bij een halve stap rond je naar boven af. Daarnaast is de instrumentfout hoogstens 0,3 cm in beide richtingen.',label:'12 ≤ werkelijke maat < 12,8 cm',wrong:'12,1 ≤ werkelijke maat < 12,7 cm'},
  {prompt:'Twee metingen. Meting A: 10 ± 0,2 g. Meting B: 10,3 ± 0,2 g.',label:'-0,1 ≤ verschil ≤ 0,7 g; B is niet zeker groter',wrong:'-0,1 ≤ verschil ≤ 0,7 g; B is zeker groter'},
  {prompt:'Twee metingen. Meting A: 10 ± 0,1 ml. Meting B: 10,2 ± 0,1 ml.',label:'0 ≤ verschil ≤ 0,4 ml; B is niet zeker groter',wrong:'0 ≤ verschil ≤ 0,4 ml; B is zeker groter'},
  {prompt:'Twee metingen. Meting A: 10 ± 0,1 ml. Meting B: 10,3 ± 0,1 ml.',label:'0,1 ≤ verschil ≤ 0,5 ml; B is zeker groter',wrong:'0,1 ≤ verschil ≤ 0,5 ml; B is niet zeker groter'},
  {prompt:'Je meet ongeveer 12 cm. De afrondfout mag hoogstens 0,1 cm zijn.',label:'Bereik 0–13 cm; kleinste stap 0,2 cm',wrong:'Bereik 0–13 cm; kleinste stap 0,3 cm'},
  {prompt:'Je meet eerst ongeveer 12 cm en daarna ongeveer 13 cm. De fout in het verschil mag door deze twee afrondingen samen hoogstens 0,1 cm zijn.',label:'Bereik 0–14 cm; kleinste stap 0,1 cm',wrong:'Bereik 0–14 cm; kleinste stap 0,2 cm'}
 ];
 for(const {prompt,label,wrong} of cases){const s=solve({skillId:'rk.m.010',prompt});assert.equal(labelCorrect(s,label),true,prompt);assert.equal(labelCorrect(s,wrong),false,prompt);}
});

test('.010: hogere tiers vragen andere bewerkingen in beide varianten en alle grootheden',()=>{
 let overlapping=0,positive=0;
 for(const structure of ['lengte','massa','inhoud'])for(const variant of ['interval','instrument'])for(let seed=0;seed<625;seed++){
  const qs=[3,4,5].map(tier=>generate({skillId:'rk.m.010',tier,variant,structure,seed}));
  assert.equal(new Set(qs.map(q=>q.prompt)).size,3);
  if(variant==='interval'){
   assert.match(qs[1].prompt,/Daarnaast is de instrumentfout/);
   assert.match(qs[2].prompt,/B − A/);
   const s=solve(visible(qs[2]));if(s.certain)positive++;else overlapping++;
   assert.ok(!eq(s.low,s.high));
  }else{
   assert.match(qs[1].prompt,/afrondfout mag hoogstens/);
   assert.match(qs[2].prompt,/twee afrondingen samen/);
   assert.ok(eq(solve(visible(qs[1])).step,solve(visible(qs[2])).step)===false);
  }
  for(const q of qs){const p=visible(q),s=solve(p);assert.equal(feedback(q,answerFromPublic(p)).correct,true);for(const o of p.data.options)assert.equal(feedback(q,o.value).correct,labelCorrect(s,o.label));}
 }
 assert.ok(overlapping>0);assert.ok(positive>0);
});
