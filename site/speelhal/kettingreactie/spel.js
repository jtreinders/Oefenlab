(function(){
'use strict';
const M=Match3,$=id=>document.getElementById(id),B=$('bord'),icon=arcIcon;
const goals={collect:['Verzameld','Verzamel de meetspullen'],ice:['IJs breken','Bevrijd het glaswerk'],veil:['Vakken openen','Maak de cellagen vrij'],goal:['Doelballen','Scoor met de gouden ballen']};
const powers={row:['bolt','Lijnwisser'],col:['bolt','Kolomwisser'],burst:['burst','Bom'],prism:['prism','Prisma']};
const media=matchMedia('(prefers-reduced-motion: reduce)'), key='kettingreactie-proef-1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
if(typeof saved!=='object'||Array.isArray(saved))saved={};if(!saved.scores||typeof saved.scores!=='object')saved.scores={};
let state,index=0,busy=false,sel=-1,focus=0,hints=[],ticket=0,gesture=null,lastPointer=null,streak=0;
function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
function stat(t){$('status').textContent=t;}
const audio=new ArcadeAudio();
const reduced=()=>media.matches||!!saved.calm;
audio.fx=!!saved.sound;
audio.music=!!saved.music;
audio.volume=Number.isFinite(saved.volume)?Math.max(0,Math.min(1,saved.volume)):.70;
audio.hidden=document.hidden;
document.addEventListener('visibilitychange',()=>{audio.hidden=document.hidden;audio.sync();});
document.addEventListener('pointerdown',()=>audio.sync(true),{passive:true});
document.addEventListener('keydown',()=>audio.sync(true),{passive:true});
function updateSettings(){
 $('geluid').setAttribute('aria-pressed',String(audio.fx));$('muziek').checked=audio.music;
 $('volume').value=Math.round(audio.volume*100);$('volumeGetal').textContent=$('volume').value+'%';
 $('rustig').checked=!!saved.calm;document.documentElement.dataset.calm=saved.calm?'1':'0';
}
$('geluid').onclick=()=>{audio.fx=!audio.fx;saved.sound=audio.fx;updateSettings();save();audio.sync(true);if(audio.fx)audio.play('toggle');};
$('muziek').onchange=()=>{audio.music=$('muziek').checked;saved.music=audio.music;save();audio.sync(true);};
$('volume').oninput=()=>{audio.volume=Number($('volume').value)/100;saved.volume=audio.volume;updateSettings();save();audio.sync();};
$('rustig').onchange=()=>{saved.calm=$('rustig').checked;updateSettings();save();if(reduced()){$('sparkles').replaceChildren();$('effects').replaceChildren();$('banner').className='';}};
updateSettings();
const tiles=Array.from({length:M.N},(_,i)=>{
 const t=document.createElement('button');t.type='button';t.className='tile';t.dataset.i=i;
 t.onclick=e=>{
  // The actual pointer gesture was handled at pointerup. Keep keyboard and assistive activation.
  if(e.detail&&lastPointer&&performance.now()-lastPointer.time<650&&lastPointer.tiles.includes(i)){
   lastPointer=null;return;
  }
  input(i);
 };
 t.addEventListener('focus',()=>setFocus(i,false));B.append(t);return t;
});
function setFocus(i,dom=true){tiles[focus].tabIndex=-1;focus=i;tiles[i].tabIndex=0;if(dom)tiles[i].focus({preventScroll:true});}
function nav(){
 const active=state.level.world;
 $('werelden').replaceChildren(...M.worlds.map((w,group)=>{
  const t=document.createElement('button');t.type='button';t.dataset.world=group;t.setAttribute('aria-pressed',String(group===active));
  const options=M.levels.map((l,i)=>[l,i]).filter(([l])=>l.world===group);
  const win=options.every(([l])=>saved.scores[l.id]?.win);
  t.innerHTML=icon(w.icon)+w.title+(win?'<small aria-label="voltooid">✓</small>':'');
  t.onclick=()=>{if(group!==active)load(options.find(([l])=>!saved.scores[l.id]?.win)?.[1]??options[0][1]);};return t;
 }));
 const list=$('levelkeuze');
 list.replaceChildren(...M.levels.map((l,i)=>[l,i]).filter(([l])=>l.world===active).map(([l,i])=>{
  const option=document.createElement('option');option.value=i;option.textContent=l.title+(saved.scores[l.id]?.win?' ✓':'');return option;
 }));
 list.value=String(index);
}
$('levelkeuze').onchange=e=>load(Number(e.target.value));
function quotaUI(counts){
 const l=state.level,box=$('quota');box.hidden=!l.quotas;if(!l.quotas){box.replaceChildren();return;}
 if(l.quotas)box.innerHTML=l.quotas.map((q,k)=>q?'<span class="quota-item" aria-label="'+l.names[k]+' '+counts[k]+' van '+q+'">'+icon(l.pack+k)+'<b>'+counts[k]+'/'+q+'</b></span>':'').join('');
}
function paint(frame,opts={}){
 const markSet=new Set(frame.marks),boost=opts.hit?new Set(opts.hit):null,step=(B.clientWidth+parseFloat(getComputedStyle(B).columnGap||0))/M.W;
 for(let i=0;i<M.N;i++){
  const t=tiles[i],p=frame.board[i],mark=markSet.has(i)?state.level.kind:'', pow=p?.p||'';
  t.className='tile'+(i===sel?' selected':'')+(hints.includes(i)?' hinted':'')+(boost?.has(i)?' hit':'')+(opts.miss?.includes(i)?' miss':'');
  if(mark)t.dataset.mark=mark;else delete t.dataset.mark;t.dataset.pow=pow;t.dataset.kind=p?.k??'';
  const pieceId=p?(p.k<0?(state.level.cargoIcon||'cargo'):state.level.pack+p.k):'';
  let style='',cls='piece';
  if(p&&opts.from?.has(i)){const j=opts.from.get(i);if(j!==i){cls+=' slide';style='--sx:'+((j%M.W-i%M.W)*step)+'px;--sy:'+((Math.floor(j/M.W)-Math.floor(i/M.W))*step)+'px';}}
  if(p&&opts.drop?.has(p.id)){const dist=(Math.floor(opts.drop.get(p.id)/M.W)-Math.floor(i/M.W))*step;
   cls+=' new-piece';style='--fall:'+Math.max(-step*3,dist)+'px';
  }
  t.style.cssText=style;t.innerHTML=(p?icon(p.p==='prism'?'prism':pieceId,cls):'')+
   (mark?'<span class="mark" aria-hidden="true">'+(mark==='ice'?'❄':'◇')+'</span>':'')+
   (pow&&pow!=='prism'?'<span class="power-mark">'+icon(powers[pow][0])+'</span>':'');
  const name=!p?'Leeg':p.k===-1?(state.level.cargoLabel||'Gouden doelbal'):state.level.names[p.k];
  t.setAttribute('aria-label',(Math.floor(i/M.W)+1)+', '+(i%M.W+1)+': '+name+(pow?', '+powers[pow][1]:'')+(mark==='ice'?', bevroren':mark?', bedekt':''));
  t.setAttribute('aria-pressed',String(sel===i));
 }
 $('zetten').textContent=state.turns;$('zetten').classList.toggle('low',state.turns<=5);
 $('doel').textContent=frame.done+' / '+state.total;$('meter').style.width=(frame.done/state.total*100)+'%';
 quotaUI(frame.counts);$('score').textContent=frame.score.toLocaleString('nl-NL');B.classList.toggle('busy',busy);B.setAttribute('aria-busy',String(busy));
}
function current(){return {board:state.board,marks:[...state.marks],counts:state.counts.slice(),done:state.done,score:state.score};}
function best(){
 const s=saved.scores[state.level.id]||{};
 if(state.score>(s.best||0)||state.done>=state.total&&!s.win){saved.scores[state.level.id]={best:Math.max(s.best||0,state.score),win:s.win||state.done>=state.total};save();}
 $('record').textContent=(saved.scores[state.level.id]?.best||0).toLocaleString('nl-NL');
}
function load(i){
 ticket++;streak=0;$('streak').textContent='×0';$('sparkles').replaceChildren();$('effects').replaceChildren();state=M.start(M.levels[i]);index=i;sel=-1;hints=[];gesture=null;lastPointer=null;delete B.dataset.phase;busy=false;
 const level=state.level;document.documentElement.dataset.theme=M.worlds[level.world].tone;audio.theme=level.world;
 $('sceneArt').innerHTML=icon(level.hero,'scene-main')+icon(level.pack+4,'scene-small');
 $('streakArt').innerHTML=icon('prism')+icon('bolt');
 $('thema').textContent=state.level.tag;$('wereldnaam').textContent=state.level.title;
 $('stand').textContent='LEVEL '+String(i+1).padStart(2,'0');$('doelnaam').textContent=level.goalLabel||goals[level.kind][0];
 $('missie').textContent=level.mission||goals[level.kind][1];$('instruction').textContent=level.help;
 $('goalnet').hidden=level.kind!=='goal';$('goalLine').textContent=level.endLine||'Doellijn';
 $('power').innerHTML=[['bolt','Lijnwisser','Vier op een rij'],['burst','Bom','Een T of L'],['prism','Prisma','Vijf op een rij']].map(([id,t,s])=>'<div class="badge">'+icon(id)+'<div><b>'+t+'</b><small>'+s+'</small></div></div>').join('');
 $('resultaat').close();nav();paint(current());setFocus(0,false);best();
 stat('Wissel twee buren.');
}
function banner(t,grade='hot'){if(reduced())return;const b=$('banner');b.textContent=t;b.className='';b.dataset.grade=grade;void b.offsetWidth;b.classList.add('go');}
function flash(sources){
 if(reduced()||!sources.length)return;
 const root=$('effects'),ns='http://www.w3.org/2000/svg';
 const v=document.createElementNS(ns,'svg');v.setAttribute('viewBox','0 0 600 700');v.setAttribute('preserveAspectRatio','none');
 for(const [i,p] of sources.slice(0,8)){
  const x=i%M.W*100+50,y=Math.floor(i/M.W)*100+50;
  if(p==='row'||p==='col'){
   const path=document.createElementNS(ns,'path'),bend=j=>[0,-11,6,-6,9,-7][j%6];
   path.setAttribute('d',Array.from({length:p==='row'?19:22},(_,j)=>(j?'L':'M')+(p==='row'?[j*(600/18),y+bend(j)]:[x+bend(j),j*(700/21)]).join(' ')).join(' '));
   path.setAttribute('class','zap');v.append(path);
  }else if(p==='burst'){
   const c=document.createElementNS(ns,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r','124');c.setAttribute('class','blast');v.append(c);
  }else{
   const ring=document.createElementNS(ns,'circle');ring.setAttribute('cx',x);ring.setAttribute('cy',y);ring.setAttribute('r','235');ring.setAttribute('class','spectrum');v.append(ring);
  }
 }
 root.replaceChildren(v);setTimeout(()=>{if(v.parentNode===root)v.remove();},440);
}
const confettiColors=[['#29f3ed','#ff64dc','#ffdc56','#80ff83'],['#ff67ce','#b681ff','#fff05e','#70ffae'],['#ffbf43','#5ef6ff','#f8688c','#adff6a']];
function sparks(frame,big=false,win=false){
 if(reduced())return;
 const root=$('sparkles'),color=confettiColors[state.level.world],frag=document.createDocumentFragment();
 const cells=win?Array.from({length:15},(_,j)=>j*3%M.N):(frame.effect.removed.slice(0,big?13:9));
 root.replaceChildren();
 for(const i of cells){
  const n=win?5:big?6:3;
  for(let j=0;j<n;j++){
   const dot=document.createElement('i'),a=(j/n)*Math.PI*2+Math.random()*.38;
   const d=(win?110:big?71:30)+Math.random()*(big?45:20);
   dot.style.setProperty('--x',((i%M.W+.5)/M.W*100)+'%');
   dot.style.setProperty('--y',((Math.floor(i/M.W)+.5)/M.H*100)+'%');
   dot.style.setProperty('--dx',(Math.cos(a)*d).toFixed(1)+'px');dot.style.setProperty('--dy',(Math.sin(a)*d).toFixed(1)+'px');
   dot.style.setProperty('--rot',(30+Math.random()*160)+'deg');dot.style.setProperty('--spark',color[(j+i)%color.length]);
   dot.style.setProperty('--size',(j%3===0?10:5+j%3)+'px');dot.style.setProperty('--life',(win?990:big?570:370)+'ms');
   frag.append(dot);
  }
 }
 if(!win&&frame.effect.points){
  const badge=document.createElement('b');badge.className='float-score';badge.textContent='+'+frame.effect.points.toLocaleString('nl-NL');
  const i=cells[Math.floor(cells.length/2)]??20;badge.style.left=Math.max(16,Math.min(84,((i%M.W+.5)/M.W)*100))+'%';badge.style.top=((Math.floor(i/M.W)+.5)/M.H*100)+'%';frag.append(badge);
 }
 root.append(frag);
}
const wait=ms=>reduced()?Promise.resolve():new Promise(r=>setTimeout(r,ms));
async function play(a,c){
 if(busy||state.turns<=0||state.done>=state.total)return;
 const before=current(), swapped=M.previewSwap(before.board,a,c);
 if(!swapped)return;
 sel=-1;hints=[];const id=ticket,from=new Map([[c,a],[a,c]]);
 const out=M.turn(state,a,c);
 const goalBall=before.board[a].k===-1||before.board[c].k===-1;
 busy=true;B.dataset.phase='swap';B.style.setProperty('--swap-time',out?'132ms':'166ms');
 paint(out?out.swapped:{...before,board:swapped},{from});audio.play('swap');
 if(!out)stat('Even wisselen…');
 await wait(out?132:166);
 if(id!==ticket)return;
 if(!out){
  B.dataset.phase='return';
  paint(before,{from,miss:[a,c]});audio.play('miss');
  stat(goalBall?(state.level.cargoLabel||'Gouden doelbal')+' zakt alleen. Geen zet verbruikt.':'Geen match: de stukken gaan terug. Geen zet verbruikt.');
  await wait(166);
  if(id!==ticket)return;
  busy=false;delete B.dataset.phase;paint(before);
  return;
 }
 B.dataset.phase='cascade';
 for(const f of out.frames){
  if(id!==ticket)return;
  paint(f.before,{hit:f.effect.removed});flash(f.effect.sources);sparks(f,!!f.effect.fx.length||f.n>=3);
  streak=Math.max(streak,f.n);$('streak').textContent='×'+streak;
  const made=f.afterClear.board.find((p,i)=>p?.p&&p.p!==f.before.board[i]?.p);
  const t=f.effect.fx.length>1?'POWERCOMBO!':f.n>=4?'MEGAKETTING ×'+f.n:f.n>1?'Ketting ×'+f.n:f.effect.fx[0]?powers[f.effect.fx[0]][1]+'!':made?powers[made.p][1]+' gemaakt':'';
  if(t){banner(t,f.effect.fx.length>1||f.n>=4?'mega':'hot');stat(t);}
  if(f.effect.fx.length)audio.play('power',{power:f.effect.fx.length>1?'combo':f.effect.fx[0]});else if(made)audio.play('charge');else audio.play('match',{chain:f.n,size:f.effect.removed.length});await wait(f.effect.fx.length||f.n>=3?247:190);if(id!==ticket)return;
  paint(f.afterFall,{drop:f.drop.from});
  if(f.drop.goals.length){banner(state.level.dropText||'GOAL!', 'mega');stat(state.level.dropText||'Goal!');audio.play('goal');}
  await wait(245);
 }
 if(id!==ticket)return;
 busy=false;delete B.dataset.phase;paint(out.final);best();
 if(out.shuffled){B.classList.add('liberty');setTimeout(()=>B.classList.remove('liberty'),350);stat('Geen zetten meer. Het bord is geschud.');}
 else {const n=out.frames.length;stat(n>1?'Kettingreactie ×'+n+'!':out.frames.some(f=>f.drop.goals.length)?(state.level.dropText||'Goal!'):'Goede zet.');}
 const win=state.done>=state.total;
 if(win||state.turns===0){
  $('resultaattitel').textContent=win?'Level gehaald!':'Geen zetten meer';
  $('resultaattekst').textContent=win?'Score: '+state.score.toLocaleString('nl-NL')+'. Probeer een andere wereld of speel voor een hoger record.':'Je bereikte '+state.done+' van '+state.total+'. Probeer het nog een keer.';
  $('verder').hidden=!win;$('verder').textContent=index===M.levels.length-1?'Naar Glaswerk':'Volgend level';nav();$('trophy').innerHTML=win?icon('prism'):'';
  $('resultaat').dataset.win=win?'1':'0';audio.play(win?'win':'out');
  if(win&& !reduced()){sparks(null,true,true);banner('LEVEL GEHAALD!','mega');await wait(540);if(id!==ticket)return;}
  $('resultaat').showModal();
 }
}
function input(i){
 if(busy||state.turns<=0||state.done>=state.total)return;
 if(sel===i){sel=-1;paint(current());return;}
 if(sel>=0&&M.adjacent(sel,i)){play(sel,i);return;}
 sel=i;hints=[];paint(current());stat('Kies een buur om te wisselen.');audio.play('select');
}
B.addEventListener('keydown',e=>{
 const i=+e.target.dataset.i;if(!Number.isInteger(i))return;
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-M.W,ArrowDown:M.W}[e.key];
 if(delta){e.preventDefault();if(M.adjacent(i,i+delta))setFocus(i+delta);}
 if(e.key==='Escape'){sel=-1;paint(current());}
});
B.addEventListener('pointerdown',e=>{
 const t=e.target.closest('.tile');
 if(!t||!e.isPrimary||e.button!==0||busy)return;
 lastPointer=null;
 gesture={i:+t.dataset.i,x:e.clientX,y:e.clientY,id:e.pointerId,
  span:Math.min(16,Math.max(9,t.getBoundingClientRect().width*.23))};
});
window.addEventListener('pointerup',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;const g=gesture;gesture=null;
 const x=e.clientX-g.x,y=e.clientY-g.y;
 const under=document.elementFromPoint(e.clientX,e.clientY)?.closest('.tile');
 lastPointer={time:performance.now(),tiles:under?[g.i,+under.dataset.i]:[g.i]};
 if(Math.max(Math.abs(x),Math.abs(y))<g.span){if(under?.dataset.i===String(g.i))input(g.i);return;}
 const dst=g.i+(Math.abs(x)>Math.abs(y)?Math.sign(x):M.W*Math.sign(y));
 if(M.adjacent(g.i,dst))play(g.i,dst);
});
window.addEventListener('pointercancel',e=>{if(gesture?.id===e.pointerId)gesture=null;});
window.addEventListener('blur',()=>{gesture=null;lastPointer=null;});
$('hint').onclick=()=>{
 if(busy||state.turns<=0||state.done>=state.total)return;
 hints=M.moves(state.board)[0]||[];sel=-1;paint(current());stat(hints.length?'Probeer de twee gemarkeerde stukken.':'Geen zet gevonden.');
};
$('uitleg').onclick=()=>$('regels').showModal();$('opnieuw').onclick=()=>load(index);$('herkans').onclick=()=>load(index);$('verder').onclick=()=>load((index+1)%M.levels.length);
load(0);
})();
