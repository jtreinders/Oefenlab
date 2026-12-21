import {W,H,DT,MIN,MAX,clamp,make,step,trace} from './model.js';
import {levels,stageOf,challenge} from './levels.js';
const $=id=>document.getElementById(id);
const c=$('kaart'),g=c.getContext('2d');
let l,idx,deg,v,n=0,flight=null,guess,trail=[],drag=null,mode='richten',prior=0,acc=0,lastScans=0,flightId=0;
let mission,stage=0,history=[],watching=null;
const TAU=Math.PI*2;
const messages={planeet:'De sonde raakt een planeet. Richt iets verder langs de rand.',ruimte:'De sonde verlaat het speelveld. Probeer minder snelheid of een andere hoek.',tijd:'De sonde bereikt het station niet. Verander de koers of snelheid.',ringen:'Station bereikt, maar niet alle scanringen zijn gepasseerd.'};
const points=[];
let seed=769;
const next=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
for(let i=0;i<230;i++)points.push([next()*W,next()*H,next(),next()]);
const arc=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU);};
const line=(x,y,xx,yy)=>{g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.stroke();};
function backdrop(){
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#060a21');bg.addColorStop(.52,'#121339');bg.addColorStop(1,'#0b1331');
 g.fillStyle=bg;g.fillRect(0,0,W,H);
 const neb=g.createRadialGradient(530,115,8,530,115,320);neb.addColorStop(0,'#3f2a7655');neb.addColorStop(1,'#0b133100');g.fillStyle=neb;g.fillRect(0,0,W,H);
 g.lineWidth=1;g.strokeStyle='#8296d31f';for(let i=0;i<W;i+=44)line(i,0,i,H);for(let i=0;i<H;i+=44)line(0,i,W,i);
 for(const [x,y,a,b] of points){g.fillStyle=b<.17?'#dca4fb':'#dceaff';g.globalAlpha=.13+a*.66;arc(x,y,b<.17?1.4:.75);g.fill();}g.globalAlpha=1;
}
function planet(p){
 for(let k=1;k<=2;k++){g.strokeStyle=k===1?'#aabaf639':'#aabaf61f';g.lineWidth=1.2;g.setLineDash([2,5]);arc(p.x,p.y,p.r+k*19);g.stroke();}g.setLineDash([]);
 for(const a of [-2.7,-.5,.9,2.1]){const r=p.r+37,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;g.strokeStyle='#afc3ff8c';g.lineWidth=1.3;g.save();g.translate(x,y);g.rotate(a);line(7,0,-6,0);line(-6,0,-2,-4);line(-6,0,-2,4);g.restore();}
 if(p.kind&&p.kind!=='planeet'){
  const hole=p.kind==='zwartgat', pulsar=p.kind==='neutron';
  const glow=g.createRadialGradient(p.x,p.y,p.r*.56,p.x,p.y,p.r+(hole?38:29));glow.addColorStop(0,hole?'#fff1c4':pulsar?'#f0fcff':'#fff');glow.addColorStop(.33,hole?'#ff8b3dbb':'#7cbaffad');glow.addColorStop(1,'#4555ff00');g.fillStyle=glow;arc(p.x,p.y,p.r+(hole?38:29));g.fill();
  g.save();g.translate(p.x,p.y);g.rotate(hole?-.24:-.66);
  if(hole){for(let i=0;i<6;i++){g.strokeStyle=i%2?'#ff8e4dbe':'#ffce87d4';g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,p.r+5+4*i,4+2*i,0,0,TAU);g.stroke();}}
  if(pulsar){g.strokeStyle='#7ed3ff8c';g.lineWidth=4;line(-31,0,31,0);g.strokeStyle='#fff9';g.lineWidth=1;line(-34,0,34,0);}
  g.restore();g.fillStyle=hole?'#02030c':'#dff6ff';arc(p.x,p.y,p.r);g.fill();g.strokeStyle=hole?'#ffe9a8':'#a0edff';g.lineWidth=1.5;g.stroke();
  label(p.name.toUpperCase(),p.x,p.y+p.r+22,'#adc0ed',16);return;
 }
 const halo=g.createRadialGradient(p.x,p.y,p.r*.86,p.x,p.y,p.r+15);halo.addColorStop(0,`hsl(${p.tint} 100% 74% /.62)`);halo.addColorStop(1,`hsl(${p.tint} 100% 74% /0)`);g.fillStyle=halo;arc(p.x,p.y,p.r+15);g.fill();
 const body=g.createRadialGradient(p.x-p.r*.42,p.y-p.r*.44,p.r*.05,p.x,p.y,p.r*1.1);body.addColorStop(0,`hsl(${p.tint} 85% 72%)`);body.addColorStop(.52,`hsl(${p.tint} 60% 41%)`);body.addColorStop(1,`hsl(${p.tint} 63% 14%)`);
 g.fillStyle=body;arc(p.x,p.y,p.r);g.fill();g.save();g.clip();g.translate(p.x,p.y);g.rotate(-.43);
 for(let i=0;i<7;i++){const y=(i-3)*p.r*.22;g.strokeStyle=i%2?'#180d3539':'#eec8ff57';g.lineWidth=p.r*(i%2?.13:.075);g.beginPath();g.moveTo(-p.r*1.2,y);g.bezierCurveTo(-p.r*.35,y-p.r*.54,p.r*.5,y+p.r*.45,p.r*1.2,y);g.stroke();}
 g.restore();g.strokeStyle='#b9ccffb9';g.lineWidth=1.5;arc(p.x,p.y,p.r);g.stroke();
 label(p.name.toUpperCase(),p.x,p.y+p.r+22,'#adc0ed',16);
}
function label(t,x,y,col='#f4f8ff',size=13){
 g.font=`800 ${size}px system-ui`;g.textAlign='center';g.fillStyle=col;g.fillText(t,x,y);
}
function rings(){
 const got=flight?.got??[];
 for(let i=0;i<l.rings.length;i++){
  const p=l.rings[i], active=got[i], color=active?'#7bffe2':'#ffe681';
  g.save();g.strokeStyle=color;g.lineWidth=2.4;g.shadowColor=color;g.shadowBlur=active?12:9;arc(p.x,p.y,p.r);g.stroke();
  g.lineWidth=1;g.setLineDash([3,5]);arc(p.x,p.y,p.r+5);g.stroke();g.restore();
  label(active?'✓':String(i+1),p.x,p.y+6,color,21);
 }
 const t=l.goal,color='#79ffe0';
 g.save();g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=11;g.lineWidth=2.5;
 g.translate(t.x,t.y);g.rotate(Math.PI/4);const b=t.r*.56;g.strokeRect(-b,-b,b*2,b*2);g.strokeRect(-b*.45,-b*.45,b*.9,b*.9);g.restore();
 label(stage===1?'BASIS':'STATION',t.x,t.y-t.r-10,color,15);
}
function path(ps,col,dashed){
 if(ps.length<2)return;g.save();g.lineWidth=dashed?2.2:3;g.strokeStyle=col;if(dashed)g.setLineDash([2,7]);g.lineCap='round';
 g.beginPath();ps.forEach(([x,y],i)=>{if(i)g.lineTo(x,y);else g.moveTo(x,y);});g.stroke();g.restore();
}
function elephantPilot(){
 // Cream silhouette, turquoise ear, and the upward curling trunk from the Oefenlab mascot.
 g.save();
 g.translate(-11,-17);
 g.scale(.16,.16);
 g.fillStyle='#fff5e3';g.strokeStyle='#16253f';g.lineWidth=7;
 g.beginPath();
 g.moveTo(20,110);g.quadraticCurveTo(13,93,22,69);
 g.bezierCurveTo(28,52,47,45,65,48);
 g.bezierCurveTo(68,31,86,24,101,29);
 g.quadraticCurveTo(114,32,118,46);
 g.bezierCurveTo(123,59,135,58,139,49);
 g.quadraticCurveTo(142,43,139,35);
 g.lineTo(150,33);
 g.quadraticCurveTo(155,57,139,68);
 g.quadraticCurveTo(129,75,117,72);
 g.quadraticCurveTo(109,79,99,77);
 g.quadraticCurveTo(96,90,100,95);
 g.quadraticCurveTo(110,100,113,113);
 g.lineTo(95,115);g.lineTo(87,101);g.lineTo(79,98);
 g.lineTo(74,114);g.lineTo(60,114);g.lineTo(65,99);
 g.quadraticCurveTo(47,104,39,100);g.lineTo(32,114);
 g.lineTo(20,114);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(21,77);g.quadraticCurveTo(17,92,8,98);g.stroke();
 g.fillStyle='#70dacf';
 g.beginPath();g.moveTo(91,49);
 g.bezierCurveTo(79,32,63,38,64,55);
 g.bezierCurveTo(64,68,76,80,85,76);
 g.quadraticCurveTo(93,72,92,63);g.fill();g.stroke();
 g.fillStyle='#16253f';g.beginPath();g.arc(104,48,3.8,0,Math.PI*2);g.fill();
 g.lineWidth=3.7;g.beginPath();g.moveTo(113,69);g.quadraticCurveTo(116,72,122,73);g.stroke();

 g.restore();
}
const still=window.matchMedia('(prefers-reduced-motion: reduce)');
function probe(x,y,a){
 g.save();g.translate(x,y);g.rotate(a);g.shadowColor='#7affee';g.shadowBlur=14;
 if(mission.daily&&mode==='vlucht'&&flight.t<.24&&!still.matches){
  const fuel=1-flight.t/.24;
  g.save();g.globalAlpha=fuel;g.fillStyle='#5dfff1';
  g.beginPath();g.moveTo(-7,-3);g.lineTo(-8-20*fuel,0);g.lineTo(-7,3);g.closePath();g.fill();g.restore();
 }
 g.fillStyle='#bafff4';g.strokeStyle='#e2ffff';g.lineWidth=1.7;g.beginPath();g.moveTo(12,0);g.lineTo(1,-6.8);g.lineTo(-8,-6.8);g.lineTo(-6,0);g.lineTo(-8,6.8);g.lineTo(1,6.8);g.closePath();g.fill();g.stroke();
 g.fillStyle='#2c73a8';arc(2,0,3.8);g.fill();
 if(mission.daily){g.shadowBlur=0;elephantPilot();}
 g.restore();
}
function draw(){
 backdrop();l.planets.forEach(planet);
 const [x,y]=l.start;g.strokeStyle='#78ffe479';g.lineWidth=1.3;arc(x,y,18);g.stroke();label(stage===1?'HERSTART':'SONDE',x,y+34,'#88fce9',14);
 if(mode==='richten'&&$('voorbeeld').checked)path(guess.path,'#c7d9ffb5',true);
 if(mode!=='richten')path(trail,'#89ffe1b3',false);
 rings();
 if(mode==='richten'){
  const a=deg*Math.PI/180,len=30+(v-MIN)/(MAX-MIN)*52;
  g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='#74ffe5';g.lineWidth=2;line(15,0,len,0);line(len,0,len-8,-6);line(len,0,len-8,6);g.restore();
  probe(x,y,a);
 }else if(flight)probe(flight.x,flight.y,Math.atan2(flight.vy,flight.vx));
}
function status(s){$('status').textContent=s;}
function numbers(){
 $('hoek').value=`${deg}°`;$('snelheid').value=String(v);
 const scans=flight?.got.filter(Boolean).length??0;
 $('scans').textContent=`${scans} / ${l.rings.length}`;$('pogingen').textContent=n;
}
const key='oefenlab-baanzoeker-v2';
const keep=()=>{
 let current={};
 try{current=JSON.parse(localStorage.getItem(key))??{};}catch{}
 try{
  const old=JSON.parse(localStorage.getItem('oefenlab-baanzoeker-v1'))??{};
  for(const i of [0,1,2])if(!current[i]&&Number.isInteger(old[i])&&old[i]>0)current[i]={n:old[i]};
 }catch{}
 return current;
};
const recordKey=()=>mission.id??String(idx);
const bestand=()=>keep()[recordKey()];
const storageShape=rec=>rec&&rec.legs?.length===(mission.return?2:1)&&rec.legs.every(p=>Number.isFinite(p.deg)&&Number.isFinite(p.v));
function save(){
 try{
  const b=keep(),old=b[recordKey()],time=history.reduce((s,p)=>s+p.t,0);
  if(!old||n<old.n||(n===old.n&&(!storageShape(old)||time<old.time))){
   b[recordKey()]={n,time,legs:history};
   // Keep the campaign indefinitely; cap rolling challenge records.
   Object.keys(b).filter(k=>k.startsWith('challenge-')).slice(0,-64).forEach(k=>delete b[k]);
   localStorage.setItem(key,JSON.stringify(b));
  }
 }catch{}
}
const away=()=>mission.return&&stage===0;
const success=()=>mode==='klaar'&&flight?.result==='gelukt';
function buttons(){
 const fly=mode==='vlucht', aim=mode==='richten';
 $('lanceer').disabled=!aim;$('lanceer').hidden=mode==='klaar';
 $('herstart').textContent=fly?'Stop poging':success()&&!away()?'Speel opnieuw':mode==='klaar'?'Opnieuw proberen':'Opnieuw richten';
 $('volgende').hidden=!(success()&&(away()||(!watching&&idx!==null&&idx<levels.length-1)));
 $('volgende').textContent=away()?(watching?'Bekijk terugvlucht':'Start terugreis'):'Volgende missie';
 $('beste').hidden=fly||!storageShape(bestand())||Boolean(watching);
 $('hint').disabled=!aim;
 document.querySelectorAll('[data-angle],[data-speed]').forEach(b=>b.disabled=!aim);
}
function point(a,newV){
 deg=Math.round(clamp(a,-180,180));v=Math.round(clamp(newV,MIN,MAX));guess=trace(l,deg,v);numbers();draw();
}
function setup(k){
 stage=k;l=stageOf(mission,k);mode='richten';flight=null;trail=[];drag=null;acc=prior=0;
 const round=idx===null?(mission.daily?'Dagbaan':'Vrije baan'):String(idx+1).padStart(2,'0');
 $('missienr').textContent=round+(mission.return?(stage===0?' · heen 1/2':' · terug 2/2'):'');
 $('missie').textContent=mission.name;$('route').textContent=stage===1?'Richt opnieuw vanaf het station. Neem de scanringen mee en bereik je eigen basis.':mission.desc;
 const record=bestand();status(stage===1?'Gekoppeld aan het station. Richt je sonde voor de terugweg.':record?`Beste: ${record.n} ${record.n===1?'poging':'pogingen'}. Richt je sonde.`:'Sleep vanaf de sonde om te richten, of gebruik de knoppen.');
 point(...l.initial);buttons();
}
function select(i,picked){
 idx=i;mission=picked??levels[i];n=0;watching=null;history=[];
 $('missiekeuze').value=i===null?'':String(i);
 $('dag').setAttribute('aria-current',String(Boolean(mission.daily)));
 $('lot').setAttribute('aria-current',String(i===null&&!mission.daily));
 setup(0);
}
function launch(){
 if(mode!=='richten')return;
 mode='vlucht';if(!watching)n++;flight=make(l,deg,v);trail=[[flight.x,flight.y]];lastScans=0;acc=prior=0;buttons();numbers();status(watching?'Je beste vlucht wordt afgespeeld…':'Sonde onderweg…');const id=++flightId;requestAnimationFrame(now=>frame(now,id));
}
function frame(now,id){
 if(mode!=='vlucht'||id!==flightId)return;
 if(prior)acc+=Math.min(.075,(now-prior)/1000);prior=now;
 while(acc>=DT&&!flight.result){acc-=DT;step(l,flight);if(Math.floor(flight.t/DT)%5===0)trail.push([flight.x,flight.y]);}
 const scans=flight.got.filter(Boolean).length;
 if(scans>lastScans){lastScans=scans;numbers();status(`Scan gelukt: ${scans} van ${l.rings.length}.`);}
 draw();
 if(!flight.result){requestAnimationFrame(now=>frame(now,id));return;}
 mode='klaar';
 if(flight.result==='gelukt'){
  if(!watching)history[stage]={deg,v,t:flight.t};
  if(away())status('Station bereikt! Je sonde is gekoppeld. De terugreis ligt klaar.');
  else if(watching){watching=null;status('Dit was je beste vlucht.');}
  else {save();status(`${stage===1?'Terug bij de basis':'Station bereikt'} in ${n} ${n===1?'lancering':'lanceringen'}!`);}
 }else {watching=null;status(messages[flight.result]);}
 buttons();numbers();
}
function retry(){
 if(watching||(success()&&!away())){select(idx,mission);return;}
 mode='richten';flight=null;trail=[];drag=null;acc=prior=0;buttons();numbers();status('Pas de koers aan en lanceer opnieuw.');draw();
}
function replayLeg(){
 const leg=watching?.legs[stage];if(!leg)return;
 point(leg.deg,leg.v);launch();
}
function advance(){
 if(away()){setup(1);if(watching)replayLeg();}
 else if(idx!==null&&idx<levels.length-1)select(idx+1);
}
function pointer(e){
 const b=c.getBoundingClientRect();
 return {x:(e.clientX-b.left)/b.width*W,y:(e.clientY-b.top)/b.height*H};
}
c.addEventListener('pointerdown',e=>{
 if(mode!=='richten'||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;const p=pointer(e);
 if(Math.hypot(p.x-l.start[0],p.y-l.start[1])>48)return;
 drag={id:e.pointerId,x:p.x,y:p.y};c.setPointerCapture(e.pointerId);
});
c.addEventListener('pointermove',e=>{
 if(drag?.id!==e.pointerId||mode!=='richten')return;
 const p=pointer(e),dx=p.x-drag.x,dy=p.y-drag.y,len=Math.hypot(dx,dy);if(len<7)return;
 point(Math.atan2(dy,dx)*180/Math.PI,MIN+len*.85);
});
c.addEventListener('lostpointercapture',()=>{drag=null;});
c.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();if(!['arrowleft','arrowright','arrowup','arrowdown',' ','r'].includes(k))return;e.preventDefault();
 if(k==='r'){retry();return;}if(mode!=='richten')return;
 if(k===' '){launch();return;}point(deg+(k==='arrowleft'?-1:k==='arrowright'?1:0),v+(k==='arrowup'?2:k==='arrowdown'?-2:0));
});
function tapButton(button,fn){
 let laatst=-Infinity;
 button.addEventListener('pointerup',e=>{
  if(e.pointerType!=='touch'||!e.isPrimary||button.disabled||!button.contains(document.elementFromPoint(e.clientX,e.clientY)))return;
  laatst=performance.now();fn();
 });
 button.addEventListener('click',e=>{
  if(e.detail&&performance.now()-laatst<500)return;
  fn();
 });
}
const picker=$('missiekeuze');picker.add(new Option('Kies een vaste missie','',true,true));picker.options[0].disabled=true;
levels.forEach((m,i)=>picker.add(new Option(`${String(i+1).padStart(2,'0')} · ${m.name}`,String(i))));
picker.onchange=()=>select(Number(picker.value));
let lastRandom='';
const dagDatum=()=>{
 const parts=Object.fromEntries(new Intl.DateTimeFormat('nl-NL',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts().map(p=>[p.type,p.value]));
 return `${parts.year}-${parts.month}-${parts.day}`;
};
tapButton($('dag'),()=>select(null,challenge(dagDatum(),true)));
tapButton($('lot'),()=>{
 let nieuw;do {nieuw=challenge(String(Math.floor(Math.random()*2147483647)));}while(nieuw.id===lastRandom);
 lastRandom=nieuw.id;select(null,nieuw);
});
tapButton($('beste'),()=>{const rec=bestand();if(!storageShape(rec))return;watching=rec;n=rec.n;history=[];setup(0);replayLeg();});
document.querySelectorAll('[data-angle]').forEach(b=>tapButton(b,()=>point(deg+ +b.dataset.angle,v)));
document.querySelectorAll('[data-speed]').forEach(b=>tapButton(b,()=>point(deg,v+ +b.dataset.speed)));
$('voorbeeld').onchange=draw;tapButton($('lanceer'),launch);tapButton($('herstart'),retry);tapButton($('volgende'),advance);
tapButton($('hint'),()=>{point(...l.hint);status('Voorbeeldkoers ingesteld. Tik op Lanceer om hem te testen.');});
select(0);
