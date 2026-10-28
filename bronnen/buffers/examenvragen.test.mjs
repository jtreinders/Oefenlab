import test from 'node:test';import assert from 'node:assert/strict';
import {EXAMENVRAGEN,ANTWOORDEN,controleerStap,fractieZuur} from './examenvragen.mjs';
const close=(a,b,t)=>assert.ok(Math.abs(a-b)<=t,`${a} ≠ ${b}`);
test('antwoorden kloppen met de gegevens uit de examens',()=>{
  close(ANTWOORDEN.ijzer.rest,0.304,1e-9);close(ANTWOORDEN.ijzer.pH,7.30,0.005);
  close(ANTWOORDEN.gerol.factor,100.9,0.1);close(ANTWOORDEN.gerol.phG-ANTWOORDEN.gerol.phS,Math.log10(100),0.01);
  close(ANTWOORDEN.glyf.ratio,25,1e-9);close(ANTWOORDEN.glyf.pct,3.85,0.01);
  close(ANTWOORDEN.lijm.ratio,1.58e-3,1e-5);close(ANTWOORDEN.lijm.pct,0.158,0.001);assert.ok(ANTWOORDEN.lijm.pct<2);
});
test('elke vraag heeft bron, link, context en stappen met hint en uitleg',()=>{
  assert.equal(EXAMENVRAGEN.length,4);
  for(const v of EXAMENVRAGEN){assert.match(v.bron,/CE vwo 20\d\d/);assert.match(v.url,/^https:\/\//);assert.ok(v.context.length>40);
    for(const s of v.stappen){assert.ok(s.hint&&s.uitleg&&s.vraag);if(s.soort==='keuze')assert.ok(s.goed<s.opties.length);else assert.ok(Number.isFinite(s.antwoord));}}
});
test('nakijken: komma, e-notatie en afronding',()=>{
  const [ij,ge,gl,li]=EXAMENVRAGEN;
  assert.ok(controleerStap(ij.stappen[3],'7,30').ok);assert.ok(controleerStap(ij.stappen[3],'7,3').ok);assert.ok(!controleerStap(ij.stappen[3],'6,35').ok);
  assert.ok(controleerStap(ij.stappen[1],'3,4e-2').ok);assert.ok(controleerStap(ij.stappen[2],'0,304').ok);assert.ok(!controleerStap(ij.stappen[2],'0,338').ok);
  assert.ok(controleerStap(ge.stappen[1],'100').ok);assert.ok(controleerStap(ge.stappen[0],0).ok);assert.ok(!controleerStap(ge.stappen[0],1).ok);
  assert.ok(controleerStap(gl.stappen[2],'3,8').ok);assert.ok(!controleerStap(gl.stappen[2],'4,0').ok);assert.ok(!controleerStap(gl.stappen[2],'96').ok);
  assert.ok(controleerStap(li.stappen[1],'1,6e-3').ok);assert.ok(controleerStap(li.stappen[2],'0,16').ok);
  assert.match(controleerStap(li.stappen[2],'abc').melding,/geldig getal/);
});
test('verdeling: pH = pKz geeft de helft',()=>{close(fractieZuur(1e-5,5),0.5,1e-12);assert.ok(fractieZuur(6.3e-11,7.4)>0.99);});
