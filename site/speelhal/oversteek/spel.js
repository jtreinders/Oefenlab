'use strict';
const M=OversteekV2,$=id=>document.getElementById(id);
const c=$('board'),g=c.getContext('2d',{alpha:false}),stage=$('stage'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const rd=(k,f)=>{try{return JSON.parse(localStorage.getItem('oversteek-v2-'+k))??f;}catch{return f;}};
const wr=(k,v)=>{try{localStorage.setItem('oversteek-v2-'+k,JSON.stringify(v));}catch{}};
const int=(x)=>Math.max(0,Number(x)||0),randomSeed=()=>crypto.randomUUID?.()||String(Date.now()+Math.random());
const dayKey=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
let theme=rd('theme','modern')==='retro'?'retro':'modern',mode='random',phase='idle',sound=false,bank=int(rd('bank',0)),copper=!!rd('copper',false),skin=!!rd('skin',false),usePad=false,state=M.create(randomSeed()),day=dayKey(),record=0,audio,last=null,nextHop=0,flight=null,cam=0,camX=220,queue=[],gesture=null,fx=[],flash=0,noted=-1,refs=new Map();
const avatar=new Image();avatar.src='asset/avatar-modern.svg';
const suits=['#ff7374','#ffd267','#9a84ff','#41d5b5','#64a9ff','#ff9b60'];
const modernSuits=['#ff5b83','#ffde57','#a977ff','#2fe4c0','#66baff','#ff9b41'];
function chirp(notes){if(!sound)return;try{audio??=new AudioContext();audio.resume().catch(()=>{});notes.forEach(([f,d,at=0],i)=>{const a=audio.currentTime+at,o=audio.createOscillator(),v=audio.createGain();o.type=theme==='retro'?'square':i?'triangle':'sine';o.frequency.setValueAtTime(f,a);v.gain.setValueAtTime(.055,a);v.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(v).connect(audio.destination);o.start(a);o.stop(a+d);});}catch{}}
const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hash=(n)=>{n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;};
function poly(points,fill){g.fillStyle=fill;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();}
function rect(x,y,w,h,fill){g.fillStyle=fill;g.fillRect(x,y,w,h);}
function oval(x,y,rx,ry,fill){g.fillStyle=fill;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
function rgb(hex,d){const v=parseInt(hex.slice(1),16);return '#'+[v>>16,(v>>8)&255,v&255].map(n=>Math.round(clamp(n*d,0,255)).toString(16).padStart(2,'0')).join('');}
const W=600,H=660, ROW=57, BASE=H-145;
function scaleAt(y){return theme==='retro'?1.27:mix(1.38,1.58,clamp(y/H,0,1));}
function project(x,y,z=0){
 const retro=theme==='retro',dx=(x-camX)*scaleAt(y),skew=retro?0:mix(24,-19,clamp(y/H,0,1));
 return [W/2+dx+skew,y+(retro?0:.235*dx)-z];
}
function plane(x,y,w,d,z,col){poly([project(x,y,z),project(x+w,y,z),project(x+w,y+d,z),project(x,y+d,z)],col);}
function block(x,y,w,d,h,col){const [A,B,C,D]=[project(x,y,h),project(x+w,y,h),project(x+w,y+d,h),project(x,y+d,h)];
 if(theme==='retro'){poly([A,B,C,D],col);return;}
 const x2=x+w,y2=y+d;
 poly([D,C,project(x2,y2),project(x,y2)],rgb(col,.70));
 poly([B,C,project(x2,y2),project(x2,y)],rgb(col,.62));
 poly([A,B,C,D],col);
}
// Modern districts use material-specific values: land is light, asphalt is
// the darkest surface, water always stays blue and ballast never reads as grass.
const palettes=[
 {land:'#a0e44e',road:'#445780',rail:'#9871c8',water:'#0498e5',edge:'#bdcbe8',foam:'#9beaff',plant:'#43a864',crown:'#8bdd50',stone:'#b5bde3',petal:'#fff19c'},
 {land:'#d89af6',road:'#503a73',rail:'#c77ad4',water:'#397cf5',edge:'#e0d9fc',foam:'#b6e9ff',plant:'#865bb2',crown:'#f49bab',stone:'#d0bff0',petal:'#fff3ae'},
 {land:'#ffbb60',road:'#4a4470',rail:'#ca776a',water:'#00a3de',edge:'#ffdea5',foam:'#a0e9fa',plant:'#50936b',crown:'#95c853',stone:'#d1aaf0',petal:'#fff0c1'},
 {land:'#68efc3',road:'#34668b',rail:'#8975c9',water:'#00a4f0',edge:'#c1eee0',foam:'#affaff',plant:'#378e87',crown:'#8de6bd',stone:'#9bd8f1',petal:'#fff0ac'},
 {land:'#ff93c0',road:'#52427f',rail:'#bd65a2',water:'#308cf3',edge:'#f8ccea',foam:'#c3eaff',plant:'#9a63b5',crown:'#f5ab87',stone:'#bcb3ee',petal:'#fff3a7'},
];
function lane(r){if(!refs.has(r))refs.set(r,M.lane(state.seed,r));return refs.get(r);}
function vegetation(row,y,variant){
 if(theme==='retro'){for(const x of [-36,454]){plane(x,y+13,22,18,0,'#1c483e');plane(x+4,y+11,14,12,10,'#78bb59');}return;}
 const p=palettes[variant];
 for(const x of [-37,448]){
  const n=hash(row*113+x+variant*7);if(n<.37){block(x+3,y+10,22,24,17,rgb(p.stone,.82));block(x+4,y+12,20,20,22,p.stone);plane(x+7,y+16,12,9,23,'#fff0ef');}
  else {block(x+9,y+20,7,9,12,'#8e6241');block(x,y+12,24,24,24,p.plant);block(x+3,y+13,19,20,35,n>.7?rgb(p.crown,1.08):p.crown);}
 }
}
function drawBlocker(x,y,kind,variant){
 const rt=theme==='retro',p=palettes[variant];
 plane(x-14,y+35,31,9,0,'#1c2b4338');
 if(!rt){
  const key=kind==='stone'?'stone':'tree', [a,b]=project(x,y+40);
  if(OversteekSprites.paint(g,key,a,b,kind==='stone'?35:46,kind==='stone'?35:71,1,kind==='stone'?0:[0,31,-13,28,-19][variant]))return;
 }
 if(kind==='stone'){
  block(x-11,y+20,22,18,8,rt?'#79819c':rgb(p.stone,.82));
  block(x-8,y+18,16,14,13,rt?'#aaaed0':p.stone);
  plane(x-5,y+20,9,5,14,rt?'#c2cacb':'#f0ebfb');
 }else{
  block(x-3,y+28,7,9,11,'#805540');
  block(x-11,y+20,22,19,21,rt?'#498646':p.plant);
  block(x-9,y+19,18,15,28,rt?'#8ccc6b':p.crown);
  plane(x-7,y+20,9,3,29,rt?'#aed77a':rgb(p.crown,1.15));
 }
}
function drawLane(l,y,t){
 const rt=theme==='retro',k=l.kind,v=l.variant??0,p=palettes[v],shade=k==='grass'?(rt?'#37734d':p.land):k==='road'?(rt?'#263346':p.road):k==='rail'?(rt?'#544454':p.rail):(rt?'#19688b':p.water);
 plane(-53,y,546,57,0,shade);plane(-53,y+54,546,3,0,rgb(shade,.68));
 if(k==='grass'){
   for(let x=0;x<440;x+=40){const n=hash(l.row*317+x);
    plane(x+1,y+1,38,53,0,rgb(shade,.91+n*.18));
    if(n>.48){plane(x+12,y+16,4,10,0,rgb(shade,1.35));plane(x+18,y+21,3,7,0,rgb(shade,1.19));}
    if(n>.79){plane(x+29,y+36,3,3,0,rt?(v%2?'#f8cb8f':'#cedfb2'):p.petal);}
   }
   vegetation(l.row,y,v);
   (l.blockers||[]).forEach((x,i)=>drawBlocker(x,y,l.blockerTypes?.[i],v));
 }else if(k==='road'){
   plane(0,y+3,440,2,0,rt?'#b3c5a4':p.edge);plane(0,y+50,440,2,0,rt?'#b3c5a4':p.edge);
   for(let x=14;x<440;x+=49)plane(x,y+28,21,2.4,0,rt?'#c5c6a0':p.edge);
   if(l.row%7===0){for(let j=0;j<4;j++)plane(39+j*11,y+9,4.2,40,0,rt?'#e1e9ce':'#fff2e4');}
   if(!rt)for(let x=18;x<440;x+=31){const n=hash(l.row*59+x);plane(x,y+9+n*32,7,1,0,rgb(shade,1.33));}
 }else if(k==='water'){
   const drift=reduce.matches?0:(t*12*l.dir)%41;
   for(let x=-44;x<450;x+=41){plane(x+drift,y+11,13,1.2,0,rt?'#70c6cf':p.foam);plane(x+drift+13,y+37,8,2,0,rt?'#4eafc6':rgb(p.foam,.83));}
 }else{
   const tr=M.train(l,t);
   for(let x=-10;x<448;x+=18)plane(x,y+10,6,37,0,rt?'#8e765d':rgb(shade,.65));
   plane(-15,y+17,470,3,2,'#d7e1d3');plane(-15,y+38,470,3,2,'#c6cab8');
   for(const x of [6,426]){
    block(x,y+40,8,10,23,'#283746');plane(x+1,y+40,7,8,25,tr.warning||tr.active?(rt?'#ff5257':'#ff343f'):(rt?'#cedcbf':'#f8e7ff'));
    if(tr.warning||tr.active){plane(x,y+29,13,2,1,rt?'#ffb35b':'#ffe052');}
   }
   if(tr.active) drawTrain(tr,l,y);
 }
 for(const o of M.objects(l,t)){
  if(k==='water') drawFloat(o,l,y);
  else if(k==='road') drawVehicle(o,l,y);
 }
 if(l.coin!=null&&!state.collected.has(l.row))drawCoin(l.coin,y+28);
}
function drawCoin(x,y){
 const [a,b]=project(x,y,theme==='retro'?0:5);
 if(theme==='retro'){rect(a-7,b-9,14,18,'#c9862d');rect(a-5,b-11,10,20,'#ffdf67');rect(a-2,b-6,4,12,'#fffcad');}
 else {oval(a,b+9,8,3,'#18262f85');oval(a+2,b,9,12,'#ba722e');oval(a,b,8,12,'#ffe175');oval(a,b,5.6,8.5,'#e49c38');rect(a-1.6,b-4.5,3.2,9,'#fff5b0');}
}
function drawVehicle(o,l,y){
 const rt=theme==='retro',x=o.x,w=o.w,nose=l.dir>0?x+w-7:x+3,tail=l.dir>0?x+3:x+w-7,color=(rt?suits:modernSuits)[(o.color??0)%6],wide=o.type==='truck'||o.type==='bus',roof=o.type==='car'?12:wide?18:16;
 plane(x+1,y+17,w,34,0,'#051a285f');
 if(!rt){
  const [a,b]=project(x+w/2,y+34);
  const hue=[0,32,118,184,212,285][o.color??0]||0;
  if(OversteekSprites.paint(g,o.type,a,b+17,w*scaleAt(y+34),wide?83:66,l.dir,hue,true)){
   if(o.type==='car'&&l.speed>126)plane(l.dir>0?x-12:x+w+1,y+28,12,1,1,'#e1efff5c');
   return;
  }
 }
 for(const a of [x+9,x+w-18]){block(a,y+10,9,5,4,'#102733');block(a,y+43,9,5,4,'#102733');}
 block(x,y+12,w,32,8,color);
 if(o.type==='truck'){
   const cab=l.dir>0?x+w-26:x+2,body=l.dir>0?x+3:x+29;
   block(body,y+13,w-30,30,roof,rt?'#d0ddd1':'#fff3df');block(cab,y+15,23,25,roof-4,color);
   for(let j=8;j<w-31;j+=13)plane(body+j,y+15,1,24,roof+1,rt?'#a4b9b6':'#b8aed5');
   plane(l.dir>0?cab+15:cab+4,y+18,5,19,roof-3,'#205977');
 }else if(o.type==='bus'){
   block(x+3,y+14,w-6,28,roof,color);
   for(let i=8;i<w-14;i+=13){plane(x+i,y+18,9,3,roof+1,'#154b64');plane(x+i,y+36,9,3,roof+1,'#1f627a');}
   plane(nose-1,y+20,4,15,roof+1,'#1a617c');
 }else{
   block(x+w*.23,y+16,w*.52,22,roof,color);
   plane(x+w*.29,y+18,w*.37,18,roof+1,'#134762');plane(x+w*.34,y+19,w*.25,1.8,roof+2,'#9bdeee');
 }
 for(const dy of [16,36])plane(nose,y+dy,5,4,8,'#fff2a1');
 plane(tail,y+18,4,4,8,'#ff273e');plane(tail,y+34,4,4,8,'#ff273e');
}
function drawFloat(o,l,y){
 const x=o.x,w=o.w,t=o.type,dir=l.dir,rt=theme==='retro';
 plane(x+(dir>0?-18:4),y+25,w+14,2,0,'#9be5df');plane(x+(dir>0?-25:12),y+37,w+22,1,0,'#67bcc9');
 if(theme!=='retro'){
  const [a,b]=project(x+w/2,y+34);
  if(OversteekSprites.paint(g,t,a,b+13,w*scaleAt(y+34),t==='log'?52:68,dir,t==='boat'?[0,29,150,185,305,330][o.color??0]:0,true))return;
 }
 if(t==='log'){
   block(x+1,y+14,w-2,28,7,'#ad6339');block(x+2,y+16,w-4,23,10,'#c98751');
   for(let j=0;j<3;j++)plane(x+8+j*4,y+21+j*6,w-20,1.4,11,j%2?'#ffe1a0':'#865234');
   for(const end of [4,w-10])plane(x+end,y+17,5,20,11,'#ebaf70');
 }else{
   const nose=dir>0?x+w:x,end=dir>0?x:x+w;
   poly([project(end,y+16,5),project(nose-dir*11,y+16,5),project(nose,y+27,5),project(nose-dir*11,y+40,5),project(end,y+40,5)],rt?'#f5cd73':'#ffdb68');
   block(x+6,y+20,w-16,16,7,rt?'#e98d67':modernSuits[(o.color??0)%6]);plane(x+15,y+22,w-33,11,8,'#346c8c');
   block(dir>0?x+8:x+w-22,y+21,14,12,14,'#deeee0');plane(dir>0?x+12:x+w-19,y+23,7,7,15,'#2d6c88');
 }
}
function drawTrain(tr,l,y){
 plane(tr.x,y+13,tr.w,34,0,'#062b3d');
 const nose=l.dir>0?tr.x+tr.w-24:tr.x+3;
 if(theme!=='retro'){
  let ready=false;
  for(let j=0;j<3;j++){
   const [a,b]=project(tr.x+(tr.w/3)*(j+.5),y+34);
   ready=OversteekSprites.paint(g,'train',a,b+15,(tr.w/3-2)*scaleAt(y+34),68,l.dir,j===1?20:0,true)||ready;
  }
  if(ready)return;
 }
 for(let j=0;j<3;j++){
   const x=tr.x+j*65;block(x+1,y+12,62,34,13,j===1?'#e4d8c6':'#75b2b4');block(x+3,y+14,58,27,21,j===1?'#edb08b':'#4b8599');
   for(let i=7;i<50;i+=13){plane(x+i,y+18,9,5,22,'#192e55');plane(x+i,y+33,9,4,22,'#293f62');}
 }
 block(nose,y+14,20,29,25,'#f77d66');plane(l.dir>0?nose+15:nose+1,y+20,4,16,26,'#fff1c8');
}
const frog=['..22..22..','..22..22..','..111111..','1111111111','1.111111.1','..133131..','..111111..','..111111..','111....111'];
function drawHero(x,y,jump){
 const [a,b]=project(x,y),tile=40*scaleAt(y);oval(a,b+4,tile*.25-jump*.14,tile*.085,'#19234079');
 if(theme==='retro'){const colors={'1':skin?'#ffd477':'#a7f669','2':'#eefbb1','3':'#26533e'};frog.forEach((s,j)=>[...s].forEach((q,i)=>{if(q!=='.')rect(Math.round(a-13+i*2.6),Math.round(b-19+j*2.6-jump),2.6,2.6,colors[q]);}));return;}
 if(avatar.complete&&avatar.naturalWidth){g.save();if(skin)g.filter='hue-rotate(302deg) saturate(1.3)';const w=tile*.67,h=w*1.10;g.drawImage(avatar,a-w/2,b-h+jump*-1+6,w,h);g.restore();}
 else block(x-10,y-12,20,18,17,skin?'#eaa074':'#68f3cf');
}
function draw(now,dt){
 const target=Math.max(0,state.bestRow-1),rt=theme==='retro',targetX=clamp(state.x,147,293);
 cam=reduce.matches?target:mix(cam,target,Math.min(1,dt*12+Math.max(0,target-cam)*.035));
 camX=reduce.matches?targetX:mix(camX,targetX,Math.min(1,dt*10));
 rect(0,0,W,H,rt?'#101b2c':'#273254');
 for(let r=Math.floor(cam)+14;r>=Math.max(-7,Math.floor(cam)-7);r--){
  const y=BASE-(r-cam)*ROW;
  if(y<-153||y>H+115)continue;
  if(r<0){drawLane({kind:'grass',row:r,variant:0},y,state.time);continue;}
  drawLane(lane(r),y,state.time);
 }
 const frac=flight?clamp((now-flight.at)/80,0,1):1, easing=frac*(2-frac);
 const px=reduce.matches||!flight?state.x:mix(flight.x,state.x,easing);
 const pr=reduce.matches||!flight?state.row:mix(flight.row,state.row,easing);
 drawHero(px,BASE+29-(pr-cam)*ROW,reduce.matches?0:Math.sin(frac*Math.PI)*13);
 for(let i=fx.length-1;i>=0;i--){
  const f=fx[i],p=(now-f.at)/650;if(p>1){fx.splice(i,1);continue;}
  const [x,y]=project(f.x,BASE+29-(f.row-cam)*ROW,16+p*27);
  g.globalAlpha=1-p;g.fillStyle='#ffe28a';g.font='900 23px system-ui';g.textAlign='center';g.fillText('+1',x,y);g.globalAlpha=1;
 }
 if(flash>0&&!reduce.matches){rect(0,0,W,H,'rgba(239,92,70,'+(flash*.29)+')');flash=Math.max(0,flash-dt*3);}
}
let bot=null;
function recordKey(){return mode==='daily'?'best-daily-'+day:'best-random';}
function status(s){$('status').textContent=s;}
function stats(){
 $('score').textContent=state.bestRow;$('coins').textContent=state.coins;$('record').textContent=bot?'—':record;$('bank').textContent=bank;
 $('variant').textContent=copper?(skin?'Standaard uiterlijk':'Koperen uiterlijk kiezen'):'Koperen uiterlijk · 15 munten';
 $('variant').disabled=!!bot||(!copper&&bank<15);
 if(!copper)$('vaultHint').textContent=bank<15?'Nog '+(15-bank)+' munten nodig.':'Ruil je munten voor het koperen uiterlijk.';
 else $('vaultHint').textContent=skin?'Koperen uiterlijk actief.':'Standaard uiterlijk actief.';
}
function style(t){
 theme=t;document.body.dataset.theme=t;
 for(const k of ['modern','retro'])$(k).setAttribute('aria-pressed',String(k===t));
 wr('theme',t);
}
function show(k,h,msg,btn){
 $('coverLabel').textContent=k;$('heading').textContent=h;$('message').textContent=msg;$('action').textContent=btn;
 $('cover').hidden=false;
}
function reset(go=false,demo=false){
 day=dayKey();state=M.create(demo?'demo-'+randomSeed():mode==='daily'?'dag-'+day:randomSeed());
 bot=demo?OversteekDemo.create(M,state):null;
 $('demo').setAttribute('aria-pressed',String(!!bot));$('demo').textContent=bot?'Stop demo':'Computer laten spelen';
 $('demoStop').hidden=!bot;
 record=int(rd(recordKey(),0));phase=go?'run':'idle';queue=[];flight=null;nextHop=0;cam=0;camX=220;fx=[];flash=0;noted=-1;
 refs.clear();$('cover').hidden=go;$('pause').disabled=!go;$('pause').textContent='❚❚';$('pause').setAttribute('aria-label','Pauze');$('pause').title='Pauze';$('notice').hidden=true;
 status(bot?'Computer speelt. Geen invloed op je munten of record.':'');
 if(!go)show(mode==='daily'?'DAGROUTE':'EINDELOOS · ARCADE','Haal de overkant. En de volgende.','Tik op het veld om vooruit te springen. Veeg om een andere kant op te gaan.','Speel');
 stats();
}
function pause(){
 if(phase==='run'){
  phase='pause';queue=[];$('pause').textContent='▶';$('pause').setAttribute('aria-label','Hervat');$('pause').title='Hervat';
  show('PAUZE','Adempauze','Het verkeer en de vlotten wachten op je.','Verder');$('action').focus();
 }else if(phase==='pause'){
  phase='run';$('cover').hidden=true;$('pause').textContent='❚❚';$('pause').setAttribute('aria-label','Pauze');$('pause').title='Pauze';$('pause').focus();
 }
}
function lose(){
 if(phase==='end')return;
 phase='end';queue=[];flash=.72;$('pause').disabled=true;$('notice').hidden=true;
 show(bot?'DEMO AFGELOPEN':'RUN AFGELOPEN',bot?'Computer: '+state.bestRow+' rijen':'Nog één oversteek?',state.reason+' · '+state.bestRow+' rijen · '+state.coins+' munten',bot?'Nieuwe demo':'Opnieuw');
 status(state.reason+' Afstand: '+state.bestRow+'.');chirp([[143,.18],[97,.22,.07]]);
}
const vectors={up:[0,1],down:[0,-1],left:[-1,0],right:[1,0]};
function hop(direction,now){
 if(phase!=='run')return;
 const [dx,dy]=vectors[direction],oldX=state.x,oldRow=state.row,n=state.coins,best=state.bestRow;
 if(!M.hop(state,dx,dy)){if(state.blocked){chirp([[145,.06]]);status("Obstakel. Zoek een opening ernaast.");}return;}
 flight={x:oldX,row:oldRow,at:now};
 nextHop=now+70;
 if(state.coins>n){if(!bot){bank+=state.coins-n;wr('bank',bank);}fx.push({row:state.row,x:state.x,at:now});chirp([[554,.08],[740,.14,.05]]);status('Munt gepakt.');}
 else chirp([[dy>0?255:212,.055]]);
 if(!bot&&state.bestRow>record){record=state.bestRow;wr(recordKey(),record);}
 if(state.bestRow>best&&state.bestRow%25===0)chirp([[392,.1],[523,.15,.07],[784,.2,.13]]);
 if(state.phase==='lost')lose();stats();
}
function input(dir,repeat=false){
 if(bot||phase==='pause')return;
 if(phase!=='run')reset(true);
 const now=performance.now();
 if(now>=nextHop&&!queue.length){hop(dir,now);return;}
 if(queue.length<5&&(!repeat||!queue.length))queue.push(dir);
}
function warning(){
 if(phase!=='run')return;
 let row=-1;
 for(let a=state.row;a<=state.row+2;a++){
  const l=lane(a);if(l.kind==='rail'){const tr=M.train(l,state.time);if(tr.warning||tr.active){row=a;break;}}
 }
 const bar=$('notice');
 if(row!==-1){
  if(bar.hidden){bar.textContent='TREIN IN AANTOCHT';bar.hidden=false;}
  if(noted!==row){noted=row;status('Trein in aantocht.');chirp([[330,.08],[330,.1,.13]]);}
 }else {bar.hidden=true;noted=-1;}
}
function setMode(m){
 if(mode===m&&!bot)return;
 mode=m;for(const k of ['random','daily'])$(k).setAttribute('aria-pressed',String(k===m));
 $('modeHint').textContent=m==='daily'?'Dezelfde route voor iedereen. Morgen een nieuwe.':'Elke nieuwe run krijgt een andere route.';
 reset(false);
}
$('modern').onclick=()=>style('modern');$('retro').onclick=()=>style('retro');
$('random').onclick=()=>setMode('random');$('daily').onclick=()=>setMode('daily');
function stopDemo(){
 reset(false);
 $('demo').focus({preventScroll:true});
}
$('demo').onclick=()=>{if(bot){stopDemo();return;}reset(true,true);$('demoStop').focus({preventScroll:true});};
$('demoStop').onclick=stopDemo;
const game=$('game'),fullscreen=$('fullscreen');
let overlayFull=false, savedScroll=0, fullPending=false;
function syncFull(){
 const active=overlayFull||document.fullscreenElement===game;
 const label=active?'Volledig scherm verlaten':'Volledig scherm';
 fullscreen.setAttribute('aria-pressed',String(active));fullscreen.setAttribute('aria-label',label);
 fullscreen.title=label;fullscreen.textContent=active?'⤡':'⛶';
}
function setOverlayFull(on){
 if(on)savedScroll=window.scrollY;
 overlayFull=on;game.classList.toggle('game-expanded',on);
 document.body.classList.toggle('oversteek-expanded',on);syncFull();
 if(!on)window.scrollTo(0,savedScroll);
}
fullscreen.onclick=async()=>{
 if(fullPending)return;
 if(overlayFull){setOverlayFull(false);return;}
 if(document.fullscreenElement===game){await document.exitFullscreen().catch(()=>{});return;}
 fullPending=true;
 try{
  if(document.fullscreenEnabled&&game.requestFullscreen){await game.requestFullscreen();if(document.fullscreenElement===game){syncFull();return;}}
 }catch{}
 finally{fullPending=false;}
 // In browsers that do not support native fullscreen for a canvas (including
 // some phone browsers), fill the visual viewport with the same game.
 setOverlayFull(true);fullscreen.focus({preventScroll:true});
};
document.addEventListener('fullscreenchange',syncFull);
$('pause').onclick=pause;
$('action').onclick=()=>{if(phase==='pause'){pause();return;}reset(true,!!bot);$('pause').focus();};
$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',String(sound));$('sound').textContent=sound?'Geluid aan':'Geluid uit';chirp([[520,.09]]);};
$('buttons').onclick=()=>{usePad=!usePad;$('buttons').setAttribute('aria-pressed',String(usePad));$('buttons').textContent=usePad?'Pijlen verbergen':'Pijlen tonen';$('pad').hidden=!usePad;};
$('variant').onclick=()=>{
 if(bot)return;
 if(!copper){if(bank<15)return;bank-=15;wr('bank',bank);copper=true;wr('copper',true);skin=true;}else skin=!skin;
 wr('skin',skin);stats();chirp([[440,.1],[660,.16,.08]]);
};
document.querySelectorAll('[data-move]').forEach(el=>el.onclick=()=>input(el.dataset.move));
const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right',' ':'up'};
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey&&e.key===' ')return;
 if(e.key==='Escape'){if(overlayFull){e.preventDefault();setOverlayFull(false);fullscreen.focus({preventScroll:true});return;}if(bot){e.preventDefault();stopDemo();return;}if(phase==='run'||phase==='pause'){e.preventDefault();pause();}return;}
 if(e.target.closest?.('aside')||e.key===' '&&e.target.closest?.('button'))return;
 const dir=keys[e.key]??keys[e.key.toLowerCase()];if(!dir||phase==='pause')return;
 e.preventDefault();input(dir,e.repeat);
});
function classify(dx,dy){return Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');}
stage.addEventListener('pointerdown',e=>{
 if(bot||!e.isPrimary||e.button!==0||e.target.closest('button')||phase==='pause')return;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,fired:false};stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId||gesture.fired)return;
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
 if(Math.max(Math.abs(dx),Math.abs(dy))>=9){gesture.fired=true;input(classify(dx,dy));}
});
stage.addEventListener('pointerup',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const {x,y,fired}=gesture;gesture=null;
 if(!fired){const dx=e.clientX-x,dy=e.clientY-y;input(Math.max(Math.abs(dx),Math.abs(dy))>=9?classify(dx,dy):'up');}
});
stage.addEventListener('pointercancel',()=>gesture=null);
document.addEventListener('visibilitychange',()=>{last=null;if(document.hidden&&phase==='run')pause();});
function loop(now){
 const dt=last===null?0:Math.min(.04,(now-last)/1000);last=now;
 if(phase==='run'){
  if(bot)OversteekDemo.advance(bot,dt,direction=>hop(direction,now));else M.step(state,dt);
  if(state.phase==='lost')lose();
  else if(queue.length&&now>=nextHop)hop(queue.shift(),now);
  warning();
  if(refs.size>60)for(const r of refs.keys())if(r<state.bestRow-27)refs.delete(r);
 }
 OversteekMusic.set(sound&&theme==='modern'&&phase==='run',audio);
 draw(now,dt);requestAnimationFrame(loop);
}
style(theme);reset(false);requestAnimationFrame(loop);
