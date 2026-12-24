import test from 'node:test';
import assert from 'node:assert/strict';
import {laserModel,laspassage,gasroutes,laserModule,gasModule,poederModule,roerModule} from '../../site/techniek/laslab/lasprocessen.js';
import {echoModel,penetrantModel,magneetModel,radioModel,echoModule,penetrantModule,magneetModule,radioModule} from '../../site/techniek/laslab/onderzoek.js';
import {lasfoutModel,lasfoutModule,visueelModule} from '../../site/techniek/laslab/lasinspectie.js';
import {snijmodel,straalmodule,snijbrander,plasma} from '../../site/techniek/fabricagelab/straalsnijden.js';
import {waterpompModel,snijroutes} from '../../site/techniek/fabricagelab/snijcomponenten.js';
import {verbinding,verbindingModule} from '../../site/techniek/fabricagelab/verbinden.js';
import {warmteModel,warmteModule} from '../../site/techniek/fabricagelab/warmtebehandeling.js';
import {maakVraag,pool} from '../../site/techniek/oefenen/motor.js';

const defaults=module=>Object.fromEntries(module.inputs.map(f=>[f.id,f.value]));
const view={labels:true,flow:true};
const laser=defaults(laserModule);
test('Laser beweegt na de start en dooft voor de afkoelfase',()=>{
  assert.equal(laspassage(0).actief,false);
  assert.ok(laspassage(4).x>laspassage(2).x);
  assert.equal(laspassage(10.2).actief,false);
  assert.equal(laspassage(10.2).passage,1);
  assert.equal(laspassage(12.4).passage,0);
});
test('Laserenergie, snelheid en dikte veranderen de indringing binnen de plaat',()=>{
  assert.equal(laserModel(laser,4).dieplas,false);
  const diep=laserModel({...laser,energie:88},4);
  assert.equal(diep.dieplas,true);
  assert.ok(diep.diepte>laserModel({...laser,energie:88,snelheid:100},4).diepte);
  assert.equal(laserModel({...laser,energie:100,dikte:2},4).diepte,2);
});
test('Autogeen houdt inlaten apart tot aan de gemeenschappelijke mengkamer',()=>{
  assert.match(gasroutes.zuurstof,/^M-119 60.+0 127$/);
  assert.match(gasroutes.brandstof,/^M119 60.+0 127$/);
  assert.match(gasroutes.mengsel,/^M0 127V180$/);
  const p=defaults(gasModule),v={...view,overlay:'Gasmengkamer'};
  const stil=gasModule.draw(p,gasModule.model(p,0),0,v);
  const aan=gasModule.draw(p,gasModule.model(p,2),2,v);
  for(const d of Object.values(gasroutes)) {
    assert.equal(stil.split(d).length-1,3);
    assert.equal(aan.split(d).length-1,4);
  }
});
test('De waterplunjer neemt water in en perst uit via om-en-om geopende kleppen',()=>{
  const start=waterpompModel(0), aanzuigen=waterpompModel(.7), keer=waterpompModel(1.4), persen=waterpompModel(2.1);
  assert.ok(aanzuigen.voeg<start.voeg && aanzuigen.voeg>keer.voeg);
  assert.ok(persen.voeg>keer.voeg && persen.voeg<start.voeg);
  assert.deepEqual([start,aanzuigen,keer,persen].map(s=>[s.inlaat,s.uitlaat]),[[false,false],[true,false],[false,false],[false,true]]);
  assert.match(snijroutes.water,/V130$/);
  assert.match(snijroutes.korrels,/130H0$/);
  assert.match(snijroutes.mengsel,/^M0 130/);
});
test('Oxidatiesnede vereist passende staalsoort en start na voorverwarmen',()=>{
  const p={...defaults(snijbrander),proces:'Snijbranden'};
  assert.equal(snijmodel(p,.5).fase,0);
  assert.ok(snijmodel(p,2).fase>0);
  assert.equal(snijmodel({...p,materiaal:'Aluminium'},2).diepte,0);
  assert.equal(snijmodel(p,9).actief,false);
});
test('Abrasief helpt bij de modeldoorsnede en zet geen warmtezone neer',()=>{
  const p={...defaults(straalmodule),proces:'Waterstraalsnijden'};
  assert.ok(snijmodel(p,4).diepte>snijmodel({...p,abrasief:'Zonder abrasief'},4).diepte);
  assert.equal(snijmodel(p,4).warmte,0);
});
test('Verbindingen dragen een last pas nadat de betreffende vorming is opgetreden',()=>{
  const p=defaults(verbindingModule);
  for(const type of ['Klinknagel','Blindklinknagel','Lijm','Zachtsoldeer','Hardsoldeer']) {
    assert.equal(verbinding({...p,type},0).capaciteit,0);
    assert.ok(verbinding({...p,type},8).capaciteit>0);
  }
  assert.ok(verbinding(p,4).voorspanning>verbinding(p,1).voorspanning);
  assert.equal(verbinding({...p,type:'Hardsoldeer'},4).gestold,false);
  assert.equal(verbinding({...p,type:'Hardsoldeer'},8).gestold,true);
  assert.ok(verbinding({...p,type:'Hardsoldeer'},4).thermisch>650);
});
test('Pel verlaagt de proefgrens en vervuiling kan adhesieve breuk geven',()=>{
  const p={...defaults(verbindingModule),type:'Lijm'};
  const grenzen=['Afschuif','Trek','Pel'].map(belasting=>verbinding({...p,belasting},8).capaciteit);
  assert.ok(grenzen[0]>grenzen[1] && grenzen[1]>grenzen[2]);
  assert.equal(verbinding(p,8).breuk,'Cohesief');
  assert.equal(verbinding({...p,oppervlak:'Vervuild'},8).breuk,'Adhesief');
});
test('Penetrant dringt alleen in een open scheur en indiceert pas bij ontwikkelen',()=>{
  const p=defaults(penetrantModule);
  assert.ok(penetrantModel(p,2).vulling>0);
  assert.equal(penetrantModel(p,4.4).film,0);
  assert.equal(penetrantModel(p,5).indicatie,0);
  assert.ok(penetrantModel(p,8).indicatie>.5);
  assert.equal(penetrantModel({...p,fout:'Inwendige holte'},8).indicatie,0);
});
test('Lekveldsignaal volgt veldhoek en materiaal',()=>{
  const p=defaults(magneetModule);
  assert.equal(magneetModel({...p,hoek:0},7).signaal,0);
  assert.equal(magneetModel({...p,materiaal:'Aluminium'},7).signaal,0);
  assert.ok(magneetModel({...p,hoek:45},7).signaal<magneetModel(p,7).signaal);
});
test('Echo arriveert bij de zender na tijd 2d/c, zonder foutecho buiten de geometrie',()=>{
  const p=defaults(echoModule),s=echoModel(p,2);
  assert.equal(s.fouttijd,2*p.diepte/5.9);
  assert.equal(s.wandtijd,96/5.9);
  assert.ok(s.fouttijd<s.wandtijd);
  assert.ok(s.pulstijd<s.fouttijd);
  const retour=echoModel(p,s.fouttijd*5.5/20);
  assert.ok(Math.abs(retour.afgelegd-2*p.diepte)<1e-8);
  assert.equal(echoModel({...p,positie:20},5).bovenFout,false);
  assert.equal(echoModel({...p,fout:'Zonder defect'},5).bovenFout,false);
});
test('Transmissie stijgt bij een holte en daalt bij een sterk absorberende insluiting',()=>{
  const r=fout=>radioModel({fout},5);
  assert.ok(r('Gasporie').velden[18]>r('Intact').velden[18]);
  assert.ok(r('Dichte insluiting').velden[18]<r('Intact').velden[18]);
  assert.equal(r('Gasporie').velden[0],r('Intact').velden[0]);
});
test('Stolling en krimp zijn opeenvolgende fasen in de foutdoorsnede',()=>{
  const p={fout:'Scheur'};
  assert.equal(lasfoutModel(p,0).vullen,0);
  assert.equal(lasfoutModel(p,3).afkoelen,0);
  assert.ok(lasfoutModel(p,6).afkoelen>0);
});
test('Alle warmtecycli hebben een verwarmings- en koeltraject en ontlaten austenitiseert niet',()=>{
  for(const proces of warmteModule.inputs[0].values) {
    const p={proces};
    assert.ok(warmteModel(p,4).temperatuur>warmteModel(p,0).temperatuur);
    assert.ok(warmteModel(p,4).temperatuur>warmteModel(p,16).temperatuur);
    assert.ok(warmteModel(p,17).eindproduct>=.95);
  }
  assert.equal(warmteModel({proces:'Ontlaten'},5).austeniet,false);
  assert.equal(warmteModel({proces:'Harden'},5).austeniet,true);
  assert.ok(warmteModel({proces:'Oppervlakteharden'},5).kern<200);
  assert.ok(warmteModel({proces:'Gloeien'},9).temperatuur>warmteModel({proces:'Normaliseren'},9).temperatuur);
});

const modules=[laserModule,gasModule,poederModule,roerModule,lasfoutModule,visueelModule,penetrantModule,magneetModule,
  echoModule,radioModule,straalmodule,snijbrander,plasma,verbindingModule,warmteModule];
test('Alle leerroutes leveren geldige SVG en minstens zes verschillende vragen met feedback',()=>{
  for(const module of modules) {
    const p=defaults(module);
    const stappen=module.steps.map(([, ,t,overlay,waarden])=>[{...p,...waarden},t,overlay??module.overlays[0]]);
    for(const overlay of module.overlayOptions?.(p)??module.overlays) {
      stappen.push([p,0,overlay],[p,4,overlay],[p,8,overlay]);
    }
    for(const [parameters,t,overlay] of stappen) {
      const s=module.model(parameters,t),svg=module.draw(parameters,s,t,{...view,overlay});
      assert.ok(svg.length>180,module.id+': '+overlay);
      assert.doesNotMatch(svg,/NaN|undefined|Infinity/,module.id+': '+overlay);
    }
    assert.ok(module.questions.length>=6);
    assert.equal(module.questions.length,new Set(module.questions.map(q=>q.prompt)).size);
    assert.ok(module.questions.every(q=>q.feedback.length>=20));
    for(const niveau of [0,1,2])assert.ok(pool(module,'kijk',niveau).length>0,module.id);
    for(const sjabloon of pool(module,'kijk',2).filter(s=>s.id.startsWith('eigen:'))){
      assert.ok(maakVraag(module,sjabloon.id,2,()=>.46)?.stappen?.length,module.id);
    }
  }
});
