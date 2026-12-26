// Tests voor Reactiemechanismen. Draai: node --test bronnen/tests/reactiemechanismen.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/reactiemechanismen/kern.js');
const O=await import('../../site/hoger-onderwijs/reactiemechanismen/oefen.js');
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/2**32;};}
const v=(s,r)=>K.voorspel(s,r);

test('elke combinatie heeft een voorspelling en een reden',()=>{
  for(const c of K.COMBI){const u=v(c.s,c.r);assert.ok(u.reden.length>20,`${c.s}/${c.r}`);
    if(u.zeker)assert.ok(u.mech.length&&u.p.length,`${c.s}/${c.r}: zeker zonder mechanisme`);
    for(const m of u.mech)assert.ok(K.MECH[m]);}
});
// De regels uit McMurry §11.12, onafhankelijk opgeschreven.
test('regels uit §11.12',()=>{
  for(const r of K.REAGENTIA.filter(x=>x.soort!=='neutraal'))assert.equal(v('mebr',r.id).mech[0],'SN2','methyl: altijd SN2, geen eliminatie (geen β-H)');
  for(const r of ['nai','nacn','naoh','naoet'])assert.equal(v('1brbu',r).mech[0],'SN2','primair + goed nucleofiel: SN2');
  assert.deepEqual(v('1brbu','kotbu').mech,['E2'],'primair + gehinderde base: E2');
  for(const r of ['nai','nacn'])for(const s of ['2brbu','fenbr'])assert.equal(v(s,r).mech[0],'SN2','secundair + zwak basisch nucleofiel, aprotisch: SN2');
  for(const r of ['naoh','naoet','kotbu'])for(const s of ['2brbu','fenbr','tbubr'])assert.equal(v(s,r).mech[0],'E2','secundair/tertiair + sterke base: E2');
  for(const r of ['etoh','h2o']){assert.deepEqual(v('tbubr',r).mech,['SN1','E1'],'tertiair neutraal: SN1 en E1');assert.deepEqual(v('fenbr',r).mech,['SN1','E1'],'secundair benzylisch, protisch: SN1/E1');
    assert.equal(v('2brbu',r).zeker,false,'gewoon secundair in ethanol/water: geen duidelijke voorspelling');assert.equal(v('1brbu',r).zeker,false);}
  for(const s of K.SUBSTRATEN)for(const r of K.REAGENTIA){const u=v(s.id,r.id);
    if(s.klasse==='tertiair')assert.ok(!u.mech.includes('SN2'),'nooit SN2 bij tertiair');
    if(s.klasse==='primair'||s.klasse==='methyl')assert.ok(!u.mech.includes('SN1')&&!u.mech.includes('E1'),'geen SN1/E1 bij primair of methyl');
    if(!s.betaH)assert.ok(!u.mech.includes('E2')&&!u.mech.includes('E1'),'geen eliminatie zonder β-H');
    if(u.mech.includes('E1'))assert.ok(u.mech.includes('SN1'),'E1 gaat samen met SN1');}
});
test('stereochemie: SN2 geeft inversie, SN1 racemisatie (R/S via de CIP-kern)',()=>{
  assert.deepEqual(v('2brbu','nai').stereo,{voor:'R',na:'S',tekst:'inversie'});
  assert.equal(v('2brbu','nacn').stereo.na,'S');
  assert.equal(v('fenbr','nacn').stereo.na,'S','McMurry voorbeeld 11.1: (R)-1-broom-1-fenylethaan + CN⁻ → (S)');
  assert.equal(v('fenbr','etoh').stereo.na,'racemisch');
  assert.equal(v('fenbr','naoet').stereo.na,null,'eliminatie: geen chiraal C-atoom meer');
});
test('snelheid',()=>{
  assert.equal(K.snelheidsFactor('SN2','Nu',2),2);assert.equal(K.snelheidsFactor('SN1','Nu',2),1);
  assert.equal(K.snelheidsFactor('SN1','RX',2),2);assert.equal(K.snelheidsFactor('E2','Nu',2)*K.snelheidsFactor('E2','RX',2),4);
});
test('Zaitsev en klassen',()=>{
  for(const z of K.ZAITSEV)assert.notEqual(z.hoofd,z.neven);
  for(const h of K.HALOGENIDEN)assert.ok(['methyl','primair','secundair','tertiair'].includes(h.klasse),h.naam);
  assert.equal(v('2brbu','naoet').p.find(p=>p.hoofd).naam,'but-2-een','Zaitsev bij 2-broombutaan');
  assert.ok(!v('2brbu','kotbu').p.some(p=>p.hoofd),'gehinderde base: geen hoofdproduct voorspeld');
});
test('Oefenen: elke vraag klopt en heeft uitleg',()=>{
  for(const n of O.NIVEAUS)for(let i=0;i<50;i++){const q=O.maakVraag(n.id,rng(i*17+3));
    for(const s of q.stappen){assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,`${n.id}/${s.id}: dubbel`);
      assert.ok(s.hint);for(const o of s.opties.filter(o=>!o.goed))assert.ok(o.uitleg.length>10,`${n.id}/${s.id}: geen uitleg bij ${o.t}`);}
    const L=q.stappen.at(-1),g=L.opties.filter(o=>o.goed);assert.equal(g.length,1,`${n.id}/${L.id}: één goed antwoord`);
    if(L.id==='mech'){const m=q.v.mech;assert.equal(g[0].t,m[0]==='SN1'?'SN1 en E1 samen':m[0]);assert.ok(q.v.zeker,'alleen zekere combinaties');}
    if(L.id==='config')assert.equal(g[0].t.startsWith('racemisch')?'racemisch':g[0].t,q.v.stereo.na);
    for(const s of q.stappen)if(s.id==='klasse'&&q.s)assert.ok(s.opties.find(o=>o.goed).t.startsWith(q.s.klasse));
    assert.equal(O.stappenBij(q,2).length,1);
  }
});

test('animatie: beelden kloppen voor SN2, SN1, E1 en E2',async()=>{
  const AN=await import('../../site/hoger-onderwijs/reactiemechanismen/animaties.js');
  const A=await import('../../site/hoger-onderwijs/additie/animatie.js');
  for(const m of ['SN2','SN1','E1','E2'])for(const nu of ['I⁻','CN⁻','H₂O','CH₃CH₂O⁻']){
    const fr=AN.frames(m,nu,nu);assert.ok(fr.length>=2,m);
    fr.forEach((f,i)=>{for(const b of f.bindingen)assert.ok(f.atomen[b[0]]&&f.atomen[b[1]],`${m} beeld ${i}: binding ${b}`);
      for(const p of f.pijlen||[])for(const r of [p.van,p.naar])for(const id of r.slice(1))assert.ok(f.atomen[id],`${m} beeld ${i}: pijl ${id}`);
      for(const t of [0,.3,.7])assert.ok(!A.teken(fr,i,t).includes('NaN'));});
  }
  // SN2: inversie — de groepen staan na afloop aan de andere kant van C
  const s=AN.frames('SN2','I⁻');assert.ok(s[0].atomen.R1.x<300&&s.at(-1).atomen.R1.x>300);
  // E2: H en Br anti-periplanair (H boven, Br onder) en eindbeeld C=C
  const e=AN.frames('E2','OH⁻');assert.ok(e[0].atomen.H.y<165&&e[0].atomen.X.y>165);assert.ok(e.at(-1).bindingen.some(b=>b[0]==='Cb'&&b[1]==='Ca'&&b[2]===2));
  // SN1: vlak kation met lading, en beide kanten in beeld
  const n=AN.frames('SN1','H₂O');assert.equal(n[1].atomen.C.q,'+');assert.ok(n[2].atomen.Nu&&n[2].atomen.Nu2);
  assert.deepEqual(AN.deeltje('I⁻'),{t:'I',r:'I',q:'-'});assert.deepEqual(AN.deeltje('H₂O'),{t:'H₂O',r:'OH₂'});assert.equal(AN.deeltje('CH₃CH₂O⁻').t,'EtO');
});

test('SN2: de pijl vanaf het vrije elektronenpaar loopt vrij van R³', async () => {
  const { frames } = await import('../../site/hoger-onderwijs/reactiemechanismen/animaties.js');
  const { pijlPad } = await import('../../site/hoger-onderwijs/additie/animatie.js');
  const { atomen, pijlen } = frames('SN2', 'I⁻')[0];
  const aanval = pijlen.find(p => p.van[0] === 'a' && p.van[1] === 'Nu');
  assert.deepEqual(aanval.naar, ['a', 'C']);
  const pad = pijlPad({ ...atomen.Nu, atoom: true }, { ...atomen.C, atoom: true }, aanval.bocht);
  for (let stap = 0; stap <= 100; stap++) {
    const t = stap / 100, u = 1 - t;
    const x = u ** 2 * pad.x1 + 2 * u * t * pad.cx + t ** 2 * pad.x2;
    const y = u ** 2 * pad.y1 + 2 * u * t * pad.cy + t ** 2 * pad.y2;
    assert.ok(Math.hypot(x - atomen.R3.x, y - atomen.R3.y) > 18, 'ruimte rond het label');
  }
});
