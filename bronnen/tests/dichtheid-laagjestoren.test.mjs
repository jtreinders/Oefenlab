import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as K from '../../site/natuurkunde/dichtheid/kern.js';
import {torenObject} from '../../site/natuurkunde/dichtheid/beeldstijl.js';

test('alle vloeistoffen blijven in de juiste volgorde, met behoud van de bestaande mengregel',()=>{
  const ids=Object.keys(K.VLOEISTOFFEN);
  assert.deepEqual(K.laagjes(ids).map(l=>l.id),['spiritus','olie','water','melk','afwas','siroop','ahorn','glucose','honing']);
  assert.deepEqual(K.laagjes(['water','spiritus','melk']).map(l=>l.id),['ws','melk']);
  assert.deepEqual(K.laagjes(['water','olie','spiritus','melk']).map(l=>l.id),['spiritus','olie','water','melk']);
  assert.deepEqual(K.laagjes(['water','water','lampolie']).map(l=>l.id),['water']);
});

test('de zes nieuwe voorwerpen blijven in de juiste modellaag hangen',()=>{
  const lg=K.laagjes(Object.keys(K.VLOEISTOFFEN));
  const verwacht={pingpongbal:'spiritus',flessendop:'olie',tomaat:'melk',dobbelsteen:'siroop',popcornkorrel:'siroop',bout:null};
  for (const [id,laag] of Object.entries(verwacht)) {
    const plek=K.plekVoorwerp(K.VOORWERPEN[id].rho,lg);
    assert.equal(lg[plek]?.id||null,laag,id);
    assert.match(torenObject(id,220,150),new RegExp(`data-dichtheid-object="${id}"`));
  }
  assert.equal(K.plekVoorwerp(K.VOORWERPEN.bout.rho,lg),lg.length);
});

test('de vier bestaande voorwerpen behouden hun modeldichtheid',()=>{
  assert.deepEqual(Object.fromEntries(['kurk','kraal','druif','moer'].map(id=>[id,K.VOORWERPEN[id].rho])),
    {kurk:.2,kraal:.95,druif:1.1,moer:7.9});
});

test('toetsnaslag blijft zes oorspronkelijke rijen; vrij proberen toont alle negen',()=>{
  const html=readFileSync(new URL('../../site/natuurkunde/dichtheid/index.html',import.meta.url),'utf8');
  const bron=html.match(/^const tabelVloei=.*$/m)[0];
  const tabel=new Function('VLOEISTOFFEN','esc','dicht',bron+'\nreturn tabelVloei;')(K.VLOEISTOFFEN,String,K.dicht);
  const namen=tekst=>[...tekst.matchAll(/<tr><td>([^<]+)/g)].map(m=>m[1]);
  const oud=['honing','limonadesiroop','afwasmiddel','water','zonnebloemolie','spiritus'];
  assert.deepEqual(namen(tabel()),oud);
  assert.deepEqual(namen(tabel(Object.values(K.VLOEISTOFFEN))),[...oud,'melk','ahornsiroop','glucosestroop']);
  assert.ok(html.includes('tabelVloei(Object.values(VLOEISTOFFEN))'));
  assert.ok(html.includes("soort==='vloeistoffen'?tabelVloei()"));
});
