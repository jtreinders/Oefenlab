<script>
/* ================= 3D-weergave (three.js r128, pas geladen bij de eerste keer 3D) ================= */
window.V3=(function(){
const S={on:false,ready:false};
let R,scene,cam,root,box,tagSvg,tagDiv,hoverTag,raf=0,camTgt,tAcc=0,lastF=0;
const organs={},pickers=[],OI={},ROUTE={};
let mode='body',anim=null,D=null,userYaw=0,userPitch=0,detYaw=0,hovered=null,tripBall=null,tripDrops=[],glowK=null;
const CLIP=[];
const HOME={};
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#999';
let C={};
function V(x,y,z){return new THREE.Vector3(x,y||0,z||0);}
function P2(x,y,z){return new THREE.Vector3((x-210)/40,(340-y)/40,z||0);}
const sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function load(cb,fail){
  if(window.THREE&&THREE.GLTFLoader)return cb();
  const s=document.createElement('script');
  s.src='js/three.min.js';
  s.onload=()=>{const l=document.createElement('script');l.src='js/GLTFLoader.js';l.onload=cb;l.onerror=fail;document.head.appendChild(l);};
  s.onerror=fail; document.head.appendChild(s);
}
S.start=function(cb){
  const w=$('#wrap3d');
  if(S.ready){S.on=true;resize();cancelAnimationFrame(raf);loop();cb&&cb();return;}
  w.innerHTML='<div class="view3d"><div class="msg3d">3D wordt geladen…</div></div>';
  const bad=e=>{console.error(e);w.innerHTML='<div class="view3d"><div class="msg3d">3D werkt niet op dit apparaat of het model kon niet laden. Gebruik de 2D-weergave.</div></div>';};
  load(()=>{try{build(()=>{S.ready=true;S.on=true;loop();cb&&cb();},bad);}catch(e){bad(e);}},
    ()=>{w.innerHTML='<div class="view3d"><div class="msg3d">3D kon niet laden. Controleer de internetverbinding of gebruik 2D.</div></div>';});
};
S.stop=function(){S.on=false;cancelAnimationFrame(raf);if(S.ready){if(mode!=='body')instantHome();}};

/* ---------- bouwstenen ---------- */
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
function std(c,o){o=o||{};if(o.emissive)o.emissive=lin(o.emissive);return new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.55,metalness:0,transparent:true,side:THREE.DoubleSide},o));}
function cutM(c,inner){const m=std(c,{side:inner?THREE.BackSide:THREE.FrontSide});m.clippingPlanes=CLIP;return m;}
const dark=(c,f)=>'#'+new THREE.Color(c).multiplyScalar(f||.68).getHexString();
/* buis met straal-functie rf(u,hoek,tijd); hoekpunten wijzen naar buiten */
function Tube(pts,segs,rs,rf){
  const curve=new THREE.CatmullRomCurve3(pts,false,'centripetal'),fr=curve.computeFrenetFrames(segs,false),P=[];
  for(let i=0;i<=segs;i++)P.push(curve.getPointAt(i/segs));
  const pos=new Float32Array((segs+1)*(rs+1)*3),idx=[];
  for(let i=0;i<segs;i++)for(let j=0;j<rs;j++){const a=i*(rs+1)+j,b=a+rs+1;idx.push(a,a+1,b,b,a+1,b+1);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setIndex(idx);
  const upd=t=>{let o=0;for(let i=0;i<=segs;i++){const u=i/segs,N=fr.normals[i],B=fr.binormals[i],p=P[i];
      for(let j=0;j<=rs;j++){const a=j/rs*Math.PI*2,r=rf(u,a,t||0),c=Math.cos(a),s=Math.sin(a);
        pos[o++]=p.x+r*(c*N.x+s*B.x);pos[o++]=p.y+r*(c*N.y+s*B.y);pos[o++]=p.z+r*(c*N.z+s*B.z);}}
    geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();};
  upd(0);geo.computeBoundingSphere();
  /* punt op de wand: u langs de buis, hoek a, fractie f van de straal */
  const at=(u,a,f,t)=>{const i=Math.round(clamp(u,0,1)*segs),N=fr.normals[i],B=fr.binormals[i],r=rf(i/segs,a,t||0)*f;
    return P[i].clone().addScaledVector(N,r*Math.cos(a)).addScaledVector(B,r*Math.sin(a));};
  return {geo,upd,curve,at};
}
/* mode: 'solid' | 'cut' (opengesneden, binnenkant donkerder) | 'inner' (alleen binnenkant) */
function tube(g,pts,segs,rs,rf,c,mode,inner){
  const T=Tube(pts,segs,rs,rf);
  if(mode==='cut'||mode==='inner'){
    if(mode==='cut')g.add(new THREE.Mesh(T.geo,cutM(c)));
    g.add(new THREE.Mesh(T.geo,cutM(inner||dark(c),true)));
  } else g.add(new THREE.Mesh(T.geo,std(c)));
  return T;
}
const SPH=()=>new THREE.SphereGeometry(1,16,12);
function blobGeo(seed,amt){const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+(amt||.15)*Math.sin(x*3+seed)*Math.sin(y*4+seed*2)*Math.sin(z*3.5+seed*.7);p.setXYZ(i,x*n,y*n,z*n);}
  g.computeVertexNormals();return g;}
function ball(g,c,s,geo,o){const m=new THREE.Mesh(geo||SPH(),std(c,o));m.scale.setScalar(s);g.add(m);return m;}
const rnd=(a,b)=>a+Math.random()*(b-a);
function sample(id,n,zf){const p=$('#'+id),L=p.getTotalLength(),a=[];
  for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);a.push(P2(q.x,q.y,zf(i/n)));}return a;}
const LIVER_PTS=[[114,302],[128,280],[162,264],[204,264],[254,272],[270,286],[266,304],[222,322],[204,330],[178,348],[160,354],[132,350],[116,336],[110,320]];
function shapeFrom(id,n){const p=$('#'+id);if(!p){const c=new THREE.CatmullRomCurve3(LIVER_PTS.map(q=>V((q[0]-210)/40,(340-q[1])/40,0)),true);return new THREE.Shape(c.getPoints(n).map(v=>new THREE.Vector2(v.x,v.y)));}
  const L=p.getTotalLength(),pts=[];
  for(let i=0;i<n;i++){const q=p.getPointAtLength(L*i/n);pts.push(new THREE.Vector2((q.x-210)/40,(340-q.y)/40));}
  return new THREE.Shape(pts);}
function slab(id,depth,bev,c,z){
  const g=new THREE.ExtrudeGeometry(shapeFrom(id,90),{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev*.7,bevelSegments:5,curveSegments:2,steps:1});
  g.translate(0,0,-depth/2);g.computeVertexNormals();const m=new THREE.Mesh(g,std(c));m.position.z=z;return m;}

/* ---------- lichaam en organen: het torsomodel (MakeHuman CC0) ---------- */
const GLB='spijsvertering-torso.js';
let ctxMats=[],DUCT={},TOP=0;
function build(done,fail){
  C={liver:css('--o-liver'),stomach:css('--o-stomach'),eso:css('--o-eso'),si:css('--o-si'),colon:css('--o-colon'),panc:css('--o-panc'),
     gall:css('--o-gall'),gland:css('--o-gland'),blood:css('--blood'),water:css('--water'),food:'#d4ad5a',brown:'#7a4a2a',skin:css('--skin-line')};
  const w=$('#wrap3d');
  w.innerHTML='<div class="view3d" id="v3"><svg class="tags" id="v3lines"></svg><div class="tags" id="v3tags"></div><div class="hint3d" id="v3hint">Model wordt geladen…</div></div>';
  box=$('#v3');tagSvg=$('#v3lines');tagDiv=$('#v3tags');
  R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.localClippingEnabled=true;
  if(THREE.sRGBEncoding)R.outputEncoding=THREE.sRGBEncoding;
  box.prepend(R.domElement);
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(30,600/642,.02,200);
  HOME.pos=V(0,.9,36.5);HOME.tgt=V(0,.75,0);cam.position.copy(HOME.pos);camTgt=HOME.tgt.clone();cam.lookAt(camTgt);
  scene.add(new THREE.HemisphereLight(0xffffff,0x7a6a60,.9));
  const d1=new THREE.DirectionalLight(0xffffff,.85);d1.position.set(5,8,12);scene.add(d1);
  const d2=new THREE.DirectionalLight(0xffffff,.35);d2.position.set(-6,-3,-5);scene.add(d2);
  CLIP.push(new THREE.Plane(V(0,0,-1),0));
  root=new THREE.Group();scene.add(root);
  const ok=g=>{try{place(g.scene);buildTags();events();resize();new ResizeObserver(resize).observe(box);$('#v3hint').textContent='Sleep om te draaien · klik op een orgaan';done();}catch(e){fail(e);}};
  const parse=()=>{try{const bin=atob(window.TORSO_GLB),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);new THREE.GLTFLoader().parse(u.buffer,'',ok,fail);}catch(e){fail(e);}};
  if(window.TORSO_GLB)parse();else{const sc=document.createElement('script');sc.src=GLB;sc.onload=parse;sc.onerror=fail;document.head.appendChild(sc);}
}
function place(model){
  /* het model is gespiegeld (maag en hart rechts): in de breedte omklappen en schalen naar ~15 eenheden hoog */
  const bb=new THREE.Box3().setFromObject(model),c=bb.getCenter(new THREE.Vector3()),sz=bb.getSize(new THREE.Vector3());
  const s=15.5/sz.y;model.scale.set(-s,s,s);model.position.set(c.x*s,-c.y*s,-c.z*s);root.add(model);model.updateMatrixWorld(true);
  TOP=(bb.max.y-c.y)*s;const BOT=(bb.min.y-c.y)*s,HALF=sz.x/2*s;
  const KEY=[[/Liver/i,'lever'],[/Stomach/i,'maag'],[/small_?bowel/i,'dunne'],[/Large_?intestine/i,'dikke'],[/torso_?shell/i,'skin']];
  const meshes={};
  model.traverse(o=>{if(!o.isMesh)return;let k=null;KEY.forEach(([re,n])=>{if(re.test(o.name))k=n;});
    o.material=o.material.clone();o.material.transparent=true;
    if(k&&k!=='skin'){o.userData.k=k;(organs[k]=organs[k]||[]).push(o);pickers.push(o);o.material.userData.base=1;meshes[k]=o;}
    else{o.material.userData.base=k==='skin'?.3:.4;o.material.opacity=o.material.userData.base;o.material.depthWrite=false;
      if(k!=='skin'){o.material.color.lerp(new THREE.Color('#b9b3ae'),.45);}else o.renderOrder=-1;ctxMats.push(o.material);}});
  const wb=k=>new THREE.Box3().setFromObject(meshes[k]);
  const verts=(m,f)=>{const p=m.geometry.attributes.position,v=new THREE.Vector3(),out=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);m.localToWorld(v);if(f(v))out.push(v.clone());}return out;};
  const avg=a=>a.reduce((s_,v)=>s_.add(v),V(0,0,0)).multiplyScalar(1/Math.max(1,a.length));
  const st=wb('maag'),lv=wb('lever'),sb=wb('dunne'),co=wb('dikke');
  const cardia=avg(verts(meshes.maag,v=>v.y>st.max.y-.25));
  /* maagportier: het uiteinde van de maag dat het dichtst bij het midden en laag ligt */
  const pv=verts(meshes.maag,v=>v.y<st.min.y+(st.max.y-st.min.y)*.45);let pyl=pv[0]||cardia.clone();pv.forEach(v=>{if(v.x<pyl.x)pyl=v;});
  const rect=avg(verts(meshes.dikke,v=>v.y<co.min.y+.35));
  const reg=(k,m,fat)=>{m.userData.k=k;(organs[k]=organs[k]||[]).push(m);root.add(m);pickers.push(fat||m);if(fat){fat.userData.k=k;fat.material=new THREE.MeshBasicMaterial({visible:false});root.add(fat);}m.material.userData.base=1;};
  const tubeOrgan=(k,pts,segs,rs,rf,c)=>{const T=Tube(pts,segs,rs,rf);const m=new THREE.Mesh(T.geo,std(c));reg(k,m,new THREE.Mesh(Tube(pts,Math.min(segs,80),8,(u,a)=>rf(u,a,0)+.22).geo));return T;};
  /* slokdarm: van de hals achter het hart langs naar de maagmond */
  /* mond los boven de hals (het torso heeft geen hoofd): tandvlees, tanden, tong en speekselklieren */
  const MO=V(0,TOP+1.75,.35),ms=1,mouth=new THREE.Group();mouth.position.copy(MO);mouth.scale.setScalar(ms);root.add(mouth);
  const arch=(grp,y,lower)=>{const pts=[];for(let i=0;i<=14;i++){const th=Math.PI*i/14;pts.push(V(.95*Math.cos(th),y,.85*Math.sin(th)-.25));}
    grp.add(new THREE.Mesh(Tube(pts,48,14,()=>.17).geo,std('#e8848a',{roughness:.45})));
    for(let i=0;i<14;i++){const th=Math.PI*(i+.5)/14,front=Math.abs(th-Math.PI/2)<.55,molar=Math.abs(th-Math.PI/2)>1.05;
      const m=new THREE.Mesh(new THREE.BoxGeometry(front?.12:molar?.2:.15,.21,front?.08:molar?.19:.13),std('#fbf8ef',{roughness:.3}));
      m.position.set(.93*Math.cos(th),y+(lower?.17:-.17),.83*Math.sin(th)-.25);m.rotation.y=-th+Math.PI/2;grp.add(m);}};
  const upperJ=new THREE.Group(),lowerJ=new THREE.Group();mouth.add(upperJ);mouth.add(lowerJ);arch(upperJ,.22,false);arch(lowerJ,-.22,true);
  lowerJ.position.set(0,0,-.6);lowerJ.children.forEach(c=>c.position.z+=.6);lowerJ.rotation.x=.16;S.jaw=lowerJ;
  const tongue=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),std('#d9706a'));tongue.scale.set(.6,.2,.72);tongue.position.set(0,-.2,.55);lowerJ.add(tongue);
  [[1.3,.12,-.45,.34],[-1.3,.12,-.45,.34],[.72,-.68,-.12,.24],[-.72,-.68,-.12,.24],[.28,-.55,.3,.15],[-.28,-.55,.3,.15]].forEach(([x,y,z,r])=>{
    const m=new THREE.Mesh(blobGeo(x*5+y,.16),std(C.gland));m.scale.set(r,r*.8,r);m.position.set(x,y,z);mouth.add(m);});
  mouth.updateMatrixWorld(true);
  mouth.traverse(o=>{if(o.isMesh){o.userData.k='mond';o.material.userData.base=1;(organs.mond=organs.mond||[]).push(o);pickers.push(o);}});
  const PH=V(0,MO.y-.12,MO.z-.62*ms);
  ROUTE.slokdarm=[PH.clone(),V(0,TOP+.5,-.45),V(0,TOP-.2,-.6),V(-.05,TOP-3,-.9),V(cardia.x*.4,cardia.y+2.2,-.8),V(cardia.x*.85,cardia.y+.8,cardia.z-.3),cardia.clone()];
  tubeOrgan('slokdarm',ROUTE.slokdarm,60,12,()=>.2,C.eso);
  ROUTE.mond=[V(0,MO.y+.05,MO.z+1.1),V(0,MO.y,MO.z+.1),PH.clone()];
  /* twaalfvingerige darm: C-bocht vanaf de maagportier naar rechts (van de leerling uit links) en omlaag */
  const dz=pyl.z-.5;
  ROUTE.twaalf=[pyl.clone(),V(pyl.x-.7,pyl.y-.05,dz),V(pyl.x-1.3,pyl.y-.7,dz),V(pyl.x-1.2,pyl.y-1.6,dz),V(pyl.x-.4,pyl.y-2.0,dz),V(pyl.x+.5,pyl.y-1.7,dz)];
  tubeOrgan('twaalf',ROUTE.twaalf,60,14,()=>.27,C.si);
  /* alvleesklier: kop in de bocht, staart achter de maag naar links in het lichaam */
  const pk=[V(pyl.x-.75,pyl.y-1.1,dz-.15),V(pyl.x+.3,pyl.y-.85,dz-.35),V(pyl.x+1.6,pyl.y-.5,dz-.45),V(st.max.x-.2,pyl.y-.05,dz-.45)];
  tubeOrgan('alvleesklier',pk,50,18,(u,a)=>Math.sqrt(Math.sin(Math.min((1-u)/.1,1)*Math.PI/2))*(.42-.2*u)*(1+.06*Math.sin(a*4+u*9)*Math.sin(u*14)),C.panc);
  DUCT.panc=new THREE.CatmullRomCurve3([pk[3].clone().add(V(0,0,.3)),pk[2].clone().add(V(0,0,.35)),pk[1].clone().add(V(0,0,.38)),V(pyl.x-1.15,pyl.y-1.1,dz)]);
  /* galblaas onder de rechter leverkwab, met galgang naar de twaalfvingerige darm */
  const gb=V(lv.min.x+(lv.max.x-lv.min.x)*.32,lv.min.y+.15,lv.max.z-.35);
  tubeOrgan('galblaas',[gb.clone().add(V(-.25,-.55,.15)),gb.clone(),gb.clone().add(V(.25,.45,-.15))],24,16,u=>.33*Math.sqrt(Math.sin(Math.min(u/.25,1)*Math.PI/2))*(1-.55*u),C.gall);
  DUCT.gal=new THREE.CatmullRomCurve3([gb.clone().add(V(.25,.45,-.15)),V((gb.x+pyl.x)/2-.6,gb.y+.1,dz+.2),V(pyl.x-1.25,pyl.y-.9,dz)]);
  tubeOrgan('galblaas',DUCT.gal.getPoints(12),24,8,()=>.06,dark(C.gall,.9));
  /* endeldarm en anus onder de dikke darm */
  ROUTE.endel=[rect.clone().add(V(0,.4,0)),rect.clone(),V(rect.x*.5,BOT+1.2,rect.z-.2),V(0,BOT+.35,-.3)];
  tubeOrgan('endel',ROUTE.endel,30,14,u=>.34-.12*sm((u-.6)/.4),C.colon);
  const an=new THREE.Mesh(new THREE.TorusGeometry(.16,.07,10,24),std('#7a3a2c'));an.position.set(0,BOT+.3,-.3);an.rotation.x=Math.PI/2;reg('endel',an);
  /* routes voor het hapje door maag, dunne en dikke darm */
  const sc=st.getCenter(new THREE.Vector3());
  ROUTE.maag=[cardia.clone(),V(sc.x+.3,sc.y+.6,st.max.z-.4),V(sc.x,st.min.y+.7,st.max.z-.5),V((sc.x+pyl.x)/2,st.min.y+.5,pyl.z+.1),pyl.clone()];
  const zf=sb.max.z-.35,rows=5,sp=[V(pyl.x+.5,pyl.y-1.7,dz)];
  for(let i=0;i<rows;i++){const y=sb.max.y-.4-i*(sb.max.y-sb.min.y-.8)/(rows-1),a=i%2?sb.min.x+.5:sb.max.x-.5,b=i%2?sb.max.x-.5:sb.min.x+.5;sp.push(V(a,y,zf),V(b,y,zf));}
  sp.push(V(co.min.x+.4,sb.min.y+.2,zf-.3));ROUTE.dunne=sp;
  const cz=(co.max.z+co.min.z)/2+.2,cl=co.min.x+.4,cr=co.max.x-.4;
  ROUTE.dikke=[V(cl,sb.min.y+.2,cz),V(cl,co.max.y-.4,cz),V((cl+cr)/2,co.max.y-.6,cz+.3),V(cr,co.max.y-.4,cz),V(cr,co.min.y+.8,cz),V(rect.x+.5,rect.y+.5,cz),rect.clone().add(V(0,.4,0))];
  Object.keys(ROUTE).forEach(k=>ROUTE[k]=new THREE.CatmullRomCurve3(ROUTE[k],false,'centripetal'));
  /* midden en grootte per orgaan; de mond zit niet in het torso: inzoomen op de hals */
  Object.keys(organs).forEach(k=>{const b=new THREE.Box3();organs[k].forEach(m=>b.expandByObject(m));const c_=new THREE.Vector3(),s_=new THREE.Vector3();b.getCenter(c_);b.getSize(s_);OI[k]={c:c_,size:Math.max(s_.x,s_.y)};});
  S.half=HALF;
}

/* ---------- namen (zelfde stijl als 2D: lijntjes naar de zijkant) ---------- */
let tagEls=[],showNames=true;
function buildTags(){
  tagSvg.innerHTML='';tagEls=[];
  const NS2='http://www.w3.org/2000/svg';
  const list=[['mond','Mond','L',.5],['slokdarm','Slokdarm','R',.55],['lever','Lever','L',.5],['galblaas','Galblaas','L',.5],['maag','Maag','R',.5],['alvleesklier','Alvleesklier','R',.5],
    ['twaalf','Twaalfvingerige darm','L',.5],['dikke','Dikke darm','L',.15],['dunne','Dunne darm','R',.5],['endel','Endeldarm','R',.5]];
  const items=list.map(([k,t,side,f])=>{const b=new THREE.Box3();organs[k].forEach(m=>b.expandByObject(m));const c_=b.getCenter(new THREE.Vector3());
    const a=V(k==='dikke'?b.min.x+.35:c_.x,k==='slokdarm'?b.max.y-(b.max.y-b.min.y)*.45:c_.y,b.max.z);return {k,t,side,anchor:a,y:a.y};});
  ['L','R'].forEach(sd=>{const it=items.filter(i=>i.side===sd).sort((a,b)=>b.y-a.y);for(let i=1;i<it.length;i++)if(it[i-1].y-it[i].y<.9)it[i].y=it[i-1].y-.9;});
  items.forEach(e=>{
    const g=document.createElementNS(NS2,'g');tagSvg.appendChild(g);
    const ln=document.createElementNS(NS2,'line');ln.setAttribute('stroke','var(--ink)');ln.setAttribute('stroke-width','1.2');g.appendChild(ln);
    const dt=document.createElementNS(NS2,'circle');dt.setAttribute('r','3');dt.setAttribute('fill','var(--ink)');g.appendChild(dt);
    const t=document.createElementNS(NS2,'text');t.setAttribute('font-family','Atkinson Hyperlegible,system-ui,sans-serif');t.setAttribute('font-weight','700');t.setAttribute('font-size','15');t.setAttribute('fill','var(--ink)');
    t.setAttribute('text-anchor',e.side==='L'?'end':'start');t.textContent=e.t;g.appendChild(t);
    tagEls.push({k:e.k,g,ln,dt,t,anchor:e.anchor,lab:V(e.side==='L'?-S.half*.78:S.half*.78,e.y,0),L:e.side==='L'});
  });
  hoverTag=document.createElement('div');hoverTag.className='tag3d';hoverTag.hidden=true;tagDiv.appendChild(hoverTag);
}
S.labels=function(on){showNames=on;};
function proj(v){const p=v.clone().project(cam),w=box.clientWidth,h=box.clientHeight;return [(p.x+1)/2*w,(1-p.y)/2*h,p.z];}
function drawTags(alpha){
  const vis=showNames&&alpha>.05;
  tagSvg.style.opacity=vis?alpha:0;
  if(!vis)return;
  tagEls.forEach(e=>{const a=proj(root.localToWorld(e.anchor.clone())),l=proj(e.lab);
    const lx=e.L?Math.max(6,l[0]):Math.min(box.clientWidth-6,l[0]);
    e.ln.setAttribute('x1',a[0]);e.ln.setAttribute('y1',a[1]);e.ln.setAttribute('x2',lx+(e.L?4:-4));e.ln.setAttribute('y2',l[1]-4);
    e.dt.setAttribute('cx',a[0]);e.dt.setAttribute('cy',a[1]);e.t.setAttribute('x',lx);e.t.setAttribute('y',l[1]);
    e.g.style.opacity=(hovered&&hovered!==e.k)?.35:1;});
}

/* ---------- muis en aanraken ---------- */
let drag=null;
let ray=null;
function hit(e){ray=ray||new THREE.Raycaster();const r=R.domElement.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},cam);
  const h=ray.intersectObjects(pickers,false);return h.length?h[0].object.userData.k:null;}
function events(){
  const cv=R.domElement;
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:mode==='body'?userYaw:detYaw,pitch:userPitch,moved:false};cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',e=>{
    if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5)drag.moved=true;
      if(mode==='body'){userYaw=clamp(drag.yaw+dx*.01,-1.4,1.4);userPitch=clamp(drag.pitch+dy*.004,-.3,.3);}
      else if(mode==='detail')detYaw=clamp(drag.yaw+dx*.008,-1,1);return;}
    if(mode!=='body'){cv.style.cursor='grab';return;}
    const k=hit(e);setHover(k);cv.style.cursor=k?'pointer':'grab';
    if(k&&!showNames){const r=box.getBoundingClientRect();hoverTag.hidden=false;hoverTag.textContent=ORG[k].n;hoverTag.style.left=(e.clientX-r.left)+'px';hoverTag.style.top=(e.clientY-r.top-18)+'px';}
    else hoverTag.hidden=true;});
  cv.addEventListener('pointerup',e=>{const d=drag;drag=null;if(d&&!d.moved&&mode==='body'){const k=hit(e);if(k)zoomTo(k);}});
  cv.addEventListener('pointerleave',()=>{setHover(null);hoverTag.hidden=true;});
}
function setHover(k){if(k===hovered)return;hovered=k;paintGlow();}
function paintGlow(){Object.keys(organs).forEach(k=>organs[k].forEach(m=>{const on=k===hovered||k===glowK||(glowK==='twaalf'&&(k==='galblaas'||k==='alvleesklier'));m.material.emissive.set(on?0xf4c84a:0x000000);m.material.emissiveIntensity=on?.45:0;}));}

/* ---------- inzoomen ---------- */
S.zoom=function(k){
  if(!S.ready)return;
  clearDetail();
  const info=OI[k],c=info.c.clone();
  D=DET3[k]();
  const wr=Math.max(info.size*.6,1.0),s=wr/D.R,dist=wr/Math.tan(15*Math.PI/180)*1.12;
  D.g.position.copy(c);D.g.scale.setScalar(s);D.s=s;D.c=c;D.dist=dist;D.k=k;scene.add(D.g);
  CLIP[0].set(V(0,0,-1),c.z);
  D.mats=[];D.g.traverse(o=>{if(o.material){o.material.userData.base=o.material.userData.base??o.material.opacity;D.mats.push(o.material);}});
  D.tags=D.labels.map(l=>{const el=document.createElement('div');el.className='tag3d d';el.textContent=tx(l.t);tagDiv.appendChild(el);return {l,el};});
  setHover(null);hoverTag.hidden=true;$('#v3hint').textContent='Sleep om te draaien';
  detYaw=0;
  anim={dir:1,t0:performance.now(),dur:RM?1:1400,fromPos:cam.position.clone(),fromTgt:camTgt.clone(),fromYaw:root.rotation.y,fromPitch:root.rotation.x,k};
  mode='to';
};
S.unzoom=function(){
  if(!S.ready||!D)return;
  anim={dir:-1,t0:performance.now(),dur:RM?1:1100,fromPos:cam.position.clone(),fromTgt:camTgt.clone(),k:D.k};
  mode='back';$('#v3hint').textContent='Sleep om te draaien · klik op een orgaan';
};
function clearDetail(){if(!D)return;scene.remove(D.g);D.g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});D.tags.forEach(t=>t.el.remove());D=null;}
function instantHome(){clearDetail();mode='body';anim=null;cam.position.copy(HOME.pos);camTgt.copy(HOME.tgt);setFade(1,null,0);}
function setFade(others,k,sel){
  ctxMats.forEach(m=>{m.opacity=m.userData.base*others;});
  Object.keys(organs).forEach(key=>organs[key].forEach(m=>{const a=key===k?sel:others;m.material.opacity=a;m.visible=a>.01;m.material.depthWrite=a>.98;}));
}
function detailCamPos(t){const yaw=detYaw+(RM?0:.28*Math.sin(t*.35));return D.c.clone().add(V(Math.sin(yaw)*D.dist,D.dist*.08,Math.cos(yaw)*D.dist));}
function setDetailAlpha(a){if(!D)return;D.mats.forEach(m=>{m.opacity=a*(m.userData.base??1)*(m.userData.lo??1);m.depthWrite=a>.98&&(m.userData.base??1)>.98;});
  D.g.scale.setScalar(D.s*(.8+.2*a));D.alpha=a;}

/* ---------- reis van een hapje in 3D ---------- */
S.trip=function(i,k){
  if(!S.ready)return;
  if(i<0){if(tripBall)tripBall.visible=false;tripDrops.forEach(d=>d.m.visible=false);glowK=null;paintGlow();return;}
  if(!tripBall){tripBall=new THREE.Mesh(blobGeo(2,.1),std('#d4ad5a',{roughness:.8}));root.add(tripBall);
    [DUCT.gal,DUCT.panc].forEach((cv,j)=>{
      for(let n=0;n<6;n++){const m=new THREE.Mesh(SPH(),std(j?'#e7a530':C.gall));m.scale.setScalar(.07);root.add(m);tripDrops.push({m,cv,o:n/6});}});}
  const key=TRIP[i][0];tripBall.visible=true;tripBall.material.color.set(TRIP[i][2]).convertSRGBToLinear();tripBall.scale.setScalar(TRIP[i][3]*.045);
  tripBall.position.copy(ROUTE[key].getPointAt(clamp(k,0,1)));tripBall.rotation.y+=.05;
  tripDrops.forEach(d=>{d.m.visible=key==='twaalf';if(d.m.visible)d.m.position.copy(d.cv.getPointAt((k*2+d.o)%1));});
  if(glowK!==key){glowK=key;paintGlow();}
};

/* ---------- tekenlus ---------- */
function resize(){if(!box)return;const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();tagSvg.setAttribute('viewBox',`0 0 ${w} ${h}`);}
function loop(){
  raf=requestAnimationFrame(loop);
  if(!S.on||!$('#p-vrij').classList.contains('on')||$('#sub-lichaam').hidden||!box.clientWidth)return;
  const now=performance.now();if(!S.paused)tAcc+=Math.min(.1,(now-(lastF||now))/1000);lastF=now;const t=tAcc;
  if(R.domElement.width!==Math.round(box.clientWidth*R.getPixelRatio()))resize();
  if(mode==='body'){
    root.rotation.y+=((userYaw+(drag||RM?0:.1*Math.sin(t*.4)))-root.rotation.y)*.12;root.rotation.x+=(userPitch-root.rotation.x)*.12;
    cam.position.lerp(HOME.pos,.1);camTgt.lerp(HOME.tgt,.1);drawTags(1);
    if(S.jaw){const chew=glowK==='mond'||hovered==='mond';S.jaw.rotation.x=.16+(chew?.16*(1+Math.sin(t*7))/2:0);}
  } else if(anim){
    let p=clamp((now-anim.t0)/anim.dur,0,1);const e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
    if(anim.dir>0){
      root.rotation.y=anim.fromYaw*(1-e);root.rotation.x=anim.fromPitch*(1-e);
      cam.position.lerpVectors(anim.fromPos,D.c.clone().add(V(0,D.dist*.08,D.dist)),e);camTgt.lerpVectors(anim.fromTgt,D.c,e);
      setFade(1-sm(p/.6),anim.k,1-sm((p-.55)/.4));setDetailAlpha(sm((p-.45)/.5));D.update(t);drawTags(1-sm(p/.3));
      if(p>=1){anim=null;mode='detail';userYaw=0;userPitch=0;}
    } else {
      cam.position.lerpVectors(anim.fromPos,HOME.pos,e);camTgt.lerpVectors(anim.fromTgt,HOME.tgt,e);
      setFade(sm((p-.3)/.6),anim.k,sm(p/.5));if(D){setDetailAlpha(1-sm(p/.45));D.update(t);}drawTags(sm((p-.6)/.4));
      if(p>=1){anim=null;mode='body';clearDetail();setFade(1,null,0);}
    }
  } else if(mode==='detail'&&D){
    cam.position.lerp(detailCamPos(t),.08);camTgt.lerp(D.c,.1);D.update(t);setDetailAlpha(1);drawTags(0);
  }
  cam.lookAt(camTgt);
  if(D&&D.tags){const a=D.alpha||0;D.tags.forEach(({l,el})=>{const p=typeof l.p==='function'?l.p():l.p,q=proj(D.g.localToWorld(p.clone()));
    const s_=tx(l.t);if(el.textContent!==s_)el.textContent=s_;el.style.left=q[0]+'px';el.style.top=q[1]+'px';el.style.opacity=a;});}
  R.render(scene,cam);
}
onLevel.push(()=>{if(D&&D.tags)D.tags.forEach(({l,el})=>el.textContent=tx(l.t));});

/* ================= 3D-detailmodellen (lokaal ongeveer binnen straal R, voorkant = +z) ================= */
function flowDots(g,n,c,s){const a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(SPH(),std(c));m.scale.setScalar(s);g.add(m);a.push({m,o:i/n,r:Math.random()});}return a;}
const DET3={
 slokdarm(){
  const g=new THREE.Group();let yb=0;
  const pts=[];for(let i=0;i<=8;i++)pts.push(V(0,1.6-i*.4,0));
  const Rf=y=>.3+.15*Math.exp(-(((y-yb)/.32)**2))-.17*Math.exp(-(((y-(yb+.55))/.17)**2));
  const T=tube(g,pts,100,32,u=>Rf(1.6-u*3.2),C.eso,'cut',dark(C.eso,.5));
  const bol=new THREE.Mesh(blobGeo(1.3,.12),std(C.food,{roughness:.85}));bol.scale.set(.26,.36,.26);g.add(bol);
  const rings=[];for(let i=0;i<15;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(1,.035,8,48),cutM(dark(C.eso,.8)));m.rotation.x=Math.PI/2;m.position.y=1.5-i*.215;g.add(m);rings.push(m);}
  return {g,R:1.75,labels:[{t:'Kringspieren knijpen samen',p:()=>V(.85,yb+.55,0)},{t:'De hap schuift omlaag',p:()=>V(-.85,yb,0)},{t:'Voor de hap ontspannen de spieren',p:()=>V(.9,yb-.55,0)}],
   update(t){yb=1.85-((t*.38)%1)*3.7;T.upd(t);bol.position.set(0,yb,0);bol.rotation.y=t;
    rings.forEach(r=>{const rr=Rf(r.position.y)+.012;r.scale.set(rr,rr,1);const sq=Math.exp(-(((r.position.y-(yb+.55))/.22)**2));r.material.emissive.setRGB(sq*.6,sq*.15,0);});}};
 },
 maag(){
  const g=new THREE.Group();
  const pts=[V(.15,.95),V(.5,.55),V(.55,0),V(.3,-.55),V(-.2,-.78),V(-.7,-.68),V(-1,-.45)];
  const prof=[[0,.55],[.25,.66],[.5,.58],[.72,.4],[.88,.24],[1,.15]];
  const pr=u=>{for(let i=1;i<prof.length;i++)if(u<=prof[i][0]){const a=prof[i-1],b=prof[i];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]);}return .15;};
  const cap=u=>Math.sqrt(Math.sin(Math.min(u/.12,1)*Math.PI/2));
  const rf=(u,a,t)=>pr(u)*cap(u)*(1+.08*Math.sin(u*16-t*3.2)*Math.min(1,u*5));
  const T=tube(g,pts,90,36,rf,C.stomach,'cut');
  const Ti=tube(g,pts,90,60,(u,a,t)=>rf(u,a,t)*.93*(1+.05*Math.sin(a*11+u*9)),dark(C.stomach,.6),'inner');
  tube(g,[V(-.5,1.6),V(-.25,1.2),V(-.02,.9)],20,16,()=>.15,C.eso,'solid');
  tube(g,[V(-1,-.45),V(-1.3,-.27),V(-1.45,.05)],20,16,()=>.16,C.si,'solid');
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.17,.05,10,24),std(dark(C.stomach,.75)));ring.position.copy(pts[6]);ring.lookAt(V(-1.3,-.27));g.add(ring);
  const chunks=[];for(let i=0;i<24;i++){const m=new THREE.Mesh(blobGeo(i,.2),std(i%3?C.food:'#d77d7d',{roughness:.8}));g.add(m);chunks.push({m,u:rnd(.15,.75),a:rnd(0,6.3),f:rnd(.2,.7),s:rnd(.06,.11),v:rnd(.6,1.2)});}
  const juice=flowDots(g,18,'#7fd1c7',.035),pep=flowDots(g,8,'#8c5bc4',.05),out=flowDots(g,5,C.food,.05);
  const exitC=new THREE.CatmullRomCurve3([V(-1,-.45),V(-1.3,-.27),V(-1.45,.05)]);
  return {g,R:1.8,labels:[{t:'Spierlagen kneden het voedsel',p:V(1.05,.05)},{t:'Maagsap met zoutzuur (pH 2)',p:V(-.35,.45)},{t:'{Pep} knipt eiwitten',p:V(.15,-.3)},{t:'Maagportier',p:V(-1.05,-.8)},{t:'Uit de slokdarm',p:V(-.75,1.55)}],
   update(t){T.upd(t);Ti.upd(t);const c=(t%12)/12;
    chunks.forEach(q=>{const u=q.u+.04*Math.sin(t*.8+q.a);q.m.position.copy(T.at(u,q.a+t*q.v,q.f,t));q.m.scale.setScalar(q.s*(1-.55*c));});
    juice.forEach(d=>{const k=(t*.45+d.o)%1,u=.2+d.r*.5,a=d.r*40;d.m.position.copy(T.at(u,a,.95*(1-k),t));d.m.material.userData.lo=1-k;});
    pep.forEach(d=>{d.m.position.copy(T.at(.3+.35*d.r,d.o*6.3-t*.7,.45,t));});
    const open=Math.sin(t*1.3)>.55;ring.scale.setScalar(open?1.25:.85);
    out.forEach(d=>{const k=(t*.6+d.o)%1;d.m.visible=open;d.m.position.copy(exitC.getPointAt(k));});}};
 },
 twaalf(){
  const g=new THREE.Group();
  const cp=[V(1.0,.85),V(.1,.95),V(-.7,.62),V(-.95,-.1),V(-.62,-.8),V(.3,-.95),V(1.0,-.62)];
  const T=tube(g,cp,110,32,()=>.28,C.si,'cut');
  const sto=tube(g,[V(2.0,1.35),V(1.55,1.02),V(1.02,.86)],24,24,u=>.48-.3*u,C.stomach,'solid');
  const pyl=new THREE.Mesh(new THREE.TorusGeometry(.2,.05,10,24),std(dark(C.stomach,.75)));pyl.position.copy(cp[0]);pyl.lookAt(V(1.55,1.02));g.add(pyl);
  /* alvleesklier in de bocht */
  const pk=[V(-.42,-.12,-.32),V(.2,-.03,-.4),V(.9,.16,-.45),V(1.6,.42,-.45)];
  tube(g,pk,60,24,(u,a)=>Math.sqrt(Math.sin(Math.min((1-u)/.1,1)*Math.PI/2))*(.36-.18*u)*(1+.05*Math.sin(a*4+u*9)*Math.sin(u*14)),C.panc,'solid');
  const pd=[V(1.5,.4,-.05),V(.9,.2,-.05),V(.2,0,-.02),V(-.45,-.1,0),V(-.66,-.14,0)];
  tube(g,pd,40,8,()=>.045,'#b8862a','solid');
  /* galblaas en galgang */
  const gbP=[V(-.85,1.95,.2),V(-.55,1.65,.2),V(-.25,1.32,.15)];
  const gb=tube(g,gbP,30,20,u=>.3*Math.sqrt(Math.sin(Math.min(u/.25,1)*Math.PI/2))*(1-.55*u),C.gall,'solid');
  const bd=[V(-.25,1.32,.15),V(-.28,1.0,.4),V(-.42,.5,.42),V(-.56,.1,.25),V(-.66,-.12,0)];
  tube(g,bd,40,8,()=>.05,dark(C.gall,.9),'solid');
  const hd=[V(.15,2.0,.4),V(-.1,1.5,.4),V(-.28,1.0,.4)];tube(g,hd,20,8,()=>.05,dark(C.gall,.9),'solid');
  const bdC=new THREE.CatmullRomCurve3(bd),pdC=new THREE.CatmullRomCurve3(pd);
  const bile=flowDots(g,14,C.gall,.06),juice=flowDots(g,14,'#e7a530',.06);
  const chyme=[];for(let i=0;i<26;i++){const m=new THREE.Mesh(blobGeo(i,.15),std(i%4?C.food:'#f2d64b',{roughness:.8}));g.add(m);chyme.push({m,o:i/26,a:rnd(0,6.3),f:rnd(.1,.6),fat:i%4===0});}
  let uPap=.42,best=9;for(let i=0;i<=50;i++){const d=T.curve.getPointAt(i/50).distanceTo(V(-.66,-.12,0));if(d<best){best=d;uPap=i/50;}}
  return {g,R:2.55,labels:[{t:'Gal uit de galblaas',p:V(-.8,.75,.45)},{t:'Van de lever',p:V(.2,2.05,.4)},{t:'Alvleessap: {amy2}, {prot}, {lip}',p:V(1.35,.05,.1)},
     {t:'Gal en alvleessap komen erbij',p:V(-1.45,-.25,0)},{t:'Maagbrij uit de maag',p:V(1.85,1.6)},{t:'Naar de dunne darm',p:V(1.35,-.9)}],
   update(t){const sq=1-.18*Math.max(0,Math.sin(t*1.4));gb.upd(t);
    bile.forEach(d=>{const k=(t*.35+d.o)%1;d.m.position.copy(bdC.getPointAt(k));});
    juice.forEach(d=>{const k=(t*.3+d.o)%1;d.m.position.copy(pdC.getPointAt(k));});
    chyme.forEach(q=>{const u=(t*.07+q.o)%1;q.m.position.copy(T.at(u,q.a+t*.5,q.f));const after=u>uPap;
      q.m.scale.setScalar(q.fat?(after?.04:.09):.065);q.m.material.color.set(q.fat?'#f2d64b':after?'#e6cf8e':C.food).convertSRGBToLinear();});
    pyl.scale.setScalar(Math.sin(t*1.3)>.4?1.2:.85);}};
 },
 dunne(){
  const g=new THREE.Group();
  const pts=[];for(let i=0;i<=8;i++)pts.push(V(-1.8+i*.45,.05*Math.sin(i),0));
  const T=tube(g,pts,80,40,(u,a,t)=>.62*(1+.03*Math.sin(u*12-t*2)),C.si,'cut',dark(C.si,.8));
  const dir=th=>V(0,-Math.cos(th),-Math.sin(th));
  const vil=[];for(let x=-1.6;x<=1.61;x+=.13)for(let th=.12;th<3.05;th+=.3)vil.push({x:x+rnd(-.03,.03),th});
  const cyl=new THREE.CylinderGeometry(.045,.06,.26,8);cyl.translate(0,.13,0);
  const im=new THREE.InstancedMesh(cyl,std('#f3b08f'),vil.length),it=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,10,8),std('#f6c2a6'),vil.length);
  const q=new THREE.Quaternion(),M4=new THREE.Matrix4(),up=V(0,1,0);
  vil.forEach((v,i)=>{const d=dir(v.th),base=V(v.x,0,0).addScaledVector(d,.6);q.setFromUnitVectors(up,d.clone().negate());
    M4.compose(base,q,V(1,1,1));im.setMatrixAt(i,M4);v.tip=base.clone().addScaledVector(d,-.27);v.base=base;M4.compose(v.tip,q,V(1,1,1));it.setMatrixAt(i,M4);});
  g.add(im);g.add(it);
  tube(g,[V(-1.9,-.98,-.1),V(0,-.98,-.15),V(1.9,-.98,-.1)],40,14,()=>.13,C.blood,'solid');
  const kinds=['#e8cf6f','#e48a8a'],bott=vil.filter(v=>v.th<1.0);
  const nut=[];for(let i=0;i<30;i++){const m=new THREE.Mesh(i%2===0?new THREE.OctahedronGeometry(1):SPH(),std(kinds[i%2]));m.scale.setScalar(.055);g.add(m);nut.push({m,o:i/30,v:bott[Math.floor(Math.random()*bott.length)],y:rnd(-.25,.25),z:rnd(-.2,.2)});}
  const rbc=flowDots(g,14,'#9e2a24',.06);
  return {g,R:2.0,labels:[{t:'Darmvlokken',p:V(-1.0,.45,-.4)},{t:'Glucose en aminozuren',p:V(-.6,.2,.1)},{t:'Door de wand het bloed in',p:V(.9,-.62,0)},{t:'Bloedvat',p:V(1.6,-1.25,0)}],
   update(t){
    nut.forEach(n=>{const c=(t*.12+n.o)%1,v=n.v;let p;
      if(c<.5){const x=v.x-1.2+c*2.4;p=V(x,n.y,n.z);n.m.material.userData.lo=1;}
      else if(c<.7){const k=sm((c-.5)/.2),s=V(v.x,n.y,n.z);p=s.lerp(v.tip,k);}
      else if(c<.85){p=v.tip.clone().lerp(v.base,(c-.7)/.15);}
      else {const k=(c-.85)/.15;p=v.base.clone().lerp(V(v.x+.3,-.98,-.15),k);n.m.material.userData.lo=1-k*.8;}
      n.m.position.copy(p);});
    rbc.forEach(d=>{d.m.position.set(-1.9+((t*.25+d.o)%1)*3.8,-.98,-.15+.06*Math.sin(d.o*9));});}};
 },
 dikke(){
  const g=new THREE.Group();
  const pts=[];for(let i=0;i<=8;i++)pts.push(V(-1.8+i*.45,0,0));
  tube(g,pts,120,40,u=>.66*(1+.13*Math.cos(u*2*Math.PI*6)),C.colon,'cut',dark(C.colon,.62));
  tube(g,[V(-1.9,-1.02,-.1),V(1.9,-1.02,-.1)],30,14,()=>.13,C.blood,'solid');
  const mass=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(blobGeo(i,.22),std('#9a6a3e',{roughness:.9}));g.add(m);mass.push({m,dx:(i%3)*.16-.16,dy:Math.floor(i/3)*.14-.14,dz:rnd(-.12,.12)});}
  const water=flowDots(g,18,C.water,.045);
  const bac=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.12,6),std('#4f9a5a'));g.add(m);bac.push({m,x:rnd(-1.6,1.6),th:rnd(.3,2.8),o:rnd(0,6)});}
  return {g,R:2.0,labels:[{t:'Water gaat terug het bloed in',p:V(.2,-.75,0)},{t:'Darmbacteriën',p:V(-1.2,.45,-.3)},{t:'Ontlasting wordt dikker',p:()=>V(mass[4].m.position.x,.45,0)},{t:'Bloedvat',p:V(1.5,-1.3,0)}],
   update(t){const c=(t*.08)%1,x0=-1.4+c*2.8;
    mass.forEach(q=>{q.m.position.set(x0+q.dx,q.dy*(1-.4*c),q.dz);q.m.scale.setScalar(.15*(1-.35*c));q.m.material.color.lerpColors(lin('#a8784a'),lin('#4e2e16'),c);});
    water.forEach(d=>{const k=(t*.4+d.o)%1,a=d.o*20;const start=V(x0+(d.r-.5)*.4,0,0),wall=V(start.x+.1,-.66*Math.abs(Math.cos(a))-.1,-.4*Math.abs(Math.sin(a)));
      const p=k<.6?start.lerp(wall,k/.6):wall.lerp(V(wall.x+.2,-1.02,-.1),(k-.6)/.4);d.m.position.copy(p);d.m.material.userData.lo=k<.9?1:(1-k)*10;});
    bac.forEach(b=>{const r=.5,th=b.th+.15*Math.sin(t*2+b.o);b.m.position.set(b.x+.05*Math.sin(t*3+b.o),-r*Math.cos(th),-r*Math.sin(th));b.m.rotation.set(t+b.o,b.o,t*1.3);});}};
 },
 mond(){
  const g=new THREE.Group();
  const upper=new THREE.Group(),lower=new THREE.Group();g.add(upper);g.add(lower);
  const arch=(grp,y,flip)=>{const pts=[];for(let i=0;i<=12;i++){const th=Math.PI*i/12;pts.push(V(.95*Math.cos(th),y+(flip?-.12:.12),.8*Math.sin(th)-.2));}
    tube(grp,pts,40,12,()=>.11,'#d9837a','solid');
    for(let i=0;i<14;i++){const th=Math.PI*(i+.5)/14,front=Math.abs(th-Math.PI/2)<.6;
      const m=new THREE.Mesh(new THREE.BoxGeometry(front?.11:.17,.2,front?.09:.16),std('#fbfaf3',{roughness:.35}));
      m.position.set(.9*Math.cos(th),y,.75*Math.sin(th)-.2);m.rotation.y=-th+Math.PI/2;grp.add(m);}};
  arch(upper,.14,false);arch(lower,-.14,true);
  lower.position.set(0,0,-.6);lower.children.forEach(c=>c.position.z+=.6);
  const tongue=new THREE.Mesh(SPH(),std('#d9706a'));tongue.scale.set(.55,.16,.6);tongue.position.set(0,-.2,.55);lower.add(tongue);
  const glands=[[1.15,.25,-.35],[-1.15,.25,-.35],[.62,-.55,-.1],[-.62,-.55,-.1],[0,-.55,.45]].map(p=>{const m=new THREE.Mesh(blobGeo(p[0]*7,.15),std(C.gland));m.scale.set(.2,.16,.2);m.position.set(...p);g.add(m);return m;});
  const food=[];for(let i=0;i<20;i++){const m=new THREE.Mesh(blobGeo(i,.2),std(C.food,{roughness:.85}));g.add(m);food.push({m,d:V(rnd(-1,1),rnd(-.5,.5),rnd(-1,1)).normalize()});}
  const spit=flowDots(g,20,'#9fd0ee',.04),amy=flowDots(g,8,'#4f8fd0',.045);
  return {g,R:1.5,labels:[{t:'Tanden kauwen het voedsel klein',p:V(1.15,-.05,.2)},{t:'Speekselklieren',p:V(-1.25,.6,-.35)},{t:'Speeksel met {amy}',p:V(.2,-.85,.5)},{t:'Tong',p:V(-.6,-.35,.6)}],
   update(t){const open=.32*(1+Math.sin(t*5))/2;lower.rotation.x=open;
    const c=(t%7)/7,n=c<.2?1:c<.5?6:20,s=c<.2?.24:c<.5?.12:.06;
    food.forEach((f,i)=>{f.m.visible=i<n;const spread=c<.2?0:c<.5?.14:.26;f.m.position.set(f.d.x*spread,-.02+f.d.y*spread*.4,.3+f.d.z*spread);f.m.scale.setScalar(s*(i<n?1:0));f.m.rotation.y=t+i;});
    spit.forEach(d=>{const k=(t*.5+d.o)%1,gp=glands[Math.floor(d.r*5)].position;d.m.position.lerpVectors(gp,V(0,0,.3),k);d.m.material.userData.lo=1-k*.5;});
    amy.forEach(d=>{d.m.position.set(.25*Math.cos(t+d.o*6.3),.02,.3+.25*Math.sin(t+d.o*6.3));});}};
 },
 endel(){
  const g=new THREE.Group();
  const pts=[V(-1.0,1.75),V(-.55,1.25),V(-.12,.65),V(0,0),V(0,-.95)];
  const T=tube(g,pts,80,32,u=>.46-.22*sm((u-.75)/.25),C.colon,'cut',dark(C.colon,.62));
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.2,.09,12,30),std('#b06a5c'));ring.rotation.x=Math.PI/2;ring.position.set(0,-1.02,0);g.add(ring);
  const blobs=[];for(let i=0;i<12;i++){const m=new THREE.Mesh(blobGeo(i,.2),std('#6b4225',{roughness:.9}));m.scale.setScalar(.16);g.add(m);blobs.push({m,i});}
  const status={t:''};
  return {g,R:2.05,labels:[{t:'Uit de dikke darm',p:V(-1.25,1.95)},{t:'Kringspier (anus)',p:V(.75,-1.05)},{get t(){return status.t;},p:V(.9,.5)}],
   update(t){const c=(t%10)/10,open=c>.72&&c<.95;ring.scale.set(open?1.5:.7,open?1.5:.7,1);
    status.t=c<.5?'De endeldarm vult zich':c<.72?'Vol: je voelt aandrang':'Kringspier ontspant: naar buiten';
    blobs.forEach(b=>{const slot=.88-Math.floor(b.i/2)*.07,arr=b.i/12*.5;let u;
      if(c<arr)u=0; else if(c<.72)u=Math.min(slot,(c-arr)*3); else u=Math.min(1.25,slot+(c-.72)*4);
      b.m.visible=c>=arr&&u<1.2;const p=T.at(Math.min(u,1),b.i*2.1,b.i%2?.4:.05);if(u>1)p.y-=(u-1)*2;b.m.position.copy(p);});}};
 },
 lever(){
  const g=new THREE.Group();
  const sh=shapeFrom('liver-o',90),b=new THREE.Box2();sh.getPoints().forEach(p=>b.expandByPoint(p));
  const cx=(b.min.x+b.max.x)/2,cy=(b.min.y+b.max.y)/2,sc=2.6/(b.max.x-b.min.x);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:true,bevelThickness:.4,bevelSize:.22,bevelSegments:6,curveSegments:2});
  geo.translate(-cx,-cy,-.25);geo.scale(sc,sc,sc);geo.computeVertexNormals();const liv=new THREE.Mesh(geo,std(C.liver,{roughness:.45}));g.add(liv);
  const portal=[V(.6,-1.6,.6),V(.45,-1.0,.6),V(.3,-.35,.55)];tube(g,portal,30,12,()=>.1,'#7d3b5a','solid');
  const duct=[V(-.15,-.35,.7),V(-.25,-.9,.7),V(-.4,-1.35,.7)];tube(g,duct,30,8,()=>.05,dark(C.gall,.9),'solid');
  const gb=new THREE.Mesh(blobGeo(4,.08),std(C.gall));gb.scale.set(.2,.32,.2);gb.position.set(-.5,-1.55,.7);g.add(gb);
  const pC=new THREE.CatmullRomCurve3(portal),dC=new THREE.CatmullRomCurve3(duct);
  const blood=flowDots(g,10,'#9e2a24',.06),glu=flowDots(g,10,'#f2d64b',.05),bile=flowDots(g,10,C.gall,.05);
  const store_=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(1),std('#f2d64b'));m.scale.setScalar(.045);m.position.set(.5+rnd(-.2,.2),.15+rnd(-.15,.15),.65);g.add(m);store_.push(m);}
  return {g,R:2.05,labels:[{t:'De lever maakt gal',p:V(-.6,.3,.7)},{t:'Gal gaat naar de galblaas',p:V(-1.15,-1.15,.7)},{t:'Bloed uit de darmen',p:V(1.15,-1.35,.6)},{t:'Glucose wordt opgeslagen (glycogeen)',p:V(1.2,.45,.6)}],
   update(t){blood.forEach(d=>d.m.position.copy(pC.getPointAt((t*.25+d.o)%1)));glu.forEach(d=>d.m.position.copy(pC.getPointAt((t*.25+d.o+.05)%1)).add(V(.08,0,.04)));
    bile.forEach(d=>d.m.position.copy(dC.getPointAt((t*.3+d.o)%1)));const c=(t%8)/8;store_.forEach((m,i)=>m.visible=i<c*15);liv.rotation.y=.15*Math.sin(t*.4);}};
 },
 galblaas(){
  const g=new THREE.Group();
  const sp=[V(.1,1.35),V(0,.65),V(.05,-.05),V(.2,-.45)];
  let sq=1;const S_=tube(g,sp,40,28,u=>.55*Math.sqrt(Math.sin(Math.min(u/.25,1)*Math.PI/2))*(1-.7*sm((u-.5)/.5))*(u<.8?sq:1),C.gall,'solid');
  g.children[g.children.length-1].material.userData.base=.55;g.children[g.children.length-1].material.opacity=.55;
  const duct=[V(.2,-.45),V(.25,-.85),V(.1,-1.1)];tube(g,duct,20,8,()=>.06,dark(C.gall,.9),'solid');
  const duo=[V(1.9,-1.3),V(0,-1.3),V(-1.9,-1.3)];tube(g,duo,40,24,()=>.3,C.si,'cut',dark(C.si,.8));
  const dC=new THREE.CatmullRomCurve3(duct);
  const inside=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(SPH(),std('#3f8a63'));m.scale.setScalar(.06);g.add(m);inside.push({m,p:V(rnd(-.25,.3),rnd(-.1,1.1),rnd(-.25,.25)),o:i/22});}
  const fat=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(SPH(),std('#f2d64b'));g.add(m);fat.push({m,o:i/10,y:rnd(-.1,.1),z:rnd(-.15,.15)});}
  const st={t:''};
  return {g,R:1.7,labels:[{t:'De galblaas bewaart gal',p:V(-.95,.8)},{get t(){return st.t;},p:V(1.2,.4)},{t:'Twaalfvingerige darm',p:V(-1.3,-1.75)}],
   update(t){const c=(t%8)/8;sq=c>.4&&c<.7?1-.3*Math.sin((c-.4)/.3*Math.PI):1;S_.upd(t);
    st.t=c<.4?'Er komt vet aan in de darm':c<.7?'De galblaas knijpt samen':'Gal maakt vet in kleine druppeltjes';
    inside.forEach(q=>{if(c>.45&&c<.85&&q.o<(c-.45)/.4){const k=((c-.45)/.4-q.o)*2.5;if(k<1){q.m.position.copy(dC.getPointAt(Math.min(k,1)));}else q.m.position.set(.1-(k-1)*1.2,-1.3,0);q.m.visible=k<2.2;}
      else {q.m.visible=true;q.m.position.set(q.p.x*sq,q.p.y,q.p.z*sq);}});
    fat.forEach(f=>{const x=1.8-((t*.25+f.o)%1)*3.6,small=c>.7||x<.1;f.m.position.set(x,-1.3+f.y,f.z);f.m.scale.setScalar(small?.045:.11);});}};
 },
 alvleesklier(){
  const g=new THREE.Group();
  const pk=[V(-1.25,-.1),V(-.5,0),V(.3,.15),V(1.0,.3),V(1.55,.45)];
  tube(g,pk,80,36,(u,a)=>Math.sqrt(Math.sin(Math.min((1-u)/.1,1)*Math.PI/2))*(.48-.26*u)*(1+.05*Math.sin(a*4+u*9)*Math.sin(u*14)),C.panc,'cut',dark(C.panc,.8));
  const dp=[V(1.5,.44),V(.9,.29),V(.3,.15),V(-.5,0),V(-1.25,-.1),V(-1.72,-.15)];tube(g,dp,50,10,()=>.06,'#b8862a','solid');
  tube(g,[V(-1.85,1.1,-.1),V(-1.95,0,-.1),V(-1.75,-1.1,-.1)],30,24,()=>.3,C.si,'solid');
  const dC=new THREE.CatmullRomCurve3(dp);
  const cols=['#4f8fd0','#8c5bc4','#d17a2c'],enz=[];for(let i=0;i<18;i++){const m=new THREE.Mesh(SPH(),std(cols[i%3]));m.scale.setScalar(.055);g.add(m);enz.push({m,o:i/18});}
  const isl=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(SPH(),std('#fff6d0',{emissive:new THREE.Color('#f4c84a'),emissiveIntensity:.3}));m.scale.setScalar(.07);m.position.copy(dp[1+i%4]).add(V(rnd(-.15,.15),rnd(-.25,-.12),-.2));g.add(m);isl.push(m);}
  return {g,R:2.35,labels:[{t:'Alvleessap: {amy2}, {prot}, {lip}',p:V(.5,.75,0)},{t:'Afvoerbuis',p:V(.9,-.15,0)},{t:'Naar de twaalfvingerige darm',p:V(-1.6,1.35,0)},{t:'Eilandjes maken insuline',p:V(.2,-.6,-.2)}],
   update(t){enz.forEach(d=>{const k=(t*.18+d.o)%1;d.m.position.copy(dC.getPointAt(k));});isl.forEach((m,i)=>m.material.emissiveIntensity=.3+.3*Math.sin(t*2+i));}};
 }
};
return S;
})();
</script>
<script>
/* ---------- start ---------- */
setLevel(LEVEL);
openSub(store.get('sub','lichaam'));
onTab.push(n=>{if(n==='vrij'&&store.get('dim','2')==='3'&&!(window.V3&&V3.on))setDim('3');});
(function(){const h=location.hash.slice(1),t=['uitleg','vrij','oefen'].includes(h)?h:store.get('tab','uitleg');openTab(['uitleg','vrij','oefen'].includes(t)?t:'uitleg');
  /* terug uit een ander lab: naar de stap waar de leerling was; de toets hieronder houdt het beginscript (naar Vrij proberen) tegen */
  const terug=window.UitlegHulp&&UitlegHulp.hervat();if(terug)addEventListener('load',()=>{dispatchEvent(new Event('keydown'));SVS.naar(terug);});})();
</script>
