"use strict";
const {slide,spawn,canMove}=Model2048,$=id=>document.getElementById(id);
const k="dubbelspel-2048-v1", palette=[
 ["#a6faee","#4bc9cb","#141534"],["#aadaff","#6da3ff","#1a1944"],["#c9b0ff","#a375ef","#271346"],["#f0abff","#de74ea","#35113c"],
 ["#ff94d1","#f15aac","#370d38"],["#ff9b94","#f96782","#380e35"],["#ffba80","#ff8654","#3d161e"],["#ffd881","#fab339","#351e19"],
 ["#fef19f","#ffdb5b","#412517"],["#ebff8d","#b9ed34","#222624"],["#fff6a3","#ffbbfc","#2e0d38"],["#faf0ff","#cca0ff","#2e1145"]
];
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let board=[],score=0,best=0,passed=false,sound=false,audio,phase="",busy=false,queued=null,seq=0,pointer;
let stored;try{stored=JSON.parse(localStorage.getItem(k)||"null")}catch{}
function initialize(){
 if(stored&&Array.isArray(stored.board)&&stored.board.length===16&&stored.board.every(n=>n===0||(Number.isSafeInteger(n)&&n>=2&&Number.isInteger(Math.log2(n))))&&stored.board.some(Boolean)){
  board=stored.board;score=Number(stored.score)||0;passed=Boolean(stored.passed);
 }else board=spawn(spawn(Array(16).fill(0)).board).board;
 best=Math.max(score,Number(stored?.best)||0);sound=Boolean(stored?.sound);
 soundUI();paint();check();
}
function save(){try{localStorage.setItem(k,JSON.stringify({board,score,best,passed,sound}))}catch{}}
function byPos(el,i){el.style.gridRow=1+Math.floor(i/4);el.style.gridColumn=1+i%4}
function paint(merged=[],spawned=-1,points=0){
 const tiles=$("tiles");tiles.replaceChildren();
 for(const [i,n] of board.entries())if(n){
  const el=document.createElement("div"),c=palette[Math.min(palette.length-1,Math.log2(n)-1)];
  el.className="tile"+(n>=1024?" big":"");el.dataset.value=n;el.dataset.index=i;el.textContent=n;
  el.setAttribute("aria-label",`Rij ${1+Math.floor(i/4)}, kolom ${1+i%4}: ${n}`);
  [ "--light","--dark","--text"].forEach((name,j)=>el.style.setProperty(name,c[j]));
  byPos(el,i);tiles.append(el);
  if(!reduced.matches&&el.animate&&(merged.includes(i)||spawned===i))el.animate([{transform:merged.includes(i)?"scale(1.11)":"scale(.4)",opacity:spawned===i?.4:1},{transform:"scale(1)",opacity:1}],{duration:160,easing:"ease-out"});
 }
 $("score").textContent=score.toLocaleString("nl");$("best").textContent=best.toLocaleString("nl");$("added").textContent="";
 if(points&&!reduced.matches&&$("added").animate){$("added").textContent="+"+points;$("added").animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-13px)"}],{duration:460,fill:"forwards"})}
}
function tone(points=0,win=false){
 if(!sound)return;
 try{audio||=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume().catch(()=>{});
 const freqs=win?[392,494,587,784]:points?[Math.min(900,280+Math.log2(points)*63)]:[192];
 freqs.forEach((f,i)=>{const a=audio.currentTime+i*.075,o=audio.createOscillator(),g=audio.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.072,a);g.gain.exponentialRampToValueAtTime(.001,a+.15);o.connect(g);g.connect(audio.destination);o.start(a);o.stop(a+.16)});
 }catch{}
}
function soundUI(){$("sound").setAttribute("aria-pressed",sound);$("sound").textContent=sound?"Geluid aan":"Geluid uit"}
$("sound").onclick=()=>{sound=!sound;soundUI();save();tone(16)};
function restart(){
 seq++;busy=false;queued=null;phase="";passed=false;score=0;board=spawn(spawn(Array(16).fill(0)).board).board;
 $("overlay").hidden=true;paint();save();$("status").textContent="Nieuw spel. Twee tegels op het bord.";$("field").focus({preventScroll:true});
}
$("again").onclick=$("restart").onclick=restart;
function check(){
 const win=!passed&&board.some(v=>v>=2048);if(!win&&canMove(board))return;
 phase=win?"win":"lost";queued=null;
 $("overlay").hidden=false;$("message").textContent=win?"2048 gehaald!":"Geen zetten meer";
 $("detail").textContent=win?"Verder spelen? Kijk hoe hoog je kunt komen.":`Eindscore: ${score.toLocaleString("nl")}.`;
 $("continue").hidden=!win||!canMove(board);
 $("status").textContent=$("message").textContent;
 ( $("continue").hidden?$("again"):$("continue") ).focus({preventScroll:true});if(win)tone(0,true);
}
$("continue").onclick=()=>{passed=true;phase="";$("overlay").hidden=true;save();$("field").focus({preventScroll:true})};
function play(dir){
 if(phase)return;if(busy){queued=dir;return}
 const result=slide(board,dir);
 if(!result.changed){$("status").textContent="Geen zet in die richting.";return}
 busy=true;const ticket=++seq, animations=[];
 if(!reduced.matches){
  const els=new Map([...$("tiles").children].map(el=>[+el.dataset.index,el]));
  for(const {from,to} of result.moves)if(from!==to){
   const el=els.get(from);if(!el?.animate)continue;
   const box=el.getBoundingClientRect(), bounds=$("tiles").getBoundingClientRect();
   const dx=(to%4-from%4)*((bounds.width-box.width)/3);
   const dy=(Math.floor(to/4)-Math.floor(from/4))*((bounds.height-box.height)/3);
   animations.push(el.animate([{transform:"translate(0,0)"},{transform:`translate(${dx}px,${dy}px)`}],{duration:100,fill:"forwards",easing:"cubic-bezier(.15,.55,.35,1)"}).finished.catch(()=>{}));
  }
 }
 const done=()=>{
  if(ticket!==seq)return;
  const incoming=spawn(result.board);board=incoming.board;score+=result.points;best=Math.max(score,best);
  paint(result.merged,incoming.index,result.points);save();tone(result.points);
  if(result.points)$("status").textContent=`Plus ${result.points}. Score ${score}.`;
  busy=false;check();
  if(queued&&!phase){const d=queued;queued=null;play(d)}
 };
 if(animations.length)Promise.all(animations).then(done);else done();
}
const keymap={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",a:"left",d:"right",w:"up",s:"down"};
document.addEventListener("keydown",event=>{const dir=keymap[event.key];if(!dir||event.ctrlKey||event.metaKey||event.altKey||phase)return;event.preventDefault();play(dir)});
document.querySelectorAll("[data-dir]").forEach(b=>b.onclick=()=>play(b.dataset.dir));
const field=$("field");
field.addEventListener("pointerdown",e=>{if(phase||pointer||e.button!==0)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};field.setPointerCapture(e.pointerId)});
field.addEventListener("pointerup",e=>{if(e.pointerId!==pointer?.id)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;play(Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up"))});
for(const event of ["pointercancel","lostpointercapture"])field.addEventListener(event,e=>{if(e.pointerId===pointer?.id)pointer=null});
for(let i=0;i<16;i++){const c=document.createElement("div");c.className="cell";$("cells").append(c)}
initialize();
