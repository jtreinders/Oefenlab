import {T,Model} from './ruimte-viewer.js';
// Dezelfde krachtenschaal als in 2D (window.Hefbomen.krachtSchaal): een vast lijntje met het aantal newton.
// Zonder schaal (open opgave of schematische tekening) staat er dat de pijlen niet op schaal zijn.
function schaalLijn(m,sch,[x,y,z],lengte){
  if(!sch){m.label('Krachtpijlen niet op schaal',[x,y,z],.18);return;}
  const vrij={depthTest:false,depthWrite:false};
  for(const [a,b] of [[[x,y,z],[x+lengte,y,z]],[[x,y-.06,z],[x,y+.06,z]],[[x+lengte,y-.06,z],[x+lengte,y+.06,z]]]){const staaf=m.rod(a,b,.014,'#16233b',vrij);staaf.renderOrder=30;staaf.name='krachtenschaal';}
  const tekst=sch.N.toLocaleString('nl-NL')+' N';m.label(tekst,[x+lengte+.1+tekst.length*.055,y,z],.2);
}

export function leverModel(read,arm){
  const state=read(),{c,topic}=state,m=new Model(),lever=new T.Group();m.g.name='hefboom-model';m.g.add(lever);
  const add=o=>{m.g.remove(o);lever.add(o);return o;};
  add(m.box([3,.09,.36],'#bd9865',[1.5-c.pivot,0,0]));
  const support=new T.Shape();support.moveTo(-.18,-.38);support.lineTo(.18,-.38);support.lineTo(0,-.05);support.closePath();m.mesh(new T.ExtrudeGeometry(support,{depth:.5,bevelEnabled:false}),'#9bafc3',[c.pivot-1.5,0,-.25]);
  m.label('D',[c.pivot-1.5,-.65,.2],.22);
  const force=(x,dx,dy,color,label)=>{const before=m.g.children.length;m.arrow([x-c.pivot,0,.02],[x-c.pivot+dx,dy,.02],color,.022);for(const o of m.g.children.slice(before))add(o);const text=m.label(label,[x-c.pivot+dx,dy+(dy<0?-.15:.15),.1],.22);add(text);};
  const open=state.mode==='practice'&&!state.solved,werkplaats=state.mode==='free'&&c.workshop&&(topic===2||topic===4),balk=topic===4?c.mass*10:0;
  const sch=open||topic===6?null:window.Hefbomen.krachtSchaal(topic<2?[c.F]:werkplaats?[...c.weights.map(w=>w.mass*10),balk]:[c.F1,c.F2,balk],100);
  // 100 eenheden in 2D is hier 0,8. Een kracht van 0 N krijgt geen pijl.
  const lang=(F,vast)=>open||topic===6?vast:sch?F*sch.px*.008:0;
  if(sch||open||topic===6)schaalLijn(m,sch,sch?[-.4,-1.25,.2]:[0,-1.25,.2],.32);
  if(topic<2){
    const a=c.angle*Math.PI/180;force(c.point,lang(c.F,.65)*Math.cos(a),lang(c.F,.65)*Math.sin(a),'#c2410c','F');add(m.ball(.045,'#c2410c',[c.point-c.pivot,0,0]));
    if(state.mode!=='explain'||state.step>=1)add(m.rod([c.point-c.pivot-1.5*Math.cos(a),-1.5*Math.sin(a),0],[c.point-c.pivot+1.5*Math.cos(a),1.5*Math.sin(a),0],.008,'#8d99a7'));
    if(state.mode==='free'&&c.guides!==false||state.solved||state.mode==='explain'&&state.step>=2){const foot=arm(c.pivot,c.point,c.angle);add(m.rod([0,0,.05],[foot.x-c.pivot,foot.y,.05],.016,'#1d4fd8'));add(m.label('loodrechte arm',[(foot.x-c.pivot)/2,foot.y/2+.2,.1],.2));}
  }else if(state.mode==='free'&&c.workshop&&(topic===2||topic===4)){
    const balance=window.Hefbomen.model.balance(c);
    c.weights.forEach((w,i)=>{const stacked=c.weights.slice(0,i).filter(a=>Math.abs(a.x-w.x)<.2).length;add(m.box([.22,.22,.25],'#d1e3d5',[w.x-c.pivot,-.25-stacked*.24,0]));force(w.x,0,-lang(w.mass*10,.65),'#c2410c',balance.items[i].F+' N');});
    if(topic===4&&c.mass>0)force(1.5,0,-lang(balk,.8),'#55647e','Fz');
  }else{
    force(c.left,0,-lang(c.F1,.6),'#c2410c','F₁');force(c.right,0,(c.couple?1:-1)*lang(c.F2,.6),'#1d4fd8','F₂');if(topic===4&&c.mass>0&&(state.task?.hide!=='Z'||state.mode==='free'||state.solved||state.mode==='explain'&&state.step>=3))force(1.5,0,-lang(balk,.8),'#55647e','Fz');
  }
  const sync=()=>{const s=read();lever.position.x=s.c.pivot-1.5;lever.rotation.z=-(s.tilt||0)*Math.PI/180;};sync();m.sync=sync;return m;
}

export function pulleyModel(read){
  const state=read(),{c}=state,model=window.Hefbomen.model,geometry=model.pulleyGeometry(c.kind,c.pull),m=new Model();
  const V=(x,y,z=0)=>[(x-400)/100,(350-y)/100,z];
  const parts=[],ropes=[],brackets=[];
  m.box([4.6,.12,.6],'#8b9eae',V(400,55));
  for(const w of geometry.wheels){
    const group=new T.Group();m.g.add(group);const add=o=>{m.g.remove(o);group.add(o);return o;};
    const disc=add(m.mesh(new T.CylinderGeometry(.3,.3,.16,48),'#9fb4c9'));disc.rotation.x=Math.PI/2;
    add(m.mesh(new T.TorusGeometry(.29,.035,12,48),'#647b92',[0,0,.09]));
    add(m.rod([-.23,0,.12],[.23,0,.12],.016,'#546e84'));add(m.ball(.045,'#273f55',[0,0,.13]));
    const rope=add(m.mesh(new T.TorusGeometry(.3,.022,10,48,Math.PI),'#6d533b',[0,0,.02]));if(w.moving)rope.rotation.z=Math.PI;
    parts.push(group);if(!w.moving)m.rod(V(w.x,55),V(w.x,70),.025,'#657d92');
    else if(c.kind!=='loose'&&c.kind!=='two')brackets.push({x:w.x,rod:m.rod(V(w.x,w.y),V(w.x,w.y+40),.025,'#657d92')});
  }
  geometry.segments.forEach(segment=>ropes.push(m.rod(V(...segment.a),V(...segment.b),.022,c.highlight&&segment.support?'#c2410c':'#6d533b')));
  const movingXs=geometry.wheels.filter(w=>w.moving).map(w=>w.x);if(geometry.anchor.moving&&c.kind!=='fixed')movingXs.push(geometry.anchor.x);
  const crossbar=movingXs.length>1?m.rod(V(Math.min(...movingXs),geometry.y+40),V(Math.max(...movingXs),geometry.y+40),.04,'#657d92'):null;
  const anchor=m.ball(.05,'#273f55',V(geometry.anchor.x,geometry.anchor.y));
  const load=m.box([.8,.5,.6],'#bd9865',[0,0,0]);load.name='last';
  const hand=m.ball(.1,'#fff8e6',[0,0,.02]);hand.name='vrij-touweinde';
  const arrowGroup=new T.Group();m.g.add(arrowGroup);const before=m.g.children.length;
  // Alleen op schaal als de trekkracht ook in 2D te zien is.
  const bekend=state.solved||state.mode==='explain'&&state.step>=3||state.mode==='free'&&c.guides!==false;
  const krachten=model.pulley(geometry.n,c.load,c.pull),sch=bekend?window.Hefbomen.krachtSchaal([krachten.load],80):null;
  m.arrow([0,0,0],[0,-geometry.free.direction*(sch?krachten.force*sch.px/100:.55),0],'#c2410c',.026);
  for(const o of m.g.children.slice(before)){m.g.remove(o);arrowGroup.add(o);}arrowGroup.name='trekkracht';
  schaalLijn(m,sch,sch?V(590,25):V(400,25),.4);
  const connector=c.kind!=='fixed'?m.rod([0,0,0],[0,.45,0],.022,'#657d92'):null;
  const label=m.label('last',[0,0,.5],.22);
  const setRod=(rod,a,b)=>{if(!rod)return;const A=new T.Vector3(...V(...a)),B=new T.Vector3(...V(...b)),d=B.clone().sub(A),len=d.length();rod.visible=len>1e-8;if(!rod.visible)return;rod.scale.y=len/rod.geometry.parameters.height;rod.position.copy(A).add(B).multiplyScalar(.5);rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());};
  const sync=()=>{
    const s=read().c,geo=model.pulleyGeometry(s.kind,s.pull),top=c.kind==='fixed'?geo.y:geo.y+45;
    parts.forEach((group,i)=>group.position.set(...V(geo.wheels[i].x,geo.wheels[i].y)));
    ropes.forEach((rod,i)=>setRod(rod,geo.segments[i].a,geo.segments[i].b));
    brackets.forEach(({x,rod})=>setRod(rod,[x,geo.y],[x,geo.y+40]));
    if(crossbar)setRod(crossbar,[Math.min(...movingXs),geo.y+40],[Math.max(...movingXs),geo.y+40]);
    if(connector)setRod(connector,[geo.loadX,geo.y],[geo.loadX,top]);
    anchor.position.set(...V(geo.anchor.x,geo.anchor.y));load.position.set(...V(geo.loadX,top+25));label.position.copy(load.position).add(new T.Vector3(0,0,.5));
    hand.position.set(...V(geo.free.x,geo.free.y,.02));arrowGroup.position.copy(hand.position);
    m.g.userData={lift:geo.height,n:geo.n,ropeLength:geo.ropeLength,segments:geo.segments,freeEnd:hand.position.toArray(),forceOrigin:arrowGroup.position.toArray(),forceDirection:geo.free.direction};
  };
  sync();m.sync=sync;return m;
}
