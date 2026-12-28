import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {POS, VELD, naRally, rotate, spelerOpPositie} from '../../../site/lo/volleybal/regels.js';
import {rotatieVoorbeeld,rotatieVergelijking} from '../../../site/lo/volleybal/rotatie-voorbeeld.js';
import {kaarten,modules} from '../../../site/lo/volleybal/inhoud.js';

test('dezelfde beginopstelling, twee echte modeluitkomsten, vaste posities',()=>{
  const begin=Object.fromEntries(Object.entries(POS).map(([i,[x,y]])=>['A'+i,{x:x*VELD.lengte,y:y*VELD.breedte}]));
  const a=rotatieVoorbeeld('A'), b=rotatieVoorbeeld('B');
  for(const [serveerde,r] of [['A',a],['B',b]]){
    assert.deepEqual(r.uitkomst,naRally('A',serveerde));
    const actors=r.uitkomst.draait?rotate(begin,'A'):begin;
    for(const p of Object.keys(POS)) {
      assert.equal(r.spelers[p],spelerOpPositie(actors,'A',+p));
      assert.match(r.svg,new RegExp('data-positie="'+p+'" data-speler="'+r.spelers[p]+'"'));
    }
    assert.equal(new Set(Object.values(r.spelers)).size,6);
  }
  assert.equal(a.serveerder,'A1');assert.equal(b.serveerder,'A2');
  assert.deepEqual(Object.values(b.spelers),['A2','A3','A4','A5','A6','A1']);
  for(const label of ['data-veld','data-net']){
    const re=new RegExp('<[^>]*'+label+'="true"[^>]*>');
    assert.equal(a.svg.match(re)[0],b.svg.match(re)[0]);
  }
  const html=rotatieVergelijking();
  assert.match(html,/<details><summary>Wie slaat nu op/);assert.match(html,/Beide keren krijgt blauw één punt/);
});
test('werkelijke gedeelde Uitleg toont twee rotatieplaten bij Wie slaat op, niet bij andere stappen',()=>{
  const source=readFileSync(new URL('../../../site/lo/sportapp.js',import.meta.url),'utf8');
  const begin=source.indexOf('  function renderExplanation('),end=source.indexOf('  // ---------- Oefenen',begin);
  assert.ok(begin>=0&&end>begin);
  const root={innerHTML:'',querySelectorAll:()=>[]},module=modules.find(m=>m.id==='opslag'),uitlegStap={opslag:0};
  const render=new Function('sections','module','kaarten','uitlegStap','modules','$','naarBeeld','paintExplanation',"const cfg={},gaNaarStap=()=>{},UitlegHulp={html:()=>'',koppel(){}};"+source.slice(begin,end)+'\nreturn renderExplanation;')({uitleg:root},module,kaarten,uitlegStap,modules,()=>({}),()=>{},()=>{});
  render();assert.doesNotMatch(root.innerHTML,/data-positie=/);
  uitlegStap.opslag=1;render();assert.equal((root.innerHTML.match(/data-positie=/g)||[]).length,12);assert.match(root.innerHTML,/Wie slaat op/);
  uitlegStap.opslag=2;render();assert.doesNotMatch(root.innerHTML,/data-positie=/);
});
