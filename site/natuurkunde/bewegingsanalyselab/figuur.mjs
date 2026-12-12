import {line,text,palette} from '../../lo/sportbeeld.mjs';
import {fmt} from '../../lo/sportlab.mjs';
import {jointAngle, release} from './model.mjs';

const ink = '#1c3548';
const blue = '#165b9b';
const green = '#127056';
const warm = '#a04416';

function fillShape(ctx, fill, draw, outline) {
  ctx.beginPath();
  draw();
  ctx.closePath();
  ctx.fillStyle=fill;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle=outline;
    ctx.lineWidth=1.2;
    ctx.stroke();
  }
}

function limb(ctx,a,b,start,end,fill,contour) {
  ctx.save();
  ctx.translate(...a);
  ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
  const size=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const gradient=ctx.createLinearGradient(0,-start,0,start);
  gradient.addColorStop(0,fill[0]);
  gradient.addColorStop(.55,fill[1]);
  gradient.addColorStop(1,fill[2]);
  fillShape(ctx,gradient,()=>{
    ctx.moveTo(-start*.43,-start*.5);
    ctx.bezierCurveTo(size*.17,-start*1.12,size*.57,-start*.75,size*.91,-end);
    ctx.quadraticCurveTo(size+end*.47,-end*.90,size+end*.42,0);
    ctx.quadraticCurveTo(size+end*.38,end*.98,size*.90,end);
    ctx.bezierCurveTo(size*.62,end*.40,size*.26,start*.91,-start*.25,start*.69);
    ctx.quadraticCurveTo(-start*.66,start*.27,-start*.43,-start*.5);
  },contour);
  ctx.restore();
}

function shoe(ctx, ankle, toe, scale) {
  ctx.save();
  ctx.translate(...ankle);
  ctx.rotate(Math.atan2(toe[1]-ankle[1],toe[0]-ankle[0]));
  const unit=scale/200;
  ctx.scale(unit,unit);
  fillShape(ctx,'#273d51',()=>{
    ctx.moveTo(-13,-6);ctx.quadraticCurveTo(-1,-10,8,-3);
    ctx.bezierCurveTo(16,3,26,1,36,3);
    ctx.quadraticCurveTo(43,7,40,13);
    ctx.lineTo(-13,13);ctx.quadraticCurveTo(-18,10,-13,-6);
  },ink);
  line(ctx,[[-12,12],[22,13],[39,11]],'#f7e9d8',3.3);
  line(ctx,[[7,-1],[3,4],[12,2],[9,6],[18,4]],'#a5c2d4',1.8);
  ctx.restore();
}

function athlete(ctx,pose,F,scale,opacity=1) {
  const local=scale/200;
  const skin=['#eab791','#be7954','#86472f'];
  const farSkin=['#d99571','#a2644d','#784833'];
  const dark=['#577d99','#354d68','#23344c'];
  const cloth=['#6797b2','#2e667e','#1c465a'];
  const drawLeg=(leg,i)=> {
    const hips=F({...pose.hip,x:pose.hip.x+(i?-.025:0)});
    const knee=F(leg.knee),ankle=F(leg.ankle);
    limb(ctx,knee,ankle,12*local,6*local,i?farSkin:skin,'#754633');
    limb(ctx,hips,knee,22*local,10*local,i?farSkin:skin,'#754633');
    const short=[hips[0]+(knee[0]-hips[0])*.48,hips[1]+(knee[1]-hips[1])*.48];
    limb(ctx,hips,short,24*local,17*local,dark,ink);
    limb(ctx,[ankle[0]+(knee[0]-ankle[0])*.13,ankle[1]+(knee[1]-ankle[1])*.13],ankle,7*local,6.5*local,
      ['#f7f2e7','#dee8eb','#9cb0bc'],'#8197a4');
    shoe(ctx,ankle,F(leg.toe),scale);
  };
  const drawArm=(arm,i)=>{
    const shoulder=F({...pose.shoulder,x:pose.shoulder.x+(i?-.028:0)});
    const elbow=F(arm.elbow),hand=F(arm.hand);
    limb(ctx,shoulder,elbow,13*local,8*local,i?farSkin:skin,'#754633');
    limb(ctx,elbow,hand,8*local,4.7*local,i?farSkin:skin,'#754633');
    const sleeve=[shoulder[0]+(elbow[0]-shoulder[0])*.29,shoulder[1]+(elbow[1]-shoulder[1])*.29];
    limb(ctx,shoulder,sleeve,15*local,12*local,cloth,ink);
    const handEnd=[hand[0]+(hand[0]-elbow[0])*.14,hand[1]+(hand[1]-elbow[1])*.14];
    limb(ctx,hand,handEnd,5*local,4*local,i?farSkin:skin,'#754633');
    line(ctx,[[hand[0],hand[1]],handEnd],'#f1b895',Math.max(1,local));
  };
  ctx.save();
  ctx.globalAlpha=opacity;
  drawArm(pose.arms[1],1);
  drawLeg(pose.legs[1],1);
  drawLeg(pose.legs[0],0);
  const hip=F(pose.hip), shoulder=F(pose.shoulder), neck=F(pose.neck);
  limb(ctx,shoulder,neck,10*local,10*local,skin,'#754633');

  ctx.save();
  ctx.translate(...hip);
  ctx.rotate(Math.atan2(shoulder[1]-hip[1],shoulder[0]-hip[0])+Math.PI/2);
  ctx.scale(local,local);
  const shirt=ctx.createLinearGradient(-33,0,30,0);
  shirt.addColorStop(0,'#1c4962');shirt.addColorStop(.55,'#397b95');shirt.addColorStop(1,'#6fa4b8');
  fillShape(ctx,shirt,()=>{
    ctx.moveTo(-26,12);
    ctx.bezierCurveTo(-29,-18,-24,-48,-29,-70);
    ctx.bezierCurveTo(-35,-92,-25,-105,-12,-103);
    ctx.quadraticCurveTo(7,-95,16,-104);
    ctx.bezierCurveTo(36,-91,34,-71,24,-51);
    ctx.bezierCurveTo(17,-32,23,-12,21,5);
    ctx.quadraticCurveTo(2,15,-26,12);
  },ink);
  fillShape(ctx,'#ebaa52',()=>{
    ctx.moveTo(-30,-75);ctx.quadraticCurveTo(-7,-57,27,-66);
    ctx.lineTo(24,-55);ctx.quadraticCurveTo(-7,-48,-26,-62);
  });
  line(ctx,[[-22,-39],[-18,-20],[-22,6]],'#a3bfcc',1.3);
  line(ctx,[[-24,7],[0,9],[20,3]],'#173b53',2);
  ctx.restore();

  const head=F(pose.head);
  ctx.save();
  ctx.translate(...head);
  ctx.rotate(Math.atan2(head[1]-neck[1],head[0]-neck[0])+Math.PI/2);
  ctx.scale(local,local);
  fillShape(ctx,'#c98b64',()=>{
    ctx.moveTo(-12,19);ctx.bezierCurveTo(-24,10,-25,-12,-15,-24);
    ctx.bezierCurveTo(-3,-34,17,-28,20,-15);
    ctx.quadraticCurveTo(21,-7,26,0);ctx.lineTo(21,3);
    ctx.quadraticCurveTo(21,10,19,14);ctx.quadraticCurveTo(19,22,10,24);ctx.quadraticCurveTo(-1,23,-4,19);
  },'#643d2d');
  fillShape(ctx,'#392b2b',()=>{
    ctx.moveTo(-17,15);ctx.bezierCurveTo(-29,0,-26,-22,-12,-28);
    ctx.quadraticCurveTo(14,-35,21,-16);
    ctx.quadraticCurveTo(12,-18,8,-16);ctx.quadraticCurveTo(0,-5,-5,-6);
    ctx.quadraticCurveTo(-12,-7,-13,4);ctx.lineTo(-11,11);
  });
  line(ctx,[[11,-8],[17,-9]],'#422b2a',1.7);
  line(ctx,[[13,-4],[17,-4]],'#332625',2.2);
  line(ctx,[[13,9],[19,9]],'#824d42',1.4);
  line(ctx,[[-10,-2],[-7,-1],[-9,4]],'#915b3f',1.1);
  ctx.restore();
  drawArm(pose.arms[0],0);
  ctx.restore();
}

function dot(ctx,x,y,r,color) {
  ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
  ctx.fillStyle=color;ctx.fill();
}

function arrow(ctx,a,b,color,width=4) {
  if (Math.hypot(b[0]-a[0],b[1]-a[1]) < 4) return;
  line(ctx,[a,b],color,width);
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
  fillShape(ctx,color,()=>{
    ctx.moveTo(...b);
    ctx.lineTo(b[0]-12*Math.cos(angle-.46),b[1]-12*Math.sin(angle-.46));
    ctx.lineTo(b[0]-12*Math.cos(angle+.46),b[1]-12*Math.sin(angle+.46));
  });
}

function angle(ctx,F,a,b,c) {
  const [x,y]=F(b);
  const [ax,ay]=F(a),[cx,cy]=F(c);
  const start=Math.atan2(ay-y,ax-x),end=Math.atan2(cy-y,cx-x);
  const diff=Math.atan2(Math.sin(end-start),Math.cos(end-start));
  ctx.beginPath();
  ctx.arc(x,y,28,start,start+diff,diff<0);
  ctx.strokeStyle='#fff';ctx.lineWidth=7;ctx.stroke();
  ctx.strokeStyle=warm;ctx.lineWidth=3;ctx.stroke();
  const turn=start+diff/2;
  const label=fmt(jointAngle(a,b,c),0)+'°';
  text(ctx,label,x+48*Math.cos(turn),y+48*Math.sin(turn)+5,warm,18,'center');
}

function joints(ctx,F,pose) {
  for (const point of [pose.hip,pose.shoulder,pose.arms[0].elbow,pose.legs[0].knee,pose.legs[0].ankle]) {
    const [x,y]=F(point);
    dot(ctx,x,y,6,'#fff');dot(ctx,x,y,3.8,warm);
  }
  angle(ctx,F,pose.hip,pose.legs[0].knee,pose.legs[0].ankle);
}

function com(ctx,F,c) {
  const [x,y]=F(c);
  dot(ctx,x,y,9,'#fff');dot(ctx,x,y,6,green);
  line(ctx,[[x-9,y],[x+9,y]],green,2);
  line(ctx,[[x,y-9],[x,y+9]],green,2);
  return [x,y];
}

function floor(ctx,width,height,y,trailShift=0,grid=true) {
  const gradient=ctx.createLinearGradient(0,0,0,y);
  gradient.addColorStop(0,'#edf5fa');gradient.addColorStop(1,'#fcfdfe');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,width,height);
  if (grid) {
    for(let i=20;i<width;i+=36) line(ctx,[[i,0],[i,y]],'#d3e2ec',.65);
    for(let i=y-36;i>0;i-=36) line(ctx,[[0,i],[width,i]],'#d3e2ec',.65);
  }
  const floorColor=ctx.createLinearGradient(0,y,0,height);
  floorColor.addColorStop(0,'#cfdee1');floorColor.addColorStop(1,'#e3eaeb');
  ctx.fillStyle=floorColor;ctx.fillRect(0,y,width,height-y);
  line(ctx,[[0,y],[width,y]],'#365166',2.6);
  for(let i=-40;i<width+40;i+=36) {
    const x=i-trailShift%36;
    line(ctx,[[x,y],[x-24,y+31]],'#a7bdc6',1.3);
  }
}

function throwScene(scene, result, path, t, axes, other, config) {
  const {ctx,width,height}=scene;
  const ground=height-42, left=48, right=width-35;
  const ymax=Math.max(2.2,...path.map(p=>p.y),...(other?.map(p=>p.y)||[]));
  const xmax=Math.max(5,path.at(-1).x,other?.at(-1).x||0);
  const scale=Math.min((right-left)/(xmax+.5),(ground-37)/(ymax+.5));
  const chartWidth=(xmax+.5)*scale;
  const F=p=>[left+p.x*scale,ground-p.y*scale];
  floor(ctx,width,height,ground,0,false);
  const step=xmax>38?10:xmax>16?5:xmax>8?2:1;
  for(let x=0;x<=xmax+.35;x+=step) {
    const X=F({x,y:0})[0];
    line(ctx,[[X,ground],[X,ground-(ymax+.4)*scale]],'#ccdde8');
    text(ctx,fmt(x)+' m',X,ground+26,'#314b60',16,'center');
  }
  const vStep=ymax>18?5:ymax>7?2:1;
  for(let y=vStep;y<=ymax+.3;y+=vStep) {
    const Y=F({x:0,y})[1];
    line(ctx,[[left,Y],[left+chartWidth,Y]],'#ccdde8');
    text(ctx,fmt(y),left-10,Y+5,'#314b60',17,'right');
  }
  if (other) line(ctx,other.map(F),palette[3],3,[7,6]);
  if (axes) {
    line(ctx,path.map(F),blue,2.4,[4,6]);
    const start=F(path[0]), angle=config.angle*Math.PI/180;
    arrow(ctx,start,[start[0]+55*Math.cos(angle),start[1]-55*Math.sin(angle)],warm,3);
    text(ctx,config.angle+'°',start[0]+49,start[1]+15,warm,18);
  }
  const insetScale= Math.max(scale,125);
  if (insetScale>scale) {
    ctx.fillStyle='#f9fcff';
    ctx.fillRect(width-159,10,150,234);
    ctx.strokeStyle='#becfda';
    ctx.strokeRect(width-159,10,150,234);
    text(ctx,'Werpbeweging',width-84,32,ink,16,'center');
    const inset=p=>[width-103+p.x*insetScale,231-p.y*insetScale*.91];
    ctx.save();ctx.beginPath();ctx.rect(width-158,35,147,207);ctx.clip();
    athlete(ctx,result.pose,inset,insetScale);
    if (t<release) dot(ctx,...inset(result.ball),6,warm);
    if (axes) joints(ctx,inset,result.pose);
    ctx.restore();
  } else athlete(ctx,result.pose,F,scale);
  dot(ctx,...F(result.ball),7,'#fff');
  dot(ctx,...F(result.ball),5,warm);
}

export function paintMotion(scene, id, result, options) {
  const {ctx,width,height}=scene;
  const {axes,ref,path,referencePath,config,time}=options;
  if (id==='werpen') {
    throwScene(scene,result,path,time,axes,referencePath,config);
    return;
  }
  const ground=height-48;
  const scale=id==='springen'?116:149;
  const anchor=id==='lopen'?width*.47:width*.46;
  const F=p=>[anchor+p.x*scale,ground-p.y*scale];
  floor(ctx,width,height,ground,id==='lopen'?result.distance*scale:0);
  ctx.beginPath();
  const [hx]=F(result.pose.hip);
  ctx.ellipse(hx,ground+2,75,10,0,0,2*Math.PI);
  ctx.fillStyle='#37577526';ctx.fill();
  if (ref) athlete(ctx,ref.pose,F,scale,.28);
  athlete(ctx,result.pose,F,scale);
  text(ctx,result.phase,22,30,ink,23);
  if (id==='lopen') {
    text(ctx,fmt(result.distance,2)+' m',width-28,height-14,ink,21,'right');
    arrow(ctx,[width-136,ground-36],[width-45,ground-36],blue,3);
    if (axes) {
      joints(ctx,F,result.pose);
      const points=options.trace.map(p=>F(p));
      line(ctx,points,blue,2,[4,4]);
    }
  }
  if (id==='springen' && axes) {
    const at=com(ctx,F,result.com);
    line(ctx,options.trace.map(F),green,2,[4,5]);
    const maxPixels=115;
    const weightLen=Math.min(maxPixels,result.gravity/19);
    const reactionLen=Math.min(maxPixels,result.groundForce/19);
    arrow(ctx,[at[0]+20,at[1]],[at[0]+20,at[1]+weightLen],warm);
    text(ctx,'Zwaartekracht',at[0]+33,at[1]+weightLen+7,warm,19);
    if (reactionLen>0) {
      const fx=F(result.pose.legs[0].ankle)[0]-28;
      arrow(ctx,[fx,ground],[fx,ground-reactionLen],blue);
      text(ctx,'Grondreactie',fx-13,ground-reactionLen+8,blue,19,'right');
    }
    joints(ctx,F,result.pose);
  }
  if (id==='kracht') {
    const [x,y]=F(result.bar);
    line(ctx,[[x-28,y],[x+28,y]],ink,5);
    for(const delta of [-20,20]) {
      ctx.fillStyle='#263c50';ctx.fillRect(x+delta-4,y-15,8,30);
      ctx.fillStyle='#7491a7';ctx.fillRect(x+delta-4,y-12,2,24);
    }
    if (axes) {
      joints(ctx,F,result.pose);
      const [hipX,hipY]=F(result.pose.hip),[kneeX,kneeY]=F(result.pose.legs[0].knee);
      line(ctx,[[x,y],[x,ground-3]],warm,2,[5,5]);
      arrow(ctx,[x,y+10],[x,y+Math.min(90,16+result.force/11)],warm);
      line(ctx,[[hipX,hipY],[x,hipY]],green,3);
      line(ctx,[[kneeX,kneeY],[x,kneeY]],blue,3,[4,3]);
      text(ctx,'Werklijn last',x+11,y+38,warm,19);
      text(ctx,'Heup · knie',width-22,height-14,ink,19,'right');
    }
  }
  if (id==='balans' && axes) {
    const [a,b]=result.support.map(x=>F({x,y:0})[0]);
    ctx.fillStyle='#3d917f45';ctx.fillRect(a,ground-4,b-a,25);
    line(ctx,[[a,ground+20],[a,ground+10],[b,ground+10],[b,ground+20]],green,3);
    const [x,y]=com(ctx,F,result.com);
    line(ctx,[[x,y],[x,ground+18]],result.margin>=0?green:warm,2,[5,5]);
    text(ctx,'Steunvlak (zijaanzicht)',(a+b)/2,height-10,green,19,'center');
    text(ctx,'Zwaartepunt',x+18,y-10,green,19);
  }
}
