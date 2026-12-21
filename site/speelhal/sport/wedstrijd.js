const sport=document.body.dataset.sport, hand=sport==='cirkelduik', korf=sport==='korfkoorts';
const c=document.querySelector('canvas'), g=c.getContext('2d'), hud=document.querySelector('#stand');
const W=1580,H=500, edge=90, goals=[edge,W-edge], clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const keys=new Set(), touch=matchMedia('(pointer:coarse)').matches;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let duel=false, state='menu', half=1, time=90, pts=[0,0], ps, owner, ball, shot, possession=16, lock=0, msg='', cam=0, vw=940, last=performance.now();
let modern=true;
const teams=hand?['thuis-speler','uit-speler']:korf?['thuis-dame','uit-dame']:['pumas','raketten'];
const sprites={};
for(const [team,name] of teams.entries()) for(const role of (korf||hand?[0,1]:[0])) {
 const folder=role?name.replace(/dame|speler/,korf?'heer':'keeper'):name;
 const poses=hand&&role?['klaar','hoog']:korf?['klaar','vrijlopen','afstandsschot','verdedigen','pass']:['klaar','lopen',hand?'sprongworp':'schot','verdedigen','pass','dribbel'];
 for(const pose of poses){
  const n=pose==='lopen'||pose==='vrijlopen'?4:pose==='dribbel'?2:1;
  sprites[team+':'+role+':'+pose]=Array.from({length:n},(_,i)=>{const a=new Image();a.src='spelers/'+folder+'/'+pose+'-0'+(i+1)+'.webp';return a;});
 }
}
function reset(team) {
 ps=Array.from({length:4},(_,i)=>({i,t:i%2,r:i>1?1:0,x:W/2+(i%2?175:-175)*(i>1?1.9:1),y:i>1?345:270,f:i%2?-1:1,walk:false,act:0,pose:''}));
 owner=team; possession=16; ball={x:ps[team].x,y:ps[team].y-26};shot=null;lock=.9;
}
reset(0);
const goalFor=t=>goals[1-t];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function start(two){duel=two;half=1;time=90;pts=[0,0];msg='Aftrap';state='play';reset(0);panel();c.focus();}
function panel(){
 document.querySelectorAll('[data-state]').forEach(x=>x.hidden=x.dataset.state!==state);
 document.querySelector('#pauze').textContent=state==='pause'?'Verder':'Pauze';
 document.querySelector('#pauze').disabled=!['play','pause'].includes(state);
 document.querySelector('#touch').hidden=!touch||state!=='play';
}
function next(){
 if(state==='break'){half=2;time=90;reset(1);state='play';msg='Tweede helft';panel();c.focus();}
}
function toggle(){if(!['play','pause'].includes(state))return;state=state==='play'?'pause':'play';keys.clear();panel();if(state==='play')c.focus();}
function control(team){return !korf&&owner%2===team&&owner>=0?owner:team;}
function blocked(p){return ps.some(o=>o.t!==p.t&&dist(p,o)<(korf?61:42)&&Math.abs(o.x-goalFor(p.t))<Math.abs(p.x-goalFor(p.t)));}
function action(team,type,actor=control(team)){
 if(state!=='play'||lock>0)return;
 const i=actor, p=ps[i];
 if(korf&&owner>=0&&ps[owner].t===team&&owner!==i&&type==='pass'){const source=ps[owner]; shot={kind:'pass',dest:i,t:0,d:.28,s:{x:source.x,y:source.y-36}};owner=-1;return;}
 if(owner!==i){
  if(type==='pass'){p.pose='verdedigen';p.act=.30;
   if(owner>=0&&ps[owner].t!==team&&dist(ps[owner],p)<58){owner=i;possession=16;lock=.66;msg='Bal veroverd';}
  }
  return;
 }
 if(type==='pass'){
  const dest=(i+2)%4;p.pose='pass';if(korf)msg='Pass';
  shot={kind:'pass',dest,t:0,d:.28,s:{x:p.x,y:p.y-36}};owner=-1;p.act=.29;
 }else{
  const x=goalFor(team), d=Math.hypot(p.x-x,(p.y-278)*1.25);
  const win=d<(hand?350:korf?330:390)&&d>(hand?105:45)&&!blocked(p);
  const z=hand?74:125;
  p.pose=hand?'sprongworp':korf?'afstandsschot':'sprongschot';p.act=.55;
  shot={kind:'shot',team,t:0,d:hand?.48:.76,s:{x:p.x,y:p.y-37},end:{x:x+(win?0:(team===0?-38:38)),y:278-z-(win?0:44)},win,range:d};
  owner=-1;msg=win?'Schot onderweg':blocked(p)?(korf?'Verdedigd schot':'Geblokkeerd'):'Schot buiten bereik';
 }
}
function move(p,dx,dy,dt){
 p.walk=Math.hypot(dx,dy)>.1;
 if(!p.walk)return;
 const mag=Math.hypot(dx,dy), speed=218;
 const nx=clamp(p.x+dx/mag*speed*dt,edge-12,W-edge+12), ny=clamp(p.y+dy/mag*speed*.74*dt,142,420);
 const keeperZone=hand&&Math.abs(nx-goals[p.t])<62&&p.r===1;
 if(!keeperZone&&hand&&Math.abs(nx-goals[1-p.t])<100&&ny>208&&ny<352){p.y=ny;return;}
 if(!korf||owner!==p.i){p.x=nx;p.y=ny;}
 if(Math.abs(dx)>.15)p.f=dx>0?1:-1;
}
const binds=[['KeyA','KeyD','KeyW','KeyS','KeyF','KeyG'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyK','KeyL']];
function input(p,dt){const b=binds[p.t], k=i=>keys.has(b[i]);move(p,Number(k(1))-Number(k(0)),Number(k(3))-Number(k(2)),dt);}
const aim=(p,x,y,dt)=>move(p,Math.abs(x-p.x)>8?clamp((x-p.x)/38,-1,1):0,Math.abs(y-p.y)>7?clamp((y-p.y)/35,-1,1):0,dt);
function update(dt){
 time=Math.max(0,time-dt);
 if(!time){
  state=half===1?'break':'end'; msg=half===1?'Rust':pts[0]===pts[1]?'Gelijkspel':(pts[0]>pts[1]?'Team cyaan wint':'Team koraal wint');
  panel();const b=document.querySelector(state==='break'?'#hervat':'#opnieuw');b.focus();return;
 }
 lock=Math.max(0,lock-dt);
 const carrier=ps[owner], attacker=carrier?.t??shot?.team??0;
 if(carrier){possession-=dt;if(possession<=0){reset(1-carrier.t);msg='Tijd voor de aanval is om · balwissel';return;}}

 if(carrier&&korf&&!lock&&carrier.r&&(!duel||carrier.t===0)&&dist(carrier,{x:goalFor(carrier.t),y:270})>330){
  const receiver=ps[carrier.t];if(dist(receiver,carrier)<215&&Math.abs(receiver.x-goalFor(carrier.t))<355){action(carrier.t,'pass',carrier.i);lock=.5;}
 }
 for(const p of ps){
  p.act=Math.max(0,p.act-dt);
  if(p.i===control(p.t)&&(p.t===0||duel)){input(p,dt);continue;}
  const dir=p.t===0?1:-1, goal=goalFor(p.t);
  if(carrier===p){
   if(korf){
    if(Math.hypot(p.x-goal,p.y-278)<293&&!blocked(p))action(p.t,'shoot',p.i);
    else if(!lock&&dist(p,ps[(p.i+2)%4])<400){action(p.t,'pass',p.i);lock=.66;}
    continue;
   }
   const target=goal-dir*(hand?170:190);
   aim(p,target,carrier.y<270?230:315,dt*.81);
   if(Math.abs(p.x-target)<50||(!lock&&blocked(p)&&Math.abs(p.x-goal)<330))action(p.t,blocked(p)?'pass':'shoot',p.i);
   continue;
  }
  if(hand&&p.r&&attacker!==p.t){aim(p,goals[p.t]+dir*35,clamp(carrier?.y??280,239,321),dt*.90);continue;}
  if(p.t===attacker){
    const target=korf?clamp((carrier?.x??ball.x)+dir*160,edge+152,W-edge-152):clamp((carrier?.x??ball.x)+dir*(p.r?115:80),edge+110,W-edge-110);
    aim(p,target,p.r?353:214,dt*.85);
  } else {
    const target=clamp((carrier?.x??ball.x)-dir*(p.r?109:41),edge+110,W-edge-110);
    aim(p,target,p.r?341:clamp(carrier?.y??270,174,378),dt*.82);
    if(carrier&&dist(p,carrier)<34&&!lock){owner=p.i;possession=16;lock=.80;msg='Onderschept';}
  }
 }
 if(shot){
  const s=shot, end=s.kind==='pass'?{x:ps[s.dest].x,y:ps[s.dest].y-31}:s.end;
  s.t=Math.min(1,s.t+dt/s.d);
  ball.x=s.s.x+(end.x-s.s.x)*s.t;ball.y=s.s.y+(end.y-s.s.y)*s.t-Math.sin(s.t*Math.PI)*(s.kind==='pass'?32:hand?28:99);
  if(s.t===1){
   shot=null;
   if(s.kind==='pass'){owner=s.dest;lock=Math.max(lock,.16);}
   else{if(s.win){const p=!hand&&!korf&&s.range>305?3:(!hand&&!korf?2:1);pts[s.team]+=p;msg='+'+p+' voor '+(s.team===0?'cyaan':'koraal');}reset(1-s.team);}
  }
 }else if(owner>=0){
  let p=ps[owner];ball.x=p.x+p.f*13;ball.y=p.y-29+(p.walk&&!korf?Math.abs(Math.sin(last/66))*20:0);
 }
}
function line(x,y,a,b,w,col){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke();}
function oval(x,y,rx,ry,col,fill=true){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){g.fillStyle=col;g.fill();}else {g.strokeStyle=col;g.lineWidth=3;g.stroke();}}
const tint=['#44edff','#ff737a'];
function goal(x,i){
 const accent=tint[1-i];
 if(hand){
  const left=x-55;
  g.fillStyle='rgba(220,245,251,.12)';g.fillRect(left,200,110,93);
  for(let n=0;n<10;n++){line(left+12*n,200,left+12*n,293,1,'#add5e48a');line(left,201+n*10,left+110,201+n*10,1,'#add5e48a');}
  line(left,200,left+110,200,8,'#faf4e1');line(left,200,left,293,8,'#faf4e1');line(left+110,200,left+110,293,8,'#faf4e1');
  for(let n=0;n<4;n++){line(left+12+24*n,200,left+23+24*n,200,7,'#ff6161');line(left,208+22*n,left,218+22*n,7,'#ff6161');line(left+110,208+22*n,left+110,218+22*n,7,'#ff6161');}
 }else{
  const pole=x+(i?30:-30), y=153;
  line(pole,289,pole,y-15,9,korf?'#fedc87':'#aec6df');line(pole,y,x,y,5,accent);
  if(!korf){g.fillStyle='#b9daef';g.fillRect(x-31,y-32,62,43);g.strokeStyle='#315165';g.lineWidth=3;g.strokeRect(x-12,y-17,24,16);}
  const rim=korf?'#ffcd49':'#ff884a';
  for(let n=-3;n<=3;n++)line(x+n*4,y+4,x+n*2.7,y+24,2,korf?'#d59b24':'#faf2d9');
  oval(x,y+6,21,6,rim,false);oval(x,y+23,14,4,rim,false);
 }
}
function drawPlayer(p){
 const role=hand&&p.r&&Math.abs(p.x-goals[p.t])<128?1:(korf?p.r:0);
 const pose=p.act>0?p.pose:p.walk?(korf?'vrijlopen':(owner===p.i&&!hand?'dribbel':'lopen')):'klaar';
 const set=sprites[p.t+':'+role+':'+pose]??sprites[p.t+':'+role+':klaar'];
 const a=set?.[Math.floor(last/115)%set.length], color=tint[p.t];
 oval(p.x,p.y,18,6,'#14122288');
 if(p.i===control(p.t)&&(p.t===0||duel)){oval(p.x,p.y,22,8,color,false);g.fillStyle=color;g.font='bold 14px system-ui';g.textAlign='center';g.fillText(p.t===0?'P1':'P2',p.x,p.y-75);}
 if(modern&&a?.complete&&a.naturalWidth){
  g.save();g.translate(p.x,p.y);g.scale(p.f,1);g.drawImage(a,-46,-80,92,92);g.restore();
 }else{
  g.fillStyle=color;g.fillRect(p.x-10,p.y-39,20,24);g.fillStyle='#18273b';g.fillRect(p.x-9,p.y-17,7,17);g.fillRect(p.x+3,p.y-17,7,17);
  oval(p.x,p.y-47,8,9,'#ffd3ad');line(p.x-11,p.y-34,p.x-16,p.y-(p.act?48:19),5,color);line(p.x+11,p.y-34,p.x+16,p.y-(p.act?48:19),5,color);
 }
}
function draw(dt){
 const p=ps[control(duel&&((owner>=0&&owner%2===1)||(owner<0&&shot?.team===1))?1:0)];
 const width=Math.min(W,Math.round(c.clientWidth<600?810:1000));
 if(width!==vw||c.width!==width){vw=width;c.width=vw;}
 const other=duel?ps[control(1-p.t)]:null;
 const cx=other&&Math.abs(other.x-p.x)<vw*.72?(p.x*2+other.x)/3:p.x;
 const dest=clamp(cx-vw/2+(p.f*66),0,W-vw);cam=reduced?dest:cam+(dest-cam)*Math.min(1,dt*6.8);
 const bg=g.createLinearGradient(0,0,0,470);bg.addColorStop(0,'#101d36');bg.addColorStop(.33,'#202e4c');bg.addColorStop(1,'#162437');
 g.fillStyle=bg;g.fillRect(0,0,vw,H);
 g.save();g.translate(-cam,0);
 for(let y=44;y<127;y+=19){
  g.fillStyle=y%2?'#344869':'#283a5d';g.fillRect(10,y,W-20,12);
  for(let i=0;i<94;i++){g.fillStyle=['#5b74a0','#8495b1','#c78e85','#769bb3'][(i*7+y)%4];g.fillRect(22+i*17+(y%3)*3,y+1,3+(i%4),7);}
 }
 // Optional venue decoration; Retro and non-opt-in pages draw exactly as before.
 if(modern&&window.SpeelhalOlifant) for(const x of [154,716,1278]) window.SpeelhalOlifant.bord(g,sport,x,80,148,42);
 let floor=g.createLinearGradient(0,131,0,444);
 floor.addColorStop(0,hand?'#255b79':korf?'#31577e':'#ac7039');floor.addColorStop(1,hand?'#174b68':korf?'#214467':'#da9a53');
 g.fillStyle=floor;g.fillRect(34,131,W-68,309);
 for(let y=144;y<440;y+=10)line(34,y,W-34,y,1,'#fff1c316');
 if(!korf&&!hand)for(let x=45;x<W-45;x+=48)line(x,131,x,440,1,'#51330430');
 g.strokeStyle='#f8eed5';g.lineWidth=3;g.strokeRect(44,134,W-88,304);line(W/2,135,W/2,437,3,'#f8eed5');oval(W/2,281,70,50,'#f8eed5',false);
 goals.forEach((x,i)=>{
  g.strokeStyle='#f8eed5';g.lineWidth=3;g.beginPath();g.ellipse(x,280,hand?111:korf?105:178,hand?102:104,0,i?Math.PI/2:-Math.PI/2,i?Math.PI*1.5:Math.PI/2);g.stroke();goal(x,i);
 });
 [...ps].sort((a,b)=>a.y-b.y).forEach(drawPlayer);
 oval(ball.x,ball.y,8,8,hand?'#eff4ee':korf?'#fff6b8':'#ffb25d');
 line(ball.x-5,ball.y-4,ball.x+6,ball.y+5,1.4,'#814a2b');
 g.restore();
 let mapX=(vw-210)/2;
 g.fillStyle='#0c1525';g.fillRect(mapX,458,210,29);
 g.strokeStyle='#8099ad';g.strokeRect(mapX+7,466,196,12);g.fillStyle='#ffffff18';g.fillRect(mapX+7+196*cam/W,466,196*vw/W,12);
 g.fillStyle='#f8eed5';g.fillRect(mapX+7+196*edge/W,466,2,12);g.fillRect(mapX+7+196*(W-edge)/W,466,2,12);
 for(const q of ps)oval(mapX+7+196*q.x/W,472,q.i===control(q.t)?3.3:2,2.1,tint[q.t]);
 if(other&&Math.abs(other.x-p.x)>=vw*.72){
  const r=other.x>p.x,v=r?vw-38:38;g.fillStyle=tint[other.t];g.textAlign='center';g.font='bold 19px system-ui';g.fillText(r?'P'+(other.t+1)+' ›':'‹ P'+(other.t+1),v,250);
 }
}
function tick(t){const dt=Math.min(.034,(t-last)/1000);last=t;if(state==='play')update(dt);draw(dt);
 const n=Math.ceil(time), st='Cyaan '+pts[0]+' – '+pts[1]+' Koraal · '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+' · '+(half===1?'1e':'2e')+' helft · aanval '+Math.ceil(possession)+' s';
 if(hud.textContent!==st)hud.textContent=st;
 const m=document.querySelector('#melding');if(m.textContent!==msg)m.textContent=msg;
 requestAnimationFrame(tick);
}
window.addEventListener('keydown',e=>{
 if(e.code==='Escape'&&['play','pause'].includes(state)){toggle();return;}
 const n=binds.findIndex(row=>row.includes(e.code));
 if(state!=='play'||n<0||(n===1&&!duel&& !e.code.startsWith('Arrow')))return;
 e.preventDefault();
 const b=!duel&&n===1?binds[0][binds[1].indexOf(e.code)]:e.code;
 keys.add(b);if(!e.repeat&&['KeyF','KeyG','KeyK','KeyL'].includes(b))action(n,b==='KeyF'||b==='KeyK'?'pass':'shoot');
});
window.addEventListener('keyup',e=>{keys.delete(e.code);if(!duel&&binds[1].includes(e.code))keys.delete(binds[0][binds[1].indexOf(e.code)]);});
window.addEventListener('blur',()=>{keys.clear();if(state==='play')toggle();});
for(const b of document.querySelectorAll('[data-key]')){
 b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key);});
 const up=()=>keys.delete(b.dataset.key);['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,up));
}
document.querySelector('#solo').onclick=()=>start(false);document.querySelector('#samen').onclick=()=>start(true);
document.querySelector('#hervat').onclick=next;document.querySelector('#opnieuw').onclick=()=>start(duel);
document.querySelector('#pauze').onclick=toggle;document.querySelector('#verder').onclick=toggle;
document.querySelector('#passen').onclick=()=>action(0,'pass');document.querySelector('#schot').onclick=()=>action(0,'shoot');
if(touch)document.querySelector('#samen').hidden=true;
panel();requestAnimationFrame(tick);
document.querySelector('#stijl').onchange=e=>{modern=e.target.value==='modern';};
if(korf)document.querySelector('#hint').textContent='Met de bal sta je stil. Pas naar je medespeler, loop vrij en druk opnieuw op PASS om de bal te vragen.';
document.querySelector('#stijl').onchange=e=>{modern=e.target.value==='modern';};
if(korf)document.querySelector('#hint').textContent='Met de bal sta je stil. Pas naar je medespeler, loop vrij en druk opnieuw op PASS om de bal te vragen.';
