import {W,H,DT,MIN,MAX,clamp,make,step,trace} from './model.js';

const arenas=[
 {name:'Dubbelmaan',nodes:[{x:312,y:171,r:36,mu:1780000,hue:210}]},
 {name:'Poortwachters',nodes:[{x:239,y:220,r:32,mu:1320000,hue:295},{x:360,y:220,r:32,mu:1150000,hue:195}]},
 {name:'Nevelbocht',nodes:[{x:224,y:146,r:39,mu:1720000,hue:285},{x:321,y:286,r:24,mu:570000,hue:30}]}
];
export const players=[{x:70,y:220,c:'#78ffe4',name:'Speler 1'},{x:650,y:220,c:'#ff93d6',name:'Speler 2'}];
export const names=arenas.map(a=>a.name);
export const level=(field,from)=>{
 const planets=arenas[field].nodes.flatMap(p=>p.x===W/2&&p.y===H/2?[p]:[p,{...p,x:W-p.x,y:H-p.y}]);
 return {start:[players[from].x,players[from].y],goal:{...players[1-from],r:23},rings:[],planets};
};
export const worldAngle=(from,angle)=>from*180+angle;

if(typeof document!=='undefined') renderGame();
function renderGame(){
 const $=s=>document.querySelector(s), canvas=$('#duelkaart'), ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const statuses={planeet:'De puls raakte een planeet.',ruimte:'De puls vloog het veld uit.',tijd:'De puls bleef rondgaan.'};
 const values=[{angle:0,v:170},{angle:0,v:170}];
 let field=0,from=0,scores=[0,0],phase='richten',past=[null,null],live=[],sim,forecast,frame,last,acc=0,roundStarter=0;
 const opponent=()=>players[1-from], active=()=>players[from], l=()=>level(field,from);
 const route=()=>trace(l(),worldAngle(from,values[from].angle),values[from].v,Math.round(.8/DT),4).path;
 const positionLabel=n=>Number(n).toLocaleString('nl');
 const stars=Array.from({length:190},(_,i)=>[(i*151.71)%W,(i*197.29+(i%13)*17)%H,i%9===0?1.9:.78,i%4===0?'#99aaf8':'#cad4f4']);
 function controls(){
  const ready=phase==='richten';
  $('#veld').textContent=names[field]; $('#hoek').textContent=positionLabel(values[from].angle)+'°'; $('#snelheid').textContent=positionLabel(values[from].v);
  for(let i=0;i<2;i++){$('#score'+i).textContent=scores[i];let team=$('#team'+i);team.toggleAttribute('aria-current',i===from);if(i===from)team.setAttribute('aria-current','true');}
  document.querySelectorAll('[data-angle],[data-speed]').forEach(b=>b.disabled=!ready);
  $('#lanceer').hidden=!ready; $('#beurt').hidden=phase!=='beurt'; $('#rematch').textContent=phase==='klaar'?'Revanche':'Nieuwe match';
 }
 function line(path,color,width,dash=[]){
  if(!path?.length)return; ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=width;path.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.setLineDash([]);
 }
 function ring(x,y,r,fill,stroke,width=1){
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
 }
 function ship(p,i){
  const turn=i===from,dir=i===0?1:-1;ctx.save();ctx.translate(p.x,p.y);ctx.scale(dir,1);
  ring(0,0,22,null,turn?p.c+'bd':p.c+'64',turn?2:1.5);
  ctx.strokeStyle=p.c;ctx.fillStyle=i===0?'#1e644e':'#77224f';ctx.lineWidth=2.7;
  ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(-12,-12);ctx.lineTo(-7,0);ctx.lineTo(-12,12);ctx.closePath();ctx.fill();ctx.stroke();
  if(i===1){ctx.fillStyle=p.c;ctx.fillRect(-6,-2,7,4);}else ring(-1,0,2.5,p.c);
  ctx.restore();ctx.font='800 16px system-ui';ctx.textAlign='center';ctx.fillStyle=p.c;ctx.fillText('P'+(i+1),p.x,p.y+42);
 }
 function draw(){
  const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#100d2e');g.addColorStop(.52,'#080d21');g.addColorStop(1,'#231133');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(const [x,y,r,c] of stars){ctx.fillStyle=c;ctx.globalAlpha=r>1?.66:.43;ctx.fillRect(x,y,r,r);}ctx.globalAlpha=1;
  for(const p of l().planets){
   ring(p.x,p.y,p.r+15,null,`hsla(${p.hue},85%,74%,.16)`);ring(p.x,p.y,p.r+31,null,`hsla(${p.hue},88%,69%,.1)`);
   const g=ctx.createRadialGradient(p.x-p.r*.36,p.y-p.r*.36,p.r*.05,p.x,p.y,p.r);
   g.addColorStop(0,`hsl(${p.hue},87%,78%)`);g.addColorStop(.52,`hsl(${p.hue},85%,47%)`);g.addColorStop(1,`hsl(${p.hue},71%,22%)`);
   ring(p.x,p.y,p.r,g,`hsl(${p.hue},89%,70%)`,1.5);
  }
  line(past[from],active().c+'54',1.8);
  if(phase==='richten')line(forecast,active().c+'c9',2,[5,6]);
  line(live,active().c,2.6);
  players.forEach(ship);
  if(phase==='vliegt') {ring(sim.x,sim.y,8,active().c+'45');ring(sim.x,sim.y,4,'#fff');}
 }
 function aimChanged(){forecast=route();controls();draw();}
 function begin(text=''){
  phase='richten';live=[];sim=null;
  $('#status').textContent=(text?text+' ':'')+active().name+' is aan de beurt.';
  aimChanged();
 }
 function finish(){
  const hit=sim.result==='gelukt';
  let text=statuses[sim.result]||active().name+' raakt het schip van '+opponent().name.toLowerCase()+'!';
  if(hit){scores[from]++;text+=' Eén punt.';}
  past[from]=live.slice();phase=scores[from]>=3?'klaar':'beurt';
  if(phase==='klaar')text=active().name+' wint met '+scores[from]+'–'+scores[1-from]+'!';
  else text+=' Geef door aan '+opponent().name.toLowerCase()+'.';
  $('#status').textContent=text;controls();draw();
  (phase==='klaar'?$('#rematch'):$('#beurt')).focus({preventScroll:true});
 }
 function animate(now){
  if(phase!=='vliegt')return;
  if(last===undefined)last=now;
  acc+=Math.min(.1,(now-last)/1000)*1.8;last=now;
  for(;acc>=DT;acc-=DT){
   step(l(),sim);if(Math.round(sim.t/DT)%4===0||sim.result)live.push([sim.x,sim.y]);
   if(sim.result){finish();return;}
  }
  draw();frame=requestAnimationFrame(animate);
 }
 function launch(){
  if(phase!=='richten')return;
  live=[[active().x,active().y]];sim=make(l(),worldAngle(from,values[from].angle),values[from].v);phase='vliegt';last=undefined;acc=0;
  $('#status').textContent=active().name+' heeft gelanceerd.';controls();
  if(reduced){const r=trace(l(),worldAngle(from,values[from].angle),values[from].v);sim=r.state;live=r.path;finish();}
  else frame=requestAnimationFrame(animate);
 }
 function next(){if(phase==='beurt'){from=1-from;begin();$('#lanceer').focus({preventScroll:true});}}
 function reset(change){
  cancelAnimationFrame(frame); if(change)field=(field+1)%arenas.length;
  scores=[0,0];roundStarter=1-roundStarter;from=roundStarter;past=[null,null];
  values.forEach(v=>Object.assign(v,{angle:0,v:170}));begin(change?'Nieuw speelveld.':'Nieuwe match.');
 }
 function change(a,v){if(phase==='richten'){const s=values[from];s.angle=clamp(s.angle+a,-85,85);s.v=clamp(s.v+v,MIN,MAX);aimChanged();}}
 // Preserve ordinary click/keyboard activation; touch taps also work in browsers
 // that omit the compatibility click immediately after dragging on the canvas.
 function bind(button,action){
  let start=null;
  button.addEventListener('click',action);
  button.addEventListener('touchstart',e=>{
   const t=e.changedTouches[0];start={id:t.identifier,x:t.clientX,y:t.clientY};
  },{passive:true});
  button.addEventListener('touchcancel',()=>{start=null;});
  button.addEventListener('touchend',e=>{
   const t=Array.from(e.changedTouches).find(t=>t.identifier===start?.id);
   if(t&&!button.disabled&&Math.hypot(t.clientX-start.x,t.clientY-start.y)<12){
    e.preventDefault();action();
   }
   start=null;
  },{passive:false});
 }
 document.querySelectorAll('[data-angle],[data-speed]').forEach(b=>bind(b,()=>change(Number(b.dataset.angle||0),Number(b.dataset.speed||0))));
 bind($('#lanceer'),launch);bind($('#beurt'),next);bind($('#rematch'),()=>reset(false));bind($('#nieuwveld'),()=>reset(true));
 canvas.addEventListener('keydown',e=>{
  const keys={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,3],ArrowDown:[0,-3]};
  if(keys[e.key]){e.preventDefault();change(...keys[e.key]);}
  else if(e.key===' '){e.preventDefault();if(phase==='beurt')next();else launch();}
 });
 let pointer=null;
 const coords=e=>{const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height];};
 function steer(e){
  if(pointer!==e.pointerId||phase!=='richten')return;
  const [x,y]=coords(e),p=active(),dx=x-p.x,dy=y-p.y,dir=from===0?1:-1;
  const dist=Math.hypot(dx,dy);if(dist<8)return;
  const s=values[from];s.angle=clamp(Math.round(Math.atan2(dy*dir,dx*dir)*180/Math.PI),-85,85);s.v=clamp(Math.round(dist*1.65),MIN,MAX);aimChanged();
 }
 canvas.addEventListener('pointerdown',e=>{if(phase==='richten'&&pointer===null&&e.button===0){const [x,y]=coords(e);if(Math.hypot(x-active().x,y-active().y)>52)return;pointer=e.pointerId;canvas.setPointerCapture(pointer);}});
 canvas.addEventListener('pointermove',steer);
 canvas.addEventListener('pointerup',e=>{steer(e);if(e.pointerId===pointer)pointer=null;});
 for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(e.pointerId===pointer)pointer=null;});
 begin();
}
