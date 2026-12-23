import {T,Model} from './ruimte-viewer.js';
// De oefening levert het tafereel en de getekende pijl; geen tweede krachtenberekening.
export function forceModel(api,descriptor=false){
 const task=api?.S.taak,scene=task?.scene||'';
 const boat=scene.includes('f-water'),incline=scene.includes('polygon class="f-grond');
 if(!boat&&!incline)return null;
 // Zelfde lijntje van 1 cm als in 2D. Kiest de leerling zelf de schaal, dan is het lijntje daar verborgen en hier ook.
 const schaal=document.querySelector('#krachtenschaal'),schaalTekst=schaal&&!schaal.hasAttribute('hidden')?document.querySelector('#schaaltekst').textContent:'';
 if(descriptor)return {key:scene+schaalTekst+(boat?JSON.stringify(api.boat()):''),build:()=>forceModel(api)};
 const m=new Model(),map=(x,y,z=0)=>[(x-600)/50,(340-y)/50,z];
 if(boat){
  // Gesloten romp: verschillende doorsneden geven volume, een kiel en een dek.
  const vertices=[],indices=[],stations=[[-2,.0,-.44],[-1.44,.78,-.44],[1.44,.78,-.44],[2,.0,-.44]];
  for(const [x,w,bottom] of stations)vertices.push(x,.8,-w,x,.8,w,x,bottom,0);
  for(let i=0;i<stations.length-1;i++)for(const [a,b] of [[0,1],[1,2],[2,0]]){const j=i*3,k=j+3;indices.push(j+a,k+a,k+b,j+a,k+b,j+b);}
  const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();
  m.mesh(geometry,'#b57c48',[0,0,0],{side:T.DoubleSide}).name='boot-romp';
  m.box([2.9,.09,1.5],'#d9bd8b',[0,.79,0]);m.box([1.2,.76,.85],'#bc5c46',[0,1.18,0]);m.box([1.3,.1,.95],'#eee7d4',[0,1.6,0]);
  for(const x of [-.31,.31])m.box([.35,.28,.012],'#b4dbe6',[x,1.27,.434]);
  const state=api.boat(),shift=.44-state.draft;
  for(const object of m.g.children)object.position.y+=shift;
  const water=m.mesh(new T.PlaneGeometry(10,7,40,30),'#55a8ce',[0,0,0],{transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false});water.rotation.x=-Math.PI/2;water.name='wateroppervlak';water.renderOrder=4;
  m.box([10,.04,7],'#d5c8af',[0,-2,0]);
  const coords=water.geometry.attributes.position;
  m.tick=t=>{for(let i=0;i<coords.count;i++)coords.setZ(i,.024*Math.sin(coords.getX(i)*2+t)*Math.cos(coords.getY(i)*1.8+t*.7));coords.needsUpdate=true;};
  m.label('Waterlijn',[3.4,.12,1],.27);m.label('Transparant water: bekijk de onderkant',[0,-2.5,0],.25);
  m.label('Diepgang '+state.draft.toLocaleString('nl-NL',{maximumFractionDigits:2})+' m · verplaatst '+state.volume.toLocaleString('nl-NL',{maximumFractionDigits:2})+' m³',[0,2.2,0],.26);
  m.g.userData={kind:'boot',waterline:0,keel:-state.draft,deck:1.24-state.draft,displacedVolume:state.volume,mass:state.mass,rho:state.rho,note:'Prismatische romp met spitse uiteinden en driehoekige doorsnede. Evenwicht: rho × verplaatst volume = massa.'};
 }else{
  const points=scene.match(/points="420,480 820,480 820,([\d.-]+)"/),top=Number(points?.[1]||300),angle=Math.atan2(480-top,400);
  const shape=new T.Shape();shape.moveTo(-3.6,-2.8);shape.lineTo(4.4,-2.8);shape.lineTo(4.4,(340-top)/50);shape.closePath();
  m.mesh(new T.ExtrudeGeometry(shape,{depth:2.4,bevelEnabled:false}),'#bdc5bc',[0,0,-1.2]).name='helling';
  const x=420+Math.cos(angle)*210-Math.sin(angle)*32,y=480-Math.sin(angle)*210-Math.cos(angle)*32;
  const block=m.box([2.08,1.28,1.8],'#d1b48d',map(x,y));block.rotation.z=angle;block.name='blok';
  m.box([9,.12,4],'#d8cbb6',[.4,-2.88,0]);m.label(Math.round(angle*180/Math.PI)+'°',[-2.1,-2.4,1.3],.3);
  m.g.userData={kind:'helling',angle:angle*180/Math.PI};
 }
 if(schaalTekst){
  const x=-4,y=boat?2.9:2.4,cm=32/50,vrij={depthTest:false,depthWrite:false};
  for(const [a,b] of [[[x,y,0],[x+cm,y,0]],[[x,y-.12,0],[x,y+.12,0]],[[x+cm,y-.12,0],[x+cm,y+.12,0]]]){const staaf=m.rod(a,b,.03,'#16233b',vrij);staaf.renderOrder=30;staaf.name='krachtenschaal';}
  m.label(schaalTekst,[x+cm+1.3,y,0],.3);
 }
 // Alleen de eigen getekende pijl tonen: geen voortijdig antwoord in oefenmodus.
 let arrow=null,old='';const sync=()=>{const p=api.P,key=JSON.stringify(p);if(key===old)return;old=key;if(arrow){m.g.remove(arrow);arrow.traverse(o=>{o.geometry?.dispose();});}
  if(p.y<120){m.g.userData.forceOrigin=null;return;}
  const before=m.g.children.length,a=map(p.x,p.y,0),rad=p.hoek*Math.PI/180,len=p.mm/10*32/50;
  m.arrow(a,[a[0]+Math.cos(rad)*len,a[1]+Math.sin(rad)*len,a[2]],'#0a66d8',.045);
  arrow=new T.Group();for(const o of m.g.children.slice(before)){m.g.remove(o);arrow.add(o);}m.g.add(arrow);
  m.g.userData.forceOrigin=a;m.g.userData.forceDirection=p.hoek;
 };sync();m.sync=sync;return m;
}
