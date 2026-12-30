import test from 'node:test';import assert from 'node:assert/strict';
const H=await import('../../site/scheikunde/metalen/hv.js');const R=await import('../../site/scheikunde/redox/model.js');
const tel=k=>{const t={q:0};for(const term of k.split(' + ')){const [,n,f]=term.match(/^(?:(\d+) )?(.+)$/),p=f==='e⁻'?{atomen:{},lading:-1}:R.lees(f);for(const [e,x] of Object.entries(p.atomen))t[e]=(t[e]||0)+x*(+n||1);t.q+=p.lading*(+n||1);}return t;};
const klopt=v=>{const [l,r]=v.split(' → ').map(tel);return Object.keys({...l,...r}).every(k=>(l[k]||0)===(r[k]||0));};
test('elke proef: reactie klopt in atomen en lading en volgt de tabel',()=>{
  for(const p of H.PLATEN)for(const [i] of H.OPLOSSING){const x=H.proef(p,i);assert.equal(x.loopt,!x.zelfde&&x.ox.E0>x.red.E0);if(x.loopt){assert.ok(klopt(x.vgl),x.vgl);assert.ok(klopt(H.zelfde(x)),H.zelfde(x));assert.ok(klopt(x.oxi)&&klopt(x.redu));}
    for(const t of [0,1])assert.doesNotMatch(H.proefSVG(p,i,t).join(),/undefined|NaN/);}
  assert.equal(H.zelfde(H.proef('Cu','Ag⁺')),'Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag');assert.equal(H.proef('Cu','H⁺').loopt,false);assert.equal(H.zelfde(H.proef('Zn','H⁺')),'Zn + 2 H⁺ → Zn²⁺ + H₂');
});
test('vragen: één goed antwoord, verschillende opties, kernstap en geldig beeld',()=>{
  for(const L of H.LEVELS)for(let n=0;n<600;n++){const q=H.maakVraag(L.id);assert.ok(q.stappen.some(s=>s.kern));assert.doesNotMatch(JSON.stringify(q),/undefined|NaN/);
    for(const s of q.stappen){assert.ok(s.opties.length>=2&&s.opties[s.goed]);assert.equal(new Set(s.opties).size,s.opties.length);assert.ok(s.hint);
      if(s.titel==='Kies de totaalreactie.')s.opties.forEach((o,i)=>{if(i!==s.goed)assert.ok(!klopt(o)||!o.startsWith(q.beeld.plaat+' ')&&!/^\d+ /.test(o)&&o.split(' → ')[0]!==s.opties[s.goed].split(' → ')[0]||o.split(' → ')[0]!==s.opties[s.goed].split(' → ')[0],o);});}
    if(q.beeld.modus!=='hoogoven')assert.doesNotMatch(H.beeld(q.beeld).join(),/undefined|NaN/);}
});
test('de reeks loopt van edel naar onedel',()=>{const e=H.REEKS.map(r=>r.E0);assert.deepEqual(e,[...e].sort((a,b)=>b-a));assert.equal(H.REEKS[0].s,'Ag');});
