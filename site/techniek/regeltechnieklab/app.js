import {regelDetails} from './onderdelen.js';
import {lineair, lineaireHulp} from './lineair.js';
import {start, node, range, select, button, readings, fmt, reducedMotion, oefenReadings, metricEntries, stapTeksten} from '../mechatronica/lab.js';
import {chart} from '../mechatronica/grafiek.js';
import {defaults, initial, step, dt, rpm, flows, disturbanceAt, targetFor, targetUnit, response, frequency, margins} from './model.js';
import {processDrawing} from './procesbeeld.js';
import {modules} from './lessen.js';
import '../../gedeeld/uitleghulp.js';
import {HULP} from './uitleghulp.js';
import {koppel, simuleer, naarModel} from './oefenvragen.js';

const fields={
  kp:['Kp',0,4,.01],ki:['Ki (per s)',0,2,.005],kd:['Kd (s)',0,3,.01], ambient:['Omgevingstemperatuur',5,30,.5,'°C'],
  power:['Maximaal verwarmings- en koelvermogen',500,6000,100,'W'], loss:['Warmteverlies per kelvin',20,450,5,'W/K'],
  capacity:['Thermische massa',500,10000,100,'J/K'], hysteresis:['Hysterese (totale band)',0,5,.1,'K'],
  open:['Vaste regelactie',0,1,.01],area:['Tankoppervlak',.15,1.5,.01,'m²'], inflow:['Maximale toevoer',.01,.12,.001,'m³/s'],
  outlet:['Effectieve afvoeropening',.001,.025,.001,'m²'],maxTorque:['Maximaal motorkoppel',2,14,.1,'Nm'],
  inertia:['Traagheidsmoment',.05,1,.01,'kg·m²'],load:['Belastingskoppel vóór stap',0,8,.1,'Nm'],
  omega:['Eigenfrequentie',.2,3,.05,'rad/s'], damping:['Dempingsfactor',.05,1.8,.01],
  disturbance:['Verstoring vanaf 12 s',0,3,.1],noise:['Amplitude meetruis',0,2,.01],period:['Sampletijd',.02,2,.02,'s'],
  quant:['Kwantisatiestap',0,2,.01],filter:['Filtertijdconstante',0,3,.02,'s']
};
const plantNames=[['heat','Verwarmde ruimte'],['tank','Vloeistoftank'],['motor','Elektromotor'],['second','Tweede-ordeproces']];
const pid=['kp','ki','kd'];
const compare={p:'Open',pi:'P',pid:'PI',tuners:'P'};
const energyUnit=p=>p.plant==='second'?' index·s':' J';
function session(module,{controls,stage,meter,status,actions,plots}) {
  const p={...defaults,...module.params};
  const settings=node('div', undefined,{className:'mc-grid'});
  const knobs=node('div', undefined,{className:'mc-grid'});
  controls.append(settings,knobs);
  const drawMachine=processDrawing(stage);
  const drawDetails=regelDetails(stage);
  const output=chart(plots,'Procesrespons',[
    {key:'y',label:'Werkelijke waarde'},{key:'goal',label:'Gewenste waarde'},{key:'measure',label:'Gemeten waarde'},
    ...(compare[module.id]?[{key:'ref',label:compare[module.id]+' ter vergelijking'}]:[])
  ]);
  const actionGraph=chart(plots,'Regelactie',[
    {key:'u',label:'Actuator'},{key:'P',label:'P'},{key:'I',label:'I'},{key:'D',label:'D'},{key:'F',label:'Feedforward'}
  ],{yLabel:'Relatieve regelactie',height:140});
  const samplingGraph=module.id==='digitaal'?chart(plots,'Bemonstering van een testsinus',[
    {key:'analog',label:'Continue testsinus'},{key:'hold',label:'Vastgehouden meting'},{key:'samples',label:'Samples',dots:true}
  ],{yLabel:'Relatieve amplitude'}):null;
  let samplingFrequency=1.2;
  let s, baseline, rows, running=false, raf, last=0, elapsed=0;
  const play=button('Start',()=>running?pause():run());
  const single=button('Stap +1 s',()=>{pause(); advance(1);});
  const all=button('Simuleer tot 60 s',()=>{pause();advance(Math.max(0,60-s.t));});
  const reset=button('Herstart',()=>{pause();restart();});
  actions.append(play,single,all,reset);
  function sampling() {
    const end=4,N=1600,values=[];
    let next=0,held=0;
    for(let i=0;i<=N;i++){
      const x=end*i/N;
      const analog=Math.sin(2*Math.PI*samplingFrequency*x);
      let samples;
      if(x+1e-8>=next){
        samples=p.quant?Math.round(analog/p.quant)*p.quant:analog;
        held=samples;
        next+=p.period;
      }
      values.push({x,analog,hold:held,samples});
    }
    samplingGraph(values,[-1.5,1.5]);
    const sampleRate=1/p.period;
    const alias=Math.abs(samplingFrequency-Math.round(samplingFrequency/sampleRate)*sampleRate);
    return [['Samplefrequentie',fmt(sampleRate)+' Hz'],['Schijnfrequentie bij bemonstering',fmt(alias)+' Hz']];
  }
  function paint() {
    const unit=targetUnit[p.plant];
    drawMachine(p,s);
    drawDetails(p,s);
    output(rows);
    actionGraph(rows);
    const settled=s.t>=5 && s.t-s.lastOutside>=5;
    if (module.simple) {
      // Thermostaat-instap: alleen wat een vmbo-leerling nodig heeft, in woorden.
      readings(meter,[['Tijd',fmt(s.t)+' s'],['Gewenste temperatuur',fmt(p.target)+' °C'],['Kamertemperatuur',fmt(s.y)+' °C'],
        ['Kachel',s.u>0?'Aan':'Uit'],['Kachel gaat aan onder',fmt(p.target-p.hysteresis/2)+' °C'],['Kachel gaat uit boven',fmt(p.target+p.hysteresis/2)+' °C'],
        ['Keer geschakeld',String(s.switches)]]);
      return;
    }
    const entries=[['Tijd',fmt(s.t)+' s'],['Doel',fmt(p.target)+' '+unit],['Werkelijk',fmt(s.y)+' '+unit],
      ['Gemeten',fmt(s.measured??s.y)+' '+unit],['Regelafwijking',fmt(s.measured===null?p.target-s.y:s.error)+' '+unit],['Actuator',fmt(100*s.u,1)+'%'],
      ['Overshoot',fmt(100*s.peak,1)+'%'],['Insteltijd ±2%',settled?fmt(s.lastOutside+dt)+' s':'nog niet vastgesteld'],
      ['Energie / inzet',fmt(s.energy,1)+energyUnit(p)]];
    if (p.kind==='Aan-uit') entries.push(['Schakelingen',String(s.switches)],['Toestand',s.u===1?'Verwarmt':s.u===-1?'Koelt':'Stand-by']);
    if (p.plant==='tank') {
      const [inlet,outlet]=flows(p,s);
      entries.push(['Toevoer',fmt(inlet*1000)+' L/s'],['Afvoer',fmt(outlet*1000)+' L/s']);
    }
    if (p.plant==='heat') entries.push(['Warmtestroom actuator',fmt(s.u*p.power,0)+' W'],['Warmtestroom naar buiten',fmt(p.loss*(s.y-p.ambient),0)+' W']);
    if (p.plant==='motor') entries.push(['Motorkoppel',fmt(s.u*p.maxTorque)+' Nm'],['Lastkoppel',fmt(p.load+disturbanceAt(p,s.t))+' Nm'],
      ['Asvermogen',fmt(s.u*p.maxTorque*s.y/rpm)+' W']);
    if (module.id==='tuners') {
      const unit=targetUnit[p.plant];
      const normalizedError=s.absError/Math.max(s.t,1)/p.target;
      const limits={heat:140000,tank:7800,motor:3000,second:55};
      const checks=[normalizedError<=.18,s.peak<=.12,settled&&s.lastOutside<=45,s.energy<=limits[p.plant],
        Math.abs(s.y-p.target)/p.target<=.02];
      entries.push(['Gemiddelde |e|',fmt(s.absError/Math.max(s.t,dt))+' '+unit],['Beoordeling na 60 s',
        s.t>=60?checks.filter(Boolean).length+' / 5':'—']);
      if(s.t>=60) status.textContent=['Gemiddelde fout','overshoot','insteltijd','inzet','eindfout'].map((name,i)=>name+' '+(checks[i]?'✓':'✗')).join(' · ');
    }
    if(samplingGraph)entries.push(...sampling());
    readings(meter,entries);
  }
  function record() {
    const [P,I,D,F]=s.terms;
    rows.push({x:s.t,y:s.y,goal:p.target,measure:s.measured??s.y,u:s.u,P,I,D,F,ref:baseline?.y});
  }
  function advance(seconds) {
    const count=Math.floor(seconds/dt+1e-8);
    const cut=Math.min(count,3000-s.n);
    for(let i=0;i<cut;i++) {
      step(p,s);
      if(baseline) step({...p,kind:compare[module.id]},baseline);
      if (s.n%5===0) record();
    }
    paint();
    if(s.t>=60) pause();
  }
  let visible=false;
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;}).observe(stage);
  function frame(now) {
    if(!running)return;
    if(!visible||document.hidden||window.OefenlabAnimatie?.paused){
      last=0;
      raf=requestAnimationFrame(frame);
      return;
    }
    elapsed+=last?Math.min(.15,(now-last)/1000)*3:0;
    last=now;
    if(elapsed>=.1) {advance(.1);elapsed-=.1;}
    if(running) raf=requestAnimationFrame(frame);
  }
  function pause() {running=false;cancelAnimationFrame(raf);play.textContent='Start';}
  function run() {
    if(reducedMotion.matches)return;
    window.OefenlabAnimatie?.pause(false);
    if(s.t>=60) restart();
    running=true;last=0;elapsed=0;play.textContent='Pauzeer';raf=requestAnimationFrame(frame);
  }
  function restart() {
    s=initial(p);baseline=compare[module.id]?initial(p):null;rows=[];status.textContent='';record();paint();
  }
  function changed(key,value) {
    p[key]=value;
    if(key==='plant'){
      p.target=targetFor[value];
      p.noise=0;
      const values={heat:[.23,.035,.02],tank:[3,.4,.05],motor:[.03,.007,.01],second:[2,.5,.5]}[value];
      pid.forEach((name,i)=>p[name]=values[i]);
      buildKnobs();
    }
    if (key==='target') {pause();restart();}
    else if (!s.n || ['plant','period','kind'].includes(key)) {pause();restart();}
    else { if(s.t>=60) restart(); else paint(); }
  }
  if(module.plants) select(settings,'Proces',plantNames,p.plant,value=>changed('plant',value));
  if(module.kinds) select(settings,'Regeling',module.kinds.map(k=>[k,k]),p.kind,value=>changed('kind',value));
  if(module.id==='tuners') {
    controls.prepend(node('p','Haal na 60 s vijf doelen. Gemiddelde absolute fout ≤ 18% van het doel, overshoot ≤ 12%, laatste intrede in de ±2%-band uiterlijk op 45 s, eindfout ≤ 2% en inzet onder het procesbudget.'));
  }
  function buildKnobs() {
    knobs.replaceChildren();
    const [min,max,increment]=({heat:[10,45,.5],tank:[.1,1.3,.01],motor:[30,275,1],second:[.1,1.2,.01]})[p.plant];
    range(knobs,module.simple?'Gewenste temperatuur':'Gewenste waarde',min,max,increment,p.target,v=>changed('target',v),targetUnit[p.plant]);
    const energyLimit={heat:'140.000 J',tank:'7.800 J',motor:'3.000 J',second:'55 index·s'}[p.plant];
    if(module.id==='tuners') knobs.append(node('p','Inzetbudget: '+energyLimit));
    for (const id of module.fields) {
      const [label,min,max,increment,unit]=fields[id];
      range(knobs,module.labels?.[id]??label,min,max,increment,p[id],v=>changed(id,v),unit);
    }
    if(samplingGraph) range(knobs,'Frequentie van de testsinus',.1,10,.1,samplingFrequency,v=>{samplingFrequency=v;paint();},'Hz');
    for(const [id,label] of (module.toggles??[])) {
      const row=node('label',undefined,{className:'mc-option'});
      const check=node('input',undefined,{type:'checkbox',checked:p[id]});
      check.onchange=()=>changed(id,check.checked);
      row.append(check,node('span',label));knobs.append(row);
    }
  }
  buildKnobs();
  restart();
  reducedMotion.addEventListener('change',event=>{if(event.matches)pause();});
  // Oefenen op het model: teken de situatie van de vraag; zonder vraag weer de eigen simulatie.
  let oefenBeeldActief=false;
  function oefenBeeld(ov){
    if(!ov){if(oefenBeeldActief){oefenBeeldActief=false;paint();}return;}
    oefenBeeldActief=true;pause();
    const pp=naarModel(module,ov.params), r=simuleer(pp);
    drawMachine(pp,r.s);drawDetails(pp,r.s,true);output(r.rows);actionGraph(r.rows);
    status.textContent='';
    oefenReadings(meter,metricEntries(module,ov.params,ov.t),ov.dek,ov.markeer);
  }
  return {pause,redraw:paint,oefenBeeld,mode(tab){if(tab!=='vrij')pause();},explain(i){
    if (!s.n) status.textContent=i===0?'Het proces staat in de uitgangstoestand.':'Gebruik Stap +1 s om het effect te bekijken.';
  }};
}

function stepResponse(module,{controls,stage,meter}) {
  let p={order:'2',tau:4,omega:.8,damping:.37,delay:0};
  const output=chart(stage,'Staprespons van nul naar één',[
    {key:'y',label:'Respons'},{key:'goal',label:'Eindwaarde'},{key:'band',label:'63,2%'}
  ],{height:310,yLabel:'Genormaliseerde uitgang'});
  function draw() {
    const end=p.delay+(p.order==='1'?7*p.tau:p.damping<=0?6/p.omega:Math.min(180,8/Math.min(p.damping,1/p.damping)/p.omega));
    const data=Array.from({length:501},(_,i)=>{const x=end*i/500;return {x,y:response(x,p),goal:1,band:p.order==='1'?.63212:NaN};});
    const last=data.findLastIndex(row=>Math.abs(row.y-1)>.02);
    output(data);
    readings(meter,[['Model',p.order+'e orde'],['Vertraging',fmt(p.delay)+' s'],
      ['Overshoot',p.order==='2'&&p.damping<=0?'geen stationair eindgedrag':fmt(100*(p.order==='2'&&p.damping<1?Math.exp(-Math.PI*p.damping/Math.sqrt(1-p.damping**2)):0),1)+'%'],
      ['Stabiliteit',p.order==='1'||p.damping>0?'Uitdovend':p.damping===0?'Blijvende trilling':'Toenemende trilling'],
      ['Insteltijd ±2%',last<data.length-1?fmt(data[last+1]?.x??0)+' s':'buiten grafiek'],
      [p.order==='1'?'63,2% op':'Eigenfrequentie',p.order==='1'?fmt(p.delay+p.tau)+' s':fmt(p.omega)+' rad/s']]);
  }
  select(controls,'Systeemorde',[['1','Eerste orde'],['2','Tweede orde']],p.order,v=>{p.order=v;draw();});
  for(const [key,label,a,b,inc] of [['tau','Tijdconstante (s)',.5,12,.1],['omega','Eigenfrequentie (rad/s)',.2,3,.05],['damping','Dempingsfactor',-.45,1.8,.01],['delay','Dode tijd (s)',0,10,.1]])
    range(controls,label,a,b,inc,p[key],v=>{p[key]=v;draw();});
  draw();
  return {redraw:draw,oefenBeeld:oefenVoor(module,meter,()=>p,v=>{p=v;},draw,params=>({...params,order:params.order==='Eerste orde'?'1':'2'}))};
}
// Teken met de waarden van de oefenvraag en zet daarna de eigen instellingen terug.
function oefenVoor(module,meter,lees,zet,draw,omzet){
  let eigen=null;
  return ov=>{
    if(!ov){if(eigen){zet(eigen);eigen=null;draw();}return;}
    eigen??=lees();
    zet({...eigen,...omzet(ov.params)});draw();zet({...eigen,...omzet(ov.params)});
    oefenReadings(meter,metricEntries(module,ov.params,ov.t),ov.dek,ov.markeer);
  };
}
function bode(module,{controls,stage,meter}) {
  let p={gain:3,tau:1.5,delay:.35,w:1.2};
  const amp=chart(stage,'Bode amplitude',[{key:'db',label:'Open-lusversterking'},{key:'zero',label:'0 dB'}],{yLabel:'dB',xLabel:'ω (rad/s)',log:true});
  const phase=chart(stage,'Bode fase',[{key:'deg',label:'Fase'},{key:'cross',label:'−180°'}],{yLabel:'graden',xLabel:'ω (rad/s)',log:true});
  const sin=chart(stage,'Sinus in stationaire toestand',[{key:'in',label:'Ingang'},{key:'out',label:'Uitgang'}]);
  function draw(){
    const data=Array.from({length:241},(_,i)=>{const x=10**(-2+i*3.4/240);const f=frequency(x,p);
      return {x,db:f.db,deg:f.degrees,zero:0,cross:-180};});
    amp(data,undefined,p.w);phase(data,undefined,p.w);
    const f=frequency(p.w,p), m=margins(p);
    sin(Array.from({length:241},(_,i)=>{const x=i*4*Math.PI/(240*p.w);return {x,in:Math.sin(p.w*x),out:f.gain*Math.sin(p.w*x+f.phase)};}));
    readings(meter,[['Frequentie',fmt(p.w)+' rad/s'],['Amplitudeverhouding',fmt(f.gain)],['Faseverschil',fmt(f.degrees,1)+'°'],
      ['Fasemarge',m.phase===null?'geen 0 dB-kruising':fmt(m.phase,1)+'°'],['Versterkingsmarge',Number.isFinite(m.gain)?fmt(m.gain,1)+' dB':'∞']]);
  }
  for(const [key,label,a,b,inc] of [['w','Ingangsfrequentie (rad/s)',.05,20,.05],['tau','Grootste tijdconstante (s)',.15,5,.05],
    ['gain','Lusversterking',.1,12,.1],['delay','Dode tijd (s)',0,1.5,.01]])
    range(controls,label,a,b,inc,p[key],v=>{p[key]=v;draw();});
  draw();
  return {redraw:draw,oefenBeeld:oefenVoor(module,meter,()=>p,v=>{p=v;},draw,params=>params)};
}
stapTeksten({
  kijk:['Benoem de delen van de regelkring en lees de grafiek.','Welk deel van de kamer is de sensor?','Kijk en benoem'],
  voorspel:['Je verandert één instelling. Voorspel wat een meetwaarde na 60 s doet. Daarna test het model je voorspelling.','De schakelband wordt breder. Wat doet het aantal keer schakelen?'],
  stel:['Zet een schuif zo dat de meting op het doel komt.','Zet de schakelband zo dat de kachel ongeveer 8 keer schakelt.'],
  reken:['Kies de formule, vul de waarden in en reken uit.','Bij welke temperatuur gaat de kachel aan?'],
  mix:['Alle soorten vragen van dit onderdeel gemengd.','Benoem, voorspel, stel in en reken.']
});
start([...modules.map(lesson=>{
  const module=koppel({...lesson});
  module.mount=ctx=>module.id==='staprespons'?stepResponse(module,ctx):module.id==='bode'?bode(module,ctx):session(module,ctx);
  return module;
}), ...lineair],{hulp:{...HULP,...lineaireHulp}});
