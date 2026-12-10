import * as T from '../../gedeeld/three/three.module.min.js';
import {svg, fmt} from '../mechatronica/lab.js';
import {forward, limits, obstacles, rad, types} from './model.js';
const v=([x,y,z])=>new T.Vector3(x,z,-y);
const material=(color,metalness=.25,roughness=.46)=>new T.MeshStandardMaterial({color,metalness,roughness});
const paint=material(0xf69826), white=material(0xcfdce1), steel=material(0x9caeb7,.78), dark=material(0x303f4b),
  black=material(0x18272e), rubber=material(0x263e46,0,.8), copper=material(0xb66a32), blue=material(0x4ea2be);
const yAxis=new T.Vector3(0,1,0);
function mesh(group,geometry,mat) {
  const part=new T.Mesh(geometry,mat);
  part.castShadow=true;part.receiveShadow=true;group.add(part);return part;
}
function box(group,dimensions,position,mat){
  const part=mesh(group,new T.BoxGeometry(...dimensions),mat);part.position.copy(position);return part;
}
function cylinder(group,a,b,r1,r2,mat,sides=28) {
  const delta=new T.Vector3().subVectors(b,a);
  if(delta.lengthSq()<1e-10)return;
  const part=mesh(group,new T.CylinderGeometry(r2,r1,delta.length(),sides),mat);
  part.position.copy(a).lerp(b,.5);
  part.quaternion.setFromUnitVectors(yAxis,delta.normalize());
  return part;
}
const moved=(a,b)=>a.clone().add(b);
function housing(group, a,b, radius, mat) {
  const mid=a.clone().lerp(b,.45);
  cylinder(group,a,mid,radius*.92,radius,mat,12);
  cylinder(group,mid,b,radius,radius*.62,mat,12);
  const delta=b.clone().sub(a).normalize();
  const off=new T.Vector3(-delta.y,delta.x,.14).normalize().multiplyScalar(radius*.77);
  cylinder(group,moved(a,off),moved(b,off),.012,.013,rubber,8);
  cylinder(group,moved(mid,off.clone().multiplyScalar(-1)),moved(b,off.clone().multiplyScalar(-.65)),radius*.30,radius*.19,steel,12);
}
function joint(group,origin,direction,r,mat) {
  const at=t=>origin.clone().addScaledVector(direction,t);
  cylinder(group,at(-r*.57),at(r*.45),r,r,mat,36);
  cylinder(group,at(r*.45),at(r*.72),r*.9,r*.82,dark,36);
  cylinder(group,at(r*.72),at(r*.83),r*.65,r*.65,steel,36);
  const axis = Math.abs(direction.y)>.9?new T.Vector3(1,0,0):yAxis;
  const cross=new T.Vector3().crossVectors(direction,axis).normalize();
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4;
    const pos=at(r*.84).addScaledVector(axis,Math.cos(angle)*r*.72).addScaledVector(cross,Math.sin(angle)*r*.72);
    cylinder(group,pos,pos.clone().addScaledVector(direction,.006),r*.055,r*.053,black,6);
  }
  cylinder(group,at(r*.83),at(r*.86),r*.3,r*.3,black,24);
}
function manipulator(group,q,cobot,tool,closed){
  const {points,rotation,tcp}=forward(q), [bottom,base,elbow,tip]=points.map(v);
  const mat=cobot?white:paint;
  const dir=v([-Math.sin(q[0]*rad),Math.cos(q[0]*rad),0]);
  box(group,[.34,.045,.34],v([0,0,.024]),dark);
  for(const x of [-.134,.134])for(const y of [-.134,.134])cylinder(group,v([x,y,.046]),v([x,y,.065]),.015,.015,steel,6);
  cylinder(group,v([0,0,.047]),bottom,.139,.139,steel);
  cylinder(group,bottom,v([0,0,.16]),.136,.125,dark);
  cylinder(group,v([0,0,.16]),base,.13,.115,mat,12);
  housing(group,base,elbow,.084,mat);
  housing(group,elbow,tip,.066,mat);
  joint(group,base,dir,.109,mat);
  joint(group,elbow,dir,.089,mat);
  const flange=new T.Group();
  const cols=[0,1,2].map(i=>v(rotation.map(row=>row[i])));
  flange.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(cols[0],cols[2],cols[1].clone().negate()));
  flange.position.copy(tip);group.add(flange);
  const pos=(x,y,z)=>new T.Vector3(x,y,z);
  joint(flange,pos(-.028,0,0),pos(0,0,1),.061,mat);
  cylinder(flange,pos(-.044,0,0),pos(.038,0,0),.049,.045,steel);
  cylinder(flange,pos(.037,0,0),pos(.055,0,0),.048,.048,black);
  if(tool==='parallel'||tool==='triple'){
    box(flange,[.049,.108,.088],pos(.078,0,0),dark);
    const fingers=tool==='parallel'?2:3;
    for(let i=0;i<fingers;i++){
      const a=i*2*Math.PI/fingers,r=closed?.034:.064;
      const jaw=new T.Group();
      jaw.rotateX(a);flange.add(jaw);
      box(jaw,[.092,.022,.028],pos(.136,r,0),steel);
      box(jaw,[.028,.018,.026],pos(.183,r-.012,0),rubber);
    }
  }else if(tool==='vacuum'||tool==='magnet'){
    cylinder(flange,pos(.053,0,0),pos(.112,0,0),.034,.029,steel);
    cylinder(flange,pos(.112,0,0),pos(.144,0,0),.027,.058,tool==='vacuum'?rubber:dark);
    cylinder(flange,pos(.144,0,0),pos(.151,0,0),.058,.057,tool==='vacuum'?blue:copper);
  }else{
    cylinder(flange,pos(.052,0,0),pos(.105,0,0),.03,.024,dark);
    cylinder(flange,pos(.100,0,0),pos(.159,-.037,0),.025,.018,steel);
    cylinder(flange,pos(.159,-.037,0),pos(.191,-.067,0),.018,.006,tool==='weld'?copper:blue);
  }
  return tcp;
}
function gantry(group,q,type){
  const [a,b,c,d]=q.map(i=>i/100);
  if(type==='cart'){
    for(const y of [-.61,.61]){
      for(const x of [-.7,.7])box(group,[.065,1.08,.065],v([x,y,.54]),steel);
      box(group,[1.52,.07,.092],v([0,y,1.03]),dark);
      box(group,[1.49,.017,.041],v([0,y,1.077]),steel);
    }
    const x=.62*a,y=.5*b,t=[x,y,.48+.38*c];
    box(group,[.11,.083,1.28],v([x,0,1.10]),paint);
    box(group,[.15,.087,.16],v([x,y,1.16]),dark);
    box(group,[.065,.67,.061],v([x,y,t[2]+.29]),steel);
    return t;
  }
  if(type==='cyl'){
    const angle=a*Math.PI*.88, r=.58+.29*b, z=.68+.37*c, end=[r*Math.cos(angle),r*Math.sin(angle),z];
    cylinder(group,v([0,0,.01]),v([0,0,.15]),.24,.21,dark);
    cylinder(group,v([0,0,.15]),v([0,0,1.21]),.065,.065,steel);
    joint(group,v([0,0,z]),yAxis,.11,paint);
    housing(group,v([0,0,z]),v(end),.055,paint);
    cylinder(group,v(end),v([end[0],end[1],z-.12]),.04,.024,steel);
    return [end[0],end[1],z-.12];
  }
  if(type==='scara'){
    const angle=a*2.7,bend=b*2.5;
    const elbow=[.45*Math.cos(angle),.45*Math.sin(angle),.83];
    const end=[elbow[0]+.37*Math.cos(angle+bend),elbow[1]+.37*Math.sin(angle+bend),.83];
    const tip=[end[0],end[1],.54+.17*c];
    cylinder(group,v([0,0,.01]),v([0,0,.82]),.112,.083,steel);
    housing(group,v([0,0,.83]),v(elbow),.068,white);
    housing(group,v(elbow),v(end),.056,white);
    for(const point of [[0,0,.83],elbow,end])joint(group,v(point),yAxis,.084,paint);
    cylinder(group,v(tip),v([end[0],end[1],1.01]),.034,.034,steel);
    const spin=d*2.8;
    box(group,[.11,.03,.044],v(tip),dark).rotation.y=spin;
    return tip;
  }
  const cap=1.34,target=[a*.25,b*.25,.54+c*.15];
  cylinder(group,v([0,0,cap]),v([0,0,cap+.07]),.57,.57,dark,42);
  cylinder(group,v(target),v([target[0],target[1],target[2]+.055]),.14,.14,steel,24);
  for(let i=0;i<3;i++){
    const angle=i*2*Math.PI/3, cx=Math.cos(angle), cy=Math.sin(angle);
    const top=[.51*cx,.51*cy,cap], end=[target[0]+.115*cx,target[1]+.115*cy,target[2]+.04];
    const dr=end[0]*cx+end[1]*cy-.51, dh=end[2]-cap, side=-end[0]*cy+end[1]*cx;
    const l1=.4,l2=Math.sqrt(.78**2-side**2);
    const beta=Math.atan2(dh,dr)-Math.acos(Math.max(-1,Math.min(1,(dr*dr+dh*dh+l1*l1-l2*l2)/(2*l1*Math.hypot(dr,dh)))));
    const seek=[(.51+l1*Math.cos(beta))*cx,(.51+l1*Math.cos(beta))*cy,cap+l1*Math.sin(beta)];
    joint(group,v(top),v([-cy,cx,0]),.084,paint);
    housing(group,v(top),v(seek),.042,paint);
    for(const shift of [-.032,.032]){
      const offset=v([-cy*shift,cx*shift,0]);
      cylinder(group,moved(v(seek),offset),moved(v(end),offset),.012,.012,black,10);
    }
  }
  return target;
}
function simpleFallback(parent){
  const drawing=svg(parent,'Schematische zijprojectie van de robot','0 0 640 400');
  return ({q,target,path=[],cell,type='six'})=>{
    const proj=([x,y,z])=>[272+157*x-83*y,340-167*z+44*y];
    const robot=forward(q).points;
    const joints=robot.map(proj);
    const line=(a,b,width,color)=>`<path d="M${a}L${b}" stroke-width="${width}" stroke="${color}" stroke-linecap="round"/>`;
    drawing.innerHTML=`<defs><linearGradient id="fallbackSteel"><stop stop-color="#526775"/><stop offset=".5" stop-color="#d0dce5"/><stop offset="1" stop-color="#5a7585"/></linearGradient></defs>
      <rect width="640" height="400" fill="#edf3f7"/><path d="M70 340l195-98 297 47-154 89Z" fill="#dde7ef" stroke="#90a5b6"/>
      <ellipse cx="273" cy="339" rx="58" ry="15" fill="#bccbd6"/><ellipse cx="272" cy="325" rx="39" ry="12" fill="url(#fallbackSteel)"/>
      ${cell?obstacles.map(o=>{const [x,y]=proj(o.max);return `<rect x="${x-50}" y="${y}" width="55" height="${(o.max[2]-o.min[2])*110}" fill="#b9c9b9" stroke="#456552"/>`;}).join(''):''}
      ${path.length?`<polyline points="${path.map(proj).join(' ')}" fill="none" stroke="#1b7189" stroke-width="3"/>`:''}
      ${joints.slice(1).map((b,i)=>line(joints[i],b,i===0?37:30,'#87501f')+line(joints[i],b,i===0?31:24,type==='cobot'?'#dce4ec':'#f3a448')).join('')}
      ${joints.slice(1).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===2?11:18}" fill="url(#fallbackSteel)" stroke="#3b5263" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="#425a6c"/>`).join('')}
      ${target?`<circle cx="${proj(target)[0]}" cy="${proj(target)[1]}" r="9" stroke="#185f7e" fill="none" stroke-width="2"/>`:''}
      <text x="20" y="27" fill="#24374a" font-family="sans-serif" font-size="16">Zijprojectie van zesassige arm · 3D niet beschikbaar</text>`;
  };
}
export function robotViewer(parent) {
  let renderer;
  try {renderer=new T.WebGLRenderer({antialias:true,alpha:false});}catch {return simpleFallback(parent);}
  const canvas=renderer.domElement;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Interactief ruimtelijk model met robot, assen en werkvlak');
  parent.append(canvas);
  renderer.setClearColor(0xeaf0f5);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xffffff,0x899aa3,2.4));
  const lamp=new T.DirectionalLight(0xfff1de,2.8);lamp.position.set(-2,4,3);
  lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.bias=-.0002;
  for(const j of ['left','bottom'])lamp.shadow.camera[j]=-2.5;
  for(const j of ['right','top'])lamp.shadow.camera[j]=2.5;
  scene.add(lamp);
  const ground=box(scene,[5.8,.025,5.8],v([0,0,-.015]),material(0xcedce6,.04,.78));
  ground.castShadow=false;
  const grid=new T.GridHelper(5.8,29,0x7994a6,0xb7c9d6);grid.position.y=.002;scene.add(grid);
  const camera=new T.PerspectiveCamera(34,1,.05,30);
  const cameras={iso:[1.14,1.35,2.03],front:[.06,1.06,2.75],right:[2.95,1.12,.09],top:[.15,3.33,.03]};
  let dynamic=new T.Group(), last;
  scene.add(dynamic);
  function paint(cameraId) {
    const width=Math.max(260,parent.clientWidth||620),height=Math.round(width*.625);
    renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));
    if(canvas.width!==Math.floor(width*renderer.getPixelRatio()))renderer.setSize(width,height,false);
    camera.aspect=width/height;camera.position.set(...cameras[cameraId]);
    camera.lookAt(.26,.64,0);camera.updateProjectionMatrix();renderer.render(scene,camera);
  }
  const resize=new ResizeObserver(()=>{if(last&&parent.clientWidth)paint(last.camera);});
  resize.observe(parent);
  const pathMat=new T.LineBasicMaterial({color:0x087290});
  const blockedMat=new T.LineBasicMaterial({color:0x9b4726});
  const reachMat=new T.LineBasicMaterial({color:0x557ca0,transparent:true,opacity:.63});
  const zoneMat=new T.MeshStandardMaterial({color:0xc14238,transparent:true,opacity:.19,depthWrite:false});
  const markMat=material(0x137787,.05);
  const reachCloud=[];
  for(let i=0;i<=22;i++){
    const yaw=limits[0][0]+i*(limits[0][1]-limits[0][0])/22;
    for(let j=0;j<=8;j++)for(let k=0;k<=8;k++){
      const shoulder=limits[1][0]+j*(limits[1][1]-limits[1][0])/8;
      const elbow=limits[2][0]+k*(limits[2][1]-limits[2][0])/8;
      const x=forward([yaw,shoulder,elbow,0,0,0]).tcp;
      if(x[2]>.065)reachCloud.push(v(x));
    }
  }
  const dotMat=new T.PointsMaterial({color:0x688fa6,size:.012,transparent:true,opacity:.38,depthWrite:false});
  function wire(points,mat,targetGroup=dynamic){
    const geometry=new T.BufferGeometry().setFromPoints(points.map(v));
    targetGroup.add(new T.Line(geometry,mat));
  }
  return params=>{
    const {q, type='six',tool='parallel',closed=false,camera='iso',target,path,blockedPath,cell=false,reach=false,part,hit}=params;
    last={camera};
    scene.remove(dynamic);
    dynamic.traverse(obj=>{
      obj.geometry?.dispose();
      if(obj.type==='AxesHelper')obj.material.dispose();
    });
    dynamic=new T.Group();scene.add(dynamic);
    const isArm=['six','cobot'].includes(type);
    const point=isArm?manipulator(dynamic,q,type==='cobot',tool,closed):gantry(dynamic,q,type);
    const axes=new T.AxesHelper(.22);
    axes.position.copy(v([0,0,.009]));axes.rotateX(-Math.PI/2);dynamic.add(axes);
    if(isArm){
      const tipAxes=new T.AxesHelper(.11);
      tipAxes.position.copy(v(point));
      const R=forward(q).rotation,col=i=>v(R.map(row=>row[i]));
      tipAxes.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(col(0),col(2),col(1).negate()));
      tipAxes.rotateX(-Math.PI/2);
      dynamic.add(tipAxes);
    }
    if(reach){
      if(isArm){
        dynamic.add(new T.Points(new T.BufferGeometry().setFromPoints(reachCloud),dotMat));
      }else if(type==='cart'){
        for(const z of [.10,.86])wire([[-.62,-.50,z],[.62,-.50,z],[.62,.50,z],[-.62,.50,z],[-.62,-.50,z]],reachMat);
        for(const x of [-.62,.62])for(const y of [-.50,.50])wire([[x,y,.10],[x,y,.86]],reachMat);
      }else {
        const radius={cyl:.87,scara:.82,delta:.35,six:1.11,cobot:1.11}[type];
        const heights={cyl:[.19,.93],scara:[.37,.71],delta:[.39,.69],six:[.045,.37],cobot:[.045,.37]}[type];
        for(const z of heights){
          const radii=type==='scara'?[radius,.27]:type==='cyl'?[radius,.29]:[radius];
          for(const r of radii)wire(Array.from({length:73},(_,i)=>[r*Math.cos(i*Math.PI/36),r*Math.sin(i*Math.PI/36),z]),reachMat);
        }
      }
    }
    if(path?.length>1)wire(path,pathMat);
    if(blockedPath?.length>1)wire(blockedPath,blockedMat);
    if(target){
      const marker=mesh(dynamic,new T.SphereGeometry(.027,16,12),markMat);
      marker.position.copy(v(target));marker.castShadow=false;
    }
    if(cell){
      const [table,bin,zone]=obstacles;
      const center=o=>o.min.map((n,i)=>(n+o.max[i])*.5);
      const dimensions=o=>o.max.map((n,i)=>n-o.min[i]);
      const [tx,ty,tz]=table.max;
      box(dynamic,[tx-table.min[0],.043,ty-table.min[1]],v([(tx+table.min[0])*.5,0,tz-.022]),steel);
      for(const x of [.58,1.03])for(const y of [-.49,.49])box(dynamic,[.04,.216,.04],v([x,y,.106]),dark);
      const [dx,dy,dz]=dimensions(bin);
      box(dynamic,[dx,dz,dy],v(center(bin)),blue);
      for(let i=0;i<5;i++)box(dynamic,[.014,.176,.014],v([bin.min[0]+.024+i*.04,bin.min[1]-.006,.346]),steel);
      const [zx,zy,zz]=dimensions(zone);
      const fence=box(dynamic,[zx,zz,zy],v(center(zone)),zoneMat);fence.castShadow=false;
      for(const y of [zone.min[1],zone.max[1]])for(const x of [zone.min[0],zone.max[0]])cylinder(dynamic,v([x,y,0]),v([x,y,zone.max[2]]),.012,.012,copper,10);
      box(dynamic,[.062,.03,.03],v([.90,-.385,.27]),dark);
      cylinder(dynamic,v([.90,-.385,.28]),v([.90,-.385,.372]),.005,.005,markMat,10);
    }
    if(part){
      const wp=box(dynamic,[.07,.05,.07],v(part),copper);
      wp.castShadow=true;
    }
    canvas.setAttribute('aria-label',types[type].name+'. Gereedschapspunt '+point.map(n=>fmt(n)).join(', ')+' meter.'+(hit?' Blokkade: '+hit+'.':''));
    paint(camera);
  };
}
