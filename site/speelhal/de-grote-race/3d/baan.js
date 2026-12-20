import * as T from '../../../gedeeld/three/three.module.min.js';
import { LENGTH, STAGES, HALF_WIDTH, BOOSTS, HINDERS, center, bank, makeRace, passCheckpoint, stageInfo, routeZone, percent, step, rank, rivalDistance } from './model.mjs';

const $=id=>document.getElementById(id);
const canvas=$('baan'), start=$('actie'), again=$('nieuw');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let renderer, scene, camera, figures, rings, hazards, ribs, flow;
let state=makeRace(), mode='menu', last=0, msgUntil=0, timer=0, retryAt=0, pendingBoost=false;
const held=new Set(), touch=new Set();
const targetCam=new T.Vector3(), aim=new T.Vector3(), eye=new T.Vector3();
const mat=(color,emissive=0x000000,emissiveIntensity=0,roughness=.54)=>new T.MeshStandardMaterial({color,emissive,emissiveIntensity,roughness});
const signal=(hex,opacity=1)=>new T.MeshBasicMaterial({color:hex,opacity,transparent:opacity<1});
function mesh(geometry,material,x,y,z,parent=scene){
  const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m;
}
function toWorld(s,x=0,lift=0){
  const [a,y,z]=center(s), b=bank(s);
  return new T.Vector3(a+Math.cos(b)*x,y+Math.sin(b)*x+lift,z);
}
function ribbon(sFrom,sEnd,from,to,lift,cols,sheen=false){
  const pos=[],rgb=[],idx=[];
  const low=new T.Color(cols[0]), high=new T.Color(cols[1]), c=new T.Color();
  const segments=Math.ceil((sEnd-sFrom)/3.4), across=Math.max(1,Math.ceil((to-from)/1.65)),stride=across+1;
  for(let i=0;i<=segments;i++){
    const s=sFrom+(sEnd-sFrom)*(i/segments);
    for(let j=0;j<=across;j++){
      const x=from+(to-from)*j/across;
      pos.push(...toWorld(s,x,lift).toArray());
      const edge=Math.abs(x)/HALF_WIDTH;
      c.copy(low).lerp(high,T.MathUtils.clamp(.31+.19*edge+.09*Math.sin(s*.046+x*.24)+.07*Math.sin(s*.21-x*.4)+.06*Math.sin(s*.89+3.1*x),0,1));
      rgb.push(c.r,c.g,c.b);
      const a=i*stride+j;
      if(i<segments&&j<across)idx.push(a,a+1,a+stride+1,a,a+stride+1,a+stride);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.setIndex(idx);geo.computeVertexNormals();
  const material=sheen?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.18});
  scene.add(new T.Mesh(geo,material));
}
function makeSwimmer(color,type){
  const group=new T.Group();
  scene.add(group);
  const shell=mat(color,color,type===0?.37:.16,.23);
  const mid=mat(0xc69fee,color,.23);
  const sphere=new T.SphereGeometry(1,18,12);
  const head=mesh(sphere,shell,0,0,-.7,group);
  head.scale.set(1.05,.72,1.58);
  const inset=mesh(sphere,mat(0xfcf1ff,color,.26,.23),0,.41,-1.03,group);
  inset.scale.set(.51,.21,.97);
  const neck=mesh(sphere,mid,0,.03,.77,group);
  neck.scale.set(.44,.45,.93);
  const spine=new T.BufferGeometry();
  const geo=new T.Float32BufferAttribute(new Float32Array(54),3);
  spine.setAttribute('position',geo);
  group.add(new T.Line(spine,new T.LineBasicMaterial({color:type===0?0xb7fff6:color,transparent:true,opacity:.88})));
  const tailDots=new T.InstancedMesh(new T.SphereGeometry(1,7,5),shell,17);
  tailDots.frustumCulled=false;group.add(tailDots);
  const wake=mesh(new T.RingGeometry(1.37,1.54,40),signal(color,.33),0,-.96,0,group);
  wake.rotation.x=-Math.PI/2;wake.scale.y=1.6;
  return {group,geo,tailDots,type,wake};
}
const dummy=new T.Object3D();
function drawSwimmer(f,s,x,t,veer=0){
  const {group,geo,tailDots,type,wake}=f;
  group.position.copy(toWorld(s,x,type?.89:1.04));
  const ahead=toWorld(s+5,x);
  const now=toWorld(s,x);
  group.rotation.set(.07*Math.sin(t*5+type),-Math.atan2(ahead.x-now.x,5)-veer*.024,bank(s)-veer*.012,'YXZ');
  const strength=motion.matches?.21:.65+Math.abs(veer)*.021;
  for(let i=0;i<18;i++){
    const a=i/17,l=1.18+a*5.25+(!type&&state.burst>0?a*1.1:0);
    const tx=Math.sin(t*16-i*.53)*a*strength, ty=Math.sin(t*8-i*.3)*a*.18;
    geo.setXYZ(i,tx,ty,l);
    if(i<17){const r=Math.pow(1-i/18,1.6)*.23+.065;dummy.position.set(tx,ty,l);dummy.scale.set(r,r,.31);dummy.rotation.set(0,0,0);dummy.updateMatrix();tailDots.setMatrixAt(i,dummy.matrix);}
  }
  geo.needsUpdate=true;tailDots.instanceMatrix.needsUpdate=true;
  wake.material.opacity=type?.19:state.burst>0?.8:.43;
}
function buildTrack(){
  STAGES.forEach(({start,end},part)=>{
    const palette=part
      ? [[0x492c56,0x74365a],[0x6a284d,0xbc597b],[0xd383c7,0xffafdb]]
      : [[0x252c48,0x4d5578],[0x3e334f,0x796180],[0x78b5c3,0xbae9eb]];
    ribbon(start-28,end+20,-HALF_WIDTH,HALF_WIDTH,0,palette[0]);
    ribbon(start-28,end+20,-17.4,-12.9,-.08,palette[1]);
    ribbon(start-28,end+20,12.9,17.4,-.08,palette[1]);
    for(const x of [-13.28,13.13])ribbon(start-28,end+20,x,x+.15,.04,palette[2],true);
    for(const x of [-4.78,4.59])ribbon(start-28,end+20,x,x+.12,.02,[0x685487,0x84699c],true);
  });
  const dot=new T.BufferGeometry(),p=[];
  const m=new T.PointsMaterial({color:0xffb3de,size:.35,opacity:.8,transparent:true});
  for(let s=5;s<LENGTH;s+=2.6){p.push(...toWorld(s,-12.15,.12).toArray(),...toWorld(s,12.15,.12).toArray());}
  dot.setAttribute('position',new T.Float32BufferAttribute(p,3));scene.add(new T.Points(dot,m));
  const marker=new T.Shape();
  marker.moveTo(-2,-1.15);marker.lineTo(0,.78);marker.lineTo(2,-1.15);marker.lineTo(1.55,-1.9);marker.lineTo(0,-.37);marker.lineTo(-1.55,-1.9);marker.closePath();
  const geom=new T.ShapeGeometry(marker), material=signal(0xa6c8e8,.64);
  const arrows=new T.InstancedMesh(geom,material,Math.floor(LENGTH/19)*2);
  for(let i=0;i<arrows.count;i++){
    const s=10+Math.floor(i/2)*19;
    dummy.position.copy(toWorld(s,i%2===0?-10.2:10.2,.063));
    dummy.rotation.set(-Math.PI/2,0,bank(s));dummy.scale.set(.78,.78,.78);dummy.updateMatrix();arrows.setMatrixAt(i,dummy.matrix);
  }
  scene.add(arrows);
}
function buildWorld(){
  const cellShape=new T.IcosahedronGeometry(1,2);
  const position=cellShape.attributes.position;
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
    const r=1+.09*Math.sin(x*5.7+y*2.7)*Math.sin(z*4.8-y*3.1)+.048*Math.cos(y*13.4+x*12.1+z*4.2);
    position.setXYZ(i,r*x,r*y,r*z);
  }
  const skin=mat(0xbc7c99,0x391430,.46,.67);
  const cellCount=778,batch=32;
  let seed=80721;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
  const c=new T.Color();
  let cells;
  for(let i=0;i<cellCount;i++){
    if(i%batch===0){cells=new T.InstancedMesh(cellShape,skin,Math.min(batch,cellCount-i));scene.add(cells);}
    const s=-30+Math.floor(i/2)*6.32+rnd()*3;
    const side=i%2?-1:1;
    const a=toWorld(s,side*(17+rnd()*11),-5+rnd()*11);
    dummy.position.copy(a);dummy.rotation.set(rnd()*2,rnd()*2,rnd()*2);
    dummy.scale.set(3.2+rnd()*6,1.8+rnd()*5,3.8+rnd()*5);
    dummy.updateMatrix();cells.setMatrixAt(i%batch,dummy.matrix);
    cells.setColorAt(i%batch,c.setHSL((s<STAGES[1].start?.63:.83)+rnd()*.13,.25+rnd()*.27,.36+rnd()*.25));
  }
  const veins=[];
  for(const k of [-1,1]) for(let s=5;s<LENGTH;s+=15){
    const from=toWorld(s, k*14.15,.22);
    const fork=toWorld(s+2.2,k*15.25,.25);
    for(const to of [toWorld(s+6.6,k*17,.22),toWorld(s+5.9,k*15.68,.22)]){
      veins.push(...from.toArray(),...fork.toArray(),...fork.toArray(),...to.toArray());
    }
  }
  const vg=new T.BufferGeometry();
  vg.setAttribute('position',new T.Float32BufferAttribute(veins,3));
  scene.add(new T.LineSegments(vg,new T.LineBasicMaterial({color:0xfaa7be,opacity:.43,transparent:true})));
  const pts=[],pal=[];
  for(let i=0;i<1400;i++){
    const s=rnd()*(LENGTH+130)-30,x=(rnd()-.5)*89,y=3+rnd()*24;
    pts.push(...toWorld(s,x,y).toArray());c.setHSL(.78+rnd()*.19,.66,.68+rnd()*.19);pal.push(c.r,c.g,c.b);
  }
  const dust=new T.BufferGeometry();dust.setAttribute('position',new T.Float32BufferAttribute(pts,3));dust.setAttribute('color',new T.Float32BufferAttribute(pal,3));
  flow=new T.Points(dust,new T.PointsMaterial({vertexColors:true,size:.28,opacity:.55,transparent:true,depthWrite:false}));scene.add(flow);
  ribs=[];
  const arcMats=[mat(0x576b9c,0x304276,.44,.6),mat(0xad617e,0x8e255c,.46,.6)];
  for(let s=37;s<LENGTH;s+=51){
    const points=[];
    for(let i=0;i<=20;i++){
      const a=i*Math.PI/20;
      const wide=s>=1450&&s<1835, tight=s>=1835;
      points.push(toWorld(s+3*Math.sin(a),(wide?33:24.5)*Math.cos(a),(wide?33:tight?17:23)*Math.sin(a)-3));
    }
    const g=new T.TubeGeometry(new T.CatmullRomCurve3(points),28,.85+(.85*rnd()),9,false);
    const rib=mesh(g,arcMats[+(s>=STAGES[1].start)],0,0,0);ribs.push({s,rib});
  }
}
function buildLandmarks(){
  const sphere=new T.SphereGeometry(1,20,12);
  const tube=(points,r,material)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),36,r,9,false),material,0,0,0);
  const shell=mat(0x979cc9,0x3f4891,.53,.42);
  const gland=mat(0xf6a86a,0x813a37,.55,.49);
  const fluid=signal(0xffcc98,.72);
  const opening=mat(0xd46eac,0x953e77,.58,.45);
  const loop=(s,x,y,rx,ry,r,material)=>{
    const points=Array.from({length:29},(_,i)=>{const a=i/28*Math.PI*2;return toWorld(s,x+rx*Math.cos(a),y+ry*Math.sin(a));});
    tube(points,r,material);
  };
  // Schematic landmarks are beside the course and are not extra organ interiors.
  for(const sign of [-1,1]){
    const p=toWorld(62,sign*19,3.8);
    const oval=mesh(sphere,shell,p.x,p.y,p.z);oval.scale.set(4.5,6.6,7.4);
    const coil=Array.from({length:33},(_,i)=>toWorld(115+i*2.35,sign*(18+2*Math.cos(i*.63)),4.6+1.55*Math.sin(i*.63)));
    tube(coil,.59,shell);
    const input=Array.from({length:6},(_,i)=>toWorld(482-i*3,sign*(17+i*1.72),4.3+Math.sin(i*1.7)*1.5));
    input.forEach(p=>{mesh(sphere,gland,p.x,p.y,p.z).scale.set(2.5,1.34,2.7);});
    // Fluid merges from the side; the player stays in the central route.
    tube([toWorld(477,sign*24,4.9),toWorld(487,sign*17,3.25),toWorld(501,sign*13,1.4),toWorld(514,sign*8,.42)],.19,fluid);
    for(let i=0;i<3;i++){
      const p=toWorld(651+i*5,sign*(14.7+i*.48),4.6+i*.6);
      mesh(sphere,gland,p.x,p.y,p.z).scale.set(2.8,4.3,5.4);
    }
    for(let i=0;i<4;i++){
      tube([toWorld(673+i*4,sign*16,3+i*.3),toWorld(678+i*4,sign*12,1.4),toWorld(683+i*4,sign*8,.38)],.12,fluid);
    }
  }
  for(let i=0;i<4;i++)loop(STAGES[1].start+18+i*5,0,5.0,16-i*.6,8.0-i*.37,.35,opening);
  const end=STAGES[0].end;
  const p=toWorld(end,0,0);
  mesh(new T.TorusGeometry(11,.34,10,64,Math.PI),signal(0xb7fff6),p.x,p.y,p.z);
  ribbon(end-.85,end+.15,-13,13,.08,[0x90d3d5,0xe5ffef],true);
}
function makeCourseItems(){
  const ringGeo=new T.TorusGeometry(2.15,.16,10,40);
  const ringOuter=new T.TorusGeometry(2.42,.09,7,36);
  const gelGeo=new T.IcosahedronGeometry(2,3);
  const gel=mat(0xffa968,0x8f4c27,.63,.3);
  rings=BOOSTS.map(([s,x])=>{
    const g=new T.Group();scene.add(g);g.position.copy(toWorld(s,x,2.38));
    const first=mesh(ringGeo,signal(0xb9ffef),0,0,0,g);
    mesh(ringOuter,signal(0x2adfdd,.46),0,0,0,g);
    return {s,g,first};
  });
  hazards=HINDERS.map(([s,x])=>{
    const v=toWorld(s,x,1.32);
    const g=new T.Group();g.position.copy(v);scene.add(g);
    const ball=mesh(gelGeo,gel,0,0,0,g);ball.scale.set(1,.79,1.02);
    const floor=mesh(new T.RingGeometry(2.2,2.42,32),signal(0xffbe72,.7),0,-1.23,0,g);
    floor.rotation.x=-Math.PI/2;
    return {s,g,ball};
  });
  const egg=new T.Group(), v=toWorld(LENGTH+11,0,11.2);egg.position.copy(v);scene.add(egg);
  const membrane=new T.IcosahedronGeometry(11,5), p=membrane.getAttribute('position');
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const r=1+.016*Math.sin(x*5.1)*Math.cos(y*4.3)*Math.sin(z*3.1)+.018*Math.cos(x*1.61+y*2.7+z*2);
    p.setXYZ(i,x*r,y*r,z*r);
  }
  membrane.computeVertexNormals();
  mesh(membrane,mat(0xffb697,0xdc5577,.51,.74),0,0,0,egg);
  const ovaShell=mesh(new T.SphereGeometry(12.1,40,28),signal(0xffc190,.13),0,0,0,egg);
  ovaShell.material.side=T.BackSide;
  const granule=new T.InstancedMesh(new T.IcosahedronGeometry(.63,1),mat(0xffa983,0xa64970,.24),164);
  for(let i=0;i<granule.count;i++){
    const h=(i+.5)*2/granule.count-1, r=Math.sqrt(1-h*h), a=i*2.399963;
    dummy.position.set(11.1*r*Math.cos(a),11.1*h,11.1*r*Math.sin(a));
    dummy.rotation.set(i,0,i);dummy.scale.setScalar(.68+.32*Math.sin(i*.88)**2);dummy.updateMatrix();granule.setMatrixAt(i,dummy.matrix);
  }
  egg.add(granule);
  const gate=new T.TorusGeometry(10.3,.22,10,80,Math.PI);
  const finish=toWorld(LENGTH,0,0);
  mesh(gate,signal(0xffedb5),finish.x,finish.y,finish.z);
  ribbon(LENGTH-.85,LENGTH+.15,-13,13,.08,[0xffd697,0xfff8d3],true);
}
function sceneInit(){
  scene=new T.Scene();scene.background=new T.Color(0x21112e);scene.fog=new T.FogExp2(0x291733,.0069);
  camera=new T.PerspectiveCamera(57,1,.4,400);
  const hemi=new T.HemisphereLight(0xffceed,0x311a61,2.05);scene.add(hemi);
  const key=new T.DirectionalLight(0xbde9ff,2.29);key.position.set(-25,38,12);scene.add(key);
  renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'default'});
  renderer.setClearColor(0x21112e);
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  buildTrack();buildWorld();buildLandmarks();makeCourseItems();
  figures=[makeSwimmer(0x8effe9,0),makeSwimmer(0xf59ac8,1),makeSwimmer(0xc8adff,2),makeSwimmer(0xffbf94,3)];
}
function resize(){
  const w=Math.max(canvas.clientWidth,1),h=Math.max(canvas.clientHeight,1);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.45));renderer.setSize(w,h,false);
  camera.aspect=w/h;
  camera.setViewOffset(w,h,0,0,w,h);
  camera.updateProjectionMatrix();
}
function render(dt){
  const t=state.time,s=state.s,x=state.x, portrait=camera.aspect<1.1;
  drawSwimmer(figures[0],s,x,t,state.vx);
  for(let i=0;i<3;i++){
    const rs=Math.min(stageInfo(state).end+9,rivalDistance(state,i));
    const rx=[-5,6,1.8][i]+2.7*Math.sin(rs*.026+i*2);
    figures[i+1].group.visible=rs>s-33&&rs<s+145;
    if(figures[i+1].group.visible)drawSwimmer(figures[i+1],rs,rx,t+i*.24);
  }
  ribs.forEach(({s:p,rib})=>{rib.visible=p>s-25&&p<s+257;});
  rings.forEach(({s:p,g,first},i)=>{g.visible=p>s-18&&p<s+240&&!state.collected.has(i);if(g.visible&&!motion.matches)first.scale.setScalar(1+.045*Math.sin(t*4+i));});
  hazards.forEach(({s:p,g,ball},i)=>{g.visible=p>s-18&&p<s+230;if(g.visible&&!motion.matches)ball.rotation.set(t*.4+i,t*.31,0);});
  const cam=toWorld(s-(portrait?15.6:12.9),x*.68,portrait?7.4:5.7);
  const look=toWorld(s+(portrait?19:24),x*.36,portrait?3.9:3.2);
  if(dt<=0){eye.copy(cam);aim.copy(look);}
  else{eye.lerp(cam,1-Math.exp(-dt*7));aim.lerp(look,1-Math.exp(-dt*8));}
  camera.position.copy(eye);
  targetCam.copy(aim);camera.lookAt(targetCam);
  if(!motion.matches)camera.rotateZ(-.29*bank(s));
  const fov=(portrait?63:58)+(!motion.matches&&state.burst>0?5:0);
  if(Math.abs(camera.fov-fov)>.02){camera.fov=T.MathUtils.lerp(camera.fov,fov,.16);camera.updateProjectionMatrix();}
  flow.visible=!motion.matches||mode!=='run';
  renderer.render(scene,camera);
}
function showMenu(heading,description,label,button,canRetry=false){
  $('kop').textContent=heading;$('tekst').textContent=description;$('label').textContent=label;
  start.textContent=button;start.hidden=false;start.disabled=false;
  $('kaart').hidden=false;again.hidden=!canRetry;
}
function showRace(){
  $('kaart').hidden=true;$('hud').hidden=false;$('bediening').hidden=false;
  $('deel').hidden=false;$('zone').hidden=false;$('plekuitleg').hidden=false;
  $('pauze').textContent='Pauze';canvas.focus();
}
function resume(){
  mode='run';last=0;showRace();
}
function clearInputs(){held.clear();touch.clear();pendingBoost=false;state.boosted=false;}
function begin(){
  clearInputs();state=makeRace();msgUntil=0;timer=0;retryAt=0;$('melding').textContent='';
  resume();readout();render(0);
}
function nextPart(){
  const second=passCheckpoint(state);
  if(second===state)return;
  clearInputs();state=second;msgUntil=0;timer=0;retryAt=0;
  $('melding').textContent='';
  resume();readout();render(0);
}
function pause(){
  if(mode==='pause'){resume();return;}
  if(mode!=='run')return;
  clearInputs();mode='pause';$('pauze').textContent='Verder';
  showMenu('Even pauze','Ga verder waar je was, of begin opnieuw bij de zaadballen.','3D-RACE // PAUZE','Verder',true);
  start.focus();
}
function fail(){
  clearInputs();mode='failed';$('hud').hidden=true;$('bediening').hidden=true;$('zone').hidden=true;$('deel').hidden=true;$('plekuitleg').hidden=true;
  showMenu('3D is hier niet beschikbaar','Dit apparaat kan de 3D-stand niet laden. De bestaande race blijft beschikbaar.','3D-RACE','Terug naar De Grote Race');
}
function clock(t){return t.toFixed(1).replace('.',',')+' s';}
function readout(){
  $('plaats').textContent=rank(state)+' / 4';$('tijd').textContent=clock(state.elapsed+state.time);
  $('afstand').value=Math.min(100,percent(state));$('energie').value=Math.round(state.charge);
  $('deel').textContent='Deel '+(state.stage+1)+' van 2';
  $('doel').textContent=state.stage?'NAAR DE EICEL':'ZAADLOZING';
  const zone=routeZone(state);
  if($('zone').textContent!==zone.name){$('zone').textContent=zone.name;$('plekuitleg').textContent=zone.detail;}
  $('boost').setAttribute('aria-label',state.charge<27?'Boost: niet genoeg energie':'Boost');
}
function end(){
  readout();retryAt=performance.now()+300;clearInputs();$('bediening').hidden=true;
  $('melding').textContent='';
  $('zone').hidden=true;
  if(state.stage===0){
    mode='checkpoint';
    showMenu('Zaadlozing','Het sperma verlaat het lichaam via de urinebuis. De vagina wordt in dit spel overgeslagen: deel 2 begint bij de opening van de baarmoederhals.','CONTROLEPUNT // DEEL 1 VAN 2','Verder vanaf de baarmoedermond');
  }else{
    mode='finish';
    showMenu('Eicel bereikt',`Plek ${rank(state)} van 4 in de tweede etappe. Totale racetijd: ${clock(state.elapsed+state.time)}. Aankomen bij de eicel is nog geen bevruchting.`,'FINISH // DEEL 2 VAN 2','Opnieuw racen');
  }
  start.focus();
}
function frame(now){
  if(mode==='failed')return;
  const dt=last?Math.min((now-last)/1000,.09):0;last=now;
  if(mode==='run'){
    const left=held.has('ArrowLeft')||held.has('a')||touch.has('links');
    const right=held.has('ArrowRight')||held.has('d')||touch.has('rechts');
    let notice='';
    const slices=Math.max(1,Math.ceil(dt/.025));
    for(let i=0;i<slices;i++){
      step(state,dt/slices,Number(right)-Number(left),pendingBoost||held.has(' ')||touch.has('boost'));
      pendingBoost=false;
      if(state.message)notice=state.message;
    }
    if(notice){$('melding').textContent=notice;msgUntil=state.time+1.25;}
    else if(msgUntil&&state.time>msgUntil){$('melding').textContent='';msgUntil=0;}
    timer+=dt;if(timer>.09){readout();timer=0;}
    render(dt);
    if(state.finished)end();
  }
  requestAnimationFrame(frame);
}
start.addEventListener('click',()=>{
  if(mode==='failed'){location.href='../';return;}
  if(mode==='pause'){resume();return;}
  if(retryAt>performance.now())return;
  if(mode==='checkpoint'){nextPart();return;}
  begin();
});
again.addEventListener('click',begin);
$('pauze').addEventListener('click',pause);
for(const id of ['links','rechts','boost']){
  const btn=$(id);
  btn.addEventListener('pointerdown',e=>{touch.add(id);if(id==='boost')pendingBoost=true;btn.setPointerCapture(e.pointerId);e.preventDefault();});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(name,()=>touch.delete(id));
  btn.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();touch.add(id);if(id==='boost'&&!e.repeat)pendingBoost=true;}});
  btn.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();touch.delete(id);}});
}
const keys=['ArrowLeft','ArrowRight','a','d',' '];
addEventListener('keydown',e=>{
  if(['p','P','Escape'].includes(e.key)&&!e.repeat){e.preventDefault();pause();return;}
  if(mode!=='run'||!keys.includes(e.key)||(e.target instanceof HTMLButtonElement&&e.key===' '))return;
  e.preventDefault();held.add(e.key);if(e.key===' '&&!e.repeat)pendingBoost=true;
});
addEventListener('keyup',e=>held.delete(e.key));
addEventListener('blur',()=>{if(mode==='run')pause();else clearInputs();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='run')pause();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
try{
  sceneInit();new ResizeObserver(()=>{if(mode!=='failed'){resize();render(0);}}).observe(canvas);
  resize();render(0);
  start.textContent='Start 3D-race';start.disabled=false;
  requestAnimationFrame(frame);
}catch(error){console.warn('3D-race kon niet starten:',error);fail();}
