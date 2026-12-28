import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {kaarten,modules} from '../../../site/lo/handbal/inhoud.js';
import {sprongworpPaneel,sprongworpVergelijking} from '../../../site/lo/handbal/sprongworp.js';

test('gelijke grondlijn en gebiedsgrens, juiste afzet, loslaatmoment en landing',()=>{
  const svg=['afzet','los','landing','fout'].map(sprongworpPaneel);
  for(const s of svg){
    assert.match(s,/M4 110H236/);
    assert.match(s,/M112 110V99/);
    assert.match(s,/x="112" y="0" width="128" height="110"/);
  }
  assert.match(svg[0],/L94 110 M83 67L62 88L48 105/);
  assert.match(svg[0],/data-in-hand="true"/);
  assert.match(svg[1],/L155 85 M130 53L109 64L100 82/);
  assert.match(svg[1],/data-in-hand="false"/);
  assert.match(svg[2],/L170 110 M153 66L140 86L137 110/);
  assert.match(svg[2],/data-in-hand="false"/);
  assert.match(svg[3],/L170 110 M153 66L140 86L137 110/);
  assert.match(svg[3],/data-in-hand="true"/);
  const html=sprongworpVergelijking();
  assert.ok(html.indexOf('<details')<html.indexOf(svg[3]));
  assert.match(html,/De keeper krijgt een uitworp/);
  assert.match(html,/tegenstander geen nadeel/);
});

test('werkelijke gedeelde Uitleg toont voorbeeld exact bij de sprongworp zonder nieuwe stap',()=>{
  const source=readFileSync(new URL('../../../site/lo/sportapp.js',import.meta.url),'utf8');
  const begin=source.indexOf('  function renderExplanation('),end=source.indexOf('  // ---------- Oefenen',begin);
  assert.ok(begin>=0&&end>begin);
  const root={innerHTML:'',querySelectorAll:()=>[]};
  const module=modules.find(x=>x.id==='doelgebied');
  const uitlegStap={doelgebied:0}, get=()=>({});
  const render=new Function('sections','module','kaarten','uitlegStap','modules','$','naarBeeld','paintExplanation',"const cfg={},gaNaarStap=()=>{},UitlegHulp={html:()=>'',koppel(){}};"+source.slice(begin,end)+'\nreturn renderExplanation;')({uitleg:root},module,kaarten,uitlegStap,modules,get,()=>{},()=>{});
  render();
  assert.match(root.innerHTML,/zonder|niet benadeelt/);
  assert.doesNotMatch(root.innerHTML,/data-in-hand/);
  uitlegStap.doelgebied=1;render();
  assert.match(root.innerHTML,/Stap 2 van 5/);
  assert.equal((root.innerHTML.match(/data-in-hand=/g)||[]).length,4);
  assert.match(root.innerHTML,/IHF, zaalhandbal, regel 6:2–6:3/);
  uitlegStap.doelgebied=2;render();
  assert.doesNotMatch(root.innerHTML,/data-in-hand/);
});
