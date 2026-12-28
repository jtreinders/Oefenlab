import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verdedigd, ARM} from '../../../site/lo/korfbal/regels.js';
import {verdedigVoorbeeld,verdedigVergelijking} from '../../../site/lo/korfbal/verdedigd-voorbeeld.js';
import {kaarten,modules} from '../../../site/lo/korfbal/inhoud.js';

test('alleen de positie van de verdedigster verandert, één voorwaarde wijzigt',()=>{
  const a=verdedigVoorbeeld(true),b=verdedigVoorbeeld(false);
  assert.deepEqual(a.actors.A1,b.actors.A1);
  for (const r of [a,b]) {
    const dist=Math.hypot(r.actors.A1.x-r.actors.B1.x,r.actors.A1.y-r.actors.B1.y);
    assert.ok(Math.abs(dist-.85)<1e-8 && dist<ARM);
    assert.deepEqual(r.voorwaarden,verdedigd(r.actors,'A1','B1').voorwaarden);
    assert.equal(r.verdedigd,verdedigd(r.actors,'A1','B1').verdedigd);
  }
  assert.equal(a.verdedigd,true);assert.equal(b.verdedigd,false);
  assert.deepEqual(Object.keys(a.voorwaarden).filter(k=>a.voorwaarden[k]!==b.voorwaarden[k]),['dichter']);
  for (const k of ['data-armcirkel','data-korf','data-schutter']) {
    const re=new RegExp('<[^>]*'+k+'="true"[^>]*>');
    assert.equal(a.svg.match(re)[0],b.svg.match(re)[0]);
  }
  const html=verdedigVergelijking();
  assert.match(html,/<details><summary>Controleer alle voorwaarden/);
  assert.equal((html.match(/✓ Ja/g)||[]).length,9);
  assert.equal((html.match(/✗ Nee/g)||[]).length,1);
  assert.match(html,/Situatie B · schieten mag/);
});
test('bestaande Uitleg toont de variatie-opdracht alleen bij de eerste stap verdedigd schieten',()=>{
  const source=readFileSync(new URL('../../../site/lo/sportapp.js',import.meta.url),'utf8');
  const begin=source.indexOf('  function renderExplanation('),end=source.indexOf('  // ---------- Oefenen',begin);
  assert.ok(begin>=0&&end>begin);
  const root={innerHTML:'',querySelectorAll:()=>[]},module=modules.find(m=>m.id==='verdedigd');
  const uitlegStap={verdedigd:0};
  const get=()=>({});
  const render=new Function('sections','module','kaarten','uitlegStap','modules','$','naarBeeld','paintExplanation',"const cfg={},gaNaarStap=()=>{},UitlegHulp={html:()=>'',koppel(){}};"+source.slice(begin,end)+'\nreturn renderExplanation;')({uitleg:root},module,kaarten,uitlegStap,modules,get,()=>{},()=>{});
  render();assert.match(root.innerHTML,/Verdedigd schieten/);
  assert.equal((root.innerHTML.match(/data-verdediger=/g)||[]).length,2);
  assert.match(root.innerHTML,/alleen een arm omhoog is niet genoeg/);
  uitlegStap.verdedigd=1;render();assert.doesNotMatch(root.innerHTML,/data-verdediger=/);
  uitlegStap.verdedigd=0;render();assert.equal((root.innerHTML.match(/data-verdediger=/g)||[]).length,2);
});
