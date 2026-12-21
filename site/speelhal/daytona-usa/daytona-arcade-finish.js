/* Daytona Modern: scene polish, independent of collision and driving input. */
(function(scope){
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function canvas(T,w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));
 return new T.CanvasTexture(c);
}
const themes=[
 {name:'THREE SEVEN SPEEDWAY',line:'START  /  FINISH',body:'#222565',edge:'#ff5339',hi:'#ffe45e',tone:0xff4a30},
 {name:'DINOSAUR CANYON',line:'RIM ROAD  /  START',body:'#552846',edge:'#fb893b',hi:'#ffe091',tone:0xff953b},
 {name:'SEASIDE STREET GALAXY',line:'HARBOR LOOP  /  START',body:'#126373',edge:'#12d9bc',hi:'#fff19c',tone:0x12bda8}
];
function gantry(T,nr,arch,w){
 const t=themes[nr];
 const banner=canvas(T,1024,160,g=>{
   const bg=g.createLinearGradient(0,0,0,160);
   bg.addColorStop(0,t.body);bg.addColorStop(1,'#111932');
   g.fillStyle=bg;g.fillRect(0,0,1024,160);
   g.fillStyle=t.edge;g.fillRect(0,0,1024,13);g.fillRect(0,147,1024,13);
   // Checker wings distinguish the gantry from informational roadside signs.
   for(const base of [25,888]) for(let y=0;y<4;y++)for(let x=0;x<5;x++){
     g.fillStyle=(x+y)%2?'#fff5dd':t.edge;
     g.fillRect(base+x*22+y*4,33+y*22,22,22);
   }
   g.textAlign='center';g.fillStyle='#fffcf0';g.font='italic 900 61px system-ui,sans-serif';
   g.fillText(t.name,512,83,698);
   g.fillStyle=t.hi;g.font='900 25px system-ui,sans-serif';g.fillText(t.line,512,126,650);
 });
 banner.anisotropy=4;
 const face=new T.MeshBasicMaterial({map:banner});
 face.addEventListener('dispose',()=>banner.dispose());
 arch.children[2].material.color.setHex(t.tone);
 for(let i=0;i<2;i++){
   const board=new T.Mesh(new T.PlaneGeometry(w+.95,1.66),face);
   board.position.set(0,9,i?-.365:.365);board.rotation.y=i?Math.PI:0;arch.add(board);
 }
 for(let i=0;i<2;i++){
   const support=arch.children[i];
   const sign=canvas(T,80,440,g=>{
     g.fillStyle=t.body;g.fillRect(0,0,80,440);
     g.fillStyle=t.edge;g.fillRect(5,2,12,436);g.fillRect(63,2,12,436);
     for(let r=0;r<6;r++){
       g.fillStyle=r%2?'#f7f1df':t.hi;g.fillRect(22,18+r*72,36,36);
       g.fillStyle=t.body;g.fillRect(r%2?40:22,18+r*72,18,18);g.fillRect(r%2?22:40,36+r*72,18,18);
     }
   });
   const material=new T.MeshBasicMaterial({map:sign,side:T.DoubleSide});
   material.addEventListener('dispose',()=>sign.dispose());
   const sticker=new T.Mesh(new T.PlaneGeometry(.53,7.36),material);
   sticker.position.copy(support.position);sticker.position.z=-.405;arch.add(sticker);
 }
}
function terrain(T,ground,nr){
 if(nr!==2)return null; // Only the harbor has an exposed sea.
 const time={value:0};
 const material=ground.material;
 material.onBeforeCompile=sh=>{
   sh.uniforms.waveTime=time;
   sh.vertexShader='varying vec2 vSea;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSea = position.xy;');
   sh.fragmentShader='uniform float waveTime; varying vec2 vSea;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float fade = 1. - smoothstep(180., 480., length(vViewPosition));
    float a=sin(dot(vSea,vec2(.064,.41))+waveTime*1.7);
    float b=sin(dot(vSea,vec2(-.217,.26))-waveTime*1.2);
    float c=sin(dot(vSea,vec2(.036,.103))+.6*b);
    float gleam=smoothstep(.72,1.,a*.63+b*.37)*(.48+.52*c);
    diffuseColor.rgb=mix(vec3(.10,.52,.65),vec3(.39,.87,.83),fade*(.22+.58*gleam));
  `);
 };
 material.customProgramCacheKey=()=> 'daytona-water-arcade-v1';
 return time;
}
function skylineClouds(T,group,nr){
 const shapes=[
   [[61,64,43,19],[91,57,38,28],[129,43,38,35],[166,57,44,28],[198,65,41,20]],
   [[53,66,33,16],[91,62,47,22],[133,52,48,30],[174,65,40,20],[209,67,30,15]],
   [[54,71,36,13],[89,60,37,24],[120,44,40,32],[155,51,43,31],[192,61,44,23],[215,73,28,12]]
 ];
 const map=canvas(T,256,384,g=>{
   shapes.forEach((shape,r)=>{
     const y=r*128;g.beginPath();
     for(const [x,cy,rx,ry] of shape){g.moveTo(x+rx,y+cy);g.ellipse(x,y+cy,rx,ry,0,0,Math.PI*2);}
     const d=g.createLinearGradient(0,y+23,0,y+90);
     d.addColorStop(0,'#fff9ec');d.addColorStop(.52,'#fff4e8');
     d.addColorStop(1,nr===2?'rgba(246,219,209,.68)':'rgba(203,225,249,.63)');
     g.fillStyle=d;g.fill();
   });
 });
 const m=new T.MeshBasicMaterial({map,transparent:true,opacity:.91,depthWrite:false,fog:false,side:T.DoubleSide});
 m.addEventListener('dispose',()=>map.dispose());
 for(let i=0;i<11;i++){
   const k=i%3,g=new T.PlaneGeometry(1,1),uv=g.attributes.uv;
   for(let j=0;j<uv.count;j++)uv.setY(j,(2-k+(uv.getY(j)? .98:.02))/3);
   const o=new T.Mesh(g,m);
   const angle=i*Math.PI*2/11+nr*.44,len=1180+((i*57)%600),height=136+((i*153)%280);
   o.position.set(Math.cos(angle)*len,height,Math.sin(angle)*len);o.lookAt(0,height*.44,0);
   const size=330+i%5*60;
   o.scale.set(size,size*.47,1);group.add(o);
 }
}
function contactMaterial(T){
 const map=canvas(T,128,256,g=>{
   function shadow(x,y,rx,ry,opacity){
     g.save();g.translate(x,y);g.scale(rx,ry);
     const d=g.createRadialGradient(0,0,0,0,0,1);
     d.addColorStop(0,'rgba(9,12,26,'+opacity+')');
     d.addColorStop(.49,'rgba(9,12,26,'+(opacity*.76)+')');
     d.addColorStop(1,'rgba(9,12,26,0)');g.fillStyle=d;g.fillRect(-1,-1,2,2);g.restore();
   }
   shadow(64,126,60,117,.56);
   for(const x of [25,103])for(const y of [65,187])shadow(x,y,22,42,.53);
 });
 map.anisotropy=4;
 return new T.MeshBasicMaterial({map,transparent:true,opacity:.84,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
}
function brakes(T){
 const g=new T.BufferGeometry(), p=[];
 for (const x of [-.65,.65]){
   const y=.526,z=-2.56,w=.32,h=.11;
   p.push(x-w/2,y-h/2,z,x+w/2,y-h/2,z,x+w/2,y+h/2,z,x-w/2,y-h/2,z,x+w/2,y+h/2,z,x-w/2,y+h/2,z);
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 const mat=new T.MeshBasicMaterial({color:0xff412a,side:T.DoubleSide,transparent:true,opacity:.94,depthWrite:false});
 return {geometry:g,material:mat};
}
function effects(T,scene){
 const N=32,pos=new Float32Array(N*3),alpha=new Float32Array(N),size=new Float32Array(N);
 const age=new Float32Array(N), life=new Float32Array(N),vx=new Float32Array(N),vz=new Float32Array(N),vy=new Float32Array(N);
 const col=new Uint8Array(N);
 const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
 b.setAttribute('puffFade',new T.BufferAttribute(alpha,1).setUsage(T.DynamicDrawUsage));
 b.setAttribute('puffSize',new T.BufferAttribute(size,1).setUsage(T.DynamicDrawUsage));
 b.setAttribute('puffTint',new T.BufferAttribute(col,1).setUsage(T.DynamicDrawUsage));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{vp:{value:300}},
 vertexShader:`
    uniform float vp;
    attribute float puffFade,puffSize,puffTint;
    varying float a; varying float tint;
    void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;
     gl_PointSize=clamp(vp*puffSize/max(1.,-v.z),1.,46.);a=puffFade;tint=puffTint;}`,
 fragmentShader:`
    varying float a; varying float tint;
    void main() {
     vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q);
     float shape=(1.-smoothstep(.15,1.,r))*(.80+.20*sin(q.x*8.+q.y*5.));
     gl_FragColor=vec4(mix(vec3(.77,.85,.90),vec3(.88,.61,.40),tint),a*shape);
    }`});
 const node=new T.Points(b,m);node.frustumCulled=false; node.visible=false;scene.add(node);
 let next=0,emit=0;
 function clear(){age.fill(0);life.fill(0);alpha.fill(0);b.attributes.puffFade.needsUpdate=true;emit=0;node.visible=false;}
 function resize(height){m.uniforms.vp.value=clamp(height,160,1080)*.66;}
 function frame(a,dt,spin,dust){
   if(!a||dt<=0)return;
   emit=Math.max(0,emit-dt);
   if((spin||dust)&&emit===0){
     emit=.068;
     const sin=Math.sin(a.kop),cos=Math.cos(a.kop);
     for(const side of (dust?[a.lat>0?1:-1]:[-1,1])){
      const j=next++%N,k=j*3,r=(j*31%19)/18;
      age[j]=0;life[j]=.53+r*.25;col[j]=dust?1:0;
      pos[k]=a.x-sin*2+cos*side*.73;pos[k+1]=a.y+.23;pos[k+2]=a.z-cos*2-sin*side*.73;
      vx[j]=sin*a.v*.18+cos*side*(.8+.7*r);vz[j]=cos*a.v*.18-sin*side*(.8+.7*r);vy[j]=.6+r*.5;
     }
   }
   let active=false;
   for(let j=0;j<N;j++){
     age[j]+=dt;
     const f=life[j]?age[j]/life[j]:1,k=j*3;
     if(f>=1){alpha[j]=0;continue;}
     active=true;
     pos[k]+=vx[j]*dt;pos[k+1]+=vy[j]*dt;pos[k+2]+=vz[j]*dt;
     alpha[j]=(1-f)*Math.min(1,f*12)*.44;size[j]=.46+f*1.55;
   }
   node.visible=active;
   for(const n of ['position','puffFade','puffSize','puffTint'])b.attributes[n].needsUpdate=true;
 }
 return {node,clear,frame,resize};
}
scope.DaytonaArcadeFinish={gantry,terrain,contactMaterial,brakes,effects,skylineClouds};
})(globalThis);
