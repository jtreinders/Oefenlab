import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as v from '../../site/techniek/verspaningslab/model.js';
import * as f from '../../site/techniek/fabricagelab/model.js';
import * as l from '../../site/techniek/productielab/model.js';
import {simuleerCnc,cncAfname,voorbeeld} from '../../site/techniek/verspaningslab/cnc.js';
import {modules as verspaning} from '../../site/techniek/verspaningslab/modules.js';
import {modules as fabricage} from '../../site/techniek/fabricagelab/modules.js';
import {modules as productie} from '../../site/techniek/productielab/modules.js';

const nabij=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} ≈ ${b}`);
const invoer=module=>Object.fromEntries(module.inputs.map(f=>[f.id,f.value]));

test('31 modules hebben minstens acht unieke vragen, drie niveaus en een geldig standaardbeeld',()=>{
  assert.deepEqual([verspaning.length,fabricage.length,productie.length],[7,14,10]);
  const prompts=new Set();
  for(const module of [...verspaning,...fabricage,...productie]){
    assert.ok(module.questions.length >= 8,module.id);
    assert.deepEqual([...new Set(module.questions.map(q=>q.level))],[0,1,2],module.id);
    for(const q of module.questions){
      assert.ok(q.feedback&&q.prompt,module.id);
      if(q.options) {assert.ok(q.options.includes(q.correct));assert.equal(new Set(q.options).size,3); }
      else assert.ok(Number.isFinite(q.answer)&&q.unit&&q.tolerance>0);
      assert.ok(!prompts.has(q.prompt),q.prompt);
      prompts.add(q.prompt);
    }
    const p=invoer(module);
    for(const t of [0,2.4,6,12,30]) {
      const r=module.model(p,t);
      for(const overlay of module.overlays){
        const svg=module.draw(p,r,t,{overlay,flow:true});
        assert.ok(svg.length>30&&!/NaN|undefined|Infinity/.test(svg),module.id);
      }
    }
  }
});

test('bereken snijsnelheid, voeding, volume en tijd met consistente eenheden',()=>{
  nabij(v.snijsnelheid(50,1000),50*Math.PI);
  nabij(v.toerental(50,50*Math.PI),1000);
  const a=v.draaien({bewerking:'Langsdraaien',diameter:50,diepte:2,toeren:1000,voeding:.2},20);
  nabij(a.volume,Math.PI*(25**2-23**2)*60);
  nabij(a.minuten,.3);
  const vlak=v.draaien({bewerking:'Vlakdraaien',diameter:50,diepte:2,toeren:1000,voeding:.2},20);
  nabij(vlak.volume,Math.PI*25**2*2);
  nabij(vlak.vc,0);
  const conus=v.draaien({bewerking:'Conisch draaien',diameter:50,diepte:2,toeren:1000,voeding:.2},20);
  nabij(conus.volume,60*Math.PI*(50*2/2-2**2/3));
  const k=v.rekenen({diameter:40,voeding:.1,toeren:1000,proces:'Frezen',tanden:4,diepte:2,lengte:120});
  nabij(k.vf,400); nabij(k.tijd,.3); nabij(k.debiet,22.4);
});

test('CNC controleert boogstraal, coördinaten, ijlgang en de baan tussen eindpunten',()=>{
  assert.equal(simuleerCnc(voorbeeld).fout,'');
  const data=simuleerCnc(voorbeeld);
  const eind=data.punten.at(-1);
  assert.ok(cncAfname(data.punten).reduce((som,cel)=>som+cel.afname,0)>0);
  assert.equal(cncAfname(simuleerCnc('G00 X25 Y38').punten).length,0);
  nabij(eind.X,35); nabij(eind.Y,50); nabij(eind.Z,5);
  assert.match(simuleerCnc('G00 X20\nG00 Z-1').fout,/ijd?lgang/i);
  assert.match(simuleerCnc('G00 X15 Y5\nG03 X15 Y5 I0 J-5').fout,/grens/);
  assert.match(simuleerCnc('G02 X3 I5').fout,/begin- en eindstraal/);
  assert.match(simuleerCnc('G00 X1 X2').fout,/één/);
  assert.match(simuleerCnc('M03').fout,/woorden/);
});

test('matrijzen, tijd en volumebehoud',()=>{
  const w=f.walsen({invoer:24,spleet:8,vorm:'Plaat',proces:'Koudwalsen'},4);
  nabij(w.lengte,300); nabij(w.lengte*w.breedte*8,w.volume);
  const s=f.smeden({temperatuur:1000,vervorming:49,methode:'Open matrijs'},4);
  nabij(s.breedte*s.hoogte,85*54);
  const p={materiaal:'PP',smelt:222,matrijs:45,druk:84,koel:16,ontluchting:'Vrij'};
  assert.deepEqual([1,4,6,9,12,13.7].map(t=>f.spuitgieten(p,t).index),[0,1,2,3,4,5]);
  assert.ok(f.spuitgieten({...p,druk:35},6).vulling<f.spuitgieten(p,6).vulling);
  assert.ok(f.gietTemperatuur({materiaal:'Aluminium',methode:'Zandgieten',oververhitting:70},10)>
    f.gietTemperatuur({materiaal:'Aluminium',methode:'Drukgieten',oververhitting:70},10));
  const print={orientatie:'Liggend',laag:.2,infill:20,nozzle:.4,steun:'Aan',snelheid:50};
  assert.ok(f.fdm({...print,infill:80},5).volume>f.fdm(print,5).volume);
});

test('netwerk bewaart aantallen, blokkeert voor volle buffers en splitst uitgangen',()=>{
  const knopen=[l.station(0,'Productbron',1),l.station(1,'Sorteerder',1),l.station(2,'Buffer',.25,{capaciteit:3}),
    l.station(3,'Bewerkingsstation',5),l.station(4,'Productuitvoer',1),l.station(5,'Productuitvoer',1)];
  const links=[[0,1],[1,2],[1,5],[2,3],[3,4]];
  assert.equal(l.gevalideerd(knopen,links),'');
  assert.match(l.gevalideerd(knopen,[...links,[2,1]]),/links naar rechts/);
  for(const s of l.lijnTijdlijn(knopen,links,85)) {
    const actief=s.stations.reduce((a,n)=>a+n.items.length,0);
    assert.equal(1+Math.floor(s.tijd),s.voorBron+s.geweigerd+s.uitvoer+s.afkeur+actief);
    assert.ok(s.stations[2].items.length<=3);
    assert.equal(s.uitgangen[4]+s.uitgangen[5],s.uitvoer);
  }
  const eind=l.lijnTijdlijn(knopen,links,85).at(-1);
  assert.ok(eind.voorBron>0&&eind.uitgangen[4]>0&&eind.uitgangen[5]>0);
});

test('verpakkingsfasen blijven zichtbaar en een hoger stationstempo helpt bij voldoende aanvoer',()=>{
  const p={aanvoer:85,storing:'Geen',tempo:50};
  const langzaam=l.verpakking(p);
  assert.ok(langzaam.some(s=>s.stations.find(n=>n.soort==='Kwaliteitscontrole').items.some(a=>a.gevuld&&a.gesloten&&a.etiket)));
  assert.ok(l.verpakking({...p,tempo:150}).at(-1).uitvoer>langzaam.at(-1).uitvoer);
  const a=l.assemblage({aanvoer:60,hand:1,auto:4,parallel:'Twee stations',buffer:4,afkeur:0});
  assert.ok(a.some(s=>s.stations.find(n=>n.soort==='Assemblagestation').items.length===2));
  assert.ok(a.some(s=>s.stations.find(n=>n.soort==='Kwaliteitscontrole').items.some(a=>a.basis&&a.gemonteerd)));
});

test('bottleneck begrenst de lijn, storing kost uitvoer en OEE is een product van fracties',()=>{
  const p={aanvoer:60,eerste:2,tweede:5,buffer:4,afkeur:0,storing:'Uit'};
  const a=l.knelpunt(p).at(-1), b=l.knelpunt({...p,eerste:1}).at(-1);
  assert.ok(Math.abs(a.uitvoer-b.uitvoer)<=1);
  assert.ok(l.knelpunt({...p,storing:'Aan'}).at(-1).uitvoer<b.uitvoer);
  assert.ok(l.knelpunt({...p,tweede:2}).at(-1).uitvoer>a.uitvoer);
  const o=l.oee({plan:100,stil:20,prestatie:90,kwaliteit:95,ideaal:10,drift:'Aan'},23);
  nabij(o.oee,.684); nabij(o.goed,684); nabij(o.afkeur,36); nabij(o.verlies,8);
});
