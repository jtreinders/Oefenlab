// Tests voor de kern van Hydrauliek. Draai: node --test bronnen/tests/hydraulieklab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/techniek/hydraulieklab/kern.js');
const bijna=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} ≠ ${b}`);
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('eenheden: 1 bar op 1 cm² is 10 N, snelheid en vermogen',()=>{
  bijna(K.kracht(1,1),10);bijna(K.druk(1000,10),10);
  bijna(K.opp(100),Math.PI/4*100,1e-12);
  bijna(K.snelheid(60,10),1000/10/100);              // 60 L/min = 1000 cm³/s op 10 cm² = 100 cm/s
  bijna(K.vermogen(100,60),1e7*1e-3,1e-9);             // 100 bar, 1 L/s = 10 kW
  bijna(K.vermogen(200,30)/1000,200*30/600,1e-9);      // vuistregel kW = bar · L/min : 600
});
test('krik: Pascal, kracht maal weg blijft gelijk',()=>{
  const k=K.krik(10,50,100,0);
  bijna(k.factor,25,1e-12);bijna(k.F2,2500,1e-9);bijna(k.s2,2,1e-12);
  bijna(100*K.KRIK.slag1,k.F2*k.s2,1e-9);
  assert.equal(K.krik(10,50,100,200).tillen,true);assert.equal(K.krik(10,50,100,300).tillen,false);
});
test('hefplatform: drie standen, overdrukventiel en eindstand',()=>{
  const o={D:63,Q:20,pmax:160,F:20};
  const u=K.hef(o,'uit',0.5);assert.ok(u.beweegt&&u.v>0);bijna(u.p,K.druk(20000,K.opp(63)),1e-9);
  const m=K.hef(o,'midden',0.5);assert.equal(m.beweegt,false);assert.equal(m.p,0);
  const i=K.hef(o,'in',0.5);assert.ok(i.v<0);bijna(Math.abs(i.v)/u.v,K.opp(63)/(K.opp(63)-K.opp(31.5)),1e-9);
  bijna(Math.abs(i.v)/u.v,4/3,1e-9);
  const zwaar=K.hef({...o,F:60},'uit',0.5);assert.equal(zwaar.beweegt,false);assert.equal(zwaar.overdruk,true);assert.equal(zwaar.p,160);
  assert.ok(60>K.maxLast(o)&&20<K.maxLast(o));
  assert.equal(K.hef(o,'uit',1).overdruk,true,'eindstand: olie over het overdrukventiel');
  assert.ok(K.slagTijd(o,'in')<K.slagTijd(o,'uit'));
});
test('3000 gemaakte vragen: geldig en het antwoord is te halen',()=>{
  const r=rng(4);
  for(let i=0;i<3000;i++){const n=1+(i%8),q=K.maakVraag(n,r);
    assert.ok(q.vraag&&q.groot&&q.uitleg&&q.kort&&q.beeld&&K.INSTALLATIES.some(x=>x.id===q.beeld.inst));
    for(const s of q.stappen){if(s.soort==='keuze'){assert.ok(s.goed>=0);assert.equal(new Set(s.opties).size,s.opties.length,`dubbel ${s.opties}`);}
      else{assert.ok(Number.isFinite(s.antwoord)&&s.antwoord>0);const t=s.tol===0?String(s.antwoord):Number(s.antwoord.toPrecision(4)).toString().replace('.',',');
        assert.ok(K.getalGoed(s,K.leesGetal(t)),`${q.tag} ${s.titel} ${s.antwoord} ${t}`);}}
    if(q.beeld.markeer)assert.ok(K.ONDERDELEN[q.beeld.inst][q.beeld.markeer]);}
});
test('getallen lezen',()=>{assert.equal(K.leesGetal('1,67e-4'),1.67e-4);assert.equal(K.leesGetal('12,5'),12.5);assert.ok(Number.isNaN(K.leesGetal('x')));});

test('hefplatformproef: last verhoogt de persdruk tot de ingestelde begrenzing', () => {
  const meet = F => K.hef({D:63,Q:20,pmax:160,F}, 'uit', .3);
  assert.ok(meet(5).p < meet(35).p);
  assert.equal(meet(65).p, 160);
  assert.equal(meet(65).beweegt, false);
});

test('alle hydraulische stromingsroutes lopen over daadwerkelijk verbonden leidingpunten', async()=>{
  const {PORT,LEIDINGEN:l,stroomroutes}=await import('../../site/techniek/hydraulieklab/leidingen.js');
  const eq=(x,y)=>assert.deepEqual(x,y);
  eq(l.P.at(-1),PORT.P);eq(l.T[0],PORT.T);eq(l.A[0],PORT.A);eq(l.B[0],PORT.B);
  const geoorloofd=new Set(Object.values(l).flatMap(p=>p.slice(1).flatMap((q,i)=>[JSON.stringify([p[i],q]),JSON.stringify([q,p[i]])])));
  const routes=(s,o)=>stroomroutes(s,o).map(({id,punten,kleur})=>{
    for(let i=1;i<punten.length;i++)assert.ok(geoorloofd.has(JSON.stringify([punten[i-1],punten[i]])),id+JSON.stringify(punten.slice(i-1,i+1)));
    return {id,punten,kleur};
  });
  const heffen=routes('uit',false);eq(heffen[1].punten.at(-1),l.A.at(-1));eq(heffen[2].punten[0],l.B.at(-1));eq(heffen[2].punten.at(-1),l.T.at(-1));
  const zakken=routes('in',false);eq(zakken[1].punten.at(-1),l.B.at(-1));eq(zakken[2].punten[0],l.A.at(-1));
  const midden=routes('midden',false);eq(midden[1].punten.at(-1),l.T.at(-1));assert.ok(!midden[1].punten.includes(PORT.A)&&!midden[1].punten.includes(PORT.B));
  for(const stand of ['uit','in']){const open=routes(stand,true);eq(open.map(x=>x.id),['zuig','overdruk','overdrukretour']);eq(open[1].punten.at(-1),l.overdrukUit[0]);eq(open[2].punten.at(-1),l.overdrukUit.at(-1));}
});

test('doorsnede van overdrukventiel toont alleen een retourroute bij geopende modelklep',async()=>{
  const {overdrukSvg,OVERDRUK_ROUTE}=await import('../../site/techniek/hydraulieklab/overdrukbeeld.js');
  const o={D:63,Q:20,pmax:160,F:20};
  for(const [stand,x,F,open] of [['uit',.4,20,false],['uit',.4,90,true],['uit',1,20,true],['in',0,20,true],['midden',.4,90,false]]){
    const r=K.hef({...o,F},stand,x),svg=overdrukSvg(r.overdruk,true);
    assert.equal(r.overdruk,open);
    assert.equal(svg.includes(OVERDRUK_ROUTE),open);
    assert.equal(svg.includes('data-klep="open" transform="translate(24 0)"'),open);
    assert.equal(svg.includes('class="ov-stroom"'),open);
    assert.equal(overdrukSvg(open,false).includes('class="ov-stroom"'),false);
  }
});

test('het inline modulescript van de leerlingpagina is geldige JavaScript', async()=>{
  const {readFileSync}=await import('node:fs');
  const {spawnSync}=await import('node:child_process');
  const html=readFileSync(new URL('../../site/techniek/hydraulieklab/index.html',import.meta.url),'utf8');
  const script=html.match(/<script type="module">([\s\S]*?)<\/script>/);
  assert.ok(script,'inline module ontbreekt');
  const resultaat=spawnSync(process.execPath,['--input-type=module','--check'],{input:script[1],encoding:'utf8'});
  assert.equal(resultaat.status,0,resultaat.stderr);
});

test('stuurventieldoorsnede toont de drie werkelijke poortparen en blokkeert de bypass buiten midden',async()=>{
  const {stuurventielSvg,stuurventielToestand}=await import('../../site/techniek/hydraulieklab/stuurventielbeeld.js');
  const cases=[['uit',-25,[['P','A'],['B','T']]],['midden',0,[['P','T']]],['in',25,[['P','B'],['A','T']]]];
  for(const [stand,shift,links] of cases){
    const g=stuurventielToestand(stand),svg=stuurventielSvg(stand,true,true);
    assert.deepEqual(g.links,links);assert.equal(g.shift,shift);
    for(const path of g.paths)assert.ok(svg.includes(path));
    assert.equal(svg.includes('middenbypass · open'),stand==='midden');
    assert.ok(!stuurventielSvg(stand,false,false).includes('class="ov-stroom"'));
    assert.ok(!stuurventielSvg(stand,false,true,true).includes('class="ov-stroom"'));
    // Werkpoorten hebben in midden volledig dezelfde afdichtkanten, op werkstand vrije doorgang.
    for(const port of [150,270]){
      const land=port+shift;
      if(stand==='midden')assert.ok(land-14<=port-10&&land+14>=port+10);
      else assert.ok(Math.abs(land-port)>=24);
    }
  }
});

test('doorsneden: de schuif verbindt per stand de juiste poorten en alle kanalen sluiten aan',async()=>{
  const B=await import('../../site/techniek/hydraulieklab/binnenbeeld.js');
  const {LEIDINGEN,stroomroutes}=await import('../../site/techniek/hydraulieklab/leidingen.js');
  for(const [naam,punten] of Object.entries(B.BINNEN)){assert.deepEqual(punten[0],LEIDINGEN[naam][0],naam);assert.deepEqual(punten.at(-1),LEIDINGEN[naam].at(-1),naam);}
  for(const stand of ['uit','midden','in'])for(const over of [false,true])assert.ok(stroomroutes(stand,over,B.BINNEN).length>=2);
  // Randen van de schuif: in de middenstand dicht; bij heffen ligt A aan de pompkant en B aan de retourkant, bij zakken andersom.
  const {A,B:b,P,poort,land}=B.BORING,vrij=(stand,p)=>{const l=[A,b].map(x=>x+B.SCHUIF[stand]);
    if(l.some(x=>x-land<p+poort&&x+land>p-poort))return 'dicht';return p>l[0]&&p<l[1]?'pomp':'retour';};
  assert.deepEqual(['midden','uit','in'].map(s=>[vrij(s,A),vrij(s,b),vrij(s,P)]),[['dicht','dicht','pomp'],['pomp','retour','pomp'],['retour','pomp','pomp']]);
  assert.match(B.overdruk(true,'#dc2626'),/data-kogel="open"/);assert.match(B.overdruk(false,'#dc2626'),/data-kogel="dicht"/);
  for(const svg of [B.pomp(1.3,'#dc2626'),B.motor(1.3),B.filter(1,true),B.manometer(.5),...['uit','midden','in'].map(B.stuurventiel)])assert.doesNotMatch(svg,/NaN|undefined/);
  for(const d of Object.keys(B.LOEP))for(const s of ['uit','midden','in'])assert.ok(B.uitlegBinnen(d,s,K.hef({D:63,Q:20,pmax:160,F:90},s,.4)).length>30);
});
