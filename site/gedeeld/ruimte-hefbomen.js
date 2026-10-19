import {T,Model} from './ruimte-viewer.js';

export function leverModel(read,arm){
  const state=read(),{c,topic}=state,m=new Model(),lever=new T.Group();m.g.name='hefboom-model';m.g.add(lever);
  const add=o=>{m.g.remove(o);lever.add(o);return o;};
  add(m.box([3,.09,.36],'#bd9865',[1.5-c.pivot,0,0]));
  const support=new T.Shape();support.moveTo(-.18,-.38);support.lineTo(.18,-.38);support.lineTo(0,-.05);support.closePath();m.mesh(new T.ExtrudeGeometry(support,{depth:.5,bevelEnabled:false}),'#9bafc3',[c.pivot-1.5,0,-.25]);
  m.label('D',[c.pivot-1.5,-.65,.2],.22);
  const force=(x,dx,dy,color,label)=>{const before=m.g.children.length;m.arrow([x-c.pivot,0,.02],[x-c.pivot+dx,dy,.02],color,.022);for(const o of m.g.children.slice(before))add(o);const text=m.label(label,[x-c.pivot+dx,dy+(dy<0?-.15:.15),.1],.22);add(text);};
  if(topic<2){
    const a=c.angle*Math.PI/180;force(c.point,.65*Math.cos(a),.65*Math.sin(a),'#c2410c','F');add(m.ball(.045,'#c2410c',[c.point-c.pivot,0,0]));
    if(state.mode!=='explain'||state.step>=1)add(m.rod([c.point-c.pivot-1.5*Math.cos(a),-1.5*Math.sin(a),0],[c.point-c.pivot+1.5*Math.cos(a),1.5*Math.sin(a),0],.008,'#8d99a7'));
    if(state.mode==='free'||state.solved||state.mode==='explain'&&state.step>=2){const foot=arm(c.pivot,c.point,c.angle);add(m.rod([0,0,.05],[foot.x-c.pivot,foot.y,.05],.016,'#1d4fd8'));add(m.label('loodrechte arm',[(foot.x-c.pivot)/2,foot.y/2+.2,.1],.2));}
  }else if(state.mode==='free'&&c.workshop&&(topic===2||topic===4)){
    const balance=window.Hefbomen.model.balance(c);
    c.weights.forEach((w,i)=>{const stacked=c.weights.slice(0,i).filter(a=>Math.abs(a.x-w.x)<.2).length;add(m.box([.22,.22,.25],'#d1e3d5',[w.x-c.pivot,-.25-stacked*.24,0]));force(w.x,0,-.65,'#c2410c',balance.items[i].F+' N');});
    if(topic===4&&c.mass>0)force(1.5,0,-.8,'#55647e','Fz');
  }else{
    force(c.left,0,-.6,'#c2410c','F₁');force(c.right,0,c.couple?.6:-.6,'#1d4fd8','F₂');if(topic===4&&c.mass>0&&(state.task?.hide!=='Z'||state.mode==='free'||state.solved||state.mode==='explain'&&state.step>=3))force(1.5,0,-.8,'#55647e','Fz');
  }
  const sync=()=>{const s=read();lever.position.x=s.c.pivot-1.5;lever.rotation.z=-(s.tilt||0)*Math.PI/180;};sync();m.sync=sync;return m;
}

export function pulleyModel(read){
  const state=read(),{c}=state,m=new Model(),kind=c.kind,n={fixed:1,loose:2,two:2,four:4}[kind];
  const V=(x,y,z=0)=>[(x-400)/100,(350-y)/100,z];
  const parts=[],ropes=[];
  m.box([4.6,.12,.6],'#8b9eae',V(400,55));
  const wheel=(x,moving)=>{
    const group=new T.Group();m.g.add(group);const add=o=>{m.g.remove(o);group.add(o);return o;};
    const disc=add(m.mesh(new T.CylinderGeometry(.3,.3,.16,48),'#9fb4c9'));disc.rotation.x=Math.PI/2;
    add(m.mesh(new T.TorusGeometry(.29,.035,12,48),'#647b92',[0,0,.09]));
    add(m.rod([-.23,0,.12],[.23,0,.12],.016,'#546e84'));add(m.ball(.045,'#273f55',[0,0,.13]));
    const rope=add(m.mesh(new T.TorusGeometry(.315,.023,10,48,Math.PI),'#6d533b',[0,0,.02]));if(moving)rope.rotation.z=Math.PI;
    parts.push({group,x,moving});if(!moving)m.rod(V(x,55),V(x,70),.025,'#657d92');return group;
  };
  if(kind==='fixed')wheel(350,false);if(kind==='loose')wheel(350,true);if(kind==='two'){wheel(350,true);wheel(410,false);}if(kind==='four'){wheel(290,true);wheel(350,false);wheel(410,true);wheel(470,false);}
  const load=m.box([.8,.5,.6],'#bd9865',[0,0,0]);load.name='last';
  const hand=m.ball(.07,'#fff8e6',[0,0,.02]);hand.name='vrij-touweinde';
  const arrowGroup=new T.Group();m.g.add(arrowGroup);const before=m.g.children.length;m.arrow([0,0,0],[0,kind==='loose'?.55:-.55,0],'#c2410c',.026);for(const o of m.g.children.slice(before)){m.g.remove(o);arrowGroup.add(o);}arrowGroup.name='trekkracht';
  const makeRope=(a,b)=>{const rod=m.rod(V(...a),V(...b),.022,'#6d533b');ropes.push({rod,a,b});};
  // Functies worden ook bij iedere beeldverversing met dezelfde touwstand gebruikt.
  const endpoints=s=>{
    const y=270-s.pull/n*100,free=150+s.pull*100,loose=200-s.pull*100;
    if(kind==='fixed')return [[[320,y],[320,100]],[[380,100],[380,free]]];
    if(kind==='loose')return [[[320,55],[320,y]],[[380,y],[380,loose]]];
    if(kind==='two')return [[[320,55],[320,y]],[[380,y],[380,100]],[[440,100],[440,free]]];
    return [[[260,55],[260,y]],[[320,y],[320,100]],[[380,100],[380,y]],[[440,y],[440,100]],[[500,100],[500,free]]];
  };
  for(const [a,b] of endpoints(c))makeRope(a,b);
  const connector=m.rod([0,0,0],[0,.45,0],.022,'#657d92');
  const brackets=kind==='four'?[290,410].map(x=>({x,rod:m.rod(V(x,270),V(x,310),.025,'#657d92')})):[];
  const crossbar=kind==='four'?m.rod(V(290,310),V(410,310),.04,'#657d92'):null;
  const label=m.label('last',[0,0,.5],.22);
  const handx=kind==='fixed'||kind==='loose'?380:kind==='two'?440:500;
  const sync=()=>{
    const s=read().c,y=270-s.pull/n*100,free=kind==='loose'?200-s.pull*100:150+s.pull*100,loadx=kind==='fixed'?320:350,top=kind==='fixed'?y:y+45;
    for(const p of parts)p.group.position.set(...V(p.x,p.moving?y:100));
    load.position.set(...V(loadx,top+25));label.position.copy(load.position).add(new T.Vector3(0,0,.5));
    hand.position.set(...V(handx,free,.02));arrowGroup.position.copy(hand.position);
    const ep=endpoints(s);ropes.forEach(({rod},i)=>{const a=new T.Vector3(...V(...ep[i][0])),b=new T.Vector3(...V(...ep[i][1])),d=b.clone().sub(a),len=d.length();rod.scale.y=len/rod.geometry.parameters.height;rod.position.copy(a).add(b).multiplyScalar(.5);if(len>0)rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());});
    connector.visible=kind!=='fixed';connector.position.set(...V(loadx,y+22.5));if(crossbar)crossbar.position.y=V(0,y+40)[1];for(const b of brackets)b.rod.position.set(...V(b.x,y+20));
    m.g.userData.lift=s.pull/n;m.g.userData.freeEnd=hand.position.toArray();m.g.userData.forceOrigin=arrowGroup.position.toArray();
  };
  sync();m.sync=sync;return m;
}
