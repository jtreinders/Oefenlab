import test from 'node:test';import assert from 'node:assert/strict';
const H=await import('../../site/scheikunde/verbranding/hv.js');
const tel=k=>{const t={};for(const x of k.split(' + ')){const [,n,f]=x.match(/^(?:(\d+) )?(.+)$/);const z=(s,m)=>{for(const [,groep,el,a] of s.matchAll(/(\([^)]+\)|([A-Z][a-z]?))([₀-₉]*)/g)){t[el||groep]=(t[el||groep]||0)+m*(+a.replace(/./g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c))||1);}};z(f,+n||1);}return t;};
const klopt=v=>{const [l,r]=v.split(' → ').map(tel);return Object.keys({...l,...r}).every(e=>l[e]===r[e]);};
test('alle vergelijkingen kloppen',()=>{for(const b of [...H.MET_S,...H.BRANDSTOF])assert.ok(klopt(H.volledig(b).vgl),b.f);for(const v of Object.values(H.REACTIES))assert.ok(klopt(v),v);});
test('10 g propaan heeft 132 dm³ lucht nodig en geeft 29,9 g CO₂',()=>{const x=H.reken(H.BRANDSTOF[1],10);assert.equal(H.sig(x.lucht),'132');assert.equal(H.sig(x.mCO2),'29,9');});
test('vragen: één goed antwoord, verschillende opties, geldig beeld; geen foute vergelijking die toch klopt',()=>{
  for(const L of H.LEVELS)for(let n=0;n<500;n++){const q=H.maakVraag(L.type);assert.doesNotMatch(JSON.stringify(q),/undefined|NaN/);
    for(const s of q.steps){assert.ok(s.opts.length>=3&&s.opts[s.goed]&&s.hint&&s.uitleg);assert.equal(new Set(s.opts).size,s.opts.length);
      if(s.vraag==='Welke vergelijking klopt?')s.opts.forEach((o,i)=>assert.equal(klopt(o),i===s.goed,o));}
    for(const b of [q.scene,q.na].filter(Boolean))assert.doesNotMatch(H.beeld(b).join(),/undefined|NaN/);}
});
