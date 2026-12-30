import test from 'node:test';import assert from 'node:assert/strict';
const H=await import('../../site/scheikunde/koolstof/hv.js');
const tel=k=>{const t={C:0,H:0};for(const x of k.split(' + ')){const g=x.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)),[,n,c,h]=g.match(/^(?:(\d+) )?C(\d*)H(\d+)$/);t.C+=(+n||1)*(+c||1);t.H+=(+n||1)*+h;}return t;};
test('kraken tot een alkaan en twee alkenen klopt altijd',()=>{for(let n=5;n<=16;n++)for(let a=2;a<=4;a++)for(let m=1;n-m-a>=2;m++){const [l,r]=H.kraak3(n,m,a).vgl.split(' → ').map(tel);assert.deepEqual(l,r);}});
test('kookpunten stijgen met de keten; vertakt kookt lager',()=>{for(let n=2;n<=10;n++)assert.ok(H.KOOK[n]>H.KOOK[n-1]);for(const i of H.ISOMEER)assert.ok(i.k<H.KOOK[i.n]);});
test('vragen: één goed antwoord, verschillende opties, kernstap, geldig beeld',()=>{
  for(const L of H.LEVELS)for(let n=0;n<700;n++){const q=H.maakVraag(L.id);assert.ok(q.stappen.some(s=>s.kern));assert.doesNotMatch(JSON.stringify(q),/undefined|NaN/);
    for(const s of q.stappen){assert.ok(s.hint);if(s.type==='getal'){assert.ok(Number.isInteger(s.goed)&&s.goed>0);continue;}assert.ok(s.opties.length>=2&&s.opties[s.goed]);assert.equal(new Set(s.opties).size,s.opties.length);}
    if(q.tag==='kraakreactie'){const g=q.stappen.find(s=>s.titel==='Kies de formule.'),[l,r]=q.ask.replace('…',g.opties[g.goed]).split(' → ').map(tel);assert.deepEqual(l,r);}
    const b=q.beeld;if(b.kook||b.balans||b.schema!==undefined)for(const na of [{},...q.stappen.map(s=>s.na||{})])assert.doesNotMatch(H.beeld({...b,...na}).join(),/undefined|NaN/);}
});
