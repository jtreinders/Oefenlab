import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inCirkel,doelpuntTelt,VELD} from '../../../site/lo/hockey/regels.js';
import {CONTACT_BUITEN,CONTACT_BINNEN,EIND,doelpuntVoorbeeld,doelpuntVergelijking} from '../../../site/lo/hockey/doelpunt-voorbeeld.js';
import {kaarten,modules} from '../../../site/lo/hockey/inhoud.js';

test('beide banen en uiteinden identiek, alleen aanvallend contact binnen cirkel bepaalt verschil',()=>{
  assert.equal(inCirkel(CONTACT_BUITEN,'B'),false);
  assert.equal(inCirkel(CONTACT_BINNEN,'B'),true);
  assert.ok(EIND.x>VELD.lengte&&Math.abs(EIND.y-VELD.breedte/2)<VELD.paal);
  const a=doelpuntVoorbeeld(true), b=doelpuntVoorbeeld(false);
  assert.equal(a.telt,doelpuntTelt(CONTACT_BINNEN).telt);
  assert.equal(b.telt,doelpuntTelt(CONTACT_BUITEN).telt);
  assert.equal(a.telt,true); assert.equal(b.telt,false);
  for(const label of ['data-cirkel','data-baan','data-eindpunt']){
    const re=new RegExp('<[^>]*'+label+'="true"[^>]*>');
    assert.equal(a.svg.match(re)[0],b.svg.match(re)[0]);
  }
  assert.equal((a.svg.match(/data-contact=/g)||[]).length,2);
  assert.equal((b.svg.match(/data-contact=/g)||[]).length,1);
  assert.ok(a.svg.includes('data-contact="2" data-x="'+CONTACT_BINNEN.x+'"'));
  assert.ok(b.svg.includes('data-contact="1" data-x="'+CONTACT_BUITEN.x+'"'));
  const html=doelpuntVergelijking();
  assert.match(html,/<details><summary>Controleer je antwoord/);
  assert.match(html,/A telt/);assert.match(html,/B telt niet/);
});

test('werkelijke gedeelde Uitleg toont beide platen in bestaande doelpuntstap',()=>{
  const source=readFileSync(new URL('../../../site/lo/sportapp.js',import.meta.url),'utf8');
  const begin=source.indexOf('  function renderExplanation('),end=source.indexOf('  // ---------- Oefenen',begin);
  assert.ok(begin>=0&&end>begin);
  const root={innerHTML:'',querySelectorAll:()=>[]},module=modules.find(m=>m.id==='spel');
  const uitlegStap={spel:0};
  const get=()=>({});
  const render=new Function('sections','module','kaarten','uitlegStap','modules','$','naarBeeld','paintExplanation',"const cfg={},gaNaarStap=()=>{},UitlegHulp={html:()=>'',koppel(){}};"+source.slice(begin,end)+'\nreturn renderExplanation;')({uitleg:root},module,kaarten,uitlegStap,modules,get,()=>{},()=>{});
  render();assert.doesNotMatch(root.innerHTML,/data-contact=/);
  uitlegStap.spel=2;render();
  assert.match(root.innerHTML,/Wanneer telt een doelpunt/);assert.equal((root.innerHTML.match(/data-contact=/g)||[]).length,3);
  assert.match(root.innerHTML,/de cirkel niet meer verlaten/);
  uitlegStap.spel=3;render();assert.doesNotMatch(root.innerHTML,/data-contact=/);
});
