import {elektronica, elektronicaHulp} from './elektronica.js';
import {start, node, select, button, readings, fmt, reducedMotion, oefenReadings} from '../mechatronica/lab.js';
import {chart} from '../mechatronica/grafiek.js';
import {investigation,measure,compatible,diagnose,repair,quality} from '../mechatronica/diagnose.js';
import {machine, ladderDrawing} from './beeld.js';
import {vibrations} from './scenario-model.js';
import {systems} from './scenarios.js';
import '../../gedeeld/uitleghulp.js';
import {HULP} from './uitleghulp.js';
import {oefenvragenVoor, storingStappen, waarde} from './oefenvragen.js';

storingStappen();

const labels=['Basis','Gevorderd','Verdieping'];
const textValue=(value,point)=>(typeof value==='number'?fmt(value):value)+(point.unit?' '+point.unit:'');
const details=(summary,body)=>{
  const box=node('details');
  box.append(node('summary',summary),body);
  return box;
};
function mount(system,{controls,stage,meter,status,actions,plots}){
  let mode='vrij',level=0,elapsed=0,playing=false,animationFrame,lastTime=0,thermal=false;
  // Vrij proberen: zelf een storing inbouwen (of geen) en meten, zonder score.
  const normaal={...system.cases[0],id:'normaal',cause:'Geen storing',complaint:'De installatie werkt normaal.',values:{...system.normal},evidence:[],animation:{harmonics:system.harmonics}};
  const attempts={vrij:investigation(system,normaal),oefen:investigation(system,system.cases[0])};
  let active=attempts.vrij, storedPoint={}, storedMode={}, lastMeasurement={};
  const ladder=system.id==='plc'?ladderDrawing(stage):null;
  let scope,spectrum;
  const drawMachine=machine(stage,location=>{
    const point=system.points.find(p=>p.location===location);
    if(!point || !pointField)return;
    pointField.value=point.id;
    storedPoint[mode]=point.id;
    status.textContent='Meetlocatie '+(location+1)+' gekozen. Kies het gewenste meetpunt en de meetstand.';
    pointField.focus();
  });
  const resultCard=node('div',undefined,{className:'mc-instrument'});
  if(system.id==='trillingen'){
    scope=chart(plots,'Trilling als tijdsignaal',[{key:'y',label:'Trillingssnelheid'}],{yLabel:'mm/s',height:148});
    spectrum=chart(plots,'Frequentiespectrum',[{key:'a',label:'Amplitude'}],{xLabel:'Frequentie (Hz)',yLabel:'mm/s piek',height:154});
  }
  actions.append(button('Testcyclus',play),button('Stap +0,5 s',()=>{pause();elapsed=Math.min(9,elapsed+.5);draw();}),button('Pauzeer',pause));
  let pointField, instrument;
  function resetCase(id){
    const c=id==='normaal'?normaal:system.cases.find(item=>item.id===id);
    attempts[mode]=investigation(system,c);
    active=attempts[mode];lastMeasurement[mode]=null;status.textContent='';elapsed=0;thermal=false;
    pause();render();draw();clearCharts();
  }
  function draw(){
    const values=active.repaired?active.current.normal:active.current.values;
    // In Vrij proberen bouwt de leerling de storing zelf in; dan mag het beeld hem laten zien. In Oefenen pas na de meting.
    drawMachine(system,values,elapsed,active,thermal,mode!=='oefen');
    if(ladder)ladder(new Map(active.history.filter(entry=>!active.repaired||entry.after).map(entry=>[entry.id,entry.value])));
  }
  function animate(now){
    if(!playing)return;
    if(lastTime&&now-lastTime<70){animationFrame=requestAnimationFrame(animate);return;}
    elapsed=Math.min(9,elapsed+(lastTime?Math.min(.2,(now-lastTime)/1000):0));
    lastTime=now;draw();
    if(elapsed<9)animationFrame=requestAnimationFrame(animate);else pause();
  }
  function clearCharts(){
    if(!scope)return;
    scope([{x:0,y:0},{x:1,y:0}]);
    spectrum([{x:0,a:0},{x:160,a:0}]);
  }
  function play(){
    pause();elapsed=0;draw();
    if(reducedMotion.matches){status.textContent='Gebruik Stap +0,5 s om de test in stappen te bekijken.';return;}
    playing=true;lastTime=0;animationFrame=requestAnimationFrame(animate);
  }
  function pause(){playing=false;cancelAnimationFrame(animationFrame);}
  reducedMotion.addEventListener('change',e=>{if(e.matches)pause();});
  function read(){
    const point=system.points.find(p=>p.id===pointField.value);
    const result=measure(active,point.id,instrument.value);
    if(!result.valid){status.textContent=result.message;update();return;}
    lastMeasurement[mode]={point,result};
    if(system.id==='thermografie'&&point.mode==='Thermografie'){thermal=true;draw();}
    if(ladder)draw();
    if(system.id==='trillingen'&&['Spectrum','Trilling'].includes(point.mode)){
      const sample=vibrations(active.repaired?system.harmonics:active.current.animation.harmonics);
      scope(sample.rows);spectrum(sample.spectrum);
      plots.parentElement.open=true;
    }
    status.textContent=point.label+': '+textValue(result.value,point)+'.'+(active.verified?' Herstel bevestigd met een herhaalmeting.':'');
    update();draw();
  }
  let table,score,repairButton,checkButton;
  const diagnosisChoice=()=>active.system.cases.find(c=>c.id===proposal.value);
  let proposal;
  function update(){
    const last=lastMeasurement[mode];
    resultCard.replaceChildren(node('strong',last?textValue(last.result.value,last.point):'—'),
      node('span',last?last.point.label:'Virtueel meetinstrument'),
      node('small',last?'Normale referentie: '+textValue(last.result.reference,last.point):'Voer een meting uit.'));
    const rows=[['Meetpunt','Meting','Normaal',mode==='vrij'?'Ingebouwde storing':'Toestand']];
    for(const entry of active.history.slice().reverse()){
      const point=system.points.find(p=>p.id===entry.id);
      rows.push([point.label,textValue(entry.value,point),textValue(active.current.normal[point.id],point),entry.after?'Na herstel':mode==='vrij'?active.current.cause:'Voor herstel']);
    }
    table?.replaceChildren(...rows.map((row,i)=>{
      const tr=node('tr');
      for(const value of row)tr.append(node(i===0?'th':'td',value,i===0?{scope:'col'}:{}));
      return tr;
    }));
    if(repairButton){
      repairButton.hidden=!active.diagnosed||active.repaired;
      repairButton.textContent=active.diagnosed?active.current.repair:'Virtueel herstellen';
    }
    if(checkButton)checkButton.disabled=active.diagnosed;
    const review=quality(active);
    score?.replaceChildren(...review.map(([name,ok])=>node('li',(ok?'✓ ':'○ ')+name)));
    // Vrij proberen heeft geen score (LABSTIJL §6): daar alleen het aantal metingen.
    readings(meter,mode==='oefen'?[['Metingen',String(active.measurements)],['Onnodige handelingen',String(active.unnecessary)],
      ['Onjuiste diagnoses',String(active.wrong)],['Onderzoeksmethode',review.filter(([,ok])=>ok).length+' / '+review.length]]
      :[['Metingen',String(active.measurements)]]);
  }
  function renderVrij(){
    controls.replaceChildren();
    const current=active.current;
    select(controls,'Bouw een storing in',[['normaal','Geen storing (alles werkt)'],...system.cases.slice().sort((a,b)=>a.cause.localeCompare(b.cause,'nl')).map(c=>[c.id,c.cause])],current.id,resetCase);
    controls.append(node('p',current.id==='normaal'?'Meet hoe de installatie werkt als alles goed is. Bouw daarna een storing in en kijk welke metingen veranderen.':
      'Klacht bij deze storing: '+current.complaint+' Meet op verschillende plekken. Welke meting verandert, en welke niet?',{className:'prompt'}));
    const rack=node('fieldset');
    rack.append(node('legend','Virtueel meten'));
    const locations=node('div',undefined,{className:'mc-grid'});
    const modes=[...new Set(system.points.map(p=>p.mode))].sort();
    pointField=select(locations,'Meetpunt',system.points.map(p=>[p.id,(p.location+1)+'. '+p.label]),storedPoint[mode]??system.points[0].id,value=>{storedPoint[mode]=value;});
    instrument=select(locations,'Meetstand',modes.map(m=>[m,m]),storedMode[mode]??modes[0],value=>{storedMode[mode]=value;});
    rack.append(locations,resultCard,button('Meet',read,true));controls.append(rack);
    const history=node('div',undefined,{className:'mc-table',tabIndex:0,ariaLabel:'Meetlogboek'});
    table=node('table');history.append(table);
    const historyDetails=details('Meetlogboek',history);
    historyDetails.open=true;controls.append(historyDetails);
    if(current.id!=='normaal')controls.append(button('Haal de storing weg',()=>resetCase('normaal')));
    repairButton=null;checkButton=null;score=null;
    update();
  }
  function render(){
    if(mode==='vrij')return renderVrij();
    controls.replaceChildren();
    const current=active.current;
    const cases=system.cases.map((c,i)=>[c.id,'Casus '+(i+1)+' · '+labels[c.difficulty]]);
    if(mode==='oefen')cases.sort((a,b)=>Math.abs(system.cases.find(c=>c.id===a[0]).difficulty-level)-Math.abs(system.cases.find(c=>c.id===b[0]).difficulty-level));
    select(controls,mode==='oefen'?'Kies een onderzoeksopdracht':'Kies een storing',cases,current.id,resetCase);
    controls.append(node('p',current.complaint,{className:'prompt'}));
    if(mode==='oefen')controls.append(node('p',level===0?'Begin bij de klacht en noteer een vermoeden. Meet daarna vanaf de voedings- of proceskant.':level===1?'Vergelijk twee verklaringen. Kies een meting die ze van elkaar onderscheidt.':'Kies een efficiënt meetpad. Onderbouw een uitsluiting en controleer het herstel met dezelfde soort meting.'));
    const hypotheses=node('div',undefined,{className:'mc-grid'});
    const sorted=system.cases.slice().sort((a,b)=>a.cause.localeCompare(b.cause,'nl'));
    const options=sorted.map(item=>[item.id,item.cause]);
    proposal=select(hypotheses,'Hypothese of diagnose',options,active.choice??'',value=>{active.choice=value;});
    proposal.prepend(new Option('Kies een oorzaak','',!active.choice,!active.choice));
    hypotheses.append(button('Noteer hypothese',()=>{
      if(!proposal.value){status.textContent='Kies eerst een hypothese.';return;}
      active.hypothesis.add(proposal.value);
      status.textContent='Genoteerd: '+diagnosisChoice().cause+'.';
      update();
    }),button('Sluit uit met meetbewijs',()=>{
      const candidate=diagnosisChoice();
      if(!candidate){status.textContent='Kies eerst een hypothese.';return;}
      if(compatible(active,candidate)){status.textContent='Je metingen sluiten deze verklaring nog niet uit.';return;}
      active.excluded.add(proposal.value);status.textContent='Uitgesloten op grond van je metingen: '+candidate.cause+'.';
      update();
    }));
    controls.append(hypotheses);
    const rack=node('fieldset');
    rack.append(node('legend','Virtueel meten'));
    const locations=node('div',undefined,{className:'mc-grid'});
    const modes=[...new Set(system.points.map(p=>p.mode))].sort();
    pointField=select(locations,'Meetpunt',system.points.map(p=>[p.id,(p.location+1)+'. '+p.label]),storedPoint[mode]??system.points[0].id,
      value=>{storedPoint[mode]=value;});
    instrument=select(locations,'Meetstand',modes.map(m=>[m,m]),storedMode[mode]??modes[0],value=>{storedMode[mode]=value;});
    rack.append(locations,resultCard,button('Meet',read,true));controls.append(rack);
    const history=node('div',undefined,{className:'mc-table',tabIndex:0,ariaLabel:'Meetlogboek'});
    table=node('table');history.append(table);
    const historyDetails=details('Meetlogboek',history);
    historyDetails.open=true;controls.append(historyDetails);
    const row=node('div',undefined,{className:'mc-actions'});
    checkButton=button('Controleer diagnose',()=>{
      if(!proposal.value){status.textContent='Kies eerst een diagnose.';return;}
      const result=diagnose(active,proposal.value);
      status.textContent=(result.ok?'Diagnose klopt. ':'')+result.message;update();
    },true);
    repairButton=button('Virtueel herstellen',()=>{
      if(repair(active)){
        lastMeasurement[mode]=null;clearCharts();status.textContent='Herstel uitgevoerd. Herhaal een meting die vóór het herstel afweek.';
        elapsed=0;thermal=false;draw();update();
      }
    });
    row.append(checkButton,repairButton);
    controls.append(row);
    score=null;
    if(mode==='oefen'){
      score=node('ul');
      controls.append(details('Beoordeling onderzoeksmethode',score));
    }
    update();
  }
  const ladderHelp=system.id==='plc'?' In het normale contactplan sturen Start, Afscherming, Product en Lucht samen een inschakelvertraging van 0,8 s. Het klaarbit T0 schakelt Q0.0.':'';
  // Oefenen op het model: teken de casus van de vraag met de metingen die erbij horen.
  let oefenActief=false;
  function oefenBeeld(ov){
    if(!ov){if(oefenActief){oefenActief=false;draw();update();}return;}
    oefenActief=true;pause();
    const c=system.cases.find(k=>k.id===ov.params.casus);
    const hersteld=!c||ov.params.hersteld;
    const values=hersteld?system.normal:c.values;
    const state={repaired:hersteld,current:c??normaal,history:ov.dek?[]:(ov.params.meet??[]).map(id=>({id,value:values[id],after:hersteld}))};
    drawMachine(system,values,0,state,false);
    if(ladder)ladder(new Map((ov.params.meet??[]).map(id=>[id,values[id]])));
    const punten=(ov.params.meet??[]).map(id=>system.points.find(p=>p.id===id));
    resultCard.replaceChildren(node('strong','—'),node('span','Virtueel meetinstrument'),node('small','In Oefenen staan de metingen bij de vraag.'));
    status.textContent='';
    oefenReadings(meter,punten.map(p=>[p.label,waarde(values[p.id],p)+(hersteld?'':' · normaal '+waarde(system.normal[p.id],p))]),ov.dek,ov.markeer);
  }
  return {practice:true,pause,redraw:draw,oefenBeeld,
    mode(tab,newLevel){
      mode=tab;level=newLevel;active=attempts[mode]??attempts.vrij;
      thermal=lastMeasurement[mode]?.point.mode==='Thermografie';
      if(tab!=='uitleg') {status.textContent='';render();}
      if(scope){
        const border=lastMeasurement[mode]?.point.mode;
        const hasSpectrum=border==='Spectrum'||border==='Trilling';
        if(hasSpectrum){
          const sample=vibrations(active.repaired?system.harmonics:active.current.animation.harmonics);
          scope(sample.rows);spectrum(sample.spectrum);
        }else clearCharts();
      }
    },
    explain(i){
      status.textContent=i===0?'Genummerde knoppen openen een meetlocatie.'+ladderHelp:i===1?'De normale referentie verschijnt bij elke geldige meting.':'Herhaal na herstel een meting waarmee je de storing kon aantonen.';
    }
  };
}
start([...systems.map(system=>({
  ...system,...oefenvragenVoor(system),practiceTitle:'Open onderzoek: zoek zelf de storing (met beoordeling van je methode)',
  mount:ctx=>mount(system,ctx),action:'Bouw een storing in en meet',
  stapIds:['diag-volg','diag-hypothese','diag-toets'], // bij elke installatie dezelfde drie stappen
  steps:[
    ['Volg de installatie',system.summary+' Begin bij de klacht en bepaal welke onderdelen normaal samenwerken.'],
    ['Leg hypotheses naast elkaar','Meet eerst bij een punt dat twee mogelijke oorzaken verschillend zou laten reageren. Vergelijk met de normale referentie. Noteer een hypothese en sluit een alternatief uit zodra je meetbewijs hebt.'],
    ['Toets je diagnose','Kies een oorzaak en controleer het bewijs. Voer de virtuele herstelactie uit. Meet daarna op een punt waar de storing eerder zichtbaar was.']
  ]
})), elektronica],{hulp:{...HULP,...elektronicaHulp}});
