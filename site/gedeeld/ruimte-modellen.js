import {T,Model} from './ruimte-viewer.js';
const nf=n=>new Intl.NumberFormat('nl-NL',{maximumFractionDigits:2}).format(n);

export function pressureModel(state){
  const m=new Model(),{c,context='blocks',fraction=0}=state;
  const unit=(context==='pin'?.5:3)/Math.sqrt(Math.max(c.A1,c.A2));
  // Zelfde krachtenschaal als in 2D; het lijntje staat naast de pijl, evenwijdig eraan, zodat je ook in perspectief eerlijk vergelijkt.
  const oefenen=state.mode==='practice',schaal=window.Druk.model.krachtSchaal(c.F1,c.F2),lijn=.4;
  for(let n=1;n<=2;n++){
    const x=n===1?-2.5:2.5,A=c['A'+n],F=c['F'+n],width=Math.sqrt(A)*unit,p=F/(A/10000),dip=fraction*.35*p/(p+20000),surface=-dip;
    m.box([4.2,.28,4.2],context==='snow'?'#e3edf5':'#d4c3a6',[x,-.14,0]);
    const begin=m.g.children.length;
    const contact=context==='pin'?m.mesh(new T.CylinderGeometry(width/Math.sqrt(Math.PI),width/Math.sqrt(Math.PI),.07,48),'#1d4fd8',[x,surface,0]):m.box([width,.07,width],'#1d4fd8',[x,surface,0]);contact.name='contact-'+n;
    if(context==='foundation'){m.box([width,.3,width],'#a3b5ca',[x,surface+.2,0]);m.box([Math.min(1.2,width),1.3,Math.min(1.2,width)],'#c98166',[x,surface+1,0]);}
    else if(context==='pin'){
      const r=width/Math.sqrt(Math.PI);m.mesh(new T.CylinderGeometry(.35,r,.9,32),'#a3b5ca',[x,surface+.5,0]);m.rod([x,surface+.95,0],[x,surface+1.5,0],.17,'#a3b5ca');m.box([.9,.13,.9],'#a3b5ca',[x,surface+1.55,0]);
    }else if(context==='knife'){
      const shape=new T.Shape();shape.moveTo(-width/2,0);shape.lineTo(width/2,0);shape.lineTo(1.8,1.3);shape.lineTo(-1.8,1.3);shape.closePath();const blade=m.mesh(new T.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false}),'#b1bfd0',[x,surface,-width/2]);blade.name='snijvlak';
    }else m.box([width,context==='snow'?.25:1.2,width],'#a8c1e3',[x,surface+(context==='snow'?.18:.64),0]);
    // De kracht op de ondergrond grijpt aan op het contactvlak.
    const perLijn=schaal.perLijn[n-1],lengte=oefenen?.8:perLijn?F/perLijn*lijn:0;
    if(F>0){m.arrow([x,surface-.1,0],[x,surface-.1-lengte,0],'#c2410c',.065);const stip=m.ball(.12,'#c2410c',[x,surface-.1,0],{depthTest:false,depthWrite:false});stip.name='aangrijpingspunt-'+n;stip.renderOrder=31;}
    for(const o of m.g.children.slice(begin)){o.userData.proef=n;o.userData.baseY=o.position.y+dip;}
    m.label('Proef '+(n===1?'A':'B'),[x,3.5,0],.34);
    if(state.mode!=='practice'){m.label('F = '+nf(F)+' N',[x+1.05,-.6,0],.28);m.label('A = '+nf(A)+' cm²',[x,-2,0],.28);
      if(perLijn){const sx=x-.75,vrij={depthTest:false,depthWrite:false};for(const [a,b] of [[[sx,-.45,0],[sx,-.45-lijn,0]],[[sx-.1,-.45,0],[sx+.1,-.45,0]],[[sx-.1,-.45-lijn,0],[sx+.1,-.45-lijn,0]]])m.rod(a,b,.03,'#c2410c',vrij).renderOrder=30;m.label(nf(perLijn)+' N',[sx-.2,-1.1,0],.24);}}
  }
  m.sync=()=>{const f=window.Druk.getState().fraction;for(const o of m.g.children){const n=o.userData.proef;if(!n)continue;const p=c['F'+n]/(c['A'+n]/10000);o.position.y=o.userData.baseY-f*.35*p/(p+20000);}};
  return m;
}

export function moleculeModel(data){
  const m=new Model();
  for(const item of data){const {geo,pos=[0,0,0],color}=item;
    for(const a of geo.atoms){const p=a.p.map((v,i)=>v+pos[i]);m.ball(a.r||.4,color?.[a.el]||'#b1bfd0',p);const label=m.label(a.el,p,.3);label.material.depthTest=true;label.userData.atomCenter=new T.Vector3(...p);label.userData.radius=a.r||.4;}
    for(const [a,b] of geo.bonds||[])m.rod(geo.atoms[a].p.map((v,i)=>v+pos[i]),geo.atoms[b].p.map((v,i)=>v+pos[i]),.09,'#d2c8b8');
    if(item.label)m.label(item.label,[pos[0],pos[1]-1.8,pos[2]],.28);
  }
  return m;
}

export function reactionModel(animation,now){
  const m=new Model(),objects=[];
  for(const [a,b] of animation.pairs){const ball=m.ball(a.r,animation.color[a.el]||'#9bacbd',a.p),label=m.label(a.el,a.p,.23);objects.push({a,b,ball,label});}
  const update=()=>{const t=Math.max(0,Math.min(1,(now()-animation.start)/1000/animation.duration)),u=Math.max(0,Math.min(1,(t-.15)/.7)),ease=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
    objects.forEach(({a,b,ball,label},i)=>{const p=a.p.map((v,k)=>v+(b.p[k]-v)*ease);p[2]+=Math.sin(Math.PI*ease)*Math.sin(i*2.4)*.5;ball.position.set(...p);label.position.copy(ball.position);});};
  update();m.sync=update;m.g.userData.atomCount=objects.length;return m;
}

export function particleModel(box){
  const m=new Model(),groups=[],W=box.W||400,H=box.H||300,gas=!!box.o,sc=7/W;
  const geom=gas?box.geom():{x0:0,x1:W,yT:0,yB:H};
  const width=(geom.x1-geom.x0)*sc,height=(geom.yB-geom.yT)*sc;
  const container=m.box([width,height,2.4],'#b1d6ec',[0,0,0],{transparent:true,opacity:.09,depthWrite:false,side:T.DoubleSide});container.renderOrder=5;
  const edges=new T.LineSegments(new T.EdgesGeometry(container.geometry),new T.LineBasicMaterial({color:'#6c91af'}));edges.position.copy(container.position);m.g.add(edges);
  if(gas)m.box([width,.1,2.4],'#9baebe',[0,height/2+.06,0]);
  const colors={water:'#d83a3a',na:'#3f9a4c',cl:'#7d4fc0',suiker:'#d5c99e',zand:'#c9a15a',olie:'#e6c339',kleur:'#9b59c9',n2:'#5b8fd9',o2:'#e05252',co2:'#555555',ijzer:'#8a8d91',kwik:'#a6adba',koper:'#c9763f',goud:'#d5b12d'};
  for(let i=0;i<box.parts.length;i++){
    const p=box.parts[i],group=new T.Group();m.g.add(group);const add=o=>{m.g.remove(o);group.add(o);return o;},r=Math.min(.3,Math.max(.06,(p.R||5)*sc));
    if(p.sp==='water'){
      add(m.ball(r*.72,colors.water,[0,0,0]));for(const sign of [-1,1]){const h=[Math.cos(.912)*r,sign*Math.sin(.912)*r,0];add(m.rod([0,0,0],h,.035,'#c1b7a7'));add(m.ball(r*.42,'#4a84d6',h));}
    }else if(p.sp==='alcohol'){
      const coords=[[-.6,0,0],[.6,0,0],[1.3,.85,0],[-1,.9,0],[-1,-.45,.78],[-1,-.45,-.78],[.9,-.65,.75],[.9,-.65,-.75],[1.95,.65,.5]].map(a=>a.map(v=>v*r));
      coords.forEach((q,j)=>add(m.ball(r*(j<2?.48:j===2?.43:.24),j<2?'#555555':j===2?'#e05252':'#4a84d6',q)));
      for(const [a,b] of [[0,1],[1,2],[0,3],[0,4],[0,5],[1,6],[1,7],[2,8]])add(m.rod(coords[a],coords[b],.025,'#b9b1a2'));

    }else if(p.sp==='n2'||p.sp==='o2'){for(const sign of [-1,1])add(m.ball(r*.6,colors[p.sp],[sign*r*.45,0,0]));}
    else if(p.sp==='co2'){add(m.ball(r*.5,'#555555',[0,0,0]));for(const sign of [-1,1])add(m.ball(r*.5,'#e05252',[sign*r*.85,0,0]));}
    else add(m.ball(r,colors[p.sp]||'#8899aa',[0,0,0]));
    const depth=((i*.61803398875)%1-.5)*1.7;groups.push({group,p,depth});
  }
  const update=()=>{const g=gas?box.geom():geom,cx=(g.x0+g.x1)/2,cy=(g.yT+g.yB)/2;for(const {group,p,depth} of groups){group.position.set((p.x-cx)*sc,(cy-p.y)*sc,depth);group.rotation.z=-(p.a||0);}};
  update();m.tick=update;return m;
}

export function titrationModel(read){
  const s=read(),m=new Model(),glass={transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false},liquid={transparent:true,opacity:.75};
  m.box([3.6,.15,2.4],'#7c91a5',[-.4,-2,0]);m.rod([-1.5,-2,-.3],[-1.5,4.5,-.3],.07,'#8397a8');m.rod([-1.5,2,-.3],[0,2,-.3],.07,'#8397a8');
  const buret=m.mesh(new T.CylinderGeometry(.15,.15,3.7,40,1,true),'#c3e2ec',[0,2.35,0],glass);buret.renderOrder=3;
  const buretLiquid=m.mesh(new T.CylinderGeometry(.12,.12,1,32),'#80b7e1',[0,2,0],liquid);
  m.rod([0,.5,0],[0,.12,0],.05,'#8aa5bb');m.rod([-.25,.4,0],[.25,.4,0],.065,'#c2410c');
  const outline=[new T.Vector2(.85,-1.8),new T.Vector2(.9,-1.7),new T.Vector2(.25,-.55),new T.Vector2(.25,-.15)];
  const flask=m.mesh(new T.LatheGeometry(outline,48),'#c3e2ec',[0,0,0],glass);flask.renderOrder=4;
  const fluid=m.mesh(new T.CylinderGeometry(.6,.82,1,40),s.color||'#d8edf6',[0,-1.4,0],liquid);fluid.name='vloeistof-erlenmeyer';const liquidBase=fluid.geometry.attributes.position.array.slice();let oldHeight=-1;
  for(let v=0;v<=50;v+=5){const y=4.1-v/50*3.5;m.rod([-.18,y,.02],[-.1,y,.18],.01,'#16233b');if(v%10===0)m.label(String(v),[.53,y,.1],.18);}
  m.label('buret · mL',[.6,4.6,0],.26);m.label('erlenmeyer',[1.3,-1.3,0],.26);
  // Een vaste objectpool. Elke uitgifte komt uit de bestaande 0,05 mL-volumeteller.
  const pool=Array.from({length:48},()=>{const d=m.ball(.085,'#287bb5',[0,.1,0]);d.name='titreerdruppel';d.scale.set(1,1.5,1);d.visible=false;return {mesh:d,age:-1};});
  let previous=s.serial,queue=0,until=0,tip=.1,surface=-1.2;
  const sync=()=>{const state=read();if(!state)return;const h=Math.min(1.05,.25+state.volume*.012),filled=Math.max(.001,1-state.level/50)*3.5;
    buretLiquid.scale.y=filled;buretLiquid.position.y=.55+filled/2;buretLiquid.visible=state.level<50;
    if(h!==oldHeight){const pos=fluid.geometry.attributes.position,rTop=Math.max(.25,.95-.565*h);for(let i=0;i<pos.count;i++){const top=liquidBase[i*3+1]>0,k=top?rTop/.6:1;pos.setX(i,liquidBase[i*3]*k);pos.setZ(i,liquidBase[i*3+2]*k);}pos.needsUpdate=true;fluid.geometry.computeVertexNormals();oldHeight=h;}
    fluid.scale.y=h;fluid.position.y=-1.79+h/2;fluid.material.color.set(state.color||'#d8edf6');surface=-1.79+h;
    queue=Math.min(100,queue+Math.max(0,state.serial-previous));previous=state.serial;
    m.g.userData.volume=state.volume;m.g.userData.level=state.level;m.g.userData.emitted=state.serial;
  };
  m.sync=sync;sync();
  m.tick=(t,dt)=>{until-=dt;if(queue&&until<=0){const drop=pool.find(d=>d.age<0);if(drop){drop.age=0;drop.mesh.visible=true;queue--;until=queue>3?.025:.16;}}
    for(const d of pool){if(d.age<0)continue;d.age+=dt;const k=Math.min(1,d.age/.75);d.mesh.position.set(0,tip+(surface-tip)*k*k,0);if(k===1){d.age=-1;d.mesh.visible=false;}}
    m.g.userData.activeDrops=pool.filter(d=>d.age>=0).length;
  };
  return m;
}

export function trafficModel(read){
  const initial=read(),m=new Model(),train=initial.vehicle==='train',bike=initial.vehicle==='bike',runner=initial.vehicle==='runner';
  m.box([36,.08,5],train?'#c1c8cd':'#7c8791',[0,-.28,0]);
  if(train)for(const z of [-.7,.7])m.rod([-18,-.1,z],[18,-.1,z],.06,'#56616d');
  const marks=[];for(let k=-2;k<=2;k++){
    const o=m.box([1.8,.025,.08],'#f8fafc',[k*10,-.2,0]);marks.push(o);
    if(train)for(const z of [-.9,.9])m.box([.12,.06,.4],'#8495a1',[k*3,-.12,z]);
  }
  const car=new T.Group();m.g.add(car);const wheels=[];
  const add=(o)=>{m.g.remove(o);car.add(o);return o;};
  if(runner){
    add(m.ball(.25,'#d7ac8e',[0,1.9,0]));add(m.box([.3,.7,.35],'#c2410c',[0,1.25,0]));
    const legs=[add(m.rod([0,1,0],[-.3,.08,.1],.08,'#243d5a')),add(m.rod([0,1,0],[.3,.08,-.1],.08,'#243d5a'))];
    m.tick=()=>{const x=read().x||0;legs.forEach((l,i)=>{l.rotation.z=Math.sin(x*2+i*Math.PI)*.35;});};
  }else if(bike){
    add(m.rod([-1,.6,0],[0,1.25,0],.05,'#c2410c'));add(m.rod([0,1.25,0],[1,.6,0],.05,'#c2410c'));add(m.rod([-1,.6,0],[.45,.6,0],.05,'#c2410c'));add(m.rod([.45,.6,0],[0,1.25,0],.05,'#c2410c'));
    add(m.ball(.23,'#d7ac8e',[.1,2,0]));add(m.rod([-.1,1.3,0],[.1,1.75,0],.15,'#1d4fd8'));
  }else for(let k=0;k<(train?3:1);k++){
    const x=train?k*6-6:0;
    add(m.box([train?5.5:4.2,train?1.5:.75,train?1.8:1.65],train?'#e3b74f':'#467cbe',[x,train?1.2:.8,0]));
    add(m.box([train?4.4:2.2,.65,1.45],'#b5d7e9',[x,train?1.65:1.4,0]));
  }
  if(!runner)for(let k=0;k<(train?3:1);k++)for(const x of [train?k*6-7.7:bike?-1:-1.4,train?k*6-4.3:bike?1:1.4])for(const z of bike?[0]:[-.85,.85]){
    const wheel=add(m.mesh(new T.CylinderGeometry(bike?.56:.36,bike?.56:.36,.18,28),'#273442',[x,bike?.57:.36,z]));wheel.rotation.x=Math.PI/2;wheels.push(wheel);
  }
  const stop=m.box([.08,.05,4.6],'#c2410c',[0,-.16,0]);stop.name='stopgrens';
  const old=m.tick;m.tick=t=>{const s=read(),x=s.quiet?0:s.x||0;for(let i=0;i<marks.length;i++)marks[i].position.x=((i*10-x+25)%50+50)%50-25;wheels.forEach(w=>{w.rotation.y=-x/(bike?.56:.36);});stop.visible=s.stopX!==null&&s.stopX!==undefined&&Math.abs(s.stopX-(s.x||0))<18;stop.position.x=(s.stopX||0)-(s.x||0);old?.(t);};
  m.label(train?'Trein':bike?'Fiets':runner?'Hardloper':'Auto',[0,3,0],.45);return m;
}
