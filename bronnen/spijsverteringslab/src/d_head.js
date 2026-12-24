<script>
/* ---------- uitlegkaart naast het lichaam ---------- */
const info=$('#info');
let current=null;
function homeCard(){
  current=null;
  info.innerHTML=`<h2>Wat gebeurt er met je eten?</h2>
  <p><b>Klik op een orgaan</b> om in te zoomen en te zien wat daar gebeurt. Of druk op <i>Laat een hapje reizen</i>.</p>
  <p class="small">${V3on()?'Je kijkt in 3D. Sleep om het lichaam te draaien.':'Kies 3D om het lichaam van alle kanten te bekijken.'}</p>
  <ol class="trip">${ORDER.map(k=>`<li class="done"><button class="opt" data-go="${k}" style="border:0;padding:2px 4px;background:none;font-weight:700">${ORG[k].n}</button> <span class="small">· ${ORG[k].tijd}</span></li>`).join('')}</ol>
  <p class="small"><b>Hulporganen:</b> ${HELP.map(k=>`<button class="opt" data-go="${k}" style="padding:1px 6px">${ORG[k].n}</button>`).join(' ')} Hier gaat geen voedsel doorheen.</p>
  <div class="chips"><span class="chip c-mech">mechanisch = kleiner maken</span><span class="chip c-chem">chemisch = afbreken met enzymen</span><span class="chip c-opn">opname = door de darmwand het lichaam in</span></div>`;
  info.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>zoomTo(b.dataset.go));
}
function V3on(){return !!(window.V3&&V3.on);}

/* ---------- inzoomen in 2D ---------- */
const BASE=body.getAttribute('viewBox').split(' ').map(Number), AR=BASE[2]/BASE[3]; let VB=BASE.slice(), vbAnim=null;
function setVB(v){VB=v;body.setAttribute('viewBox',v.map(n=>n.toFixed(1)).join(' '));}
function animVB(to,ms=650){
  const from=VB.slice(), t0=performance.now(); cancelAnimationFrame(vbAnim);
  if(RM){setVB(to);return;}
  const step=now=>{let k=Math.min(1,(now-t0)/ms);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    setVB(from.map((f,i)=>f+(to[i]-f)*k)); if(k<1)vbAnim=requestAnimationFrame(step);};
  vbAnim=requestAnimationFrame(step);
}
function zoom2D(k){
  const g=body.querySelector(`.organ[data-organ="${k}"]`), b=g.getBBox();
  let w=Math.max(b.width,b.height*AR)+80, h=w/AR;
  animVB([b.x+b.width/2-w/2,b.y+b.height/2-h/2,w,h]);
  $$('#body .organ').forEach(o=>o.classList.toggle('sel',o===g)); body.classList.add('dim');$('#fpath').setAttribute('d',[...g.querySelectorAll('.hot')].map(p=>p.getAttribute('d')).join(' '));
}
function unzoom2D(){animVB(BASE);body.classList.remove('dim');$('#fpath').setAttribute('d','');$$('#body .organ').forEach(o=>o.classList.remove('sel'));}
function zoomTo(k){
  stopTrip(); current=k;
  if(V3on())V3.zoom(k); else zoom2D(k);
  $('#back').hidden=false; showDetail(k); stageState();
}
function unzoom(){
  if(V3on())V3.unzoom(); else unzoom2D();
  $('#back').hidden=true; stopDetail(); homeCard(); current=null; stageState();
}
$$('#body .organ').forEach(g=>{g.onclick=()=>zoomTo(g.dataset.organ);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoomTo(g.dataset.organ);info.querySelector('h2').focus({preventScroll:true});}}});
$('#back').onclick=e=>{const terugOrg=current;unzoom();if(e.detail===0&&terugOrg&&!V3on())body.querySelector(`.organ[data-organ="${terugOrg}"]`)?.focus({preventScroll:true});};

/* ---------- detailkaart ---------- */
let detTick=null, detRaf=0, detClk=null, detPP=null;
function showDetail(k){
  const o=ORG[k], i=ORDER.indexOf(k), three=V3on();
  info.innerHTML=`<div class="station">${i>=0?`<span class="num">${i+1}</span>`:''}<h2 tabindex="-1">${o.n}</h2></div>
  <div class="chips">${o.t.map(t=>`<span class="chip ${CH[t][0]}">${CH[t][1]}</span>`).join('')}</div>
  ${three?'<p class="small">De 3D-animatie links laat zien wat hier gebeurt. Sleep om te draaien.</p>':`<div class="detail"><svg id="det" viewBox="0 0 360 230" role="img" aria-label="Animatie: ${o.n}"></svg></div>`}
  <ul class="steps">${o.s.map(s=>`<li>${tx(s)}</li>`).join('')}</ul>
  ${k==='dunne'||k==='dikke'?`<p class="small">Kijk ook in het anatomieboek: <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines">${k==='dunne'?'darmvlokken onder de microscoop':'uitstulpingen van de dikke darm'} (OpenStax, Engelstalig)</a>.</p>`:''}
  <p class="small">Hoe lang? ${o.tijd}.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${i>0?`<button class="btn ghost" data-go="${ORDER[i-1]}">← ${ORG[ORDER[i-1]].n}</button>`:''}${i>=0&&i<6?`<button class="btn" data-go="${ORDER[i+1]}">${ORG[ORDER[i+1]].n} →</button>`:''}</div>`;
  info.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>zoomTo(b.dataset.go));
  stopDetail(); if(three)return;
  detTick=DET[k]($('#det')); detClk=makeClock(); if(RM)detClk.t=2.5;
  detPP=makePP(info.querySelector('.detail'),()=>{detClk.on=!detClk.on;detPP.set(detClk.on?'playing':'paused');});
  const loop=now=>{detTick(detClk.step(now));detRaf=requestAnimationFrame(loop)};
  detRaf=requestAnimationFrame(loop);
}
function stopDetail(){cancelAnimationFrame(detRaf);detTick=null;}
onLevel.push(()=>{if(current)showDetail(current);});
