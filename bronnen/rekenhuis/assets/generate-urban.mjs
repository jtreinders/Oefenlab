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
 const defs=`<defs>
 <linearGradient id="wood" x2=".3" y2="1"><stop stop-color="#e3b47d"/><stop offset=".45" stop-color="#c69059"/><stop offset="1" stop-color="#b47b4d"/></linearGradient>
 <radialGradient id="cloth" cx=".3" cy=".22" r=".85"><stop stop-color="#55a4a9"/><stop offset=".62" stop-color="#32858e"/><stop offset="1" stop-color="#21636e"/></radialGradient>
 <radialGradient id="linen" cx=".35" cy=".2" r=".9"><stop stop-color="#faf0db"/><stop offset=".6" stop-color="#e4d7be"/><stop offset="1" stop-color="#ac9f8d"/></radialGradient>
 <linearGradient id="metal" x2="1" y2=".3"><stop stop-color="#a1a9aa"/><stop offset=".23" stop-color="#59656b"/><stop offset="1" stop-color="#303b42"/></linearGradient>
 </defs>`;
 const strokePath=(pts,color,width=.6,opacity=.4)=>`<path d="M${P(pts)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
 // Projecteer ook de rondingen in lokale meubelcoördinaten, vóór rotatie.
 function seam(pts,color=C.cream,width=.6,opacity=.4){
  const t=pts.map(rot);faces.push({depth:t.reduce((a,p)=>a+p[0]+p[1]+p[2]/4,0)/t.length+.02,svg:strokePath(pts,color,width,opacity)});
 }
 function cushion(x,y,z,w,d,h,linen=false){
  const shape=(inset,level)=>{const a=x+inset,b=y+inset,c=x+w-inset,e=y+d-inset,k=Math.min(w,d)*.13;
   return [[a+k,b,level],[c-k,b,level],[c,b+k,level],[c,e-k,level],[c-k,e,level],[a+k,e,level],[a,e-k,level],[a,b+k,level]];};
  const low=shape(.015,z),mid=shape(0,z+h*.55),high=shape(Math.min(w,d)*.055,z+h);
  for(let n=0;n<8;n++){
   const next=(n+1)%8,t=rot(mid[n]),u=rot(mid[next]);
   // Laat uitsluitend de zichtbare helft van de stoffering zien.
   const center=rot([x+w/2,y+d/2,0]);
   if((t[0]+u[0])/2-center[0]+(t[1]+u[1])/2-center[1]<0)continue;
   face([low[n],low[next],mid[next],mid[n]],linen?'#b8ac98':C.fabricDark,linen?'#b8ac98':C.fabricDark);
   face([mid[n],mid[next],high[next],high[n]],linen?'#ddd0ba':C.fabric,linen?'#b8ac98':C.fabricDark);
  }
  face(high,linen?'url(#linen)':'url(#cloth)',linen?'#b7aa94':C.fabricDark);
  seam([...shape(Math.min(w,d)*.075,z+h*.98),shape(Math.min(w,d)*.075,z+h*.98)[0]],linen?'#a99a82':'#98c6c4',.45,.5);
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
  const visible=(nx,ny)=>{for(let n=0;n<r;n++)[nx,ny]=[-ny,nx];return nx+ny>0;};
  if(visible(0,1))face([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],front);
  if(visible(1,0))face([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],side);
  if(visible(-1,0))face([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],side);
  if(visible(0,-1))face([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],front);
 }
 // Contact shadow, in the same projected coordinate system.
 const contour=[[.04,.04,0],[m.w-.04,.04,0],[m.w-.04,m.d-.04,0],[.04,m.d-.04,0]];
 const ring=(x,y,z,rx,ry=rx)=>Array.from({length:24},(_,n)=>{const a=n*Math.PI/12;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry,z];});
 const shadowShape=m.id==='urban-floor-lamp'?ring(.5,.5,0,.27):m.id==='urban-skateboard'?ring(.5,.5,0,.43,.18):contour;
 let shadow=m.id==='urban-sport-poster'?'':`<polygon points="${P(shadowShape.map(([x,y,z])=>[x+.045,y+.06,z]))}" fill="#243139" opacity="${m.id==='urban-rug'?'.035':'.08'}"/><polygon points="${P(shadowShape)}" fill="#243139" opacity="${m.id==='urban-rug'?'.04':'.09'}"/>`;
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
 if(m.id==='urban-desk'){
  for(const x of [.12,1.72])for(const y of [.1,.72]){foot(x,y);box(x,y,0,.12,.12,55,C.shine,C.steel,C.edge);}
  for(const x of [.12,1.72]){box(x,.1,5,.12,.74,3,C.shine,C.steel,C.edge);box(x,.1,50,.12,.74,4,C.steel,C.edge,C.edge);}
  box(.16,.72,46,1.64,.08,5,C.shine,C.steel,C.edge);
  box(0,0,55,2,1,8,C.light,C.wood,C.shadow);
  box(.22,.13,64,.95,.09,22,C.shine,C.steel,C.edge);
  box(.2,.23,65,1,.06,17,C.dark,C.edge,C.steel);
  box(.44,.35,65,.5,.26,2,C.shine,C.edge,C.steel);
  seam([[.06,.97,61],[1.94,.97,61]],C.light,1,.65);
  for(const x of [.18,1.78])seam([[x,.84,47],[x,.84,52]],C.shine,1.4,.65);
 }else if(m.id==='urban-shelf'){
  for(const x of [0,1.88])for(const y of [.06,.84]){foot(x,y,.1,.1);box(x,y,0,.1,.1,118,C.shine,C.steel,C.edge);}
  for(const z of [7,42,78,110])box(.03,.02,z,1.94,.96,5,C.light,C.wood,C.shadow);
  // Boeken in drie verschillende groepen; open vakken blijven zichtbaar.
  for(const [base,z,count] of [[.16,12,5],[.9,47,4],[.2,83,3]])for(let i=0;i<count;i++){
   const x=base+i*.17,color=[C.fabric,C.cream,C.brick,'#c59d54',C.steel][(i+z)%5],h=17+((i*7+z)%13);
   box(x,.2,z,.12,.42,h,color,color,C.shadow);
   seam([[x+.02,.625,z+4],[x+.1,.625,z+4]],C.cream,.7,.65);
  }
  box(.22,.26,47,.46,.4,12,C.cream,'#a69b86','#807564');
  box(1.12,.25,83,.56,.44,3,C.fabric,C.fabricDark,C.steel);
  box(1.18,.27,86,.45,.4,3,C.cream,C.wood,C.shadow);
  for(const z of [12,47,83])seam([[.12,.94,z],[1.86,.94,z]],C.shadow,1.5,.45);
  seam([[.1,.08,14],[1.88,.08,108]],C.shine,1.2,.55);
 }else if(m.id==='urban-bed'){
  for(const x of [.04,.82])for(const y of [.08,1.8]){foot(x,y);box(x,y,0,.12,.12,26,C.shine,C.steel,C.edge);}
  box(.03,.05,20,.94,1.9,9,C.steel,C.edge,C.dark);
  for(const y of [.12,1.8])box(.03,y,29,.94,.09,4,C.shine,C.steel,C.edge);
  cushion(.08,.2,33,.84,1.64,12,true);
  // Stalen hoofdeinde met houten invulling en zichtbare bevestigingen.
  for(const x of [.04,.86])box(x,.04,26,.08,.1,40,C.shine,C.steel,C.edge);
  box(.12,.055,37,.74,.08,24,C.light,C.wood,C.shadow);
  box(.04,.04,62,.9,.1,4,C.shine,C.steel,C.edge);
  cushion(.09,.76,44,.82,1.08,5);
  cushion(.18,.35,45,.64,.37,8,true);
  for(const x of [.22,.48,.76])seam([[x,.9,49],[x+.045,1.1,48.3],[x-.02,1.37,49]],C.fabricDark,.75,.35);
  seam([[.13,1.64,49],[.47,1.67,49],[.87,1.64,49]],C.cream,.8,.45);
 }else if(m.id==='urban-chair'){
  for(const x of [.13,.76])for(const y of [.12,.74]){foot(x,y,.1,.1);box(x,y,0,.1,.1,40,C.shine,C.steel,C.edge);}
  box(.14,.16,35,.7,.64,4,C.steel,C.edge,C.dark);
  for(const x of [.16,.77])box(x,.8,39,.065,.065,38,C.shine,C.steel,C.edge);
  cushion(.06,.05,39,.88,.88,10);
  cushion(.07,.79,49,.86,.14,30);
  seam([[.16,.938,57],[.5,.938,55],[.84,.938,57]],C.fabricDark,.8,.4);
 }else if(m.id==='urban-rug'){
  box(.02,.02,0,2.96,1.96,2,C.fabricLight,C.fabric,C.fabricDark);
  // Rustige geweven rand en brede banen; geen zwevende slagschaduw.
  for(let i=0;i<5;i++){const x=.18+i*.56;overlays.push(`<polygon points="${P([[x,.15,2.1],[x+.16,.15,2.1],[x+.16,1.85,2.1],[x,1.85,2.1]])}" fill="${i%2?C.cream:C.fabricDark}" opacity=".8"/>`);}
  let weave='';for(let y=.13;y<1.92;y+=.095)weave+=`M${P([[.1,y,2.2],[2.9,y+.012,2.2]])} `;
  overlays.push(`<path d="${weave}" stroke="${C.cream}" stroke-width=".4" opacity=".23"/>`);
  overlays.push(strokePath([[.08,.08,2.3],[2.92,.08,2.3],[2.92,1.92,2.3],[.08,1.92,2.3],[.08,.08,2.3]],C.cream,.8,.6));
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
  let grip='';for(let i=0;i<36;i++){const x=.2+(i%9)*.075,y=.44+Math.floor(i/9)*.04;grip+=`M${P([[x,y,10.4],[x+.012,y,10.4]])} `;}
  overlays.push(`<path d="${grip}" stroke="${C.cream}" stroke-width=".55" opacity=".24"/>`);
  for(const x of [.25,.75])for(const y of [.44,.56])overlays.push(`<circle cx="${pr([x,y,10.5])[0]}" cy="${pr([x,y,10.5])[1]}" r=".65" fill="${C.shine}"/>`);
 }else if(m.id==='urban-sport-poster'){
  box(.18,.025,48,1.64,.055,67,C.shine,C.steel,C.edge);
  if(r===0||r===3){
   const panel=[[.25,.084,54],[1.75,.084,54],[1.75,.084,109],[.25,.084,109]];
   overlays.push(`<polygon points="${P(panel)}" fill="#e3d5bc" stroke="${C.edge}" stroke-width="1.5"/>`);
   overlays.push(strokePath([[.23,.085,52],[1.77,.085,52],[1.77,.085,111]],C.shine,.8,.7));
   const art=(a,fill)=>overlays.push(`<polygon points="${P(a)}" fill="${fill}"/>`);
   art([[.25,.09,54],[1.75,.09,54],[1.75,.09,72],[.25,.09,91]],C.fabricDark);
   art([[.25,.095,99],[1.75,.095,82],[1.75,.095,88],[.25,.095,105]],'#d46e59');
   overlays.push(strokePath([[.28,.1,55],[1.72,.1,55],[1.72,.1,108]],'#fff0d4',.9,.7));
   const ball=Array.from({length:32},(_,n)=>{const a=n*Math.PI/16;return [1.02+.4*Math.cos(a),.1,83+16*Math.sin(a)];});
   art(ball,'#c99531');
   const arc=[pr([.78,.105,89]),pr([.84,.105,99]),pr([1.12,.105,96])];
   overlays.push(`<path d="M${arc[0]}Q${arc[1]} ${arc[2]}" fill="none" stroke="#e7bf69" stroke-width="2" opacity=".65"/>`);
   overlays.push(`<polygon points="${P(ball)}" fill="none" stroke="${C.edge}" stroke-width="1.2"/><path d="M${P([[.62,.11,83],[1.42,.11,83]])} M${P([[1.02,.11,67],[1.02,.11,99]])} M${P([[.74,.11,72],[.87,.11,83],[.74,.11,94]])} M${P([[1.3,.11,72],[1.17,.11,83],[1.3,.11,94]])}" fill="none" stroke="${C.edge}" stroke-width="1"/>`);
   overlays.push(`<path d="M${P([[.36,.12,60],[1.58,.12,60]])} M${P([[.36,.12,63],[.78,.12,63]])}" stroke="${C.cream}" stroke-width="1.1"/>`);
  }
 }else if(m.id==='urban-floor-lamp'){
  cylinder(.5,.5,0,.25,3,C.shine,C.edge);
  box(.47,.47,3,.06,.06,108,C.shine,C.steel,C.edge);
  face(ring(.5,.5,109,.32),'#cfb48a');
  face(ring(.5,.5,109.2,.26),C.cream);
  cylinder(.5,.5,110,.33,14,C.shine,C.dark,.19);
  seam([[.51,.48,20],[.51,.48,102]],C.shine,.65,.65);
  box(.45,.44,54,.1,.12,5,C.shine,C.steel,C.edge);
  const [cx,cy]=pr([.5,.5,108]);overlays.push(`<ellipse cx="${cx}" cy="${cy}" rx="5" ry="2.5" fill="#d3c5a8"/>`);
 }else{
  for(const x of [.12,1.7])for(const y of [.15,.74]){foot(x,y);box(x,y,0,.12,.12,15,C.shine,C.steel,C.edge);}
  box(.05,.09,13,1.9,.8,18,C.fabric,C.fabricDark,C.fabricDark);
  cushion(.05,.06,31,1.9,.22,38);
  for(const x of [.02,1.7])cushion(x,.04,29,.28,.9,27);
  for(const x of [.34,1.03]){
   cushion(x,.32,34,.64,.55,12);
   seam([[x+.07,.82,41],[x+.14,.71,45],[x+.16,.58,46]],C.fabricDark,.6,.45);
  }
  seam([[.35,.285,57],[.96,.285,55],[1.63,.285,58]],C.fabricDark,.75,.4);

 }
 const body=faces.sort((a,b)=>a.depth-b.depth).map(f=>f.svg).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="-160 -180 320 320" role="img" aria-label="${m.id}, aanzicht ${r}">${defs.replace(/<(linearGradient|radialGradient) id="([^"]+)"[\s\S]*?<\/\1>/g,(tag,type,id)=>(body+overlays.join('')).includes('url(#'+id+')')?tag:'')}${shadow}${body}${overlays.join('')}</svg>\n`;
}
const manifest={profile:'urban-trial',source:'generate-urban.mjs',size:{width:320,height:320},anchor:{x:160,y:180},models:{}};
for(const m of models){manifest.models[m.id]={width:m.w,depth:m.d,height:m.h,views:[]};for(let r=0;r<4;r++){const name=`${m.id}-${r}.svg`;await emit(name,draw(m,r));manifest.models[m.id].views.push(`assets/urban-trial/${name}`);}}
await emit('illustrations.json',JSON.stringify(manifest,null,2)+'\n');
console.log(`Urban & Street: ${models.length*4} aanzichten voor ${models.length} losse objecttypen ${check?'gecontroleerd':'gegenereerd'}.`);
