import test from 'node:test';
import assert from 'node:assert/strict';
import {defaults} from '../../site/techniek/fietstechnieklab/model.mjs';
import {modules as bike, gearing, bikeBrake, resistance, ebike, hub, dynamics} from '../../site/techniek/fietstechnieklab/proeven.mjs';
import {modules as rail, traction, diesel, supply, airInitial, airStep, contact, bogieInitial, bogieStep,
  switchInitial,switchStep,headway,blockInitial,blockStep} from '../../site/techniek/spoorwegtechnieklab/proeven.mjs';

import {cadence} from '../../site/techniek/fietstechnieklab/proeven.js';
import {adhesie, remweg} from '../../site/techniek/spoorwegtechnieklab/proeven.js';
import {onderdelen as bikeParts} from '../../site/techniek/fietstechnieklab/onderdelen.js';
import {onderdelen as railParts} from '../../site/techniek/spoorwegtechnieklab/onderdelen.js';
import {scenes as bikeScenes} from '../../site/techniek/fietstechnieklab/beelden.js';
import {scenes as railScenes} from '../../site/techniek/spoorwegtechnieklab/beelden.js';
import {drawing} from '../../site/techniek/fietstechnieklab/tekenen.js';
import {canvasLabels} from '../../site/techniek/oefenen/adapter-werkbank.js';

const near=(a,b,tolerance=1e-6)=>assert.ok(Math.abs(a-b)<=tolerance, a+' verschilt van '+b);
const byId=id=>[...bike,...rail].find(module=>module.id===id);
const p=(id,change)=>({...defaults(byId(id)),...change});
function loop(seconds,fn){
  for(let n=0;n<seconds*50;n++)fn(0.02);
}

for(const module of [...bike,...rail]){
  test(module.code+' · basis, elke bediening aan de grens en alle uitlegstanden',()=>{
    assert.ok(module.sources.length&&module.limit&&module.research.length===3);
    const base=defaults(module);
    const cases=module.inputs.flatMap(input=>{
      const endpoints=input.options?input.options.map((_,i)=>i):[input.min,input.max];
      return endpoints.map(value=>({...base,[input.id]:value}));
    });
    for(const input of [base,...cases,...module.demo.map(([,params])=>({...base,...params}))]){
      const state=module.init(input);
      if(module.action)module.action[1](state);
      loop(5,dt=>module.step(input,state,dt));
      for(const {name,value} of module.read(input,state)){
        assert.ok(value===null||typeof value==='string'||Number.isFinite(value),name+' heeft een geldige uitkomst');
      }
    }
  });
}

test('overbrenging, kettingverliezen en naaf behouden de vermogensbalans',()=>{
  const a=gearing(44,22,60,0.7,100,1);
  near(a.speed,0.7*2*Math.PI);
  near(a.torque*a.speed/0.35,100*0.17*2*Math.PI);
  near(gearing(44,22,0,0.7,100).speed,0);
  const chain=byId('ketting');
  const good=chain.read(p('ketting',{lube:100,wear:0,angle:0}));
  const worn=chain.read(p('ketting',{lube:0,wear:100,angle:6}));
  assert.ok(good[0].value>worn[0].value&&good[1].value<worn[1].value);
  near(hub({rpm:60,torque:30,mode:0}).rpm,45);
  near(hub({rpm:60,torque:30,mode:2}).rpm,80);
});

test('fietsrem respecteert grip en het kwadraat van de beginsnelheid',()=>{
  const dry=p('remmen',{speed:15,lever:65,wet:0});
  const result=bikeBrake(dry);
  near(bikeBrake({...dry,speed:30}).distance/result.distance,4);
  assert.ok(bikeBrake({...dry,wet:1}).distance>result.distance);
  assert.equal(bikeBrake({...dry,lever:0}).distance,null);
  assert.ok(result.frontLoad>0.45*dry.mass*9.81);
});

test('fietsmodel houdt sensor, bocht en mee- of tegenwind uit elkaar',()=>{
  const base=p('elektrische-fiets',{sensor:1,pedal:10});
  assert.equal(ebike(base).target,ebike({...base,pedal:25}).target);
  assert.ok(ebike({...base,sensor:0,pedal:5}).target<ebike({...base,sensor:0,pedal:25}).target);
  assert.equal(ebike({...base,speed:25}).target,0);
  assert.equal(ebike({...base,rpm:0}).target,0);
  assert.ok(resistance(85,7,-9,0.6,0).drag<0);
  assert.ok(resistance(85,7,0,0.6,-7).brakePower>0);
  near(dynamics(p('dynamica',{mass:60})).lean,dynamics(p('dynamica',{mass:120})).lean);
  const route=byId('rijweerstand'),settings=p(route.id,{speed:30});
  const state=route.init(settings);
  loop(30,dt=>route.step(settings,state,dt));
  near(state.x,1000);assert.ok(state.work>0&&state.braked>0);
  const energy=state.work;
  route.step(settings,state,1);near(state.work,energy);
});

test('treintractie, regeneratie en diesel laten hun energiebalans sluiten',()=>{
  const settings=p('elektrische-tractie',{command:100,speed:0});
  assert.ok(traction(settings).force>0);
  assert.equal(traction(settings).shaft,0);
  const regen=traction({...settings,command:-100,speed:90,accept:70});
  assert.ok(regen.force<0&&regen.returnPower>0);
  near(regen.shaft,regen.heat+regen.returnPower);
  const a=diesel(p('diesel-elektrisch',{speed:75,load:100}));
  near(a.fuel/3600*35.8e6,a.wheel+a.waste);
});

test('voedingsmodel blijft eindig boven maximale vraag en bewaart energie',()=>{
  const input=p('spoorvoeding',{trains:5,demand:4,length:12,system:0});
  const dc=supply(input),ac=supply({...input,system:1});
  assert.ok(dc.deficit>0);
  assert.ok(ac.deficit<1e-6);
  near(dc.nominal*dc.current,dc.delivered+dc.loss);
  near(ac.nominal*ac.current,ac.delivered+ac.loss);
});

test('luchtrem gebruikt hulpreservoirs en reageert achteraan later',()=>{
  const settings=p('luchtrem',{mode:1,length:300});
  const state=airInitial();
  loop(1,dt=>airStep(settings,state,dt));
  assert.ok(state.pipe[0]<state.pipe[3]&&state.cyl[0]>state.cyl[3]);
  loop(18,dt=>airStep({...settings,mode:2},state,dt));
  assert.ok(state.pipe[3]<0.02&&state.cyl[3]>2);
  assert.ok(state.tank[3]<5);
  loop(45,dt=>airStep({...settings,mode:0},state,dt));
  near(state.pipe[3],5,0.01);near(state.cyl[3],0,0.01);near(state.tank[3],5,0.01);
});

test('wielstel en vering reageren op contact, zand en spoorhoogte',()=>{
  const wheel=p('wiel-rail',{offset:4,sand:0,surface:2});
  const plain=contact(wheel);
  near(contact({...wheel,offset:-4}).diff,-plain.diff);
  assert.ok(contact({...wheel,sand:1}).limit>plain.limit);
  const state=bogieInitial();
  const rough=p('draaistel',{speed:180,rough:20,load:12,damping:0});
  loop(25,dt=>bogieStep(rough,state,dt));
  assert.ok(Math.abs(state.z2)>1e-7&&Math.abs(state.z2)<0.2);
  const flat=bogieInitial();
  loop(10,dt=>bogieStep({...rough,rough:0},flat,dt));near(flat.z2,0);
});

test('wissel houdt richting en ligging gedurende een treinpassage vast',()=>{
  const state=switchInitial(), settings=p('wissels',{route:1,direction:1});
  state.request=1;
  loop(0.4,dt=>switchStep(settings,state,dt));
  assert.equal(state.moving,false);
  loop(1,dt=>switchStep(settings,state,dt));
  assert.equal(state.moving,true);
  loop(1,dt=>switchStep({...settings,route:0,direction:0},state,dt));
  assert.equal(state.blade,1);assert.equal(state.route,1);assert.equal(state.direction,1);
  loop(22,dt=>switchStep({...settings,route:0},state,dt));
  assert.equal(state.blade,0);assert.equal(state.moving,false);
});

test('fictieve treinopvolging bewaart volgorde en afstand in alle drie weergaven',()=>{
  for(const system of [0,1,2])for(const block of [150,850]){
    const settings=p('treinbeveiliging',{system,speed:160,block,decel:0.3});
    const state=blockInitial();
    loop(160,dt=>{
      blockStep(settings,state,dt*12);
      for(let i=0;i<3;i++){
        const a=state.trains[i],b=state.trains[(i+1)%3];
        const gap=(b.x-a.x+6)%6;
        assert.ok(gap>=80/block-1e-7&&gap<5);
        assert.ok(a.v>=0&&a.v<=160/3.6+1e-7);
      }
    });
    assert.ok(headway({...settings,speed:100}).distance<headway(settings).distance);
  }
});

test('Oefenen op het model: elke proef geeft een volledige leerpadronde (zie ook bronnen/tests/oefenen-werkbank.test.mjs)',async()=>{
  const {oefenModule}=await import('../../site/techniek/fietstechnieklab/werkbank.mjs');
  const {scenes:bikeScenes}=await import('../../site/techniek/fietstechnieklab/beelden.mjs');
  const {scenes:railScenes}=await import('../../site/techniek/spoorwegtechnieklab/beelden.mjs');
  const {oefenvragen:bikeOef}=await import('../../site/techniek/fietstechnieklab/oefenvragen.js');
  const {oefenvragen:railOef}=await import('../../site/techniek/spoorwegtechnieklab/oefenvragen.js');
  const {nieuweRonde,maakVraag,maakRng,beschikbareStappen}=await import('../../site/techniek/oefenen/motor.js');
  for(const [list,scenes,oef] of [[bike,bikeScenes,bikeOef],[rail,railScenes,railOef]])for(const module of list){
    const om=oefenModule(module,scenes[module.id],oef[module.id]);
    for(const stap of beschikbareStappen(om)){
      const ronde=nieuweRonde(om,stap.id,2,maakRng(7));
      for(const id of ronde.reeks)assert.ok(maakVraag(om,id,2,maakRng(3)),module.code+' '+id);
    }
  }
});

test('luchtrem: de verdeelklep voedt of ontlucht per rijtuig, de leiding voedt de cilinder niet rechtstreeks',async()=>{
  const {rijtuigen,luchtremRoutes,luchtremStroompaden,waardeKlein}=await import('../../site/techniek/spoorwegtechnieklab/luchtrem-routes.js');
  const {scenes}=await import('../../site/techniek/spoorwegtechnieklab/beelden.js');
  const eq=(a,b)=>assert.deepEqual(a,b);
  for(const x of rijtuigen){const r=luchtremRoutes(x);
    eq(r.main.at(-1),r.laden[0]);eq(r.laden.at(-1),r.tank[0]);
    eq(r.tank[0],r.remmen[0]);eq(r.remmen.at(-1),r.cylinder[0]);
    eq(r.cylinder[0],r.lossen[0]);eq(r.lossen.at(-1),r.exhaust[0]);
    assert.equal(r.exhaust.at(-1)[1],225);
    assert.ok(r.laden.every(([,y])=>y<=177)&&r.lossen.every(([,y])=>y>=186));
    const charge=luchtremStroompaden(x,{laden:1,remmen:0,lossen:1});
    eq(charge[0].pad[0],r.main[0]);eq(charge[0].pad.at(-1),r.tank.at(-1));
    eq(charge[1].pad[0],r.cylinder.at(-1));eq(charge[1].pad.at(-1),r.exhaust.at(-1));
    const brake=luchtremStroompaden(x,{laden:0,remmen:1,lossen:0})[0];
    eq(brake.pad[0],r.tank.at(-1));eq(brake.pad.at(-1),r.cylinder.at(-1));
  }
  for(const length of [60,300,480]){
    const settings=p('luchtrem',{mode:1,length});const state=airInitial();let seenBrake=false,seenRelease=false,seenCharge=false,seenLag=false;
    for(const [mode,seconds] of [[1,12],[2,12],[0,2],[1,8],[2,12],[0,60]]){
      loop(seconds,dt=>{const before=[...state.cyl];airStep({...settings,mode},state,dt);
        state.stromen.forEach((f,i)=>{
          near(f.remmen-f.lossen,(state.cyl[i]-before[i])/dt);
          assert.ok(!f.remmen||(!f.lossen&&!f.laden));
          seenBrake ||= f.remmen>waardeKlein;seenRelease ||= f.lossen>waardeKlein;seenCharge ||= f.laden>waardeKlein;
          const routes=luchtremStroompaden(rijtuigen[i],f);
          assert.ok(routes.every(({pad})=>pad.every(([x,y])=>x>110&&x<715&&y>=105&&y<=268)));
        });
        if(mode===0&&state.stromen[0].lossen>waardeKlein&&state.stromen[3].lossen<=waardeKlein)seenLag=true;
      });
    }
    assert.ok(seenBrake&&seenRelease&&seenCharge&&seenLag);
    assert.ok(state.stromen.every(f=>luchtremStroompaden(177,f).length===0));
    // Het werkelijke plaatje volgt de route uit hetzelfde model bij het gedoseerd lossen.
    loop(15,dt=>airStep({...settings,mode:2},state,dt));
    loop(1.6,dt=>airStep({...settings,mode:0},state,dt));
    const painted=[];const stub=new Proxy({part:(i,draw)=>draw(),at:(x,y,a,draw)=>draw(),flow:(path)=>painted.push(path)},
      {get:(target,key)=>target[key]??(()=>{})});
    scenes.luchtrem(stub,{...settings,mode:0},state,false);
    state.stromen.forEach((f,i)=>{
      for(const path of luchtremStroompaden(rijtuigen[i],f))assert.ok(painted.some(p=>JSON.stringify(p)===JSON.stringify(path.pad)));
    });
  }
});

test('F9 · verzet ruilt kracht voor trapfrequentie bij gelijk vermogen',()=>{
  const zwaar=cadence(p('trapfrequentie',{front:50,rear:12})), licht=cadence(p('trapfrequentie',{front:34,rear:22}));
  near(zwaar.power,licht.power,1e-9);
  assert.ok(zwaar.rpm<licht.rpm&&zwaar.mean>licht.mean);
  near(zwaar.mean*zwaar.rpm,licht.mean*licht.rpm,1e-6);
  const basis=cadence(p('trapfrequentie',{}));
  near(basis.rpm*basis.development/60,basis.v,1e-9);
});
test('S9 · remweg volgt snelheid, spoor en glijbeveiliging, niet de massa',()=>{
  const q=change=>p('remweg',{surface:0,wsp:1,...change}), weg=change=>remweg(q(change)).afstand;
  // Bij een vaste vertraging en direct volle remmen geldt s = v²/2a.
  near(weg({speed:100,demand:0.5,build:0.5}),(100/3.6)**2+100/3.6*0.25,4);
  assert.ok(weg({surface:1,demand:2})>weg({demand:2}));
  assert.ok(weg({surface:2,wsp:0})>weg({surface:2,wsp:1}));
  near(weg({mass:600}),weg({mass:50}),1e-9);
  assert.ok(weg({grade:-20})>weg({grade:0}));
  // Curtius en Kniffler, droog: 0,331 bij stilstand en ongeveer 0,213 bij 100 km/h.
  near(adhesie(0,0),0.331,0.002);near(adhesie(100/3.6,0),0.213,0.002);
  assert.equal(remweg(q({grade:-25,surface:2,wsp:0,speed:140,demand:0.2})),null);
});
test('Elk onderdeel met uitleg bestaat ook als label in de tekening',()=>{
  for(const [labs,scenes,teksten] of [[bike,bikeScenes,bikeParts],[rail,railScenes,railParts]])for(const module of labs){
    const namen=new Set(), base=defaults(module);
    const standen=[base,...module.demo.map(([,change])=>({...base,...change})),...module.inputs.filter(i=>i.options).flatMap(i=>i.options.map((_,n)=>({...base,[i.id]:n})))];
    for(const input of standen){
      const s=module.init(input);loop(1,dt=>module.step(input,s,dt));
      for(const label of canvasLabels(scenes[module.id],c=>({...drawing(c,-1),klik:naam=>namen.add(naam)}),input,s))namen.add(label.naam);
    }
    const uitleg=Object.keys(teksten[module.id]??{});
    assert.ok(uitleg.length>=2,module.id);
    for(const naam of uitleg)assert.ok(namen.has(naam),module.id+' mist '+naam);
  }
});
