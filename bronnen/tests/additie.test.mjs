// Tests voor Additie aan alkenen. Draai: node --test bronnen/tests/additie.test.mjs
// De verwachtingen volgen McMurry H7.8 (Markovnikov), 8.2 (Br₂: anti),
// 8.3 (bromohydrine: Markovnikov en anti), 8.5 (hydroborering: syn, anti-Markovnikov)
// en 8.6 (hydrogenering: syn).
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/additie/kern.js');
const O=await import('../../site/hoger-onderwijs/additie/oefen.js');
const A=await import('../../site/hoger-onderwijs/additie/animatie.js');
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/2**32;};}

test('regels per reagens (boek H8)',()=>{
  const r=id=>K.reagens(id);
  assert.deepEqual([r('hbr').regel,r('water').regel,r('brwater').regel,r('bh3').regel],['Markovnikov','Markovnikov','Markovnikov','anti-Markovnikov']);
  assert.deepEqual([r('br2').wijze,r('brwater').wijze,r('h2').wijze,r('bh3').wijze,r('hbr').wijze],['anti','anti','syn','syn','beide kanten']);
});
test('producten: regiochemie en stereochemie',()=>{
  const p=(a,r)=>K.PRODUCT[a][r];
  assert.equal(p('propeen','hbr').naam,'2-broompropaan');
  assert.equal(p('propeen','bh3').naam,'propaan-1-ol');
  assert.equal(p('methylpropeen','water').naam,'2-methylpropaan-2-ol');
  assert.equal(p('methylbuteen','brwater').naam,'3-broom-2-methylbutaan-2-ol','OH op het meest gesubstitueerde C');
  assert.equal(p('zbuteen','br2').st,'racemisch','cis + anti → (2R,3R)/(2S,3S)');
  assert.equal(p('ebuteen','br2').st,'meso','trans + anti → meso');
  assert.equal(p('cyclohexeen','br2').naam,'trans-1,2-dibroomcyclohexaan');
  assert.equal(p('mcyclohexeen','bh3').naam,'trans-2-methylcyclohexanol','syn H en OH: OH trans t.o.v. CH₃');
  for(const a of K.ALKENEN)for(const r of K.REAGENTIA){assert.ok(K.PRODUCT[a.id][r.id],`${a.id}/${r.id}`);assert.ok(K.ST_TEKST[K.PRODUCT[a.id][r.id].st]);}
  for(const [a,v] of Object.entries(K.VERKEERD))for(const [r,n] of Object.entries(v))assert.notEqual(n,K.PRODUCT[a][r].naam);
});
test('mechanisme: elke combinatie heeft beelden, pijlen wijzen naar bestaande atomen',()=>{
  for(const a of K.ALKENEN)for(const r of K.REAGENTIA){const fr=K.mechanisme(a.id,r.id);assert.ok(fr.length>=3);
    fr.forEach((f,i)=>{for(const b of f.bindingen)assert.ok(f.atomen[b[0]]&&f.atomen[b[1]],`${a.id}/${r.id} beeld ${i}: binding ${b}`);
      for(const p of f.pijlen||[])for(const ref of [p.van,p.naar])for(const id of ref.slice(1))assert.ok(f.atomen[id],`${a.id}/${r.id} beeld ${i}: pijl naar ${id}`);
      assert.ok(f.tekst&&f.tekst.length>10);});
    // eindbeeld: C1 en C2 enkelvoudig gebonden, geen ladingen meer op C
    const z=fr.at(-1);assert.ok(z.bindingen.some(b=>b[0]==='C1'&&b[1]==='C2'&&b[2]===1));assert.ok(!z.atomen.C1.q&&!z.atomen.C2.q);
    // tekenen werkt op elk moment
    for(let i=0;i<fr.length;i++)for(const t of [0,.2,.5,.9]){const s=A.teken(fr,i,t);assert.ok(s.startsWith('<g')&&!s.includes('NaN'),`${a.id}/${r.id} ${i} ${t}`);}
  }
});
test('syn en anti zichtbaar in het eindbeeld',()=>{
  const kant=(f,id)=>f.atomen[id].y<180?'boven':'onder';
  const z=id=>K.mechanisme('propeen',id).at(-1);
  assert.notEqual(kant(z('br2'),'Bra'),kant(z('br2'),'Brb'),'Br₂: anti');
  assert.equal(kant(z('h2'),'Ha'),kant(z('h2'),'Hb'),'H₂: syn');
  assert.equal(kant(z('bh3'),'B'),kant(z('bh3'),'Hx'),'BH₃: syn');
  assert.notEqual(kant(z('brwater'),'Bra'),kant(z('brwater'),'O'),'bromohydrine: anti');
});
test('oefenvragen: precies één goed antwoord en unieke opties',()=>{
  const r=rng(11);
  for(const n of O.NIVEAUS.map(x=>x.id))for(let k=0;k<300;k++){const v=O.maakVraag(n,r);
    for(const s of v.stappen){assert.equal(s.opties.filter(o=>o.goed).length,1,`${n}/${s.id}`);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,`${n}/${s.id}`);assert.ok(s.opties.length>=2);}
    if(v.niveau==='reagens'){const g=v.stappen.at(-1).opties.find(o=>o.goed).t;assert.equal(K.reagens(v.r).naam,g);}}
});
test('toevoeging is volgorde-onafhankelijk: water en BH₃ voegen allebei "H en OH" toe (audit r3)',()=>{
  assert.equal(K.toevoeging(K.reagens('water')),'H en OH');
  assert.equal(K.toevoeging(K.reagens('bh3')),'H en OH');
  const r=rng(5);
  for(let i=0;i<400;i++){const v=O.maakVraag('product',r);const st=v.stappen.find(s=>s.id==='wat');if(!st)continue;
    const t=st.opties.map(o=>o.t);assert.ok(!t.includes('OH en H'),'"OH en H" mag geen optie meer zijn');
    assert.equal(new Set(t).size,t.length,'geen dubbele opties');
    assert.equal(st.opties.filter(o=>o.goed).length,1);
    assert.equal(st.opties.find(o=>o.goed).t,K.toevoeging(K.reagens(v.r)));}
});

test('alle getoonde productformules tellen dezelfde atomen als alkeen plus netto toegevoegde groepen', () => {
  const subscripts = '₀₁₂₃₄₅₆₇₈₉';
  function tel(formule) {
    const zonderNotatie = formule.replace(/^(cis|trans)-/, '').replace(/[₀-₉]/g, c => subscripts.indexOf(c));
    const uitgeschreven = zonderNotatie.replace(/\(([^()]+)\)(\d*)/g, (_, groep, n) => groep.repeat(Number(n || 1)));
    const atomen = { C: 0, H: 0, Br: 0, O: 0 };
    for (const [, element, cijfer] of uitgeschreven.matchAll(/([A-Z][a-z]?)(\d*)/g)) {
      assert.ok(Object.hasOwn(atomen, element), formule);
      atomen[element] += Number(cijfer || 1);
    }
    return atomen;
  }

  const netto = { hbr: 'HBr', water: 'H2O', br2: 'Br2', brwater: 'BrOH', h2: 'H2', bh3: 'H2O' };
  for (const alkeen of K.ALKENEN) {
    for (const [reactie, toevoeging] of Object.entries(netto)) {
      const begin = tel(alkeen.cond);
      const erbij = tel(toevoeging);
      for (const element of Object.keys(begin)) begin[element] += erbij[element];
      assert.deepEqual(tel(K.PRODUCT[alkeen.id][reactie].cond), begin,
        `${alkeen.naam} met ${reactie}`);
    }
  }
});

test('hydroborering onderscheidt symmetrische en asymmetrische dubbele bindingen', () => {
  assert.match(K.mechanisme('etheen', 'bh3')[0].tekst, /gelijkwaardig/);
  assert.doesNotMatch(K.mechanisme('etheen', 'bh3').at(-1).tekst, /anti-Markovnikov/);
  assert.match(K.mechanisme('propeen', 'bh3')[1].tekst, /δ\+/);
  assert.match(K.mechanisme('propeen', 'bh3').at(-1).tekst, /anti-Markovnikov/);
});
