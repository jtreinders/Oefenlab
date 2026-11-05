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
const models=[{id:'urban-desk',w:2,d:1,h:86},{id:'urban-shelf',w:2,d:1,h:118},{id:'urban-sofa',w:2,d:1,h:70},{id:'urban-bed',w:1,d:2,h:66},{id:'urban-chair',w:1,d:1,h:79},{id:'urban-rug',w:3,d:2,h:3}];
function draw(m,r){
 const rot=([x,y,z])=>r===0?[x,y,z]:r===1?[m.d-y,x,z]:r===2?[m.w-x,m.d-y,z]:[y,m.w-x,z];
 const pr=p=>{const [x,y,z]=rot(p);return [Number(((x-y)*40).toFixed(2)),Number(((x+y)*20-z).toFixed(2))]};
 const P=a=>a.map(v=>pr(v).join(',')).join(' ');
 const faces=[],overlays=[];
 // Hoogte weegt mee in de vlakvolgorde: kussens/boeken blijven boven hun dragende vlak.
 function face(points,fill,stroke=C.edge){const t=points.map(rot),depth=t.reduce((a,p)=>a+p[0]+p[1]+p[2]/4,0)/t.length;faces.push({depth,svg:`<polygon points="${P(points)}" fill="${fill}" stroke="${stroke}" stroke-width=".8" stroke-linejoin="round"/>`});}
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
 if(m.id==='urban-desk'){
  for(const x of [.12,1.72])for(const y of [.1,.72])box(x,y,0,.12,.12,55,C.shine,C.steel,C.edge);
  box(0,0,55,2,1,8,C.light,C.wood,C.shadow);
  box(.22,.13,64,.95,.09,22,C.shine,C.steel,C.edge);
  box(.2,.23,65,1,.06,17,C.dark,C.edge,C.steel);
  box(.44,.35,65,.5,.26,2,C.shine,C.edge,C.steel);
 }else if(m.id==='urban-shelf'){
  for(const x of [0,1.88])for(const y of [.06,.84])box(x,y,0,.1,.1,118,C.shine,C.steel,C.edge);
  for(const z of [7,42,78,110])box(.03,.02,z,1.94,.96,5,C.light,C.wood,C.shadow);
  for(let i=0;i<9;i++){const x=.12+i*.18;box(x,.22,12+(i%3)*3,.12,.35,22+(i%4)*4,[C.brick,C.fabric,C.cream,C.steel][i%4],C.shadow,C.edge);}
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
console.log(`Urban & Street: 24 aanzichten voor 6 losse meubeltypen ${check?'gecontroleerd':'gegenereerd'}.`);
