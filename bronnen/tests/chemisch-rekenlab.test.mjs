// Tests voor de kern van het Chemisch Rekenlab. Draai: node --test bronnen/tests/chemisch-rekenlab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
import {AM,REACTIE,lesReactiebank,vergelijkingAscii} from '../../site/gedeeld/chemiegegevens.js';
const K=await import('../../site/scheikunde/chemisch-rekenlab/kern.js');

function generator(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
}
const rnd=generator(617);
const maakVraag=(level,sup)=>K.maakVraag(level,sup,rnd);

test('alle reacties zijn kloppend en alle stoffen hebben een naam',()=>{
  for(const rx of K.REACTIES){assert.ok(K.kloptReactie(rx),rx.id);
    for(const p of K.plekken(rx)){assert.ok(K.STOF[p.f],`${rx.id}: naam van ${p.f}`);
      for(const e of Object.keys(K.atomen(p.f)))assert.ok(K.AM[e],`${rx.id}: atoommassa ${e}`);}}
});
test('molecuulmassa en massaverhouding (Massalab-waarden, 1 decimaal)',()=>{
  assert.equal(K.molmassa('H2O'),18.0);assert.equal(K.molmassa('MgO'),40.3);assert.equal(K.molmassa('Fe2O3'),159.6);
  assert.equal(K.molmassa('C6H12O6'),180.0);assert.deepEqual(K.atomen('Ca(OH)2'),{Ca:1,O:2,H:2});
  const rx=K.REACTIES.find(r=>r.id==='mg-o2');
  assert.equal(K.massaverhouding(rx,'Mg'),48.6);assert.equal(K.massaverhouding(rx,'MgO'),80.6);
  assert.equal(K.toon(K.uitkomst(rx,'Mg','MgO',12)),'19,9');
  assert.equal(K.somTekst('H2O'),'2 × 1,0 + 16,0 = 18,0 u');
});
test('massabehoud: massaverhouding links = rechts',()=>{
  for(const rx of K.REACTIES){const s=k=>K.plekken(rx).filter(p=>p.kant===k).reduce((t,p)=>t+K.massaverhouding(rx,p.f),0);
    assert.ok(Math.abs(s('L')-s('R'))<0.25,`${rx.id}: ${s('L')} ≠ ${s('R')}`);}
});
test('getallen lezen: komma, punt, eenheid erachter',()=>{
  assert.equal(K.leesGetal('19,9 g'),19.9);assert.equal(K.leesGetal(' 1 000,5'),1000.5);assert.ok(Number.isNaN(K.leesGetal('')));
});
test('elke gegenereerde vraag is geldig (alle onderdelen en hulpstanden, 300 keer)',()=>{
  for(const L of K.LEVELS)for(const sup of K.SUPPORT)for(let i=0;i<300;i++){
    const q=maakVraag(L.id,sup);
    assert.ok(q.ask&&(q.big||q.zin)&&q.stappen.length,`L${L.id}`);
    assert.equal(q.stappen.filter(s=>s.kern).length,1,`L${L.id} ${sup}: precies één eindvraag`);
    for(const s of q.stappen){
      if(s.type==='keuze'){assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties).size,s.opties.length,`dubbele optie in ${s.id}`);
        assert.ok(s.goed>=0&&s.goed<s.opties.length,`${s.id}: goed ontbreekt`);}
      else for(const v of s.velden){assert.ok(Number.isFinite(v.goed)&&v.goed>0);
        assert.ok(K.controleerVeld(v,(s.id==='herhaal'?K.nl(v.goed,3):K.toon(v.goed))).ok,`${s.id}: afgerond antwoord ${K.toon(v.goed)} wordt afgekeurd`);}}
    if(L.id===3){assert.ok(q.stappen[0].vraagbalk,'stap 1 is altijd: wat moet je uitrekenen');
      const o=q.o;assert.notEqual(o.a,o.b);
      // het afgeronde antwoord moet goed gerekend worden, ook met afgeronde tussenwaarden
      const viaTabel=o.m/K.massaverhouding(o.rx,o.a)*K.massaverhouding(o.rx,o.b);
      assert.equal(K.diagnose(o,+K.toon(viaTabel).replace(',','.')).soort,'goed');
      // de opgavetekst verklapt het antwoord niet
      const T=K.opgaveTekst(o);assert.ok(!(T.zin+T.vraag).includes(K.toon(o.want)),`antwoord in de tekst: ${T.zin}`);}
  }
});
test('foutdiagnose herkent de typische denkfouten',()=>{
  const rx=K.REACTIES.find(r=>r.id==='mg-o2'),o={rx,a:'Mg',b:'MgO',m:12,eenheid:'g'};
  assert.equal(K.diagnose(o,12*48.6/80.6).soort,'omgekeerd');
  assert.equal(K.diagnose(o,12*48.6/80.6).stap,'rij');
  assert.equal(K.diagnose(o,19.9).soort,'goed');
  assert.equal(K.diagnose(o,12*80.6/48.6*1000).soort,'eenheid');
  const rx2=K.REACTIES.find(r=>r.id==='ch4-o2'),o2={rx:rx2,a:'CH4',b:'H2O',m:16,eenheid:'g'};
  assert.equal(K.diagnose(o2,16*18/16).soort,'coefficient');          // 2 vergeten bij H₂O
  assert.equal(K.diagnose(o2,16*44/16).soort,'stof');                 // CO₂ uitgerekend
  assert.equal(K.diagnose(o2,16*44/16).stap,'gevraagd');
  assert.equal(K.diagnose(o2,123).soort,'reken');
});
test('afronden: rekenen met 2 decimalen in Binas wordt niet afgekeurd',()=>{
  const v=K.maakVraag(1,'none',()=>10.5/20).stappen[0].velden[0];
  assert.equal(v.label,'formulemassa Fe₂O₃');
  assert.ok(K.controleerVeld(v,'159,7').ok,'Fe₂O₃ met Fe = 55,85');assert.ok(!K.controleerVeld(v,'143,6').ok,'zonder index blijft fout');
  const rx=K.REACTIES.find(r=>r.id==='mg-o2'),o={rx,a:'Mg',b:'MgO',m:12,eenheid:'g'};
  assert.equal(K.diagnose(o,19.9*1.025).soort,'afronding');
});
test('atoommassa\'s gelijk aan Binas vmbo-KGT tabel 33',()=>{
  const binas={H:1.0,C:12.0,N:14.0,O:16.0,F:19.0,Na:23.0,Mg:24.3,Al:27.0,S:32.1,Cl:35.5,K:39.1,Ca:40.1,Fe:55.8,Cu:63.5,Zn:65.4,Br:79.9,Ag:107.9,Hg:200.6};
  assert.equal(K.AM,AM);
  for(const [symbool,massa] of Object.entries(binas))assert.equal(K.AM[symbool],massa,symbool);
});
test('verhoudingstabel van JT: verhouding → 1 → echte massa, per fase',()=>{
  const rx=K.REACTIES.find(r=>r.id==='mg-o2'),o={rx,a:'Mg',b:'MgO',m:12,eenheid:'g'};
  const rij=(f,ph)=>K.tabelModel(o,ph).rows.find(r=>r.f===f);
  assert.equal(K.tabelModel(o,0).rows.length,3,'alle stoffen zijn een rij');
  assert.equal(rij('Mg',2).c[1],undefined);
  assert.equal(rij('Mg',3).c[1].v,48.6);assert.equal(rij('O2',3).c[1].rust,true);
  assert.equal(rij('MgO',4).c[3].v,'?');assert.equal(rij('Mg',5).c[2].v,1);
  assert.equal(rij('Mg',6).p[1].t,': 48,6');assert.equal(rij('Mg',7).p[2].t,'× 12,0');
  assert.equal(K.nl(rij('MgO',8).c[2].v,3),'1,658');assert.equal(rij('MgO',8).c[3].v,'?','antwoord pas in de laatste fase');
  assert.equal(K.toon(rij('MgO',9).c[3].v),'19,9');
  for(let f=0;f<K.FASEN;f++){const t=K.faseTekst(o,f);assert.ok(t.t&&t.p&&t.c,`tekst fase ${f}`);
    if(f<9)assert.ok(!t.p.includes('19,9'),`fase ${f} verklapt het antwoord`);}
});
test('elke stap van een vraag heeft een fase voor de tabel',()=>{
  for(const sup of K.SUPPORT)for(const s of maakVraag(3,sup).stappen)assert.ok(s.id in K.FASE_NA,s.id);
});
test('gedeelde reactiebank behoudt formules, niveau-indeling, minimale coëfficiënten en werkbladnummering',()=>{
  const bank=lesReactiebank(),used=new Set();
  for(const [groep,regels] of Object.entries(bank)){
    assert.equal(regels.length,{e:19,m:14,h:13,w1:40,w2:20}[groep],groep);
    regels.forEach(([eq,,nummer,id],i)=>{
      const sides=eq.split(' -> ').map(tekst=>tekst.split(' + ').map(stof=>{
        const [,n,f]=/^(?:(\d+) )?(\S+)(?: \((s|l|g|aq)\))?$/.exec(stof);
        assert.ok(K.STOF[f],f);
        return [n?Number(n):1,f];
      }));
      assert.ok(K.kloptReactie({L:sides[0],R:sides[1]}),eq);
      const coefs=sides.flat().map(([n])=>n);
      const gcd=(x,y)=>y?gcd(y,x%y):x;
      assert.equal(coefs.reduce(gcd),1,eq);
      if(groep.startsWith('w'))assert.equal(nummer,i+1);
      else{
        assert.equal(vergelijkingAscii(REACTIE[id]),eq);
        assert.ok(!used.has(id),id);used.add(id);
      }
    });
  }
  assert.equal(new Set(K.REACTIES.map(r=>r.id)).size,K.REACTIES.length);
  assert.equal(bank.w2[15][0],'2 H2 (g) + O2 (g) -> 2 H2O (l)');
  for(const r of K.REACTIES)assert.ok(r.groep in K.GROEP,r.id);
});
test('Met hulp: alleen eenvoudige reacties en reacties met meer getallen',()=>{
  for(let i=0;i<200;i++)assert.notEqual(maakVraag(3,'full').o.rx.groep,'h');
});
test('de vraag in gewone taal (voorbeeld van JT)',()=>{
  const rx=K.REACTIES.find(r=>r.id==='c-o2');
  assert.equal(K.vraagZin({rx,a:'C',b:'O2',m:12,eenheid:'g'}),'Hoeveel gram zuurstof is er nodig voor de verbranding van 12 gram koolstof?');
  assert.equal(K.vraagZin({rx,a:'C',b:'CO2',m:12.5,eenheid:'g'}),'Hoeveel gram koolstofdioxide ontstaat er bij de verbranding van 12,5 gram koolstof?');
  for(let i=0;i<300;i++){const o=K.maakRekenopgave(rnd);const z=K.vraagZin(o);assert.ok(z.endsWith('?')&&!z.includes('undefined'),z);
    assert.ok(!z.includes(K.toon(o.want)),'vraag verklapt antwoord: '+z);
    for(const f of K.fasenEen(o))assert.equal(f.model.vraag,z,'de vraag blijft bij elke stap staan');}
});
test('periodiek systeem: elk element uit de reacties staat erin, opbouw zoals Binas tabel 34',()=>{
  const alle=K.PS_RIJEN.flat().filter(Boolean);
  assert.equal(K.PS_RIJEN.length,7);for(const r of K.PS_RIJEN)assert.equal(r.length,18);
  for(const e of Object.keys(K.AM))assert.ok(alle.includes(e),e);
  assert.equal(K.PS_RIJEN[3][7],'Fe');assert.equal(K.PS_RIJEN[5][11],'Hg');assert.ok(K.NIET_METAAL.has('Si')&&!K.NIET_METAAL.has('Al'));
});
test('overmaat: rekenvoorbeeld 12 g Mg + 6 g O₂',()=>{
  const rx=K.REACTIES.find(r=>r.id==='mg-o2'),om=K.overmaatInfo({rx,x:'Mg',y:'O2',p:'MgO',mx:12,my:6,vraag:'product'});
  assert.equal(om.yOp,true);assert.equal(om.basis,'O2');assert.equal(K.toon(om.nodigY),'7,90');assert.equal(K.toon(om.product),'15,1');assert.equal(K.toon(om.rest),'2,89');
  const L=K.overmaatFasen(om),laatst=L.at(-1).model;
  assert.equal(K.toon(laatst.rows.find(r=>r.f==='MgO').c[3].v),'15,1');
  for(let i=0;i<L.length-1;i++)assert.ok(!JSON.stringify(L[i].model.rows).includes('"v":15.1'),'antwoord te vroeg in fase '+i);
  assert.equal(K.diagnoseOvermaat(om,12*80.6/48.6).soort,'overmaat','met de stof in overmaat gerekend');
  const om2=K.overmaatInfo({...om,vraag:'rest'});assert.equal(K.diagnoseOvermaat(om2,om2.nodigOver).soort,'reageert');
  assert.equal(K.diagnoseOvermaat(om2,+K.toon(om2.rest).replace(',','.')).soort,'goed');
});
test('overmaat: 300 vragen per hulpstand zijn geldig en duidelijk',()=>{
  for(const sup of K.SUPPORT)for(let i=0;i<300;i++){
    const q=maakVraag(4,sup),om=q.om;
    assert.ok(Math.abs(om.my/om.nodigY-1)>0.15,'te dicht bij precies genoeg');
    assert.ok(om.want>0,'antwoord moet positief zijn');
    assert.equal(q.stappen.filter(s=>s.kern).length,1);
    for(const s of q.stappen){assert.ok(Number.isInteger(s.fase)&&s.fase>=0&&s.fase<q.fasen.length,`${s.id} fase`);
      if(s.type==='getallen')for(const v of s.velden)assert.ok(K.controleerVeld(v,K.toon(v.goed)).ok,`${s.id}: ${K.toon(v.goed)} afgekeurd`);}
    assert.equal(K.diagnoseOvermaat(om,+K.toon(om.want).replace(',','.')).soort,'goed');
    assert.ok(q.stappen.some(s=>s.id==='ondermaat'),'de leerling kiest altijd zelf welke stof opraakt');
  }
});
test('percentages: drie soorten vragen, via 1, en de foutdiagnose',()=>{
  const ctx=K.PROCENT_CONTEXT.massa[0];
  const deel=K.procentInfo({soort:'massa',ctx,type:'deel',M:500,p:8,m:40});assert.equal(deel.want,40);
  const L=K.procentFasen(deel);assert.equal(L.at(-1).model.rows.find(r=>r.f==='deel').c[3].t,'40,0');
  assert.equal(L[1].model.rows.find(r=>r.f==='geheel').c[1].t,'100','100 % zonder ,0');
  for(let i=0;i<L.length-1;i++)assert.ok(!JSON.stringify(L[i].model.rows).includes('"v":40,'),'antwoord te vroeg in fase '+i);
  const pc=K.procentInfo({soort:'massa',ctx,type:'procent',M:500,p:8,m:40});assert.equal(pc.want,8);
  assert.equal(K.diagnoseProcent(pc,0.08).soort,'honderd');assert.equal(K.diagnoseProcent(pc,1250).soort,'omgekeerd');
  const tot=K.procentInfo({soort:'massa',ctx,type:'totaal',M:500,p:8,m:40});assert.equal(tot.want,500);
  assert.equal(K.diagnoseProcent(tot,3.2).soort,'omgekeerd');
  assert.equal(K.procentTekst(K.procentInfo({soort:'massa',ctx:{stof:'ijzer',mengsel:'ijzererts'},type:'deel',M:100,p:50,m:50})).zin,'IJzererts bevat 50 massa% ijzer.');
  for(const sup of K.SUPPORT)for(const lv of [5,6])for(let i=0;i<200;i++){const q=maakVraag(lv,sup);
    assert.equal(K.diagnoseProcent(q.pr,+K.toon(q.pr.want).replace(',','.')).soort,'goed');
    for(const s of q.stappen)assert.ok(Number.isInteger(s.fase)&&s.fase<q.fasen.length,s.id);
    assert.ok(!(q.zin+q.big).includes(K.toon(q.pr.want)),'verklapt: '+q.big);}
});
test('welke aanpak: één overbodig gegeven, juiste aanpak, goed antwoord niet steeds bovenaan',()=>{
  const eerste={};
  for(let i=0;i<300;i++){const q=maakVraag(7);
    const m=q.stappen.find(s=>s.id==='methode');assert.equal(m.opties[m.goed],K.AANPAK[q.soort]);
    const o=q.stappen.find(s=>s.id==='overbodig');assert.ok(q.vraagTekst.includes(o.opties[o.goed]),'overbodig gegeven staat in de tekst');
    eerste[m.goed]=(eerste[m.goed]||0)+1;}
  assert.ok(Object.keys(eerste).length>=4,'het goede antwoord staat op verschillende plekken');
  const soorten=new Set(Array.from({length:200},()=>maakVraag(8).level));for(const l of [1,2,3,4,5,6])assert.ok(soorten.has(l),'mix bevat '+l);
  assert.deepEqual([...K.LEERPAD].sort(),K.LEVELS.map(l=>l.id).sort(),'leerpad bevat alle onderdelen');
});

test('getalcontrole weigert verkeerde eenheden en samengestelde invoer; kleine antwoorden blijven onderscheidend',()=>{
  const veld={goed:0.08,tol:K.tolVoor(0.08),eenheid:'%'};
  assert.equal(K.controleerVeld(veld,'0,080 %').ok,true);
  assert.equal(K.controleerVeld(veld,'0,08 g').verkeerdeEenheid,true);
  assert.equal(K.controleerVeld(veld,'0,08 g').ok,false);
  assert.equal(K.controleerVeld(veld,'0,08 + 0').leeg,true);
  assert.equal(K.controleerVeld(veld,'0,04').ok,false);
  assert.equal(K.controleerVeld(veld,'0,8').ok,false);
});
test('vrije overmaatproef kan precies op de massaverhouding staan',()=>{
  const om=K.overmaatInfo({rx:REACTIE['mg-o2'],x:'Mg',y:'O2',p:'MgO',mx:48.6,my:32,vraag:'product'});
  assert.equal(om.gelijk,true);
  assert.equal(om.rest,0);
  assert.equal(om.product,80.6);
  assert.match(K.overmaatFasen(om).at(-1).p,/Beide beginstoffen raken op/);
});
