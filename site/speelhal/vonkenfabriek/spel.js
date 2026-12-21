"use strict";
(() => {
const $ = id => document.getElementById(id);
const canvas = $("game"), g = canvas.getContext("2d");
const W=800,H=600,Y=[534,433,332,231,130];
const L=[
 {name:"Lopende band", ink:"#ff5eb1", steel:"#67325d", sky:["#1a143c","#492044"], bounds:[[41,757],[57,756],[44,742],[64,756],[48,757]], ladders:[[688,0],[129,1],[662,2],[145,3]], keys:[], speed:152, every:3.25, seconds:100, exit:700},
 {name:"De spoelkamer", ink:"#26f7d8", steel:"#23525d", sky:["#101b38","#18394d"], bounds:[[39,762],[46,741],[65,764],[38,743],[42,759]], ladders:[[114,0],[640,1],[153,2],[659,3],[373,1]], keys:[[185,2],[590,3]], speed:172, every:2.9, seconds:110, exit:100},
 {name:"De hoogspanningshal", ink:"#ffbb55", steel:"#683c61", sky:["#1e163b","#573447"], bounds:[[46,755],[64,750],[41,743],[50,758],[42,752]], ladders:[[669,0],[131,1],[653,2],[134,3],[391,0]], keys:[[566,1],[214,2],[473,3]], speed:193, every:2.55, seconds:120, exit:686}
];
let stage=0,mode="menu",score=0,lives=3,record=0,sound=false,player,remaining,untilWheel,gears=[],sparks=[],pickups=[],lockedHint=0,spawned=0,time=0;
try {record=Number(localStorage.getItem("vonkenfabriek-record-v1"))||0;sound=localStorage.getItem("vonkenfabriek-audio-v1")==="ja"} catch {}
const pressed=new Set(), held=new Map();
const keymap={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Space:"jump"};
const active=k=>pressed.has(k)||[...held.values()].includes(k);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const format=x=>String(x).padStart(5,"0");
const announce=t=>{$("status").textContent=t};
let audio;
function beep(freq=360,duration=.092,end=freq,shape="triangle",vol=.1){
 if(!sound)return;
 try {audio||=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume().catch(()=>{});
 const at=audio.currentTime,o=audio.createOscillator(),v=audio.createGain(); o.type=shape;o.frequency.setValueAtTime(freq,at);o.frequency.exponentialRampToValueAtTime(end,at+duration);v.gain.setValueAtTime(vol,at);v.gain.exponentialRampToValueAtTime(.001,at+duration);o.connect(v);v.connect(audio.destination);o.start();o.stop(at+duration)} catch {}
}
function soundUI(){$("sound").textContent=sound?"Geluid aan":"Geluid uit";$("sound").setAttribute("aria-pressed",sound)}
$("sound").onclick=()=>{sound=!sound;soundUI();try{localStorage.setItem("vonkenfabriek-audio-v1",sound?"ja":"nee")}catch{}beep(580,.09,770)};soundUI();
function setRecord(){if(score>record){record=score;try{localStorage.setItem("vonkenfabriek-record-v1",record)}catch{}}}
function hud(){$("stage").textContent=String(stage+1).padStart(2,"0")+" / 03";$("score").textContent=format(score);$("lives").textContent=lives;$("record").textContent=format(record);$("pause").disabled=!(mode==="play"||mode==="pause");$("pause").setAttribute("aria-label",mode==="pause"?"Hervatten":"Pauzeren")}
function resetPlayer(){player={x:76,y:Y[0],v:0,dx:1,ground:0,climb:null,shield:1.75,step:0,jumped:active("jump")}}
function setup(){gears=[];sparks=[];time=0;lockedHint=0;spawned=0;remaining=L[stage].seconds;untilWheel=3.0;pickups=L[stage].keys.map(([x,level])=>({x,level,got:false}));resetPlayer();hud()}
function clearInput(){held.clear();pressed.clear();document.querySelectorAll(".touch button").forEach(b=>b.removeAttribute("aria-pressed"))}
function overlay(tag,title,desc,btn){$("tag").textContent=tag;$("heading").textContent=title;$("subtitle").textContent=desc;$("primary").textContent=btn;$("over").hidden=false;clearInput();hud();announce(title+". "+desc)}
function play(){mode="play";$("over").hidden=true;hud();beep(420,.18,670)}
function newGame(){stage=0;score=0;lives=3;setup();play();announce("Lopende band. Bereik de schakelaar bovenaan.")}
function pause(){if(mode==="play"){mode="pause";overlay("EVEN OP ADEM","Pauze","Je run wacht op je.","Hervat");$("primary").focus({preventScroll:true})}else if(mode==="pause"){play();$("pause").focus({preventScroll:true})}}
$("pause").onclick=pause;
$("primary").onclick=()=>{if(mode==="pause")pause();else if(mode==="between"){stage++;setup();play();announce(L[stage].name+". Verzamel de accu’s en bereik de schakelaar.");$("pause").focus({preventScroll:true})}else {newGame();$("pause").focus({preventScroll:true})}};
document.addEventListener("keydown",e=>{
 if(e.code==="KeyP"||e.code==="Escape"){if(!e.repeat&&(mode==="play"||mode==="pause")){e.preventDefault();pause()}return}
 if(mode!=="play"||!keymap[e.code])return;
 if(e.code==="Space"&&e.target instanceof HTMLButtonElement&&e.target!==$("pause"))return;
 e.preventDefault();pressed.add(keymap[e.code]);
});
document.addEventListener("keyup",e=>{if(keymap[e.code])pressed.delete(keymap[e.code])});
document.querySelectorAll(".touch button").forEach(b=>{
 const k=b.dataset.key;
 b.addEventListener("pointerdown",e=>{if(mode!=="play")return;e.preventDefault();b.setPointerCapture(e.pointerId);held.set(e.pointerId,k);b.setAttribute("aria-pressed","true")});
 const end=e=>{held.delete(e.pointerId);if(!active(k))b.removeAttribute("aria-pressed")};
 b.addEventListener("pointerup",end);b.addEventListener("pointercancel",end);b.addEventListener("lostpointercapture",end);
});
addEventListener("blur",()=>{clearInput();if(mode==="play")pause()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&mode==="play")pause()});
function points(n){score+=n;setRecord();hud()}
function burst(x,y,c,count=14){for(let i=0;i<count;i++){const a=i/count*Math.PI*2;const v=65+Math.random()*168;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-43,max:.58,ttl:.58,c})}}
function fail(reason){
 burst(player.x,player.y-15,"#ff6d9d",20);lives--;hud();beep(290,.28,75,"sawtooth",.064);
 if(lives<=0){mode="lost";overlay("RUN AFGELOPEN • "+format(score),"Game over",reason+" Probeer je record te verslaan.","Opnieuw");$("primary").focus({preventScroll:true});return}
 announce(reason+" Nog "+lives+" levens.");
 if(remaining<=0){remaining=L[stage].seconds;gears=[];untilWheel=3;}
 resetPlayer();
}
function win(){
 const bonus=Math.ceil(remaining)*5+500;
 points(bonus);burst(player.x,player.y-24,"#4cffcd",30);beep(460,.34,1040);
 if(stage===2){mode="won";overlay("ALLE HALLEN AAN • "+format(score),"Top bereikt!","De fabriek bruist weer. Tijd voor een nieuw record?","Nieuwe run")}
 else{mode="between";overlay("HAL "+(stage+1)+" HERSTELD • +"+bonus,L[stage+1].name,"Volgende hal: pak de accu’s en trek de stroomschakelaar om.","Volgende hal")}
 $("primary").focus({preventScroll:true});
}
function simulate(dt){
 const s=L[stage],p=player;
 time+=dt;remaining-=dt;if(remaining<=0){fail("Tijd om!");return}
 p.shield=Math.max(0,p.shield-dt);lockedHint=Math.max(0,lockedHint-dt);
 const side=Number(active("right"))-Number(active("left")),vert=Number(active("down"))-Number(active("up")),j=active("jump"),edge=j&&!p.jumped;p.jumped=j;
 if(p.climb){
  p.y=clamp(p.y+vert*140*dt,Y[p.climb[1]+1],Y[p.climb[1]]);
  if(p.y===Y[p.climb[1]+1]||p.y===Y[p.climb[1]]){p.ground=p.y===Y[p.climb[1]+1]?p.climb[1]+1:p.climb[1];p.climb=null;}
 }else {
  let ladder=null;
  if(p.ground!==null&&vert)ladder=s.ladders.find(([x,l])=>Math.abs(p.x-x)<20&&(vert<0?l===p.ground:l+1===p.ground));
  if(ladder){p.climb=ladder;p.x=ladder[0];p.y+=vert*140*dt;p.ground=null;p.v=0}
  else{
   if(side){p.dx=side;p.step+=dt*14}
   p.x=clamp(p.x+side*(p.ground===null?251:238)*dt,21,779);
   if(p.ground!==null){
    const floor=p.ground,range=s.bounds[floor];
    if(edge){p.v=-380;p.ground=null;beep(380,.11,690);burst(p.x,p.y-2,"#7bf8ec",5)}
    else if(p.x<range[0]-7||p.x>range[1]+7){p.ground=null;p.v=24}
   }
   if(p.ground===null){
    const before=p.y;p.v+=880*dt;p.y+=p.v*dt;
    if(p.v>0)for(let f=Y.length-1;f>=0;f--)if(before<=Y[f]&&p.y>=Y[f]&&p.x>=s.bounds[f][0]-7&&p.x<=s.bounds[f][1]+7){p.y=Y[f];p.ground=f;p.v=0;break}
    if(p.y>H+30){fail("Naast de band gevallen!");return}
   }
  }
 }
 for(const item of pickups)if(!item.got&&Math.abs(item.x-p.x)<27&&Math.abs(Y[item.level]-(p.y+3))<36){item.got=true;points(250);beep(520,.16,925);burst(item.x,Y[item.level]-22,"#6affdc");announce((pickups.length-pickups.filter(i=>i.got).length)+" accu’s over.")}
 if(p.ground===4&&Math.abs(p.x-s.exit)<26){if(pickups.every(i=>i.got)){win();return}else lockedHint=1.2}
 untilWheel-=dt;
 if(untilWheel<=0){
  const fromLeft=stage===1;
  gears.push({x:fromLeft?s.bounds[4][0]-13:s.bounds[4][1]+13,y:Y[4]-15,f:4,dir:fromLeft?1:-1,fallen:false,a:0,scored:false,age:0,id:++spawned});untilWheel=s.every;
 }
 for(const e of gears){
  e.age+=dt;e.a+=dt*10*e.dir;
  if(e.fallen){
   e.y+=dt*249;
   if(e.f>=0&&e.y>=Y[e.f]-15){e.y=Y[e.f]-15;e.dir*=-1;e.x=clamp(e.x,s.bounds[e.f][0]+2,s.bounds[e.f][1]-2);e.fallen=false;burst(e.x,e.y+13,"#fb995d",5)}
  }else{
   e.x+=e.dir*(s.speed+(e.id%3)*9)*dt;
   if(e.dir<0?e.x<s.bounds[e.f][0]+2:e.x>s.bounds[e.f][1]-2){e.f--;e.fallen=true}
  }
  if(e.age>.20 && Math.abs(e.x-p.x)<24 && Math.abs(e.y-(p.y-16))<19 && p.shield<=0){fail("Een tandwiel geraakt.");break}
  if(!e.scored&&!e.fallen&&!p.climb&&p.ground===null&&Math.abs(e.x-p.x)<21&&p.y<=e.y-11&&p.y>e.y-77){e.scored=true;points(100);burst(p.x,p.y-12,"#ffd379",9);beep(710,.10,960)}
 }
 gears=gears.filter(e=>e.y<H+40);
}
function path(points,fill,stroke,width=1){g.beginPath();for(let i=0;i<points.length;i++){if(i)g.lineTo(...points[i]);else g.moveTo(...points[i])}g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
function rect(x,y,w,h,r,c,outline,noFill=false){g.beginPath();g.roundRect(x,y,w,h,r);if(!noFill){g.fillStyle=c;g.fill()}if(outline){g.strokeStyle=outline;g.lineWidth=2;g.stroke()}}
function ellipse(x,y,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);g.fill()}
function line(x1,y1,x2,y2,c,w){g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function label(str,x,y,size,c,align="left",weight=900){g.font=weight+" "+size+"px system-ui, sans-serif";g.textAlign=align;g.fillStyle=c;g.fillText(str,x,y)}
let stageBack=-1,back;
function backdrop(s){
 if(stageBack===stage){g.drawImage(back,0,0);return}
 // Render the static factory once into a separate canvas.
 const b=document.createElement("canvas");b.width=W;b.height=H;
 g.save();g.clearRect(0,0,W,H);
 const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,s.sky[0]);sky.addColorStop(.83,s.sky[1]);sky.addColorStop(1,"#171027");g.fillStyle=sky;g.fillRect(0,0,W,H);
 for(let i=0;i<18;i++)line(0,23+i*32,W,23+i*32,"#ffffff0d",1);
 for(let column=0;column<16;column++){const x=column*54-7,j=column%4,h=126+3*((column*97)%113),bottom=552;
  rect(x,bottom-h,45,h,2,["#1b1638","#261b40","#261a43","#38234b"][j]);
  rect(x+7,bottom-h-19,25,20,3,"#1d1736");
  for(let row=0;row<Math.floor(h/27);row++)for(let k=0;k<2;k++)if((row+column*2+k)%5<3)rect(x+8+k*17,bottom-h+10+24*row,8,12,1,["#f584be2e","#6cdff432","#faab5934"][j%3]);
 }
 for(let x=14;x<W;x+=129){
  line(x,101,x,593,"#1c17365c",11);line(x+6,115,x+6,563,"#ffffff13",2);
  for(let y=163;y<H-40;y+=62)line(x+7,y,x+72,y+63,"#ffffff0f",5);
 }
 const giant=[
 [[285,273,66],[516,175,51],[386,429,78]],
 [[294,235,110],[511,306,95]],
 [[260,333,77],[460,222,118],[628,410,67]]
 ][stage];
 for(const [x,y,a] of giant){
  ellipse(x,y,a,a,"#130d3160");ellipse(x,y,a*.86,a*.86,"#ffffff09");ellipse(x,y,a*.66,a*.66,"#130d315c");ellipse(x,y,a*.23,a*.23,"#ffffff16");
  for(let k=0;k<12;k++){g.save();g.translate(x,y);g.rotate(k*Math.PI/6);rect(-10,-a-6,20,16,2,"#120e2d56");rect(-3,-a*.75,6,18,2,"#ffffff22");g.restore()}
 }
 const haze=g.createLinearGradient(0,383,0,590);haze.addColorStop(0,"#17102700");haze.addColorStop(1,"#120d26bd");g.fillStyle=haze;g.fillRect(0,383,W,207);
 rect(31,20,738,52,10,"#18132e","#7a538482");
 label("VONKEN / 0"+(stage+1),49,53,21,"#fff0c8");
 for(let i=0;i<4;i++){const x=253+i*25;rect(x,39,15,12,3,i===stage?s.ink:"#513a65")}
 for(let x=0;x<W;x+=35){path([[x,578],[x+15,578],[x+29,600],[x+14,600]],"#a64a5160")}
 g.restore();
 b.getContext("2d").drawImage(canvas,0,0);back=b;stageBack=stage;
}
function platform([left,right],idx,s){
 const y=Y[idx],w=right-left;
 rect(left+5,y+7,w,24,5,"#080c25");rect(left,y,w,21,4,s.steel,"#211733");
 for(let x=left+5;x<right-16;x+=24){line(x,y+17,x+15,y+6,"#ffdfb743",2);ellipse(x+5,y+6,2,2,"#ffd9a282")}
 line(left+3,y+1,right-3,y+1,s.ink,3);line(left+3,y+4,right-3,y+4,"#fff5cd59",1);
 rect(left-9,y-4,17,14,4,"#463258","#1c1330");rect(right-7,y-4,17,14,4,"#463258","#1c1330");
 ellipse(left,y+4,2,2,"#fbd08a");ellipse(right,y+4,2,2,"#fbd08a");
}
function rung(x,f){
 let y=Y[f+1]-7,y2=Y[f]+2;
 for(let k of [-12,12]){line(x+k,y,x+k,y2,"#171231",9);line(x+k,y,x+k,y2,"#51d4c7",5);line(x+k-1,y,x+k-1,y2,"#d1fcaf",1)}
 for(let i=y+6;i<y2;i+=14){line(x-11,i,x+11,i,"#164252",6);line(x-11,i-1,x+11,i-1,"#7bf4cc",3)}
}
function drawSwitch(s,ready){
 const x=s.exit,y=Y[4];const c=ready?"#4dffcf":"#ff934d";
 g.save();g.shadowColor=c;g.shadowBlur=ready?11:3;rect(x-25,y-49,50,48,7,"#23223e",c);g.restore();
 rect(x-15,y-43,30,18,3,c);label(ready?"AAN":"UIT",x,y-30,10,"#11163a","center",960);
 line(x-8,y-8,x+4,y-20,"#d3e2d7",5);ellipse(x+4,y-21,6,5,c);
}
function gearArt(e){
 g.save();g.translate(e.x,e.y);g.rotate(e.a);
 const pts=[];
 for(let i=0;i<32;i++){const a=i*Math.PI/16,r=(i%4===0||i%4===3)?12:16;pts.push([Math.cos(a)*r,Math.sin(a)*r]);}
 path(pts,"#f58436","#4c183d",3);
 ellipse(0,0,10,10,"#ffd164");ellipse(0,0,6.5,6.5,"#852949");ellipse(0,0,3.8,3.8,"#ff9b53");
 line(-9,-7,-4,-10,"#fff2b0",2);g.restore();
}
function batteryArt(x,y){
 g.save();g.translate(x,y);g.shadowColor="#4ffadd";g.shadowBlur=9;
 rect(-10,-15,20,28,5,"#2cefc0","#111834");g.shadowBlur=0;rect(-4,-18,8,5,1,"#d7fcd0");path([[1,-10],[-5,1],[0,1],[-2,9],[6,-4],[2,-4]],"#16395b");g.restore();
}
function avatar(p){
 if(mode==="play"&&p.shield>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&Math.floor(p.shield*12)%2)return;
 g.save();g.translate(p.x,p.y);g.scale(p.dx,1);
 const walking=(active("left")||active("right")||p.climb),stride=walking?Math.sin(p.step)*5:0;
 const shoes=p.ground===null&&!p.climb?[-2,3]:[-stride,stride];
 rect(-13+shoes[0],-10,13,9,3,"#62ffe2","#19112e");
 rect(0+shoes[1],-10,13,9,3,"#b6ffe7","#19112e");
 rect(-11,-28,22,22,5,"#15969b","#19112e");
 rect(-9,-26,19,11,3,"#72efcc");
 rect(-4,-18,9,5,2,"#ddffc1");
 rect(-7,-41,18,17,4,"#ffedbb","#201832");
 rect(-3,-37,13,9,3,"#303a5d");
 rect(1,-35,7,3,1,"#41fbe7");
 line(-6,-43,-8,-49,"#ffa64c",2);ellipse(-8,-49,2.7,2.7,"#ffe47a");
 rect(-15,-24,8,9,3,"#f8ab52","#25172f");
 rect(8,-21-(p.climb?9:0),7,8,3,"#f9be5a","#25172f");
 g.restore();
}
function render(dt){
 const s=L[stage];backdrop(s);
 for(let i=0;i<Y.length;i++)platform(s.bounds[i],i,s);
 for(const [x,f] of s.ladders)rung(x,f);
 const ready=pickups.every(i=>i.got);
 drawSwitch(s,ready);
 for(const {x,level,got} of pickups)if(!got)batteryArt(x,Y[level]-21-Math.sin(time*5+level)*3);
 for(const e of gears)gearArt(e);
 avatar(player);
 for(const d of sparks){if(mode==="play"){d.ttl-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=370*dt}const k=Math.max(0,d.ttl/d.max);g.globalAlpha=k;rect(d.x,d.y,4*k+1,4*k+1,1,d.c);g.globalAlpha=1}
 sparks=sparks.filter(d=>d.ttl>0);
 const seconds=Math.max(0,Math.ceil(remaining));
 if(pickups.length){
  const n=pickups.filter(k=>k.got).length;
  label("ACCU’S "+n+"/"+pickups.length,528,52,19,ready?"#61ffe0":"#ffe39f","right");
 }else label("KLIM NAAR BOVEN",528,52,17,"#8ffde5","right");
 label(seconds+" s",745,53,22,seconds<16?"#ff784f":"#fff0c8","right");
 rect(560,44,114,9,4,"#453752");rect(560,44,114*clamp(remaining/s.seconds,0,1),9,4,seconds<16?"#ff794d":s.ink);
 if(lockedHint>0){rect(285,91,230,31,7,"#191532","#ffb266");label("PAK EERST ALLE ACCU’S",400,113,16,"#ffdcac","center")}
}
let prev=0,acc=0;
function frame(stamp){
 const dt=prev?Math.min((stamp-prev)/1000,.065):0;prev=stamp;
 if(mode==="play"){acc+=dt;while(acc>=1/120&&mode==="play"){simulate(1/120);acc-=1/120}}else acc=0;
 render(dt);requestAnimationFrame(frame);
}
setup();requestAnimationFrame(frame);
})();
