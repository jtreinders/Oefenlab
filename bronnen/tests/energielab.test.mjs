// Tests voor de kern van het lab Energie en vermogen. Draai: node --test bronnen/tests/energielab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/natuurkunde/energielab/kern.js');
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}
const dicht=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<=eps*Math.max(1,Math.abs(b)),`${a} ≠ ${b}`);

test('energie, kWh, stroom en rendement',()=>{
  dicht(K.energie(2200,60),132000);dicht(K.kwh(2200,0.5),1.1);dicht(K.KWH,3.6e6);
  dicht(K.stroom(2300),10);dicht(K.rendement(800,1000),80);
  dicht(K.windvermogen(1.2,10,10),6000);
});

test('huishouden: totaal, groep en jaarverbruik',()=>{
  const lijst=K.APPARATEN.map(a=>({...a,aan:['waterkoker','wasmachine'].includes(a.id)}));
  const h=K.huishouden(lijst);
  assert.equal(h.P,4200);assert.ok(h.teVeel,'4200 W op 230 V is meer dan 16 A');
  dicht(h.dag,K.kwh(2200,0.2)+K.kwh(2000,1));dicht(h.jaar,h.dag*365);
  assert.ok(!K.huishouden(K.APPARATEN.map(a=>({...a,aan:a.id==='tv'}))).teVeel);
});

test('formules in de schrijfwijze van het niveau',()=>{
  assert.equal(K.formule('energie','bb'),'E = P × t');assert.equal(K.formule('energie','kb'),'E = P · t');
  assert.equal(K.formule('stroom','bb'),'I = P : U');assert.equal(K.formule('stroom','hv'),'I = P / U');
  assert.match(K.formule('rendement','bb'),/E nuttig : E totaal/);assert.match(K.formule('rendement','gt'),/E af \/ E op/);assert.match(K.formule('rendement','hv'),/E nuttig \/ E in/);
});

test('getallen lezen en tonen',()=>{
  for(const [t,w] of [['1,5',1.5],['3 600 000',3.6e6],['3,6e6',3.6e6],['3,6 × 10^6',3.6e6],['3,6·10⁶',3.6e6],['€ 2,40',2.4],['1.200',1.2],['1.200.000',1.2e6],['1.200,50',1200.5],['0.78',0.78]])dicht(K.leesGetal(t),w);
  assert.ok(Number.isNaN(K.leesGetal('abc')));
  assert.equal(K.komma(3600000),'3 600 000');assert.equal(K.komma(0.78),'0,78');assert.equal(K.komma(386038.91),'386 000');
  assert.equal(K.euro(85.4),'€ 85,40');
});

test('niveaus: welke onderdelen waar',()=>{
  const ids=nv=>K.levelsVoor(nv).map(l=>l.id);
  assert.ok(!ids('bb').includes('omrekenen')&&!ids('bb').includes('extra'));
  assert.ok(ids('kb').includes('omrekenen')&&!ids('kb').includes('extra'));
  assert.ok(ids('hv').includes('extra'));
  assert.equal(K.levelsVoor('kb').find(l=>l.id==='energie').ex,'E = P · t');
});

test('alle opgaven zijn oplosbaar',()=>{
  const r=rng(11);
  for(const nv of ['bb','kb','gt','hv'])for(const l of K.levelsVoor(nv))for(let i=0;i<200;i++){
    const q=K.maakVraag(l.id,nv,r);assert.ok(q.stappen.length>0);
    for(const s of q.stappen){
      if(s.soort==='keuze'){assert.ok(s.opties.includes(s.goed),`${q.level}: goed antwoord staat erbij`);assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties).size,s.opties.length);}
      if(s.soort==='getal')assert.ok(Number.isFinite(s.antwoord)&&s.antwoord>0,`${q.level}: getal`);
    }
    if(q.level==='elvermogen'&&q.tag==='groep van 16 A'){
      const P=q.stappen[0].antwoord,I=q.stappen[1].antwoord;dicht(I,P/230);
      assert.equal(q.stappen[2].goed.startsWith('Ja'),I>16);
    }
    if(nv==='bb')assert.ok(!q.stappen.some(s=>/·/.test(s.vraag+(s.opties||[]).join(''))),'basis schrijft × en :');
  }
});
test('lampen: zelfde licht, steeds minder energie en langere levensduur',()=>{
  const [g,s,l]=K.LAMPEN;assert(g.P>s.P&&s.P>l.P);assert(g.eta<s.eta&&s.eta<l.eta);assert(g.leven<s.leven&&s.leven<l.leven);
  assert(Math.abs(K.lampJaar(g,4).kwh-87.6)<1e-9);
  for(const x of K.LAMPEN)assert(Math.abs(x.P*x.eta/100-g.P*g.eta/100)<.8,x.naam);
});
