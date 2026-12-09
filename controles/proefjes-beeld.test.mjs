import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
const bron=await readFile(new URL('../site/proefjes/proefjes.js',import.meta.url),'utf8');
const env={window:{}};runInNewContext(bron,env);
const P=env.window.PROEFJES;
const vier={
  'omkerende-tekening':'lichtstralen kruisen',
  hevel:'hoogteverschil',
  'drijvende-paperclip':'kuiltje uitvergroot',
  slingerdemper:'minder uitslag'
};
test('ieder proefje heeft een voorspelling en verschillende voor- en natekeningen',()=>{
  for(const p of P){
    assert.equal(p.voorspel.opties.filter(o=>o.goed).length,1,p.id);
    assert.ok(p.tek.voor.startsWith('<svg')&&p.tek.na.startsWith('<svg'),p.id);
    assert.notEqual(p.tek.voor,p.tek.na,p.id);
    assert.ok(p.alt.voor.trim()&&p.alt.na.trim(),p.id);
  }
});
test('vier vernieuwde proefbeelden: geen uitkomst in de voortekening en geen dubbele SVG-ID’s',()=>{
  const svgIds=new Set();
  for(const [id,resultaat] of Object.entries(vier)){
    const p=P.find(p=>p.id===id);
    assert.ok(p,id);
    assert.ok(p.tek.na.includes(resultaat),id);
    assert.ok(!p.tek.voor.includes(resultaat),id);
    for(const fase of ['voor','na']){
      assert.match(p.tek[fase],/data-proefjesbeeld=/);
      for(const [,svgId] of p.tek[fase].matchAll(/\bid="([^"]+)"/g)){
        assert.ok(!svgIds.has(svgId),svgId);
        svgIds.add(svgId);
      }
    }
  }
});
