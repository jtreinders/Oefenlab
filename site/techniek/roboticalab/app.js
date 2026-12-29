import {visie, visieHulp} from './visie.js';
import {inversePose, orientation} from './model.js';
import {homingLesson, homingHulp} from './homing.js';
import {start,node,range,select,button,fmt,readings,svg,reducedMotion,oefenReadings,metricEntries,stapTeksten} from '../mechatronica/lab.js';
import {chart} from '../mechatronica/grafiek.js';
import {forward,inverse,lengths,limits,home,types,trajectory,tools,objects,grip,dist,rad} from './model.js';
import {robotViewer} from './beeld.js';
import {stations,parse,execute,poseAt,tasks,sensorActive} from './programma.js';
import {modules} from './lessen.js';
import {grijperbeeld} from './grijperbeeld.js';
import '../../gedeeld/uitleghulp.js';
import {HULP} from './uitleghulp.js';
import {koppel,stand} from './oefenvragen.js';

const axes=types.six.axes;
const scenario=[[.88,-.39,.46],[.72,-.03,.86],[.88,.36,.46]];
const normalPath=[[.83,-.31,.45],[.64,0,.91],[.74,.35,.55]];
const hand=xy=>xy.map(n=>fmt(n)).join(' / ');
function loop(draw){
  let tick=0,last=0,frame,callback,span=0,playing=false;
  const stop=()=>{playing=false;cancelAnimationFrame(frame);last=0;};
  const go=now=>{
    if(!playing)return;
    if(last && now-last < 80){frame=requestAnimationFrame(go);return;}
    tick=Math.min(span,tick+(last?Math.min(.2,(now-last)/1000):0));
    last=now;draw(callback(tick));
    if(tick<span)frame=requestAnimationFrame(go);else stop();
  };
  reducedMotion.addEventListener('change',e=>{if(e.matches)stop();});
  return {play(data,time){stop();callback=data;span=time;tick=0;
    if(reducedMotion.matches){draw(data(0));return;}
    playing=true;frame=requestAnimationFrame(go);
  },stop};
}
function lab(module,{controls,stage,meter,status,actions,plots}){
  // In Oefenen bepaalt de moeilijkheid welke meetwaarden je ziet, daarbuiten de knop 'Alle meetwaarden'.
  let basis=true, alleMetingen=false, werkvorm='vrij';
  let q=[...home], type='six',tool='parallel',closed=false,camera='iso',reach=false,target,path,blockedPath,part,hit;
  const cell=module.id==='robotcel';
  let celInBeeld=false; // Oefenen: de pak-en-plaatsmissie toont werktafel en opslagbak
  let view, axisKey;
  const planar=module.id==='direct';
  let side=planar, picture, projection, updateJointControls;
  const body=node('div');
  const spatial=node('div');
  body.append(spatial);stage.append(body);
  const position=()=>forward(q).tcp;
  function paint(extra=[]){
    if(axisKey)axisKey.hidden=side;
    body.classList.toggle('mc-planar',side);
    if(side){
      if(!picture)picture=svg(body,'Tweedimensionale zijprojectie met gewrichtshoeken','0 0 640 400');
      picture.hidden=false;picture.style.display='block';
      spatial.hidden=true;
      const frame=forward(q);
      const points=frame.points.map(([x,y,z])=>[194+(x*Math.cos(q[0]*rad)+y*Math.sin(q[0]*rad))*228,349-z*228]);
      picture.innerHTML=`<rect width="640" height="400" fill="#ecf3f8"/><g stroke="#c5d5e0">${Array.from({length:10},(_,i)=>`<path d="M66 ${34+i*35}H615 M${66+i*59} 34V350"/>`).join('')}</g>
        <path d="M100 349H581m0 0-12-5m12 5-12 5M194 363V42m0 0-5 12m5-12 5 12" fill="none" stroke="#455d70" stroke-width="2"/>
        <path d="M${points.join('L')}" fill="none" stroke="#8f4e20" stroke-linejoin="round" stroke-width="33"/>
        <path d="M${points.join('L')}" fill="none" stroke="#f4a13b" stroke-linejoin="round" stroke-width="27"/>
        ${points.slice(1).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===2?9:15}" fill="#b9c9d6" stroke="#455e6e" stroke-width="3"/>`).join('')}
        <g fill="#20354b" font-family="sans-serif" font-size="16"><text x="588" y="350">X</text><text x="199" y="41">Z</text><text x="20" y="24">Zijaanzicht in het vlak van de arm</text><text x="204" y="338">O</text>
        <text x="47" y="268">Schouder ${fmt(q[1])}°</text><text x="49" y="295">Elleboog ${fmt(q[2])}°</text>
        <text x="${Math.min(570,points[3][0]+15)}" y="${points[3][1]-8}">TCP</text></g>`;
    }else{
      if(picture){
        picture.hidden=true;picture.style.display='none';
      }
      spatial.hidden=false;
      view??=robotViewer(spatial);
      view({q,type,tool,closed,camera,target,path,blockedPath,cell:cell||celInBeeld,reach,part,hit});
    }
    const {tcp,rotation}=forward(q);
    const rows=['six','cobot'].includes(type)&&basis?[
      ['Hoogte grijper',fmt(tcp[2]*100,0)+' cm'],['Afstand tot de voet',fmt(Math.hypot(tcp[0],tcp[1])*100,0)+' cm'],
      ['Gewrichtshoeken',hand(q.slice(0,3))+'°']
    ]:['six','cobot'].includes(type)?[
      ['TCP X / Y / Z',hand(tcp)+' m'],['Gewrichtshoeken',hand(q)+'°'],
      ['Segmenten',hand(lengths)+' m'],['Gereedschapsas X',hand(rotation.map(row=>row[0]))],
      ['Gereedschapsas Y',hand(rotation.map(row=>row[1]))],['Gereedschapsas Z',hand(rotation.map(row=>row[2]))]
    ]:[['Aandrijving',types[type].drive],['Vrijheidsgraden',String(types[type].axes.length)]];
    meerKnop.hidden=werkvorm==='oefen'||!['six','cobot'].includes(type);
    readings(meter,[...rows,...extra]);
  }
  const sensorReadings=()=>cell?[['Virtuele fotosensor',dist(position(),scenario[0])<.075?'Positie bezet':'Positie vrij']]:[];
  const motion=loop(frame=>{
    q=frame.q;hit=frame.hit;
    if(frame.part){closed=frame.closed;part=frame.part==='gedragen'?position():stations[frame.part];}
    paint([['Afspeeltijd',fmt(frame.x??frame.seconds??0)+' s'],...sensorReadings(),...(frame.teller===undefined?[]:[['Teller',String(frame.teller)],['Sensor',sensorActive(q,frame.part)?'Actief':'Vrij']])]);
  });
  const meerKnop=button('Alle meetwaarden',()=>{
    alleMetingen=basis;basis=!alleMetingen;
    meerKnop.setAttribute('aria-pressed',String(alleMetingen));
    paint();
  });
  meerKnop.setAttribute('aria-pressed','false');
  const zetMetingen=(tab,level)=>{werkvorm=tab;basis=tab==='oefen'?level===0:!alleMetingen;};
  const panels=node('div',undefined,{className:'mc-grid'});
  const viewControls=node('div',undefined,{className:'mc-grid'});
  actions.append(viewControls,meerKnop);
  axisKey=node('p','3D-assen: X rood, Y groen, Z blauw.',{className:'mc-note'});
  actions.after(axisKey);
  select(viewControls,'Camera',[['iso','Schuin'],['front','Voor'],['right','Rechts'],['top','Boven']],camera,v=>{camera=v;paint();});
  if(planar)projection=select(viewControls,'Projectie',[['2d','2D zijvlak'],['3d','3D werkruimte']],'2d',v=>{side=v==='2d';});

  if(module.id==='typen'||module.id==='bedienen'||planar){
    if(module.id==='typen'){
      select(controls,'Robottype',Object.entries(types).map(([id,t])=>[id,t.name]),type,v=>{type=v;q=['six','cobot'].includes(type)?[...home]:[25,-24,0,20];joints();paint();});
      const toggle=button('Toon werkbereik',()=>{reach=!reach;toggle.setAttribute('aria-pressed',reach);toggle.textContent=reach?'Verberg werkbereik':'Toon werkbereik';paint();});
      controls.append(toggle);
    }
    controls.append(panels);
    const name=node('p','');
    controls.append(name);
    function joints() {
      panels.replaceChildren();
      const names=types[type].axes;
      name.textContent=types[type].drive+' · '+names.length+' vrijheidsgraden. '+types[type].range+'.';
      for(const [i,label] of names.entries()){
        if(planar&&side&&i!==1&&i!==2)continue;
        const rotary=['six','cobot'].includes(type);
        const [min,max]=rotary?limits[i]:[-100,100];
        range(panels,label,min,max,1,q[i],v=>{q[i]=v;paint();},rotary?'°':'%');
      }
    }
    updateJointControls=joints;
    if(planar)projection.addEventListener('change',()=>{if(side)q[0]=0;joints();paint();});
    if(planar)q[0]=0;
    joints();
    if(module.id==='bedienen')controls.append(button('Open / sluit grijper',()=>{closed=!closed;status.textContent=closed?'Grijper dicht':'Grijper open';paint();}));
  }
  if(module.id==='inverse'){
    target=[.81,-.22,.68];
    const results=node('div');
    const angles=[0,0,0];
    const wristSettings=node('div',undefined,{className:'mc-grid',hidden:true});
    let pose=false;
    controls.append(panels,wristSettings,results);
    const calculate=()=>{
      const result=pose ? inversePose(target,orientation(...angles)) : inverse(target);
      results.replaceChildren();
      for(const {q:solution,label} of result.solutions)
        results.append(button(label,()=>{q=solution;paint();}));
      status.textContent=result.reason || (result.singular?'Singulariteit: een kleine TCP-beweging kan veel gewrichtsbeweging vragen.':result.solutions.length+' oplossing(en) binnen de gewrichtslimieten.');
      paint();
    };
    pointInputs(panels,target,calculate);
    select(panels,'Los op voor',[['point','Alleen positie'],['pose','Positie en gereedschapsoriëntatie']],'point',v=>{
      pose=v==='pose'; wristSettings.hidden=!pose; calculate();
    });
    for (const [i,label] of ['Rol om X','Knik om Y','Gier om Z'].entries())
      range(wristSettings,label,-180,180,1,angles[i],v=>{angles[i]=v;calculate();},'°');
    calculate();
  }
  if(module.id==='traject'||cell){
    const [beginning,suggested,end]=(cell?scenario:normalPath).map(p=>[...p]);
    const waypoints=[];
    const options={space:'cart',shape:'straight',seconds:4,ease:true,cell,configuration:0};
    let frames=[];
    const positionChart=chart(plots,'Gereedschapspunt',[{key:'a',label:'X'},{key:'b',label:'Y'},{key:'c',label:'Z'}],{yLabel:'Positie (m)'});
    const velocityChart=chart(plots,'Baansnelheid',[{key:'speed',label:'Snelheid'}],{yLabel:'m/s',height:122});
    const accelerationChart=chart(plots,'Baanversnelling',[{key:'acceleration',label:'Versnelling'}],{yLabel:'m/s²',height:122});
    for(const [key,label,values] of [
      ['space','Interpolatie',[['cart','Cartesische ruimte'],['joint','Gewrichtsruimte']]],
      ['shape','Vorm bij tussenpunt',[['straight','Rechte deelstukken'],['curve','Gebogen Bézier-baan']]],
      ['configuration','Elleboogstand',[['0','Eerste beschikbare'],['1','Tweede beschikbare'],['2','Derde indien mogelijk'],['3','Vierde indien mogelijk']]],
      ['ease','Snelheidsprofiel',[['true','Vloeiend optrekken en afremmen'],['false','Lineaire tijdsverdeling']]]
    ]) select(panels,label,values,String(options[key]),v=>{options[key]=key==='ease'?v==='true':key==='configuration'?+v:v;calculate();});
    range(panels,'Bewegingstijd',1,12,.1,options.seconds,v=>{options.seconds=v;calculate();},'s');
    const editors=node('div',undefined,{className:'mc-grid'});
    controls.append(panels);
    controls.append(editors);
    const add=button('Tussenpunt toevoegen',()=>{
      if(waypoints.length>=4)return;
      waypoints.push(waypoints.length===0?[...suggested]:[...waypoints.at(-1)]);
      buildPoints();calculate();
      editors.querySelectorAll('fieldset')[waypoints.length]?.querySelector('input').focus();
    });
    controls.append(add);
    function buildPoints(){
      editors.replaceChildren();
      const points=[beginning,...waypoints,end];
      points.forEach((point,i)=>{
        const set=node('fieldset');
        set.append(node('legend',i===0?'Beginpunt':i===points.length-1?'Eindpunt':'Tussenpunt '+i));
        pointInputs(set,point,calculate);
        if(i>0&&i<points.length-1) set.append(button('Verwijder tussenpunt '+i,()=>{
          waypoints.splice(i-1,1);buildPoints();calculate();add.focus();
        }));
        editors.append(set);
      });
      add.disabled=waypoints.length>=4;
    }
    const player=node('div',undefined,{className:'mc-actions'});
    const play=button('Speel traject af',()=>{
      if(!frames.length)return;
      if(reducedMotion.matches){
        status.textContent='Verminderde beweging is actief. Gebruik de tijdschuif om het traject te volgen.';
        return;
      }
      motion.play(t=>frames[Math.min(frames.length-1,Math.floor(t/options.seconds*(frames.length-1)))],options.seconds);
    },true);
    player.append(play,button('Pauzeer',()=>motion.stop()));controls.append(player);
    const scrub=range(controls,'Positie in traject',0,100,1,0,v=>{
      motion.stop();
      if(!frames.length)return;
      const frame=frames[Math.round(v/100*(frames.length-1))];
      q=frame.q;paint([['Tijd',fmt(frame.x)+' s'],['Baansnelheid',fmt(frame.speed)+' m/s'],...sensorReadings()]);
    },'%');
    function calculate() {
      motion.stop();
      const selected=[beginning,...waypoints,end];
      const result=trajectory(selected,options);
      const all=result.frames;
      const index=result.collisionAt?all.indexOf(result.collisionAt):all.length;
      frames=result.error?[]:all.slice(0,index);
      const data=all.map(f=>({...f,a:f.tcp[0],b:f.tcp[1],c:f.tcp[2]}));
      positionChart(data.length?data:[{x:0,a:0,b:0,c:0}]);
      velocityChart(data.length?data:[{x:0,speed:0}]);
      accelerationChart(data.length?data:[{x:0,acceleration:0}]);
      path=all.slice(0,index+1).map(f=>f.tcp);
      blockedPath=result.collisionAt?all.slice(index).map(f=>f.tcp):null;
      if(frames.length)q=frames[0].q;
      hit=result.collisionAt?.hit;
      target=result.collisionAt?.tcp??selected.at(-1);
      status.textContent=result.error??(hit?'Traject geblokkeerd bij '+fmt(result.collisionAt.x)+' s: '+hit+'.':'Traject berekend. '+(cell?'Geen botsing in de berekende standen.':''));
      play.disabled=!!result.error||!!hit;
      scrub(0);
      paint([['Lengte traject',fmt(all.slice(1).reduce((sum,f,i)=>sum+dist(f.tcp,all[i].tcp),0))+' m'],
        ['Piek baansnelheid',fmt(Math.max(0,...all.map(f=>f.speed)))+' m/s'],...sensorReadings()]);
    }
    if(cell){ reach=true;part=[.88,-.39,.267];controls.prepend(node('p','Doorzichtig rood: verboden zone. Blauwe lijn: vrije trajectmonsters. Bruine lijn: traject na een blokkade. De puntmarkering toont de eerste blokkade of het eindpunt.'));}
    buildPoints();calculate();
  }

  if(module.id==='gereedschap'){
    let partType='box', force=50, mu=objects.box.mu,offset=objects.box.offset,mass=objects.box.mass, updateMu, updateOffset,updateMass;
    select(controls,'Gereedschap',Object.entries(tools).map(([k,t])=>[k,t.name]),tool,v=>{tool=v;update();});
    select(controls,'Werkstuk',Object.entries(objects).map(([k,t])=>[k,t.name]),partType,v=>{
      partType=v;const p=objects[v];mu=p.mu;offset=p.offset;mass=p.mass;updateMu(mu);updateOffset(offset);updateMass(mass);update();
    });
    controls.append(panels);
    range(panels,'Beschikbare kracht',0,200,1,force,v=>{force=v;update();},'N');
    updateMass=range(panels,'Massa',.1,10,.1,mass,v=>{mass=v;update();},'kg');
    updateMu=range(panels,'Wrijvingscoëfficiënt',.05,.9,.01,mu,v=>{mu=v;update();});
    updateOffset=range(panels,'Afstand zwaartepunt',0,.12,.005,offset,v=>{offset=v;update();},'m');
    const test=button('Test grijpkracht',()=>{closed=!closed;speel(closed);update();},true);
    controls.append(test);
    // Vergroot beeld met krachten. Bij de test sluit de grijper en tilt hij langzaam op.
    const detail=svg(stage,'Vergrote doorsnede van de grijper met de krachten op het werkstuk','0 0 640 250');
    let v=0,detailFrame;
    const tekenDetail=()=>{detail.innerHTML=grijperbeeld({tool,part:{...objects[partType],mass},force,mu,offset,v});};
    function speel(dicht){
      cancelAnimationFrame(detailFrame);
      if(!dicht||reducedMotion.matches){v=dicht?1:0;tekenDetail();return;}
      let eerst;v=0;
      const beeld=nu=>{eerst??=nu;v=Math.min(1,(nu-eerst)/2600);tekenDetail();if(v<1&&detail.isConnected)detailFrame=requestAnimationFrame(beeld);};
      detailFrame=requestAnimationFrame(beeld);
    }
    function update(){
      test.textContent=closed?'Zet neer en open de grijper':'Test grijpkracht';tekenDetail();
      const result=grip(tool,{...objects[partType],mass},force,mu,offset);
      status.textContent=(result.ok?'Geschikt volgens dit model. ':'Onvoldoende of ongeschikt. ')+result.message;
      const plek=position();part=closed&&result.ok?plek:[plek[0],plek[1],.075];
      const unit=tools[tool].fingers?' N per bek':' N';
      paint([['Minimaal nodig',result.required===null?'—':fmt(result.required)+unit],['Veiligheidsfactor','2']]);
    }
    update();
  }

  // Oefenen op het model: toon de stand van de vraag en zet daarna de eigen stand terug.
  let eigen=null;
  function oefenBeeld(ov){
    if(!ov){
      if(eigen){({q,type,tool,closed,part,target,path,blockedPath,hit,reach}=eigen);eigen=null;celInBeeld=false;paint();}
      return;
    }
    motion.stop();
    eigen??={q:[...q],type,tool,closed,part,target,path,blockedPath,hit,reach};
    const s={...eigen,target:undefined,path:undefined,blockedPath:undefined,hit:undefined,...stand(module,ov.params)};
    ({q,type,tool,closed,part,target,path,blockedPath,hit,reach}=s);
    celInBeeld=Boolean(s.cell);
    paint();
    status.textContent='';
    let metingen = module.model ? metricEntries(module, ov.params, ov.t) : [];
    if (basis && module.id === 'bedienen') {
      metingen = metingen.filter(([naam]) => !['X-positie', 'Y-positie'].includes(naam));
    }
    oefenReadings(meter, metingen, ov.dek, ov.markeer);
  }
  let mode='vrij';
  if(module.id==='programmeren'){
    let index=0, result,stepIndex=0;
    const sources={vrij:'GA PAK\nGRIJP DICHT\nGA HOOG\nGA LEG\nGRIJP OPEN',oefen:'# Schrijf hier je programma'};
    const prompt=node('p','');
    controls.append(prompt);
    const task=select(controls,'Begeleide programmeeropdracht',tasks.map(([title],i)=>[String(i),title]),'0',v=>{
      index=+v;taskText();
    });
    const label=node('label','Virtueel programma');
    const input=node('textarea',undefined,{rows:8,spellcheck:false,value:sources.vrij});
    label.append(input);
    const help=node('details');
    help.append(node('summary','? Instructies en stations'),node('p','Gebruik één instructie per regel. Stations: THUIS, PAK, HOOG en LEG.'),
      node('pre','GA PAK\nGRIJP DICHT\nWACHT 2\nZET TELLER 0\nHERHAAL 3\n  TEL TELLER 1\nEINDE\nALS SENSOR\n  GRIJP DICHT\nEINDE\nALS TELLER >= 2\n  GA LEG\nEINDE'));
    controls.append(label,help);
    const row=node('div',undefined,{className:'mc-actions'});
    row.append(button('Controleer programma',check,true),button('Voer volgende regel uit',single),button('Pauzeer',()=>motion.stop()),
      button('Hint',()=>{status.textContent=tasks[index][2];}));
    controls.append(row);
    function taskText(){prompt.textContent=mode==='oefen'?tasks[index][1]:'Bewerk het voorbeeld en voer het uit. Oefenen bevat acht toetsbare programmaopdrachten.';task.parentElement.hidden=mode!=='oefen';}
    function compile(){
      try{
        const program=parse(input.value);
        result=execute(program);stepIndex=0;
        const correct=tasks[index][3](result,program);
        status.textContent=mode==='oefen'?(correct?'Opdracht behaald. ':'Doel nog niet bereikt. '+tasks[index][2]+' '):'Programma geldig. ';
        status.textContent+=result.trace.length+' uitgevoerde regels, '+fmt(result.state.seconds)+' s.';
        return true;
      }catch(error){status.textContent=error.message;result=null;return false;}
    }
    function check(){
      motion.stop();
      if(compile()&&!reducedMotion.matches)motion.play(t=>({...poseAt(result.trace,t),seconds:t}),result.state.seconds);
    }
    function single(){
      motion.stop();
      if(!result&&!compile())return;
      const frame=result.trace[stepIndex++];
      if(!frame){status.textContent='Einde van het programma.';return;}
      q=frame.q;closed=frame.closed;part=frame.part==='gedragen'?position():stations[frame.part];
      status.textContent='Regel '+frame.line+' · '+frame.op+' '+frame.arg;
      paint([['Teller',String(frame.teller)],['Sensor',sensorActive(q,frame.part)?'Actief':'Vrij']]);
    }
    input.oninput=()=>{motion.stop();result=null;sources[mode]=input.value;};
    part=stations.PAK;
    return {practice:true,pause:motion.stop,redraw:paint,oefenBeeld,mode(tab,level){zetMetingen(tab,level);if(mode!==tab){mode=tab;input.value=sources[tab]??'';result=null;}taskText();}};
  }
  let previousLevel=0;
  return {pause:motion.stop,redraw:paint,oefenBeeld,mode(tab,level){
    zetMetingen(tab,level);
    if(tab!=='oefen')return;
    if(planar&&level!==previousLevel){
      side=level===0;projection.value=side?'2d':'3d';
      if(side)q[0]=0;
      updateJointControls();
    }
    previousLevel=level;
  }};
}
function pointInputs(parent,point,change){
  for(const [i,axis] of ['X','Y','Z'].entries())
    range(parent,axis,i===2?0:-1.3,1.5,.01,point[i],v=>{point[i]=v;change();},'m');
}
stapTeksten({
  kijk:['Herken robots, gewrichten, gereedschap en programmaregels.','Welk robottype is dit?'],
  voorspel:['Je verandert één instelling. Voorspel wat er gebeurt. Daarna test het model je voorspelling.','De schouder draait omhoog. Wat doet de hoogte van de grijper?'],
  stel:['Zet een schuif zo dat de meting op het doel komt, net als bij het inleren van een robot.','Zet de elleboog zo dat de grijper 80 cm hoog is.'],
  reken:['Kies de formule, vul de waarden in en reken uit.','Bereken de hoek van de onderarm.'],
  mix:['Alle soorten vragen van dit onderdeel gemengd.','Herken, voorspel, stel in en reken.']
});
start([...modules.map(lesson=>{
  const module=koppel({...lesson});
  if(module.id==='programmeren')module.practiceTitle='Programmeeropdrachten: schrijf zelf een programma';
  module.mount=ctx=>lab(module,ctx);
  return module;
}), homingLesson, visie],{hulp:{...HULP,...homingHulp,...visieHulp}});
