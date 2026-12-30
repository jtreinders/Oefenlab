import test from 'node:test';import assert from 'node:assert/strict';
const H=await import('../../site/scheikunde/broeikaseffect/hv.js');
test('CO₂ per MJ: verwachte waarden, en meer H per C geeft minder CO₂',()=>{
  const g=id=>Math.round(H.perMJ(H.brandstof(id))*10)/10;
  assert.deepEqual(['h2','methaan','propaan','octaan','kool'].map(g),[0,49.4,59.5,64.4,111.8]);
  const kw=['methaan','propaan','octaan','kool'].map(H.brandstof);for(let i=1;i<kw.length;i++){assert.ok(kw[i].h/kw[i].c<kw[i-1].h/kw[i-1].c);assert.ok(H.perMJ(kw[i])>H.perMJ(kw[i-1]));}
});
test('vragen: één goed antwoord, verschillende opties, kernstap, geldig beeld',()=>{
  for(const L of H.LEVELS)for(let n=0;n<500;n++){const q=H.maakVraag(L.id);assert.ok(q.stappen.some(s=>s.kern));assert.doesNotMatch(JSON.stringify(q),/undefined|NaN/);
    for(const s of q.stappen){assert.ok(s.opties.length>=2&&s.opties[s.goed]&&s.hint);assert.equal(new Set(s.opties).size,s.opties.length);}
    for(const na of [{},...q.stappen.map(s=>s.na||{})])assert.doesNotMatch(H.beeld({...q.beeld,...na}).join(),/undefined|NaN/);}
});
