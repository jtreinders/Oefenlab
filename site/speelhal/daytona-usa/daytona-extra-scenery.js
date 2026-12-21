/* Original lightweight decoration for the Speedway and Seaside circuits.
 * All meshes are scenery only; they neither change the track nor enter physics.
 */
(function(scope){
'use strict';
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const rng=n=>{let v=Math.sin(n*127.1+84.7)*43758.5453;return v-Math.floor(v)};
const rgb=[0x304d8a,0xe7504b,0xf5c54e,0x498ab5,0xf0f1df,0x4f8d84];
function sample(L,s){
 s=(s%L.totaal+L.totaal)%L.totaal;
 let i=0,b=L.n-1;while(b>i){const m=(i+b+1)>>1;if(L.S[m]<=s)i=m;else b=m-1;}
 const j=(i+1)%L.n,f=(s-L.S[i])/Math.max(.01,L.LEN[i]),q=k=>lerp(L[k][i],L[k][j],f);
 const tx=q('TX'),tz=q('TZ'),d=Math.hypot(tx,tz)||1;
 return {s,x:q('X'),z:q('Z'),yl:q('YL'),yr:q('YR'),w:q('W'),tx:tx/d,tz:tz/d,nx:-tz/d,nz:tx/d,covered:L.DAK[i]<900};
}
function ground(p,u){return lerp(p.yl,p.yr,clamp(u/p.w+.5,0,1));}
function pt(p,u,d,y){return [p.x+p.nx*u+p.tx*d,y,p.z+p.nz*u+p.tz*d];}
function decals(T){
 const C=typeof document!=='undefined'?document.createElement('canvas'):null;
 if(!C)return null;
 C.width=1024;C.height=512;const c=C.getContext('2d');
 function sign(x,y,base,accent,main,sub){
   c.fillStyle='#182234';c.fillRect(x+5,y+5,502,246);
   c.fillStyle=base;c.fillRect(x+13,y+13,486,230);
   c.fillStyle=accent;c.fillRect(x+13,y+13,486,17);
   c.fillStyle='#fff9e9';c.font='italic 900 60px system-ui, sans-serif';c.textAlign='center';
   c.fillText(main,x+256,y+125,443);
   c.font='800 29px system-ui, sans-serif';
   c.fillText(sub,x+256,y+179,425);
   for(let p=0;p<12;p++)if(p%2===0){c.fillRect(x+17+p*40,y+206,38,12);c.fillRect(x+37+p*40,y+218,20,10);}
 }
 sign(0,0,'#2c477e','#fa5245','SPEEDWAY','GRANDSTAND');
 sign(512,0,'#293a66','#ffcd48','PIT ROW','TRACK SERVICES');
 sign(0,256,'#146c86','#ffb04e','SEASIDE','WATERFRONT');
 sign(512,256,'#354376','#ef8b67','HARBOR','CITY LOOP');
 const t=new T.CanvasTexture(C);
 t.anisotropy=4;
 return t;
}
function add(T,L,root,nr,settings){
 if((nr!==0&&nr!==2)||!L||!L.n||root.getObjectByName('Daytona-baaninrichting-'+nr))return null;
 const layer=new T.Group();layer.name='Daytona-baaninrichting-'+nr;root.add(layer);
 const chunks=new Map(), signs=[], color=new T.Color(), total=L.totaal, atlas=decals(T);
 const grid=new Map(), cell=24,key=(x,z)=>x+','+z;
 for(let i=0;i<L.n;i++){
   const k=key(Math.floor(L.X[i]/cell),Math.floor(L.Z[i]/cell));
   if(!grid.has(k))grid.set(k,[]);
   grid.get(k).push(i);
 }
 function crossing(pos,h,margin=.14){
   const [x,y,z]=pos;
   const ix=Math.floor(x/cell),iz=Math.floor(z/cell);
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
     const bucket=grid.get(key(ix+a,iz+b));if(!bucket)continue;
     for(const i of bucket){
       const d=x-L.X[i],e=z-L.Z[i],along=d*L.TX[i]+e*L.TZ[i],side=d*L.NX[i]+e*L.NZ[i];
       if(along< -1.6||along>L.LEN[i]+1.6||Math.abs(side)>L.W[i]*.5+margin)continue;
       const roadY=lerp(L.YL[i],L.YR[i],clamp(side/L.W[i]+.5,0,1));
       if(y<=roadY+3.1&&y+h>=roadY-.25)return true;
     }
   }
   return false;
 }
 function footprint(p,u,width,length,y,h){
   for(const a of [-.5,0,.5])for(const b of [-.5,0,.5])if(crossing(pt(p,u+a*width,b*length,y),h))return false;
   return true;
 }
 function chunk(s){
   const i=Math.floor((s%total+total)%total/265);
   let b=chunks.get(i);if(!b){b={p:[],c:[],i};chunks.set(i,b);}
   return b;
 }
 function tri(out,a,b,c,k,light=1){
   color.setHex(k).multiplyScalar(light);
   for(const v of [a,b,c]){out.p.push(...v);out.c.push(color.r,color.g,color.b);}
 }
 function quad(out,a,b,c,d,k,light=1){tri(out,a,b,c,k,light);tri(out,a,c,d,k,light);}
 function box(out,p,u,d,width,length,y,h,k){
   const base=[pt(p,u-width*.5,d-length*.5,y),pt(p,u+width*.5,d-length*.5,y),pt(p,u+width*.5,d+length*.5,y),pt(p,u-width*.5,d+length*.5,y)];
   if(nr===2 && h<2.1 && Math.abs(u)-width*.5<p.w*.5+5.25 &&
      base.some(v=>crossing(v,h)))return;
   const top=base.map(v=>[v[0],v[1]+h,v[2]]);
   quad(out,top[3],top[2],top[1],top[0],k,1.08);
   for(let i=0;i<4;i++){const j=(i+1)%4;quad(out,base[i],base[j],top[j],top[i],k,[.85,.94,.8,1][i]);}
 }
 function along(out,a,b,side,offset,width,y,height,k){
   const la=side*(a.w*.5+offset),lb=side*(b.w*.5+offset);
   const p=pt(a,la-width*.5,0,ground(a,la)+y),q=pt(a,la+width*.5,0,ground(a,la)+y);
   const r=pt(b,lb+width*.5,0,ground(b,lb)+y),t=pt(b,lb-width*.5,0,ground(b,lb)+y);
   // A chord between adjacent samples may cut across sharply bending traffic
   // even when its supports are clear. Probe both edges of the whole span.
   if(nr===2){
     const xz=(a,b,f)=>[lerp(a[0],b[0],f),lerp(a[1],b[1],f),lerp(a[2],b[2],f)];
     for(const f of [0,.25,.5,.75,1])if(crossing(xz(p,t,f),height)||crossing(xz(q,r,f),height))return;
   }
   const j=v=>[v[0],v[1]+height,v[2]];
   quad(out,j(p),j(q),j(r),j(t),k,1.14);
   quad(out,p,t,j(t),j(p),k,.87);quad(out,r,q,j(q),j(r),k,.87);
 }
 function onEdge(s,side,offset,w){
   const p=sample(L,s),u=side*(p.w*.5+offset),g=ground(p,u);
   return p.covered||!footprint(p,u,w,Math.min(4,w),g,5)?null:{p,u,g};
 }
 function rails(start,end,sides,coast){
   const step=coast?7.4:5.8;
   for(let s=start;s<end;s+=step){
     const out=chunk(s),a=sample(L,s),b=sample(L,Math.min(end,s+step));if(a.covered||b.covered)continue;
     for(const side of sides){
       const off=coast?.85:1.04;
       const edge=onEdge(s,side,off,.34),mid=onEdge(s+step*.5,side,off,.29);if(!edge||!mid)continue;
       along(out,a,b,side,off,.29,.12,.19,coast?0xb7bdba:0xaeb5bf);
       along(out,a,b,side,off,.20,.64,.20,coast?0xe6e1d0:0xc9d5e0);
       box(out,a,edge.u,0,.16,.17,edge.g-.04,1.08,0x677687);
       box(out,a,edge.u-side*.13,.09,.08,.23,edge.g+.88,.085,
         ((s-start)/step|0)%2?0xf9eee2:coast?0xffc550:0xd85448);
     }
   }
 }
 function placeSign(s,side,offset,width,height,tile,mount=1.4){
   const p=sample(L,s),u=side*(p.w*.5+offset+width*.55),y=ground(p,u);
   if(p.covered||!footprint(p,u,width,2,y,height+mount))return;
   const out=chunk(s);
   [-1,1].forEach(m=>box(out,p,u+m*width*.37,.12,.2,.26,y,mount+height*.55,0x7d8c93));
   box(out,p,u,0,width,.19,y+mount,height,0x45495b);
   signs.push({p,u,y:y+mount,width,height,tile});
 }
 function lamp(s,side,offset,h){
   const e=onEdge(s,side,offset,1.15);if(!e)return;
   const out=chunk(s),{p,u,g}=e;
   box(out,p,u,0,.56,.58,g,.35,0x969493);
   box(out,p,u,0,.16,.18,g,h,0x687686);
   box(out,p,u-side*.53,0,1.22,.13,g+h-.13,.15,0x596875);
   box(out,p,u-side*1.04,0,.60,.39,g+h-.21,.19,0x525a6e);
   box(out,p,u-side*1.04,0,.47,.29,g+h-.24,.055,0xffdea1);
 }
 function fences(start,end,side){
   for(let s=start;s<end;s+=4.2){
     const a=sample(L,s),b=sample(L,Math.min(end,s+4.2)),out=chunk(s);
     const ua=side*(a.w*.5+1.68),ub=side*(b.w*.5+1.68);
     const ya=ground(a,ua),yb=ground(b,ub);
     if(!footprint(a,ua,.35,.36,ya,3.8))continue;
     box(out,a,ua,0,.13,.14,ya,3.45,0xadb9b8);
     along(out,a,b,side,1.7,.075,1.31,.10,0x899f9d);
     along(out,a,b,side,1.7,.075,3.21,.09,0xb7c9c4);
     for(let j=0;j<3;j++){
       const t=sample(L,s+j*1.4),q=sample(L,Math.min(end,s+(j+1)*1.4));
       const u=side*(t.w*.5+1.70),v=side*(q.w*.5+1.70),h=ground(t,u),r=ground(q,v);
       quad(out,pt(t,u,0,h+1.37),pt(q,v,0,r+3.22),pt(q,v,0,r+3.26),pt(t,u,0,h+1.41),0x92a6a2);
       quad(out,pt(t,u,0,h+3.22),pt(q,v,0,r+1.37),pt(q,v,0,r+1.41),pt(t,u,0,h+3.26),0x92a6a2);
     }
   }
 }
 function grandstand(s,side,seed){
   const p=sample(L,s),u=side*(p.w*.5+12.6),g=ground(p,u)-.5,out=chunk(s);
   if(!footprint(p,u,13.2,12.4,g,9))return;
   box(out,p,u,0,13,12.4,g,1.35,0x9ea5ae);
   for(let row=0;row<6;row++){
     const off=u+side*(-5+row*2),y=g+1.18+row*.65;
     box(out,p,off,0,2.4,12.3,g+.15,1.04+row*.65,0xa0a6b0);
     box(out,p,off,0,1.77,11.4,y-.09,.21,rgb[(row+seed)%rgb.length]);
     for(let d=-5.4,n=0;d<5.7;d+=.86,n++){
       const v=rng(seed*491+row*71+n*9);if(v<.29)continue;
       const human=rgb[(seed*3+row*7+Math.floor(v*80))%rgb.length];
       const pose=y+.55+v*.10, t=off-side*.20;
       tri(out,pt(p,t,d-.20,y+.18),pt(p,t,d+.20,y+.18),pt(p,t+side*.07,d,pose),human);
       tri(out,pt(p,t-side*.04,d,y+.18),pt(p,t+side*.28,d,y+.18),pt(p,t+side*.07,d,pose),human,.88);
       const sk=v>.72?0xbb8863:v>.48?0xd4aa83:0x856451;
       quad(out,pt(p,t,d-.095,pose-.02),pt(p,t,d+.095,pose-.02),pt(p,t,d+.095,pose+.19),pt(p,t,d-.095,pose+.19),sk);
     }
   }
   if(seed%4<3){
      const x=u+side*5.31;
      [-5.9,5.9].forEach(d=>box(out,p,x,d,.22,.23,g+4.4,3.8,0x535f77));
      box(out,p,u+side*.37,0,12.75,12.54,g+7.82,.38,seed%4===0?0xd94e48:0x325574);
      box(out,p,u-side*5.75,0,.23,12.54,g+7.44,.50,0xe1e7eb);
   }
 }
 function pits(s){
    const p=sample(L,s),u=-(p.w*.5+13),g=ground(p,u)-.05,out=chunk(s);
    if(!footprint(p,u,11,12,g,8))return;
    box(out,p,u,0,9.7,11,g,3.85,0xc3b7a4);
    box(out,p,u,0,10.6,11.4,g+3.83,.42,0x354c70);
    [-3.35,0,3.35].forEach(d=>{
      box(out,p,u+4.88,d,.08,2.84,g+.32,2.66,0x263044);
      box(out,p,u+4.96,d,.20,2.66,g+2.35,.105,0xb9c9cf);
      box(out,p,u+5.25,d+.88,.40,.63,g,.83,0xf7cf58);
      box(out,p,u+5.11,d,.22,2.5,g+3.32,.29,0xe27e5e);
    });
 }
 function flag(s,side){
   const e=onEdge(s,side,4.4,.6);if(!e)return;
   const out=chunk(s),{p,u,g}=e,c=rgb[Math.floor(s/12)%rgb.length];
   box(out,p,u,0,.14,.16,g,6.8,0x879391);
   quad(out,pt(p,u,.07,g+6.78),pt(p,u-.14,2.75,g+6.40),pt(p,u-.20,2.69,g+5.42),pt(p,u,.07,g+5.57),c);
 }
 function tower(s,side){
   const p=sample(L,s),u=side*(p.w*.5+19.5),g=ground(p,u)-.3,out=chunk(s);
   if(!footprint(p,u,9.5,12,g,18))return;
   box(out,p,u,0,8.2,10.6,g,11,0xdfd5bd);
   box(out,p,u,0,9.2,11.4,g+8.64,.8,0xe86a57);
   box(out,p,u,0,9.1,11.0,g+10.9,.46,0x4c5572);
   for(let d=-4.5;d<=4.6;d+=2.95){
     box(out,p,u-side*4.15,d,.09,2.45,g+6.0,2.15,0x40668c);
     box(out,p,u-side*4.16,d,.11,2.30,g+7.55,.18,0xa3c3cf);
   }
   box(out,p,u,1.8,.14,.14,g+11.32,4.7,0x586579);
 }
 function building(s,side,seed,low){
   const p=sample(L,s),out=chunk(s),off=7+6*rng(seed+.8),u=side*(p.w*.5+off+4),g=ground(p,u)-.42;
   const d=10+rng(seed*3+1)*4,w=7.6+rng(seed*5)*3.8,n=low?2+(seed%3):3+(seed%6),h=n*2.7+.58;
   if(p.covered||!footprint(p,u,w+1,d+1,g,h+2))return;
   const pal=[0xd5bdab,0xc6ced4,0xe0c69e,0xad806d,0xcad3be,0xb4bdcb,0xe2c192];
   const k=pal[seed%pal.length], face=u-side*w*.5;
   box(out,p,u,0,w,d,g,h,k);
   box(out,p,u,0,w+.54,d+.6,g+h,.28,0x778490);
   box(out,p,u,0,w+.28,d+.32,g+h+.28,.62,k);
   box(out,p,u+.55,1.4,w*.36,d*.27,g+h+.9,.85,0x7e8d92);
   for(let flo=0;flo<n;flo++){
     const y=g+flo*2.7+.53;
     function panel(x,z,width,y,h,c){
       quad(out,pt(p,x,z-width*.5,y),pt(p,x,z+width*.5,y),pt(p,x,z+width*.5,y+h),pt(p,x,z-width*.5,y+h),c);
     }
     if(flo%3===0)panel(face-side*.055,0,d-.14,y-.16,.16,0xefe9d4);
     for(let j=-1;j<2;j++){
       const x=j*d*.29, on=rng(seed*48+flo*4+j)>.12;
       panel(face-side*.032,x,2.05,y,1.84,0x596771);
       panel(face-side*.045,x,1.79,y+.08,1.6,on?0x698f9e:0x3c5965);
       if(on){
         panel(face-side*.059,x+.47,.27,y+.18,1.41,0xa7c2bf);
         panel(face-side*.061,x,1.61,y+1.43,.13,0xa7bbba);
       }
       if(flo===0&&low)box(out,p,face-side*.45,x,.87,2.3,y+1.79,.25,seed%2?0xbd5948:0x3b7d82);
     }
   }
 }
 function coast(start,end,side){
   for(let s=start;s<end;s+=7){
     const p=sample(L,s),q=sample(L,Math.min(end,s+7)),out=chunk(s);
     const u=onEdge(s,side,2.45,2),v=onEdge(s+3,side,2.45,2);if(!u||!v)continue;
     along(out,p,q,side,2.45,2.0,-.12,.29,((s-start)/7|0)%7===0?0xc7c3b0:0xaeb7b4);
     along(out,p,q,side,1.47,.24,.1,.25,0xe0d5c1);
     if(((s-start)/7|0)%4===0){
       box(out,p,u.u+side*.62,0,.28,.32,u.g+.12,.73,0x627674);
       box(out,p,u.u+side*.62,0,.35,.41,u.g+.8,.14,0xd5c4a0);
     }
   }
 }
 function harbor(s,side,waterY,seed){
   const p=sample(L,s),out=chunk(s),u=side*(p.w*.5+41+seed*3),y=waterY+.12;
   if(!footprint(p,u,11,31,y,9))return;
   // Low faceted tug with wheelhouse, windows and a bright identification stripe.
   let x=seed%2?0xd47857:0x6096ad;
   const a=pt(p,u-3.8,-12,y+.65), b=pt(p,u+3.8,-12,y+.65), c=pt(p,u+3.8,8,y+.74),
      d=pt(p,u,15,y+.94), e=pt(p,u-3.8,8,y+.74), hull=[a,b,c,d,e], cap=hull.map(v=>[v[0],v[1]+1.85,v[2]]);
   for(let i=0;i<5;i++){let j=(i+1)%5;quad(out,hull[i],hull[j],cap[j],cap[i],x);}
   for(let i=1;i<4;i++)tri(out,cap[0],cap[i],cap[i+1],0xd4d3bc);
   box(out,p,u,-3.15,5.0,9.2,y+2.55,3.7,0xeee0bf);
   box(out,p,u,-3.15,5.32,9.4,y+6.14,.28,0x37536b);
   box(out,p,u,-4.55,1.42,1.48,y+6.4,2.16,0xbf7058);
   box(out,p,u,-4.55,1.6,1.62,y+8.4,.25,0x424950);
   for(let z=-6;z<1;z+=2.4){
     [-1,1].forEach(d=>box(out,p,u+d*2.526,z,.065,1.75,y+4.51,1.31,0x536d7c));
   }
 }
 function dockCrane(s,side,waterY,seed){
   const p=sample(L,s),q=chunk(s),u=side*(p.w*.5+35),atWater=waterY+.26;
   if(p.covered||!footprint(p,u-side*1.9,26.8,19,atWater,28))return;
   const beam=seed%2?0xd94e4c:0xedaa38, shade=0x203e53;
   box(q,p,u,0,20,19,atWater,1.14,0x829394);
   box(q,p,u,0,6.7,7.2,atWater+1.12,2.1,shade);
   box(q,p,u,0,2.8,3.8,atWater+3.14,19.1,beam);
   box(q,p,u+side*2.7,.32,9.3,1.62,atWater+19.2,2.1,beam);
   box(q,p,u-side*4.5,.32,7.0,1.62,atWater+19.2,2.1,beam);
   box(q,p,u-side*10.8,.32,5.75,1.32,atWater+19.24,1.91,beam);
   box(q,p,u-side*13.4,.33,.15,.17,atWater+10.2,9.55,shade);
   box(q,p,u-side*13.4,.33,1.29,.75,atWater+10.1,.72,beam);
   box(q,p,u-side*3,1.1,2.1,2.9,atWater+17.6,2.01,0xd1d7bc);
   box(q,p,u-side*3.0,2.58,1.57,.14,atWater+18.28,.97,0x406d80);
 }
 if(nr===0){
   rails(0,total,[-1,1],false);
   fences(1417,total+128,1);fences(722,928,1);
   for(let s=1452,j=0;s<total+113;s+=12.8,j++)grandstand(s,1,j);
   for(let s=758,j=0;s<911;s+=12.8,j++)grandstand(s,1,j+36);
   for(let s=1457;s<total+85;s+=13.1)pits(s);
   for(let s=1475;s<total+115;s+=18)flag(s,1);
   [27,185,349,631,882,1080,1292,1435].forEach((s,i)=>lamp(s,i%3?-1:1,5.6,13+i%4));
   tower(51,-1);tower(922,1);
   placeSign(total-51,1,7,9,3.3,0,3.0);placeSign(65,-1,5.5,7.6,3,1,2.6);
   placeSign(761,1,5.2,10.3,3.7,0,2.7);
 }else{
   const ranges=[[0,595],[640,1190],[1390,1755],[3160,3835],[3888,4326],[4460,4790],[4870,5270],[5425,6205],[6455,6775],[7010,7245],[7320,7530]];
   for(const [a,b] of ranges){
      rails(a,b,[-1,1],true);
      for(let s=a+7,i=0;s<b-8;s+=22,i++){
        lamp(s,i%3===0?-1:1,3.15,5.5+(i%2)*.7);
      }
   }
   [[16,430],[731,1140],[3910,4230],[4428,4690],[6490,6750],[7010,7255]]
      .forEach(([a,b],k)=>{for(let s=a+12,i=0;s<b-8;s+=18.4,i++){
        const side=(i+k)%3===0?-1:1;
        building(s,side,k*37+i, k===0||k===1||k===4);
        if(k===3&&i%3===1)building(s+3,-side,k*53+i,true);
      }});
   coast(1150,1595,-1);coast(5315,6195,-1);
   rails(1190,1390,[-1],true);rails(5315,5425,[-1],true);
   const w= settings&&Number.isFinite(settings.waterY)?settings.waterY:L.Y.reduce((m,y)=>Math.min(m,y),Infinity)-2;
   [5540,5650,5758,5840,5900].forEach((s,i)=>harbor(s,-1,w,i));
   [5472,5685,5898].forEach((s,i)=>dockCrane(s,-1,w,i));
   placeSign(32,-1,3.3,6.5,2.7,2,2.16);
   placeSign(4043,1,5.6,8.2,3.2,3,2.2);
   placeSign(5440,-1,3.6,7.4,3.1,2,2.0);
   placeSign(5850,1,5.1,8.3,3.0,3,2.2);
 }
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 let triangles=0;
 for(const out of chunks.values()){
   if(!out.p.length)continue;
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out.p,3));
   g.setAttribute('color',new T.Float32BufferAttribute(out.c,3));g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.Mesh(g,material);m.name='Baanobjecten '+out.i;layer.add(m);triangles+=out.p.length/9;
 }
 if(atlas&&signs.length){
   const p=[],uv=[];
   for(const {p:o,u,y,width,height,tile} of signs){
     const corners=[pt(o,u+width*.48,-.114,y+.04),pt(o,u-width*.48,-.114,y+.04),
       pt(o,u-width*.48,-.114,y+height-.04),pt(o,u+width*.48,-.114,y+height-.04)];
     const x=tile%2*.5,y0=tile>1?0:.5;
     const v=[[x+.491,y0+.018],[x+.009,y0+.018],[x+.009,y0+.482],[x+.491,y0+.482]];
     for(const i of [0,1,2,0,2,3]){p.push(...corners[i]);uv.push(...v[i]);}
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeBoundingSphere();
   const mat=new T.MeshBasicMaterial({map:atlas,side:T.DoubleSide});
   mat.addEventListener('dispose',()=>atlas.dispose());
   const m=new T.Mesh(g,mat);m.name='Originele Speedway- of Seaside-borden';layer.add(m);
 }
 layer.userData={triangles,signs:signs.length,visibleBatches:layer.children.length};
 return layer;
}
scope.DaytonaExtraScenery={add};
})(typeof globalThis!=='undefined'?globalThis:this);
