import {T,Model} from './ruimte-viewer.js';
const nf=n=>new Intl.NumberFormat('nl-NL',{maximumFractionDigits:2}).format(n);

export function pressureModel(state){
  const m=new Model(),{c,context='blocks',fraction=0}=state;
  const unit=(context==='pin'?.5:3)/Math.sqrt(Math.max(c.A1,c.A2));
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
    const top=context==='snow'?.45:1.8;
    if(F>0)m.arrow([x,top+1.2,0],[x,top,0],'#c2410c',.065);
    for(const o of m.g.children.slice(begin)){o.userData.proef=n;o.userData.baseY=o.position.y+dip;}
    m.label('Proef '+(n===1?'A':'B'),[x,3.5,0],.34);
    if(state.mode!=='practice'){m.label('F = '+nf(F)+' N',[x,2.9,0],.28);m.label('A = '+nf(A)+' cm²',[x,-.85,0],.28);}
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
    }else if(p.sp==='alcohol'){for(const [j,color] of [[-1,'#555555'],[0,'#555555'],[1,'#e05252']])add(m.ball(r*.6,color,[j*r*.85,0,0]));
    }else if(p.sp==='n2'||p.sp==='o2'){for(const sign of [-1,1])add(m.ball(r*.6,colors[p.sp],[sign*r*.45,0,0]));}
    else if(p.sp==='co2'){add(m.ball(r*.5,'#555555',[0,0,0]));for(const sign of [-1,1])add(m.ball(r*.5,'#e05252',[sign*r*.85,0,0]));}
    else add(m.ball(r,colors[p.sp]||'#8899aa',[0,0,0]));
    const depth=((i*.61803398875)%1-.5)*1.7;groups.push({group,p,depth});
  }
  const update=()=>{const g=gas?box.geom():geom,cx=(g.x0+g.x1)/2,cy=(g.yT+g.yB)/2;for(const {group,p,depth} of groups){group.position.set((p.x-cx)*sc,(cy-p.y)*sc,depth);group.rotation.z=-(p.a||0);}};
  update();m.tick=update;return m;
}

export function titrationModel(s){
  const m=new Model(),glass={transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false},liquid={transparent:true,opacity:.8};
  m.box([3.6,.15,2.4],'#7c91a5',[-.4,-2,0]);m.rod([-1.5,-2,-.3],[-1.5,4.5,-.3],.07,'#8397a8');m.rod([-1.5,2,-.3],[0,2,-.3],.07,'#8397a8');
  const buret=m.mesh(new T.CylinderGeometry(.15,.15,3.7,40,1,true),'#c3e2ec',[0,2.35,0],glass);buret.renderOrder=3;
  const filled=Math.max(0,1-s.level/50)*3.5;
  if(filled>0)m.mesh(new T.CylinderGeometry(.12,.12,filled,32),'#80b7e1',[0,.55+filled/2,0],liquid);
  m.rod([0,.5,0],[0,.12,0],.05,'#8aa5bb');m.rod([-.25,.4,0],[.25,.4,0],.065,'#c2410c');
  const outline=[new T.Vector2(.85,-1.8),new T.Vector2(.9,-1.7),new T.Vector2(.25,-.55),new T.Vector2(.25,-.15)];
  const flask=m.mesh(new T.LatheGeometry(outline,48),'#c3e2ec',[0,0,0],glass);flask.renderOrder=4;
  const h=Math.min(1.05,.25+(s.volume||30)*.012),rTop=.85-h*.5;
  m.mesh(new T.CylinderGeometry(Math.max(.3,rTop),.82,h,40),s.color||'#d8edf6',[0,-1.79+h/2,0],liquid).name='vloeistof-erlenmeyer';
  for(let v=0;v<=50;v+=5){const y=4.1-v/50*3.5;m.rod([-.18,y,.02],[-.1,y,.18],.01,'#16233b');if(v%10===0)m.label(String(v),[.53,y,.1],.18);}
  m.label('buret · mL',[.6,4.6,0],.26);m.label('erlenmeyer',[1.3,-1.3,0],.26);
  // De oorspronkelijke vergroting blijft bepalend voor nauwkeurig aflezen.
  if(s.showReading)m.label(nf(s.level)+' mL',[.85,.75,0],.28);
  if(s.flow){const drops=Array.from({length:3},()=>m.ball(.045,'#81bbde',[0,0,0]));m.tick=t=>drops.forEach((d,i)=>{d.position.y=.08-((t*1.8+i/3)%1)*1.2;});}
  return m;
}

export function indicatorModel(indicators,ph){
  const m=new Model();
  indicators.forEach((ind,i)=>{const x=(i%5-2)*2.2,z=i<5?0:-2.6,rgb=ind.rgb.map((v,k)=>Math.round(238+(v-238)*ind.alpha)),color='rgb('+rgb.join(',')+')';
    m.mesh(new T.CylinderGeometry(.23,.23,1.8,40,1,true),'#c3e2ec',[x,.4,z],{transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false});
    m.mesh(new T.CylinderGeometry(.21,.21,1.1,32),color,[x,.05,z],{transparent:true,opacity:.8});m.mesh(new T.CylinderGeometry(.28,.28,.1,24),'#b8cadb',[x,-.6,z]);
    m.label(ind.name,[x,-1.1,z],.22);
  });
  m.label('Indicatoren bij pH '+ph.toLocaleString('nl-NL'),[0,2.1,-1],.38);return m;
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

export function circuitModel(elements){
  const m=new Model(),dots=[];if(!elements.length){m.label('Bouw eerst een schakeling in 2D',[0,0,0],.45);return m;}
  const all=elements.flatMap(e=>e.type==='draad'?[e.a,e.b]:[{x:e.x,y:e.y}]),xs=all.map(p=>p.x),ys=all.map(p=>p.y),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,s=10/Math.max(500,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys));
  const point=p=>[(p.x-cx)*s,.12,(p.y-cy)*s];
  m.box([12,.12,9],'#dce5ef',[0,-.12,0]);
  for(const e of elements){
    if(e.type==='draad'){const a=point(e.a),b=point(e.b);m.rod(a,b,.035,'#b85e3b');if(Math.abs(e.current||0)>.00001){const d=m.ball(.07,'#2059be',a);dots.push({d,a:new T.Vector3(...a),b:new T.Vector3(...b),I:e.current});}continue;}
    const p=point(e),lamp=/lamp/.test(e.type),battery=/batterij|voeding/.test(e.type),meter=/meter/.test(e.type),switcher=/schakelaar|toggle/.test(e.type),r=/weerstand/.test(e.type);
    const group=new T.Group();group.position.set(...p);group.rotation.y=-(e.ang||0);m.g.add(group);
    const add=o=>{m.g.remove(o);group.add(o);return o;};
    if(lamp){add(m.mesh(new T.CylinderGeometry(.24,.3,.18,24),'#8295a7',[0,.1,0]));const glow=Math.min(1,Math.abs(e.power||0)/2);add(m.ball(.3,glow>.02?'#ffce55':'#d4e4ee',[0,.45,0],{transparent:true,opacity:.65,emissive:glow>.02?'#ffb828':'#000000',emissiveIntensity:glow*1.8}));add(m.rod([-.1,.25,0],[.1,.45,0],.025,'#d58926'));}
    else if(battery){add(m.box([1.1,.65,.7],'#687d94',[0,.32,0]));add(m.rod([-.35,.6,0],[-.35,.8,0],.06,'#16233b'));add(m.rod([.35,.6,0],[.35,.8,0],.06,'#c2410c'));}
    else if(meter){add(m.box([.9,.55,.75],'#4379a8',[0,.3,0]));}
    else if(switcher){add(m.box([.8,.1,.5],'#c4d1dc',[0,.05,0]));add(m.rod([-.3,.16,0],[.3,e.closed?.16:.65,0],.045,'#a55b31'));}
    else if(r){const rr=add(m.mesh(new T.CylinderGeometry(.14,.14,.7,24),'#cda77a',[0,.2,0]));rr.rotation.z=Math.PI/2;}
    else add(m.box([.7,.35,.5],'#92a8bb',[0,.18,0]));
    for(const term of e.terminals||[])m.ball(.04,'#c2410c',point(term));
    m.label(e.name+(e.value?' · '+e.value:''),[p[0],.95,p[2]],.22);
  }
  m.tick=t=>dots.forEach(({d,a,b,I},i)=>{const f=((t*Math.min(1,Math.abs(I)*.3)+i*.27)*(I>0?-1:1)%1+1)%1;d.position.lerpVectors(a,b,f);});return m;
}

export function radiationModel(kind){
  const m=new Model(),nucleus=(p,n,center,r=.14)=>{
    const N=p+n;for(let i=0;i<N;i++){const phi=i*2.39996323,yy=1-2*(i+.5)/N,rad=Math.cbrt((i%7+1)/7)*Math.cbrt(N)*r*.8,rr=Math.sqrt(1-yy*yy);m.ball(r,i<p?'#c2410c':'#397bb2',[center[0]+Math.cos(phi)*rr*rad,center[1]+yy*rad,center[2]+Math.sin(phi)*rr*rad]);}
  };
  if(kind==='shield'){
    const barriers=[[-1.5,.045,'#f3e5bb','papier'],[0,.16,'#a5b5c3','aluminium'],[2,.5,'#697e8e','lood']];
    for(const [x,w,c,label] of barriers){m.box([w,3.6,1.8],c,[x,0,0],{transparent:true,opacity:.65});m.label(label,[x,-2.2,0],.25);}
    for(const [y,end,c,label] of [[1.2,-1.55,'#c2410c','α'],[0,-.1,'#1d4fd8','β'],[-1.2,4.2,'#7d31a4','γ']]){if(label==='γ'){m.arrow([-3.5,y,0],[1.7,y,0],c);m.arrow([2.3,y,0],[end,y,0],'#b594ca',.025);}else m.arrow([-3.5,y,0],[end,y,0],c);m.label(label,[-4,y,0],.32);}
    m.label('γ wordt verzwakt, niet volledig gestopt',[1,-3.1,0],.28);return m;
  }
  if(kind==='alpha'){nucleus(82,124,[-1.5,0,0]);nucleus(2,2,[2,0,0],.2);m.arrow([-.1,0,0],[1.5,0,0]);m.label('²¹⁰Po → ²⁰⁶Pb + α',[0,-2,0],.38);m.label('α: 2 protonen + 2 neutronen',[2,1.5,0],.28);}
  else if(kind==='beta'){nucleus(7,7,[-1.5,0,0],.25);m.ball(.14,'#1d4fd8',[2,.4,0]);m.arrow([-.5,0,0],[1.6,.4,0],'#1d4fd8');m.arrow([-.5,0,0],[1.6,-.7,0],'#65758a');m.label('elektron (β⁻)',[2,1.3,0],.28);m.label('antineutrino',[2,-1.3,0],.26);m.label('¹⁴C → ¹⁴N + e⁻ + antineutrino',[0,-2.3,0],.32);}
  else{nucleus(27,33,[-1.5,0,0],.18);const ps=Array.from({length:80},(_,i)=>new T.Vector3(.1+i*.05,Math.sin(i*.4)*.2,0));const curve=new T.CatmullRomCurve3(ps);m.mesh(new T.TubeGeometry(curve,100,.028,8,false),'#7d31a4');m.arrow([3.8,0,0],[4.4,0,0],'#7d31a4');m.label('γ: energie weg, kernsamenstelling gelijk',[.2,-2,0],.35);}
  m.label('Schematisch kernmodel · niet op schaal',[0,2.5,0],.28);return m;
}
