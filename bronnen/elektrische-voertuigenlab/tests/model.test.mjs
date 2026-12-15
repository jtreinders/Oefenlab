import test from 'node:test';
import assert from 'node:assert/strict';
import { accupakket, bmsProef, bereik, rit, weerstanden, hybrides, routes } from '../../../site/techniek/elektrische-voertuigenlab/model.mjs';
import { autoBasis, lessen, standaard, uitlegStand } from '../../../site/techniek/elektrische-voertuigenlab/lessen.mjs';
import { bereken, grafiekMeting, moment, ritmeter } from '../../../site/techniek/elektrische-voertuigenlab/meten.mjs';
import { opgaven } from '../../../site/techniek/elektrische-voertuigenlab/opgaven.mjs';

const bijna = (a,b,marge=1e-8) => assert.ok(Math.abs(a-b) <= marge, `${a} tegenover ${b}`);
const eind = r => r.frames.at(-1);
const warm = { ...autoBasis, route:'noodstop' };
const bms = { actie:'rust', ampere:2, soc:77, verschil:12, temperatuur:22, balanceren:'aan' };
const pack = { serie:96, parallel:4, celV:3.6, celAh:3, stroom:8 };

test('Pack: serie bepaalt spanning, parallel bepaalt Ah en een gelijke celtelling bewaart Wh', () => {
  const basis=accupakket(pack);
  const anders=accupakket({...pack,serie:48,parallel:8});
  assert.equal(basis.cellen,384);
  bijna(basis.spanning,345.6);
  bijna(basis.capaciteit,12);
  bijna(basis.energie,4.1472);
  bijna(anders.spanning,basis.spanning/2);
  bijna(anders.capaciteit,basis.capaciteit*2);
  bijna(anders.energie,basis.energie);
});

test('Pack: stroomdeling, klemspanningsval en warmte sluiten elektrisch', () => {
  const a=accupakket(pack);
  bijna(a.celstroom*pack.parallel,pack.stroom);
  bijna(a.spanning-a.klem,a.weerstand*pack.stroom);
  bijna(a.vermogen+a.verlies,a.spanning*pack.stroom/1000);
  bijna(accupakket({...pack,stroom:16}).verlies,4*a.verlies);
  bijna(accupakket({...pack,stroom:0}).klem,a.spanning);
});

test('BMS: passief balanceren verlaagt de hoogste groep en verwarmt de tak zonder de laagste op te laden', () => {
  const aan=bmsProef(bms);
  const uit=bmsProef({...bms,balanceren:'uit'});
  bijna(aan[0].spreiding,12);
  bijna(aan.at(-1).spreiding,10);
  bijna(uit.at(-1).spreiding,12);
  bijna(aan[0].cellen[1].soc,aan.at(-1).cellen[1].soc);
  assert.ok(aan.at(-1).warmte > 0);
  assert.ok(aan.at(-1).topTemp > bms.temperatuur);
  bijna(aan[1].cellen[2].soc, aan[0].cellen[2].soc - 0.24/(3*3600));
});

test('BMS: spanning, temperatuur en stroom openen het relais en de fout blijft staan', () => {
  const gevallen=[
    [{...bms,actie:'laden',soc:86},/te hoog/],
    [{...bms,actie:'ontladen',soc:12,ampere:3},/te laag/],
    [{...bms,actie:'laden',temperatuur:-1},/Te koud/],
    [{...bms,temperatuur:50},/Te warm/],
    [{...bms,actie:'laden',ampere:6,verschil:0,soc:40},/Stroom te hoog/],
    [{...bms,actie:'laden',ampere:0.5,soc:97,verschil:12},/te hoog/]
  ];
  for (const [instellingen,signaal] of gevallen) {
    const data=bmsProef(instellingen);
    const fout=data.findIndex(f=>f.fout);
    assert.ok(fout>=0);
    assert.match(data[fout].fout,signaal);
    assert.ok(data.slice(fout).every(f=>f.fout===data[fout].fout && f.stroom===0));
  }
  assert.ok(bmsProef({...bms,actie:'laden',soc:50,verschil:0}).at(-1).soc > 50);
});

test('Aandrijflijn: reductie begrenst snelheid, ketenrendement koppelt accu aan wielen', () => {
  const lang=rit({...autoBasis,route:'snelweg',i:6});
  const kort=rit({...autoBasis,route:'snelweg',i:17});
  assert.ok(lang.frames.some(f=>f.snelheid>=104.9));
  assert.ok(kort.frames[60].snelheid<kort.frames[60].doel);
  bijna(kort.frames[60].rpm,14_000,0.02);
  assert.ok(rit({...autoBasis,route:'acceleratie',i:17}).frames[5].snelheid > rit({...autoBasis,route:'acceleratie',i:6}).frames[5].snelheid);
  const f=lang.frames[11];
  bijna((f.accuKW-f.hulpKW)*0.97,f.inverterKW);
  bijna(f.inverterKW*0.92,f.asKW);
  bijna(f.asKW*0.97,f.wielKW);
  bijna(f.motorNm*f.vGem/0.32*6,f.asKW*1000);
});

test('Remproef: SOC, temperatuur, grip en uitschakelen veranderen de terugwinning', () => {
  const basis=rit(warm);
  const bijnaVol=rit({...warm,soc:99});
  const koud=rit({...warm,temp:-10});
  const glad=rit({...warm,grip:0.12});
  const uit=rit({...warm,regen:false});
  assert.ok(eind(basis).totaal.terug > 0);
  assert.ok(eind(bijnaVol).totaal.terug < eind(basis).totaal.terug);
  assert.equal(eind(koud).totaal.terug,0);
  assert.equal(eind(uit).totaal.terug,0);
  assert.ok(glad.frames[28].snelheid > basis.frames[28].snelheid);
  assert.ok(glad.frames.some(f=>f.remKW>0 && f.limiet==='Grip vooras'));
  assert.ok(eind(uit).totaal.schijf>eind(basis).totaal.schijf);
  assert.ok(eind(basis).totaal.terug>eind(basis).totaal.opgeslagenRem);
});

test('Actieradius: bekende schaalwetten, omrekening en verwarming per kilometer', () => {
  const p={...autoBasis,snelheid:65,heat:0};
  const a=bereik(p), b=bereik({...p,snelheid:130});
  bijna(b.lucht,4*a.lucht);
  bijna(b.luchtKW,8*a.luchtKW);
  bijna(b.rol,a.rol);
  bijna(a.bereik,60*.6/a.kw*65);
  assert.ok(bereik({...p,temp:-10,heat:5}).bereik<a.bereik);
  bijna(bereik({...p,heat:3}).per100-a.per100,300/65);
  assert.ok(weerstanden(20,{...p,massa:2600}).rol>weerstanden(20,p).rol);
  assert.equal(bereik({...p,snelheid:130,temp:-20,heat:6,massa:2600,cwA:1.1,crr:0.025}).haalbaar,false);
});

test('Hybride: topologieën geven verschillende routes en plug-in omslag', () => {
  const p={...autoBasis,soc:18};
  const s=rit(p,'serie');
  const q=rit(p,'parallel');
  assert.ok(s.frames.every(f=>f.directKW===0));
  assert.ok(s.frames.some(f=>f.genKW>0));
  assert.ok(q.frames.some(f=>f.directKW>0));
  const plugin=rit({...p,soc:75},'plugin');
  assert.equal(plugin.liters,0);
  assert.ok(eind(plugin).soc<75);
  assert.ok(rit(p,'plugin').liters>0);
  assert.ok(s.liters>0 && q.liters>0);
});

test('Gekoppelde energie- en gripbalans per seconde bij uitersten en alle aandrijvingen', () => {
  for (const route of Object.keys(routes)) for (const type of [undefined,...Object.keys(hybrides)]) {
    for (const config of [{}, {soc:100,temp:52}, {soc:1,temp:-20,heat:6,grip:.12,massa:2600,i:14},
      {soc:2,temp:35,heat:6,grip:.45,regen:false}, {soc:99,temp:15,heat:0,grip:.12,massa:1000,i:5}]) {
      const p={...autoBasis,route,...config};
      const r=rit(p,type);
      for (const f of r.frames) {
        const s=f.totaal;
        const netto=(p.soc-f.soc)/100*r.accu;
        bijna(netto,s.uit-s.accuIn,0.000002);
        bijna(s.brandstof+netto,0.5*p.massa*(f.snelheid/3.6)**2/3_600_000+s.weg+s.hulp+s.schijf+s.verlies,0.000002);
        assert.ok(f.soc>=0 && f.soc<=100);
        assert.ok(Math.abs(f.kracht) <= p.grip*p.massa*9.81+0.001);
        assert.ok(f.regenKW+f.schijfKW <= f.remKW+1e-7);
        assert.ok(s.opgeslagenRem <= s.terug+1e-8);
        assert.ok(f.rpm<=14_000.1);
        assert.ok(Object.values(s).every(Number.isFinite));
      }
    }
  }
});

test('Elke uitlegstand levert een geldig meetmoment, bruikbare grafieken en zes opgaven', () => {
  for (const [id,les] of Object.entries(lessen)) {
    assert.equal(les.voorbeelden.length,2);
    for (const [voorbeeld,v] of les.voorbeelden.entries()) for (const [index,[t]] of v.stappen.entries()) {
      const m=bereken(id,uitlegStand(id,voorbeeld,index));
      assert.ok(moment(id,m,m.frames?.[t]).every(([,waarde])=>!waarde.includes('NaN')));
      if (m.frames?.[t]?.totaal) assert.ok(ritmeter(m.frames[t]).length>=10);
      m.grafieken.forEach((g,i)=>{
        const {data}=grafiekMeting(m,i,t);
        assert.ok(data.every(f=>g.reeks.every(r=>Number.isFinite(r.meet(f)))));
      });
    }
    assert.ok(bereken(id,standaard(id)));
    for(let i=0;i<4;i++) {
      const vragen=opgaven(id,i);
      assert.deepEqual(vragen.map(v=>v.niveau),['vmbo','vmbo','mbo','mbo','hbo','hbo']);
      assert.ok(vragen.every(v=>v.stappen.length===2 && v.stappen.every(s=>s.hint && s.terug && (s.opties
        ? s.opties.filter(o=>o===s.antwoord).length===1 : Number.isFinite(s.antwoord)))));
    }
  }
});

test('Oefenen op het model: genoeg vragen per niveau, met een geldig beeld en eerlijke antwoorden', async () => {
  const { modelopgaven } = await import('../../../site/techniek/elektrische-voertuigenlab/oefenbeeld.js');
  const { bereken, moment } = await import('../../../site/techniek/elektrische-voertuigenlab/meten.js');
  const { standaard } = await import('../../../site/techniek/elektrische-voertuigenlab/lessen.js');
  for (const id of Object.keys(lessen)) {
    for (const seed of [0.05, 0.5, 0.95]) {
      const vragen = [...opgaven(id, Math.round(seed * 10)), ...modelopgaven(id, () => seed)];
      assert.ok(vragen.filter(q => q.niveau === 'vmbo').length >= 6, `${id}: minstens zes vmbo-opgaven`);
      for (const q of modelopgaven(id, () => seed)) {
        const model = bereken(id, { ...standaard(id), ...q.beeld.instellingen });
        const namen = moment(id, model, model.frames?.[Math.min(model.frames.length - 1, q.beeld.tijd)]).map(([k]) => k);
        for (const d of q.beeld.dek) assert.ok(namen.includes(d), `${id}: afgedekte meetwaarde ${d} bestaat niet`);
        for (const s of q.stappen) {
          if (s.opties) {
            assert.equal(new Set(s.opties).size, s.opties.length, `${id}: dubbele opties bij ${s.vraag}`);
            assert.ok(s.opties.includes(s.antwoord));
            assert.ok(!s.hint.includes(s.antwoord), `${id}: hint verklapt het antwoord bij ${s.vraag}`);
          } else assert.ok(Number.isFinite(s.antwoord) && s.antwoord !== 0, `${id}: ${s.vraag}`);
        }
      }
    }
  }
});
