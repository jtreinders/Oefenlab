// Eigen isometrische illustraties voor Rekenhuis. Alleen een ontwikkelhulpmiddel;
// de website gebruikt de gegenereerde, zelfstandige SVG-bestanden zonder bouwstap.
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const target=new URL('../../../site/wiskunde/rekenhuis/assets/cozy-trial/',import.meta.url);
await mkdir(target,{recursive:true});
const palettes={wood:['#b86e2c','#edbd70','#74411e'],darkWood:['#8e6343','#c09365','#6e4931'],cream:['#d9d1bd','#fff7e7','#bdb59f'],sage:['#518633','#9fc65e','#315d2c'],deepSage:['#526e57','#78976e','#3b5343'],steel:['#363d43','#646e75','#22292f'],black:['#20252a','#41494f','#14191e'],red:['#9f272a','#dc5b50','#6d181d'],white:['#d5dce0','#f8ffff','#a5b0b7'],tan:['#c6a27c','#e5c7a3','#9c7c5d'],soil:['#584234','#715344','#392e27'],clay:['#c35d32','#f2a365','#883c23']};
const models=[
 ['cozy-chair',1,1,79],['cozy-desk',2,1,64],['cozy-plant',1,1,108],['cozy-bed',1,2,68],['cozy-cabinet',2,1,119],['cozy-lamp',1,1,115],['cozy-sofa',2,1,64],['cozy-rug',3,2,2],['cozy-side-table',1,1,38],['cozy-wall-art',2,1,118],
 ['gaming-desk',2,1,65],['gaming-chair',1,1,95],['gaming-pc',1,1,78],['gaming-monitors',2,1,88],['gaming-headset',1,1,87],['gaming-cabinet',2,1,117],['gaming-led',1,1,119],['gaming-rig',2,2,92],['gaming-sofa',2,1,70],['gaming-wall-art',2,1,118]
];
const fmt=n=>Number(n.toFixed(2));
function create(id,w,d,rotation){
 let faces=[],extra=[],serial=0;const gradients=new Map();
 const turn=([x,y,z])=>rotation===0?[x,y,z]:rotation===1?[d-y,x,z]:rotation===2?[w-x,d-y,z]:[y,w-x,z];
 const project=p=>{const [x,y,z]=turn(p);return [fmt((x-y)*40),fmt((x+y)*20-z)];};
 const depth=p=>{const [x,y,z]=turn(p);return x+y+z/40;};
 const points=arr=>arr.map(p=>project(p).join(',')).join(' ');
 function add(vertices,fill,stroke='#483c32',sw=.75,opacity=1){if(fill.startsWith('#')){if(!gradients.has(fill))gradients.set(fill,'material-'+gradients.size);fill=`url(#${gradients.get(fill)})`;}faces.push({geometry:vertices, key:vertices.reduce((n,p)=>n+depth(p),0)/vertices.length,order:serial++,svg:`<polygon points="${points(vertices)}" fill="${fill}" stroke="${stroke}" stroke-opacity=".45" stroke-width="${sw}" stroke-linejoin="round" opacity="${opacity}"/>`});}
 function line(vertices,color='#66503b',sw=1,opacity=1){faces.push({geometry:vertices, key:vertices.reduce((n,p)=>n+depth(p),0)/vertices.length+.003,order:serial++,svg:`<polyline points="${points(vertices)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`});}
 function ellipse(p,rx,ry,fill,angle=0,stroke='none',opacity=1){const [x,y]=project(p);faces.push({key:depth(p)+.008,order:serial++,svg:`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width=".65" opacity="${opacity}" transform="rotate(${angle+rotation*45} ${x} ${y})"/>`});}
 function box(x,y,z,b,h,t,mat='wood',stroke=true){
  const p=typeof mat==='string'?palettes[mat]:mat;
  const a=[x,y,z],b0=[x+b,y,z],c=[x+b,y+h,z],e=[x,y+h,z],A=[x,y,z+t],B=[x+b,y,z+t],C=[x+b,y+h,z+t],E=[x,y+h,z+t];
  // Only faces whose normal faces the isometric viewer. Rotation swaps the visible side.
  const candidates=[{v:[A,B,C,E],normal:[0,0],fill:p[1]}, {v:[a,b0,B,A],normal:[0,-1],fill:p[2]}, {v:[b0,c,C,B],normal:[1,0],fill:p[0]}, {v:[c,e,E,C],normal:[0,1],fill:p[2]}, {v:[e,a,A,E],normal:[-1,0],fill:p[0]}];
  for(const f of candidates){let [nx,ny]=f.normal;for(let i=0;i<rotation;i++)[nx,ny]=[-ny,nx];if((!nx&&!ny)||nx+ny>0){add(f.v,(!nx&&!ny)?p[1]:nx>ny?p[0]:p[2],stroke?'#332c28':'none',stroke?.7:0);if(mat==='wood'&&t>5&&(nx||ny)){for(let k=1;k<5;k++){const a=f.v[0],b=f.v[1],zz=z+t*k/5;line([[a[0],a[1],zz],[a[0]+(b[0]-a[0])*.4,a[1]+(b[1]-a[1])*.4,zz+.4],[b[0],b[1],zz]],'#74411e',.45,.3);}}}}
 }
 function cylinder(x,y,z,radius,height,mat='wood',segments=20){
  const p=typeof mat==='string'?palettes[mat]:mat,top=[];
  for(let i=0;i<segments;i++){
   const a=i/segments*Math.PI*2,b=(i+1)/segments*Math.PI*2;
   const p1=[x+Math.cos(a)*radius,y+Math.sin(a)*radius,z],p2=[x+Math.cos(b)*radius,y+Math.sin(b)*radius,z],q1=[p1[0],p1[1],z+height],q2=[p2[0],p2[1],z+height];
   let nx=Math.cos((a+b)/2),ny=Math.sin((a+b)/2);for(let j=0;j<rotation;j++)[nx,ny]=[-ny,nx];
   if(nx+ny>-.05)add([p1,p2,q2,q1],nx>ny?p[0]:p[2],'none',0);
   top.push(q1);
  }add(top,p[1],'#3c332c',.6);
 }
 function leg(x,y,z=0,height=35,mat='wood'){box(x,y,z,.075,.075,height,mat);}
 function grain(x,y,z,width,dep,light=false){
  for(let i=1;i<11;i++){const yy=y+dep*i/11;line([[x+.025,yy,z],[x+width*.22,yy+.015,z+.08],[x+width*.45,yy-.018,z],[x+width*.72,yy+.014,z],[x+width-.025,yy,z]],light?'#ffe1a0':'#74411e',i%3?.4:.65,.32);}
  // Elliptische knoesten liggen in het houtvlak en draaien met het meubel mee.
  for(const r of [1,.58]){const knot=[];for(let i=0;i<=20;i++){const t=i*Math.PI/10;knot.push([x+width*.64+Math.cos(t)*width*.085*r,y+dep*.43+Math.sin(t)*dep*.08*r,z+.12]);}line(knot,'#74411e',.5,.43);}
 }
 function seat(x,y,z,width,dep,mat='sage',thickness=10){
 const seatStart=faces.length,pal=palettes[mat];
 const rim=(zz,inset)=>[[x+inset+.04,y+inset,zz],[x+width-inset-.04,y+inset,zz],[x+width-inset,y+inset+.06,zz],[x+width-inset,y+dep-inset-.06,zz],[x+width-inset-.04,y+dep-inset,zz],[x+inset+.04,y+dep-inset,zz],[x+inset,y+dep-inset-.06,zz],[x+inset,y+inset+.06,zz]];
 const low=rim(z,.025),mid=rim(z+thickness*.55,0),top=rim(z+thickness,.035);
 for(let i=0;i<8;i++){const j=(i+1)%8;const aa=turn(mid[i]),bb=turn(mid[j]);if((bb[0]-aa[0])-(bb[1]-aa[1])>0)continue;add([low[i],low[j],mid[j],mid[i]],pal[2]);add([mid[i],mid[j],top[j],top[i]],pal[0]);}
 add(top,pal[1]);line([...rim(z+thickness+.1,.045),rim(z+thickness+.1,.045)[0]],pal[2],.65,.8);
 // Kleine plooien volgen de bolle bovenrand en de zichtbare zijvlakken.
 for(const [cx,cy,sx,sy] of [[x,y,1,1],[x+width,y,-1,1],[x+width,y+dep,-1,-1],[x,y+dep,1,-1]]){
  line([[cx+sx*.07,cy+sy*.07,z+thickness+.16],[cx+sx*Math.min(.16,width*.25),cy+sy*Math.min(.14,dep*.25),z+thickness+.5]],pal[2],.65,.36);
 }
 for(let i=1;i<6;i++){
  const xx=x+width*i/6,yy=y+dep*i/6;
  const visibleY=turn([xx,y+dep,0])[0]+turn([xx,y+dep,0])[1]>turn([xx,y,0])[0]+turn([xx,y,0])[1];
  const edgeY=visibleY?y+dep:y;
  line([[xx-.018,edgeY,z+thickness*.38],[xx+.018,edgeY,z+thickness*.68],[xx,edgeY+(visibleY?-.035:.035),z+thickness]],pal[2],.6,.38);
  const visibleX=turn([x+width,yy,0])[0]+turn([x+width,yy,0])[1]>turn([x,yy,0])[0]+turn([x,yy,0])[1];
  const edgeX=visibleX?x+width:x;
  line([[edgeX,yy-.02,z+thickness*.32],[edgeX,yy+.015,z+thickness*.65],[edgeX+(visibleX?-.035:.035),yy,z+thickness]],pal[2],.55,.35);
 }
 for(const face of faces.slice(seatStart))face.key+=.8;
 for(let i=1;i<9;i++)line([[x+.08,y+dep*i/10,z+thickness+.3],[x+width-.08,y+dep*i/10,z+thickness+.3]],pal[0],.35,.3);
 }
 function book(x,y,z,width=.09,depth=.34,height=20,color='#b6684e'){
  box(x,y,z,width,depth,height,[color,color,'#a66e52']);line([[x+.01,y+depth,z+height*.3],[x+width-.01,y+depth,z+height*.3]],'#f5e8c8',.7);line([[x+.01,y+depth,z+height*.75],[x+width-.01,y+depth,z+height*.75]],'#f5e8c8',.7);
 }
 function stem(x,y,z,top,leanX=.03,leanY=.02){line([[x,y,z],[x+leanX*.3,y+leanY*.3,z+(top-z)*.5],[x+leanX,y+leanY,top]],'#315d2c',1.35);}
 function leaf(base,tip,width,tone=0){
  // Een gebogen blad met twee belichte helften; alle punten zijn wereldcoördinaten.
  const dx=tip[0]-base[0],dy=tip[1]-base[1],len=Math.hypot(dx,dy)||1,nx=-dy/len*width,ny=dx/len*width;
  const mid=[base[0]+dx*.56,base[1]+dy*.56,base[2]+(tip[2]-base[2])*.7+3];
  const left=[mid[0]+nx,mid[1]+ny,mid[2]],right=[mid[0]-nx,mid[1]-ny,mid[2]-2];
  const q=project(base),t=project(tip),l=project(left),r=project(right),m=project(mid);
  const colors=['#308937','#82bd42','#267b35','#4fa33b'],key=(depth(base)+depth(tip))/2;
  faces.push({key,order:serial++,svg:`<g data-material="organic-leaf"><path d="M${q}Q${l} ${t}Q${r} ${q}Z" fill="${colors[tone%4]}" stroke="#155e2c" stroke-width=".5"/><path d="M${q}Q${l} ${t}Q${m} ${q}Z" fill="#a5d35b" opacity=".28"/><path d="M${q}Q${m} ${t}" fill="none" stroke="#c0da73" stroke-width=".65" opacity=".8"/></g>`});
  for(const f of [.35,.57,.74]){const c=[base[0]+dx*f,base[1]+dy*f,base[2]+(tip[2]-base[2])*f+2];line([c,[c[0]+nx*.5,c[1]+ny*.5,c[2]+3]],'#b4cf67',.35,.45);}
 }
 function foliage(x,y,z,small=false){
  const rad=small?.12:.21;cylinder(x,y,0,rad,small?15:23,'clay');cylinder(x,y,small?14:22,rad*1.06,2,'clay');cylinder(x,y,small?16:24,rad*.86,1,'soil');
  for(let i=0;i<17;i++){
   const a=i*2.399,reach=(small?.2:.43)*(i%3===0?.72:1),zz=z-24+(i%5)*7;
   const tip=[x+Math.cos(a)*reach,y+Math.sin(a)*reach,zz],base=[x+Math.cos(a)*.025,y+Math.sin(a)*.025,small?17:25];
   const joint=[x+Math.cos(a)*reach*.32,y+Math.sin(a)*reach*.32,zz-13];
   stem(...base,joint[2],joint[0]-x,joint[1]-y);leaf(joint,tip,small?.07:.14,i);
  }
 }
 function lamp(gaming=false){
  cylinder(.5,.5,0,.24,3,gaming?'steel':'darkWood');cylinder(.5,.5,3,.035,83,gaming?'steel':'wood');
  if(gaming){box(.27,.35,86,.46,.3,7,'steel');add([[.28,.66,87],[.73,.66,87],[.73,.66,91],[.28,.66,91]],'#f5ffff');}
  else{const pointsBottom=[],pointsTop=[];for(let i=0;i<20;i++){const a=i/20*Math.PI*2;pointsBottom.push([.5+Math.cos(a)*.34,.5+Math.sin(a)*.34,87]);pointsTop.push([.5+Math.cos(a)*.2,.5+Math.sin(a)*.2,113]);}for(let i=0;i<20;i++){const j=(i+1)%20;let nx=Math.cos((i+.5)/20*Math.PI*2),ny=Math.sin((i+.5)/20*Math.PI*2);for(let k=0;k<rotation;k++)[nx,ny]=[-ny,nx];if(nx+ny>-.1)add([pointsBottom[i],pointsBottom[j],pointsTop[j],pointsTop[i]],i%2?'#f6e3ba':'#e7c998','#9e835b',.45);}add(pointsTop,'#fff0cb','#a18761',.5);ellipse([.5,.5,86],16,8,'#ffe4a3',0,'none',.4);}
 }
 function chair(gaming=false){
  if(gaming){
   cylinder(.5,.52,1,.11,5,'black');for(const [dx,dy]of [[.35,0],[-.35,0],[0,.35],[0,-.35],[.23,.23]]){line([[.5,.52,6],[.5+dx,.52+dy,2]],'#505b63',4);ellipse([.5+dx,.52+dy,2],3,2,'#1d2328');}cylinder(.5,.52,5,.045,27,'steel');
   seat(.2,.22,32,.6,.58,'black',10);box(.21,.12,40,.58,.13,46,'black');box(.27,.10,84,.46,.14,9,'black');
   box(.22,.105,47,.075,.035,32,'red');box(.72,.105,47,.065,.035,32,'red');box(.38,.095,75,.24,.035,7,'red');
   for(const x of [.12,.82]){box(x,.39,39,.07,.36,4,'steel');box(x,.4,43,.11,.36,5,'black');}
   for(const x of [.35,.59])box(x,.075,80,.11,.035,4,'steel');
   line([[.33,.81,43],[.67,.81,43]],'#b52d2f',1.8);
  }else{
   for(const [x,y]of [[.17,.18],[.75,.18],[.17,.76],[.75,.76]])leg(x,y,0,35);
   seat(.12,.14,35,.76,.74,'sage',11);box(.13,.12,46,.74,.11,31,'wood');seat(.2,.115,51,.6,.12,'sage',21);for(const x of [.24,.45,.66])line([[x,.235,54],[x,.235,70]],'#315d2c',1,.6);grain(.13,.12,78,.74,.1);
  }
 }
 function sofa(gaming=false){
  const frame=gaming?'black':'darkWood',fabric=gaming?'black':'cream';for(const [x,y]of [[.13,.13],[1.76,.13],[.13,.8],[1.76,.8]])leg(x,y,0,12,frame);
  box(.08,.08,11,1.84,.84,15,frame);box(.08,.07,26,1.84,.15,34,fabric);
  seat(.22,.25,26,.73,.57,gaming?'black':'sage',16);seat(1,.25,26,.73,.57,gaming?'black':'sage',16);
  seat(.09,.1,26,.16,.76,fabric,28);seat(1.75,.1,26,.16,.76,fabric,28);
  if(gaming){box(.15,.065,53,1.7,.025,7,'red');line([[.25,.84,40],[1.69,.84,40]],'#cb4943',2);}
  else{seat(.3,.25,43,.32,.14,'clay',13);seat(1.32,.25,43,.32,.14,'deepSage',13);line([[.32,.26,57],[.57,.26,57]],'#f4d9bb',.8);}
 }
 function desk(gaming=false){
  const mat=gaming?'steel':'wood';for(const [x,y]of [[.13,.12],[1.79,.12],[.13,.79],[1.79,.79]])leg(x,y,0,55,mat);
  if(gaming){line([[.18,.15,12],[1.82,.15,46]],'#4c555c',3);box(.04,.05,55,1.92,.9,7,'black');box(.04,.94,57,1.92,.025,2,'red');box(.4,.25,62,1.2,.43,.8,'steel');for(let row=0;row<3;row++)for(let i=0;i<12;i++)box(.52+i*.06,.39+row*.055,63,.045,.035,.7,'white',false);ellipse([1.51,.52,64],4,3,'#a42b2c');}
  else{box(.06,.06,55,1.88,.88,7,'wood');grain(.08,.08,62.4,1.84,.84);box(.2,.15,30,.5,.59,22,'darkWood');for(const z of [34,44]){line([[.22,.755,z],[.68,.755,z]],'#6b4b30',.8);line([[.39,.77,z+4],[.51,.77,z+4]],'#a67a47',2.3);}box(.95,.42,62,.24,.27,1,'cream');line([[.98,.48,64],[1.14,.48,64]],'#74411e',.6);book(1.27,.25,62,.22,.33,3,'#8d9b77');book(1.28,.26,66,.21,.32,2,'#d1aa7d');cylinder(1.72,.42,62,.075,9,'cream');}
 }
 function cabinet(gaming=false){
  const mat=gaming?'steel':'wood';box(.08,.10,5,.11,.8,112,mat);box(1.81,.10,5,.11,.8,112,mat);box(.08,.10,5,1.84,.08,112,mat);box(.08,.10,113,1.84,.8,4,mat);for(const [x,y]of [[.15,.2],[1.72,.2],[.15,.78],[1.72,.78]])leg(x,y,0,7,gaming?'black':'darkWood');
  // Open shelves, shadowed backing and five individually drawn rows of objects.
  box(.19,.18,17,1.62,.025,88,gaming?'black':'darkWood');
  for(const z of [18,46,75,105]){box(.17,.12,z,1.66,.77,3,mat);if(!gaming)grain(.2,.15,z+3.5,1.56,.7);}
  if(gaming){
   for(const z of [26,57,86]){box(.3,.37,z,.43,.47,14,'black');box(.84,.38,z,.5,.47,14,'black');box(1.4,.4,z,.24,.43,14,'red');line([[.34,.86,z+7],[.65,.86,z+7]],'#d1dce0',1);line([[.9,.86,z+7],[1.25,.86,z+7]],'#ba4544',1.5);}
  }else{
   const colors=['#c35d32','#308937','#edbd70','#167f91','#aa4141'];
   for(const z of [22,50,79])for(let i=0;i<8;i++)book(.26+i*.17,.49,z,.12,.34,17+(i%3)*3,colors[(i+(z%3))%colors.length]);
   box(1.72,.13,13,.07,.76,92,'wood');
  }
 }
 function wallArt(gaming=false){
  // A true wall picture, not a thick floor box. The rear plane is y=.025.
  box(.18,.025,48,1.64,.055,68,gaming?'steel':'darkWood');
  add([[.25,.084,54],[1.75,.084,54],[1.75,.084,110],[.25,.084,110]],gaming?'#242b30':'#eee5cf','#bca781',.6);
  const detailStart=faces.length;
  if(rotation===0||rotation===3)if(gaming){
   add([[.38,.09,74],[.68,.09,105],[1.08,.09,105],[.78,.09,74]],'#a92c30');add([[.94,.091,65],[1.24,.091,96],[1.62,.091,96],[1.32,.091,65]],'#d2dbe0');line([[.42,.1,62],[1.58,.1,62]],'#b2373b',2.5);
   add([[.92,.102,76],[1,.102,91],[1.08,.102,76],[1,.102,67]],'#fafaff');
  }else{
   ellipse([1.36,.095,95],10,10,'#d2aa69',0);add([[.26,.10,54],[.81,.10,89],[1.26,.10,54]],'#a0b191');add([[.91,.11,54],[1.42,.11,83],[1.74,.11,54]],'#647e66');
   line([[.58,.13,61],[.58,.13,95]],'#526d52',1.8);for(let j=0;j<4;j++){ellipse([.52,.14,67+j*6],6,2.5,'#718663',-25);ellipse([.64,.14,70+j*5],6,2.5,'#91a079',25);}
  }
  // Coplanar illustration layers must stay above their own background panel.
  for(const face of faces.slice(detailStart))face.key=100+face.order/1000;
 }
 switch(id){
  case 'cozy-chair':chair();break;
  case 'gaming-chair':chair(true);break;
  case 'cozy-desk':desk();break;
  case 'gaming-desk':desk(true);break;
  case 'cozy-plant':foliage(.5,.5,82);for(let i=0;i<5;i++){const a=i*2.4,tip=[.5+Math.cos(a)*.27,.5+Math.sin(a)*.27,101-i*3];stem(.5,.5,25,tip[2]-14,(tip[0]-.5)*.3,(tip[1]-.5)*.3);leaf([.5,.5,tip[2]-18],tip,.12,i+1);}break;
  case 'cozy-lamp':lamp();break;
  case 'cozy-sofa':sofa();break;
  case 'gaming-sofa':sofa(true);break;
  case 'cozy-cabinet':cabinet();break;
  case 'gaming-cabinet':cabinet(true);break;
  case 'cozy-wall-art':wallArt();break;
  case 'gaming-wall-art':wallArt(true);break;
  case 'cozy-bed':{
   for(const [x,y]of [[.1,.1],[.83,.1],[.1,1.8],[.83,1.8]])leg(x,y,0,15,'darkWood');box(.06,.07,14,.88,1.87,9,'wood');box(.07,.05,23,.86,.09,43,'wood');grain(.08,.06,67,.82,.07);seat(.09,.17,23,.82,1.68,'cream',14);seat(.14,.27,37,.72,.37,'cream',9);seat(.09,.72,37,.82,1.14,'sage',7);for(let i=0;i<7;i++){
    const x=.15+i*.1;line([[x,.76,44.3],[x+.018,1.04,44.6],[x-.014,1.34,44.2],[x+.01,1.76,44.3]],'#315d2c',.65,.4);
    line([[x+.018,.78,44.5],[x+.028,1.09,44.6],[x+.012,1.7,44.4]],'#c1db85',.8,.55);
   }line([[.13,.8,44.6],[.5,.81,45],[.87,.8,44.6]],'#e0e8b0',1.4,.8);box(.06,1.87,19,.88,.07,12,'wood');break;
  }
  case 'cozy-rug':{
   add([[.06,.08,.5],[2.94,.08,.5],[2.94,1.92,.5],[.06,1.92,.5]],'#c5b292','#8f8068',.6);
   add([[.17,.18,1],[2.83,.18,1],[2.83,1.82,1],[.17,1.82,1]],'#e3d7be','#b3a17f',.7);
   for(let j=0;j<18;j++){const yy=.22+j*.086;line([[.2,yy,1.2],[2.8,yy,1.2]],j%3?'#c4b59a':'#adbb9b',.65,.7);}
   for(let i=0;i<22;i++){const x=.15+i*.126;line([[x,.03,0],[x,.12,0]],'#c5b292',1);line([[x,1.87,0],[x,1.98,0]],'#c5b292',1);}break;
  }
  case 'cozy-side-table':{
   for(const [x,y]of [[.2,.2],[.7,.2],[.45,.74]])leg(x,y,0,31,'darkWood');cylinder(.5,.5,31,.4,6,'wood');for(let i=0;i<3;i++)line([[.25,.34+i*.12,37.5],[.72,.34+i*.12,37.5]],'#8f6745',.6,.5);cylinder(.47,.49,37,.07,5,'cream');break;
  }
  case 'gaming-pc':{
   for(const [x,y]of [[.2,.2],[.68,.2],[.2,.7],[.68,.7]])leg(x,y,0,5,'black');box(.17,.15,5,.64,.7,71,'black');box(.19,.86,10,.6,.025,61,'steel');box(.22,.887,15,.51,.012,51,['#2f3e46','#34424a','#202b31']);
   const detailStart=faces.length;
   if(rotation===0||rotation===3)for(const z of [26,49]){ellipse([.47,.905,z],9,13,'#10171b',0,'#a93d3f');ellipse([.47,.91,z],5,7,'#9e2c30');ellipse([.47,.915,z],1.5,2,'#d5dfe1');}
   for(const face of faces.slice(detailStart))face.key=100+face.order/1000;
   box(.81,.23,12,.02,.56,55,['#2c353b','#48565e','#252d32']);for(let i=0;i<7;i++)line([[.235+i*.067,.16,76],[.235+i*.067,.66,76]],'#77838a',.6);ellipse([.65,.72,77],1.8,1.2,'#e9ffff');break;
  }
  case 'gaming-monitors':{
   // Two self-supported displays, a single placeable monitor set.
   for(const x of [.54,1.46]){box(x-.21,.3,2,.42,.48,3,'black');cylinder(x,.53,5,.035,33,'steel');box(x-.42,.49,38,.84,.085,48,'black');const start=faces.length;if(rotation===0||rotation===3){add([[x-.37,.578,42],[x+.37,.578,42],[x+.37,.578,82],[x-.37,.578,82]],'#42535d','#20282f',.6);add([[x-.33,.58,45],[x+.33,.58,45],[x+.33,.58,77],[x-.33,.58,77]],x<1?'#cad7d9':'#839ca6');add([[x-.33,.587,45],[x+.33,.587,45],[x+.05,.587,66],[x-.33,.587,57]],'#a92e31');line([[x-.28,.59,72],[x+.2,.59,72]],'#f3ffff',1.1);line([[x-.28,.59,68],[x+.1,.59,68]],'#e0eceb',.7);}for(const face of faces.slice(start))face.key=100+face.order/1000;}
   break;
  }
  case 'gaming-headset':{
   cylinder(.5,.52,0,.3,4,'black');cylinder(.5,.52,4,.035,67,'steel');line([[.3,.52,72],[.7,.52,72]],'#b1bdc4',4);line([[.29,.50,63],[.3,.50,76],[.36,.50,84],[.52,.50,87],[.68,.50,83],[.73,.50,75],[.73,.50,62]],'#262d32',6);box(.22,.43,52,.15,.18,18,'black');box(.67,.43,52,.15,.18,18,'black');box(.23,.42,55,.12,.025,11,'red');box(.69,.42,55,.11,.025,11,'red');line([[.77,.48,56],[.85,.53,49],[.68,.63,48]],'#707f87',2);break;
  }
  case 'gaming-led':{
   cylinder(.5,.5,0,.27,4,'black');box(.445,.45,4,.11,.1,113,'steel');box(.425,.56,8,.15,.025,106,'white');line([[.455,.595,13],[.455,.595,108]],'#eefeff',2.5);box(.4,.42,116,.2,.17,3,'black');break;
  }
  case 'gaming-rig':{
   for(const x of [.2,1.65]){box(x,.12,0,.12,1.74,9,'steel');box(x,.14,9,.12,.13,38,'steel');line([[x+.05,.23,48],[x+.05,1.05,23]],'#56616a',5);}
   box(.23,.15,47,1.5,.48,6,'black');box(.54,.31,53,.86,.09,5,'red');
   // Steering wheel lies on a tilted column above the rear control deck.
   line([[1,.5,52],[1,.73,67]],'#a7b3ba',4);const wheel=[];for(let i=0;i<=28;i++){const a=i/28*Math.PI*2;wheel.push([1+Math.cos(a)*.24,.73+Math.sin(a)*.12,72+Math.sin(a)*11]);}line(wheel,'#171e23',5);line([[.76,.73,72],[1.24,.73,72]],'#a5b0b7',3);line([[1,.73,72],[1,.85,61]],'#a5b0b7',3);ellipse([1,.73,72],3,3,'#b33739');
   box(.57,1.0,12,.85,.79,10,'black');seat(.57,1.01,22,.85,.61,'black',13);box(.56,1.65,29,.88,.14,55,'black');box(.66,1.79,79,.67,.1,9,'black');box(.57,1.8,43,.1,.02,34,'red');box(1.32,1.8,43,.1,.02,34,'red');box(.78,1.79,70,.45,.03,5,'red');
   for(const x of [.68,1.11]){box(x,.18,13,.17,.25,6,'steel');line([[x+.04,.2,20],[x+.04,.37,20]],'#dbe4e7',1);}
   break;
  }
 }
 const rotatedW=rotation%2?d:w,rotatedD=rotation%2?w:d,cx=(rotatedW-rotatedD)*20,cy=(rotatedW+rotatedD)*10;
 const shadow=id.includes('wall-art')||id.includes('rug')?'':(()=>{
  const floor=[[0,0,0],[w,0,0],[w,d,0],[0,d,0]].map(project),offset= id==='cozy-plant'?[7,5]:[5,4];
  const cast=floor.map(([x,y])=>`${fmt(x+offset[0])},${fmt(y+offset[1])}`).join(' ');
  return `<g data-light="screen-upper-left" pointer-events="none"><polygon points="${cast}" fill="#283619" opacity=".13" filter="url(#shadow)"/><polygon points="${floor.map(p=>p.join(',')).join(' ')}" fill="#302619" opacity=".12" filter="url(#shadow)"/></g>`;
 })();
 // Occlusion is decided at the actual projected overlap, not the average center
 // of a tall panel. This prevents books appearing through the back of a cabinet.
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function plane(g){
  const a=project(g[0]),da=depth(g[0]);
  for(let i=1;i<g.length-1;i++){const b=project(g[i]),c=project(g[i+1]),det=cross(a,b,c);if(Math.abs(det)<.001)continue;
   const db=depth(g[i])-da,dc=depth(g[i+1])-da,ax=(db*(c[1]-a[1])-dc*(b[1]-a[1]))/det,ay=((b[0]-a[0])*dc-(c[0]-a[0])*db)/det;
   return q=>da+ax*(q[0]-a[0])+ay*(q[1]-a[1]);}
  const b=project(g.at(-1)),db=depth(g.at(-1))-da,len=(b[0]-a[0])**2+(b[1]-a[1])**2;
  return q=>da+(len?db*((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[1])*(b[1]-a[1]))/len:0)+.005;
 }
 function overlap(a,b){let out=a.slice();const sign=Math.sign(b.reduce((v,p,i)=>v+p[0]*b[(i+1)%b.length][1]-p[1]*b[(i+1)%b.length][0],0));
  for(let i=0;i<b.length&&out.length;i++){const c=b[i],d=b[(i+1)%b.length],input=out;out=[];
   for(let j=0;j<input.length;j++){const p=input[j],q=input[(j+1)%input.length],v=cross(c,d,p)*sign,t=cross(c,d,q)*sign;if(v>=0)out.push(p);if((v>=0)!==(t>=0)){const r=v/(v-t);out.push([p[0]+(q[0]-p[0])*r,p[1]+(q[1]-p[1])*r]);}}}
  return out;
 }
 for(const f of faces){if(!f.geometry)continue;f.plane=plane(f.geometry);f.poly=f.geometry.map(project);
  if(f.poly.length<3||Math.abs(f.poly.reduce((v,p,i)=>v+cross([0,0],p,f.poly[(i+1)%f.poly.length]),0))<.01){const a=f.poly[0],b=f.poly.at(-1),len=Math.hypot(b[0]-a[0],b[1]-a[1])||1,dx=-(b[1]-a[1])*.3/len,dy=(b[0]-a[0])*.3/len;f.poly=[[a[0]+dx,a[1]+dy],[b[0]+dx,b[1]+dy],[b[0]-dx,b[1]-dy],[a[0]-dx,a[1]-dy]];}
 }
 const edges=faces.map(()=>[]),incoming=faces.map(()=>0);
 for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++){const a=faces[i],b=faces[j];if(!a.poly||!b.poly)continue;const o=overlap(a.poly,b.poly);if(o.length<3)continue;const q=o.reduce((v,p)=>[v[0]+p[0]/o.length,v[1]+p[1]/o.length],[0,0]),delta=a.plane(q)-b.plane(q);if(Math.abs(delta)<.002)continue;const first=delta<0?i:j,last=delta<0?j:i;edges[first].push(last);incoming[last]++;}
 const compare=(a,b)=>faces[a].key-faces[b].key||a-b,ready=incoming.map((v,i)=>v?null:i).filter(i=>i!==null).sort(compare),ordered=[],seen=new Set();
 while(ready.length){const i=ready.shift();ordered.push(faces[i]);seen.add(i);for(const j of edges[i])if(--incoming[j]===0){ready.push(j);ready.sort(compare);}}
 faces=[...ordered,...faces.filter((f,i)=>!seen.has(i)).sort((a,b)=>a.key-b.key||a.order-b.order)];
 // The continuous rear panel is the occluder for the rear two cabinet views.
 // Shelf/line intersections can otherwise form a painter-order cycle.
 if(id==='cozy-cabinet'&&(rotation===1||rotation===2)){
  extra.push(`<polygon points="${points([[.08,.1,5],[1.92,.1,5],[1.92,.1,117],[.08,.1,117]])}" fill="${rotation===1?'#b86e2c':'#74411e'}" stroke="#74411e" stroke-width=".7"/>`);
  for(const x of [.16,.5,.85,1.2,1.55,1.84])extra.push(`<polyline points="${points([[x,.098,9],[x,.098,113]])}" fill="none" stroke="${rotation===1?'#74411e':'#b86e2c'}" stroke-width=".65" opacity=".6"/>`);
 }
 if(id==='cozy-cabinet')for(const [x,normal]of [[.08,-1],[1.92,1]]){
  let nx=normal,ny=0;for(let i=0;i<rotation;i++)[nx,ny]=[-ny,nx];if(nx+ny<=0)continue;
  extra.push(`<polygon points="${points([[x,.1,5],[x,.9,5],[x,.9,117],[x,.1,117]])}" fill="${nx>ny?'#b86e2c':'#74411e'}" stroke="#74411e" stroke-width=".7"/>`);
  for(let z=15;z<112;z+=9)extra.push(`<polyline points="${points([[x,.16,z],[x,.45,z+.4],[x,.84,z]])}" fill="none" stroke="#edbd70" stroke-width=".45" opacity=".25"/>`);
 }
 if(id==='cozy-sofa'&&(rotation===1||rotation===2)){
  extra.push(`<polygon points="${points([[.08,.07,26],[1.92,.07,26],[1.92,.07,60],[.08,.07,60]])}" fill="${rotation===1?'#d9d1bd':'#bdb59f'}" stroke="#a69c83" stroke-width=".7"/>`);
  extra.push(`<polyline points="${points([[.12,.069,30],[1.88,.069,30],[1.88,.069,57],[.12,.069,57],[.12,.069,30]])}" fill="none" stroke="#fff7e7" stroke-width=".65"/>`);
 }
 const label=id.replaceAll('-',' ');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="-160 -180 320 320" role="img" aria-label="${label}, aanzicht ${rotation+1}"><defs><filter id="shadow" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="2.5"/></filter>${[...gradients].map(([c,id])=>`<linearGradient id="${id}" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="${c}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".88"/></linearGradient>`).join('')}</defs>${shadow}${faces.map(f=>f.svg).join('')}${extra.join('')}</svg>\n`;
}
for(const [id,width,depth,height]of models.filter(([id])=>id.startsWith('cozy-')))for(let rotation=0;rotation<4;rotation++)await writeFile(new URL(`${id}-${rotation}.svg`,target),create(id,width,depth,rotation));

// Terrastegels blijven exact binnen het bestaande 1×1 tuinpadartikel.
function paving(rotation){
 const turn=([x,y,z])=>rotation===0?[x,y,z]:rotation===1?[1-y,x,z]:rotation===2?[1-x,1-y,z]:[y,1-x,z];
 const pt=v=>{const [x,y,z]=turn(v);return `${fmt((x-y)*40)},${fmt((x+y)*20-z)}`;};
 let shapes='';
 for(let x=0;x<2;x++)for(let y=0;y<2;y++){
  const a=.018+x*.49,b=.018+y*.49,c=a+.474,d=b+.474;
  shapes+=`<polygon points="${[[a,b,0],[c,b,0],[c,d,0],[a,d,0]].map(pt).join(' ')}" fill="#746b52"/><polygon points="${[[a,b,1.8],[c,b,1.8],[c,d,1.8],[a,d,1.8]].map(pt).join(' ')}" fill="${(x+y)%2?'#d6bd8e':'#c9ac7d'}" stroke="#907b59" stroke-width=".55"/>`;
  shapes+=`<path d="M${pt([a+.015,d-.015,1.9])}L${pt([a+.015,b+.015,1.9])}L${pt([c-.015,b+.015,1.9])}" fill="none" stroke="#f5deb0" stroke-width=".65"/>`;
  for(let k=0;k<5;k++){const xx=a+.05+(k*.079)% .35,yy=b+.08+(k*.113)%.32;shapes+=`<path d="M${pt([xx,yy,1.95])}l1 .35" stroke="#8a785d" opacity=".32" stroke-width=".5"/>`;}
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="768" viewBox="-512 -240 1024 768" role="img" aria-label="Cozy natuurstenen tuinpad, aanzicht ${rotation+1}">${shapes}</svg>\n`;
}
for(let r=0;r<4;r++)await writeFile(new URL(`cozy-garden-path-${r}.svg`,target),paving(r));

const {catalog}=await import('../../../site/wiskunde/rekenhuis/config.mjs');
await writeFile(new URL('manifest.json',target),JSON.stringify({profile:'cozy-trial',revision:2,materials:['gebogen tweekleurige bladeren met nerven','bekleding met hoekspanning en zijplooien','eikennerf met knoesten'],shadows:'vloercontact en lokale slagschaduw, schermlicht linksboven in alle rotaties',source:'bronnen/rekenhuis/assets/generate-cozy.mjs',origin:'Eigen vectorillustraties, voortgebouwd op generate-assets.mjs; geen externe beelden.',projection:'screenX=(x-y)*40; screenY=(x+y)*20-z',size:{width:320,height:320},viewBox:[-160,-180,320,320],anchor:{x:160,y:180},outdoor:[{id:'garden-path',footprint:[1,1],size:{width:1024,height:768},anchor:{x:512,y:240},views:[0,1,2,3].map(r=>`assets/cozy-trial/cozy-garden-path-${r}.svg`)}],light:'linksboven; zijvlakken worden na geometrische rotatie belicht',items:catalog.filter(i=>i.style==='cozy-nature').map(i=>({id:i.id,asset:i.asset,footprint:[i.width,i.depth],height:i.height,views:[0,1,2,3].map(rotation=>({rotation,href:`assets/cozy-trial/${i.asset}-${rotation}.svg`}))}))},null,2)+'\n');
