// Tests voor de kern van het lab Ontleden en aantonen. Draai: node --test bronnen/tests/ontleden.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/scheikunde/ontleden/kern.js');
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`L${L.id} leeg`);assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    for(const s of q.stappen){assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbel`);assert.ok(s.goed>=0&&s.goed<s.opties.length);}
    if(q.beeld.stof)K.stof(q.beeld.stof);}
});
test('labtafel: juiste soort ontleding per stof',()=>{
  assert.equal(K.probeer('agcl','licht').lyse,'fotolyse');assert.equal(K.probeer('water','stroom').lyse,'elektrolyse');
  assert.equal(K.probeer('suiker','warmte').lyse,'thermolyse');assert.equal(K.probeer('koper','warmte').soort,'niets');
  assert.equal(K.probeer('hout','vlam').soort,'verbranding');assert.equal(K.probeer('water','warmte').soort,'niets');
  for(const s of K.STOFFEN)for(const e of K.ENERGIE)K.probeer(s.id,e.id);
});
test('aantonen en verbrandingsproducten',()=>{
  for(const t of K.TESTEN)for(const g of K.GASSEN)assert.equal(K.test(g.id,t.id).positief,g.id===t.toont);
  const p=f=>K.productenVan(K.BRANDSTOFFEN.find(b=>b.f===f)).join(' en ');
  assert.equal(p('CH₄'),'koolstofdioxide en water');assert.equal(p('C₂H₆O'),'koolstofdioxide en water');assert.equal(p('H₂S'),'water en zwaveldioxide');assert.equal(p('S'),'zwaveldioxide');
  assert.equal(K.atoomsoorten('Co'),1);assert.equal(K.atoomsoorten('CO'),2);assert.equal(K.atoomsoorten('O₂'),1);
  for(const [f] of K.ELEMENTEN)assert.equal(K.atoomsoorten(f),1,f);for(const [f] of K.VERBINDINGEN)assert.ok(K.atoomsoorten(f)>1,f);
});
test('alle reacties in het lab kloppen en kunnen als deeltjes worden afgespeeld',async()=>{
  const A=await import('../../site/gedeeld/reactie-animatie.js');
  for(const r of K.REACTIES){assert.ok(A.klopt(r.vgl),r.id);A.maakScene(r.vgl);}
  for(const s of K.STOFFEN)for(const e of K.ENERGIE){const r=K.reactieVanProef(s.id,e.id);if(r)assert.ok(K.reactie(r),r);else assert.equal(K.probeer(s.id,e.id).soort,'niets');}
  for(const b of K.BRANDSTOFFEN)assert.ok(K.reactie('brand-'+b.id),b.id);
  for(const L of K.LEVELS)for(let i=0;i<200;i++){const q=K.maakVraag(L.id);if(q.reactie)assert.ok(K.reactie(q.reactie),q.reactie);}
});

test('practicumlijnwerk volgt vaste lagen; waarnemingen blijven aparte inhoud', async()=>{
  const V=await import('../../site/scheikunde/ontleden/labbeeld.js');
  const inhoud='<circle data-proefwaarneming="druppel"/>';
  assert.match(V.werkblad,/viewBox="0 0 360 260"/);
  assert.match(V.statief(107,162,94),/data-labonderdeel="statief"/);
  assert.ok(V.reageerbuis(162,56,inhoud).includes(inhoud));
  assert.match(V.reageerbuis(162,56,inhoud),/clip-path="url\(#ol-buisclip\)"/);
  assert.ok(V.glasbak(200,111,100,234,138,'#d8dcdd',.98).includes('fill="#d8dcdd" opacity="0.98"'));
  for(const [naam,beeld] of [['brander',V.brander],['lamp',V.lamp],['voeding',V.voeding]])
    assert.ok(beeld.includes('data-labonderdeel="'+naam+'"'),naam);
});
