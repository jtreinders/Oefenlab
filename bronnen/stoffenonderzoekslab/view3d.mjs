import * as THREE from '../../gedeeld/three/three.module.min.js';
import {OrbitControls} from '../../gedeeld/three/addons/controls/OrbitControls.js';
import {materials,substances,mixtures,measurements,immersion} from './engine.mjs';
export function createView(host,onSelect){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.append(renderer.domElement);
 renderer.domElement.setAttribute('aria-label','Draaibare proefopstelling. Gebruik ook de knoppen Draaien en Inzoomen.');
 const scene=new THREE.Scene();scene.background=new THREE.Color('#f7f9fd');
 const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(5,4.5,7);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.4,0);controls.enablePan=false;controls.minDistance=5;controls.maxDistance=15;controls.addEventListener('change',()=>renderer.render(scene,camera));let lastMode='';
 scene.add(new THREE.HemisphereLight(0xffffff,0x9ca8bb,2));const light=new THREE.DirectionalLight(0xffffff,2.5);light.position.set(4,7,5);scene.add(light);
 const group=new THREE.Group();scene.add(group);let selectable=[];
 function mesh(geo,color,x,y,z=0,opacity=1,name=''){
  const obj=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,transparent:opacity<1,opacity,roughness:.55,depthWrite:opacity===1,side:THREE.DoubleSide}));obj.position.set(x,y,z);obj.userData.name=name;group.add(obj);if(name)selectable.push(obj);return obj;
 }
 const box=(x,y,z,w,h,d,c,opacity=1,name='')=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,opacity,name);
 const cyl=(x,y,r,h,c,opacity=1,name='')=>mesh(new THREE.CylinderGeometry(r,r,h,40,1,name==='Bekerglas'),c,x,y,0,opacity,name);
 function beaker(x,y,r,h,fill,color){cyl(x,y+h/2,r,h,'#b6c7d8',.14,'Bekerglas');cyl(x,y+fill/2,r*.94,Math.max(.005,fill),color,.45,'Vloeistof');}
 function label(value,x,y,z){const canvas=document.createElement('canvas');canvas.width=128;canvas.height=64;const ctx=canvas.getContext('2d');ctx.fillStyle='#16233b';ctx.font='bold 36px Arial';ctx.textAlign='center';ctx.fillText(String(value),64,44);const texture=new THREE.CanvasTexture(canvas),obj=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthTest:false}));obj.position.set(x,y,z);obj.scale.set(.4,.2,1);group.add(obj);}
 function clear(){while(group.children.length){const x=group.children[0];group.remove(x);x.geometry?.dispose();x.material.map?.dispose();x.material.dispose();}selectable=[];}
 function update(s){if(lastMode!==s.mode){lastMode=s.mode;camera.position.set(5,4.5,7);controls.target.set(0,1.4,0);controls.update();}clear();const m=measurements(s),mat=materials[s.material],p=s.t;box(0,-.06,0,5,.1,3,'#e3e9f1');
  if(s.mode==='tank'){
   box(0,1.5,0,4,3,2,'#b6c7d8',.09,'Watertank');box(0,1,0,3.94,2,1.94,'#8cc9e1',.30,'Water');
   const side=.7*Math.cbrt(s.volume/20),target=m.behaviour==='Drijft'?2+side*(.5-m.fraction):m.behaviour==='Zweeft'?1:side/2;
   box(0,3.5+(target-3.5)*p,0,side,side,side,mat.color,1,s.material);
  }else if(s.mode==='cylinder'||s.mode==='immersion'){
   const level=s.mode==='immersion'?m.end:s.level,max=s.mode==='immersion'?100:s.max;
   beaker(0,0,.464,2.6,level/max*2.6,'#8cc9e1');box(0,-.01,0,1.3,.08,1.3,'#aab8c9');
   const step=max===100?2:max===200?5:10;
   for(let v=0;v<=max;v+=step){box(.36,v/max*2.6,.33,v%(step*5)===0?.20:.10,.012,.025,'#16233b');if(v%(step*5)===0)label(v,.75,v/max*2.6,.33);}
   if(s.mode==='immersion'){const z=immersion(s);let obj=s.object==='metalen voorwerp'?cyl(0,z.center*.26,z.rx*.26,z.ry*.52,'#7b8997',1,s.object):mesh(new THREE.SphereGeometry(1,32,24),s.object==='steen'?'#9c958c':'#caa9d8',0,z.center*.26,0,1,s.object);if(s.object!=='metalen voorwerp')obj.scale.set(z.rx*.26,z.ry*.26,z.rz*.26);}
  }else if(s.mode==='box'){
   const sc=.32;if(!s.cubes)box(0,s.h*sc/2,0,s.l*sc,s.h*sc,s.b*sc,mat.color,1,'Balk');if(s.cubes){let i=0;for(let y=0;y<s.h;y++)for(let x=0;x<s.l;x++)for(let z=0;z<s.b;z++){i++;if(!s.experiment||i<=Math.ceil(s.l*s.b*s.h*p))box((x-(s.l-1)/2)*sc,(y+.5)*sc,(z-(s.b-1)/2)*sc,sc*.96,sc*.96,sc*.96,mat.color,1,'Kubusje van 1 cm³');}}
  }else if(['compare','density','heat'].includes(s.mode)){
   const side=Math.cbrt(s.volume)/2.3,scale=s.mode==='heat'?m.thermal.visualScale:1;
   box(s.mode==='compare'?-1.2:0,side*scale/2,0,side*scale,side*scale,side*scale,mat.color,1,s.material);
   if(s.mode==='compare')box(1.2,side/2,0,side,side,side,materials[s.compare].color,1,s.compare);
  }else if(s.mode==='scale'){
   box(0,.3,0,3,.6,2,'#acbbcd',1,'Weegschaal');box(0,.64,0,3.2,.12,2.2,'#d1dbe5');
   if(s.load==='vast voorwerp')box(0,1.2,0,1,1,1,mat.color,1,s.material);else beaker(0,.7,.6,1.5,s.load==='glas met vloeistof'?s.liquid/100:0,'#8cc9e1');
  }else if(['mix','filter','solvent'].includes(s.mode)){
   const filt=s.mode==='filter',x=filt?-1.5:0,color=s.mix==='thee'&&s.extracted?'#be8d57':'#8cc9e1',remain=filt&&s.experiment?1-p:s.mode==='solvent'&&s.stage===2?1-.85*p:1;beaker(x,0,.65,2,1.35*remain,color);
   if(s.particle)for(let i=0;i<24;i++)mesh(new THREE.SphereGeometry(.035,8,8),'#23658c',x+Math.sin(i*2.4)*.5,(.1+(i%7)*.16)*remain,Math.cos(i*3.4)*.5,1,'Waterdeeltje (model)');
   if(s.stage||s.extracted)for(let i=0;i<36;i++){let xx=Math.sin(i*5.4)*.49,zz=Math.cos(i*3.7)*.49,yy=.15+(i*13%100)/100;const soluble=mixtures[s.mix].soluble;
    if(!soluble&&!filt)yy+=(.1-yy)*p;if(soluble&&s.mode==='mix')yy=.1+(yy-.1)*p;if(s.mode==='solvent')yy*=remain;
    if(!filt||!s.experiment||i/36>p)mesh(new THREE.SphereGeometry(s.particle?.055:soluble?.012:.04,8,8),s.mode==='solvent'?'#6d28d9':soluble?'#6d28d9':'#9c835b',x+xx,yy,zz,1);}
   if(filt){beaker(1.2,0,.6,1.8,s.poured?1.35*(.65/.6)**2*p:.01,color);mesh(new THREE.ConeGeometry(.8,.9,32,1,true),s.filter?'#eee6fb':'#b6c7d8',1.2,2.6,0,.8,'Filter').rotation.z=Math.PI;
    if(s.poured&&p>0){cyl(1.2,1.95,.035,.4,color,.8);if(!mixtures[s.mix].soluble||s.mix==='thee')for(let i=0;i<10;i++)mesh(new THREE.SphereGeometry(.045,8,8),'#9c835b',1.2+Math.sin(i)*.3,2.85,Math.cos(i)*.3,1,'Residu');else if(s.particle)for(let i=0;i<12;i++)mesh(new THREE.SphereGeometry(.04,8,8),'#6d28d9',1.2+Math.sin(i)*.4,.15+(i%5)*.2*p,Math.cos(i)*.4,1,'Opgeloste stof');}}
  }else{const a=substances[s.sample];cyl(0,1,.6,2,s.mode==='properties'?a.tint:'#d7c4ef',.75,'Stofmonster');cyl(0,2.1,.5,.2,'#aab8c9');if(s.dissolved)for(let i=0;i<20;i++)mesh(new THREE.SphereGeometry(.035,8,8),'#6d28d9',Math.sin(i)*.4,.2+(i%7)*.2*p,Math.cos(i)*.4,1,'Verdeelde stof');}
  resize();
 }
 function resize(){const w=host.clientWidth,h=host.clientHeight||440;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);}
 const observer=new ResizeObserver(resize);observer.observe(host);
 const ray=new THREE.Raycaster();renderer.domElement.addEventListener('click',e=>{const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hits=ray.intersectObjects(selectable);if(hits[0])onSelect(hits[0].object.userData.name);});
 return {update,turn(){const off=camera.position.clone().sub(controls.target);off.applyAxisAngle(new THREE.Vector3(0,1,0),Math.PI/8);camera.position.copy(controls.target).add(off);controls.update();},zoom(f){camera.position.sub(controls.target).multiplyScalar(f).add(controls.target);controls.update();},dispose(){observer.disconnect();controls.dispose();clear();renderer.dispose();renderer.domElement.remove();}};
}
