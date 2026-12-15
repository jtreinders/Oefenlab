import test from 'node:test';
import assert from 'node:assert/strict';
import {snapshots,views,visiblePlaces} from '../../site/geschiedenis/tijdreislab/atlas.mjs';
import {initialCity,lastYear,grow,simulate,presets} from '../../site/geschiedenis/industriele-revolutie/model.mjs';
import {routes,means,estimate} from '../../site/geschiedenis/handelslab/routes.mjs';

test('Atlaspeiljaren staan oplopend en bevatten kaart, route en bronpunten',() => {
  assert.deepEqual(snapshots.map(item=>item.year),[125,1000,1579,1648,1815,1923,1993]);
  for (const data of snapshots) {
    assert.ok(data.period.length>0 && data.regions.length>0 && data.route.points.length>=2);
    for (const [name,lon,lat,description,source] of data.places) {
      assert.ok(name && Math.abs(lon)<=180 && Math.abs(lat)<=90 && description && source);
    }
    assert.equal(visiblePlaces(data,'wereld').length,data.places.length);
    assert.ok(data.canon.length>0 && data.canon.every(key=>key.startsWith('canon-')),`canonvensters bij ${data.year}`);
    assert.ok(Object.values(views).every(({bounds:[w,s,e,n]})=>w<e&&s<n));
  }
});

test('Nederlandse focus en wereldcontext geven verschillende selectie van bronpunten',() => {
  const republic=snapshots.find(({year})=>year===1648);
  assert.deepEqual(visiblePlaces(republic,'lage').map(([name])=>name),['Amsterdam','Münster','Beemster']);
  assert.ok(visiblePlaces(republic,'wereld').some(([name])=>name==='Batavia'));
});

test('Stad groeit in stappen zonder vorige geschiedenis te wijzigen',() => {
  const baseline=simulate(presets.basis,1850);
  const city=baseline.at(-1);
  const snapshot=structuredClone(city);
  const next=grow(city,presets.spoor);
  assert.deepEqual(city,snapshot);
  assert.equal(next.year,1855);
  assert.ok(next.population>city.population && next.factories>city.factories);
  assert.equal(grow({...next,year:lastYear},presets.spoor).year,lastYear);
  assert.deepEqual(simulate(presets.basis,1780),[initialCity]);
});

test('Mechanisatie ruilt banen per fabriek voor productie per baan',() => {
  const settings={...presets.basis};
  const less=simulate({...settings,mechanisation:15},1870).at(-1);
  const more=simulate({...settings,mechanisation:85},1870).at(-1);
  assert.equal(less.factories,more.factories);
  assert.ok(more.output>less.output);
  assert.ok(more.jobs<less.jobs);
});

test('Woningbouw verlicht tekort en huurdruk bij identieke bevolking',() => {
  const less=simulate({...presets.spoor,housing:12},1870).at(-1);
  const more=simulate({...presets.spoor,housing:90},1870).at(-1);
  assert.equal(less.population,more.population);
  assert.ok(less.overcrowding>more.overcrowding && less.rent>more.rent);
  assert.ok(less.realWage<more.realWage);
});

test('Spoor werkt vanaf 1830 en toezicht vanaf de eerstvolgende stap na 1833',() => {
  const rail={...presets.basis,transport:'rail'};
  const strict={...presets.basis,law:'strict'};
  const base=simulate(presets.basis,1840);
  const compare=(settings,year)=>[
    simulate(settings,year).at(-1),base.find(city=>city.year===year)
  ];
  assert.deepEqual(...compare(rail,1825));
  assert.ok(compare(rail,1830)[0].shipping<compare(rail,1830)[1].shipping);
  assert.deepEqual(...compare(strict,1830));
  assert.ok(compare(strict,1835)[0].children<compare(strict,1835)[1].children);
});

test('Uiterste stadsinstellingen houden aantallen en bevolkingsaandelen geldig',() => {
  for (const edge of [0,100]) {
    const history=simulate({mechanisation:edge,investment:edge,housing:edge,transport:'rail',law:'strict'},lastYear);
    assert.equal(history.length,25);
    for (const city of history) {
      for (const [key,val] of Object.entries(city)) {
        assert.ok(Number.isFinite(val),key);
        if (key!=='migration') assert.ok(val>=0,key);
      }
      assert.ok(city.urbanisation<=100 && city.overcrowding<=100 && city.children<=city.jobs);
    }
  }
});

test('Goederenmodel rekent reistijd en lading per dag uit en reageert op oponthoud',() => {
  const voyage={km:11600,flow:'goederen'};
  assert.deepEqual(estimate(voyage,'stoomschip',0),{days:28,capacity:950,throughput:33.93});
  assert.ok(estimate(voyage,'stoomschip',50).days>28);
  assert.ok(estimate(voyage,'zeilschip',0).days>28);
  const suez=routes.find(item=>item.id==='suez');
  assert.ok(estimate(suez.legs[0],'stoomschip',0).days<estimate(suez.legs[1],'stoomschip',0).days);
});

test('Gedwongen overtochten leveren in geen scenario transportmetingen op',() => {
  const forced=routes.flatMap(route=>route.legs).filter(({flow})=>flow==='dwang');
  assert.ok(forced.length>0);
  for (const leg of forced) {
    for (const mode of Object.keys(means)) assert.equal(estimate(leg,mode,80),null);
  }
});

test('Handelsnetwerken hebben minstens twee trajecten, bronnen en meerdere perspectieven',() => {
  for (const route of routes) {
    const [west,south,east,north]=route.view;
    assert.ok(route.legs.length>=2 && route.sources.length>=2 || route.id==='zijde');
    assert.ok(route.perspectives.length>=3);
    for (const leg of route.legs) {
      assert.ok(leg.km>0 && leg.points.length>=2);
      for (const [lon,lat] of leg.points) assert.ok(lon>=west&&lon<=east&&lat>=south&&lat<=north,leg.label);
    }
  }
});

const binnen=([x,y],vlak)=>{
  let raak=false;
  for (let i=0,j=vlak.length-1;i<vlak.length;j=i++) {
    const [xi,yi]=vlak[i],[xj,yj]=vlak[j];
    if ((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi) raak=!raak;
  }
  return raak;
};
const gebiedenBij=(jaar,punt)=>snapshots.find(({year})=>year===jaar).regions.filter(([,vlak])=>binnen(punt,vlak)).map(([naam])=>naam);

test('Plaatsen liggen in het gebied waar de tekst ze plaatst',() => {
  const gevallen=[
    [125,'Nijmegen',[5.86,51.84],['Romeinse Rijk']],[125,'Utrecht',[5.12,52.09],['Romeinse Rijk']],
    [125,'Keulen',[6.96,50.94],['Romeinse Rijk']],[125,'Groningen',[6.57,53.22],[]],
    [1000,'Brugge',[3.22,51.21],['West-Francië']],[1000,'Utrecht',[5.12,52.09],['Ottoonse rijk']],
    [1648,'Luik',[5.57,50.63],['Prinsbisdom Luik']],[1648,'Brussel',[4.35,50.85],['Spaanse Nederlanden']],
    [1648,'Antwerpen',[4.4,51.22],['Spaanse Nederlanden']],[1648,'Amsterdam',[4.9,52.37],['Republiek']],
    [1815,'Brussel',[4.35,50.85],['Verenigd Koninkrijk der Nederlanden']],
    [1923,'Warschau',[21.01,52.23],['Polen']],[1923,'Lwów',[24.03,49.84],['Polen']],[1923,'Wilno',[25.28,54.69],['Polen']],
    [1923,'Danzig',[18.65,54.35],[]],[1923,'Breslau',[17.03,51.11],['Duitsland']],
    [1923,'Königsberg',[20.51,54.71],['Oost-Pruisen (Duitsland)']],
    [1993,'Maastricht',[5.69,50.85],['Nederland']],[1993,'Luik',[5.57,50.63],['België']],[1993,'Aken',[6.08,50.78],['Duitsland']]
  ];
  for (const [jaar,naam,punt,verwacht] of gevallen) assert.deepEqual(gebiedenBij(jaar,punt),verwacht,`${naam} in ${jaar}`);
});

test('Gebieden in hetzelfde peiljaar overlappen niet',() => {
  for (const data of snapshots) {
    for (let x=-12;x<32;x+=.1) for (let y=34;y<60;y+=.1) {
      assert.ok(data.regions.filter(([,vlak])=>binnen([x,y],vlak)).length<=1,`${data.year} bij ${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }
});

test('De Hanzeroute naar Lübeck vaart om Jutland heen',() => {
  const [{points}]=routes.find(({id})=>id==='hanze').legs;
  for (let i=0;i<points.length-1;i++) {
    const [[x1,y1],[x2,y2]]=[points[i],points[i+1]];
    for (let t=0;t<=1;t+=.02) {
      const [x,y]=[x1+(x2-x1)*t,y1+(y2-y1)*t];
      assert.ok(!(x>8.6&&x<9.9&&y>55.3&&y<56.9),`traject ${i} raakt Jutland`);
    }
  }
});

// ---------- Kaart: ondergrond, historische kust en grenzen (#1432) ----------
const {laagVoor,waterIn,historischeKust} = await import('../../site/geschiedenis/tijdreislab/ondergrond.mjs');
const {gebieden:grenzen} = await import('../../site/geschiedenis/tijdreislab/grenzen.mjs');
const inWater=(jaar,punt,laag=laagVoor(views.lage.bounds))=>waterIn(jaar,laag).some(vlak=>vlak.filter(ring=>binnen(punt,ring)).length%2===1);
const afstand=([px,py],ring)=>{
  let kleinste=Infinity;
  for (let i=0;i<ring.length;i++) {
    const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],dx=c-a,dy=d-b;
    const t=Math.max(0,Math.min(1,((px-a)*dx+(py-b)*dy)/(dx*dx+dy*dy||1)));
    kleinste=Math.min(kleinste,Math.hypot(px-a-t*dx,py-b-t*dy));
  }
  return kleinste;
};

test('Het detailniveau van de ondergrond past bij de uitsnede',() => {
  assert.equal(laagVoor([3,51,7,53.5]).schaal,'1:10m');
  assert.equal(laagVoor(views.europa.bounds).schaal,'1:50m');
  assert.equal(laagVoor(views.wereld.bounds).schaal,'1:110m');
  assert.equal(laagVoor([20,40,24,43]).schaal,'1:50m');
});

test('De historische kust hoort bij het peiljaar',() => {
  const flevoland=[5.5,52.45], noordoostpolder=[5.75,52.72], zuiderzeeNoord=[5.25,52.95], haarlemmermeer=[4.68,52.30];
  for (const jaar of [1648,1815,1923]) {
    assert.ok(historischeKust(jaar).includes('Zuiderzee'),`${jaar}`);
    for (const punt of [flevoland,noordoostpolder,zuiderzeeNoord]) assert.ok(inWater(jaar,punt),`${jaar} ${punt}`);
  }
  assert.ok(inWater(1648,haarlemmermeer) && inWater(1815,haarlemmermeer) && !inWater(1923,haarlemmermeer));
  assert.ok(!inWater(1993,flevoland) && !inWater(1993,noordoostpolder) && inWater(1993,zuiderzeeNoord));
  assert.ok(inWater(1935,noordoostpolder) && !inWater(1950,noordoostpolder) && inWater(1950,flevoland));
  assert.ok(!inWater(1923,[5.598,52.662]),'Urk blijft een eiland');
  for (const jaar of [125,1000]) {
    assert.deepEqual(historischeKust(jaar),['Flevomeer en Almere']);
    assert.ok(inWater(jaar,[5.4,52.5]) && !inWater(jaar,zuiderzeeNoord.map((v,i)=>v+(i?-.05:-.1))),`${jaar}`);
  }
});

test('Grenzen in de Lage Landen hebben genoeg punten',() => {
  const lage=([x,y])=>x>1&&x<9&&y>48.9&&y<54.6;
  for (const jaar of [125,1000,1648,1815,1993]) {
    for (const [naam,ring] of grenzen[jaar]) {
      if (ring.some(lage)) assert.ok(ring.filter(lage).length>=40,`${jaar} ${naam}`);
    }
  }
});

test('Belangrijke grenzen volgen de echte rivier',() => {
  const rijk=grenzen[125][0][1];
  for (const [naam,punt] of [['Wijk bij Duurstede',[5.34,51.97]],['Arnhem',[5.9,51.975]],['Keulen',[6.975,50.94]],['Düsseldorf',[6.77,51.23]]]) {
    assert.ok(afstand(punt,rijk)<0.02,`limes bij ${naam}`);
  }
  const westFrancie=grenzen[1000][0][1];
  for (const punt of [[3.60,50.85],[4.10,51.03]]) assert.ok(afstand(punt,westFrancie)<0.02,`Schelde bij ${punt}`);
});

// ---------- Reliëf en routes aan de rand ----------
const {routeInBeeld} = await import('../../site/geschiedenis/tijdreislab/ondergrond.mjs');
const {projection} = await import('../../site/geschiedenis/kaart.mjs');
const {existsSync} = await import('node:fs');

test('Elke laag van de ondergrond heeft een lokaal reliëfbeeld',() => {
  for (const laag of lagen) {
    assert.match(laag.relief,/^relief-[a-z-]+\.webp$/);
    assert.ok(existsSync(new URL(`../../site/geschiedenis/${laag.relief}`,import.meta.url)),laag.relief);
  }
});

test('Een route die buiten beeld loopt, wordt afgeknipt met een uitgang naar de bestemming',() => {
  const binnen=routeInBeeld([[10,10],[50,50]],100,100);
  assert.ok(binnen.heel && binnen.uit.length===0 && binnen.in.length===0);
  const weg=routeInBeeld([[50,50],[150,50]],100,100,5);
  assert.deepEqual(weg.stukken,[[[50,50],[95,50]]]);
  assert.deepEqual(weg.uit.map(({punt})=>punt),[[95,50]]);
  const erin=routeInBeeld([[-50,50],[50,50]],100,100);
  assert.deepEqual(erin.in.map(({punt})=>punt),[[0,50]]);
  // VOC-route in de Lage Landen (1648): verlaat het beeld, dus pijlpunt en label 'naar Java'.
  const voc=snapshots.find(({year})=>year===1648).route;
  assert.equal(voc.naar,'Java');
  const canvas={width:780,height:438};
  const project=projection(canvas,views.lage.bounds);
  const {stukken,uit}=routeInBeeld(voc.points.map(project),canvas.width,canvas.height,7);
  assert.equal(uit.length,1);
  assert.ok(stukken.flat().every(([x,y])=>x>=7&&x<=773&&y>=7&&y<=431));
  for (const {route} of snapshots) assert.ok(route.van && route.naar,route.name);
});

/* ---------- Oefenmotor en oefenvragen (vervolgronde december 2026) ---------- */
import {readNumber,judgeNumber,judgeOrder,scramble,hitTarget,buildRound,visibleSteps,adapt,insidePolygon} from '../../site/geschiedenis/lab.mjs';
import * as tijd from '../../site/geschiedenis/tijdreislab/oefenen.mjs';
import * as handel from '../../site/geschiedenis/handelslab/oefenen.mjs';
import * as industrie from '../../site/geschiedenis/industriele-revolutie/oefenen.mjs';

const labs = {tijd,handel,industrie};
const allSteps = task => [...task.steps,...(task.extra ?? [])];

test('Oefenmotor leest getallen zoals leerlingen ze typen',() => {
  assert.equal(readNumber('28'),28);
  assert.equal(readNumber(' 16,8 dagen'),16.8);
  assert.equal(readNumber('11.600'),11600);
  assert.equal(readNumber('abc'),null);
  const step = {answer:17,typical:[[34,'Twintig dagen erbij.']]};
  assert.equal(judgeNumber('17',step).result,'goed');
  assert.equal(judgeNumber('34',step).result,'denkfout');
  assert.equal(judgeNumber('3',step).result,'fout');
  assert.equal(judgeNumber('75,4',{answer:75,tol:1}).result,'goed');
});

test('Oefenmotor beoordeelt volgordes, schudt echt en kiest het aangeklikte doel',() => {
  assert.equal(judgeOrder([0,1,2]).result,'goed');
  assert.equal(judgeOrder([2,1,0]).result,'omgedraaid');
  assert.deepEqual(judgeOrder([1,0,2]).wrong,[0,1]);
  for (let i = 0; i < 50; i++) assert.notDeepEqual(scramble(3),[0,1,2]);
  const targets = [{id:'a',at:[10,10],area:[[0,0],[50,0],[50,50],[0,50]]},{id:'b',at:[200,200]}];
  assert.equal(hitTarget([40,40],targets),'a');
  assert.equal(hitTarget([210,195],targets),'b');
  assert.equal(hitTarget([120,120],targets),null);
});

test('Oefenmotor: rondes, hulpstappen en aanpassende hulp',() => {
  const levels = [{tasks:Array(9).fill(0)},{tasks:Array(4).fill(0)}];
  assert.equal(buildRound(levels,0).queue.length,6);
  assert.equal(buildRound(levels,0).master,5);
  assert.equal(buildRound(levels,1).master,4);
  assert.equal(buildRound(levels,2).queue.length,10);
  const task = {steps:[{hulp:true},{}],extra:[{}]};
  assert.equal(visibleSteps(task,2,'basis').length,2);
  assert.equal(visibleSteps(task,0,'basis').length,1);
  assert.equal(visibleSteps(task,0,'verdieping').length,2);
  assert.deepEqual(adapt(2,1,true),{support:1,streak:0,change:'minder'});
  assert.deepEqual(adapt(1,0,false),{support:2,streak:0,change:'meer'});
});

test('Elk onderdeel heeft minstens 12 geldige oefenvragen met feedback per denkfout',() => {
  for (const [name,lab] of Object.entries(labs)) {
    const tasks = lab.levels.flatMap(level => level.tasks);
    assert.ok(tasks.length >= 12,`${name}: ${tasks.length} vragen`);
    assert.ok(lab.lessons.length >= 7,`${name}: ${lab.lessons.length} uitlegstappen`);
    const kinds = new Set();
    for (const task of tasks) {
      assert.ok(task.title && task.setup && task.state,`${name}: ${task.title}`);
      for (const step of allSteps(task)) {
        kinds.add(step.kind);
        assert.ok(step.prompt && step.why !== undefined || step.kind === 'voorspel',`${name}: ${task.title}`);
        if (step.kind !== 'voorspel') assert.ok(step.hint,`${name}: hint bij ${task.title}`);
        if (step.kind === 'keuze') {
          assert.ok(step.correct >= 0 && step.correct < step.answers.length,task.title);
          step.answers.forEach(([text,mis],index) => assert.ok(text && (index === step.correct || mis),`${task.title}: denkfout bij “${text}”`));
        }
        if (step.kind === 'voorspel') assert.ok(step.run.frames.length >= 2 && step.result && step.correct < step.answers.length,task.title);
        if (step.kind === 'klik') {
          assert.ok(step.targets.some(target => target.id === step.correct),task.title);
          for (const target of step.targets) if (target.id !== step.correct) assert.ok(step.mis[target.id],`${task.title}: ${target.id}`);
        }
        if (step.kind === 'volgorde') assert.ok(step.items.length >= 3 && new Set(step.items).size === step.items.length,task.title);
        if (step.kind === 'getal') assert.ok(Number.isFinite(step.answer),task.title);
      }
    }
    assert.ok(kinds.size >= 3,`${name}: vraagtypen ${[...kinds]}`);
  }
});

test('Grenzen door de tijd: klikdoelen liggen in het juiste gebied en in beeld',() => {
  const klik = tijd.levels.flatMap(level => level.tasks).filter(task => task.steps[0].kind === 'klik');
  assert.ok(klik.length >= 5);
  for (const task of klik) {
    const data = snapshots[task.state.index];
    const [west,south,east,north] = views[task.state.view].bounds;
    for (const target of task.steps[0].targets) {
      const [lon,lat] = target.at;
      assert.ok(lon > west && lon < east && lat > south && lat < north,`${task.title}: ${target.id} buiten beeld`);
      if (target.area) assert.ok(insidePolygon(target.at,target.area),`${task.title}: ${target.id}`);
    }
    const correct = task.steps[0].targets.find(target => target.id === task.steps[0].correct);
    if (!correct.area) {
      const compare = snapshots[task.state.compare];
      assert.ok(compare.regions.some(([,area]) => insidePolygon(correct.at,area)),`${task.title}: hoorde erbij`);
      assert.ok(!data.regions.some(([name,area]) => name === 'Duitsland' && insidePolygon(correct.at,area)),`${task.title}: hoort er nu niet meer bij`);
    }
  }
  const tijdvak = tijd.levels.find(level => level.id === 'tijd').tasks.filter(task => task.cover);
  assert.ok(tijdvak.length >= snapshots.length,'elke kaart een tijdvakvraag');
});

test('Handelsroutes: rekenvragen gebruiken het rekenmodel',() => {
  const tasks = handel.levels.flatMap(level => level.tasks);
  const suez = tasks.find(task => task.title === 'Hoeveel sneller via Suez?').steps.at(-1);
  const legs = routes.find(route => route.id === 'suez').legs;
  assert.equal(suez.answer,estimate(legs[1],'stoomschip',0).days-estimate(legs[0],'stoomschip',0).days);
  for (const task of tasks.filter(item => item.steps[0].kind === 'volgorde')) {
    const route = routes[task.state.route];
    const daysOf = label => estimate(route.legs.find(leg => leg.label === label),route.mode,0).days;
    const list = task.steps[0].items.map(daysOf);
    assert.deepEqual(list,[...list].sort((a,b) => a-b),task.title);
  }
  const hanze = tasks.find(task => task.title === 'Oponthoud in de Hanze').steps.at(-1);
  assert.equal(hanze.answer,estimate(routes[0].legs[0],'kogge',20).days);
  assert.ok(tasks.filter(task => task.source).length >= 4,'bronfragmenten');
  for (const task of tasks.filter(item => item.source)) assert.ok(task.source.cite.length > 10,task.title);
});

test('Snelheid en lading liggen in de bandbreedte uit de bronnen',() => {
  assert.ok(means.kogge.capacity >= 90 && means.kogge.capacity <= 130);
  assert.ok(means.caravan.speed >= 16 && means.caravan.speed <= 40);
  const voc = routes.find(route => route.id === 'voc').legs;
  const outbound = estimate(voc[0],'zeilschip',0).days;
  assert.ok(outbound >= 100 && outbound <= 135,`Amsterdam–Kaap ${outbound} dagen (echt: 127–129)`);
  const suez = routes.find(route => route.id === 'suez').legs[0];
  assert.ok(estimate(suez,'stoomschip',25).days <= 36,'Sin Nanzing 1870: 36 dagen met stops');
});

test('Industriële revolutie: elke voorspelling klopt met de uitkomst van het model',() => {
  const proeven = industrie.levels.flatMap(level => level.tasks).filter(task => task.steps[0].kind === 'voorspel');
  assert.ok(proeven.length >= 6);
  for (const task of proeven) {
    const frames = task.steps[0].run.frames;
    assert.ok(frames.at(-1).year > frames[0].year,task.title);
    for (const number of task.steps[0].result.match(/\d[\d.]*/g)) assert.ok(number,task.title);
  }
  const {proef} = industrie;
  const end = settings => simulate(settings,1870).at(-1);
  assert.ok(end(proef.weinigWonen).realWage < end(proef.veelWonen).realWage);
  assert.equal(end(proef.weinigWonen).wage,end(proef.veelWonen).wage);
  assert.ok(end(proef.toezicht).children < end(presets.basis).children/5);
  assert.ok(end(proef.spoor).output > end(proef.weg).output);
  assert.equal(end(proef.spoor).jobs,end(proef.weg).jobs);
  assert.ok(end(proef.veelMachines).jobs < end(proef.weinigMachines).jobs);
  assert.equal(end(proef.veelMachines).factories,end(proef.weinigMachines).factories);
  assert.ok(end(proef.veelFabrieken).jobs > end(proef.weinigFabrieken).jobs);
  assert.ok(end(proef.weinigWonen).children > end(proef.veelWonen).children);
  assert.equal(simulate(proef.spoor,1825).at(-1).output,simulate(presets.basis,1825).at(-1).output);
});

/* ---------- Ronde 3: besluiten JT (Maastricht, ondergrond Handelsroutes, niveaus, Twente, citaten) ---------- */
import {knooppunten} from '../../site/geschiedenis/handelslab/routes.mjs';
import {steden,activeTransport,enforcementIn,transports} from '../../site/geschiedenis/industriele-revolutie/model.mjs';

test('Elk oefenniveau heeft minstens 6 vragen',() => {
  for (const [name,lab] of Object.entries(labs)) {
    for (const level of lab.levels) assert.ok(level.tasks.length >= 6,`${name} · ${level.id}: ${level.tasks.length}`);
  }
});

test('Maastricht 1648 heeft een eigen vlak voor gedeeld bestuur',() => {
  const regio = snapshots.find(({year}) => year === 1648).regions;
  const gedeeld = regio.filter(([,,shade]) => shade === 'gedeeld');
  assert.equal(gedeeld.length,1);
  assert.deepEqual(gebiedenBij(1648,[5.69,50.85]),['Maastricht (gedeeld bestuur)']);
  assert.deepEqual(gebiedenBij(1648,[5.57,50.63]),['Prinsbisdom Luik']);
  for (const jaar of [1000,1815,1923,1993]) assert.ok(!grenzen[jaar].some(([,,shade]) => shade === 'gedeeld'),`${jaar}`);
});

// Zeeroutes blijven op zee. Gecontroleerd op het fijnste detailniveau dat het punt bevat, met de historische kust
// van het netwerk. Uitzondering: het Suezkanaal en de laatste kilometers naar een haven aan een rivier.
const {lagen} = await import('../../site/geschiedenis/tijdreislab/ondergrond.mjs');
const inVlak = (punt,vlak) => vlak.filter(ring => binnen(punt,ring)).length%2 === 1;
function opLand(punt,jaar) {
  const laag = lagen.find(({bereik:[w,s,e,n]}) => punt[0]>w && punt[0]<e && punt[1]>s && punt[1]<n);
  return laag.land.some(vlak => inVlak(punt,vlak)) && !waterIn(jaar,laag).some(vlak => inVlak(punt,vlak));
}
// Straal in graden rond een haven waarbinnen de lijn over een rivier of een grove kust (1:110m) mag lopen.
const haven = {'-0.12,51.5':0.8,'10.69,53.87':0.3,'-55.2,5.83':0.35,'3.61,51.5':0.2,'4.9,52.37':0.25,'129.9,-4.5':0.2,
  '18.4,-34':0.3,'18.65,54.35':0.1,'5.9,52.56':0.15,'106.82,-6.12':0.25,'-1.35,5.08':0.25};
const suezkanaal = ([x,y]) => x>32.2 && x<32.65 && y>29.9 && y<31.35;

test('Zeeroutes van Handelsroutes lopen niet over land',() => {
  for (const route of routes.filter(({id}) => id !== 'zijde')) {
    assert.ok(Number.isInteger(route.year),route.id);
    for (const leg of route.legs) {
      const p = leg.points;
      for (let i = 0; i < p.length-1; i++) {
        const stappen = Math.ceil(Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1])/0.02);
        for (let k = 0; k <= stappen; k++) {
          const punt = [p[i][0]+(p[i+1][0]-p[i][0])*k/stappen,p[i][1]+(p[i+1][1]-p[i][1])*k/stappen];
          if (suezkanaal(punt) || [p[0],p.at(-1)].some(q => Math.hypot(punt[0]-q[0],punt[1]-q[1]) < (haven[q.join()] ?? 0.15))) continue;
          assert.ok(!opLand(punt,route.year),`${leg.label}: punt ${punt.map(v => v.toFixed(2))} ligt op land`);
        }
      }
    }
  }
});

test('Hanze: om Hel en Bornholm heen, Kampen via de Zuiderzee, Gdańsk heeft een naam',() => {
  const hanze = routes.find(({id}) => id === 'hanze');
  const [kampen,oostzee] = hanze.legs;
  // De punt van Hel ligt bij 18,80° OL; de route komt van oostelijker binnen in de Zatoka Gdańska.
  assert.ok(oostzee.points.some(([x,y]) => x > 18.8 && y > 54.55),'route rond de punt van Hel');
  assert.ok(kampen.points.some(([x,y]) => x < 5.2 && y > 53.2),'Kampen via het Vlie');
  const namen = knooppunten(hanze.legs,kampen);
  assert.deepEqual(namen.map(({name}) => name),['Kampen','Lübeck','Gdańsk']);
  assert.deepEqual(namen.filter(({focus}) => focus).map(({name}) => name),['Kampen','Lübeck']);
});

test('Twente: late industrialisatie, spoor vanaf 1866 en een wet zonder inspectie',() => {
  const twente = {...presets.basis,transport:'road',stad:'twente'};
  const end = (settings,year) => simulate(settings,year).at(-1);
  // Afgesteld op 11.750 inwoners in 1850 (MIP Enschede, huidige gemeentegrenzen).
  assert.ok(Math.abs(end(twente,1850).population-11750) < 600,`${end(twente,1850).population}`);
  assert.equal(simulate(twente,1825).at(-1).factories,0,'geen fabrieken voor de eerste stoomspinnerij (1830)');
  assert.ok(end(twente,1840).factories*4 < end(presets.basis,1840).factories,'veel later dan de Britse stad');
  const spoor = {...twente,transport:'rail'};
  assert.equal(activeTransport(spoor,1865),transports.road);
  assert.equal(activeTransport(spoor,1870),transports.rail);
  assert.deepEqual(end(spoor,1865),end(twente,1865));
  assert.ok(end(spoor,1890).output > end(twente,1890).output);
  const wet = {...twente,law:'strict'};
  assert.equal(enforcementIn(wet,1870),0);
  assert.equal(enforcementIn(wet,1880),steden.twente.lawCap);
  assert.equal(enforcementIn(wet,1890),.9);
  const kinderen = (settings,year) => end(settings,year).children;
  assert.ok(kinderen(wet,1880) < kinderen(twente,1880) && kinderen(wet,1880) > kinderen(twente,1880)/2,'Kinderwetje: beperkt effect');
  assert.ok(kinderen(wet,1895) < kinderen(twente,1895)/5,'arbeidsinspectie: sterk effect');
  // De Britse stad is niet veranderd.
  assert.deepEqual(simulate(presets.basis,1900),simulate({...presets.basis,stad:'brits'},1900));
  assert.equal(enforcementIn({...presets.basis,law:'strict'},1835),.9);
});

test('Citaten van Coen en Equiano: hoogstens één zin, met exacte vindplaats',() => {
  const tasks = handel.levels.flatMap(level => level.tasks).filter(task => task.source?.quote);
  assert.equal(tasks.length,2);
  for (const {source:{quote}} of tasks) {
    assert.ok(quote.text.replace(/^…\s*/,'').split(/[.!?](\s|$)/).filter(part => part && part.trim()).length === 1,quote.text);
    assert.match(quote.cite,/\d{4}/);
  }
  assert.match(tasks.find(t => /Coen/.test(t.setup)).source.quote.cite,/27 december 1614.*deel I.*p\. 98/);
  assert.match(tasks.find(t => /Equiano/.test(t.setup)).source.quote.cite,/1789.*hoofdstuk 2/);
});

test('Grenzen door de tijd: oude atlaskaarten alleen bij 125, 1000, 1579 en 1648, met bron en bestaand beeld',async () => {
  const {oudeKaarten,bronregel} = await import('../../site/geschiedenis/tijdreislab/oude-kaarten.mjs');
  const {existsSync,statSync} = await import('node:fs');
  assert.deepEqual(Object.keys(oudeKaarten).map(Number),[125,1000,1579,1648]);
  for (const [jaar,kaart] of Object.entries(oudeKaarten)) {
    assert.ok(snapshots.some(({year})=>year===+jaar));
    const pad = new URL(`../../site/geschiedenis/tijdreislab/${kaart.bestand}`,import.meta.url);
    assert.ok(existsSync(pad),kaart.bestand);
    assert.ok(statSync(pad).size < 900*1024,kaart.bestand);
    assert.ok(kaart.titel && kaart.vertaling && kaart.opdracht && kaart.breed > 0 && kaart.hoog > 0);
    assert.match(bronregel(kaart),/^W\.R\. Shepherd, Historical Atlas \(192[36]\), p\. \d+(-\d+)?; scan Perry-Castañeda Library, University of Texas; publiek domein$/);
  }
});
