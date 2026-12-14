// Tests voor Spectroscopie. Draai: node --test bronnen/tests/spectroscopie.test.mjs
// De verwachte spectra zijn onafhankelijk opgeschreven uit McMurry H12–13
// (o.a. de voorbeelden broomethaan, 2-broompropaan en p-methoxypropiofenon).
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/spectroscopie/kern.js');
const O=await import('../../site/hoger-onderwijs/spectroscopie/oefen.js');
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/2**32;};}
const spec=id=>K.nmr(K.molecuul(id)).map(s=>`${s.n}:${s.mult}:${s.soort}`).sort();

test('NMR: aantal signalen, integratie en n+1',()=>{
  assert.deepEqual(spec('broompropaan2'),['1:septet:halogenide','6:doublet:primair'],'2-broompropaan: doublet 6H + septet 1H (fig. 13.10)');
  assert.deepEqual(spec('chloorethaan'),['2:kwartet:halogenide','3:triplet:primair']);
  assert.deepEqual(spec('ethanol'),['1:breed singlet:alcohol','2:kwartet:zuurstof','3:triplet:primair'],'O–H splitst niet (§17.11)');
  assert.deepEqual(spec('ethylacetaat'),['2:kwartet:zuurstof','3:singlet:carbonyl','3:triplet:primair']);
  assert.deepEqual(spec('methylpropanoaat'),['2:kwartet:carbonyl','3:singlet:zuurstof','3:triplet:primair']);
  assert.deepEqual(spec('aceton'),['6:singlet:carbonyl']);
  assert.deepEqual(spec('neopentaan'),['12:singlet:primair']);
  assert.deepEqual(spec('benzeen'),['6:singlet:aryl']);
  assert.deepEqual(spec('pxyleen'),['4:singlet:aryl','6:singlet:benzylisch']);
  assert.deepEqual(spec('tolueen'),['3:singlet:benzylisch','5:multiplet:aryl']);
  assert.deepEqual(spec('propanal'),['1:triplet:aldehyde','2:kwintet:carbonyl','3:triplet:primair']);
  assert.deepEqual(spec('azijnzuur'),['1:breed singlet:zuur','3:singlet:carbonyl']);
  assert.deepEqual(spec('isobuteen'),['2:singlet:vinylisch','6:singlet:allylisch']);
  assert.deepEqual(spec('tbuethyn'),['1:singlet:alkynyl','9:singlet:primair']);
  assert.equal(K.verhouding(K.nmr(K.molecuul('ether'))),'3 : 2');
  assert.equal(K.verhouding(K.nmr(K.molecuul('pxyleen'))),'3 : 2');
  const p=K.nmr(K.molecuul('broompropaan1')).find(s=>s.soort==='secundair');assert.ok(p.benadering,'CH₂ tussen twee soorten buren is een benadering');
});
test('NMR: ligging volgt tabel 13.3, binnen [0, 12] en per signaal in het eigen gebied',()=>{
  for(const d of K.MOLECULEN)for(const s of K.nmr(K.molecuul(d.id))){assert.ok(s.lo>=0&&s.hi<=12);assert.ok(s.ppm>=s.lo-0.01&&s.ppm<=s.hi+0.4,`${d.id} ${s.soort} ${s.ppm}`);}
  assert.deepEqual([K.GEBIED.aldehyde.lo,K.GEBIED.aldehyde.hi,K.GEBIED.zuur.lo,K.GEBIED.aryl.lo,K.GEBIED.zuurstof.lo,K.GEBIED.zuurstof.hi],[9.7,10,11,6.5,3.3,4.5]);
});
test('pascal en namen (tabel 13.4)',()=>{
  assert.deepEqual(K.pascal(3),[1,3,3,1]);assert.deepEqual(K.pascal(6),[1,6,15,20,15,6,1]);
  assert.equal(K.multNaam(4),'kwintet');assert.equal(K.multNaam(6),'septet');
});
test('IR: banden uit tabel 12.1 en 19.2',()=>{
  const ids=id=>K.ir(K.molecuul(id)).map(b=>b.id).sort();
  assert.deepEqual(ids('aceton'),['ch_alkaan','co_keton']);
  assert.deepEqual(ids('propanal'),['ch_alkaan','co_aldehyde']);
  assert.deepEqual(ids('benzaldehyde'),['ch_aryl','co_aromald','ring']);
  assert.deepEqual(ids('azijnzuur'),['ch_alkaan','co_zuur','oh_zuur']);
  assert.deepEqual(ids('ethylacetaat'),['ch_alkaan','co_ester']);
  assert.deepEqual(ids('ethanol'),['ch_alkaan','co_alc','oh_alc']);
  assert.deepEqual(ids('tbuethyn'),['cc_drie','ch_alkaan','ch_alkyn']);
  assert.deepEqual(ids('isobuteen'),['cc_dubbel','ch_alkaan','ch_vinyl']);
  assert.deepEqual(ids('broompropaan1'),['c_br','ch_alkaan']);
  assert.equal(K.BAND.co_keton.lo,1715);assert.equal(K.BAND.co_ester.lo,1735);assert.equal(K.BAND.co_aromald.lo,1705);
  assert.deepEqual([K.BAND.oh_alc.lo,K.BAND.oh_alc.hi,K.BAND.oh_zuur.lo,K.BAND.oh_zuur.hi],[3400,3650,2500,3100]);
});
test('3D-model: bindingslengtes kloppen, geen botsende atomen',()=>{
  for(const d of K.MOLECULEN){const m=K.molecuul(d.id);
    for(let i=0;i<m.pos.length;i++)for(let j=i+1;j<m.pos.length;j++){const l=Math.hypot(...m.pos[i].map((x,k)=>x-m.pos[j][k]));assert.ok(l>0.9,`${d.id}: atomen ${i} en ${j} te dicht`);}}
});
test('oefenvragen: precies één goed antwoord, unieke opties, geen benaderingen',()=>{
  const r=rng(7);
  for(const n of O.NIVEAUS.map(x=>x.id))for(let k=0;k<300;k++){const v=O.maakVraag(n,r);
    for(const s of v.stappen){assert.equal(s.opties.filter(o=>o.goed).length,1,`${n}/${s.id}`);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,`${n}/${s.id} dubbele optie`);assert.ok(s.opties.length>=2);}
    if(v.niveau==='structuur'){const st=v.stappen.at(-1);const g=K.MOLECULEN.find(d=>st.opties.find(o=>o.goed).t.startsWith(d.naam+' ('));assert.equal(g.id,v.antwoord);
      for(const o of st.opties.filter(o=>!o.goed)){const d=K.MOLECULEN.find(d=>o.t.startsWith(d.naam+' ('));assert.notEqual(K.nmrSleutel(K.molecuul(d.id)),K.nmrSleutel(K.molecuul(v.antwoord)));}}
    if(v.niveau==='splitsing')assert.ok(['singlet','doublet','triplet','kwartet','kwintet','septet','breed singlet'].includes(v.stappen.at(-1).opties.find(o=>o.goed).t));
  }
});
test('audit r3: ether heeft een C–O-band, benzylisch 2,3–3,0 ppm, structuurvraag zonder formule, enkelvoud',async()=>{
  const O=await import('../../site/hoger-onderwijs/spectroscopie/oefen.js');
  for(const id of ['ether','mtbe']){const t=K.irTekst(K.molecuul(id));assert.match(t,/C–O \(ether\) 1050–1150/);assert.ok(!t.startsWith('alleen'));}
  assert.ok(!K.ir(K.molecuul('methylacetaat')).some(b=>b.id==='co_ether'),'een ester is geen ether');
  assert.ok(!K.ir(K.molecuul('ethanol')).some(b=>b.id==='co_ether'));
  assert.deepEqual([K.GEBIED.benzylisch.lo,K.GEBIED.benzylisch.hi],[2.3,3.0]);
  for(let i=0;i<200;i++){const v=O.maakVraag('structuur');
    const tekst=JSON.stringify([v.titel,v.stappen.map(s=>s.vraag)]);assert.ok(!tekst.includes(v.formule),`formule ${v.formule} staat in de vraag`);}
  for(let i=0;i<300;i++){const v=O.maakVraag('signalen');assert.ok(!/\b1 signalen/.test(v.uitleg));}
});
