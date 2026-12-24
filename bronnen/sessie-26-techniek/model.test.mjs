import test from 'node:test';
import assert from 'node:assert/strict';
import {
  area, bernoulli, reynolds, profile, lineLoss, parallelNetwork, waterHammer, waveSpeed, rhoWater, reservoirDischarge
} from '../../site/techniek/pompenlab/stromingsmodel.js';
import {centrifugal, cavitation} from '../../site/techniek/pompenlab/model.js';
import {
  moistAir, airProcess, condensation, fan, convection, exergy
} from '../../site/techniek/gebouwinstallatielab/klimaatmodel.js';
import {klimaatlessen} from '../../site/techniek/gebouwinstallatielab/klimaatlessen.js';
import {idealProcess, carnot} from '../../site/techniek/turbinelab/gasprocessen.js';
import {exchanger} from '../../site/techniek/installatietechnieklab/model.js';

const near = (a, b, tol = 1e-8) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}, tolerantie ${tol}`);

test('Continuïteit en Bernoulli langs de hele leiding, met en zonder verlies', () => {
  const p = {debiet:2, ratio:.5, hoogte:.6, inlaat:16, verlies:0};
  const ideal = bernoulli(p);
  const actual = bernoulli({...p, verlies:.8});
  near(ideal.at(.5).v, 4 * ideal.at(0).v);
  for (let i = 0; i <= 100; i++) {
    const x = i / 100;
    const a = ideal.at(x);
    near(a.a * a.v, .002);
    near(a.dynamic, rhoWater * a.v ** 2 / 2);
    near(a.total, ideal.energy);
    near(actual.at(x).total + actual.at(x).loss, actual.energy);
  }
  near(bernoulli({...p, debiet:0}).at(.5).dynamic, 0);
});

test('Sifon: Torricelli, continuïteit, onderbroken hevel en dampdruklimiet', () => {
  const p = {type:'Uitstroming', diameter:40, valhoogte:4, kruin:3, verlies:0, vulling:'Gevuld'};
  const r = reservoirDischarge(p);
  near(r.speed, Math.sqrt(2 * 9.81 * 4));
  near(r.q, area(.04) * r.speed);
  near(reservoirDischarge({...p, type:'Sifon'}).speed, r.speed);
  near(reservoirDischarge({...p, type:'Sifon', vulling:'Lucht in de slang'}).q, 0);
  assert.equal(reservoirDischarge({...p, type:'Sifon', kruin:10}).breaks, true);
});

test('Reynolds en gemiddelde van het snelheidsprofiel', () => {
  const p = {medium:'Water',temp:20,snelheid:.2,diameter:20};
  const r = reynolds(p);
  near(r.re, 998.2 * .2 * 20 / 1.002);
  assert.equal(r.regime, 'Overgang');
  assert.equal(reynolds({...p, snelheid:.01}).regime, 'Laminair');
  assert.equal(reynolds({...p, snelheid:1}).regime, 'Turbulent');
  for (const blend of [0,.5,1]) {
    const n = 20000;
    let average = 0;
    for (let i = 0; i < n; i++) {
      const r = (i + .5) / n;
      average += 2 * r * profile(r, blend) / n;
    }
    near(average,1,1e-5);
    near(profile(1,blend),0);
  }
});

test('Darcy-Weisbach: Hagen-Poiseuille-limiet en lokale verliezen', () => {
  const p = {debiet:.03, diameter:50, lengte:20, ruwheid:.03, klep:4, uitlaat:80, vernauwing:1};
  const r = lineLoss(p);
  near(r.straight, 128 * .001002 * p.lengte * p.debiet / 1000 / (Math.PI * .05 ** 4));
  near(r.contraction, 0);
  const narrow = lineLoss({...p, debiet:2, vernauwing:.55});
  assert.ok(narrow.taps[6].pressure > narrow.taps[5].pressure);
  assert.ok(narrow.taps[6].loss > narrow.taps[5].loss);
  near(narrow.taps.at(-1).pressure, 80000);
  near(lineLoss({...p, debiet:0}).total, 0);
});

test('Leidingnet: behoud bij knooppunten en energiebalans op gangbare trajecten', () => {
  const p = {schakeling:'Parallel', klep:'Open', takA:.1, takB:.1, aanvoer:.03, toeren:1500, hoogte:4};
  const equal = parallelNetwork(p);
  near(equal.qa, equal.qb);
  for (const klep of ['Open','Dicht']) {
    const r = parallelNetwork({...p, klep, takB:.2});
    near(r.q, r.qa + r.qb);
    near(r.head, p.hoogte + r.supply + r.dropA);
    if (klep === 'Open') near(r.dropA, r.dropB);
    else near(r.qb,0);
  }
  const series = parallelNetwork({...p, schakeling:'Serie'});
  near(series.qa, series.q);
  near(series.qb, series.q);
  near(series.head,p.hoogte + series.supply + series.dropA + series.dropB);
  near(parallelNetwork({...p,toeren:0}).q,0);
  const single = parallelNetwork({...p, klep:'Dicht', hoogte:0});
  near(single.q,centrifugal({n:p.toeren,k:p.aanvoer+p.takA}).q);
});

test('Cavitatie toont NPSH en oogdruk bij het gedegradeerde werkpunt', () => {
  const p = {suction:40,temp:60,n:1500,k:.026};
  const r = cavitation(p);
  assert.ok(r.severity > 0);
  near(r.available,(p.suction-r.vapor)*1000/(998*9.81)-p.k*r.q**2);
  near(r.required,2.8*(r.q/24)**2);
  near(r.head + .016 * r.q ** 2,26*(1-.5*r.severity),1e-6);
});

test('Waterslag: looptijd, Joukowsky en drukreflectie aan open reservoir', () => {
  const p = {lengte:200, sluit:.02, snelheid:1};
  const dt = p.lengte / waveSpeed;
  near(waterHammer(p,.04,p.lengte).dp, rhoWater * waveSpeed);
  near(waterHammer(p,.04,100).dp,0);
  near(waterHammer(p,.15,100).dp,rhoWater * waveSpeed);
  near(waterHammer(p,.35,100).dp,0);
  near(waterHammer(p,.49,p.lengte).dp,-rhoWater * waveSpeed);
  for (let t = 0; t <= p.sluit + 8 * dt; t += .007) {
    near(waterHammer(p,t,0).dp,0);
    const valve = waterHammer(p,t,p.lengte);
    near(valve.v,p.snelheid*valve.opening);
  }
  const slower = {...p, sluit:1};
  assert.ok(waterHammer(slower,.35,p.lengte).dp < waterHammer(p,.35,p.lengte).dp);
});

test('Psychrometrie: 25 °C / 50% referentie en behoud van water en enthalpie', () => {
  const ref = moistAir(25,50);
  near(ref.w * 1000,9.88,.08);
  near(ref.h,50.3,.25);
  near(ref.dew,13.86,.12);
  near(ref.absolute,11.51,.1);
  const p = {temp:25,rh:50,stap:80,temp2:10,rh2:40,fractie:40};
  const warm = airProcess({...p,proces:'Verwarmen'});
  near(warm.start.w,warm.end.w);
  const wet = airProcess({...p,proces:'Koelen en ontvochtigen'});
  near(wet.end.rh,100);
  near(wet.start.w,wet.end.w+wet.condensate);
  const humid = airProcess({...p,proces:'Bevochtigen'});
  near(humid.start.h,humid.end.h);
  for (const input of [p, {...p,temp:34,rh:99,temp2:8,rh2:99}]) {
    const mix = airProcess({...input,proces:'Mengen'});
    near(mix.end.w+mix.condensate,.6*mix.start.w+.4*mix.other.w);
    near(mix.end.h+mix.condensate*4.186*mix.end.t,.6*mix.start.h+.4*mix.other.h);
    assert.ok(mix.end.rh <= 100+1e-8);
  }
  assert.equal(condensation({temp:25,rh:50,voorbeeld:'Raam',oppervlak:13,vent:0}).margin<0,true);
  near(condensation({temp:25,rh:50,voorbeeld:'Raam',oppervlak:15,vent:0}).removed,0);
});

test('Ventilatorwerkpunt, dichtstand en convectieteken', () => {
  const clean = fan({toeren:1500,filter:0,klep:100});
  const dirty = fan({toeren:1500,filter:100,klep:100});
  near(clean.pressure, clean.q**2 * clean.resistance);
  near(clean.q,Math.sqrt(420/(280+210+40)));
  assert.ok(dirty.q < clean.q);
  near(fan({toeren:1500,filter:50,klep:0}).q,0);
  near(fan({toeren:0,filter:50,klep:100}).q,0);
  const conv = {wand:45,lucht:20,area:2,wind:0};
  assert.ok(convection({...conv,wind:4}).power > convection(conv).power);
  near(convection({...conv,wand:20}).power,0);
  assert.ok(convection({...conv,wand:5}).power < 0);
});

test('Exergiebalansen, entropieproductie en omkeerbare grens', () => {
  const p = {warm:95, omgeving:20, lift:12, warmte:12, prestatie:65};
  for (const proces of ['Warmtemachine','Warmtewisselaar','Warmtepomp']) {
    const r = exergy({...p,proces});
    near(r.energyIn,r.energyUseful+r.energyRest);
    near(r.exergyIn,r.exergyUseful+r.exergyRest+r.destroyed);
    assert.ok(r.destroyed > 0);
    if (proces === 'Warmtepomp') near(r.energyIn,r.source+r.work);
    else if (proces === 'Warmtewisselaar') {
      near(r.destroyed,r.ambient * 12 * (1/(20+12+273.15)-1/(95+273.15)));
    } else near(exergy({...p,proces,prestatie:100}).destroyed,0);
  }
});

test('Ideale gasrelaties en eerste hoofdwet bij compressie en expansie', () => {
  for (const proces of ['Isochoor','Isobaar','Isotherm','Adiabaat']) {
    for (const verhouding of [60,100,200]) {
      const p = {proces,temp:300,verhouding};
      const first=idealProcess(p,0), last=idealProcess(p,1);
      near(last.p*last.v,8.314462618*last.t);
      near(last.deltaU,last.heat-last.work);
      if (proces === 'Isotherm') near(last.t,first.t);
      else if (proces === 'Isochoor') near(last.work,0);
      else if (proces === 'Isobaar') near(last.p,first.p);
      else {
        near(last.heat,0);
        near(last.entropy,0);
        near(last.p*last.v**1.4,first.p*first.v**1.4);
      }
    }
  }
});

test('Carnot sluit in p-V en T-s met dezelfde warmte en arbeid', () => {
  const p = {warm:120,koud:25,expansie:160};
  const a = carnot(p,0), e = carnot(p,1);
  for (const key of ['p','v','t','entropy','deltaU']) near(a[key],e[key]);
  near(e.heat,e.work);
  near(e.work,e.cycleWork);
  near(e.cycleWork/e.qIn,1-(25+273.15)/(120+273.15));
  near(e.qIn/(120+273.15),e.qOut/(25+273.15));
});

test('Warmtewisselaar: ε-NTU en LMTD sluiten op dezelfde energiebalans', () => {
  for (const kind of ['parallel','counter','plate']) {
    for (const coldFlow of [.05,.1,.3]) {
      const p = {kind, hot:75, cold:18, hotFlow:.1, coldFlow, ua:.9};
      const r = exchanger(p,{},0);
      near(r.heat,r.ua*r.lmtd,1e-6);
      near(r.heat,4.18*p.hotFlow*(p.hot-r.hotOut));
      near(r.heat,4.18*p.coldFlow*(r.coldOut-p.cold));
      assert.ok(r.profile.every(({hot,cold})=>hot>=cold));
    }
  }
});

test('Nieuwe klimaatproeven renderen eindige waarden en hebben inhoudelijke opgaven', () => {
  for (const module of klimaatlessen) {
    assert.ok(module.questions.length >= 6, module.id);
    const defaults=Object.fromEntries(module.inputs.map(f=>[f.id,f.value]));
    const combinations=[defaults,...module.inputs.flatMap(f=>(f.values ?? [f.min,f.max]).map(value=>({...defaults,[f.id]:value})))];
    for (const p of combinations) {
      const r=module.model(p,.5);
      assert.ok(module.metrics(r,p).every(m=>typeof m.value==='string'||Number.isFinite(m.value)),module.id);
      for (const overlay of module.overlays) assert.doesNotMatch(module.draw(p,r,.5,{overlay,flow:true}),/NaN|Infinity|undefined/,module.id);
    }
  }
});

test('Stefan–Boltzmann: nulbalans, absolute temperatuur en oppervlakfactor', async () => {
  const {radiation, sigma} = await import('../../site/techniek/gebouwinstallatielab/stralingsproef.js');
  const p = {links:'Mat zwart',rechts:'Gepolijst metaal',wand:70,omgeving:20,area:2};
  near(radiation({...p,wand:20}).a.net,0);
  const r = radiation(p);
  near(r.a.net, .96*sigma*p.area*((70+273.15)**4-(20+273.15)**4));
  near(r.a.net/r.b.net,.96/.06);
  assert.ok(radiation({...p,wand:10}).a.net<0);
});

test('Vaporisatie en condensatie: TF-lijn, kwaliteit en enthalpiebalans', async () => {
  const {phaseChange,phaseExchanger} = await import('../../site/techniek/turbinelab/fasewisselaar.js');
  const p = {proces:'Verdamper',druk:'1 bar',marge:20,warmte:1450};
  const r = phaseChange(p);
  near(r.at(0).t,79.61);
  near(r.last.t,99.61);
  near(r.last.quality,(1450-20*4.18)/(2674.95-417.44));
  near(r.last.h-r.at(0).h,r.latent+r.sensible);
  const c = phaseChange({...p,proces:'Condensor'});
  near(c.at(0).t,119.61);
  near(c.last.t,99.61);
  near(c.last.h-c.at(0).h,-1450);
  assert.ok(c.latent<0 && c.sensible<0);
  near(phaseExchanger.model({...p,proces:'Condensor',marge:0,druk:'0,1 bar',warmte:3000}).last.t,5);
});
