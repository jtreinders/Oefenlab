/* Een lokale, vraaggestuurde 3D-kijkstand. De app blijft eigenaar van de proef. */
import * as T from './three/three.module.min.js';
import {OrbitControls} from './three/addons/controls/OrbitControls.js';

export {T};
export function dispose(group){
  const seen=new Set();group.traverse(o=>{if(o.geometry&&!seen.has(o.geometry)){seen.add(o.geometry);o.geometry.dispose();}
    for(const m of [o.material].flat().filter(Boolean))if(!seen.has(m)){seen.add(m);if(m.map&&!seen.has(m.map)){seen.add(m.map);m.map.dispose();}m.dispose();}});
}
export class Model {
  constructor(){this.g=new T.Group();this.labels=[];this.cache=new Map();}
  mat(color,options={}){const key=color+JSON.stringify(options);if(!this.cache.has(key))this.cache.set(key,new T.MeshStandardMaterial({color,roughness:.48,metalness:.08,...options}));return this.cache.get(key);}
  mesh(geometry,color,pos=[0,0,0],options={}){const m=new T.Mesh(geometry,this.mat(color,options));m.position.set(...pos);this.g.add(m);return m;}
  box(size,color,pos,options){return this.mesh(new T.BoxGeometry(...size),color,pos,options);}
  ball(r,color,pos,options){return this.mesh(new T.SphereGeometry(r,28,20),color,pos,options);}
  rod(a,b,r,color,options){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();if(len<1e-6)return null;const m=this.mesh(new T.CylinderGeometry(r,r,len,16),color,A.clone().add(B).multiplyScalar(.5).toArray(),options);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;}
  arrow(a,b,color='#c2410c',r=.045){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();if(len<.001)return;const dir=d.clone().normalize(),head=Math.min(.35,len*.25),end=B.clone().addScaledVector(dir,-head);const shaft=this.rod(a,end.toArray(),r,color,{depthTest:false,depthWrite:false});if(shaft)shaft.renderOrder=30;const m=this.mesh(new T.ConeGeometry(r*3,head,20),color,B.clone().addScaledVector(dir,-head/2).toArray(),{depthTest:false,depthWrite:false});m.renderOrder=30;m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);}
  label(text,pos,scale=.4){if(!text)return;const c=document.createElement('canvas');let ctx=c.getContext('2d');ctx.font='700 64px "Atkinson Hyperlegible",sans-serif';c.width=Math.min(2048,Math.max(96,Math.ceil(ctx.measureText(String(text)).width)+32));c.height=96;ctx=c.getContext('2d');ctx.fillStyle='#fffffff2';ctx.fillRect(0,0,c.width,96);ctx.fillStyle='#16233b';ctx.font='700 64px "Atkinson Hyperlegible",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(text),c.width/2,48,c.width-16);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,transparent:true}));s.scale.set(scale*c.width/96,scale,1);s.position.set(...pos);s.renderOrder=20;s.userData.text=String(text);this.g.add(s);this.labels.push(s);return s;}
}

export class RuimteViewer {
  constructor(config){
    this.config=config;this.mode='2d';this.paused=false;this.reduced=matchMedia('(prefers-reduced-motion: reduce)');this.lastKey=null;this.current=null;this.time=0;this.last=0;
    this.el=document.createElement('section');this.el.className='ol-ruimte';this.el.dataset.mode='2d';this.el.setAttribute('aria-label','2D- en 3D-weergave');
    this.el.innerHTML='<div class="ol-ruimte-balk ol-ruimte-keuze"><button type="button" data-view="2d" aria-pressed="true">2D</button><button type="button" data-view="3d" aria-pressed="false">3D</button></div><div class="ol-ruimte-content"></div><div data-panel hidden><div class="ol-ruimte-balk"><button type="button" data-camera="left" aria-label="Draai 3D-beeld linksom">↶</button><button type="button" data-camera="right" aria-label="Draai 3D-beeld rechtsom">↷</button><button type="button" data-camera="in" aria-label="Zoom in op het 3D-beeld">+</button><button type="button" data-camera="out" aria-label="Zoom uit op het 3D-beeld">−</button><button type="button" data-camera="home">Beginstand</button><label><input type="checkbox" data-labels checked> Labels</label></div><p class="ol-ruimte-info" data-description></p><p class="ol-ruimte-info" role="status" data-status></p></div>';
    config.anchor.before(this.el);this.content=this.el.querySelector('.ol-ruimte-content');this.content.append(config.anchor);
    this.host=document.createElement('div');this.host.className='ol-ruimte-beeld';this.host.hidden=true;this.content.append(this.host);
    this.panel=this.el.querySelector('[data-panel]');this.status=this.el.querySelector('[data-status]');this.el.querySelector('[data-description]').textContent=config.description;
    for(const type of ['keydown','keyup'])this.host.addEventListener(type,e=>{if(config.keepSpace&&e.code==='Space')return;e.stopPropagation();});
    this.el.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>this.setMode(b.dataset.view));
    this.el.querySelectorAll('[data-camera]').forEach(b=>b.onclick=()=>this.move(b.dataset.camera));
    this.el.querySelector('[data-labels]').onchange=()=>{this.labels();this.render();};
    this.timer=setInterval(()=>{
      if(document.hidden)return;
      const available=!!this.config.read();this.el.querySelector('.ol-ruimte-keuze').hidden=!available;
      if(!available&&this.mode==='3d')this.setMode('2d');
      if(this.mode==='3d'){this.syncVisual();this.update();}
    },250);
    window.addEventListener('pagehide',e=>{if(e.persisted)return;clearInterval(this.timer);cancelAnimationFrame(this.raf);this.observer?.disconnect();this.controls?.dispose();if(this.current)dispose(this.current.g);this.renderer?.dispose();},{once:true});
  }
  visual(){return this.config.visual?.()||this.config.anchor;}
  syncVisual(){
    const visual=this.visual();if(this.hiddenVisual!==visual){this.hiddenVisual?.removeAttribute('data-ruimte-hidden');this.hiddenVisual=visual;}
    if(this.mode!=='3d')return;
    visual.setAttribute('data-ruimte-hidden','');
    const r=visual.getBoundingClientRect(),p=this.content.getBoundingClientRect();
    this.host.style.left=(r.left-p.left)+'px';this.host.style.top=(r.top-p.top)+'px';this.host.style.width=r.width+'px';this.host.style.height=Math.max(180,r.height)+'px';this.resize();
  }
  async setMode(mode){
    if(this.loading)return;cancelAnimationFrame(this.raf);this.raf=0;
    this.hiddenVisual?.removeAttribute('data-ruimte-hidden');this.mode=mode;this.el.dataset.mode=mode;this.panel.hidden=mode==='2d';this.host.hidden=mode==='2d';
    this.el.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mode)));
    if(mode==='2d')return;
    this.syncVisual();
    if(!this.renderer){this.loading=true;try{this.init();this.status.textContent='';}catch(e){this.loading=false;await this.setMode('2d');this.panel.hidden=false;this.status.textContent='3D is op dit apparaat niet beschikbaar. Je kunt verder werken in 2D.';this.el.querySelector('[data-view="3d"]').disabled=true;return;}this.loading=false;}
    this.resize();this.update(true);this.last=performance.now();this.loop(this.last);
  }
  init(){
    this.renderer=new T.WebGLRenderer({antialias:true,alpha:false});this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));this.renderer.setClearColor('#f3f6fb');this.renderer.outputColorSpace=T.SRGBColorSpace;
    const canvas=this.renderer.domElement;canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',this.config.title+' in 3D. Pijltjestoetsen draaien, plus en min zoomen, Home herstelt.');this.host.append(canvas);
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.status.textContent='De 3D-weergave is onderbroken. Kies 2D om verder te werken.';cancelAnimationFrame(this.raf);});
    canvas.onkeydown=e=>{const key={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'in','=':'in','-':'out',Home:'home'}[e.key];if(key){e.preventDefault();this.move(key);}};
    this.scene=new T.Scene();this.scene.add(new T.HemisphereLight(0xffffff,0x8495a9,2.0));const light=new T.DirectionalLight(0xffffff,2.8);light.position.set(5,9,12);this.scene.add(light);const fill=new T.DirectionalLight(0xffffff,.7);fill.position.set(-6,2,-4);this.scene.add(fill);
    this.camera=new T.PerspectiveCamera(38,1,.01,500);this.camera.position.set(7,5,15);this.controls=new OrbitControls(this.camera,canvas);this.controls.enableDamping=false;this.controls.enablePan=false;this.controls.minDistance=2;this.controls.maxDistance=80;this.controls.addEventListener('change',()=>this.render());
    this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(this.host);
  }
  update(force=false){try{const input=this.config.read();if(!input){this.setMode('2d');return;}if(!force&&input.key===this.lastKey){if(!window.OefenlabAnimatie?.paused)this.current?.sync?.();this.render();this.status.textContent=input.note||'';return;}const next=input.build();if(!next?.g)return;const first=!this.current;this.lastKey=input.key;if(this.current){this.scene.remove(this.current.g);dispose(this.current.g);}this.current=next;delete this.el.dataset.error;this.scene.add(next.g);this.labels();if(first||force)this.fit();this.render();this.el.dataset.sceneKey=String(input.key).slice(0,80);this.el.dataset.ready='true';this.status.textContent=input.note||'';}catch(e){this.status.textContent='Dit beeld kan nog niet in 3D worden getoond. De 2D-opgave blijft beschikbaar.';this.el.dataset.error=String(e);}}
  labels(){const on=this.el.querySelector('[data-labels]').checked;for(const s of this.current?.labels||[])s.visible=on;}
  fit(){if(!this.current)return;const bounds=new T.Box3().setFromObject(this.current.g),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());if(!Number.isFinite(size.x)||size.length()===0)return;this.controls.target.copy(center);this.distance=Math.max(4,Math.max(size.y,size.x/this.camera.aspect)/(2*Math.tan(this.camera.fov*Math.PI/360))*1.25+size.z/2);this.camera.position.copy(center).add(new T.Vector3(.25,.2,1).normalize().multiplyScalar(this.distance));this.controls.minDistance=Math.max(.4,this.distance*.15);this.controls.maxDistance=this.distance*4;this.camera.far=Math.max(500,this.distance*8);this.camera.updateProjectionMatrix();this.controls.update();}
  move(key){if(!this.controls)return;if(key==='home'){this.fit();return;}const v=this.camera.position.clone().sub(this.controls.target),s=new T.Spherical().setFromVector3(v);if(key==='left')s.theta-=.2;if(key==='right')s.theta+=.2;if(key==='up')s.phi=Math.max(.1,s.phi-.2);if(key==='down')s.phi=Math.min(Math.PI-.1,s.phi+.2);if(key==='in')s.radius=Math.max(this.controls.minDistance,s.radius*.8);if(key==='out')s.radius=Math.min(this.controls.maxDistance,s.radius*1.25);this.camera.position.copy(this.controls.target).add(new T.Vector3().setFromSpherical(s));this.controls.update();this.render();}
  resize(){if(!this.renderer||!this.host.clientWidth||!this.host.clientHeight)return;this.renderer.setSize(this.host.clientWidth,this.host.clientHeight,false);this.camera.aspect=this.host.clientWidth/this.host.clientHeight;this.camera.updateProjectionMatrix();this.render();}
  render(){if(this.renderer&&this.scene&&this.camera){for(const label of this.current?.labels||[]){if(label.userData.atomCenter){const center=label.userData.atomCenter,dir=this.camera.position.clone().sub(center).normalize();label.position.copy(center).addScaledVector(dir,label.userData.radius*1.03);}}this.renderer.render(this.scene,this.camera);}}
  loop(now){if(this.mode!=='3d'||document.hidden){this.raf=requestAnimationFrame(t=>this.loop(t));return;}const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.paused=!!window.OefenlabAnimatie?.paused;let changed=false;if(!this.paused&&this.current?.sync){this.current.sync();changed=true;}if(!this.paused&&!this.reduced.matches&&this.current?.tick){this.time+=dt;this.current.tick(this.time,dt);changed=true;}if(changed)this.render();this.raf=requestAnimationFrame(t=>this.loop(t));}
}
