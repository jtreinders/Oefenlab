// Eigen lokale vectorillustraties. Alleen ontwikkelgereedschap, geen runtime-bouwstap.
import {mkdir,writeFile} from 'node:fs/promises';
import {outdoorCatalog,outdoorProjects} from '../../../site/wiskunde/rekenhuis/estate-config.mjs';
const target=new URL('../../../site/wiskunde/rekenhuis/assets/outdoor/',import.meta.url);await mkdir(target,{recursive:true});
const mats={wood:['#ac7f53','#d8b282','#7f5e3e'],cream:['#d6cbb2','#fff0d2','#b5a68b'],steel:['#4a6164','#829395','#304448'],stone:['#a7aca6','#d4d6c9','#868f88'],soil:['#6e5140','#987153','#4e3c2e'],green:['#60845c','#a4b685','#406949'],red:['#a95845','#d68465','#854535'],blue:['#508a9b','#92d8d7','#367783']};
const fmt=n=>Number(n.toFixed(2));
function create(item,rotation,phase){
 const w=item.width,d=item.depth;let faces=[],serial=0;
 const turn=([x,y,z])=>rotation===0?[x,y,z]:rotation===1?[d-y,x,z]:rotation===2?[w-x,d-y,z]:[y,w-x,z];
 const pr=p=>{const [x,y,z]=turn(p);return [fmt((x-y)*40),fmt((x+y)*20-z)];};
 const depth=p=>{const [x,y,z]=turn(p);return x+y+z/40;};
 const points=ps=>ps.map(p=>pr(p).join(',')).join(' ');
 const push=(ps,svg)=>faces.push({key:ps.reduce((n,p)=>n+depth(p),0)/ps.length,serial:serial++,svg});
 function poly(ps,color,stroke='#384a3a',sw=.65,opacity=1){push(ps,`<polygon points="${points(ps)}" fill="${color}" stroke="${stroke}" stroke-opacity=".45" stroke-width="${sw}" stroke-linejoin="round" opacity="${opacity}"/>`);}
 function line(ps,color='#53695a',sw=1,opacity=1){push(ps,`<polyline points="${points(ps)}" fill="none" stroke="${color}" stroke-width="${sw}" opacity="${opacity}" stroke-linejoin="round" stroke-linecap="round"/>`);}
 function ellipse(p,rx,ry,color,angle=0,opacity=1){const [x,y]=pr(p);push([p],`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${opacity}" transform="rotate(${angle+rotation*45} ${x} ${y})"/>`);}
 function visible(nx,ny){for(let i=0;i<rotation;i++)[nx,ny]=[-ny,nx];return nx+ny>0;}
 function box(x,y,z,b,h,t,mat='wood'){const p=typeof mat==='string'?mats[mat]:mat,A=[x,y,z+t],B=[x+b,y,z+t],C=[x+b,y+h,z+t],D=[x,y+h,z+t];poly([A,B,C,D],p[1]);if(visible(1,0))poly([[x+b,y,z],[x+b,y+h,z],C,B],p[0]);if(visible(0,1))poly([[x+b,y+h,z],[x,y+h,z],D,C],p[2]);if(visible(-1,0))poly([[x,y+h,z],[x,y,z],A,D],p[0]);if(visible(0,-1))poly([[x,y,z],[x+b,y,z],B,A],p[2]);}
 function circle(x,y,z,r,color,stroke='none',sw=1){const ps=Array.from({length:33},(_,i)=>[x+Math.cos(i/32*Math.PI*2)*r,y+Math.sin(i/32*Math.PI*2)*r,z]);poly(ps,color,stroke,sw);}
 function cylinder(x,y,z,r,h,mat='wood'){const p=typeof mat==='string'?mats[mat]:mat,ps=[];for(let i=0;i<20;i++){const a=i/20*Math.PI*2,b=(i+1)/20*Math.PI*2,q=[x+Math.cos(a)*r,y+Math.sin(a)*r,z+h],v=[x+Math.cos(b)*r,y+Math.sin(b)*r,z+h];if(visible(Math.cos((a+b)/2),Math.sin((a+b)/2)))poly([[q[0],q[1],z],[v[0],v[1],z],v,q],p[0],'none',0);ps.push(q);}poly(ps,p[1]);}
 function leg(x,y,z=0,h=30){box(x,y,z,.07,.07,h);}
 function bench(x=0,y=0,scale=1){for(const xx of [.15,1.75])for(const yy of [.15,.72])box(x+xx*scale,y+yy*scale,0,.08*scale,.08*scale,25*scale,'steel');for(let i=0;i<4;i++)box(x+.08*scale,y+(.15+i*.16)*scale,25*scale,1.85*scale,.13*scale,4*scale);for(let i=0;i<3;i++)box(x+.08*scale,y+.1*scale,(33+i*8)*scale,1.85*scale,.07*scale,6*scale);}
 function shrub(x,y,z=0,scale=1){for(let i=0;i<7;i++){const a=i*1.1;ellipse([x+Math.cos(a)*.23*scale,y+Math.sin(a)*.23*scale,z+18*scale+i%2*8*scale],15*scale,13*scale,i%2?'#6f975e':'#4c774d',0);}}
 function umbrella(x,y,size=1,height=130){cylinder(x,y,0,.045,height-15,'steel');circle(x,y,1,.2,'#8e9d8c');const center=[x,y,height];for(let i=0;i<10;i++){const a=i/10*Math.PI*2,b=(i+1)/10*Math.PI*2;poly([center,[x+Math.cos(a)*size,y+Math.sin(a)*size,height-23],[x+Math.cos(b)*size,y+Math.sin(b)*size,height-23]],i%2?'#e6b77b':'#f8e7c6');}}
 function lounger(x,y,scale=1){for(const xx of [.12,.75])for(const yy of [.25,1.7])box(x+xx*scale,y+yy*scale,0,.07*scale,.07*scale,18*scale);box(x+.07*scale,y+.12*scale,18*scale,.82*scale,1.75*scale,7*scale);box(x+.13*scale,y+.68*scale,26*scale,.7*scale,1.15*scale,7*scale,'cream');poly([[x+.13*scale,y+.15*scale,56*scale],[x+.83*scale,y+.15*scale,56*scale],[x+.83*scale,y+.72*scale,32*scale],[x+.13*scale,y+.72*scale,32*scale]],'#e5d8b4');}
 function fence(x,y,b,axis='x',height=55){const end=axis==='x'?[x+b,y]:[x,y+b];for(const [xx,yy]of [[x,y],end])box(xx,yy,0,.07,.07,height,'wood');for(const z of [15,height-8])line([[x+.03,y+.03,z],[end[0]+.03,end[1]+.03,z]],'#a18462',4);for(let i=.2;i<b;i+=.22)line([[x+(axis==='x'?i:0)+.03,y+(axis==='y'?i:0)+.03,8],[x+(axis==='x'?i:0)+.03,y+(axis==='y'?i:0)+.03,height-2]],'#c5a17a',3);}
 function foundation(){box(.08,.08,0,w-.16,d-.16,3,'soil');for(let i=.2;i<w-.2;i+=.5)line([[i,.18,3],[i,d-.18,3]],'#b2946b',.7,.5);for(const [x,y]of [[.15,.15],[w-.15,.15],[w-.15,d-.15],[.15,d-.15]]){cylinder(x,y,0,.035,14,'wood');}line([[.15,.15,13],[w-.15,.15,13],[w-.15,d-.15,13],[.15,d-.15,13],[.15,.15,13]],'#eed7a1',1.3);}
 function markings(color='#edf0df'){line([[.4,.4,6],[w-.4,.4,6],[w-.4,d-.4,6],[.4,d-.4,6],[.4,.4,6]],color,1.4);line([[w/2,.4,6],[w/2,d-.4,6]],color,1.2);}
 if(item.kind==='project'){
  if(phase===1)foundation();else if(item.id==='sport-pool'){
   box(.08,.08,0,w-.16,d-.16,3,phase>=3?'stone':'soil');if(phase>=3)for(let x=.15;x<w;x+=.5)line([[x,.1,3.6],[x,d-.1,3.6]],'#a1aca5',.65,.7);
   box(1,1,3,w-2,d-2,9,'cream');poly([[1.13,1.13,13],[w-1.13,1.13,13],[w-1.13,d-1.13,13],[1.13,d-1.13,13]],'#70c9cf','#dbefdf',2);
   for(let i=0;i<9;i++){const yy=1.3+i*(d-2.6)/9;line([[1.3,yy,14],[w/2,yy+.08,14],[w-1.3,yy-.02,14]],'#d1f4e9',1,.65);}
   for(const x of [w-1.4,w-1.05])line([[x,d-1.4,7],[x,d-1.05,34],[x,d-.8,34],[x,d-.65,6]],'#b5c9c4',2.5);
   if(phase>=4){lounger(.14,1,.5);lounger(.14,3.1,.5);umbrella(w-.55,d-.65,.48,75);bench(w-1.4,.1,.55);}
  }else if(item.id==='sport-football'){
   box(.08,.08,0,w-.16,d-.16,4,'green');for(let i=0;i<7;i++)poly([[.1,i*d/7,5],[w-.1,i*d/7,5],[w-.1,(i+1)*d/7,5],[.1,(i+1)*d/7,5]],i%2?'#6c9a63':'#7fa970','none',0);
   for(const x of [.45,w-.45]){const xx=x<1?x+.4:x-.4;line([[x,d/2-1,5],[x,d/2-1,80],[x,d/2+1,80],[x,d/2+1,5]],'#f5f3dc',3);line([[xx,d/2-1,5],[xx,d/2-1,60],[xx,d/2+1,60],[xx,d/2+1,5]],'#b9c5b5',1.5);for(let yy=d/2-.9;yy<d/2+1;yy+=.25)line([[x,yy,80],[xx,yy,60],[xx,yy,5]],'#e5e8d9',.65,.8);}
   if(phase>=3){markings();circle(w/2,d/2,6,.8,'none','#f3f4e1',1.4);for(const x of [.4,w-2])line([[x,.4+(d-3)/2,6],[x+1.6,.4+(d-3)/2,6],[x+1.6,d/2+1.5,6],[x,d/2+1.5,6]],'#f4f3dd',1.3);fence(.15,.15,w-.3,'x',32);}
  }else if(item.id==='sport-tennis'){
   box(.08,.08,0,w-.16,d-.16,4,'green');poly([[.4,.45,5],[w-.4,.45,5],[w-.4,d-.45,5],[.4,d-.45,5]],'#b06b50');
   line([[w/2,.4,5],[w/2,.4,48],[w/2,d-.4,48],[w/2,d-.4,5]],'#e4e5d7',2);for(let yy=.5;yy<d-.4;yy+=.22)line([[w/2,yy,6],[w/2,yy,47]],'#526868',.7);for(let z=12;z<45;z+=8)line([[w/2,.4,z],[w/2,d-.4,z]],'#526868',.7);
   if(phase>=3){markings();line([[2,.5,6],[2,d-.5,6],[w-2,d-.5,6],[w-2,.5,6],[2,.5,6]],'#eee7d6',1.2);line([[2,d/2,6],[w-2,d/2,6]],'#eee7d6',1.2);fence(.1,.1,w-.2,'x',65);fence(.1,.1,d-.2,'y',65);}
  }else if(item.id==='sport-basketball'){
   box(.08,.08,0,w-.16,d-.16,4,'stone');poly([[.25,.25,5],[w-.25,.25,5],[w-.25,d-.25,5],[.25,d-.25,5]],'#c67b5b');
   for(const x of [.3,w-.3]){box(x,.5*d-.06,0,.1,.12,86,'steel');const xx=x<1?x+.12:x-.12;poly([[xx,d/2-.45,95],[xx,d/2+.45,95],[xx,d/2+.45,65],[xx,d/2-.45,65]],'#eeeade');circle(xx+(x<1?.28:-.28),d/2,67,.18,'none','#a65b3f',2);line([[xx+(x<1?.28:-.28),d/2-.17,65],[xx+(x<1?.28:-.28),d/2,50],[xx+(x<1?.28:-.28),d/2+.17,65]],'#e3ddc4',1);}
   if(phase>=3){markings();circle(w/2,d/2,6,.6,'none','#f3e7cd',1.3);for(const x of [.4,w-1.8])line([[x,1.25,6],[x+1.4,1.25,6],[x+1.4,d-1.25,6],[x,d-1.25,6]],'#f6e7cc',1.3);}
  }else if(item.id==='sport-skate'){
   box(.08,.08,0,w-.16,d-.16,4,'stone');for(const flip of [false,true]){const xs=flip?w-1.6:.2;poly([[xs,.5,5],[xs+1.3,.5,5],[xs+1.3,.5,84],[xs+.95,.5,71],[xs+.5,.5,22]],'#acafa7');poly([[xs,.5,5],[xs+.5,.5,22],[xs+.95,.5,71],[xs+1.3,.5,84],[xs+1.3,3.8,84],[xs+.95,3.8,71],[xs+.5,3.8,22],[xs,3.8,5]],'#d1d1c2');line([[xs+1.3,.5,85],[xs+1.3,3.8,85]],'#5e7372',3);}
   for(const x of [2.15,3.8])box(x,2.4,4,.08,.08,28,'steel');line([[2,2.44,33],[4.1,2.44,33]],'#516969',4);if(phase>=3){markings('#eee7cf');bench(2,d-.8,.7);line([[.6,.5,25],[.85,.5,45],[1.1,.5,63]],'#b56b50',3);}
  }else if(item.id==='sport-stand'){
   for(let n=0;n<3;n++){box(.15,.15+n*.55,0,w-.3,.5,72-n*24,'stone');for(let i=0;i<7;i++)box(.3+i*.5,.2+n*.55,76-n*24,.4,.32,5,'blue');}if(phase>=3){for(const x of [.2,w-.25])box(x,.1,0,.08,.08,110,'steel');box(.05,.05,111,w-.1,1.7,5,'cream');fence(.1,d-.1,w-.2,'x',30);}
  }
 }else switch(item.id){
  case 'garden-tree':{
   cylinder(1,1,0,.1,103);line([[1,1,37],[.65,.7,112]],'#7f5e3e',5);line([[1,1,61],[1.4,1.2,119]],'#8f6b48',4);line([[1.02,1.04,8],[1.02,1.04,91]],'#d2ac76',1.1,.7);
   // Bladergroepen hebben volume; het silhouet blijft bij alle aanzichten rechtop.
   for(let i=0;i<19;i++){const a=i*2.4,r=.2+(i%4)*.15,x=1+Math.cos(a)*r,y=1+Math.sin(a)*r,z=106+(i%5)*9,rx=13+i%3*3,ry=14+i%4*2;ellipse([x,y,z],rx,ry,['#527b49','#668c50','#789b5b','#8ca96a'][i%4],-rotation*45);for(let k=0;k<3;k++)ellipse([x+(k-1)*.08,y+.05,z+3+k*3],2.4,1.2,i%2?'#a6bc7e':'#7c9f5e',-rotation*45,.65);}
   break;
  }
  case 'garden-shrub':shrub(.5,.5);break;
  case 'garden-flowers':box(.06,.07,0,1.88,.86,5,'wood');box(.13,.13,5,1.74,.74,2,'soil');for(let i=0;i<11;i++){const x=.24+(i%6)*.28,y=.28+Math.floor(i/6)*.36,z=14+i%3*2;line([[x,y,6],[x,y,z]],'#688756',1);for(let k=0;k<5;k++)ellipse([x+Math.cos(k*1.25)*.04,y+Math.sin(k*1.25)*.04,z],3,2,['#d89270','#ebc879','#e8ded3'][i%3],k*25);ellipse([x,y,z],1.5,1.5,'#896346');}break;
  case 'garden-bench':bench();break;
  case 'garden-table':for(const x of [.2,1.7])for(const y of [.6,1.3])leg(x,y,0,46);for(let i=0;i<5;i++)box(.12,.5+i*.2,46,1.76,.17,5);for(const y of [.12,1.72]){box(.15,y,24,1.7,.18,4);for(const x of [.3,1.6])leg(x,y,0,24);}break;
  case 'garden-swing':for(const x of [.18,2.8]){line([[x,.12,0],[x,1,140],[x,1.88,0]],'#9a7851',7);line([[x,.5,55],[x,1.5,55]],'#aa875c',4);}line([[.12,1,140],[2.87,1,140]],'#bc986a',9);for(const x of [.9,2]){for(const xx of [x-.24,x+.24])line([[xx,1,136],[xx,1,32]],'#a6aca1',1.6);box(x-.3,.75,28,.6,.5,4,'red');}break;
  case 'garden-trampoline':for(let i=0;i<8;i++){const a=i/8*Math.PI*2,x=1.5+Math.cos(a)*1.2,y=1.5+Math.sin(a)*1.2;line([[x,y,0],[x,y,35],[x,y,85]],'#657d78',3);}cylinder(1.5,1.5,30,1.28,8,'blue');circle(1.5,1.5,39,1.1,'#3c514e');for(let i=0;i<16;i++){const a=i/16*Math.PI*2;line([[1.5+Math.cos(a)*1.26,1.5+Math.sin(a)*1.26,40],[1.5+Math.cos(a)*1.26,1.5+Math.sin(a)*1.26,85]],'#8a9b8b',.65,.6);}circle(1.5,1.5,85,1.26,'none','#77958e',1);break;
  case 'garden-pond':{const ring=Array.from({length:31},(_,i)=>{const a=i/30*Math.PI*2,r=1.17+Math.sin(a*3)*.12;return [1.5+Math.cos(a)*r,1.5+Math.sin(a)*r,4];});poly(ring,'#9aab91');poly(ring.map(([x,y,z])=>[1.5+(x-1.5)*.88,1.5+(y-1.5)*.88,z+1]),'#70a9ad');for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ellipse([1.5+Math.cos(a)*1.22,1.5+Math.sin(a)*1.22,6],6,4,'#b9c0ad');}circle(1.1,1.2,7,.18,'#729568');ellipse([1.1,1.2,9],4,2,'#f1ddbd');break;}
  case 'garden-fountain':cylinder(1,1,0,.86,9,'stone');circle(1,1,10,.73,'#88bdc0');cylinder(1,1,10,.12,55,'stone');cylinder(1,1,65,.43,6,'stone');circle(1,1,72,.36,'#9cd3d4');for(let i=0;i<6;i++){const a=i/6*Math.PI*2;line([[1,1,90],[1+Math.cos(a)*.24,1+Math.sin(a)*.24,96],[1+Math.cos(a)*.42,1+Math.sin(a)*.42,80],[1+Math.cos(a)*.55,1+Math.sin(a)*.55,12]],'#d8f0e4',1.2,.8);}break;
  case 'garden-path':for(let x=0;x<2;x++)for(let y=0;y<2;y++)box(.035+x*.49,.035+y*.49,0,.45,.45,1.8,'stone');break;
  case 'garden-fence':fence(.1,.2,.78);break;
  case 'garden-umbrella':umbrella(1,1,.93);break;
  case 'garden-lounger':lounger(0,0);break;
  case 'garden-shed':box(.16,.16,0,2.68,2.68,100);for(let z=10;z<100;z+=13)line([[.18,2.85,z],[2.82,2.85,z]],'#8f6b4a',.8);poly([[.06,.06,102],[2.94,.06,102],[1.5,.06,140]],'#a8835c');poly([[.06,2.94,102],[2.94,2.94,102],[1.5,2.94,140]],'#be9d6e');poly([[.06,.06,102],[1.5,.06,140],[1.5,2.94,140],[.06,2.94,102]],'#6f8075');poly([[1.5,.06,140],[2.94,.06,102],[2.94,2.94,102],[1.5,2.94,140]],'#4c665c');if(visible(0,1)){poly([[1.08,2.86,0],[1.92,2.86,0],[1.92,2.86,80],[1.08,2.86,80]],'#688170');ellipse([1.78,2.88,40],2,2,'#d9c89c');}if(visible(1,0)){poly([[2.86,.65,48],[2.86,1.65,48],[2.86,1.65,83],[2.86,.65,83]],'#b0d4cd','#e1cfac',3);line([[2.87,1.15,48],[2.87,1.15,83]],'#e1cfac',2);}break;
  case 'garden-light':cylinder(.5,.5,0,.18,4,'steel');cylinder(.5,.5,4,.035,88,'steel');box(.32,.32,90,.36,.36,20,'cream');for(const x of [.3,.65])for(const y of [.3,.65])box(x,y,88,.035,.035,26,'steel');poly([[.22,.22,114],[.78,.22,114],[.78,.78,114],[.22,.78,114],[.5,.5,124]],'#4b665f');ellipse([.5,.5,99],5,7,'#ffedb5',0,.8);break;
  case 'garden-vegetables':box(.05,.05,0,1.9,1.9,7);box(.12,.12,7,1.76,1.76,2,'soil');for(let x=.35;x<1.9;x+=.4)for(let y=.3;y<1.9;y+=.4){line([[x,y,9],[x-.07,y,23],[x,y,17],[x+.1,y+.06,24]],'#6f8d4c',2);ellipse([x,y,17],4,3,(Math.round(x*10)%2)?'#70945b':'#91aa67',25);}break;
 }
 faces.sort((a,b)=>a.key-b.key||a.serial-b.serial);
 const rw=rotation%2?d:w,rd=rotation%2?w:d,shadow=`<ellipse cx="${(rw-rd)*20+3}" cy="${(rw+rd)*10+5}" rx="${(rw+rd)*16}" ry="${(rw+rd)*6}" fill="#173b2d" opacity=".13"/>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="768" viewBox="-512 -240 1024 768" role="img" aria-label="${item.name}${phase?', bouwfase '+phase:''}, aanzicht ${rotation+1}">${shadow}${faces.map(f=>f.svg).join('')}</svg>\n`;
}
let count=0;for(const item of [...outdoorCatalog,...outdoorProjects])for(let phase=1;phase<=(item.stages?.length??1);phase++)for(let r=0;r<4;r++){const name=item.stages?`${item.id}-stage${phase}-${r}.svg`:`${item.id}-${r}.svg`;await writeFile(new URL(name,target),create(item,r,item.stages?phase:0));count++;}
await writeFile(new URL('illustrations.json',target),JSON.stringify([...outdoorCatalog,...outdoorProjects].map(p=>({id:p.id,width:p.width,depth:p.depth,height:p.height,visual:p.visual,stages:p.stages??null})),null,2)+'\n');console.log(`${count} eigen buitenaanzichten gegenereerd.`);
