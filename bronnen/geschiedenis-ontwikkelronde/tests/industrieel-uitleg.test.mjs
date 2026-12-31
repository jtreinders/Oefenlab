import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lessons,levels,proef} from '../../../site/geschiedenis/industriele-revolutie/oefenen.js';
import {presets,simulate} from '../../../site/geschiedenis/industriele-revolutie/model.js';
import {beeldPlan} from '../../../site/geschiedenis/industriele-revolutie/historisch-beeld.js';

const first = lessons[0];
test('eerste uitleg onderscheidt echte modeluitkomst van historische wet',()=>{
  const fmt = new Intl.NumberFormat('nl-NL').format;
  const strong = simulate(proef.toezicht,1870).at(-1).children;
  const weak = simulate(presets.basis,1870).at(-1).children;
  assert.ok(strong < weak);
  assert.match(first.text,/<strong>Model<\/strong>/);
  assert.ok(first.text.includes(fmt(strong)+' kinderen in fabrieken, bij weinig toezicht '+fmt(weak)));
  assert.match(first.text,/niet wat er echt is gemeten/);
  assert.match(first.text,/<strong>Historische bron<\/strong>/);
  assert.match(first.text,/samenvatting van de wet/);
  assert.match(first.text,/parliament\.uk/);
  assert.match(first.text,/niet of iedereen zich eraan hield/);
  assert.match(first.text,/inspectieverslagen en historische tellingen/);
  assert.match(first.look,/reconstructie/);
  assert.equal(beeldPlan(simulate(first.state,1800).at(-1),first.state).steam,false);
  assert.equal(lessons.length,8);
  assert.equal(levels.length,4);
  assert.ok(lessons.slice(1).every(l=>!l.text.includes('bronvergelijking')));
});

test('werkelijke gedeelde Uitleg-renderer toont de vergelijking alleen in stap één',()=>{
  const source = readFileSync(new URL('../../../site/geschiedenis/lab.js',import.meta.url),'utf8');
  const begin = source.indexOf('  function renderLesson() {');
  const end = source.indexOf('\n  function go(',begin);
  assert.ok(begin>=0&&end>begin);
  const el={innerHTML:''};
  const get=()=>({disabled:false});
  const render = new Function('lessen','nivlabel','app','panels','step','level','button','$','updatePlayButtons',source.slice(begin,end)+'\nrenderLesson();');
  for(const level of ['basis','verdieping']) for(let i=0;i<lessons.length;i++) {
    render(()=>lessons,()=>'',{lessons,reference:'<section>Referentie</section>'},{uitleg:el},i,level,()=>'<button></button>',get,()=>{});
    assert.ok(el.innerHTML.includes('Stap '+(i+1)+' van 8'));
    assert.equal(el.innerHTML.includes('bronvergelijking'),i===0);
    if(i===0) assert.match(el.innerHTML,/<p>Rond 1780[\s\S]*<span class="bronvergelijking">[\s\S]*Historische bron[\s\S]*<\/span><\/p>/);
  }
  const css = readFileSync(new URL('../../../site/geschiedenis/industriele-revolutie/beeld.css',import.meta.url),'utf8');
  assert.match(css,/auto-fit,minmax\(min\(100%,13rem\)/);
});
