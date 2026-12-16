// Tests voor de gedeelde indicatorkleuren (site/gedeeld/indicatoren.js). Draai: node --test bronnen/tests/indicatoren.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const I=await import('../../site/gedeeld/indicatoren.js');
test('tabel van de methode: kleur bij zuur, neutraal en basisch',()=>{
  const v=(id,ph)=>I.kleurNaam(id,ph);
  assert.deepEqual([v('rodekoolsap',2),v('rodekoolsap',5),v('rodekoolsap',9),v('rodekoolsap',12),v('rodekoolsap',14)],['rood','paars','blauw','groen','geel']);
  assert.deepEqual([v('lakmoes-blauw',3),v('lakmoes-blauw',7),v('lakmoes-blauw',11)],['rood','blauw','blauw']);
  assert.deepEqual([v('lakmoes-rood',3),v('lakmoes-rood',7),v('lakmoes-rood',11)],['rood','rood','blauw']);
  assert.deepEqual([v('fenolftaleine',4),v('fenolftaleine',7),v('fenolftaleine',11)],['kleurloos','kleurloos','paars']);
  assert.deepEqual([v('broomthymolblauw',5),v('broomthymolblauw',7),v('broomthymolblauw',9)],['geel','groen','blauw']);
});
test('omslaggebied geeft een mengkleur en een dubbele naam',()=>{
  assert.equal(I.kleurNaam('fenolftaleine',9),'kleurloos tot paars');
  assert.match(I.indicatorKleur('fenolftaleine',9),/^#[0-9a-f]{6}$/);
  assert.notEqual(I.indicatorKleur('fenolftaleine',9),I.indicatorKleur('fenolftaleine',12));
});
test('universeel indicatorpapier: elke pH een eigen kleur',()=>{
  const k=new Set([...Array(15).keys()].map(I.universeelKleur));assert.equal(k.size,15);
  assert.equal(I.universeelNaam(7),'groen');
});
test('gebied van een kleur en soort bij pH',()=>{
  assert.deepEqual(I.gebiedVanKleur('rodekoolsap','groen'),[11,12.5]);
  assert.deepEqual([I.soortBijPH(3),I.soortBijPH(7),I.soortBijPH(9)],['zuur','neutraal','basisch']);
  assert.throws(()=>I.indicatorKleur('bestaatniet',7));
});
test('omslaggebieden volgen Binas en zijn in alle labs gelijk',async()=>{
  const {readFileSync}=await import('node:fs');
  const BINAS={lakmoes:[5.5,8],fenolftaleine:[8.2,10],broomthymolblauw:[6,7.6],methyloranje:[3.2,4.4],methylrood:[4.8,6]};
  const grenzen=s=>[s[1][0],s.at(-2)[0]];
  const bron=readFileSync(new URL('../../site/scheikunde/titreerlab.html',import.meta.url),'utf8');
  const lab=new Function(`return ${bron.match(/const IND=(\[[\s\S]*?\n\]);/)[1]}`)();
  for(const [id,g] of Object.entries(BINAS)){assert.deepEqual(grenzen(I.vindIndicator(id).stops),g,id);assert.deepEqual(grenzen(lab.find(i=>i.id===id).stops),g,`Titreren: ${id}`);}
  assert.deepEqual(lab.find(i=>i.id==='rodekoolsap').stops,I.vindIndicator('rodekoolsap').stops);
  assert.deepEqual(I.vindIndicator('rodekoolsap').stops.map(s=>s[0]),[0,2.5,3.5,6.2,7.5,10,11,12.5,13.2,14]);
  const B=await import('../../bronnen/buffers/indicator.mjs');
  for(const [id,naam] of [['lakmoes','lakmoes'],['methyloranje','methyloranje'],['fenolftaleine','fenolftaleine'],['broomthymolblauw','btb']]){const [a,b]=BINAS[id];assert.equal(B.indicatorKleur(a,naam),B.indicatorKleur(0,naam));assert.notEqual(B.indicatorKleur(a+.1,naam),B.indicatorKleur(0,naam));assert.equal(B.indicatorKleur(b,naam),B.indicatorKleur(14,naam));}
});
