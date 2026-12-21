(()=>{"use strict";
const {DT,R,Race,courses,surface,obstacle,key}=Knikker, el=id=>document.getElementById(id);
const canvas=el("field"),ctx=canvas.getContext("2d"),screen=el("screen"),overlay=el("overlay"),courseList=el("courses"),start=el("start"),pause=el("pause"),menuButton=el("menuButton"),toast=el("toast");
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
let selected=0,race=new Race(courses[0]),mode="menu",audio=null,muted=true,pressed=new Set(),pointers=new Map(),particles=[],trail=[],lastTrail=0,lastHUD=0,toastUntil=0,toastText="",visual=0,camX=0,camZ=0,ratio=1,cw=1000,ch=610,s=40,accumulator=0,last=0;
let three=false, optics=null, camY=0;
const colors={
 normal:["#314868","#425880","#294263"],ice:["#763f9e","#8449b4","#6a3d8e"],boost:["#9b6828","#a98138","#855b25"]
};
function read(k,d){try{return JSON.parse(localStorage.getItem("oefenlab.knikkerkoorts."+k))??d;}catch{return d;}}
function write(k,v){try{localStorage.setItem("oefenlab.knikkerkoorts."+k,JSON.stringify(v));}catch{}}
three=read("view", "iso")==="3d";
let records=read("records",{});if(typeof records!=="object"||records===null)records={};
muted=!read("sound",false);
function note(seq){if(muted)return;try{
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
 audio ||=new Audio();if(audio.state==="suspended")audio.resume().catch(()=>{});
 let now=audio.currentTime;
 for(const [hz,d,type="sine"] of seq){const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=hz;o.connect(g);g.connect(audio.destination);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.09,now+.012);g.gain.exponentialRampToValueAtTime(.0001,now+d);o.start(now);o.stop(now+d+.005);now+=d*.68;}
 }catch{}}
function soundUI(){el("sound").textContent=muted?"Geluid uit":"Geluid aan";el("sound").setAttribute("aria-pressed",String(!muted));}
soundUI();el("sound").onclick=()=>{muted=!muted;write("sound",!muted);soundUI();note([[493,.08],[659,.12]]);};
function say(msg){el("announce").textContent=msg;}
function flash(msg){toastText=msg;toastUntil=visual+2.25;toast.textContent=msg;}
function select(i){selected=i;race=new Race(courses[i]);particles=[];trail=[];lastTrail=visual;camX=race.x;camZ=race.z;camY=race.y;points();for(const b of courseList.children)b.setAttribute("aria-pressed",String(+b.dataset.i===selected));}
for(let i=0;i<courses.length;i++){const c=courses[i],b=document.createElement("button");b.type="button";b.className="course";b.dataset.i=i;b.setAttribute("aria-pressed",String(i===0));const t=document.createElement("strong"),small=document.createElement("span");t.textContent=c.name;small.textContent=c.level;b.append(t,small);b.onclick=()=>select(i);courseList.append(b);}
function clock(t){return Math.max(0,t).toFixed(1).replace(".",",");}
function recordKey(){return race.course.id+(three?"-3d":"")}
function syncView(){
 const label=three?"3D-volgcamera":"Bovenaanzicht";
 el("iso").setAttribute("aria-pressed",String(!three));
 el("depth").setAttribute("aria-pressed",String(three));
 el("viewLabel").textContent=three?"3D-VOLGCAMERA":"OVERZICHT";
 canvas.setAttribute("aria-label","Knikkerbaan: "+label);
 screen.dataset.view=three?"3d":"iso";
}
function setView(value){
 if(mode!=="menu"||value===three)return;
 three=value;write("view",three?"3d":"iso");syncView();select(selected);
 say(three?"3D-volgcamera gekozen.":"Bovenaanzicht gekozen.");
}
el("iso").onclick=()=>setView(false);el("depth").onclick=()=>setView(true);syncView();
function points(){
 el("courseName").textContent=race.course.name;
 el("time").textContent=clock(race.course.seconds-race.time);
 el("progress").textContent=race.checkpoint+" / "+race.course.checkpoints.length;
 const r=records[recordKey()];el("best").textContent=Number.isFinite(r)?clock(r)+" s":"—";
}
function clearKeys(){pressed.clear();pointers.clear();for(const b of document.querySelectorAll(".held"))b.classList.remove("held");}
function showMenu(){mode="menu";select(selected);toastUntil=0;updateMode();}
function play(){select(selected);race.start();mode="running";toastUntil=0;updateMode();say("Baan "+race.course.name+" gestart.");}
function toggle(){if(mode==="running"||mode==="paused"){race.pause();mode=race.status;updateMode();}}
function updateMode(){
 const show=mode!=="running";overlay.hidden=!show;pause.disabled=mode==="menu"||mode==="won"||mode==="lost";
 pause.textContent=mode==="paused"?"Verder":"Pauze";courseList.hidden=el("views").hidden=mode!=="menu";menuButton.hidden=mode==="menu";
 clearKeys();canvas.tabIndex=0;
 if(mode==="menu"){
  el("kicker").textContent="KIES JE BAAN";el("overlayTitle").textContent="En rollen maar.";el("overlayText").textContent="Je knikker rolt door. Rem vóór de bocht, niet erna.";start.textContent="Speel";
 } else if(mode==="paused"){
  el("kicker").textContent="PAUZE";el("overlayTitle").textContent="Even op de rem.";el("overlayText").textContent="De klok staat stil.";start.textContent="Verder";
 } else if(mode==="won"){
  const rec=records[recordKey()];const medal=race.time<=race.course.gold?"GOUD":race.time<=race.course.silver?"ZILVER":"BRONS";el("kicker").textContent=medal+(rec===race.time?" · PERSOONLIJK RECORD":" · FINISH");el("overlayTitle").textContent=clock(race.time)+" seconden!";el("overlayText").textContent=race.collected.size+"/"+race.course.gems.length+" kristallen · "+race.falls+" "+(race.falls===1?"val":"vallen");start.textContent=selected<courses.length-1?"Volgende baan":"Nog een keer";
 } else if(mode==="lost"){
  el("kicker").textContent="TIJD OM";el("overlayTitle").textContent="Net te laat.";el("overlayText").textContent="Neem de binnenbocht en rem vóór de rand.";start.textContent="Opnieuw";
 }
 if(mode==="running")canvas.focus({preventScroll:true});else if(mode!=="menu")start.focus({preventScroll:true});
}
start.onclick=()=>{if(mode==="paused"){toggle();return;}if(mode==="won"&&selected<courses.length-1)selected++;play();};
pause.onclick=toggle;menuButton.onclick=showMenu;
const controls=new Set(["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Space","KeyW","KeyA","KeyS","KeyD","KeyZ","KeyQ"]);
addEventListener("keydown",e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target instanceof HTMLInputElement)return;
 if((e.code==="KeyP"||e.code==="Escape")&&!e.repeat&&(mode==="running"||mode==="paused")){e.preventDefault();toggle();}
 if(e.code==="KeyR"&&!e.repeat&&mode!=="menu"){e.preventDefault();play();}
 if(controls.has(e.code)&&mode==="running"&&!(e.code==="Space"&&e.target instanceof HTMLButtonElement)){e.preventDefault();pressed.add(e.code);}
});
addEventListener("keyup",e=>pressed.delete(e.code));addEventListener("blur",()=>{clearKeys();if(mode==="running")toggle();});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&mode==="running")toggle();});
document.querySelectorAll("[data-key]").forEach(b=>{
 const release=e=>{pointers.delete(e.pointerId);if(!Array.from(pointers.values()).includes(b.dataset.key))b.classList.remove("held");};
 b.addEventListener("pointerdown",e=>{if(mode!=="running")return;e.preventDefault();b.setPointerCapture(e.pointerId);pointers.set(e.pointerId,b.dataset.key);b.classList.add("held");});
 for(const type of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(type,release);
 b.addEventListener("contextmenu",e=>e.preventDefault());
});
function inputs(){
 const p=c=>pressed.has(c)||Array.from(pointers.values()).includes(c);
 return {x:+(p("ArrowRight")||p("KeyD"))-+(p("ArrowLeft")||p("KeyA")||p("KeyQ")),z:+(p("ArrowDown")||p("KeyS"))-+(p("ArrowUp")||p("KeyW")||p("KeyZ")),brake:p("Space")};
}
function spark(count,col,x=race.x,z=race.z){if(reduce.matches)return;for(let i=0;i<count;i++){const a=i/count*Math.PI*2;particles.push({x,z,y:race.y+.26,vx:Math.cos(a)*2.1,vz:Math.sin(a)*2.1,vy:.7+(i%6)*.33,col,t:.52+(i%4)*.1});}}
function event(ev){
 if(ev==="start")note([[330,.08],[440,.08],[660,.16]]);
 if(ev==="boost"){flash("TURBO");spark(10,"#ffc465");note([[330,.07],[660,.16,"triangle"]]);}
 if(ev==="bump"){spark(9,"#ff5b83");note([[160,.14,"triangle"]]);}
 if(ev==="fall"){flash("VAL  ·  −3 SEC");say("Van de baan. Drie strafseconden.");spark(12,"#ff5b83");note([[440,.08,"triangle"],[220,.15,"triangle"]]);}
 if(ev==="respawn"){camX=race.x;camZ=race.z;camY=race.y;trail=[];}
 if(ev==="gem"){spark(9,"#82fff3");flash("KRISTAL  ·  "+race.collected.size+"/"+race.course.gems.length);note([[780,.05],[1175,.1]]);}
 if(ev==="checkpoint"){flash("CONTROLEPUNT  "+race.checkpoint+"/"+race.course.checkpoints.length);say("Controlepunt "+race.checkpoint);spark(16,"#80fff1");note([[392,.07],[523,.15]]);}
 if(ev==="won"){const k=recordKey();if(!records[k]||race.time<records[k]){records[k]=race.time;write("records",records);}spark(26,"#ffe576");note([[392,.1],[523,.1],[659,.11],[784,.28]]);mode="won";say("Finish in "+clock(race.time)+" seconden.");points();updateMode();}
 if(ev==="lost"){mode="lost";note([[392,.1],[260,.2]]);say("Tijd om.");points();updateMode();}
}
function resize(){
 const w=screen.clientWidth,h=screen.clientHeight;if(!w||!h)return;
 ratio=Math.min(2,devicePixelRatio||1);cw=w;ch=h;
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);}
 s=Math.max(24,Math.min(w/14.3,h/8.2));
}
new ResizeObserver(resize).observe(screen);resize();
function project(x,z,y=0){
 if(optics)return optics.project(x,z,y);
 return [cw*.49+(x-camX)*s+(z-camZ)*s*.17,ch*.55+(z-camZ)*s*.62-y*s*.53];
}
function scaler(x,z,y=0){return optics?optics.scale(x,z,y):s}
function path(points,fill,line,width=1){ctx.beginPath();for(let i=0;i<points.length;i++){const [x,y]=points[i];if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke();}}
function line(a,b,color,width=1){ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
function oval(x,y,rx,ry,fill,stroke,width=1){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
function sky(){
 const g=ctx.createLinearGradient(0,0,cw,ch);g.addColorStop(0,"#15102d");g.addColorStop(.52,"#352063");g.addColorStop(1,"#150f2b");ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
 const rg=ctx.createRadialGradient(cw*.6,ch*.2,1,cw*.6,ch*.2,cw*.68);rg.addColorStop(0,"#d166fc46");rg.addColorStop(1,"#8d70ed00");ctx.fillStyle=rg;ctx.fillRect(0,0,cw,ch);
 const aura=ctx.createRadialGradient(cw*.14,ch*.85,0,cw*.14,ch*.85,cw*.34);aura.addColorStop(0,"#237fbb45");aura.addColorStop(1,"#237fbb00");ctx.fillStyle=aura;ctx.fillRect(0,0,cw,ch);
 for(let i=0;i<74;i++){const x=((cw*((i*97%971)/971)-camX*(2+i%4))%cw+cw)%cw,y=((ch*((i*139%827)/827)-camZ*2)%ch+ch)%ch;ctx.fillStyle=i%11===0?"#9d8bd4":"#77649b90";ctx.fillRect(x,y,i%11===0?2:1,1);}
 for(let i=-38;i<=42;i+=3){
  line(project(i,-90,-7.2),project(i,100,-7.2),"#8670c82c");
  line(project(-90,i,-7.2),project(95,i,-7.2),"#8670c82c");
 }
 // Distant suspended columns, quiet enough for the route silhouette.
 for(let i=0;i<18;i++){
  const x=-10+(i*59%47),z=-12+(i*41%46),y=-4.5;
  if(race.course.tiles.has(key(x,z)))continue;
  const a=project(x,z,y),b=project(x+.6,z,y),c=project(x+.6,z+.6,y),d=project(x,z+.6,y),e=project(x,z+.6,y-2.7),f=project(x+.6,z+.6,y-2.7);
  path([d,c,f,e],"#241a40");path([a,b,c,d],"#4a376c");
 }
}
function sky3(){
 const g=ctx.createLinearGradient(0,0,0,ch);
 g.addColorStop(0,"#110d2f");g.addColorStop(.52,"#592360");g.addColorStop(1,"#181337");
 ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
 const halo=ctx.createRadialGradient(cw*.62,ch*.24,1,cw*.62,ch*.24,cw*.64);
 halo.addColorStop(0,"#fa82c049");halo.addColorStop(1,"#2c124800");
 ctx.fillStyle=halo;ctx.fillRect(0,0,cw,ch);
 for(let i=0;i<60;i++){
  const x=((cw*((i*97%971)/971)-camX*.7)%cw+cw)%cw,y=(i*139%827)/827*ch*.46;
  ctx.fillStyle=i%13===0?"#cba5ea":"#77649b90";ctx.fillRect(x,y,i%13===0?2:1,1);
 }
 // Layered city silhouettes emphasize height without obscuring course edges.
 for(let i=0;i<38;i++){
  const x=((i*cw*.05-camX*(i%2?1.1:1.9))%(cw*1.9)+cw*1.9)%(cw*1.9)-cw*.4;
  const w=cw*(.025+i%4*.007),h=ch*(.045+(i*19%29)*.007),base=ch*(.38+i%2*.085);
  ctx.fillStyle=i%2?"#35214f":"#2c214d";ctx.fillRect(x,base-h,w,h);
  ctx.fillStyle="#ad6fad61";for(let j=0;j<5;j++)if(h>12+j*10)ctx.fillRect(x+w*.33,base-h+7+j*10,w*.21,2);
 }
 for(let x=Math.floor(camX)-22;x<camX+22;x+=3)
  line(project(x,camZ-24,-4),project(x,camZ+4,-4),"#a87dff2c");
 for(let z=Math.floor(camZ)-24;z<camZ+4;z+=2)
  line(project(camX-25,z,-4),project(camX+25,z,-4),"#a87dff2c");
}
function tile(t,tiles){
 const x=t.x,z=t.z,h=t.base,dx=t.gx,dz=t.gz;
 if(optics&&!optics.visible(x,z+1,h+Math.max(0,dx)+Math.max(0,dz)))return;
 const A=project(x,z,h),B=project(x+1,z,h+dx),C=project(x+1,z+1,h+dx+dz),D=project(x,z+1,h+dz);
 if([A,B,C,D].every(p=>p[0]<-2)||[A,B,C,D].every(p=>p[0]>cw+2))return;
 if([A,B,C,D].every(p=>p[1]>ch+ch*.45)||[A,B,C,D].every(p=>p[1]<-ch*.35))return;
 const pal=colors[t.mat],course=race.course,down=!tiles.has(key(x,z+1)),right=!tiles.has(key(x+1,z)),up=!tiles.has(key(x,z-1)),left=!tiles.has(key(x-1,z));
 if(down){path([D,C,project(x+1,z+1,h+dx+dz-.58),project(x,z+1,h+dz-.58)],course.wall,"#211733");line(project(x,z+1,h+dz-.25),project(x+1,z+1,h+dx+dz-.25),"#e1c4ff47");}
 if(right&&(!optics||camX>x+1))path([B,C,project(x+1,z+1,h+dx+dz-.58),project(x+1,z,h+dx-.58)],"#37274c","#221631");
 if(left&&optics&&camX<x)path([A,D,project(x,z+1,h+dz-.58),project(x,z,h-.58)],"#37274c","#221631");
 path([A,B,C,D],pal[(x*17+z*13)%3],"#171a344c",.7);
 if(up||left||down||right){ctx.shadowColor=course.color;ctx.shadowBlur=6;if(up)line(A,B,course.color,1.8);if(left)line(A,D,course.color,1.8);if(down)line(D,C,course.color,1.8);if(right)line(B,C,course.color,1.8);ctx.shadowBlur=0;}
 if(down){const m=project(x+.47,z+1,h+dz+dx*.47-.36);const n=project(x+.56,z+1,h+dz+dx*.56-.36);line(m,n,course.color+"99",1.3);}

 if((x+z)%3===0){const p=project(x+.86,z+.85,h+dx*.86+dz*.85);oval(p[0],p[1],1.3,1.1,t.mat==="ice"?"#f1bbfa80":"#bee7ff82");}
 if(t.mat==="ice")line(project(x+.12,z+.72,h),project(x+.76,z+.21,h),"#edc3ff40",1.3);
 if(t.mat==="boost"){const p1=project(x+.37,z+.24,h),p2=project(x+.65,z+.5,h),p3=project(x+.37,z+.76,h);line(p1,p2,"#ffef9f",2);line(p2,p3,"#ffef9f",2);}
 if(dz>.1&&t.mat==="normal")line(project(x+.12,z+.56,h+dz*.56),project(x+.87,z+.56,h+dz*.56),"#d4c3f083",2);
}
function marker(x,z,col,r,kind){
 const h=surface(race.course,x,z)?.y||0;
 if(optics&&!optics.visible(x,z+.72,h+1))return;
 const p=project(x,z,h),s=scaler(x,z,h);
 if(kind==="finish"){
  for(let i=-2;i<2;i++)for(let j=-2;j<2;j++){
   const X=x+i*.35,Z=z+j*.35;path([project(X,Z,h),project(X+.35,Z,h),project(X+.35,Z+.35,h),project(X,Z+.35,h)],(i+j)%2?"#211630":"#fff7e2");
  }
  if(optics){
   const A=project(x-.81,z,h),B=project(x-.81,z,h+1.35),C=project(x+.81,z,h+1.35),D=project(x+.81,z,h);
   line(A,B,"#23213a",6);line(B,C,"#ffe987",6);line(C,D,"#23213a",6);
   line(A,B,"#ffe987",2);line(C,D,"#ffe987",2);
  }
  ctx.fillStyle="#ffeca1";ctx.font="900 "+Math.max(11,s*.27)+"px system-ui";ctx.textAlign="center";ctx.fillText("FINISH",p[0],p[1]-s*.55);
 }else{
  if(optics){
   const circle=Array.from({length:24},(_,i)=>project(x+Math.cos(i*Math.PI/12)*r,z+Math.sin(i*Math.PI/12)*r,h+.012));
   path(circle,col+"30",col,kind==="next"?2.6:1.4);
  }else oval(p[0],p[1],s*r,s*r*.61,col+"30",col,kind==="next"?2.8:1.55);
  if(kind==="next"){
   oval(p[0],p[1],s*.34,s*.20,null,"#ffffed",1.6);
   ctx.font="850 "+Math.max(9,s*.19)+"px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.fillStyle="#eafffb";ctx.fillText(String(race.checkpoint+1),p[0],p[1]);ctx.textBaseline="alphabetic";
  }
 }
}
function crystal(x,z,i){
 const h=surface(race.course,x,z)?.y||0; if(optics&&!optics.visible(x,z,h+.2))return;
 const p=project(x,z,h+.2),d=scaler(x,z,h+.2)*.18,bob=reduce.matches?0:Math.sin(visual*3+i)*d*.25;
 const [X,Y]=p;path([[X,Y-d+bob],[X+d*.69,Y+bob],[X,Y+d*.7+bob],[X-d*.69,Y+bob]],"#64ffe5","#fff",1);
 path([[X,Y-d+bob],[X,Y+d*.7+bob],[X-d*.69,Y+bob]],"#298fa4");line([X,Y-d+bob],[X,Y+d*.7+bob],"#ccffec",1);
}
function bumper(o){
 const b=obstacle(o,race.elapsed),h=surface(race.course,b.x,b.z)?.y||0; if(optics&&!optics.visible(b.x,b.z,h+.3))return;
 const p=project(b.x,b.z,h),q=project(b.x,b.z,h+.3),r=scaler(b.x,b.z,h+.3)*.39;
 const [x,y]=q;oval(p[0],p[1],r,r*.61,"#300b29","#ffabc4");
 oval(x,y,r,r*.61,"#c42763","#ffadc4",2);
 oval(x,y,r*.54,r*.33,"#fd76a1","#ffccda",1);
 line([x-3,y],[x+3,y],"#fff",2);
}
function marble(){
 const [x,y]=project(race.x,race.z,race.y+.38),r=scaler(race.x,race.z,race.y+.38)*R,g=ctx.createRadialGradient(x-r*.39,y-r*.46,r*.10,x,y,r*1.04);
 const on=surface(race.course,race.x,race.z);
 if(on&&!race.falling){const foot=project(race.x,race.z,on.y);oval(foot[0]+r*.35,foot[1]+r*.12,r*1.14,r*.46,"#101021a8");}
 g.addColorStop(0,"#fffff8");g.addColorStop(.18,"#caffee");g.addColorStop(.46,"#35e7da");g.addColorStop(.74,"#168bbc");g.addColorStop(1,"#4f2e91");
 oval(x,y,r,r,g,"#88ffed",1.25);
 const a=(race.x*2.7+race.z*2.3);ctx.save();ctx.translate(x,y);ctx.rotate(a);
 ctx.beginPath();ctx.ellipse(0,0,r*.31,r*.72,0,-1.47,1.45);ctx.strokeStyle="#f5fff3d4";ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
}
function minimap(){
 const tiles=race.course.tiles,w=Math.min(cw*.29,124),pad=7,k=(w-pad*2)/24,h=k*20+pad*2,x=cw-w-10,y=9;
 ctx.fillStyle="#15102cde";ctx.strokeStyle="#a18bc3";ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x,y,w,h,7);ctx.fill();ctx.stroke();
 const p=(a,b)=>[x+pad+a*k,y+pad+b*k];
 for(const t of tiles.values()){const q=p(t.x,t.z);ctx.fillStyle=t.mat==="ice"?"#9165be":"#667994";ctx.fillRect(...q,k+.3,k+.3);}
 const q=p(...race.course.finish);oval(...q,2.25,2.25,"#ffe997");const n=race.course.checkpoints[race.checkpoint];if(n)oval(...p(...n),2.25,2.25,"#61ffea");
 oval(...p(race.x,race.z),2.7,2.7,"#fff","#161428",1);
}
function draw(dt){
 const looking=mode==="menu"?1:reduce.matches?0:1,cx=race.x+Math.max(-2,Math.min(2,race.vx*.2))*looking,cz=race.z+Math.max(-2,Math.min(2,race.vz*.2))*looking;
 camX+=(cx-camX)*Math.min(1,dt*9);camZ+=(cz-camZ)*Math.min(1,dt*9);
 if(three){
  const floor=surface(race.course,race.x,race.z);
  if(floor)camY+=(floor.y-camY)*Math.min(1,dt*7);
  const x=reduce.matches?race.x:camX,z=reduce.matches?race.z:camZ;
  optics=KnikkerPerspectief.camera(cw,ch,x,z,camY);
 }else optics=null;
 ctx.setTransform(ratio,0,0,ratio,0,0);if(three)sky3();else sky();
 const c=race.course;
 for(const t of c.renderOrder)tile(t,c.tiles);
 marker(...c.start,"#b5acff",.52,"start");
 c.checkpoints.forEach((cp,i)=>marker(...cp,i<race.checkpoint?"#76ffa1":i===race.checkpoint?"#61ffef":"#b9a3e6",.73,i===race.checkpoint?"next":"checkpoint"));
 marker(...c.finish,"#fff6bb",.9,"finish");
 for(let i=0;i<c.gems.length;i++)if(!race.collected.has(i))crystal(...c.gems[i],i);
 if(!reduce.matches){
  if(mode==="running"&&!race.falling&&Math.hypot(race.vx,race.vz)>1.4&&visual-lastTrail>.045){trail.push([race.x,race.z,race.y+.13,visual]);lastTrail=visual;}
  trail=trail.filter(t=>visual-t[3]<.25);
  for(const [x,z,y,t] of trail){const p=project(x,z,y),age=visual-t;oval(...p,s*.13*(1-age*3),s*.09*(1-age*3),"rgba(91,255,227,"+Math.max(.05,.45-age*1.5)+")");}
  particles=particles.filter(p=>p.t>0);
  for(const p of particles){p.t-=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.vy-=5*dt;const q=project(p.x,p.z,p.y),r=Math.max(.35,p.t*3.3);oval(...q,r,r,p.col);}
 }
 for(const o of c.bumpers)bumper(o);
 marble();minimap();
 toast.classList.toggle("active",visual<toastUntil&&!!toastText&&mode==="running");
}
function tick(now){
 const dt=last?Math.min(.08,(now-last)/1000):0;last=now;visual+=dt;
 if(mode==="running"){
  accumulator+=dt;const input=inputs();while(accumulator>=DT){race.step(input,DT);accumulator-=DT;}
  while(race.events.length)event(race.events.shift());
  if(visual-lastHUD>.075){points();lastHUD=visual;}
 }else accumulator=0;
 draw(mode==="paused"?0:dt);requestAnimationFrame(tick);
}
for(const c of courses)c.renderOrder=Array.from(c.tiles.values()).sort((a,b)=>a.z-b.z||a.x-b.x);
select(0);updateMode();requestAnimationFrame(tick);
})();
