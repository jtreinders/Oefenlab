// Hardcore Gaming 2.0: bronillustraties voor de afgeschermde Gaming-proef.
// Run: node bronnen/rekenhuis/assets/generate-gaming.mjs
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const output=new URL('../../../site/wiskunde/rekenhuis/assets/gaming-trial/',import.meta.url);
const check=process.argv.includes('--check');
if(!check)await mkdir(output,{recursive:true});
async function emit(name,content){
 content=content.replace(/[ \t]+$/gm,'');
 if(check){if(await readFile(new URL(name,output),'utf8')!==content)throw Error(`${name} wijkt af van generate-gaming.mjs`);}
 else await writeFile(new URL(name,output),content);
}
const C={steel:'#343b43',edge:'#15191e',shine:'#65737e',wood:'#9c6744',light:'#d8a36d',shadow:'#5f3e2c',fabric:'#303237',fabricLight:'#52565d',fabricDark:'#202328',brick:'#ad513c',cream:'#eef7f5',dark:'#252b31',red:'#bc2830'};
const models=[{"id": "gaming-desk", "w": 2, "d": 1, "h": 65}, {"id": "gaming-chair", "w": 1, "d": 1, "h": 88}, {"id": "gaming-pc", "w": 1, "d": 1, "h": 70}, {"id": "gaming-monitors", "w": 2, "d": 1, "h": 100}, {"id": "gaming-headset", "w": 1, "d": 1, "h": 80}, {"id": "gaming-cabinet", "w": 2, "d": 1, "h": 115}, {"id": "gaming-led", "w": 1, "d": 1, "h": 110}, {"id": "gaming-rig", "w": 2, "d": 2, "h": 95}, {"id": "gaming-sofa", "w": 2, "d": 1, "h": 65}, {"id": "gaming-wall-art", "w": 2, "d": 1, "h": 115}, {"id": "gaming-bed", "w": 1, "d": 2, "h": 68}, {"id": "gaming-rug", "w": 3, "d": 2, "h": 3}];
function draw(m,r,mounted=false,childRotation=0){
 const facing=(r+childRotation)%4;
 const rot=([x,y,z])=>{
  if(mounted){
   const cx=m.id==='gaming-headset'?.5:1,cy=.5;
   let a=x-cx,b=y-cy;for(let n=0;n<childRotation;n++)[a,b]=[-b,a];x=a+cx;y=b+cy;
   if(m.id==='gaming-headset'){x=x*.48+1.35;y=y*.48+.18;z=z*.48+64;}
  }
  return r===0?[x,y,z]:r===1?[m.d-y,x,z]:r===2?[m.w-x,m.d-y,z]:[y,m.w-x,z];
 };
 const pr=p=>{const [x,y,z]=rot(p);return [Number(((x-y)*40).toFixed(2)),Number(((x+y)*20-z).toFixed(2))]};
 const P=a=>a.map(v=>pr(v).join(',')).join(' ');
 const faces=[],overlays=[];
 const defs=`<defs>
 <linearGradient id="wood" x2=".3" y2="1"><stop stop-color="#e3b47d"/><stop offset=".45" stop-color="#c69059"/><stop offset="1" stop-color="#b47b4d"/></linearGradient>
 <radialGradient id="cloth" cx=".3" cy=".22" r=".85"><stop stop-color="#62666c"/><stop offset=".62" stop-color="#353940"/><stop offset="1" stop-color="#202329"/></radialGradient>
 <linearGradient id="cloth-side" x2=".25" y2="1"><stop stop-color="#555b65"/><stop offset=".4" stop-color="#343941"/><stop offset="1" stop-color="#20242b"/></linearGradient>
 <linearGradient id="linen-side" x2=".2" y2="1"><stop stop-color="#787e88"/><stop offset="1" stop-color="#3c414a"/></linearGradient>
 <radialGradient id="linen" cx=".35" cy=".2" r=".9"><stop stop-color="#8a8c91"/><stop offset=".6" stop-color="#55585f"/><stop offset="1" stop-color="#303237"/></radialGradient>
 <linearGradient id="metal" x2="1" y2=".3"><stop stop-color="#a1a9aa"/><stop offset=".23" stop-color="#59656b"/><stop offset="1" stop-color="#303b42"/></linearGradient>
 </defs>`;
 const strokePath=(pts,color,width=.6,opacity=.4)=>`<path d="M${P(pts)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
 // Projecteer ook de rondingen in lokale meubelcoördinaten, vóór rotatie.
 function seam(pts,color=C.cream,width=.6,opacity=.4){
  const t=pts.map(rot);faces.push({depth:t.reduce((a,p)=>a+p[0]+p[1]+p[2]/4,0)/t.length+.02,svg:strokePath(pts,color,width,opacity)});
 }
 function cushion(x,y,z,w,d,h,linen=false){
  const shape=(inset,level)=>{
   const a=x+inset,b=y+inset,c=x+w-inset,e=y+d-inset,k=Math.min(w,d)*.22;
   const corners=[[c-k,b+k,-Math.PI/2],[c-k,e-k,0],[a+k,e-k,Math.PI/2],[a+k,b+k,Math.PI]];
   return corners.flatMap(([cx,cy,start])=>Array.from({length:5},(_,n)=>{const t=start+n*Math.PI/8;return [cx+Math.cos(t)*k,cy+Math.sin(t)*k,level]}));
  };
  const low=shape(.015,z),mid=shape(0,z+h*.55),high=shape(Math.min(w,d)*.055,z+h);
  for(let n=0;n<mid.length;n++){
   const next=(n+1)%mid.length,t=rot(mid[n]),u=rot(mid[next]);
   // Laat uitsluitend de zichtbare helft van de stoffering zien.
   const center=rot([x+w/2,y+d/2,0]);
   if((t[0]+u[0])/2-center[0]+(t[1]+u[1])/2-center[1]<0)continue;
   face([low[n],low[next],mid[next],mid[n]],linen?'#45484e':C.fabricDark,linen?'#45484e':C.fabricDark);
   const tint=linen?'url(#linen-side)':'url(#cloth-side)';
   face([mid[n],mid[next],high[next],high[n]],tint,tint);
  }
  face(high,linen?'url(#linen)':'url(#cloth)',linen?'#383b41':C.fabricDark);
  seam([...shape(Math.min(w,d)*.075,z+h*.98),shape(Math.min(w,d)*.075,z+h*.98)[0]],linen?'#93969a':'#8b8e94',.45,.5);
 }

 // Hoogte weegt mee in de vlakvolgorde: kussens/boeken blijven boven hun dragende vlak.
 function face(points,fill,stroke=C.edge){
  const t=points.map(rot),depth=t.reduce((a,p)=>a+p[0]+p[1]+p[2]/4,0)/t.length;
  const material=[C.light,C.wood,C.shadow].includes(fill)?'wood':[C.fabric,C.fabricLight,C.fabricDark].includes(fill)?'fabric':[C.steel,C.edge,C.shine].includes(fill)?'steel':null;
  let texture='';
  const projected=points.map(pr),area=Math.abs(projected.reduce((sum,p,i)=>{const q=projected[(i+1)%projected.length];return sum+p[0]*q[1]-q[0]*p[1];},0))/2;
  if(points.length===4&&material&&area>110){
   const at=(u,v)=>points[0].map((n,k)=>n+(points[1][k]-n)*u+(points[3][k]-n)*v);
   const line=(a,b,color,width,opacity)=>`<path d="M${P([a,b])}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}"/>`;
   if(material==='wood'){
    for(const [v,u] of [[.16,.08],[.36,.17],[.61,.04],[.84,.23]]){
     const a=pr(at(u,v)),b=pr(at(.49,v+.035)),c=pr(at(.94-u*.4,v-.012));
     texture+=`<path d="M${a} Q${b} ${c}" fill="none" stroke="${v<.4?C.shadow:C.cream}" stroke-width=".5" opacity=".23"/>`;
    }
    const knot=Array.from({length:16},(_,n)=>{const a=n*Math.PI/8;return at(.72+Math.cos(a)*.055,.61+Math.sin(a)*.022);});
    texture+=`<polygon points="${P(knot)}" fill="none" stroke="${C.shadow}" stroke-width=".4" opacity=".27"/>`;
   }else if(material==='fabric'){
    texture+=line(at(.12,.37),at(.87,.39),C.cream,'.4','.10');
    texture+=line(at(.04,.06),at(.96,.06),C.fabricDark,'.65','.45');
   }else texture+=line(at(.04,.06),at(.96,.06),C.shine,'.65','.5');
  }
  faces.push({depth,svg:`<polygon points="${P(points)}" fill="${fill===C.light?'url(#wood)':fill===C.fabricLight?'url(#cloth)':fill===C.shine?'url(#metal)':fill}" stroke="${stroke}" stroke-width=".65" stroke-linejoin="round"/>${texture}`});
 }
 function box(x,y,z,w,d,h,top,front,side){
  face([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],top);
  const visible=(nx,ny)=>{for(let n=0;n<facing;n++)[nx,ny]=[-ny,nx];return nx+ny>0;};
  if(visible(0,1))face([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],front);
  if(visible(1,0))face([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],side);
  if(visible(-1,0))face([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],side);
  if(visible(0,-1))face([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],front);
 }
 // Contact shadow, in the same projected coordinate system.
 const contour=[[.04,.04,0],[m.w-.04,.04,0],[m.w-.04,m.d-.04,0],[.04,m.d-.04,0]];
 const ring=(x,y,z,rx,ry=rx)=>Array.from({length:24},(_,n)=>{const a=n*Math.PI/12;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry,z];});
 const shadowShape=['gaming-led','gaming-headset','gaming-chair'].includes(m.id)?ring(.5,.5,0,.27):contour;
 let shadow=mounted||m.id==='gaming-wall-art'?'':`<polygon points="${P(shadowShape)}" transform="translate(2 3)" fill="#101820" opacity="${m.id==='gaming-rug'?'.035':'.08'}"/><polygon points="${P(shadowShape)}" fill="#101820" opacity="${m.id==='gaming-rug'?'.04':'.09'}"/>`;
 function foot(x,y,w=.12,d=.12){shadow+=`<polygon points="${P([[x-.025,y-.02,0],[x+w+.035,y-.02,0],[x+w+.035,y+d+.035,0],[x-.025,y+d+.035,0]])}" fill="#18252c" opacity=".18"/>`;}
 function cylinder(x,y,z,radius,height,top,side,upper=radius){
  const low=ring(x,y,z,radius),high=ring(x,y,z+height,upper);
  for(let n=0;n<24;n++){
   const a=(n+.5)*Math.PI/12,normal=rot([x+Math.cos(a),y+Math.sin(a),0]),center=rot([x,y,0]);
   if(normal[0]-center[0]+normal[1]-center[1]>0){
    const light=(normal[1]-center[1]-(normal[0]-center[0])+2)/4;
    const metal=side===C.dark||side===C.edge?['#202a30','#2e3a41','#414d53','#5a666b'][Math.min(3,Math.floor(light*4))]:side;
    face([low[n],low[(n+1)%24],high[(n+1)%24],high[n]],metal,metal);
   }
  }
  face(high,top);
 }
 // Helpers stay in local object coordinates: every detail follows all four views.
 function metal(x,y,z,w,d,h){box(x,y,z,w,d,h,'url(#metal)',C.steel,C.edge);}
 function bolt(x,y,z){face(ring(x,y,z,.018),'#a0a9af');}
 function tube(pts,width=3){seam(pts,C.edge,width+1,1);seam(pts,C.shine,width,.8);}
 function front(pts,fill){face(pts,fill,C.edge);}
 function backrest(x,y,z,w,h){
  const a=[[x+.12,y,z],[x+w-.12,y,z],[x+w,y,z+h*.65],[x+w-.09,y,z+h],[x+.09,y,z+h],[x,y,z+h*.65]];
  const b=a.map(([a,b,c])=>[a,b+.15,c]);front(a,C.edge);front(b,'url(#cloth)');
  for(let k=0;k<a.length;k++){const n=(k+1)%a.length;front([a[k],a[n],b[n],b[k]],k%2?C.steel:C.dark);}
  const detailStart=faces.length;
  if(facing===0||facing===3)for(const xx of [x+.08,x+w-.12])front([[xx,y+.158,z+5],[xx+.06,y+.158,z+5],[xx+.1,y+.158,z+h*.7],[xx+.03,y+.158,z+h*.88]],C.red);
  if(facing===0||facing===3){cushion(x+.16,y+.14,z+h*.73,w-.32,.085,7);
  cushion(x+.16,y+.14,z+9,w-.32,.1,8);
  seam([[x+.15,y+.16,z+4],[x+.12,y+.16,z+h*.6],[x+.19,y+.16,z+h*.87]],'#d26064',.55,.8);}
  for(const [n,f] of faces.slice(detailStart).entries())f.depth=30+n/10000;
 }
 function seatBase(x,y,z,w=.62,d=.6){cushion(x,y,z,w,d,10);}
 function monitor(x,y,z,w,angle=0){
  const q=(u,v)=>[x+u,y+u*angle,v];
  metal(x+w*.46,y-.04,z-26,.06,.08,26);
  const low=z,high=z+33;
  front([q(0,low),q(w,low),q(w,high),q(0,high)],C.edge);
  front([q(.035,low+2),q(w-.035,low+2),q(w-.035,high-2),q(.035,high-2)],facing===0||facing===3?'url(#screen)':C.dark);
  const detailStart=faces.length;
  if(facing===0||facing===3){
  const pts=[[.15,low+9],[.35,low+23],[.49,low+12],[.64,low+26],[.79,low+10]].map(([u,v])=>q(u*w,v));
  seam(pts,'#8db9ff',1.2,.9);seam([q(.1,low+5),q(w*.8,low+5)],'#d2dfff',.6,.7);
  front([q(.05,high-3),q(.11,high-3),q(w-.07,low+3),q(w-.18,low+3)],'#cce8ff33');
  }
  for(const [n,f] of faces.slice(detailStart).entries())f.depth=31+n/10000;
  metal(x,y-.065,low,.035,.07,33);metal(x+w-.035,y+w*angle-.065,low,.035,.07,33);
  seam([q(w*.4,low+1),q(w*.6,low+1)],C.red,.7,1);
 }
 if(m.id==='gaming-desk'){
  for(const x of [.13,1.73]){metal(x,.12,0,.13,.72,5);for(const y of [.13,.72]){foot(x,y);metal(x,y,5,.12,.12,50);bolt(x+.06,y+.05,51);}}
  metal(.2,.14,43,1.56,.09,7);tube([[.25,.18,10],[1.73,.18,44]],2.5);
  box(.02,.03,55,1.96,.94,7,C.dark,C.edge,C.steel);
  front([[.03,.04,62],[1.97,.04,62],[1.92,.92,64],[.08,.92,64]],'url(#desk)');
  seam([[.09,.94,60],[.53,.94,60]],C.red,1.5,1);seam([[1.5,.94,60],[1.92,.94,60]],C.red,1.5,1);
  for(const x of [.28,1.7]){face(ring(x,.21,64,.055),C.edge);seam([[x-.035,.21,64.5],[x+.035,.21,64.5]],C.shine,.7,.8);}
  seam([[.26,.2,55],[.3,.23,40],[.3,.27,22]],C.edge,1,.9);
  box(.65,.27,64,.85,.39,.7,C.edge,C.edge,C.edge);
  for(let row=0;row<3;row++)seam([[.72,.34+row*.075,65],[1.4,.34+row*.075,65]],'#8b969f',.8,.6);
  seam([[1.25,.8,63],[1.78,.8,63]],C.shine,.5,.6);
 }else if(m.id==='gaming-chair'){
  cylinder(.5,.53,4,.05,27,C.shine,C.edge);
  for(let n=0;n<5;n++){const a=n*Math.PI*2/5,x=.5+Math.cos(a)*.38,y=.53+Math.sin(a)*.38;tube([[.5,.53,8],[x,y,4]],3);cylinder(x,y,0,.065,4,C.steel,C.edge);foot(x-.04,y-.04,.08,.08);}
  seatBase(.17,.28,31,.66,.61);backrest(.17,.12,39,.66,47);
  for(const x of [.09,.84]){metal(x,.45,32,.045,.08,13);cushion(x-.02,.34,45,.11,.38,4);}
 }else if(m.id==='gaming-sofa'){
  for(const x of [.15,1.72])for(const y of [.15,.75]){metal(x,y,0,.09,.1,10);foot(x,y);}
  box(.04,.08,10,1.92,.84,17,C.steel,C.edge,C.edge);
  for(const x of [.22,1.02]){cushion(x,.09,27,.76,.22,36);cushion(x,.32,28,.76,.56,14);seam([[x+.12,.82,39],[x+.2,.7,42],[x+.21,.57,43]],C.edge,.7,.55);}
  for(const x of [.02,1.77])cushion(x,.08,25,.21,.85,27);
  seam([[.26,.9,27],[1.72,.9,27]],'#8a8c91',.65,.6);
  cushion(.32,.3,43,.36,.14,12);seam([[.35,.31,55],[.62,.31,55]],C.red,1,.8);
 }else if(m.id==='gaming-bed'){
  for(const x of [.1,.81])for(const y of [.16,1.79]){metal(x,y,0,.08,.1,10);foot(x,y);}
  box(.04,.08,10,.92,1.87,12,C.steel,C.edge,C.edge);cushion(.04,.03,22,.92,.13,44);
  cushion(.08,.2,22,.84,1.69,14,true);cushion(.08,.71,36,.84,1.18,6);cushion(.15,.26,36,.7,.34,11,true);
  for(let n=0;n<5;n++){const x=.16+n*.15;seam([[x,.8,42],[x+.025,1.05,43],[x-.01,1.55,42],[x+.02,1.83,40]],n%2?C.edge:'#74777e',.65,.45);}
  seam([[.11,1.68,43],[.88,1.68,43]],C.red,2,.8);
 }else if(m.id==='gaming-rug'){
  front([[.04,.04,.4],[2.96,.04,.4],[2.96,1.96,.4],[.04,1.96,.4]],'#25292e');
  const shape=[[.11,.11,1],[2.89,.11,1],[2.89,1.89,1],[.11,1.89,1]];front(shape,'url(#rug)');
  seam([...shape,shape[0]],'#777b81',.6,.7);
  const detailStart=faces.length;
  for(const x of [.32,2.64])seam([[x,.22,1.2],[x,.58,1.2],[x+.18,.8,1.2]],C.red,1,.8);
  seam([[.35,.3,1.3],[1.3,.3,1.3],[1.6,.6,1.3],[2.6,.6,1.3]],'#a73742',1.2,.8);
  seam([[.35,1.65,1.3],[1.2,1.65,1.3],[1.5,1.35,1.3],[2.65,1.35,1.3]],'#a73742',1.2,.8);
  for(const [n,f] of faces.slice(detailStart).entries())f.depth=30+n/10000;
 }else if(m.id==='gaming-pc'){
  for(const x of [.2,.7])for(const y of [.2,.71]){foot(x,y);metal(x,y,0,.08,.08,5);}
  box(.14,.13,5,.72,.73,63,C.dark,C.steel,C.edge);
  const detailStart=faces.length;
  if(facing===0||facing===3){front([[.22,.87,12],[.75,.87,12],[.75,.87,62],[.22,.87,62]],'#0f1921');
   for(const z of [26,49]){const fan=Array.from({length:24},(_,n)=>[.49+Math.cos(n*Math.PI/12)*.18,.88,z+Math.sin(n*Math.PI/12)*10]);front(fan,'#242837');seam([...fan,fan[0]],'#ba3b51',1,.9);for(let n=0;n<5;n++){const a=n*Math.PI*2/5;seam([[.49,.89,z],[.49+Math.cos(a)*.13,.89,z+Math.sin(a)*7]],'#718698',1.5,.7);}}
   front([[.25,.9,60],[.32,.9,60],[.74,.9,18],[.65,.9,18]],'#b8d7ed22');}
  for(const [n,f] of faces.slice(detailStart).entries())f.depth=30+n/10000;
  for(let n=0;n<6;n++)seam([[.25+n*.08,.19,68.5],[.25+n*.08,.65,68.5]],C.shine,.7,.65);
  if(facing===0||facing===1){front([[.87,.24,18],[.87,.7,18],[.87,.7,58],[.87,.24,58]],'#202b36');for(const z of [25,31,49])seam([[.875,.3,z],[.875,.61,z]],'#748490',1,.6);
  front([[.879,.29,37],[.879,.61,37],[.879,.61,45],[.879,.29,45]],'#526071');
  for(const y of [.31,.39,.47,.55])seam([[.882,y,38],[.882,y,44]],'#a1b4c7',.55,.7);
  seam([[.885,.64,53],[.885,.68,42],[.885,.65,27],[.885,.4,22]],'#a33d51',1.15,.8);
  seam([[.889,.28,56],[.889,.64,17]],'#b4d5ed',1,.12);}
  seam([[.865,.24,14],[.865,.7,14],[.865,.7,58]],C.red,.8,.8);
 }else if(m.id==='gaming-monitors'){
  const z=mounted?88:65;
  if(mounted){metal(.86,.18,64,.3,.45,2);metal(.98,.4,66,.06,.1,22);}
  else {metal(.84,.15,0,.34,.72,4);metal(.98,.4,4,.06,.1,61);}
  tube([[.3,.51,z-1],[1.7,.51,z-1]],3);monitor(.04,.48,z,.61,-.17);monitor(.68,.38,z,.64,0);monitor(1.35,.38,z,.61,.17);
  if(mounted&&childRotation%2===0&&(facing===0||facing===3))front([[.26,.42,64.8],[1.77,.42,64.8],[1.8,.88,64.8],[.25,.88,64.8]],'url(#spill)');
 }else if(m.id==='gaming-headset'){
  cylinder(.5,.5,0,.28,4,C.steel,C.edge);metal(.48,.48,4,.04,.05,58);metal(.27,.46,62,.45,.08,4);
  const arc=Array.from({length:17},(_,n)=>{const a=n*Math.PI/16;return [.5+Math.cos(a)*.25,.5,60+Math.sin(a)*19]});
  seam(arc,C.edge,6,1);seam(arc,'#687079',2,.8);
  for(const x of [.23,.69]){cushion(x,.42,49,.14,.21,14);seam([[x+.04,.64,53],[x+.1,.64,60]],C.red,1.3,.9);}
  seam([[.26,.62,51],[.26,.62,60]],'#a0a5ae',.7,.8);
  tube([[.77,.61,52],[.79,.79,47],[.6,.83,47]],1.5);
 }else if(m.id==='gaming-cabinet'){
  box(.07,.08,4,1.86,.07,108,C.dark,C.edge,C.edge);
  for(const x of [.07,1.82])for(const y of [.1,.8])metal(x,y,0,.1,.1,113);
  for(const z of [8,40,74,110]){box(.08,.1,z,1.84,.8,3,C.steel,C.edge,C.edge);if(z===40||z===110)seam([[.24,.18,z-1],[1.7,.18,z-1]],'#c85963',1,.8);}
  seam([[.18,.16,100],[1.76,.16,100]],'#8a939e',.6,.5);
  box(.23,.39,11,.62,.4,22,C.steel,C.dark,C.edge);seam([[.4,.8,22],[.66,.8,22]],C.shine,1,1);
  for(let n=0;n<4;n++)box(1.08+n*.12,.51,11,.09,.26,16+n%2*5,C.steel,n%2?C.red:C.dark,C.edge);
  cylinder(.47,.5,43,.15,14,C.shine,C.edge);cylinder(.47,.5,57,.07,11,C.shine,C.steel);
  box(.92,.4,43,.71,.38,17,C.dark,C.steel,C.edge);
  for(const x of [.35,.68,1.1]){box(x,.46,77,.18,.32,x===.68?24:17,C.steel,x===.68?C.red:C.dark,C.edge);}
 }else if(m.id==='gaming-led'){
  cylinder(.5,.5,0,.25,4,C.shine,C.edge);metal(.46,.46,4,.08,.08,103);metal(.4,.4,106,.2,.2,3);
  seam([[.5,.56,10],[.5,.56,102]],'#591f2b',5,.22);seam([[.5,.56,10],[.5,.56,102]],'#bc6570',1.5,.95);
 }else if(m.id==='gaming-wall-art'){
  box(.14,.025,46,1.72,.065,68,C.steel,C.edge,C.edge);
  const detailStart=faces.length;
  if(facing===0||facing===3){front([[.2,.1,51],[1.8,.1,51],[1.8,.1,109],[.2,.1,109]],'#1d2229');
   front([[.43,.11,91],[.66,.11,104],[1.0,.11,88],[1.34,.11,104],[1.58,.11,91],[1.0,.11,60]],'#a22332');
   seam([[.58,.12,91],[.8,.12,79],[1,.12,91],[1.2,.12,79],[1.42,.12,91]],C.cream,2,1);
   seam([[.42,.12,57],[1.6,.12,57]],C.red,1.3,1);front([[.24,.13,107],[.37,.13,107],[1.72,.13,57],[1.55,.13,57]],'#d8eaff16');}
  for(const [n,f] of faces.slice(detailStart).entries())f.depth=30+n/10000;
 }else if(m.id==='gaming-rig'){
  for(const x of [.18,1.68]){metal(x,.1,0,.12,1.78,7);for(const y of [.18,1.7])foot(x,y);tube([[x,.3,7],[x,.46,49],[x,1.4,17]],3);}
  metal(.23,.37,46,1.48,.22,5);seatBase(.56,1.01,18,.88,.7);backrest(.56,1.65,27,.88,64);
  tube([[1,.5,50],[1,.8,65]],4);const wheel=Array.from({length:29},(_,n)=>{const a=n*Math.PI/14;return [1+Math.cos(a)*.29,.8+Math.sin(a)*.12,68+Math.sin(a)*12]});seam(wheel,C.edge,5,1);
  tube([[.74,.8,68],[1.26,.8,68]],2);tube([[1,.8,68],[1,.92,56]],2);
  for(const x of [.69,1.12]){metal(x,.16,9,.19,.24,6);front([[x,.18,15],[x+.19,.18,15],[x+.19,.36,23],[x,.36,23]],C.steel);seam([[x+.03,.2,17],[x+.16,.2,17]],C.shine,.7,.8);}
 }
 const body=faces.sort((a,b)=>a.depth-b.depth).map(f=>f.svg).join('');
 const screen='<linearGradient id="screen" x2=".8" y2="1"><stop stop-color="#2254b4"/><stop offset=".55" stop-color="#4b2d83"/><stop offset="1" stop-color="#14233b"/></linearGradient>';
 const spill='<linearGradient id="spill" x2="0" y2="1"><stop stop-color="#778dff" stop-opacity=".22"/><stop offset="1" stop-color="#7763bf" stop-opacity="0"/></linearGradient>';
 const desk='<linearGradient id="desk" x2=".3" y2="1"><stop stop-color="#4c545d"/><stop offset=".4" stop-color="#30363d"/><stop offset="1" stop-color="#232930"/></linearGradient>';
 const rug='<pattern id="rug" width="7" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h7v5H0Z" fill="#303237"/><path d="M0 1h7M2 0v5" stroke="#6d7076" stroke-width=".35" opacity=".22"/></pattern>';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="-160 -180 320 320" role="img" aria-label="${m.id}, aanzicht ${r}">${(defs+'<defs>'+screen+desk+rug+spill+'</defs>').replace(/<(linearGradient|radialGradient|pattern) id="([^"]+)"[\s\S]*?<\/\1>/g,(tag,type,id)=>body.includes('url(#'+id+')')?tag:'')}${shadow}${body}</svg>\n`;
}
const manifest={profile:'gaming-trial',source:'generate-gaming.mjs',size:{width:320,height:320},anchor:{x:160,y:180},models:{}};
for(const m of models){manifest.models[m.id]={width:m.w,depth:m.d,height:m.h,views:[]};for(let r=0;r<4;r++){const name=`${m.id}-${r}.svg`;await emit(name,draw(m,r));manifest.models[m.id].views.push(`assets/gaming-trial/${name}`);}}
await emit('illustrations.json',JSON.stringify(manifest,null,2)+'\n');
console.log(`Gaming: ${models.length*4} aanzichten ${check?'gecontroleerd':'gegenereerd'}.`);

for(const id of ['gaming-monitors','gaming-headset'])for(let r=0;r<4;r++)for(let c=0;c<4;c++){const m={...models.find(m=>m.id===id),w:2,d:1};await emit(`${id}-mounted-${r}-${c}.svg`,draw(m,r,true,c));}
