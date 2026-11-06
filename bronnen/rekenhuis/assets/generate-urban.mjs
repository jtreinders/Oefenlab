// Urban & Street: bronillustraties voor de optionele Urban-proef.
// Run: node bronnen/rekenhuis/assets/generate-urban.mjs
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const output=new URL('../../../site/wiskunde/rekenhuis/assets/urban-trial/',import.meta.url);
const check=process.argv.includes('--check');
if(!check)await mkdir(output,{recursive:true});
async function emit(name,content){
 if(check){if(await readFile(new URL(name,output),'utf8')!==content)throw Error(`${name} wijkt af van generate-urban.mjs`);}
 else await writeFile(new URL(name,output),content);
}
const C={steel:'#39434a',edge:'#20272c',shine:'#89939a',wood:'#9c6744',light:'#d8a36d',shadow:'#5f3e2c',fabric:'#247982',fabricLight:'#4ba6ac',fabricDark:'#154e56',brick:'#ad513c',cream:'#e8ded0',dark:'#292e32'};
const models=[{id:'urban-desk',w:2,d:1,h:86},{id:'urban-shelf',w:2,d:1,h:118},{id:'urban-sofa',w:2,d:1,h:70},{id:'urban-bed',w:1,d:2,h:66},{id:'urban-chair',w:1,d:1,h:79},{id:'urban-rug',w:3,d:2,h:3},{id:'urban-skateboard',w:1,d:1,h:12},{id:'urban-sport-poster',w:2,d:1,h:115},{id:'urban-floor-lamp',w:1,d:1,h:124}];
function draw(m,r){
 const rot=([x,y,z])=>r===0?[x,y,z]:r===1?[m.d-y,x,z]:r===2?[m.w-x,m.d-y,z]:[y,m.w-x,z];
 const pr=p=>{const [x,y,z]=rot(p);return [Number(((x-y)*40).toFixed(2)),Number(((x+y)*20-z).toFixed(2))]};
 const P=a=>a.map(v=>pr(v).join(',')).join(' ');
 const faces=[],overlays=[];
 // Hoogte weegt mee in de vlakvolgorde: kussens/boeken blijven boven hun dragende vlak.
 function face(points,fill,stroke=C.edge){
  const t=points.map(rot),depth=t.reduce((a,p)=>a+p[0]+p[1]+p[2]/4,0)/t.length;
  const material=[C.light,C.wood,C.shadow].includes(fill)?'wood':[C.fabric,C.fabricLight,C.fabricDark].includes(fill)?'fabric':[C.steel,C.edge,C.shine].includes(fill)?'steel':null;
  let texture='';
  if(points.length===4&&material){
   const at=(u,v)=>points[0].map((n,k)=>n+(points[1][k]-n)*u+(points[3][k]-n)*v);
   const line=(a,b,color,width,opacity)=>`<path d="M${P([a,b])}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}"/>`;
   if(material==='wood'){
    for(const v of [.18,.39,.63,.82])texture+=line(at(.04,v),at(.96,v+.025),C.cream,'.45','.25');
    texture+=line(at(.18,.23),at(.47,.25),C.shadow,'.55','.22');
    // Kleine nerfknoop op het lokale vlak; roteert met het meubel.
    const knot=Array.from({length:20},(_,n)=>{const a=n*Math.PI/10;return at(.7+Math.cos(a)*.07,.6+Math.sin(a)*.025);});
    texture+=`<polygon points="${P(knot)}" fill="none" stroke="${C.shadow}" stroke-width=".4" opacity=".32"/>`;
   }else if(material==='fabric'){
    for(const v of [.2,.4,.6,.8])texture+=line(at(.06,v),at(.94,v),C.cream,'.35','.13');
    texture+=line(at(.04,.06),at(.96,.06),C.fabricDark,'.65','.45');
   }else texture+=line(at(.04,.06),at(.96,.06),C.shine,'.65','.5');
  }
  faces.push({depth,svg:`<polygon points="${P(points)}" fill="${fill}" stroke="${stroke}" stroke-width=".8" stroke-linejoin="round"/>${texture}`});
 }
 function box(x,y,z,w,d,h,top,front,side){
  face([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],top);
  const visible=(nx,ny)=>{for(let n=0;n<r;n++)[nx,ny]=[-ny,nx];return nx+ny>0;};
  if(visible(0,1))face([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],front);
  if(visible(1,0))face([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],side);
  if(visible(-1,0))face([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],side);
  if(visible(0,-1))face([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],front);
 }
 // Contact shadow, in the same projected coordinate system.
 const contour=[[.04,.04,0],[m.w-.04,.04,0],[m.w-.04,m.d-.04,0],[.04,m.d-.04,0]];
 let shadow=`<polygon points="${P(contour)}" transform="translate(2 3)" fill="#182026" opacity="${m.id==='urban-rug'?'.12':'.20'}"/>`;
 if(m.id==='urban-sport-poster')shadow='';
 const ring=(x,y,z,rx,ry=rx)=>Array.from({length:24},(_,n)=>{const a=n*Math.PI/12;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry,z];});
 if(m.id==='urban-skateboard')shadow=`<polygon points="${P(ring(.5,.5,0,.43,.18))}" transform="translate(2 3)" fill="#182026" opacity=".18"/>`;
 if(m.id==='urban-floor-lamp')shadow=`<polygon points="${P(ring(.5,.5,0,.28))}" transform="translate(3 4)" fill="#182026" opacity=".2"/>`;
 function cylinder(x,y,z,radius,height,top,side,upper=radius){
  const low=ring(x,y,z,radius),high=ring(x,y,z+height,upper);
  for(let n=0;n<24;n++){
   const a=(n+.5)*Math.PI/12,normal=rot([x+Math.cos(a),y+Math.sin(a),0]),center=rot([x,y,0]);
   if(normal[0]-center[0]+normal[1]-center[1]>0)face([low[n],low[(n+1)%24],high[(n+1)%24],high[n]],side);
  }
  face(high,top);
 }
 if(m.id==='urban-desk'){
  for(const x of [.12,1.72])for(const y of [.1,.72])box(x,y,0,.12,.12,55,C.shine,C.steel,C.edge);
  box(0,0,55,2,1,8,C.light,C.wood,C.shadow);
  box(.22,.13,64,.95,.09,22,C.shine,C.steel,C.edge);
  box(.2,.23,65,1,.06,17,C.dark,C.edge,C.steel);
  box(.44,.35,65,.5,.26,2,C.shine,C.edge,C.steel);
 }else if(m.id==='urban-shelf'){
  for(const x of [0,1.88])for(const y of [.06,.84])box(x,y,0,.1,.1,118,C.shine,C.steel,C.edge);
  for(const z of [7,42,78,110])box(.03,.02,z,1.94,.96,5,C.light,C.wood,C.shadow);
  for(let i=0;i<9;i++){const x=.12+i*.18,color=[C.brick,C.fabric,C.cream,C.steel][i%4];box(x,.22,12+(i%3)*3,.12,.35,22+(i%4)*4,color,color,C.shadow);}
 }else if(m.id==='urban-bed'){
  for(const x of [.04,.82])for(const y of [.08,1.8])box(x,y,0,.12,.12,24,C.steel,C.edge,C.dark);
  box(.03,.05,20,.94,1.9,13,C.wood,C.shadow,C.edge);
  box(.08,.2,33,.84,1.64,12,C.fabricLight,C.fabric,C.fabricDark);
  box(.06,.02,28,.88,.16,38,C.light,C.wood,C.shadow);
  box(.18,.35,45,.64,.37,5,C.cream,C.cream,C.shadow);
 }else if(m.id==='urban-chair'){
  for(const x of [.13,.76])for(const y of [.12,.74])box(x,y,0,.1,.1,40,C.steel,C.edge,C.dark);
  box(.06,.05,39,.88,.88,9,C.fabricLight,C.fabric,C.fabricDark);
  box(.07,.79,42,.86,.14,37,C.fabricLight,C.fabric,C.fabricDark);
 }else if(m.id==='urban-rug'){
  box(.02,.02,0,2.96,1.96,2,C.fabricLight,C.fabric,C.fabricDark);
  for(let i=0;i<5;i++){const x=.14+i*.57;overlays.push(`<polygon points="${P([[x,.16,2.1],[x+.12,.16,2.1],[x+.12,1.84,2.1],[x,1.84,2.1]])}" fill="${i%2?C.cream:C.fabricDark}"/>`);}
 }else if(m.id==='urban-skateboard'){
  for(const x of [.25,.75]){
   box(x-.055,.28,4,.11,.44,2,C.shine,C.steel,C.edge);
   for(const y of [.27,.73]){
    const [cx,cy]=pr([x,y,3.5]);
    faces.push({depth:rot([x,y,0]).slice(0,2).reduce((a,b)=>a+b,0)+.8,svg:`<circle cx="${cx}" cy="${cy}" r="3.4" fill="${C.cream}" stroke="${C.edge}" stroke-width=".7"/><circle cx="${cx}" cy="${cy}" r="1" fill="${C.steel}"/>`});
   }
  }
  face(ring(.5,.5,8,.43,.18),C.wood);
  face(ring(.5,.5,10,.43,.18),C.light);
  overlays.push(`<polygon points="${P(ring(.5,.5,10.1,.39,.145))}" fill="${C.dark}" stroke="${C.shadow}" stroke-width=".6"/>`);
  for(const [x,color]of [[.38,C.fabric],[.51,'#d4a243'],[.64,'#d46e59']])overlays.push(`<polygon points="${P([[x-.06,.39,10.2],[x+.01,.39,10.2],[x+.08,.61,10.2],[x+.01,.61,10.2]])}" fill="${color}"/>`);
  overlays.push(`<path d="M${P([[.19,.46,10.3],[.24,.45,10.3]])} M${P([[.76,.55,10.3],[.81,.53,10.3]])}" stroke="${C.cream}" opacity=".6" stroke-width=".7"/>`);
 }else if(m.id==='urban-sport-poster'){
  box(.18,.025,48,1.64,.055,67,C.shine,C.steel,C.edge);
  if(r===0||r===3){
   const panel=[[.25,.084,54],[1.75,.084,54],[1.75,.084,109],[.25,.084,109]];
   overlays.push(`<polygon points="${P(panel)}" fill="#e3d5bc" stroke="${C.edge}" stroke-width="1.5"/>`);
   const art=(a,fill)=>overlays.push(`<polygon points="${P(a)}" fill="${fill}"/>`);
   art([[.25,.09,54],[1.75,.09,54],[1.75,.09,72],[.25,.09,91]],C.fabricDark);
   art([[.25,.095,99],[1.75,.095,82],[1.75,.095,88],[.25,.095,105]],'#d46e59');
   const ball=Array.from({length:32},(_,n)=>{const a=n*Math.PI/16;return [1.02+.4*Math.cos(a),.1,83+16*Math.sin(a)];});
   art(ball,'#c99531');
   overlays.push(`<polygon points="${P(ball)}" fill="none" stroke="${C.edge}" stroke-width="1.2"/><path d="M${P([[.62,.11,83],[1.42,.11,83]])} M${P([[1.02,.11,67],[1.02,.11,99]])} M${P([[.74,.11,72],[.87,.11,83],[.74,.11,94]])} M${P([[1.3,.11,72],[1.17,.11,83],[1.3,.11,94]])}" fill="none" stroke="${C.edge}" stroke-width="1"/>`);
   overlays.push(`<path d="M${P([[.36,.12,60],[1.58,.12,60]])} M${P([[.36,.12,63],[.78,.12,63]])}" stroke="${C.cream}" stroke-width="1.1"/>`);
  }
 }else if(m.id==='urban-floor-lamp'){
  cylinder(.5,.5,0,.25,3,C.shine,C.edge);
  box(.47,.47,3,.06,.06,108,C.shine,C.steel,C.edge);
  face(ring(.5,.5,109,.32),C.cream);
  cylinder(.5,.5,110,.33,14,C.shine,C.dark,.19);
  const [cx,cy]=pr([.5,.5,108]);overlays.push(`<ellipse cx="${cx}" cy="${cy}" rx="5" ry="2.5" fill="#ffe2a0"/>`);
 }else{
  for(const x of [.1,1.68])box(x,.12,0,.18,.75,12,C.steel,C.edge,C.dark);
  box(.03,.05,12,1.94,.9,24,C.fabricLight,C.fabric,C.fabricDark);
  box(.04,.05,35,1.9,.2,34,C.fabricLight,C.fabric,C.fabricDark);
  for(const x of [.02,1.7])box(x,.04,32,.28,.9,22,C.fabricLight,C.fabric,C.fabricDark);
  for(const x of [.13,1.02])box(x,.31,38,.81,.52,5,C.fabricLight,C.fabric,C.fabricDark);
 }
 const body=faces.sort((a,b)=>a.depth-b.depth).map(f=>f.svg).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="-160 -180 320 320" role="img" aria-label="${m.id}, aanzicht ${r}">${shadow}${body}${overlays.join('')}</svg>\n`;
}
const manifest={profile:'urban-trial',source:'generate-urban.mjs',size:{width:320,height:320},anchor:{x:160,y:180},models:{}};
for(const m of models){manifest.models[m.id]={width:m.w,depth:m.d,height:m.h,views:[]};for(let r=0;r<4;r++){const name=`${m.id}-${r}.svg`;await emit(name,draw(m,r));manifest.models[m.id].views.push(`assets/urban-trial/${name}`);}}
await emit('illustrations.json',JSON.stringify(manifest,null,2)+'\n');
console.log(`Urban & Street: ${models.length*4} aanzichten voor ${models.length} losse objecttypen ${check?'gecontroleerd':'gegenereerd'}.`);
