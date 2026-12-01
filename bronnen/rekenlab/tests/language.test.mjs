import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {grammar,learnerHint} from '../../../site/wiskunde/rekenlab/language.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
const remainder=(n,divisor)=>({skillId:'a.remainder',generatorVersion:'2.2.0',data:{n,divisor},answer:{kind:'remainder',quotient:Math.floor(n/divisor),remainder:n%divisor,divisor},rules:{geometricTolerance:.12},prompt:'oude tekst',hint:'oude hint'});
test('gevraagde deelsommen en onafhankelijke onderdelen',()=>{
 for(const [n,d,raw,correct,groups,rest] of [[10,5,'2',false,true,false],[10,5,'2 rest 0',true,true,true],[5,2,'2 rest 1',true,true,true],[5,2,'2 rest 0,5',false,true,false],[5,2,'3 rest 1',false,false,true],[5,2,'1 rest 3',false,false,false]]){
  const r=check(remainder(n,d),raw);assert.equal(r.correct,correct);assert.deepEqual(r.components,{groups,rest});
 }
 const r=check(remainder(5,2),'2 rest 0,5');assert.match(r.feedback,/groepen goed: 2/);assert.match(r.feedback,/heel getal, geen decimaal/);assert.match(r.hint,/Haal je volle groepjes/);assert.doesNotMatch(r.feedback,/Vul in: 2 rest 1/);
});
test('rest moet geheel en niet-negatief zijn en kleiner dan de deler',()=>{
 const q=remainder(5,2);
 for(const raw of ['2 rest -1','2 rest 2','2 rest 1/2','2 rest 1,5','2 rest 1,0','2,0 rest 1','rest 1','2 rest','? rest ?'])assert.equal(check(q,raw).correct,false,raw);
 assert.match(check(q,'2 rest -1').feedback,/niet negatief/);
 assert.match(check(q,'rest 1').feedback,/Je rest klopt.*ontbreekt/);
 assert.match(check(q,'2 rest 2').feedback,/groepen goed: 2.*kleiner zijn dan 2.*Haal 2 × 2 van 5 af/);
});
test('onafhankelijk orakel voor alle gegenereerde restopgaven',()=>{
 for(let tier=1;tier<=5;tier++)for(const variant of skills['a.remainder'].variants)for(let seed=1;seed<=200;seed++){
  const q=generate({skillId:'a.remainder',tier,variant,seed});if(q.answer.kind!=='remainder')continue;
  const n=BigInt(q.data.n),d=BigInt(q.data.divisor),g=n/d,r=n%d;
  assert.equal(check(q,`${g} rest ${r}`).correct,true);assert.ok(r>=0n&&r<d);
  assert.equal(check(q,`${g} rest ${d}`).correct,false);
 }
});
test('alle actieve vaardigheden en varianten hebben vooraf een antwoordvorm zonder antwoordlek',()=>{
 assert.equal(Object.keys(skills).length,123);let count=0;
 for(const skill of Object.values(skills))for(let tier=1;tier<=5;tier++)for(const variant of skill.variants)for(let seed=1;seed<=40;seed++){
  const q=generate({skillId:skill.id,tier,variant,seed}),before=structuredClone(q),p=publicQuestion(q);
  assert.ok(p.answerForm&&p.answerInstruction,skill.id);assert.equal('answer' in p,false);assert.equal('patterns' in p,false);
  assert.deepEqual(q,before);assert.equal(p.questionId,q.questionId);if((q.data?.measurement4e||q.data?.arithmetic4j||q.data?.foundation4m||q.data?.fraction4n||q.data?.fraction4o||q.answer.kind==='fields'||q.answer.kind==='round4s-fields'||q.presentation==='statistics-4q'))assert.equal('features' in p,false);else assert.deepEqual(p.features,q.features);assert.deepEqual(p.data,q.data);
  assert.doesNotMatch(p.prompt,/Schrijf: geheel getal rest getal|\b1 kinderen\b|\b1 dozen\b|\b1 stickers\b|\b1 boeken\b|\b1 doosjes\b|\b1 dienbladen\b/);
  if(q.answer.kind==='remainder')assert.match(p.prompt,/volle groepjes/);
  if(q.skillId==='a.divide')assert.match(p.answerInstruction,/heel getal.*niets over/);
  count++;
 }
 console.log(`Taal-/vormmatrix: ${count} opgaven, ${Object.keys(skills).length} vaardigheden, 5 tiers en alle varianten.`);
});
test('contextzinnen met 1, 2 en meerdere kinderen en voorwerpen',()=>{
 // Afzonderlijke grammaticale templateproef, zonder nieuwe rekengevallen toe te voegen.
 const templates=[
  ['{n} kinderen krijgen elk {n} stickers.','1 kind krijgt 1 sticker.'],
  ['Verdeel {n} stickers gelijk over {n} kinderen.','Verdeel 1 sticker gelijk over 1 kind.'],
  ['Er liggen {n} doosjes met elk {n} potloden.','Er ligt 1 doosje met elk 1 potlood.'],
  ['Een bakker legt op elk van {n} dienbladen {n} broodjes.','Een bakker legt op 1 dienblad 1 broodje.'],
  ['Een zaal heeft {n} rijen van {n} stoelen.','Een zaal heeft 1 rij van 1 stoel.'],
  ['Er zijn {n} zakjes met elk {n} knikkers.','Er is 1 zakje met elk 1 knikker.'],
  ['Verdeel {n} fiches gelijk over {n} bakjes.','Verdeel 1 fiche gelijk over 1 bakje.'],
  ['Er zijn {n} dozen met elk {n} boeken. Er worden {n} boeken uitgedeeld.','Er is 1 doos met elk 1 boek. Er wordt 1 boek uitgedeeld.'],
  ['Er waren {n} kaarten. Na een levering zijn er {n}.','Er was 1 kaart. Na een levering is er 1.'],
  ['Van {n} kaarten worden er {n} verstuurd.','Van 1 kaart wordt er 1 verstuurd.'],
  ['Na het versturen van {n} kaarten blijven er {n} over.','Na het versturen van 1 kaart blijft er 1 over.'],
  ['Op de tafel liggen ook {n} lege enveloppen.','Op de tafel ligt ook 1 lege envelop.'],
  ['Verpak {n} kaarten in volle pakjes van {n}.','Verpak 1 kaart in volle pakjes van 1.'],
  ['Van {n} leerlingen komt 1/2 op de fiets.','Van 1 leerling komt 1/2 op de fiets.'],
  ['Van {n} appels wordt 1/2 gebruikt.','Van 1 appel wordt 1/2 gebruikt.'],
  ['Er gaan {n} mensen mee. Hoeveel voertuigen zijn nodig?','Er gaat 1 persoon mee. Hoeveel voertuigen zijn nodig?']
 ];
 for(const [template,singular] of templates)for(const n of [1,2,7,11,21]){
  const input=template.replaceAll('{n}',String(n));assert.equal(grammar(input),n===1?singular:input);
 }
 // Niets midden in een getal of breuk veranderen.
 assert.equal(grammar('11 kinderen; 21 stickers; 1/1 dozen; 0,1 boeken'),'11 kinderen; 21 stickers; 1/1 dozen; 0,1 boeken');
});
test('oude versies krijgen begrijpelijke presentatie maar houden generatoridentiteit',()=>{
 for(const generatorVersion of ['1.0.0','2.0.0','2.1.0','2.2.0']){
  const q=generate({skillId:'a.remainder',generatorVersion,seed:42}),p=publicQuestion(q);
  assert.match(p.prompt,/Hoeveel volle groepjes/);assert.equal(p.generatorVersion,generatorVersion);assert.equal(p.questionId,q.questionId);
 }
});
test('eerste antwoord en beheersingsbewijs blijven vast na tweeveldverbetering',()=>{
 const p=new Practice();p.start({skillIds:['a.remainder'],seed:42});const question=p.question(),q=generate(question);
 p.submit(question.questionId,`${q.answer.quotient} rest 0,5`);
 const learner=structuredClone(p.learner),summary=p.summary();
 p.retry(question,`${q.answer.quotient} rest ${q.answer.remainder}`);
 assert.deepEqual(p.learner,learner);assert.deepEqual(p.summary(),summary);assert.equal(summary.results[0].correct,false);assert.equal(summary.contractVersion,'1.0');
 assert.deepEqual(summary.firstMasteredSkills,[]);
});
test('notatie en vaktaal in opdracht en hint sluiten op elkaar aan',()=>{
 const q=remainder(5,2);assert.match(publicQuestion(q).answerInstruction,/rest 0/);assert.match(learnerHint(q),/heel getal/);
 const f=generate({skillId:'b.simplify',seed:42});assert.match(publicQuestion(f).answerInstruction,/teller.*boven/);assert.match(learnerHint(f),/groter dan 1/);
 for(const id of ['c.read','c.fill','c.formula','c.graph'])assert.match(publicQuestion(generate({skillId:id,tier:5,seed:42})).answerInstruction,/komma.*exacte breuk/);
});

 test('ontbrekende rest blijft onvolledig bij een verkeerd groepsaantal',()=>{
  const q=remainder(5,2);
  for(const raw of ['3','3 rest','1 rest']){
   const r=check(q,raw);assert.equal(r.category,'incomplete');assert.match(r.feedback,/rest ontbreekt/);
   assert.equal(r.correct,false);assert.equal(r.numericCorrect,false);assert.equal(r.notationCorrect,false);assert.equal(r.candidate,null);
  }
 });
