import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lijn, straal, posities, volledigUit, lijnSvg,lijnVergelijking} from '../../../site/lo/voetbal/lijn-voorbeeld.js';
import {kaarten,modules} from '../../../site/lo/voetbal/inhoud.js';

test('drie balposities en grensgeval op buitenrand: in, in, uit',()=>{
  const [a,b,c]=posities;
  assert.ok(a.x+straal<lijn.binnenrand);
  assert.ok(b.x>lijn.buitenrand && b.x-straal<lijn.buitenrand);
  assert.ok(c.x-straal>lijn.buitenrand);
  assert.deepEqual(posities.map(p=>volledigUit(p.x)),[false,false,true]);
  assert.equal(volledigUit(lijn.buitenrand+straal),false);
  assert.equal(volledigUit(lijn.buitenrand+straal+.001),true);
  const svg=lijnSvg();
  assert.match(svg,new RegExp('data-lijn="true" x="'+lijn.binnenrand+'" y="4" width="'+(lijn.buitenrand-lijn.binnenrand)+'"'));
  for(const p of posities) assert.match(svg,new RegExp('data-bal="'+p.id+'" data-x="'+p.x+'" data-y="'+p.y+'"'));
  const uit=lijnVergelijking(),doel=lijnVergelijking(true);
  for(const t of ['A: in','B: in','C: uit']) assert.ok(uit.includes(t));
  for(const t of ['A: geen doelpunt','B: geen doelpunt','C: doelpunt']) assert.ok(doel.includes(t));
  assert.match(uit,/<details><summary>Controleer je antwoord/);
  assert.match(doel,/tussen de palen en onder de lat/);
  assert.match(uit,/middelpunt van de bal als vereenvoudiging/);
  assert.ok(uit.includes(svg)&&doel.includes(svg));
});
test('werkelijke gedeelde Uitleg toont vergroting bij bal uit en doelpunt, elders niet',()=>{
  const source=readFileSync(new URL('../../../site/lo/sportapp.js',import.meta.url),'utf8');
  const begin=source.indexOf('  function renderExplanation('),end=source.indexOf('  // ---------- Oefenen',begin);
  assert.ok(begin>=0&&end>begin);
  const fn=new Function('sections','module','kaarten','uitlegStap','modules','$','naarBeeld','paintExplanation',"const cfg={},gaNaarStap=()=>{},UitlegHulp={html:()=>'',koppel(){}};"+source.slice(begin,end)+'\nreturn renderExplanation;');
  for(const [id,stap,antwoord] of [['hervatten',0,'C: uit'],['spel',5,'C: doelpunt']]){
    const root={innerHTML:'',querySelectorAll:()=>[]},module=modules.find(m=>m.id===id),uitlegStap={[id]:stap};
    const render=fn({uitleg:root},module,kaarten,uitlegStap,modules,()=>({}),()=>{},()=>{});
    render();assert.equal((root.innerHTML.match(/data-bal=/g)||[]).length,3);assert.ok(root.innerHTML.includes(antwoord));
    uitlegStap[id]++;render();assert.doesNotMatch(root.innerHTML,/data-bal=/);
    uitlegStap[id]--;render();assert.equal((root.innerHTML.match(/data-bal=/g)||[]).length,3);
  }
});
