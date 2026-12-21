(function(){
'use strict';
const ENTRY=3112, EXIT=3171, FROM=2920, TO=3328;
const mix=(a,b,t)=>a+(b-a)*t;
const rand=n=>{const x=Math.sin(n*134.4+88.1)*11328.341;return x-Math.floor(x)};
function sample(L,s){
 s=(s%L.totaal+L.totaal)%L.totaal;
 let i=0, b=L.n-1;while(b>i){const m=(i+b+1)>>1;if(L.S[m]<=s)i=m;else b=m-1;}
 const j=(i+1)%L.n,f=(s-L.S[i])/Math.max(.01,L.LEN[i]);
 const point=(k)=>mix(L[k][i],L[k][j],f);
 const tx=point('TX'),tz=point('TZ'),d=Math.hypot(tx,tz)||1;
 return {x:point('X'),z:point('Z'),yl:point('YL'),yr:point('YR'),w:point('W'),tx:tx/d,tz:tz/d,nx:-tz/d,nz:tx/d};
}
function at(p,l,h){return [p.x+p.nx*l,mix(p.yl,p.yr,Math.min(1,Math.max(0,l/p.w+.5)))+h,p.z+p.nz*l];}
function roadTexture(T,tex){
 const c=tex.image,g=c.getContext('2d'),w=c.width,h=c.height;
 // Remove the identical dark racing stripes while retaining the two short
 // lane marks and continuous edge paint in exactly the same UV positions.
 const px=g.getImageData(0,0,w,h),a=px.data;
 for(let y=0;y<h;y++)for(let x=14;x<242;x++){
   if(y<h/2&&(Math.abs(x-85)<4||Math.abs(x-170)<4)) continue;
   const shade=rand(x+y*w)*19-9+5*Math.sin(x*.056)+2*Math.sin(y*.025+x*.04);
   const wheel=[.18,.28,.46,.56,.74,.84].reduce((z,u)=>z+Math.exp(-((x/w-u)**2)/.00014),0);
   const i=(y*w+x)*4,v=103+shade-wheel*(4+2*Math.sin(y*.049+x*.07));
   a[i]=v;a[i+1]=v+2;a[i+2]=v+5;
 }
 g.putImageData(px,0,0);tex.needsUpdate=true;
}
function stone(T,mesh){
 mesh.material.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 vSandPoint;\n'+sh.vertexShader;
   sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSandPoint=position;');
   sh.fragmentShader='varying vec3 vSandPoint;\n'+sh.fragmentShader;
   sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float stratum=vSandPoint.y + .26*sin(vSandPoint.x*.035)+.18*cos(vSandPoint.z*.041);
    float bands=.97+.059*sin(stratum*4.4)+.045*sin(stratum*1.08)+.028*sin(stratum*15.3)+.025*sin(vSandPoint.x*1.87 + vSandPoint.z*2.7 + stratum*6.2);
    diffuseColor.rgb*=bands;`);
 };
 mesh.material.customProgramCacheKey=()=> 'canyon-rock-layer-1';
 mesh.material.needsUpdate=true;
}
function shadeRoad(T,L,m){
 const a=sample(L,ENTRY-6),b=sample(L,EXIT+5), data=new T.Vector4(a.x,a.z,b.x,b.z);
 m.onBeforeCompile=sh=>{
   sh.uniforms.canyonPortal={value:data};
   sh.vertexShader='varying vec3 vCanyonRoad;\n'+sh.vertexShader;
   sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vCanyonRoad=position;');
   sh.fragmentShader='varying vec3 vCanyonRoad; uniform vec4 canyonPortal;\n'+sh.fragmentShader;
   sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 axis1=canyonPortal.zw-canyonPortal.xy;
    vec2 d=vCanyonRoad.xz-canyonPortal.xy;
    float f=dot(d,axis1)/dot(axis1,axis1);
    float lim=(1.-smoothstep(14.,21.,length(d-axis1*f)))*smoothstep(.0,.13,f)*(1.-smoothstep(.89,1.,f));
    float sec=length(axis1)*f;
    float pools=pow(.5+.5*cos((sec-.65)*1.65347),3.);
    float spread=1.-smoothstep(4.,13.5,length(d-axis1*f));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.49,.39,.39)+pools*spread*vec3(.37,.21,.08),lim*.82);`);
 };
 m.customProgramCacheKey=()=> 'canyon-tunnel-road-2';
 m.needsUpdate=true;
}
function scenery(T,L,root){
 const verts=[],colors=[],col=new T.Color(), panels=[];
 function tri(a,b,c,hex,l=1){col.setHex(hex).multiplyScalar(l);for(const p of [a,b,c]){verts.push(...p);colors.push(col.r,col.g,col.b)}}
 function quad(a,b,c,d,h,v=1){tri(a,b,c,h,v);tri(a,c,d,h,v)}
 function span(p,q,l1,l2,h1,h2,hex){
   const b=[at(p,l1,h1),at(p,l2,h1),at(q,l2,h1),at(q,l1,h1)],
         t=[at(p,l1,h2),at(p,l2,h2),at(q,l2,h2),at(q,l1,h2)];
   quad(t[0],t[1],t[2],t[3],hex,1.1);for(let i=0;i<4;i++){const j=(i+1)%4;quad(b[i],b[j],t[j],t[i],hex,i%2?.83:.93);}
 }
 const sandstone=[0x9d503b,0xb66043,0xc9794f,0xab553d,0xda8e59,0x904635,0xc2744c];
 for(let s=FROM;s<TO;s+=3.8){
   const p=sample(L,s),q=sample(L,s+3.8);
   for(const side of [-1,1]){
    for(const high of [.72,1.01]){
      const la=side*(p.w/2+.64),lb=side*(q.w/2+.64);
      const a=at(p,la-.09,high), b=at(p,la+.09,high), c=at(q,lb+.09,high), d=at(q,lb-.09,high);
      quad(a,b,c,d,0xd4dce0,1.2);quad(a,d,at(q,lb-.09,high-.16),at(p,la-.09,high-.16),0x6a7981);
      quad(b,c,at(q,lb+.09,high-.16),at(p,la+.09,high-.16),0x798692);
    }
    const l=side*(p.w/2+.69),lk=side*(p.w/2+.80);
    span(p,sample(L,s+.18),Math.min(l,lk),Math.max(l,lk),-.1,1.13,0x667783);
    const v=side*(p.w/2+.67),w=side*(q.w/2+.67);
    if(Math.round(s*10)%3!==0)quad(at(p,v-.14,1.08),at(p,v+.14,1.08),at(q,w+.14,1.08),at(q,w-.14,1.08),0xbbc5c7);
   }
   if(s>=ENTRY-6&&s<EXIT+5){
    const l=Math.max(p.w,q.w)/2+1.15;
    span(p,q,-l-.55,-l,0,8.5,0x4c4949);span(p,q,l,l+.55,0,8.5,0x4c4949);
    span(p,q,-l-.6,l+.6,8.15,8.65,0x554847);
    for(const sg of [-1,1]){
      const L1=sg*(l-1.6), L2=sg*(l-1.05);
      quad(at(p,L1,8.02),at(p,L2,8.02),at(sample(L,s+1.15),L2,8.02),at(sample(L,s+1.15),L1,8.02),0xffd092,3.8);
      const edge=sg*(l-.15);
      quad(at(p,edge,1.35),at(q,edge,1.35),at(q,edge,1.55),at(p,edge,1.55),0xf7bc54,1.65);
    }
   }
 }
 // Fractured sandstone sits outside the collision width, at varied heights
 // and setbacks. All cliffs are a single draw call with the rails.
 // Continuous cliffs: neighbouring strips share exactly the same profiles;
 // all tops close against a deep rock shelf instead of floating above a gap.
 const rockStart=verts.length;
 function wallProfile(s,side){
   const t=sample(L,s);
   const H=side===1?20+7*Math.sin(s*.015)+6*Math.sin(s*.041):7+5*Math.sin(s*.027+.3)+3*Math.sin(s*.052);
   const inset=3.0+1.9*Math.sin(s*.018+side)+1.2*Math.sin(s*.095);
   function v(f,back){
     const y=-6+f*(H+6), d=t.w/2+inset+f*(3.25+3*Math.sin(s*.021))+Math.sin(f*16+s*.022)*(.36+.47*f)+back;
     return at(t,side*d,y);
   }
   return v;
 }
 for(let s=FROM-70;s<TO+40;s+=7){
   if(s>ENTRY-22&&s<EXIT+10)continue;
   for(const side of [-1,1]){
    let p=wallProfile(s,side),q=wallProfile(s+7,side);
    for(let j=0;j<7;j++){
      const lo=j/7,hi=(j+1)/7;
      const color=side===1?sandstone[j%sandstone.length]:sandstone[(j+1)%sandstone.length];
      quad(p(lo,0),q(lo,0),q(hi,0),p(hi,0),color,.91+.08*Math.sin(s*.034+j*.8));
      quad(q(lo,34),p(lo,34),p(hi,34),q(hi,34),color,.75);
      if(s===FROM-70||s+7>=TO+40||s+7>ENTRY-22&&s<ENTRY-22||s>EXIT+10&&s-7<=EXIT+10){
       quad(p(lo,34),p(lo,0),p(hi,0),p(hi,34),color,.86);quad(q(lo,0),q(lo,34),q(hi,34),q(hi,0),color,.82);
      }
    }
    quad(p(1,0),q(1,0),q(1,34),p(1,34),0xad654a,1.08);
   }
 }
 // The portal is cut into a fractured mesa rather than floating on its
 // own over the road. The lower surface stays above the tunnel roof.
 for(let s=ENTRY-6;s<EXIT+5;s+=5.5){
   const p=sample(L,s),q=sample(L,s+5.5);
   function v(t,f,ss){
     const x=t.w*.5*1.16*f;
     const h=10.4+(1-Math.abs(f))*(7.8+3.1*Math.sin(ss*.145))+.63*Math.sin(f*13+ss*.2);
     return at(t,x,h);
   }
   for(let j=0;j<7;j++){
    const f=j/3.5-1,n=(j+1)/3.5-1,c=sandstone[(j+3)%sandstone.length];
    const A=v(p,f,s),B=v(p,n,s),C=v(q,n,s+5.5),D=v(q,f,s+5.5);
    quad(A,B,C,D,c,1.08);
    if(s===ENTRY-6||s+5.5>=EXIT+5){
      const t=s===ENTRY-6?p:q, X=s===ENTRY-6?A:D,Y=s===ENTRY-6?B:C;
      quad(X,Y,at(t,t.w*.5*1.16*n,8.7),at(t,t.w*.5*1.16*f,8.7),c,.86);
    }
   }
 }
 const shell=[verts.splice(rockStart),colors.splice(rockStart)];
 // A handful of olive desert scrub patches gives the orange canyon scale.
 for(let s=FROM;s<TO;s+=8){
   if(s>ENTRY-13&&s<EXIT+9||rand(s*17)<.36)continue;
   const p=sample(L,s),q=sample(L,s+.3), side=rand(s*9)<.48?-1:1;
   const h=p.w/2+1.6+rand(s*5)*.8, x=side*h;
   for(let k=0;k<4;k++){
    const dx=Math.cos(k*1.57)*(.43+k*.03), offset=Math.sin(k*1.57)*.55;
    const a=at(p,x+offset,.08),b=at(p,x+offset+.24,.12),c=at(sample(L,s+dx+.36),x+offset+.17,.52+rand(s+k)*.43);
    tri(a,b,c,k%2?0x648047:0x7d8f46,1.05);
   }
 }
 // Bright structural mouth, directional signs and discretely lit portals.
 for(const s of [ENTRY-6, EXIT+4]){
  const p=sample(L,s),q=sample(L,s+.9), l=Math.max(p.w,q.w)/2+1.7;
  span(p,q,-l-1.18,-l,0,10.1,0xbaa491);span(p,q,l,l+1.18,0,10.1,0xbaa491);
  span(p,q,-l-1.18,l+1.18,8.38,10.1,0xac9584);
  for(let x=-l;x<l;x+=.82){
   let c=Math.round((x+l)/.82)%2?0x282534:0xffcb43,l2=Math.min(l,x+.82);
   quad(at(p,x,8.5),at(p,l2,8.5),at(p,l2+.19,8.85),at(p,x+.19,8.85),c,1.12);
  }
  panels.push({p,s,kind:'tunnel',side:-1});
 }
 [2964,3022,3068,3190,3256].forEach((s,i)=>panels.push({p:sample(L,s),s,kind:'arrow',side:i%2?1:-1}));
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(verts,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const mesh=new T.Mesh(geometry,material);mesh.name='Canyon-rails-rocks-tunnel';root.add(mesh);
 const layers=new T.BufferGeometry();
 layers.setAttribute('position',new T.Float32BufferAttribute(shell[0],3));
 layers.setAttribute('color',new T.Float32BufferAttribute(shell[1],3));layers.computeVertexNormals();
 const rock=new T.Mesh(layers,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 rock.name='Gelaagde canyonrotsen';stone(T,rock);root.add(rock);
 const c=document.createElement('canvas');c.width=512;c.height=192;
 const g=c.getContext('2d');g.fillStyle='#242438';g.fillRect(0,0,512,192);
 g.strokeStyle='#ffda79';g.lineWidth=7;g.strokeRect(7,7,498,178);g.fillStyle='#ffce62';
 for(let i=0;i<3;i++){let x=74+i*142;g.beginPath();g.moveTo(x,39);g.lineTo(x+66,96);g.lineTo(x,153);g.lineTo(x+41,96);g.fill();}
 const arrow=new T.CanvasTexture(c), am=new T.MeshBasicMaterial({map:arrow,side:T.DoubleSide});
 const portalCanvas=document.createElement('canvas');portalCanvas.width=1024;portalCanvas.height=128;
 const pg=portalCanvas.getContext('2d');pg.fillStyle='#38313c';pg.fillRect(0,0,1024,128);pg.fillStyle='#ffdc87';pg.strokeStyle='#ffdc87';pg.lineWidth=5;pg.strokeRect(7,7,1010,114);pg.font='900 72px system-ui';pg.textAlign='center';pg.fillText('CANYON PASS',512,90);
 const portal=new T.CanvasTexture(portalCanvas),pm=new T.MeshBasicMaterial({map:portal,side:T.DoubleSide});
 for(const {p,s,side,kind} of panels){
   const main=kind==='tunnel', b=new T.Mesh(new T.PlaneGeometry(main?13:4.7,main?1.38:1.75),main?pm:am);
   const pos=at(p,main?0:side*(p.w/2+1.55),main?9.44:2.08);
   b.position.set(pos[0]-.065*p.tx,pos[1],pos[2]-.065*p.tz);
   b.rotation.y=Math.atan2(p.tx,p.tz)+Math.PI;
   if(!main){const future=sample(L,s+40),d=future.tx*p.nx+future.tz*p.nz;b.scale.x=d>.0?-1:1;}
   root.add(b);
 }
}
window.CanyonScene={scenery,sample,stone,roadTexture,shadeRoad,ENTRY,EXIT,FROM,TO};
})();
