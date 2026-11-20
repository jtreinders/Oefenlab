// Tests voor de kern van het Zuren-en-basenlab. Draai: node --test bronnen/tests/zuren-basen.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/scheikunde/zuren-basen/kern.js');
const {kleurNaam}=await import('../../site/gedeeld/indicatoren.js');
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`L${L.id} leeg`);
    assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    for(const s of q.stappen){
      if(s.type==='keuze'){assert.ok(s.opties.length>=2,`${q.tag}: te weinig opties`);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbele optie`);
        assert.ok(s.goed>=0&&s.goed<s.opties.length,`${q.tag}: goed buiten bereik (${s.titel})`);}
      else{assert.ok(Number.isFinite(s.goed)&&s.goed>0,`${q.tag}: getal`);assert.ok(K.controleerGetal(s,String(s.goed).replace('.',',')).ok);
        assert.ok(K.controleerGetal(s,K.komma(s.goed,s.goed<1?3:1)).ok,`${q.tag}: afgerond antwoord ${s.goed}`);}
    }}
});
test('pH-kleurvragen gebruiken nooit een omslaggebied',()=>{
  for(let i=0;i<500;i++){const q=K.maakVraag(1);if(q.tag!=='kleur voorspellen')continue;const s=q.stappen[1];assert.ok(!s.opties[s.goed].includes(' tot '));}
});
test('titratie: rekenen volgens het stappenplan',()=>{
  for(let i=0;i<200;i++){const t=K.titratieSom();assert.ok(Math.abs(t.mg-t.verbr*t.mgml)<.06);assert.ok(Math.abs(t.conc-t.mg/t.V)<1e-9);}
});
test('pH-model: zuur onder 7, base boven 7, neutraliseren geeft 7',()=>{
  const zz=K.stof('zoutzuur');assert.equal(K.phVanVat({h:6,cl:6},{zuurRef:zz}),1);
  assert.ok(K.phVanVat({h:3},{zuurRef:zz})>1&&K.phVanVat({h:1},{zuurRef:zz})<7);
  assert.equal(K.phVanVat({na:6,cl:6}),7);assert.equal(K.phVanVat({oh:6}),13);
  assert.ok(K.phVanVat({nh3:6})>7&&K.phVanVat({co3:3})>7);
  assert.equal(K.verdund(1,1),2);assert.equal(K.verdund(6.5,1),6.8);assert.equal(K.verdund(13,1),12);assert.equal(K.verdund(7.5,3),7.2);
});
test('stoffen: pH klopt met het soort en de notatie met de deeltjes',()=>{
  for(const s of K.STOFFEN){assert.equal(s.soort==='base'?'basisch':s.soort,s.pH<7?'zuur':s.pH>7?'basisch':'neutraal',s.id);
    assert.ok(kleurNaam('universeel',s.pH));}
});
test('getallen lezen: komma, punt en eenheid',()=>{
  assert.equal(K.leesGetal('12,5'),12.5);assert.equal(K.leesGetal('12.5 mg'),12.5);assert.ok(Number.isNaN(K.leesGetal('abc')));
});
test('beeldopdrachten verwijzen naar bestaande stoffen',()=>{
  const bekend=new Set(['indicator','onthul','stof','meter','splits','lamp','elektrolyse','metaal','verdun','mix','neerslag','titratie','toepassingKlaar']);
  for(const L of K.LEVELS)for(let i=0;i<300;i++){const q=K.maakVraag(L.id);
    if(q.beeld.stof)K.stof(q.beeld.stof);
    for(const s of q.stappen){if(!s.na)continue;for(const k of Object.keys(s.na))assert.ok(bekend.has(k),`onbekende beeldopdracht ${k}`);
      if(typeof s.na.mix==='string')K.stof(s.na.mix);if(s.na.stof)K.stof(s.na.stof);}}
});
test('niveau 3TL: elke vraag is geldig en gebruikt geen ionen of formules',()=>{
  const formule=/[⁺⁻₀-₉]|\(aq\)|\(s\)|\(l\)|\(g\)/;
  for(const L of K.LEVELS_3TL)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`3TL ${L.id} leeg`);
    assert.ok(q.stappen.some(s=>s.kern),`3TL ${L.id} ${q.tag}: geen kernstap`);
    if(q.beeld.stof)K.stof(q.beeld.stof);
    for(const s of q.stappen){
      if(s.type==='keuze'){assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbele optie`);assert.ok(s.goed>=0&&s.goed<s.opties.length);}
      else{assert.ok(K.controleerGetal(s,String(s.goed).replace('.',',')).ok,`${q.tag}: getal`);}
      if(q.level!==36)assert.ok(!formule.test(s.titel+s.opties?.join(' ')+q.ask),`${q.tag}: formule op 3TL-niveau: ${s.titel}`);
    }}
});
test('oplossingen uit huis: pH past bij het soort',()=>{
  for(const s of K.HUIS){assert.equal(s.soort==='base'?'basisch':s.soort,s.pH<7?'zuur':s.pH>7?'basisch':'neutraal',s.id);assert.ok(kleurNaam('universeel',s.pH));}
  assert.equal(K.ALLE.length,K.STOFFEN.length+K.HUIS.length);
});
