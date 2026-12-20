import * as T from '../../../gedeeld/three/three.module.min.js';
import { LENGTH, STAGES, LAUNCH_END, CERVIX, UTERUS, JUNCTION, LANDMARKS, POWERS, POWERUPS, RIVALS, powerKey, HALF_WIDTH, BOOSTS, HINDERS, WHITE_CELLS, whiteX, center, bank, branchOffset, halfWidth, makeRace, passCheckpoint, chooseBranch, stageInfo, routeZone, percent, step, rank, rivalLane } from './model.mjs';

const $=id=>document.getElementById(id);
const canvas=$('baan'), start=$('actie'), again=$('nieuw');
const voorlichting=window.GR;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let renderer, scene, camera, exitScene, figures, banners, crates, rings, hazards, white, ribs, flow, egg, wall;
let state=makeRace(), mode='menu', last=0, msgUntil=0, timer=0, retryAt=0, blockedFor=0, pendingBoost=false, pendingPower=false;
const held=new Set(), touch=new Set();
const targetCam=new T.Vector3(), aim=new T.Vector3(), eye=new T.Vector3();
const darkFog=new T.Color(0x291733), warmFog=new T.Color(0x5d3046), darkSky=new T.Color(0x21112e), warmSky=new T.Color(0x78495d);
const mat=(color,emissive=0x000000,emissiveIntensity=0,roughness=.54)=>new T.MeshStandardMaterial({color,emissive,emissiveIntensity,roughness});
const signal=(hex,opacity=1)=>new T.MeshBasicMaterial({color:hex,opacity,transparent:opacity<1});
function mesh(geometry,material,x,y,z,parent=scene){
  const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m;
}
function toWorld(s,x=0,lift=0,branch=0){
  const [a,y,z]=center(s), b=bank(s);
  return new T.Vector3(a+Math.cos(b)*x+branchOffset(s,branch),y+Math.sin(b)*x+lift,z);
}
const laneWidth=(s,x)=>x*halfWidth(s)/HALF_WIDTH;
const routesAt=s=>s>JUNCTION?[-1,1]:[0];
function ribbon(sFrom,sEnd,from,to,lift,cols,sheen=false,branch=0){
  const pos=[],rgb=[],idx=[];
  const low=new T.Color(cols[0]), high=new T.Color(cols[1]), c=new T.Color();
  const segments=Math.ceil((sEnd-sFrom)/3.4), across=Math.max(1,Math.ceil((to-from)/1.65)),stride=across+1;
  for(let i=0;i<=segments;i++){
    const s=sFrom+(sEnd-sFrom)*(i/segments);
    for(let j=0;j<=across;j++){
      const x=from+(to-from)*j/across;
      pos.push(...toWorld(s,laneWidth(s,x),lift,branch).toArray());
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
function drawSwimmer(f,s,x,t,veer=0,branch=0,turn=0,height=0){
  const {group,geo,tailDots,type,wake}=f;
  group.position.copy(toWorld(s,x,type?.89+height:1.04,branch));
  const ahead=toWorld(s+5,x,0,branch);
  const now=toWorld(s,x,0,branch);
  group.rotation.set(.07*Math.sin(t*5+type),turn-Math.atan2(ahead.x-now.x,5)-veer*.024,bank(s)-veer*.012,'YXZ');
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
    const strokes=part?[[start-28,LAUNCH_END,0],[LAUNCH_END,JUNCTION,0],[JUNCTION,end+18,-1],[JUNCTION,end+18,1]]:[[start-28,end+20,0]];
    for(const [a,b,branch] of strokes){
      const colors=part&&b<=LAUNCH_END?[[0x272751,0x353a70],[0x3f265a,0x735893],[0x78ede9,0xc0fff0]]
        :part&&a===LAUNCH_END?[[0x6a3449,0xa45b5d],[0x7d394e,0xd99078],[0xffb995,0xffe6bc]]:palette;
      ribbon(a,b,-HALF_WIDTH,HALF_WIDTH,branch===1?.018:0,colors[0],false,branch);
      ribbon(a,b,-17.4,-12.9,-.08,colors[1],false,branch);
      ribbon(a,b,12.9,17.4,-.08,colors[1],false,branch);
      for(const x of [-13.28,13.13])ribbon(a,b,x,x+.15,.04,colors[2],true,branch);
      for(const x of [-4.78,4.59])ribbon(a,b,x,x+.12,.02,[0x685487,0x84699c],true,branch);
    }
  });
  const dot=new T.BufferGeometry(),p=[];
  const m=new T.PointsMaterial({color:0xffb3de,size:.35,opacity:.8,transparent:true});
  const onCourse=s=>s<=STAGES[0].end+18||s>=STAGES[1].start-25;
  for(let s=5;s<LENGTH;s+=2.6)if(onCourse(s))for(const b of routesAt(s)){
    p.push(...toWorld(s,laneWidth(s,-12.15),.12,b).toArray(),...toWorld(s,laneWidth(s,12.15),.12,b).toArray());
  }
  dot.setAttribute('position',new T.Float32BufferAttribute(p,3));scene.add(new T.Points(dot,m));
  const marker=new T.Shape();
  marker.moveTo(-2,-1.15);marker.lineTo(0,.78);marker.lineTo(2,-1.15);marker.lineTo(1.55,-1.9);marker.lineTo(0,-.37);marker.lineTo(-1.55,-1.9);marker.closePath();
  const geom=new T.ShapeGeometry(marker), material=signal(0xa6c8e8,.64);
  const indices=[];
  for(let s=10;s<LENGTH;s+=19)if(onCourse(s))for(const branch of routesAt(s))for(const side of [-1,1])indices.push({s,branch,side});
  const arrows=new T.InstancedMesh(geom,material,indices.length);
  for(let i=0;i<arrows.count;i++){
    const {s,branch,side}=indices[i];
    dummy.position.copy(toWorld(s,laneWidth(s,side*10.2),.063,branch));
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
  const cellCount=1320,batch=32;
  let seed=80721;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
  const c=new T.Color();
  let cells;
  for(let i=0;i<cellCount;i++){
    if(i%batch===0){cells=new T.InstancedMesh(cellShape,skin,Math.min(batch,cellCount-i));scene.add(cells);}
    const s=-30+Math.floor(i/2)*6.32+rnd()*3;
    const side=i%2?-1:1;
    const branch=s>JUNCTION+170?(Math.floor(i/2)%2?-1:1):0;
    const junction=s>JUNCTION-45&&s<JUNCTION+170;
    const a=toWorld(s,side*(laneWidth(s,17)+rnd()*11+(junction?54:0)),-5+rnd()*11,branch);
    dummy.position.copy(a);dummy.rotation.set(rnd()*2,rnd()*2,rnd()*2);
    dummy.scale.set(3.2+rnd()*6,1.8+rnd()*5,3.8+rnd()*5);
    dummy.updateMatrix();cells.setMatrixAt(i%batch,dummy.matrix);
    cells.setColorAt(i%batch,c.setHSL((s<STAGES[1].start?.63:.83)+rnd()*.13,.25+rnd()*.27,.36+rnd()*.25));
  }
  const veins=[];
  for(const k of [-1,1]) for(let s=5;s<LENGTH;s+=15)for(const branch of routesAt(s)){
    const from=toWorld(s,laneWidth(s,k*14.15),.22,branch);
    const fork=toWorld(s+2.2,laneWidth(s+2.2,k*15.25),.25,branch);
    for(const to of [toWorld(s+6.6,laneWidth(s+6.6,k*17),.22,branch),toWorld(s+5.9,laneWidth(s+5.9,k*15.68),.22,branch)]){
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
  for(let s=37;s<LENGTH;s+=51)for(const branch of routesAt(s)){
    if((s>STAGES[0].end&&s<STAGES[1].start)||(s>=JUNCTION-18&&s<JUNCTION+155))continue;
    const points=[];
    for(let i=0;i<=20;i++){
      const a=i*Math.PI/20;
      const wide=s>=UTERUS&&s<JUNCTION, cervix=s>=CERVIX&&s<UTERUS;
      points.push(toWorld(s+3*Math.sin(a),(wide?33:cervix?10:24.5)*Math.cos(a),(wide?33:cervix?12:branch?17:23)*Math.sin(a)-3,branch));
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
    const p=toWorld(70,sign*19,3.8);
    const oval=mesh(sphere,shell,p.x,p.y,p.z);oval.scale.set(4.5,6.6,7.4);
    const coil=Array.from({length:33},(_,i)=>toWorld(231+i*3.5,sign*(18+2*Math.cos(i*.63)),4.6+1.55*Math.sin(i*.63)));
    tube(coil,.59,shell);
    const glandS=LANDMARKS[0].s+14;
    const input=Array.from({length:6},(_,i)=>toWorld(glandS-i*3,sign*(17+i*1.72),4.3+Math.sin(i*1.7)*1.5));
    input.forEach(p=>{mesh(sphere,gland,p.x,p.y,p.z).scale.set(2.5,1.34,2.7);});
    // Fluid merges from the side; the player stays in the central route.
    tube([toWorld(glandS-5,sign*24,4.9),toWorld(glandS+5,sign*17,3.25),toWorld(glandS+19,sign*13,1.4),toWorld(glandS+32,sign*8,.42)],.32,fluid);
    for(let i=0;i<3;i++){
      const p=toWorld(LANDMARKS[1].s+13+i*5,sign*(14.7+i*.48),4.6+i*.6);
      mesh(sphere,gland,p.x,p.y,p.z).scale.set(2.8,4.3,5.4);
    }
    for(let i=0;i<4;i++){
      tube([toWorld(LANDMARKS[1].s+34+i*4,sign*16,3+i*.3),toWorld(LANDMARKS[1].s+39+i*4,sign*12,1.4),toWorld(LANDMARKS[1].s+44+i*4,sign*8,.38)],.22,fluid);
    }
  }
  for(let i=0;i<4;i++)loop(CERVIX+8+i*7,0,3.2,9-i*.65,5.6-i*.2,.36,opening);
  const rail=signal(0x87fff2,.8), railOuter=signal(0x7890db,.57);
  for(let s=STAGES[1].start+35;s<LAUNCH_END;s+=29){
    loop(s,0,2.0,15.3,9.3,.28,rail);
    loop(s+.34,0,2.0,16.3,10.05,.10,railOuter);
  }
  for(const sign of [-1,1])ribbon(STAGES[1].start-2,LAUNCH_END+1,sign*8.6,sign*8.6+.47,.08,[0x45ebd8,0xb5fff1],true);
  // The cervix is deliberately visible through the translucent condom membrane.
  const entrance=toWorld(CERVIX,0,4.6);
  const oral=new T.Group();scene.add(oral);oral.position.copy(entrance);
  const collar=mesh(new T.TorusGeometry(8.15,1.35,16,56),mat(0xe47692,0xb44962,.58),0,0,0,oral);
  collar.scale.set(1,.79,1);
  const collarLip=mesh(new T.TorusGeometry(7.7,.29,10,48),signal(0xffc6b5,.78),0,0,.91,oral);
  collarLip.scale.set(1,.79,1);
  const name=labelMap(1024,180,c=>{
    c.fillStyle='#321529';c.fillRect(0,0,1024,180);
    c.strokeStyle='#ffddb7';c.lineWidth=10;c.strokeRect(6,6,1012,168);
    c.fillStyle='#ffedd9';c.font='800 79px system-ui';c.textAlign='center';c.fillText('BAARMOEDERMOND',512,116);
  });
  mesh(new T.PlaneGeometry(25,4.4),name,0,10.8,0,oral);

  const wx=toWorld(LAUNCH_END+.8,0,8.1);
  wall=new T.Group();wall.position.copy(wx);scene.add(wall);
  const barrier=signal(0xffdfd1,.24);barrier.side=T.DoubleSide;barrier.depthWrite=false;
  const film=mesh(new T.SphereGeometry(1,48,20,0,Math.PI*2,0,Math.PI*.5),barrier,0,0,0,wall);
  film.rotation.x=-Math.PI*.5;film.scale.set(23,2.4,11.1);film.renderOrder=5;
  const edge=mesh(new T.TorusGeometry(23,.28,10,64),signal(0xffe6cc,.77),0,0,.03,wall);
  edge.scale.set(1,.485,1);
  wall.visible=false;
  const end=STAGES[0].end;
  const p=toWorld(end,0,0);
  mesh(new T.TorusGeometry(11,.34,10,64,Math.PI),signal(0xb7fff6),p.x,p.y,p.z);
  ribbon(end-.85,end+.15,-13,13,.08,[0x90d3d5,0xe5ffef],true);
}
function labelMap(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  paint(c.getContext('2d'));const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
  return new T.MeshBasicMaterial({map:texture,transparent:true,side:T.DoubleSide});
}
function buildExit(){
  // Vertical cross sections enclose the last part of the urethra.
  // The mesh physically ends at LAUNCH_END; beyond it the camera looks into open space.
  const pos=[],rgb=[],idx=[],rows=59,cols=32,first=STAGES[1].start+178;
  const cool=new T.Color(0x3e245e), light=new T.Color(0xb77eaa), color=new T.Color();
  for(let i=0;i<=rows;i++){
    const u=i/rows,s=first+(LAUNCH_END-first)*u;
    const rx=19+5*Math.pow(u,6), ry=14.75+2.7*Math.pow(u,6);
    for(let j=0;j<=cols;j++){
      const a=Math.PI*j/cols;
      pos.push(...toWorld(s,rx*Math.cos(a),1.6+ry*Math.sin(a)).toArray());
      color.copy(cool).lerp(light,.12+.53*Math.pow(u,4)+.065*Math.cos(a*18+s*.16));
      rgb.push(color.r,color.g,color.b);
      const n=i*(cols+1)+j;
      if(i<rows&&j<cols)idx.push(n,n+cols+1,n+1,n+1,n+cols+1,n+cols+2);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.setIndex(idx);geo.computeVertexNormals();
  exitScene=new T.Group();scene.add(exitScene);
  mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72}),0,0,0,exitScene);
  const lip=Array.from({length:37},(_,i)=>{const a=i/36*Math.PI*2;return toWorld(LAUNCH_END,24*Math.cos(a),1.6+17.45*Math.sin(a));});
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3(lip),60,.97,9,true),mat(0xdd8caa,0x9a4156,.36),0,0,0,exitScene);
  const sign=labelMap(1024,180,c=>{
    c.fillStyle='#321529';c.fillRect(0,0,1024,180);
    c.strokeStyle='#ffddb7';c.lineWidth=12;c.strokeRect(7,7,1010,166);
    c.fillStyle='#ffddb7';c.font='800 79px system-ui';c.textAlign='center';c.fillText('UITGANG URINEBUIS',512,116);
  });
  const point=toWorld(LAUNCH_END-2,0,13.2);
  mesh(new T.PlaneGeometry(25,4.4),sign,point.x,point.y,point.z,exitScene);
}
function makeArcadeSigns(){
  const glint=signal(0xffdf8f,.52), post=mat(0x474169,0x614d8b,.18,.52);
  banners=LANDMARKS.map((landmark,i)=>{
    const g=new T.Group();scene.add(g);g.position.copy(toWorld(landmark.s,0,9.3));
    const tint=i?'#99ffee':'#ffdd87';
    const panel=labelMap(1024,224,c=>{
      c.fillStyle='#160f2e';c.fillRect(0,0,1024,224);
      c.strokeStyle=tint;c.lineWidth=12;c.strokeRect(7,7,1010,210);
      for(const x of [38,874]){
        c.fillStyle=tint;
        for(let j=0;j<4;j++)c.fillRect(x+j*24,27+(j%2)*19,18,16);
      }
      c.fillStyle=tint;c.font='800 79px system-ui';c.textAlign='center';c.fillText(landmark.title,512,117);
      c.fillStyle='#f9edf8';c.font='600 35px system-ui';c.fillText(landmark.subtitle,512,169);
      c.fillStyle=tint;c.font='700 25px system-ui';c.fillText('BOOST + POWER-UP',512,207);
    });
    mesh(new T.PlaneGeometry(24,5.25),panel,0,0,0,g);
    for(const x of [-12.1,12.1]){
      mesh(new T.BoxGeometry(.4,10,.48),post,x,-3.4,0,g);
      mesh(new T.BoxGeometry(.14,8.5,.15),glint,x,-2.5,.32,g);
    }
    return {s:landmark.s,g};
  });
  const panels=Object.fromEntries(Object.entries(POWERS).map(([id,p])=>[id,labelMap(128,128,c=>{
    c.fillStyle='#321644';c.fillRect(0,0,128,128);
    c.strokeStyle='#ffe7ff';c.lineWidth=7;c.strokeRect(6,6,116,116);
    c.font='900 83px system-ui';c.textAlign='center';c.fillStyle='#fff3fa';c.fillText(p.glyph,64,92);
  })]));
  const box=new T.BoxGeometry(2.8,2.8,2.8);
  const borders=new T.EdgesGeometry(new T.BoxGeometry(3,3,3));
  crates=POWERUPS.flatMap(({s,x,power},i)=>routesAt(s).map(branch=>{
    const g=new T.Group();scene.add(g);g.position.copy(toWorld(s,x,2.1,branch));
    const tilt=new T.Group();g.add(tilt);tilt.rotation.z=.16;
    mesh(box,panels[power],0,0,0,tilt);
    tilt.add(new T.LineSegments(borders,new T.LineBasicMaterial({color:POWERS[power].tint})));
    const shadow=mesh(new T.RingGeometry(1.68,1.97,24),signal(POWERS[power].tint,.55),0,-2,0,g);
    shadow.rotation.x=-Math.PI*.5;
    return {g,tilt,s,branch,key:powerKey(i,branch)};
  }));
}
function makeCourseItems(){
  const ringGeo=new T.TorusGeometry(2.15,.16,10,40);
  const ringOuter=new T.TorusGeometry(2.42,.09,7,36);
  const gelGeo=new T.IcosahedronGeometry(2,3);
  const gel=mat(0xffa968,0x8f4c27,.63,.3);
  rings=BOOSTS.flatMap(([s,x],i)=>routesAt(s).map(branch=>{
    const g=new T.Group();scene.add(g);g.position.copy(toWorld(s,x,2.38,branch));
    const first=mesh(ringGeo,signal(0xb9ffef),0,0,0,g);
    mesh(ringOuter,signal(0x2adfdd,.46),0,0,0,g);
    return {s,g,first,branch,key:branch?i+':'+branch:i};
  }));
  hazards=HINDERS.flatMap(([s,x])=>routesAt(s).map(branch=>{
    const v=toWorld(s,x,1.32,branch);
    const g=new T.Group();g.position.copy(v);scene.add(g);
    const ball=mesh(gelGeo,gel,0,0,0,g);ball.scale.set(1,.79,1.02);
    const floor=mesh(new T.RingGeometry(2.2,2.42,32),signal(0xffbe72,.7),0,-1.23,0,g);
    floor.rotation.x=-Math.PI/2;
    return {s,g,ball,branch};
  }));
  const whiteForm=new T.SphereGeometry(1,20,13), whiteBump=new T.IcosahedronGeometry(.57,2);
  const membraneWhite=mat(0xfff8ec,0xbec5e7,.23,.55);
  const nucleus=mat(0xa286d5,0x423484,.35,.61);
  white=WHITE_CELLS.map(cell=>{
    const g=new T.Group();scene.add(g);
    const membrane=mesh(whiteForm,membraneWhite,0,0,0,g);
    membrane.scale.set(2.42,1.66,2.25);
    for(let i=0;i<9;i++){
      const a=i/9*Math.PI*2;
      const r=2.02+.11*Math.sin(i*2.7);
      mesh(whiteBump,membraneWhite,r*Math.cos(a),.28*Math.sin(i*2.1),r*Math.sin(a),g);
    }
    for(const z of [-1,1]){
      for(const [x,y,zz,w] of [[-.67,.82,1.43,.68],[0,1.27,1.1,.60],[.65,.78,1.49,.65]]){
        const lobe=mesh(whiteForm,nucleus,x,y,z*zz,g);lobe.scale.set(w,.54,.69);
      }
    }
    return {cell,g};
  });
  egg=new T.Group();scene.add(egg);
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
  for(const branch of [-1,1]){
    const finish=toWorld(LENGTH,0,0,branch);
    mesh(gate,signal(0xc9a6eb),finish.x,finish.y,finish.z);
    ribbon(LENGTH-.85,LENGTH+.15,-13,13,.08,[0xaf8dd0,0xe5ccff],true,branch);
  }
}
function sceneInit(){
  scene=new T.Scene();scene.background=new T.Color(0x21112e);scene.fog=new T.FogExp2(0x291733,.0069);
  camera=new T.PerspectiveCamera(57,1,.4,400);
  const hemi=new T.HemisphereLight(0xffceed,0x311a61,2.05);scene.add(hemi);
  const key=new T.DirectionalLight(0xbde9ff,2.29);key.position.set(-25,38,12);scene.add(key);
  renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'default'});
  renderer.setClearColor(0x21112e);
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  buildTrack();buildWorld();buildLandmarks();makeCourseItems();makeArcadeSigns();buildExit();
  const palette=[0xf59ac8,0xc8adff,0xffbf94,0x96a6ff,0xf5c1e7,0xffc971];
  figures=[makeSwimmer(0x8effe9,0),...Array.from({length:RIVALS.hard},(_,i)=>makeSwimmer(palette[i%palette.length],i+1))];
}
function resize(){
  const w=Math.max(canvas.clientWidth,1),h=Math.max(canvas.clientHeight,1);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.45));renderer.setSize(w,h,false);
  camera.aspect=w/h;
  camera.setViewOffset(w,h,0,0,w,h);
  camera.updateProjectionMatrix();
}
function render(dt){
  const blocked=mode==='blocked';
  const t=state.time+(blocked&&!motion.matches?blockedFor*.25:0),s=state.s,x=state.x, portrait=camera.aspect<1.1;
  const turning=state.direction<0?Math.min(1,Math.max(0,(state.turnS-s)/44)):0;
  const angle=Math.PI*turning, branch=state.branch, heading=Math.cos(angle), cross=Math.sin(angle);
  const launching=state.stage===1&&s<LAUNCH_END;
  const leaving=blocked?.9:state.stage===1&&!state.condom?T.MathUtils.smoothstep(s,LAUNCH_END-8,LAUNCH_END+26):0;
  const warm=leaving*(1-.83*T.MathUtils.smoothstep(s,CERVIX,CERVIX+85));
  scene.background.copy(darkSky).lerp(warmSky,warm);
  scene.fog.color.copy(darkFog).lerp(warmFog,warm);
  exitScene.visible=state.stage===1&&s<LAUNCH_END+45;
  drawSwimmer(figures[0],blocked?s-1.6:s,x,t,state.vx,branch,angle);
  for(let i=0;i<figures.length-1;i++){
    const f=figures[i+1], r=state.rivals[i];
    f.group.visible=Boolean(r&&r.finishAt===Infinity&&r.s>s-42&&r.s<s+145&&(!branch||r.branch===branch||r.s<JUNCTION+150));
    if(f.group.visible)drawSwimmer(f,blocked?Math.min(r.s,s-2.7-(i%6)*.52):r.s,rivalLane(r,t),t+i*.24,0,r.branch,r.dir<0?Math.PI:0,
      r.level*(launching||blocked?1:state.stage&&s<LAUNCH_END+90?.55:.22));
  }
  const near=(p,r)=>state.direction<0?p<s+32&&p>s-r:p>s-25&&p<s+r;
  banners.forEach(({s:p,g})=>{g.visible=state.stage===0&&near(p,160);});
  crates.forEach(({s:p,g,tilt,key,branch:route},i)=>{
    g.visible=near(p,190)&&(!route||route===branch)&&!state.powerCollected.has(key);
    if(g.visible)tilt.rotation.y=motion.matches?0:t*1.25+i*.42;
  });
  ribs.forEach(({s:p,rib})=>{rib.visible=near(p,257);});
  rings.forEach(({s:p,g,first,key},i)=>{g.visible=near(p,240)&&!state.collected.has(key);if(g.visible&&!motion.matches)first.scale.setScalar(1+.045*Math.sin(t*4+i));});
  hazards.forEach(({s:p,g,ball},i)=>{g.visible=near(p,230);if(g.visible&&!motion.matches)ball.rotation.set(t*.4+i,t*.31,0);});
  white.forEach(({cell,g},i)=>{
    g.visible=state.stage===1&&near(cell.s,210);
    if(g.visible){
      const flex=state.quiet?0:Math.sin(t*2.4+i*.7)*.14;
      g.position.copy(toWorld(cell.s,whiteX(cell,t,state.quiet),1.71+flex,cell.branch));
      g.rotation.y=state.quiet?0:.18*Math.sin(t*1.17+i);
    }
  });
  egg.visible=branch===state.eggSide&&s>LENGTH-155;
  if(egg.visible)egg.position.copy(toWorld(LENGTH+11,0,11.2,branch));
  wall.visible=state.condom&&state.stage===1&&s<LAUNCH_END+1;
  const lead=portrait?19:24, chase=portrait?15.6:12.9;
  const cam=blocked?toWorld(s-25,0,portrait?8.7:7.6):toWorld(s-heading*chase,x*.68-cross*chase,portrait?7.4:5.7,branch);
  const look=blocked?toWorld(CERVIX,0,5.7):toWorld(s+heading*lead,x*.36+cross*lead,portrait?3.9:3.2,branch);
  if(dt<=0){eye.copy(cam);aim.copy(look);}
  else{eye.lerp(cam,1-Math.exp(-dt*7));aim.lerp(look,1-Math.exp(-dt*8));}
  camera.position.copy(eye);
  targetCam.copy(aim);camera.lookAt(targetCam);
  if(!motion.matches&&!blocked)camera.rotateZ(-.29*bank(s));
  const fov=(portrait?63:58)+(!motion.matches&&(state.burst>0||launching)?5:0);
  if(Math.abs(camera.fov-fov)>.02){camera.fov=T.MathUtils.lerp(camera.fov,fov,.16);camera.updateProjectionMatrix();}
  flow.visible=!motion.matches||mode!=='run';
  renderer.render(scene,camera);
}
function showMenu(heading,description,label,button,canRetry=false){
  $('kop').textContent=heading;$('tekst').textContent=description;$('label').textContent=label;
  $('keuze-condoom').hidden=true;$('moeilijkheid').hidden=true;$('soa-keuze').hidden=true;$('routekeuze').hidden=true;
  $('soa-uitslag').hidden=true;$('soa-uitslag').open=false;
  start.textContent=button;start.hidden=false;start.disabled=false;
  $('kaart').hidden=false;again.hidden=!canRetry;
}
function showRace(){
  $('kaart').hidden=true;$('hud').hidden=false;$('bediening').hidden=false;
  $('deel').hidden=false;$('zone').hidden=false;$('plekuitleg').hidden=false;$('routekaart').removeAttribute('hidden');
  $('pauze').textContent='Pauze';canvas.focus();
}
function resume(){
  mode='run';last=0;showRace();
}
function clearInputs(){held.clear();touch.clear();pendingBoost=false;pendingPower=false;state.boosted=false;state.usedPower=false;}
function begin(){
  clearInputs();state=makeRace(0,0,undefined,false,document.querySelector('[name="niveau"]:checked').value);msgUntil=0;timer=0;retryAt=0;$('melding').textContent='';
  state.quiet=motion.matches;state.soa=$('soa-aan').checked;
  resume();readout();render(0);
}
function nextPart(){
  const withCondom=document.querySelector('[name="condoom"]:checked').value==='ja';
  const second=passCheckpoint(state,withCondom);
  if(second===state)return;
  const soa=state.soa;
  clearInputs();state=second;state.soa=soa;msgUntil=0;timer=0;retryAt=0;
  state.quiet=motion.matches;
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
  clearInputs();mode='failed';$('hud').hidden=true;$('bediening').hidden=true;$('zone').hidden=true;$('deel').hidden=true;$('plekuitleg').hidden=true;$('routekaart').setAttribute('hidden','');
  showMenu('3D is hier niet beschikbaar','Dit apparaat kan de 3D-stand niet laden. De bestaande race blijft beschikbaar.','3D-RACE','Terug naar De Grote Race');
}
function clock(t){return t.toFixed(1).replace('.',',')+' s';}
function readMap(){
  const second=state.stage===1;
  $('kaart-eerste').toggleAttribute('hidden',second);
  for(const id of ['kaart-stam','kaart-links','kaart-rechts'])$(id).toggleAttribute('hidden',!second);
  $('kaart-links').classList.toggle('verkend',state.wrongSide===-1);
  $('kaart-rechts').classList.toggle('verkend',state.wrongSide===1);
  const path=second?(state.branch<0?'kaart-links':state.branch>0?'kaart-rechts':'kaart-stam'):'kaart-eerste';
  const {start,end}=stageInfo(state);
  const ratio=!second?(state.s-start)/(end-start)
    :state.branch?(state.s-JUNCTION)/(end-JUNCTION):(state.s-start)/(JUNCTION-start);
  const line=$(path), point=line.getPointAtLength(Math.min(1,Math.max(0,ratio))*line.getTotalLength());
  $('kaart-speler').setAttribute('cx',point.x);
  $('kaart-speler').setAttribute('cy',point.y);
}
function readout(){
  $('plaats').textContent=state.stage&&state.s<LAUNCH_END?'Gelijk':state.stage&&state.s>=JUNCTION?'—':rank(state)+' / '+(state.rivals.length+1);
  $('tijd').textContent=clock(state.elapsed+state.time);
  $('afstand').value=Math.min(100,percent(state));$('energie').value=Math.round(state.charge);
  $('deel').textContent='Deel '+(state.stage+1)+' van 2';
  $('doel').textContent=state.stage?'NAAR DE EICEL':'VÓÓR ZAADLOZING';
  const zone=routeZone(state);
  const zoneName=state.direction<0?'Terug naar de splitsing':zone.name;
  if($('zone').textContent!==zoneName){
    $('zone').textContent=zoneName;
    $('plekuitleg').textContent=state.direction<0?'Geen eicel aan deze kant. Je zwemt echt terug door dezelfde gang.':zone.detail;
  }
  readMap();
  $('boost').setAttribute('aria-label',state.charge<27?'Boost: niet genoeg energie':'Boost');
  const next=POWERS[state.powers[0]];
  const powerName=next?next.name:'Power-up';
  const powerCount=state.powers.length+' '+(state.powers.length===1?'item':'items');
  if($('power-naam').textContent!==powerName)$('power-naam').textContent=powerName;
  if($('power-aantal').textContent!==powerCount)$('power-aantal').textContent=powerCount;
  $('power').disabled=!next||(state.stage===1&&state.s<LAUNCH_END);
  $('power').setAttribute('aria-label',powerName+' gebruiken, '+powerCount+' beschikbaar (Q)');
}
function showSoa(){
  if(!state.soa||!voorlichting)return;
  const box=$('soa-tekst');box.replaceChildren();
  const chance=state.condom?false:Math.random()<voorlichting.soaKans;
  const infection=chance?voorlichting.soas[Math.floor(Math.random()*voorlichting.soas.length)]:null;
  const add=(text,bold)=>{
    const p=document.createElement('p');
    if(bold){const strong=document.createElement('strong');strong.textContent=bold+' ';p.append(strong);}
    p.append(text);box.append(p);
  };
  if(state.condom){
    $('soa-kop').textContent='Soa: geen in deze spelronde';
    add(voorlichting.soaVeiligKlein);
  }else if(infection){
    $('soa-kop').textContent='Soa in deze spelronde: '+infection.naam;
    add(infection.wat,'Wat is het?');add(infection.klachten,'Klachten:');
  }else{
    $('soa-kop').textContent='Soa: deze ronde niet';
    add('Geen soa in deze spelronde. Dat betekent niet dat seks zonder condoom veilig is.');
  }
  add('Deze speluitkomst staat los van winnen of verliezen. De spelkans is geen medisch risico in het echt.');
  const info=document.createElement('p'), link=document.createElement('a');
  link.href='https://sense.info/nl/soas/soa-test';link.textContent='Bij Sense lees je wanneer je kunt testen';
  info.append('Veel soa’s geven geen klachten. ',link,'.');box.append(info);
  $('soa-uitslag').hidden=false;
}
function showBarrier(){
  mode='blocked';blockedFor=0;clearInputs();$('bediening').hidden=true;
  $('hud').hidden=true;$('plekuitleg').hidden=true;$('routekaart').setAttribute('hidden','');
  $('zone').textContent='ZAADLOZING';$('melding').textContent='';msgUntil=0;
}
function end(){
  readout();retryAt=performance.now()+300;clearInputs();$('bediening').hidden=true;
  $('melding').textContent='';
  $('zone').hidden=true;
  if(state.stage===0){
    mode='checkpoint';
    const gewonnen=state.finishRank===1;
    const resultaat=gewonnen?'Gewonnen! Je neemt 5 extra power-ups mee.':'Je eindigde als nummer '+state.finishRank+' van '+(state.rivals.length+1)+'.';
    showMenu('Vlak vóór de zaadlozing',resultaat+' Tijd deel 1: '+clock(state.time)+'. Deel 2 start voor iedereen tegelijk in de boosttunnel.','CONTROLEPUNT // DEEL 1 VAN 2','Start deel 2');
    $('keuze-condoom').hidden=false;
    document.querySelector('[name="condoom"]:checked').focus();
    return;
  }else if(state.finishReason==='condom'){
    mode='finish';
    const condoom=voorlichting?.methoden.condoom;
    showMenu('Geen bevruchting',condoom?condoom.afloop+' '+condoom.uitleg+' In het echt is bescherming niet 100%.':'Het condoom vangt de zaadcellen op. In deze race bereikt geen zaadcel de eicel.','EINDE // DEEL 2 VAN 2','Opnieuw racen');
  }else{
    mode='finish';
    const tekst=state.finishRank===1?'Je bereikte de eicel als eerste.':'Een andere zaadcel was je voor. Je eindigde als nummer '+state.finishRank+'.';
    showMenu(state.finishRank===1?'Gewonnen!':'Net niet…',`${tekst} Totale tijd: ${clock(state.elapsed+state.time)}. Aankomen bij de eicel is nog geen bevruchting.`,'FINISH // DEEL 2 VAN 2','Opnieuw racen');
  }
  showSoa();
  $('moeilijkheid').hidden=false;$('soa-keuze').hidden=false;$('soa-label').textContent='Volgende ronde: kans op soa';
  start.focus();
}
function stopAtLandmark(){
  readout();mode='landmark';clearInputs();$('bediening').hidden=true;
  const visited=state.wrongSide?state.wrongSide===-1?'Links was leeg. ':'Rechts was leeg. ':'';
  showMenu('Kies een eileider',visited+'Ga bij de splitsing links of rechts. Je kunt terugzwemmen als de eicel aan de andere kant ligt.','SPLITSING // DEEL 2','Verder');
  start.hidden=true;$('routekeuze').hidden=false;
  $(state.wrongSide===-1?'eileider-rechts':'eileider-links').focus();
}
function takeBranch(branch){
  if(mode==='landmark'&&chooseBranch(state,branch)){
    clearInputs();resume();readout();render(0);
  }
}
function frame(now){
  if(mode==='failed')return;
  const realDt=last?(now-last)/1000:0, dt=Math.min(realDt,.09);last=now;
  if(mode==='run'){
    const left=held.has('ArrowLeft')||held.has('a')||touch.has('links');
    const right=held.has('ArrowRight')||held.has('d')||touch.has('rechts');
    let notice='';
    const slices=Math.max(1,Math.ceil(dt/.025));
    for(let i=0;i<slices;i++){
      step(state,dt/slices,Number(right)-Number(left),pendingBoost||held.has(' ')||touch.has('boost'),pendingPower);
      pendingBoost=false;pendingPower=false;
      if(state.message)notice=state.message;
    }
    if(notice){$('melding').textContent=notice;msgUntil=state.time+1.25;}
    else if(msgUntil&&state.time>msgUntil){$('melding').textContent='';msgUntil=0;}
    timer+=dt;if(timer>.09){readout();timer=0;}
    render(dt);
    if(state.finished){if(state.finishReason==='condom')showBarrier();else end();}
    else if(state.stop)stopAtLandmark();
  }else if(mode==='blocked'&&!document.hidden){
    blockedFor+=realDt;render(dt);
    if(blockedFor>=3.2)end();
  }
  requestAnimationFrame(frame);
}
start.addEventListener('click',()=>{
  if(mode==='failed'){location.href='../';return;}
  if(mode==='pause'){resume();return;}
  if(retryAt>performance.now())return;
  if(mode==='checkpoint'){nextPart();return;}
  if(mode==='landmark')return;
  begin();
});
$('eileider-links').addEventListener('click',()=>takeBranch(-1));
$('eileider-rechts').addEventListener('click',()=>takeBranch(1));
again.addEventListener('click',begin);
$('pauze').addEventListener('click',pause);
$('power').addEventListener('click',()=>{if(mode==='run'&&!$('power').disabled)pendingPower=true;});
for(const id of ['links','rechts','boost']){
  const btn=$(id);
  btn.addEventListener('pointerdown',e=>{touch.add(id);if(id==='boost')pendingBoost=true;btn.setPointerCapture(e.pointerId);e.preventDefault();});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(name,()=>touch.delete(id));
  btn.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();touch.add(id);if(id==='boost'&&!e.repeat)pendingBoost=true;}});
  btn.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();touch.delete(id);}});
}
const keys=['ArrowLeft','ArrowRight','a','d',' '];
addEventListener('keydown',e=>{
  if(mode==='landmark'&&state.stop==='junction'&&!e.repeat){
    if(e.key==='ArrowLeft'||e.key==='a'){e.preventDefault();takeBranch(-1);}
    else if(e.key==='ArrowRight'||e.key==='d'){e.preventDefault();takeBranch(1);}
    return;
  }
  if(['p','P','Escape'].includes(e.key)&&!e.repeat){e.preventDefault();pause();return;}
  if(mode==='run'&&e.key.toLowerCase()==='q'&&!e.repeat&&!$('power').disabled){e.preventDefault();pendingPower=true;return;}
  if(mode!=='run'||!keys.includes(e.key)||(e.target instanceof HTMLButtonElement&&e.key===' '))return;
  e.preventDefault();held.add(e.key);if(e.key===' '&&!e.repeat)pendingBoost=true;
});
addEventListener('keyup',e=>held.delete(e.key));
addEventListener('blur',()=>{if(mode==='run')pause();else clearInputs();});
motion.addEventListener('change',()=>{state.quiet=motion.matches;if(renderer&&mode!=='failed')render(0);});
document.addEventListener('visibilitychange',()=>{if(mode==='blocked')last=0;else if(document.hidden&&mode==='run')pause();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail();});
try{
  sceneInit();new ResizeObserver(()=>{if(mode!=='failed'){resize();render(0);}}).observe(canvas);
  resize();render(0);
  start.textContent='Start 3D-race';start.disabled=false;
  requestAnimationFrame(frame);
}catch(error){console.warn('3D-race kon niet starten:',error);fail();}
