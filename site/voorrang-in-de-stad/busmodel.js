// Lichte echte 3D stadsbussen: geen billboard of foto, geometrieën/materialen gedeeld.
// Het gewone 12 m model houdt de bestaande live-displaycoördinaten.
import * as THREE from 'three';
import * as NA from './nacht.js';
import {GELEED,busHouding,balgPunten} from './busgeometrie.js';
const blok=(l,h,b,x,y,z)=>new THREE.BoxGeometry(l,h,b).translate(x,y,z);
const kleurPool=new Map(), mat=(key,o)=>{if(!kleurPool.has(key))kleurPool.set(key,new THREE.MeshStandardMaterial(o));return kleurPool.get(key);};
const lak=mat('lak',{color:'#b8bfc3',roughness:.48,metalness:.18}), glas=mat('glas',{color:'#28363b',roughness:.24,metalness:.18}),
 detail=mat('detail',{vertexColors:true,roughness:.55,metalness:.08}), balgMat=mat('balg',{color:'#262729',roughness:.92,side:THREE.DoubleSide}),
 remUit=mat('remUit',{color:'#751b1a',roughness:.4}),knipUit=mat('knipUit',{color:'#8a5a20',roughness:.4}),
 remAan=new THREE.MeshBasicMaterial({color:'#ff3327'}),knipAan=new THREE.MeshBasicMaterial({color:'#ffb127'});
const lampG=new THREE.BoxGeometry(.07,.14,.30), remG=new THREE.BoxGeometry(.065,.19,.17),knipG=new THREE.BoxGeometry(.07,.10,.13);
function samen(delen) {
  const p=[],n=[],c=[],col=new THREE.Color();
  for(const [origineel,kl] of delen){const g=origineel.index?origineel.toNonIndexed():origineel;col.set(kl);const a=g.attributes.position,b=g.attributes.normal;for(let i=0;i<a.count;i++){p.push(a.getX(i),a.getY(i),a.getZ(i));n.push(b.getX(i),b.getY(i),b.getZ(i));c.push(col.r,col.g,col.b);}if(g!==origineel)g.dispose();origineel.dispose();}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;
}
function profiel(pts,breed,bevel=0){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));return new THREE.ExtrudeGeometry(s,{depth:breed-bevel*2,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:bevel?1:0,curveSegments:2}).translate(0,0,-(breed/2-bevel));}
const modellen=new Map();
function sectie(soort,laag){
  const key=soort+'/'+laag;if(modellen.has(key))return modellen.get(key);
  const geheel=soort==='vast',voor=soort!=='achter',achter=soort!=='voor',lo=geheel?-5.94:voor?GELEED.balg:-GELEED.achter+.055,hi=geheel?5.94:voor?GELEED.voor-.055:-GELEED.balg,L=hi-lo,m=(hi+lo)/2;
  const assen=geheel?[3.25,-2.95]:voor?[7.40,1.90]:[-4.75],deuren=geheel?[4.72,-.70]:voor?[8.95,3.55]:[-2.25];
  const body=[],win=[],det=[],d=(g,k)=>det.push([g,k]),g=(l,h,b,x,y,z)=>blok(l,h,b,x,y,z),p=(q,k='#fff')=>body.push([q,k]);
  // Hoge ruitband, korte afgeronde neus, onderrok met openingen bij de assen.
  let vorm=[[lo+.10,.73],[hi-.11,.73],[hi-.02,1.0],[hi-(voor?.17:.03),2.72],[hi-.26,3.06],[lo+.18,3.08],[lo+.04,2.9],[lo+.03,1.02]];
  p(profiel(vorm,2.46,laag?0:.035));p(g(L-.12,.15,2.10,m,.55,0));
  let x=lo+.10;for(const ax of [...assen].sort((a,b)=>a-b)){if(ax-.62>x)p(g(ax-.62-x,.48,2.44,(x+ax-.62)/2,.49,0));x=ax+.62;}
  if(x<hi-.10)p(g(hi-.1-x,.48,2.44,(hi-.1+x)/2,.49,0));
  for(const side of [-1,1]){
    const z=side*1.24;d(g(L-.22,1.35,.025,m,2.08,z),'#20262a');
    if(laag)win.push([g(L-.35,1.02,.022,m,2.06,side*1.257),'#fff']);
    else {
      const n=Math.max(2,Math.floor((L-.75)/1.50)),w=(L-.68)/n;
      for(let i=0;i<n;i++){const xx=lo+.34+(i+.5)*w;win.push([g(w-.075,1.04,.028,xx,2.06,side*1.265),'#fff']);d(g(.055,1.2,.032,xx+w/2-.02,2.08,side*1.27),'#181c20');}
      if(side>0)for(const dd of deuren){d(g(1.13,2.12,.032,dd,1.61,1.28),'#192327');for(const off of [-.26,.26])win.push([g(.47,1.48,.03,dd+off,1.73,1.30),'#fff']);d(g(.052,2.1,.035,dd,1.61,1.32),'#8e989e');d(g(1.08,.055,.05,dd,.60,1.29),'#b2b5b4');}
      d(g(L-.20,.045,.02,m,.95,side*1.26),'#cdd2d3');
    }
    d(g(L-.25,.12,.028,m,.57,side*1.25),'#365b78');d(g(L-.22,.055,.018,m,.46,side*1.245),'#e0e2e2');
    for(const ax of assen){const zz=side*1.12;d(new THREE.CylinderGeometry(.48,.48,.23,laag?8:16).rotateX(Math.PI/2).translate(ax,.48,zz),'#141719');d(new THREE.CylinderGeometry(.28,.28,.25,laag?6:10).rotateX(Math.PI/2).translate(ax,.48,zz),'#adb1b3');if(!laag)d(new THREE.CylinderGeometry(.12,.12,.26,6).rotateX(Math.PI/2).translate(ax,.48,zz),'#494d4f');}
  }
  if(voor){win.push([profiel([[hi+.018,1.15],[hi+.057,1.45],[hi-.070,2.53],[hi-.112,2.55],[hi-.125,1.17]],2.28,.006),'#fff']);d(g(.09,.32,2.04,hi-.11,2.77,0),'#131719');d(g(.06,.17,1.08,hi-.01,.55,0),'#262a2d');d(g(.035,.12,.52,hi+.035,.50,0),'#e0b42a');if(!laag){for(const s of [-1,1]){d(g(.38,.23,.09,hi-.65,2.12,s*1.32),'#232627');d(g(.11,.40,.14,hi-.65,2.20,s*1.36),'#2b2e31');d(g(.08,.14,.34,hi+.018,.80,s*.9),'#dae1e2');}d(g(.045,.037,1.38,hi+.057,1.24,0),'#121212');}}
  if(achter){win.push([g(.035,1.08,2.05,lo-.015,2.14,0),'#fff']);d(g(.04,.25,1.45,lo-.032,2.78,0),'#161c20');d(g(.045,.15,.52,lo-.05,.92,0),'#dcb62b');d(g(.07,.16,2.31,lo-.02,.53,0),'#656d70');if(!laag)for(const s of [-1,1])d(g(.06,.48,.18,lo-.04,1.07,s*1.08),'#751b1a');}
  d(g(Math.min(3.35,L*.44),laag?.11:.19,1.54,m-.3,3.15,0),'#c9ced0');
  if(!laag){for(const i of [-.8,-.4,0,.4,.8])d(g(.06,.035,1.35,m+i,3.255,0),'#858d90');d(g(Math.min(L*.5,3),.045,.92,m+L*.13,3.11,0),'#a6afb3');}
  const out=[samen(body),samen(win),samen(det)];modellen.set(key,out);return out;
}
function mesh(g,m,p){const o=new THREE.Mesh(g,m);o.castShadow=true;p.add(o);return o;}
function sectieGroep(type){const g=new THREE.Group(),hi=sectie(type,false),lo=sectie(type,true),delen=[mesh(hi[0],lak,g),mesh(hi[1],glas,g),mesh(hi[2],detail,g)];
  g.userData.lod=(laag)=>{delen.forEach((v,i)=>{v.geometry=(laag?lo:hi)[i];});};return g;}
function balgGeometrie(ringen){const ge=new THREE.BufferGeometry(),pts=new Float32Array(ringen*8*3),idx=[];for(let i=0;i<ringen-1;i++)for(let j=0;j<8;j++){const a=i*8+j,b=i*8+(j+1)%8,c=a+8,d=b+8;idx.push(a,b,d,a,d,c);}ge.setAttribute('position',new THREE.BufferAttribute(pts,3).setUsage(THREE.DynamicDrawUsage));ge.setIndex(idx);ge.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.76,0),2.5);return ge;}
function vulBalg(ge,knik,ringen,pitch){ge.attributes.position.array.set(balgPunten(knik,ringen,pitch));ge.attributes.position.needsUpdate=true;ge.computeVertexNormals();}
function lichtPunt(group,x,y,z,mat){const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute([x,y,z,x,y,-z],3));const o=new THREE.Points(ge,mat);o.visible=false;group.add(o);return o;}
export function maakStadsbus(v){
  const g=new THREE.Group(),geleed=v.soort==='geledebus',voor=sectieGroep(geleed?'voor':'vast'),achter=geleed?sectieGroep('achter'):voor;
  g.add(voor);if(geleed)g.add(achter);let balg,balgHoog,balgLaag,laatKnik=Infinity,laatPitch=Infinity,n=9,laag=false;
  if(geleed){balgHoog=balgGeometrie(9);balgLaag=balgGeometrie(3);balg=mesh(balgHoog,balgMat,g);vulBalg(balgHoog,0,9,0);vulBalg(balgLaag,0,3,0);}
  const F=geleed?GELEED.voor:6.0,R=geleed?-GELEED.achter:-6.0, kp=[F,.80,.91,1.1];
  const rem=[],knip=[[],[]],gl=[lichtPunt(voor,F+.06,.80,.91,NA.kopPunten()),lichtPunt(achter,R-.05,1.12,1.08,NA.achterPunten())];
  for(const s of [-1,1]){mesh(lampG,NA.koplampM,voor).position.set(F,.80,s*.91);const rr=mesh(remG,remUit,achter);rr.position.set(R,1.18,s*1.10);rem.push(rr);
   for(const [x,p,y] of [[F,voor,1.0],[R,achter,1.43]]){const o=mesh(knipG,knipUit,p);o.position.set(x,y,s*1.08);knip[s===1?0:1].push(o);}}
  g.userData.gl=gl;g.userData.kop=kp;g.userData.geleed=geleed;g.userData.busDelen=[voor,achter];
  g.userData.busLOD=ver=>{const l=laag?ver>50:ver>65;if(l===laag)return;laag=l;voor.userData.lod(l);if(geleed){achter.userData.lod(l);n=l?3:9;balg.geometry=l?balgLaag:balgHoog;laatKnik=Infinity;}};
  g.userData.busKnik=(W,v)=>{if(!geleed)return null;const H=busHouding(W.pos(v),W.pos(v,GELEED.scharnier),W.pos(v,GELEED.lengte));g.position.set(H.x,H.z+.02,-H.y);g.rotation.set(0,H.voor,H.pVoor,'YZX');achter.rotation.set(0,H.knik,H.pAchter-H.pVoor,'YZX');if(Math.abs(H.knik-laatKnik)>.012||Math.abs(H.pAchter-H.pVoor-laatPitch)>.012){vulBalg(balg.geometry,H.knik,n,H.pAchter-H.pVoor);laatKnik=H.knik;laatPitch=H.pAchter-H.pVoor;}g.userData.knik=H.knik;return H;};
  g.userData.werk=(v,t)=>{rem.forEach(o=>o.material=v.remt?remAan:remUit);const q=v.pas[v.volgPas],ri=q&&q.s0-v.s<32?q.ri:'',aan=(t*1.6)%1<.55;knip[0].forEach(o=>o.material=aan&&ri==='rechts'?knipAan:knipUit);knip[1].forEach(o=>o.material=aan&&ri==='links'?knipAan:knipUit);};
  g.userData.verwijder=()=>{balgHoog?.dispose();balgLaag?.dispose();for(const o of gl)o.geometry.dispose();const u=g.userData;if(u.led){g.traverse(o=>{if(o.material===u.led)o.geometry.dispose();});u.led.map?.dispose();u.led.dispose();}if(u.lijnb){u.lijnb.material.map?.dispose();u.lijnb.material.dispose();}};
  return g;
}
