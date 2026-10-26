import test from 'node:test';
import assert from 'node:assert/strict';
import {makeQuestion,parseAnswer,checkAnswer} from './rekenleerpad.mjs';
import {beoordeelGetal,volgendeHulpniveau,maakExamenopgave,examenStappen} from './examenopgaven.mjs';
import {gradeCombinedStep} from './gecombineerde-casus.mjs';
test('alle tien rekenvaardigheden bereikbaar; buffer_zuur vraagt daadwerkelijk zuurconcentratie',()=>{
 const types=new Set();for(let i=0;i<10;i++){
  const q=makeQuestion(3,()=>((i+.1)/10));types.add(q.type);
  assert.ok(checkAnswer(q,String(q.answer)).ok);
  if(q.type==='buffer_zuur'){assert.match(q.question,/Bereken \[HZ\]/);assert.equal(q.unit,'mol L⁻¹');}
 }
 assert.equal(types.size,10);
});
test('geen hexadecimale, binaire of lege invoer als scheikundeantwoord accepteren',()=>{
 for(const input of ['0xff','0b11','',' ','Infinity','1/2','1;alert(1)'])assert.ok(Number.isNaN(parseAnswer(input)));
 assert.equal(parseAnswer('1,8 × 10^−5'),.000018);
 assert.equal(parseAnswer('−1,5'),-1.5);
});
test('nul wordt bij kleine niet-nulle concentraties afgewezen',()=>{
 assert.equal(beoordeelGetal(1e-12,'0','mol L⁻¹').ok,false);
 assert.equal(gradeCombinedStep({type:'numeric',answer:1e-14,unit:'mol L⁻¹'},'0').ok,false);
});
test('examenbereiding behoudt zuur én base als vier begeleide stappen',()=>{
 const q=maakExamenopgave(()=>.6);assert.equal(q.kind,'bereiden');
 assert.equal(q.steps.length,4);
 assert.ok(Math.abs(q.steps[2].answer+q.steps[3].answer-q.steps[1].answer)<1e-12);
});
test('adaptieve hulp per nieuwe reeks van drie foutloze vragen',()=>{
 const ok={correctFirst:true,hints:0};let level=0,history=[];
 for(let i=0;i<6;i++){
  history.push(ok);const next=volgendeHulpniveau(level,history);
  if(next!==level)history=[];level=next;
  assert.equal(level,i<2?0:i<5?1:2);
 }
});

test('zelfstandige bereidingsopgave controleert beide eindantwoorden',()=>{
 const q=maakExamenopgave(()=>.6),steps=examenStappen(q,2);
 assert.equal(steps.length,2);
 assert.match(steps[0].label,/HZ/);
 assert.match(steps[1].label,/Z⁻/);
});
