import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { VASTE, VOORWERPEN } from '../../site/natuurkunde/dichtheid/kern.js';
import * as B from '../../site/natuurkunde/dichtheid/beeldstijl.js';

test('alle vaste stoffen hebben een echte textuur en een ingebouwde kleur bij ontbrekende bestanden',()=>{
  assert.deepEqual(new Set(B.materiaalIds),new Set(VASTE));
  for (const id of VASTE) {
    assert.ok(existsSync(new URL(`../../site/img/dichtheid-materiaal/${id}.webp`,import.meta.url)),id);
    assert.ok(B.defs.includes(`id="dh-mat-${id}"`),id);
    assert.match(B.defs,new RegExp(`id="dh-mat-${id}"[^>]+>\\s*<rect[^>]+fill="#`));
  }
});

test('alle materiaalvormen zijn exact dezelfde maat; een anoniem blok krijgt geen materiaaltextuur',()=>{
  for (const id of VASTE) {
    const kubus=B.kubusArtefact(10,20,16,'#bbb',id);
    assert.match(kubus,/x="10" y="20" width="16" height="16"/);
    assert.match(kubus,new RegExp(`fill="url\\(#dh-mat-${id}\\)"`));
  }
  assert.match(B.kubusArtefact(10,20,16,'#bbb'),/fill="#bbb"/);
});

test('de diagonaal van de balans blijft verankerd aan de ophangpunten van de schalen',()=>{
  const hoek=9, dx=Math.cos(hoek*Math.PI/180)*200,dy=Math.sin(hoek*Math.PI/180)*200;
  const g=B.balansBeeld(320,110,{x:320-dx,y:110-dy},{x:320+dx,y:110+dy},hoek);
  assert.match(g,/rotate\(9 320 110\)/);
  assert.match(g,/cx="122.5" cy="78.7"/);
  assert.match(g,/cx="517.5" cy="141.3"/);
});

test('laagjes tekenen alleen bestaande hoogten; alle vier voorwerpen blijven herkenbaar',()=>{
  assert.equal(B.vloeistofLaag(233,370,174,0,'#ccc'),'');
  assert.match(B.vloeistofLaag(233,318,174,52,'#ccc'),/y="318" width="174" height="52"/);
  for (const id of Object.keys(VOORWERPEN)) assert.match(B.torenObject(id,260,350),new RegExp(`data-dichtheid-object="${id}"`));
});
