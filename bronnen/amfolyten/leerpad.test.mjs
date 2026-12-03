import test from 'node:test';import assert from 'node:assert/strict';
import {STAPPEN,maakVraag,wet,komma} from './leerpad.mjs';
import {toetsAntwoord} from './rekenen.mjs';
test('alle stappen geven geldige, herhaalbare vragen',()=>{for(const s of STAPPEN)for(let seed=1;seed<=300;seed++){const q=maakVraag(s.id,seed);
 assert.deepEqual(q,maakVraag(s.id,seed));assert.ok(q.vraag&&q.hint&&q.uitleg,s.id);
 if(q.soort==='keuze'){assert.ok(q.opties.length>=3);assert.equal(new Set(q.opties).size,q.opties.length);assert.ok(q.goed>=0&&q.goed<q.opties.length)}
 else{assert.equal(q.soort,'getal');assert.ok(Number.isFinite(q.antwoord)&&q.antwoord!==0);
  const tekst=q.abs?q.antwoord.toFixed(2).replace('.',','):q.antwoord.toPrecision(3);assert.ok(toetsAntwoord(tekst,q.antwoord,q.rel,q.abs),s.id+' '+tekst);
  assert.ok(!toetsAntwoord(String(q.antwoord*1.2),q.antwoord,q.rel,q.abs))}}});
test('elke stap gebruikt meerdere soorten vragen',()=>{for(const s of STAPPEN){const vragen=new Set();for(let seed=1;seed<=200;seed++)vragen.add(maakVraag(s.id,seed).vraag.slice(0,12));assert.ok(vragen.size>=2,s.id)}});
test('getallen in het Nederlands',()=>{assert.equal(komma(4.69),'4,69');assert.equal(wet(6.17e-8),'6,17 × 10⁻⁸');assert.equal(wet(10),'10,0');assert.equal(komma(-0.5),'−0,50')});
