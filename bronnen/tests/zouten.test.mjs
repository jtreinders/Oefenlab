// Tests voor de kern van het Zoutenlab. Draai: node --test bronnen/tests/zouten.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const K=await import('../../site/scheikunde/zouten/kern.js');
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`L${L.id} leeg`);assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    for(const s of q.stappen){assert.ok(s.opties.length>=2,`${q.tag}: te weinig opties (${s.titel})`);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbel`);
      assert.ok(s.goed>=0&&s.goed<s.opties.length,`${q.tag}: goed buiten bereik (${s.titel})`);
      if(s.na?.mengPaar)s.na.mengPaar.forEach(K.oplossing);}
    if(q.beeld.mengen)q.beeld.mengen.forEach(K.oplossing);}
});
test('formules zijn neutraal en vergelijkingen kloppen',()=>{
  assert.equal(K.formule('al','so4'),'Al₂(SO₄)₃');assert.equal(K.formule('mg','po4'),'Mg₃(PO₄)₂');assert.equal(K.formule('nh4','co3'),'(NH₄)₂CO₃');assert.equal(K.formule('fe3','oh'),'Fe(OH)₃');
  for(const p of K.POS)for(const n of K.NEG){const [a,b]=K.verhouding(p.id,n.id);assert.equal(a*p.q,b*n.q);}
  assert.equal(K.oplosVgl('na','cl'),'NaCl(s) → Na⁺(aq) + Cl⁻(aq)');
  assert.equal(K.neerslagVergelijking('mg','po4'),'3 Mg²⁺(aq) + 2 PO₄³⁻(aq) → Mg₃(PO₄)₂(s)');
});
test('oplosbaarheidstabel: de oplosbaarheidsregel en bekende neerslagen',()=>{
  for(const p of K.POS)assert.ok(['g','–'].includes(K.oplosbaarheid(p.id,'no3')),p.id);
  for(const p of ['na','k'])for(const n of K.NEG)assert.equal(K.oplosbaarheid(p,n.id),'g');
  for(const [p,n] of [['ag','cl'],['ba','so4'],['ca','co3'],['pb','i'],['mg','oh'],['cu','co3'],['mg','po4'],['fe3','oh']])assert.equal(K.oplosbaarheid(p,n),'s',p+n);
  assert.equal(K.oplosbaarheid('ca','so4'),'m');
  for(const [p,n,w] of [['ag','oh','–'],['hg','oh','–'],['hg','co3','s'],['mg','s2','s'],['fe3','s2','s'],['ca','s2','m'],['ba','s2','m']])assert.equal(K.oplosbaarheid(p,n),w,p+n); // Binas kgt tabel 35
});
test('een – in de tabel krijgt een eigen uitleg en geen gewone neerslag',()=>{
  for(const a of K.OPLOSSINGEN)for(const b of K.OPLOSSINGEN){if(a===b)continue;for(const x of K.samenvoegen(a.id,b.id).anders)assert.ok(x.t,`${a.id} + ${b.id}`);}
  assert.equal(K.samenvoegen('ag-no3','na-oh').neerslagen.length,0);
});
test('samenvoegen: neerslag en tribune-ionen',()=>{
  const r=K.samenvoegen('ag-no3','na-cl');assert.deepEqual(r.neerslagen.map(x=>x.f),['AgCl']);assert.deepEqual(r.tribune.sort(),['na','no3']);
  assert.equal(K.samenvoegen('k-no3','na-cl').neerslagen.length,0);
  assert.deepEqual(K.samenvoegen('cu-so4','na-co3').neerslagen.map(x=>x.f),['CuCO₃']);
});
test('video’s horen bij bestaande oplossingen en staan in de mediabibliotheek',()=>{
  const cat=JSON.parse(fs.readFileSync(new URL('../../site/media/catalogus.json',import.meta.url)));const ids=new Set(cat.map(m=>m.id));
  for(const [k,v] of Object.entries(K.VIDEO)){k.split('+').forEach(K.oplossing);assert.ok(ids.has(v),v);assert.equal(K.videoVoor(...k.split('+').reverse()),v);}
});
