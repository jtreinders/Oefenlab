import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {simuleer} from '../kern/pakketje.mjs';
import {UITLEG, ONDERDELEN} from '../didactiek/basis.mjs';

test('ruimtelijk voorbeeld toont een vaste windrichting, vier leerstappen en een zelfcheck',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const kop=html.match(/<div class="wl-stuwingsbeeld">([\s\S]*?)<\/div>/)[1];
  assert.match(kop,/width="1000" height="500"/);
  assert.match(kop,/viewBox="0 0 1000 500" aria-hidden="true"/);
  assert.equal((kop.match(/marker-end="url\(#stuwpijl\)"/g)||[]).length,2);
  assert.deepEqual([...kop.matchAll(/<text[^>]+>(\d)<\/text>/g)].map(m=>m[1]),['1','2','3','4']);
  const stappen=html.match(/<ol class="wl-stuwingsstappen">([\s\S]*?)<\/ol>/)[1];
  assert.deepEqual([...stappen.matchAll(/<b>([^<]+)<\/b>/g)].map(m=>m[1]),['Wind:','Stijgen:','Loefzijde:','Lijzijde:']);
  assert.match(html,/AI-illustratie van één mogelijke situatie/);
  assert.match(html,/rechterkant de loefzijde.*Als de lucht vochtig genoeg is/);
});
test('omgekeerde wind verandert de loefzijde; droge lucht hoeft niet te regenen',()=>{
  const aan=simuleer({wind:'aanlandig',berghoogte:1500,rv:80});
  const af=simuleer({wind:'aflandig',berghoogte:1500,rvLand:80});
  for(const [resultaat,links] of [[aan,true],[af,false]]){
    assert.ok(resultaat.samenvatting.regenLoef>0);
    assert.ok(resultaat.punten.filter(p=>p.regen>0.003).every(p=>links?p.x<=26:p.x>=26));
    assert.ok(resultaat.samenvatting.rvEind>0);
  }
  assert.equal(simuleer({berghoogte:800,rv:30}).samenvatting.regenTotaal,0);
  assert.match(UITLEG.find(s=>s.doel==='achter').tekst,/relatieve vochtigheid/);
  assert.match(ONDERDELEN.achter.tekst.join(' '),/bevat nog steeds waterdamp/);
});
