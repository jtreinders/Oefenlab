// A6 — de wereld als bol (3D), naast de platte kaart. Zelfde data, zelfde lagen, zelfde vijf locaties.
// three.js wordt pas geladen als de leerling Bol (3D) kiest. Lukt WebGL niet, dan gooit maakWereldbol een fout
// en blijft de platte kaart staan. Er draait geen doorlopende animatie: het beeld wordt alleen opnieuw getekend na een handeling.
import {LOCATIES} from '../klimaatlocaties.mjs';
import {WERELDDATA as DATA} from './werelddata.mjs';

const THREE_PAD='../../../gedeeld/three/three.module.min.js';
const RAD=Math.PI/180;
const WINDEN=[[15,-58,26],[-15,-58,-26],[45,64,-24],[-45,64,24],[72,-50,20],[-72,-50,-20]];   // gelijk aan de platte kaart
const laadBeeld=src=>new Promise((ok,fout)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>fout(new Error('beeld ontbreekt: '+src));im.src=src;});

// De kaart als rechthoekig beeld (lengte × breedte): dat wordt om de bol gelegd.
function tekenTextuur(cv,lagen,beelden,land){
 const c=cv.getContext('2d'),s=cv.width/1440;
 c.setTransform(s,0,0,s,0,0);c.globalAlpha=1;
 c.fillStyle='#d5e6ec';c.fillRect(0,0,1440,720);
 c.fillStyle='#eee9d8';for(const p of land)c.fill(p);
 c.imageSmoothingEnabled=false;
 if(lagen.regen)c.drawImage(beelden.regen,0,0,1440,720);
 if(lagen.klimaat){
  const alles=new Path2D();for(const p of land)alles.addPath(p);
  c.save();c.clip(alles);c.globalAlpha=lagen.regen?.55:1;c.drawImage(beelden.klimaat,0,0,1440,720);c.restore();
 }
 c.strokeStyle='rgba(96,123,127,.7)';c.lineWidth=.7;c.beginPath();
 for(let lat=-60;lat<=60;lat+=30){c.moveTo(0,(90-lat)*4);c.lineTo(1440,(90-lat)*4);}
 for(let lon=-150;lon<=180;lon+=30){c.moveTo((lon+180)*4,0);c.lineTo((lon+180)*4,720);}
 c.stroke();
 c.strokeStyle='rgba(82,107,101,.85)';c.lineWidth=.9;c.lineJoin='round';for(const p of land)c.stroke(p);
 if(lagen.wind){
  c.fillStyle='rgba(231,188,98,.4)';c.fillRect(0,344,1440,32);
  c.strokeStyle='#8a5522';c.lineWidth=2;c.setLineDash([9,8]);c.beginPath();c.moveTo(0,360);c.lineTo(1440,360);c.stroke();c.setLineDash([]);
  c.strokeStyle='#623d28';c.fillStyle='#623d28';c.lineWidth=3;c.lineCap='round';
  for(const [lat,dx,dy] of WINDEN)for(let lon=-165;lon<180;lon+=30){
   const x=(lon+180)*4,y=(90-lat)*4,x1=x-dx/2,y1=y-dy/2,x2=x+dx/2,y2=y+dy/2,h=Math.atan2(dy,dx);
   c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
   c.beginPath();c.moveTo(x2+Math.cos(h)*6,y2+Math.sin(h)*6);c.lineTo(x2+Math.cos(h+2.5)*9,y2+Math.sin(h+2.5)*9);c.lineTo(x2+Math.cos(h-2.5)*9,y2+Math.sin(h-2.5)*9);c.closePath();c.fill();
  }
 }
}

export async function maakWereldbol(host,{onSelect=()=>{}}={}){
 const THREE=await import(THREE_PAD);
 const [klimaat,regen]=await Promise.all([laadBeeld('beeld/assets/wereld-klimaat.png'),laadBeeld('beeld/assets/wereld-neerslag.png')]);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});        // gooit een fout als WebGL ontbreekt
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
 const land=DATA.land.map(d=>new Path2D(d)),lagen={klimaat:true,regen:false,wind:false};
 const doek=document.createElement('canvas');doek.width=2048;doek.height=1024;
 const textuur=new THREE.CanvasTexture(doek);textuur.colorSpace=THREE.SRGBColorSpace;textuur.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,.1,50);
 const bol=new THREE.Mesh(new THREE.SphereGeometry(1,96,64),new THREE.MeshLambertMaterial({map:textuur}));
 scene.add(bol,new THREE.AmbientLight(0xffffff,2.1));
 const licht=new THREE.DirectionalLight(0xffffff,1.3);licht.position.set(-1.5,1.6,3);scene.add(licht);   // vast licht: alleen voor de bolvorm
 // Zelfde afbeelding als de textuur: lengte 0° ligt op +x, de noordpool op +y.
 const plek=([lon,lat])=>new THREE.Vector3(Math.cos(lon*RAD)*Math.cos(lat*RAD),Math.sin(lat*RAD),-Math.sin(lon*RAD)*Math.cos(lat*RAD));

 host.replaceChildren();host.tabIndex=0;host.setAttribute('role','group');
 host.setAttribute('aria-label','Wereldbol. Pijltjes draaien de bol; plus en min zoomen; Home toont de beginstand.');
 const laag=document.createElement('div');laag.className='bol-markers';
 laag.innerHTML=LOCATIES.map(p=>`<button type="button" class="bol-marker" data-location="${p.id}" aria-pressed="false" aria-label="${p.groep}: ${p.naam}">${p.groep}</button>`).join('');
 renderer.domElement.setAttribute('aria-hidden','true');
 host.append(renderer.domElement,laag);

 let lon=-20,lat=15,afstand=3.9,gekozen=null,gestopt=false,loop=0;
 const stil=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{return false;}};
 function teken(){
  if(gestopt||!host.clientWidth||!host.clientHeight)return;
  bol.rotation.set(lat*RAD,-lon*RAD-Math.PI/2,0);           // eerst om de as (lengte), dan kantelen (breedte)
  camera.position.set(0,0,afstand);camera.updateProjectionMatrix();bol.updateMatrixWorld();
  renderer.render(scene,camera);
  const b=host.clientWidth,h=host.clientHeight;
  laag.querySelectorAll('[data-location]').forEach(el=>{
   const p=LOCATIES.find(l=>l.id===el.dataset.location),v=plek(p.coord).applyMatrix4(bol.matrixWorld);
   const voor=v.z>afstand/(afstand*afstand)+.05;            // voorbij de rand van de bol: niet zichtbaar
   v.project(camera);
   el.hidden=!voor;el.style.left=`${(v.x+1)/2*b}px`;el.style.top=`${(1-v.y)/2*h}px`;
  });
  host.dispatchEvent(new CustomEvent('kaartzoom',{detail:3.9/afstand}));
 }
 function maat(){
  if(!host.clientWidth||!host.clientHeight)return;
  renderer.setSize(host.clientWidth,host.clientHeight,false);camera.aspect=host.clientWidth/host.clientHeight;
  camera.fov=camera.aspect<1?32/camera.aspect*.92:32;teken();
 }
 function draaiNaar(l,b){
  cancelAnimationFrame(loop);
  if(stil()){lon=l;lat=b;teken();return;}
  const l0=lon,b0=lat,dl=((l-l0+540)%360)-180,t0=performance.now();
  const ronde=nu=>{const t=Math.min(1,(nu-t0)/450),e=t*t*(3-2*t);lon=l0+dl*e;lat=b0+(b-b0)*e;teken();if(t<1&&!gestopt)loop=requestAnimationFrame(ronde);};
  loop=requestAnimationFrame(ronde);
 }
 function actie(a){
  cancelAnimationFrame(loop);
  if(a==='reset'){lon=-20;lat=15;afstand=3.9;}
  else if(a==='in')afstand=Math.max(2.2,afstand*.85);
  else if(a==='uit')afstand=Math.min(5.5,afstand/.85);
  else{const d=18*afstand/3.9;lon+=a==='links'?-d:a==='rechts'?d:0;lat=Math.max(-80,Math.min(80,lat+(a==='boven'?d:a==='onder'?-d:0)));}
  teken();
 }
 function select(id,draai=true){
  gekozen=id;laag.querySelectorAll('[data-location]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.location===id)));
  const p=LOCATIES.find(l=>l.id===id);if(p&&draai)draaiNaar(p.coord[0],Math.max(-60,Math.min(60,p.coord[1])));
 }
 laag.addEventListener('click',e=>{const el=e.target.closest('[data-location]');if(el){select(el.dataset.location);onSelect(el.dataset.location);}});
 host.addEventListener('keydown',e=>{
  if(e.target.closest('[data-location]')&&['Enter',' '].includes(e.key))return;
  const a={ArrowLeft:'links',ArrowRight:'rechts',ArrowUp:'boven',ArrowDown:'onder','+':'in','=':'in','-':'uit',Home:'reset'}[e.key];
  if(a){e.preventDefault();actie(a);}
 });
 let sleep=null;const cv=renderer.domElement;
 cv.addEventListener('pointerdown',e=>{cancelAnimationFrame(loop);cv.setPointerCapture(e.pointerId);sleep={x:e.clientX,y:e.clientY,lon,lat};});
 cv.addEventListener('pointermove',e=>{
  if(!sleep)return;const f=.28*afstand/3.9;
  lon=sleep.lon-(e.clientX-sleep.x)*f;lat=Math.max(-80,Math.min(80,sleep.lat+(e.clientY-sleep.y)*f));teken();
 });
 const los=()=>{sleep=null;};cv.addEventListener('pointerup',los);cv.addEventListener('pointercancel',los);
 const kijker=new ResizeObserver(maat);kijker.observe(host);
 tekenTextuur(doek,lagen,{klimaat,regen},land);maat();
 return {actie,select,
  laag(id,aan){if(!(id in lagen))return;lagen[id]=aan;tekenTextuur(doek,lagen,{klimaat,regen},land);textuur.needsUpdate=true;teken();},
  get geselecteerd(){return gekozen;},ververs:maat,
  destroy(){gestopt=true;cancelAnimationFrame(loop);kijker.disconnect();bol.geometry.dispose();bol.material.dispose();textuur.dispose();renderer.dispose();host.replaceChildren();}
 };
}
