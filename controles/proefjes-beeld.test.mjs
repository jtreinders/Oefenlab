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

const beeldBron=await readFile(new URL('../site/proefjes/proefbeelden.js',import.meta.url),'utf8');
runInNewContext(beeldBron,env);
const B=env.window.PROEFBEELDEN;
test('elk proefje is beoordeeld en alle rasterbeelden bestaan lokaal met alt-tekst',async()=>{
  assert.deepEqual(Object.keys(B).sort(),Array.from(P,x=>x.id).sort());
  const paden=new Set();
  for(const p of P){
    const r=B[p.id];assert.equal(typeof r.schema,'boolean',p.id);
    for(const fase of ['voor','na']){
      const b=r[fase];if(!b)continue;
      assert.equal(b.file,`beeld/${p.id}-${fase}.webp`);assert.ok(!paden.has(b.file));paden.add(b.file);
      assert.ok(b.alt.trim(),p.id);assert.ok(['foto','illustratie'].includes(b.type));
      const bytes=await readFile(new URL('../site/proefjes/'+b.file,import.meta.url));
      assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
      if(b.type==='foto'){
        assert.ok(b.credit.trim());assert.match(b.source,/^https:\/\/commons\.wikimedia\.org\//);assert.match(b.licenseUrl,/^https:\/\/creativecommons\.org\//);assert.ok(b.license.trim());
        assert.match(b.note,/WebP/);
      }
    }
  }
  assert.ok(paden.size>0);
});
test('zeepbel vóór bevat niet de uitkomst van het droge of natte rietje',()=>{
  const p=P.find(x=>x.id==='zeepbel-rietje');
  assert.doesNotMatch(p.tek.voor,/knal|blijft heel/);assert.doesNotMatch(p.kort,/knapt|blijft heel/);assert.doesNotMatch(B[p.id].voor.alt,/knapt|blijft heel/);
});
test('schema’s tonen waar nodig de open verbinding en juiste polen',()=>{
  const p=P.find(x=>x.id==='pingpongbal-zinkt');assert.match(p.tek.na,/V179M176 179V135/);
  const q=P.find(x=>x.id==='citroenbatterij');assert.match(q.tek.na,/Koper \(\+\) · zink \(−\)/);assert.match(q.tek.na,/M103 123Q160 90 218 123/);
});
