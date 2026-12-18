import test from 'node:test';
import assert from 'node:assert/strict';
import * as m from '../../site/techniek/mechanismenlab/model.js';
import * as motor from '../../site/techniek/motorenlab/meercilinder.js';
import {zuigerweg, ONTSTEKING, lichting} from '../../site/techniek/motorenlab/kern.js';
import {snijmodel} from '../../site/techniek/fabricagelab/straalsnijden.js';

const nabij = (a,b,tol=1e-8) => assert.ok(Math.abs(a-b)<tol,`${a} ≠ ${b}`);

test('Vier vonkmomenten in 720°, met zuigerparen in dezelfde geometrische stand',()=>{
  assert.deepEqual([0,180,360,540].map(hoek=>motor.cilinders(hoek).find(c=>c.fase===ONTSTEKING).nummer),[1,3,4,2]);
  const [a,b,c,d]=motor.cilinders(137);
  nabij(zuigerweg(a.fase),zuigerweg(d.fase));
  nabij(zuigerweg(b.fase),zuigerweg(c.fase));
  assert.deepEqual(motor.cilinders(137),motor.cilinders(857));
});

test('Defecte bougie verlaagt het gemiddelde koppel. Sporttiming verlengt klepoverlap',()=>{
  const {standaard,sportief}=motor.TIMING;
  const gezond=motor.koppelreeks(10,0,standaard).gemiddeld;
  const defect=motor.koppelreeks(10,4,standaard).gemiddeld;
  assert.ok(gezond>defect && defect>0);
  nabij(motor.koppels(44,10,0).totaal,motor.koppels(224,10,0).totaal);
  assert.equal(lichting('inlaat',700),0);
  assert.ok(lichting('inlaat',700,sportief)>0);
  assert.equal(motor.overlap(standaard),15);
  assert.equal(motor.overlap(sportief),55);
});

test('Cardan: een knik voorkomt gelijkloop, de hoekverhouding sluit na een ronde',()=>{
  nabij(m.cardan(0.7,0,400).rpm,400);
  nabij(m.cardan(0,30,400).rpm,400*Math.cos(Math.PI/6));
  nabij(m.cardan(Math.PI/2,30,400).rpm,400/Math.cos(Math.PI/6));
  nabij(m.cardan(0.7,30,400).uit,m.cardan(0.7+2*Math.PI,30,400).uit);
});

test('Vierstang: beide beweegbare lengtes sluiten of er bestaat geen snijpunt',()=>{
  const p={kruk:45,stang:155,schommel:115};
  for(let hoek=0;hoek<2*Math.PI;hoek+=0.1){
    const s=m.vierstang(hoek,p);
    assert.ok(s.dicht);
    nabij(Math.hypot(s.a.x-s.b.x,s.a.y-s.b.y),p.stang);
    nabij(Math.hypot(s.grond-s.b.x,s.b.y),p.schommel);
  }
  assert.equal(m.vierstang(Math.PI,{kruk:90,stang:110,schommel:55}).dicht,false);
});

test('Vliegwiel: grotere inertie verkleint variatie en energie blijft positief bij uiterste instellingen',()=>{
  const p={rpm:350,traagheid:0.15,puls:90,aandrijving:'Haperend'};
  const waarden=traagheid=>Array.from({length:360},(_,i)=>m.vliegwiel(m.radialen(i),{...p,traagheid}));
  const spreiding=x=>Math.max(...x.map(s=>s.rpm))-Math.min(...x.map(s=>s.rpm));
  assert.ok(waarden(0.15).every(s=>Number.isFinite(s.rpm)&&s.energie>0));
  assert.ok(spreiding(waarden(0.8))<spreiding(waarden(0.15)));
  nabij(m.vliegwiel(0,p).energie,m.vliegwiel(2*Math.PI,p).energie);
});

test('Koppeling: slipwarmte stopt na synchronisatie en een te hoge last houdt de as stil',()=>{
  const p={rpm:400,druk:900,last:20,voering:'Droog'};
  const vroeg=m.koppeling(0.05,p), laat=m.koppeling(3,p);
  assert.ok(vroeg.uitRpm>0 && vroeg.uitRpm<p.rpm && vroeg.slipVermogen>0);
  assert.ok(laat.synchroon);
  nabij(laat.warmte,m.koppeling(4,p).warmte);
  nabij(laat.slipVermogen,0);
  const vervuild=m.koppeling(3,{...p,last:30,voering:'Met olie vervuild'});
  assert.equal(vervuild.uitRpm,0);
  assert.ok(vervuild.warmte>laat.warmte);
});

test('Lager: twee opeenvolgende kogelpassages leveren dezelfde piek',()=>{
  const p={rpm:900,kracht:1200,olie:32,loopbaan:'Put in de buitenring'};
  const start=m.lager(0,p);
  const periode=1/start.passageHz;
  const dip=m.lager(periode/2,p);
  assert.ok(start.signaal-dip.signaal>2);
  assert.ok(Math.abs(start.signaal-m.lager(periode,p).signaal)<0.12);
  assert.ok(m.lager(0,{...p,olie:64}).film>start.film);
});

test('Laser, waterstraal en graveren reageren op voeding, uitlijning en plaatdikte',()=>{
  const p={proces:'Lasersnijden',materiaal:'Staal',vermogen:65,voeding:30,dikte:6,toestand:'Goed uitgelijnd'};
  assert.ok(snijmodel(p,2).door);
  assert.equal(snijmodel({...p,voeding:60},2).door,false);
  assert.equal(snijmodel({...p,toestand:'Nozzle uit lijn'},2).door,false);
  assert.equal(snijmodel({...p,proces:'Waterstraalsnijden'},2).warmte,0);
  assert.equal(snijmodel({...p,proces:'Lasergraveren',dikte:1},2).door,false);
  assert.equal(snijmodel(p,9).fase,1);
});

test('Lineaire as: stappen tellen, verloren stappen bij overlast en beperkte servosnelheid',async()=>{
  const {actuator}=await import('../../site/techniek/mechanismenlab/actuator.js');
  const p={rpm:300,spoed:4,last:0,drive:'Stappenmotor'};
  nabij(actuator(p,1).positie,30);
  nabij(actuator(p,7).positie,10);
  const zwaar=actuator({...p,last:300},1);
  assert.ok(zwaar.gemist>0 && zwaar.positie<zwaar.gevraagd);
  const servo=actuator({...p,last:300,drive:'Servomotor'},1);
  assert.ok(servo.begrensd && servo.positie>10);
});

test('Onderhoud: lineaire prognose gebruikt de vooraf gemeten helling',async()=>{
  const {prognose,conditie}=await import('../../site/techniek/mechanismenlab/conditie.js');
  assert.equal(prognose([[0,1],[100,2]]),null);
  assert.equal(prognose([[0,3],[100,2],[200,1]]),null);
  nabij(prognose([[0,1.5],[100,2.5],[200,3.5]]).grensUur,300);
  const p={last:1500,interval:60,smering:'Onvoldoende',uitlijning:'Scheef'};
  assert.ok(conditie(p,20).alarm);
  assert.ok(conditie({...p,interval:300},20).alarm[0]>=conditie(p,20).alarm[0]);
});

test('Sorteercel: na het sluiten van het hek blijven uitgangen uit tot reset én een latere startpuls',async()=>{
  const {celmodel}=await import('../../site/techniek/productielab/sorteercel.js');
  const p={band:27,gebeurtenis:'Hek open',ingreep:6,sensor:'Normaal',reset:12,start:15};
  const trace=celmodel(p,24,true).historie;
  assert.ok(trace.some(p=>p.t<6&&p.band));
  assert.ok(trace.filter(p=>p.t>=6&&p.t<15).every(p=>!p.band&&!p.stoter));
  assert.ok(trace.some(p=>p.t>=15&&(p.band||p.stoter)));
  assert.equal(celmodel({...p,start:12},19).gestart,false);
  assert.equal(celmodel({...p,reset:8},19).gestart,false);
  assert.equal(celmodel({...p,gebeurtenis:'Noodstop'},7).vergrendeld,true);
  assert.equal(celmodel({...p,gebeurtenis:'Geen',sensor:'Sensor blijft laag'},18).diagnose,true);
});

test('Machine vision: segmentatie en grootste component reageren op drempel en product',async()=>{
  const {cameraFrame,detectie}=await import('../../site/techniek/productielab/camera.js');
  const p={product:'Brede dop',band:40,licht:65,lens:'Schoon',drempel:115};
  const f=cameraFrame(p,2);
  const groot=detectie(f.signaal,f.b);
  const klein=detectie(cameraFrame({...p,product:'Smalle dop'},2).signaal,f.b);
  assert.ok(groot.pixels>klein.pixels);
  assert.equal(detectie(cameraFrame({...p,drempel:240},2).signaal,f.b),null);
  assert.equal(detectie([false,true,true,false],2).pixels,1);
});

test('Verbindingen: een bout draagt pas na aandraaien, soldeer pas na afkoelen',async()=>{
  const {verbinding}=await import('../../site/techniek/fabricagelab/verbinden.js');
  const p={type:'Bout',oppervlak:'Schoon',spleet:0.3,overlap:25,kracht:12,last:600};
  assert.equal(verbinding(p,0).capaciteit,0);
  assert.ok(verbinding(p,8).capaciteit>p.last);
  const soldeer={...p,type:'Zachtsoldeer'};
  assert.equal(verbinding(soldeer,5).capaciteit,0);
  assert.ok(verbinding(soldeer,8).capaciteit>verbinding({...soldeer,oppervlak:'Vervuild'},8).capaciteit);
});

test('WKK: eerste hoofdwet sluit en warmtevraag en vervuiling begrenzen afname',async()=>{
  const {warmteKracht}=await import('../../site/techniek/turbinelab/wkk.js');
  const p={last:70,ratio:9,vraag:60,retour:45,wisselaar:'Schoon'};
  const s=warmteKracht(p);
  nabij(s.input,s.electric+s.heat+s.afgevoerd);
  assert.ok(s.heat>0 && s.efficiency>0 && s.efficiency<1);
  assert.equal(warmteKracht({...p,vraag:0}).heat,0);
  assert.ok(warmteKracht({...p,wisselaar:'Vervuild'}).heat<s.heat);
});

test('Vermoeiing: buigspanning volgt d⁻³ en een kerf verkort de levensduur binnen het modelbereik',async()=>{
  const {vermoeiing}=await import('../../site/techniek/mechanismenlab/vermoeiing.js');
  const p={kracht:700,diameter:16,kerf:'Vloeiende overgang',staal:'Voorbeeldstaal A'};
  const s=vermoeiing(p,0);
  nabij(vermoeiing({...p,diameter:32},0).nominaal,s.nominaal/8);
  const gekerfd=vermoeiing({...p,kerf:'Scherpe overgang'},0);
  nabij(gekerfd.amplitude,1.6*s.amplitude);
  assert.ok(s.geldig && gekerfd.geldig && gekerfd.logN<s.logN);
});

test('nieuwe mechanismeberekeningen komen overeen met de meetwaarden in het model', async () => {
  const {modules} = await import('../../site/techniek/mechanismenlab/modules.js');
  const {maakVraag, maakRng, sjablonen, metingen} = await import('../../site/techniek/oefenen/motor.js');
  for (const module of modules.filter(m => m.oefenen?.reken?.length)) {
    for (const template of sjablonen(module).filter(s => s.soort === 'reken')) {
      const vraag = maakVraag(module, template.id, 0, maakRng(84));
      const stap = vraag.stappen.at(-1);
      const meting = metingen(module, vraag.params, vraag.t).get(vraag.na.markeer);
      assert.ok(Math.abs(stap.antwoord - meting.value) < 1e-8, template.id);
    }
  }
});
