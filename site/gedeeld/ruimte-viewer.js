/* Een lokale, vraaggestuurde 3D-kijkstand. De app blijft eigenaar van de proef. */
import * as T from './three/three.module.min.js';
import {OrbitControls} from './three/addons/controls/OrbitControls.js';
import {SVGLoader} from './three/addons/loaders/SVGLoader.js';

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
  arrow(a,b,color='#c2410c',r=.045){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();if(len<.001)return;const dir=d.clone().normalize(),head=Math.min(.35,len*.25),end=B.clone().addScaledVector(dir,-head);this.rod(a,end.toArray(),r,color);const m=this.mesh(new T.ConeGeometry(r*3,head,20),color,B.clone().addScaledVector(dir,-head/2).toArray());m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);}
  label(text,pos,scale=.4){if(!text)return;const c=document.createElement('canvas');let ctx=c.getContext('2d');ctx.font='700 64px "Atkinson Hyperlegible",sans-serif';c.width=Math.min(2048,Math.max(96,Math.ceil(ctx.measureText(String(text)).width)+32));c.height=96;ctx=c.getContext('2d');ctx.fillStyle='#fffffff2';ctx.fillRect(0,0,c.width,96);ctx.fillStyle='#16233b';ctx.font='700 64px "Atkinson Hyperlegible",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(text),c.width/2,48,c.width-16);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,transparent:true}));s.scale.set(scale*c.width/96,scale,1);s.position.set(...pos);s.renderOrder=20;s.userData.text=String(text);this.g.add(s);this.labels.push(s);return s;}
}

// De vectorlessen blijven echte vlakke schema's: de derde dimensie geeft
// materiaal/dikte, zonder een extra krachtcomponent of andere berekening.
export function svgModel(svgs,profile='schema'){
  const model=new Model(),loader=new SVGLoader();let offset=0;
  for(const svg of svgs.slice(0,4)){
    const visible=n=>{for(let p=n;p&&p!==svg.parentElement;p=p.parentElement){const st=getComputedStyle(p);if(st.display==='none'||st.visibility==='hidden'||Number(st.opacity)===0)return false;}return true;};
    const clone=svg.cloneNode(true),original=[svg,...svg.querySelectorAll('*')],copies=[clone,...clone.querySelectorAll('*')];
    original.forEach((n,i)=>{const c=copies[i],s=getComputedStyle(n);for(const a of [...c.attributes])if(a.name.includes(':')&&!/^(xml|xmlns|xlink):/.test(a.name))c.removeAttribute(a.name);if(!visible(n)||n.closest('defs,clipPath,mask,pattern')){if(!n.closest('defs'))c.setAttribute('display','none');}
      for(const k of ['fill','fill-opacity','stroke','stroke-width','stroke-opacity','opacity','font-size','font-weight','text-anchor'])c.setAttribute(k,s.getPropertyValue(k));c.removeAttribute('class');c.removeAttribute('style');});
    // Verwijder verborgen takken voordat SVGLoader de geometrie uitleest.
    clone.querySelectorAll('[display="none"]').forEach(n=>n.remove());
    const box=svg.viewBox.baseVal,w=box.width||600,h=box.height||400,sc=8/Math.max(w,h),g=new T.Group();g.position.x=offset;offset+=8.8;
    // SVG2 gebruikt href; de lokale r160-loader verwacht de xlink-variant.
    clone.setAttributeNS('http://www.w3.org/2000/xmlns/','xmlns:xlink','http://www.w3.org/1999/xlink');
    clone.querySelectorAll('use').forEach(n=>{const href=n.getAttribute('href')||n.getAttribute('xlink:href');if(href)n.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',href);});
    const xml=new XMLSerializer().serializeToString(clone);if(new DOMParser().parseFromString(xml,'image/svg+xml').querySelector('parsererror'))throw Error('Ongeldige SVG voor 3D');
    const parsed=loader.parse(xml);let order=0;
    for(const path of parsed.paths){const style=path.userData.style,node=path.userData.node,opacity=Number(style.opacity??1);if(opacity<=0)continue;
      const z=(order++)*.025,fill=style.fill,stroke=style.stroke,depth=profile==='mechanics'?30:profile==='optics'?20:7;
      let color=path.color.getHex();
      if(String(fill).startsWith('url')){const id=String(fill).match(/#([^)'" ]+)/)?.[1],stop=id&&svg.querySelector('[id="'+CSS.escape(id)+'"] stop');color=stop?getComputedStyle(stop).stopColor:'#a9bfd3';}
      if(fill&&fill!=='none'){
        for(const shape of SVGLoader.createShapes(path)){
          let geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:12});
          let m;if(node.nodeName==='circle'&&profile==='mechanics'){geo.computeBoundingBox();const center=geo.boundingBox.getCenter(new T.Vector3()),size=geo.boundingBox.getSize(new T.Vector3());geo.dispose();geo=new T.CylinderGeometry(size.x/2,size.x/2,30,40);m=new T.Mesh(geo,model.mat(color));m.rotation.x=Math.PI/2;m.position.set(center.x,center.y,z+15);
          }else if(node.nodeName==='circle'&&profile==='particles'){
            geo.computeBoundingBox();const center=geo.boundingBox.getCenter(new T.Vector3()),size=geo.boundingBox.getSize(new T.Vector3());geo.dispose();geo=new T.SphereGeometry(Math.max(size.x,size.y)/2,24,16);m=new T.Mesh(geo,model.mat(path.color.getHex(),{transparent:opacity<1,opacity}));m.position.set(center.x,center.y,z+size.x*.15);
          }else{m=new T.Mesh(geo,model.mat(color,{side:T.DoubleSide,transparent:opacity*Number(style.fillOpacity??1)<1,opacity:opacity*Number(style.fillOpacity??1),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-order}));m.position.z=z;}
          m.renderOrder=order;g.add(m);
        }
      }
      let strokeColor=stroke;if(String(stroke).startsWith('url')){const id=String(stroke).match(/#([^)'" ]+)/)?.[1],stop=id&&svg.querySelector('[id="'+CSS.escape(id)+'"] stop');strokeColor=stop?getComputedStyle(stop).stopColor:'#647b92';}
      if(stroke&&stroke!=='none')for(const sub of path.subPaths){const points=sub.getPoints(12);if(points.length<2)continue;const geometry=SVGLoader.pointsToStroke(points,style);if(geometry){const m=new T.Mesh(geometry,model.mat(strokeColor,{side:T.DoubleSide,transparent:opacity*Number(style.strokeOpacity??1)<1,opacity:opacity*Number(style.strokeOpacity??1)}));m.position.z=z+depth+8;m.renderOrder=order;g.add(m);}}
    }
    g.scale.set(sc,-sc,sc);g.position.x-=w*sc/2+box.x*sc;g.position.y=(h/2+box.y)*sc;model.g.add(g);
    for(const node of svg.querySelectorAll('text')){if(!node.textContent.trim()||!visible(node)||node.closest('[hidden]'))continue;const st=getComputedStyle(node);if(st.display==='none')continue;let x=Number(node.getAttribute('x')||0),y=Number(node.getAttribute('y')||0);try{const m=svg.getCTM().inverse().multiply(node.getCTM()),p=new DOMPoint(x,y).matrixTransform(m);x=p.x;y=p.y;}catch{}if(x<box.x||x>box.x+w||y<box.y||y>box.y+h)continue;model.label(node.textContent,[g.position.x+x*sc,g.position.y-y*sc,.6],Math.min(.45,Math.max(.3,parseFloat(st.fontSize)*sc*2)));}
    for(const node of svg.querySelectorAll('line,path,polyline')){
      const st=getComputedStyle(node);if(st.markerEnd==='none'||!visible(node)||node.closest('defs,[hidden]'))continue;
      try{const length=node.getTotalLength();if(length<1)continue;const matrix=svg.getCTM().inverse().multiply(node.getCTM()),a=node.getPointAtLength(Math.max(0,length-12)).matrixTransform(matrix),b=node.getPointAtLength(length).matrixTransform(matrix);model.arrow([g.position.x+a.x*sc,g.position.y-a.y*sc,.3],[g.position.x+b.x*sc,g.position.y-b.y*sc,.3],st.stroke==='none'?'#c2410c':st.stroke,.025);}catch{}
    }
  }
  if(offset>8.8)model.g.position.x=-(offset-8.8)/2;
  return model;
}

export class RuimteViewer {
  constructor(config){
    this.config=config;this.mode='2d';this.paused=false;this.reduced=matchMedia('(prefers-reduced-motion: reduce)');this.lastKey=null;this.current=null;this.time=0;this.last=0;
    this.el=document.createElement('section');this.el.className='ol-ruimte'+(config.floating?' ol-ruimte-zwevend':'');this.el.dataset.mode='2d';this.el.setAttribute('aria-label','2D- en 3D-weergave');
    this.el.innerHTML='<div class="ol-ruimte-balk"><strong>Weergave</strong><button type="button" data-view="2d" aria-pressed="true">2D</button><button type="button" data-view="3d" aria-pressed="false">3D</button></div><div data-panel hidden><p class="ol-ruimte-info" data-description></p><div class="ol-ruimte-beeld"></div><div class="ol-ruimte-balk"><button type="button" data-camera="left" aria-label="Draai 3D-beeld linksom">↶</button><button type="button" data-camera="right" aria-label="Draai 3D-beeld rechtsom">↷</button><button type="button" data-camera="in" aria-label="Zoom in op het 3D-beeld">+</button><button type="button" data-camera="out" aria-label="Zoom uit op het 3D-beeld">−</button><button type="button" data-camera="home">Beginstand</button><button type="button" data-pause aria-pressed="false">Pauzeer 3D-beeld</button><label><input type="checkbox" data-labels checked> Labels</label></div><p class="ol-ruimte-info">Sleep om rond te kijken. Knijp of gebruik + en − om te zoomen. Met focus op het beeld: pijltjestoetsen, +, − en Home. De proef en de invoer blijven in het 2D-werkblad bedienbaar.</p><p class="ol-ruimte-info" role="status" data-status></p></div>';
    for(const type of ['keydown','keyup'])this.el.addEventListener(type,e=>{if(config.keepSpace&&e.code==='Space'&&e.target===this.renderer?.domElement)return;e.stopPropagation();});
    config.anchor.insertAdjacentElement(config.placement||'afterend',this.el);
    this.panel=this.el.querySelector('[data-panel]');this.host=this.el.querySelector('.ol-ruimte-beeld');this.status=this.el.querySelector('[data-status]');this.el.querySelector('[data-description]').textContent=config.description;
    this.el.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>this.setMode(b.dataset.view));
    this.el.querySelectorAll('[data-camera]').forEach(b=>b.onclick=()=>this.move(b.dataset.camera));
    this.el.querySelector('[data-labels]').onchange=()=>{this.labels();this.render();};
    this.el.querySelector('[data-pause]').onclick=e=>{this.paused=!this.paused;e.currentTarget.setAttribute('aria-pressed',String(this.paused));e.currentTarget.textContent=this.paused?'Hervat 3D-beeld':'Pauzeer 3D-beeld';this.status.textContent=this.paused?'Het 3D-beeld staat stil. De proef in het werkblad blijft bedienbaar.':'';};
    this.timer=setInterval(()=>{if(this.mode==='3d'&&!this.paused&&!document.hidden)this.update();},250);
    window.addEventListener('pagehide',e=>{if(e.persisted)return;clearInterval(this.timer);cancelAnimationFrame(this.raf);this.observer?.disconnect();this.controls?.dispose();if(this.current)dispose(this.current.g);this.renderer?.dispose();},{once:true});
  }
  async setMode(mode){
    if(this.loading)return;cancelAnimationFrame(this.raf);this.raf=0;this.mode=mode;this.el.dataset.mode=mode;this.panel.hidden=mode==='2d';this.el.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mode)));
    if(mode==='2d'){cancelAnimationFrame(this.raf);this.raf=0;return;}
    if(!this.renderer){this.loading=true;this.status.textContent='3D wordt geladen…';try{this.init();this.status.textContent='';}catch(e){this.status.textContent='3D is op dit apparaat niet beschikbaar. Je kunt verder werken in 2D.';this.loading=false;this.mode='2d';this.el.dataset.mode='2d';this.el.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view==='2d')));return;}this.loading=false;}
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
  update(force=false){try{const input=this.config.read();if(!input){this.status.textContent='Kies eerst een proef, opgave of uitleg met een tekening.';return;}if(!force&&input.key===this.lastKey){this.current?.sync?.();this.render();this.status.textContent=input.note||'';return;}const next=input.build();if(!next?.g)return;const first=!this.current;this.lastKey=input.key;if(this.current){this.scene.remove(this.current.g);dispose(this.current.g);}this.current=next;delete this.el.dataset.error;this.scene.add(next.g);this.labels();if(first||force)this.fit();this.render();this.el.dataset.sceneKey=String(input.key).slice(0,80);this.el.dataset.ready='true';this.status.textContent=input.note||'';}catch(e){this.status.textContent='Dit beeld kan nog niet in 3D worden getoond. De 2D-opgave blijft beschikbaar.';this.el.dataset.error=String(e);}}
  labels(){const on=this.el.querySelector('[data-labels]').checked;for(const s of this.current?.labels||[])s.visible=on;}
  fit(){if(!this.current)return;const bounds=new T.Box3().setFromObject(this.current.g),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());if(!Number.isFinite(size.x)||size.length()===0)return;this.controls.target.copy(center);this.distance=Math.max(4,Math.max(size.y,size.x/this.camera.aspect)/(2*Math.tan(this.camera.fov*Math.PI/360))*1.25+size.z/2);this.camera.position.copy(center).add(new T.Vector3(.25,.2,1).normalize().multiplyScalar(this.distance));this.controls.minDistance=Math.max(.4,this.distance*.15);this.controls.maxDistance=this.distance*4;this.camera.far=Math.max(500,this.distance*8);this.camera.updateProjectionMatrix();this.controls.update();}
  move(key){if(!this.controls)return;if(key==='home'){this.fit();return;}const v=this.camera.position.clone().sub(this.controls.target),s=new T.Spherical().setFromVector3(v);if(key==='left')s.theta-=.2;if(key==='right')s.theta+=.2;if(key==='up')s.phi=Math.max(.1,s.phi-.2);if(key==='down')s.phi=Math.min(Math.PI-.1,s.phi+.2);if(key==='in')s.radius=Math.max(this.controls.minDistance,s.radius*.8);if(key==='out')s.radius=Math.min(this.controls.maxDistance,s.radius*1.25);this.camera.position.copy(this.controls.target).add(new T.Vector3().setFromSpherical(s));this.controls.update();this.render();}
  resize(){if(!this.renderer||!this.host.clientWidth||!this.host.clientHeight)return;this.renderer.setSize(this.host.clientWidth,this.host.clientHeight,false);this.camera.aspect=this.host.clientWidth/this.host.clientHeight;this.camera.updateProjectionMatrix();this.render();}
  render(){if(this.renderer&&this.scene&&this.camera){for(const label of this.current?.labels||[]){if(label.userData.atomCenter){const center=label.userData.atomCenter,dir=this.camera.position.clone().sub(center).normalize();label.position.copy(center).addScaledVector(dir,label.userData.radius*1.03);}}this.renderer.render(this.scene,this.camera);}}
  loop(now){if(this.mode!=='3d'||document.hidden){this.raf=requestAnimationFrame(t=>this.loop(t));return;}const dt=Math.min(.05,(now-this.last)/1000);this.last=now;let changed=false;if(!this.paused&&this.current?.sync){this.current.sync();changed=true;}if(!this.paused&&!this.reduced.matches&&this.current?.tick){this.time+=dt;this.current.tick(this.time,dt);changed=true;}if(changed)this.render();this.raf=requestAnimationFrame(t=>this.loop(t));}
}
