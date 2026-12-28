/* ---------- motor van de wiskundelabs (bronnen/wiskundelab) ----------
   Gedeeld door alle labs die met bouw.py worden gebouwd. Het lab zelf (labs/<id>/lab.js)
   maakt een object LAB met: id, LEVELS, startBeeld(), startCap, leerpadNoot, WALKS,
   doelen, opRij, uitlegInfo, renderVrij(). Zie README.md. */
'use strict';
/* ---------- hulpjes ---------- */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lees=(k,f)=>{try{return JSON.parse(localStorage.getItem(LAB_ID+'-'+k)||'null')??f;}catch(e){return f;}};
const bewaar=(k,v)=>{try{localStorage.setItem(LAB_ID+'-'+k,JSON.stringify(v));}catch(e){}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const kies=a=>a[rnd(0,a.length-1)];
const hussel=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const nl=n=>{const r=Math.round(n*1000)/1000;return (Object.is(r,-0)?'0':String(r)).replace('.',',').replace('-','−');};
const klem=(x,a,b)=>Math.max(a,Math.min(b,x));
const r1=x=>Math.round(x*10)/10;
const r2=x=>Math.round(x*100)/100;
const pt=(x,y)=>`(${nl(x)}, ${nl(y)})`;
const ggd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
// Invoer lezen: 1,5 · 1.5 · 3/2 · −3/2 · ½ · "x = 4" mag allemaal.
function getal(s){
  s=String(s).replace(/\s/g,'').replace(/[−–]/g,'-').replace(/^[a-z]*=/i,'').replace('½','.5').replace(/^(-?)\.5$/,'$10.5').replace(/(°|%|cm|m|km)$/i,'');
  if(s==='')return null;
  let m=s.match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/);if(m){const t=+m[1].replace(',','.'),n=+m[2].replace(',','.');return n?t/n:null;}
  if(/^-?\d*[.,]?\d+$/.test(s))return Number(s.replace(',','.'));
  return null;
}

/* ---------- het beeld ---------- */
const svg=$('#beeld');
let SCENE=null;
function toon(sc){SCENE=sc;svg.setAttribute('viewBox',sc.vb||LAB.vb||'0 0 560 520');svg.innerHTML=sc.svg;svg.setAttribute('aria-label',sc.alt||'Beeld');}
/* Beeld voor een veelgemaakte fout: links de fout, rechts de goede aanpak. Nooit alleen kleur: ✗ en ✓ staan erbij. */
function foutBeeld(fout,goed){
  const e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'),r=(y,c,kop,tekst)=>`<rect x="30" y="${y}" width="500" height="200" rx="14" fill="#fff" stroke="${c}" stroke-width="4"/><text x="56" y="${y+44}" font-size="26" font-weight="700" fill="${c}">${kop}</text>`+
    String(tekst).split('\n').map((t,i)=>`<text x="280" y="${y+100+i*40}" font-size="30" text-anchor="middle" fill="currentColor">${e(t)}</text>`).join('');
  return {svg:r(40,'#b3261e','✗ Fout',fout)+r(280,'#17703f','✓ Goed',goed),vb:'0 0 560 520',alt:`Fout: ${String(fout).replace(/\n/g,'; ')}. Goed: ${String(goed).replace(/\n/g,'; ')}.`};
}
function caption(f,t){$('#caption').innerHTML=`<div class="f">${f}</div><div class="hand">${t}</div>`;}
const leegBeeld=(v,titel)=>OefenGrafiek.grafiek({v,titel,leeg:'De grafiek verschijnt als je klaar bent.',alt:'Leeg assenstelsel'});

/* ---------- slepen of pijltjes ----------
   TK = {get(k)→[x,y], zet(k,x,y), stap: 1, alleenX:{k:true}, alleenY:{k:true}}
   De scène moet omzet(sx,sy)→[x,y] hebben (OefenGrafiek doet dat al). */
let TK=null,sleepK=null;
function verplaats(k,x,y){
  const s=TK.stap||1,v=SCENE&&SCENE.venster;x=Math.round(x/s)*s;y=Math.round(y/s)*s;
  if(v){x=klem(x,Math.ceil(v.x0/s)*s,Math.floor(v.x1/s)*s);y=klem(y,Math.ceil(v.y0/s)*s,Math.floor(v.y1/s)*s);}
  if(TK.alleenX&&TK.alleenX[k])y=TK.get(k)[1];if(TK.alleenY&&TK.alleenY[k])x=TK.get(k)[0];
  const [ox,oy]=TK.get(k);if(Math.abs(ox-x)<1e-9&&Math.abs(oy-y)<1e-9)return;
  TK.zet(k,x,y);
}
function puntIn(e){const m=svg.getScreenCTM();if(!m||!SCENE||!SCENE.omzet)return null;return SCENE.omzet((e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d);}
svg.addEventListener('pointerdown',e=>{const h=e.target.closest('.handle');if(!h||!TK)return;sleepK=h.dataset.k;svg.setPointerCapture(e.pointerId);e.preventDefault();});
svg.addEventListener('pointermove',e=>{if(sleepK==null||!TK)return;const p=puntIn(e);if(p)verplaats(sleepK,p[0],p[1]);});
const losLaten=()=>{sleepK=null;};svg.addEventListener('pointerup',losLaten);svg.addEventListener('pointercancel',losLaten);
svg.addEventListener('keydown',e=>{const h=e.target.closest('.handle');if(!h||!TK)return;
  const d={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];if(!d)return;e.preventDefault();
  const k=h.dataset.k,[x,y]=TK.get(k),s=TK.stap||1;verplaats(k,x+d[0]*s,y+d[1]*s);svg.querySelector(`.handle[data-k="${k}"]`)?.focus();});

/* ---------- tabbladen ---------- */
let TAB=(new URLSearchParams(location.search).get('tab')||'').replace('oefenen','oefen');
if(!['oefen','vrij','uitleg'].includes(TAB))TAB='vrij';
const tabs=[...document.querySelectorAll('nav.tabs button')];
function zetTab(t){TAB=t;stopSpeel();TK=null;tabs.forEach(x=>x.setAttribute('aria-selected',String(x.dataset.tab===t)));render();}
tabs.forEach((b,i)=>{b.onclick=()=>zetTab(b.dataset.tab);
  b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();n.click();}};});
function render(){document.body.classList.toggle('vraag-actief',TAB==='oefen'&&!!Q);$('#score').hidden=!(TAB==='oefen'&&Q);
  ({oefen:renderOefen,vrij:()=>{TK=null;LAB.renderVrij();},uitleg:renderUitleg})[TAB]();}

/* ---------- Oefenen ----------
   Een vraag: {tag, ask, big, cap:[kop,zin], scene(fase), steps:[...], res}
   Een stap:  {t, hint, tussen, type:'getal'|'keuze'|'teken', ...}
     getal: velden:[{l,a,tol}], diag:[[waarde,melding,tol]], diagFn(w)→melding, paar, tip, uit
     keuze: opts:[{t,ok,f}]
     teken: tk:{start:[x,y],doel:[x,y]}, beeld([x,y])→scène met handle, fout([x,y])→melding, uit */
const SUPPORT=['full','medium','none'],SUP_LABEL={full:'Met hulp',medium:'Minder hulp',none:'Zelfstandig'};
let PROG,R=null,Q=null,NIV=null;
/* Niveaus (optioneel, LABSTIJL.md §4a): LAB.NIVEAUS=[[sleutel,knoptekst],…] van laag naar hoog, en per onderdeel niv:[sleutels].
   Een onderdeel zonder niv hoort bij elk niveau. LAB.uitlegNiv={sleutel:[stap-ID's]}: deze uitlegstappen beginnen pas op dat niveau.
   De knoppen staan in de kop. Niveaus met precies dezelfde stof worden vanzelf één knop. De regel "Extra op …" komt uit de titels in het leerpad. */
let NIVS=null;
const opNiv=(x,n)=>!NIVS||!x.niv||[n,...(NIVS.find(y=>y.id===n)?.ook||[])].some(k=>x.niv.includes(k));
const zichtbaar=(n=NIV)=>LAB.LEVELS.filter(l=>opNiv(l,n));
const stapOp=(s,n)=>{if(!NIVS||!LAB.uitlegNiv)return true;const v=Object.keys(LAB.uitlegNiv).find(k=>LAB.uitlegNiv[k].includes(s.id));
  return !v||NIVS.findIndex(x=>x.id===n)>=NIVS.findIndex(x=>x.id===v||x.ook.includes(v));};
const walks=()=>LAB.WALKS.map(w=>({...w,s:w.s.filter(s=>stapOp(s,NIV))})).filter(w=>w.s.length);
const nivLabel=heeft=>NIVS?Niveau.label(NIVS,NIV,heeft):'';
function maakNiveaus(){
  if(!LAB.NIVEAUS)return;
  const stof=n=>LAB.LEVELS.filter(l=>!l.niv||l.niv.includes(n)).map(l=>l.id).join();
  NIVS=[];LAB.NIVEAUS.forEach(([id,naam])=>{const v=NIVS.at(-1);if(v&&stof(v.id)===stof(id)&&!LAB.uitlegNiv?.[id]){v.ook.push(id);v.naam+='/'+naam;}else NIVS.push({id,naam,ook:[]});});
  const laag=zichtbaar(NIVS[0].id).map(l=>l.title),klein=t=>/^[A-ZÀ-Ý][a-zà-ÿ]/.test(t)&&!/^Newton/.test(t)?t[0].toLowerCase()+t.slice(1):t;
  NIVS.slice(1).forEach(n=>{n.extra=zichtbaar(n.id).map(l=>l.title).filter(t=>!laag.includes(t)).map(t=>klein(t.replace(/ \(plus\)$/,''))).join(', ')||undefined;});
  NIV=Niveau.start(NIVS,lees('niveau'));
  $('.nivwrap').hidden=NIVS.length<2;
  $('#niv').innerHTML=NIVS.map(n=>`<button type="button" data-niv="${n.id}">${esc(n.naam)}</button>`).join('');
  document.querySelectorAll('#niv button').forEach(b=>b.onclick=()=>{zetNiveau(b.dataset.niv);Niveau.bewaar(NIVS,NIV);stopSpeel();R=null;Q=null;WI=0;W=0;render();});
  zetNiveau(NIV);
}
function zetNiveau(n){NIV=n;bewaar('niveau',n);document.querySelectorAll('#niv button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.niv===n)));if(NIVS.length>1)Niveau.regel(NIVS,n);}
const RL=()=>LAB.ROUND_LEN||6,MS=()=>LAB.MASTER||5;
function renderOefen(){
  TK=null;
  if(R&&R.klaar)return renderResultaat();
  if(Q)return renderVraag();
  const L=zichtbaar(),laag=new Set(NIVS?zichtbaar(NIVS[0].id).map(l=>l.title):[]),next=L.find(l=>!PROG[l.id]?.mastered)||L.at(-1);
  toon(LAB.startBeeld());caption(LAB.startCap||LAB.titel,'Kies een onderdeel in het leerpad.');
  $('#left').innerHTML=`<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${L.map(l=>{const p=PROG[l.id]||{};return `<li class="${p.mastered?'mastered':''} ${l===next?'next':''}">
      <span class="lvnum">${p.mastered?'✓':L.indexOf(l)+1}</span>
      <div class="lvtxt"><strong>${esc(l.title)}${laag.has(l.title)?'':nivLabel(n=>opNiv(l,n))}</strong><span class="small">${esc(l.desc)}</span><span class="ex">${esc(l.ex)}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}" aria-label="Start ${esc(l.title)}">Start</button><span class="small">${p.mastered?'beheerst':p.best?`beste: ${p.best} van ${RL()}`:'nog niet gedaan'}</span></div></li>`;}).join('')}</ol>
    <p class="small">${LAB.leerpadNoot||''} Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{R={level:+b.dataset.start,i:0,goed:0,fout:0,hints:0,support:'full',streak:0,res:[]};nieuweVraag();});
}
function nieuweVraag(){
  const L=LAB.LEVELS.find(l=>l.id===R.level),v=L.maak();
  v.steps.forEach((s,i)=>s.idx=i);
  Q={...v,steps:R.support==='none'?v.steps.filter(s=>!s.tussen):v.steps,stap:0,fout:false,inv:{},fbs:{},klaar:false,melding:'',tk:null};
  render();
}
// Optionele tabel bij een vraag: {rijen:[[kop, cel, cel…], …]}; lege cel = null (toont '…').
function vraagTabel(t){return `<table class="vtabel">${t.rijen.map(r=>`<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c=>`<td>${c==null?'…':esc(typeof c==='number'?nl(c):c)}</td>`).join('')}</tr>`).join('')}</table>`;}
const fase=()=>Q.stap===0?0:Q.steps[Q.stap-1].idx+1;
function supportDots(){const i=SUPPORT.indexOf(R.support);return `<span class="sup" title="Hoeveel hulp je krijgt">${[0,1,2].map(k=>`<i class="${k<=2-i?'on':''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`;}
function hint(tekst){
  if(R.support==='none')return '';
  if(R.support==='medium')return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function stapHTML(s,i){
  const done=i<Q.stap,fb=Q.fbs[i]||{c:'fb',h:''};
  let h=`<section class="card step ${done?'done':''}"><h3><span class="num">${i+1}</span>${esc(s.t)}</h3>${done?'':hint(esc(s.hint))}`;
  if(s.type==='keuze')h+=`<div class="choices">${s.opts.map((o,k)=>`<button type="button" class="choice ${done&&o.ok?'ok':''}" data-stap="${i}" data-k="${k}" ${done?'disabled':''}>${esc(o.t)}</button>`).join('')}</div>`;
  else if(s.type==='teken')h+=`<div class="actions"><button type="button" class="btn" data-tc="${i}" ${done?'disabled':''}>Controleer</button><button type="button" class="btn sec" data-tv="${i}" ${done?'disabled':''}>Doe voor</button></div>`;
  else h+=`<form data-f="${i}" novalidate><div class="velden">${s.velden.map((v,k)=>`<label class="veld"><span>${esc(v.l)}</span><input id="in${i}_${k}" ${v.tekst?'':'inputmode="decimal"'} autocomplete="off" spellcheck="false" value="${esc(Q.inv[i]?.[k]??'')}" ${done?'disabled':''}>${v.e?`<span class="eenh">${esc(v.e)}</span>`:''}</label>`).join('')}</div>
      ${s.knoppen&&!done?`<div class="actions toetsen">${s.knoppen.map(t=>`<button type="button" class="chipbtn" data-ins="${esc(t)}" data-stapk="${i}">${esc(t)}</button>`).join('')}</div>`:''}
      <div class="actions"><button class="btn" ${done?'disabled':''}>Controleer</button><button type="button" class="btn sec" data-voor="${i}" ${done?'disabled':''}>Doe voor</button></div></form>`;
  h+=`<div class="${fb.c}" id="fb${i}" aria-live="polite">${fb.h}</div>`;
  if(Q.klaar&&i===Q.steps.length-1)h+=`<div id="nextwrap">${Q.melding}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${R.i===RL()-1?'Bekijk je resultaat':'Volgende vraag →'}</button></div></div>`;
  return h+'</section>';
}
// Een veld met eigen controle (v.check) leest de tekst zelf; anders verwachten we een getal.
const pastVeld=(v,inv,w)=>v.check?v.check(inv):(w!=null&&Math.abs(w-v.a)<=(v.tol??0.005));
function beeldVraag(){
  const s=Q.steps[Q.stap];
  if(s&&s.type==='teken'&&!Q.klaar){if(!Q.tk)Q.tk=s.tk.start.slice();TK={get:()=>Q.tk,zet:(k,x,y)=>{Q.tk=[x,y];toon(s.beeld(Q.tk));},stap:s.tk.stap||1};toon(s.beeld(Q.tk));}
  else{TK=null;toon(Q.scene(fase()));}
}
let laatsteVeld=null;
function renderVraag(focus){
  const L=LAB.LEVELS.find(l=>l.id===R.level);
  $('#left').innerHTML=`<div class="qhead"><span>${(zichtbaar().indexOf(L)+1)||LAB.LEVELS.indexOf(L)+1}. ${esc(L.title)} · vraag ${R.i+1} van ${RL()}</span><span class="tag">${esc(Q.tag)}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="ask">${esc(Q.ask)}</div><div class="big">${esc(Q.big)}</div>${Q.tabel?vraagTabel(Q.tabel):''}</div>${Q.steps.map((s,i)=>i<=Q.stap?stapHTML(s,i):'').join('')}`;
  beeldVraag();caption(esc(Q.cap[0]),esc(Q.cap[1]));
  $('#score').textContent=R.i||Q.klaar?`${R.goed} van ${R.i+(Q.klaar?1:0)} foutloos`:'';
  $('#stop').onclick=()=>{R=null;Q=null;TK=null;render();};
  $('#left').querySelectorAll('[data-hint]').forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;b.remove();R.hints++;});
  $('#left').querySelectorAll('input').forEach(el=>el.addEventListener('focus',()=>laatsteVeld=el));
  $('#left').querySelectorAll('[data-ins]').forEach(b=>b.onclick=()=>{const i=b.dataset.stapk,el=(laatsteVeld&&laatsteVeld.id.startsWith('in'+i+'_'))?laatsteVeld:$(`#in${i}_0`);
    const p=el.selectionStart??el.value.length;el.value=el.value.slice(0,p)+b.dataset.ins+el.value.slice(el.selectionEnd??p);el.focus();el.setSelectionRange(p+b.dataset.ins.length,p+b.dataset.ins.length);});
  $('#left').querySelectorAll('.choice').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.stap,o=Q.steps[i].opts[+b.dataset.k];
    if(o.ok){Q.fbs[i]={c:'fb good',h:`<b>Goed!</b> ${esc(Q.steps[i].uit||o.t)}`};verder(i);}
    else{b.classList.add('no');b.disabled=true;Q.fout=true;const fb=$('#fb'+i);fb.className='fb bad';fb.innerHTML=`<b>Niet goed.</b> ${esc(o.f||'')} Kies opnieuw.`;}
  });
  $('#left').querySelectorAll('form[data-f]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
    const i=+f.dataset.f,s=Q.steps[i],fb=$('#fb'+i),inv=s.velden.map((_,k)=>$(`#in${i}_${k}`).value),w=inv.map(getal);
    Q.inv[i]=inv;
    if(s.velden.some((v,k)=>v.check?!inv[k].trim():w[k]==null)){fb.className='fb hint';fb.textContent=s.velden.some(v=>v.check)?'Vul overal iets in.':(s.velden.length>1?'Vul overal een getal in.':'Vul een getal in.');return;}
    let mis;
    if(s.paar){const a=s.velden.map(v=>v.a).sort((x,y)=>x-y),b=w.slice().sort((x,y)=>x-y);mis=a.every((x,k)=>Math.abs(b[k]-x)<=(s.velden[k].tol??0.005))?-1:0;}
    else mis=s.velden.findIndex((v,k)=>!pastVeld(v,inv[k],w[k]));
    if(mis<0){Q.fbs[i]={c:'fb good',h:`<b>Goed!</b> ${esc(s.uit)}`};verder(i);return;}
    Q.fout=true;
    const d=(s.diagFn&&s.diagFn(w,inv))||(s.velden.length===1&&w[0]!=null&&((s.diag||[]).find(x=>Math.abs(w[0]-x[0])<=(x[2]??0.005))||[])[1]);
    fb.className='fb bad';fb.innerHTML=`<b>Niet goed.</b> ${esc(d||((s.velden.length>1&&!s.paar?`Kijk nog eens naar: ${s.velden[mis].l}. `:'')+(s.tip||s.hint||'')))} Probeer het nog eens.`;
    $(`#in${i}_${mis}`).focus();
  }));
  $('#left').querySelectorAll('[data-voor]').forEach(b=>b.onclick=()=>{const i=+b.dataset.voor,s=Q.steps[i];
    Q.fout=true;Q.inv[i]=s.velden.map(v=>v.toon??nl(v.a));Q.fbs[i]={c:'fb info',h:`<b>Zo doe je het.</b> ${esc(s.uit)}`};verder(i);});
  $('#left').querySelectorAll('[data-tc]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tc,s=Q.steps[i],fb=$('#fb'+i);
    if(Math.abs(Q.tk[0]-s.tk.doel[0])<1e-9&&Math.abs(Q.tk[1]-s.tk.doel[1])<1e-9){Q.fbs[i]={c:'fb good',h:`<b>Goed!</b> ${esc(s.uit)}`};verder(i);return;}
    Q.fout=true;fb.className='fb bad';fb.innerHTML=`<b>Niet goed.</b> ${esc(s.fout(Q.tk))} Probeer het nog eens.`;});
  $('#left').querySelectorAll('[data-tv]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tv,s=Q.steps[i];
    Q.fout=true;Q.tk=s.tk.doel.slice();Q.fbs[i]={c:'fb info',h:`<b>Zo doe je het.</b> ${esc(s.uit)}`};verder(i);});
  if($('#verder')){$('#verder').onclick=()=>{R.i++;if(R.i>=RL()){R.klaar=true;Q=null;TK=null;bewaarRonde();render();}else nieuweVraag();};}
  if(focus){const el=Q.klaar?$('#verder'):$('#left').querySelector('section.step:not(.done) input, section.step:not(.done) .choice, section.step:not(.done) [data-tc]');el?.focus();}
}
function verder(i){
  Q.stap=i+1;
  if(Q.stap>=Q.steps.length){Q.klaar=true;const schoon=!Q.fout;R.res.push({ok:schoon,t:Q.res});schoon?R.goed++:R.fout++;Q.melding=adapt(schoon);}
  renderVraag(true);
}
function adapt(schoon){
  const i=SUPPORT.indexOf(R.support);
  if(schoon){R.streak++;const nodig=R.support==='full'?2:3;if(i<2&&R.streak>=nodig){R.support=SUPPORT[i+1];R.streak=0;return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`;}}
  else{R.streak=0;if(i>0){R.support=SUPPORT[i-1];return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`;}}
  return '';
}
function bewaarRonde(){const p=PROG[R.level]||{};p.best=Math.max(p.best||0,R.goed);if(R.goed>=MS())p.mastered=true;PROG[R.level]=p;bewaar('voortgang',PROG);}
function renderResultaat(){
  $('#score').textContent='';
  toon(LAB.startBeeld());caption('Klaar met deze ronde','Bekijk links je resultaat.');
  $('#left').innerHTML=`<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed>=MS()?`<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>`:`<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${MS()} van de ${RL()} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r=>`<li><span class="mk ${r.ok?'ok':'no'}">${r.ok?'✓':'✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick=()=>{R=null;render();};
}

/* ---------- Vrij proberen: hulpjes voor het lab ---------- */
function schuif(k,naam,min,max,stap,w){return `<label class="schuif"><b>${naam}</b><input type="range" id="s_${k}" min="${min}" max="${max}" step="${stap}" value="${w}" aria-label="${esc(naam)}"><output id="o_${k}">${nl(w)}</output></label>`;}
function vrijKop(info,zin){return `<div class="kop"><h2>Vrij proberen</h2><details class="info"><summary aria-label="Hoe werkt het?"><span aria-hidden="true">?</span></summary><div>${info}</div></details></div>
    <p>Hier zijn geen opgaven en geen score. ${zin}</p>`;}

/* ---------- Uitleg: stap voor stap ---------- */
let WI=0,W=0,speel=null;
function stopSpeel(){if(speel){clearTimeout(speel);speel=null;}}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): alleen in labs met LAB.HULP en een `id` per stap. */
const HULP_AAN=()=>!!(LAB.HULP&&window.UitlegHulp);
function gaNaarStap(id){const w=LAB.WALKS.flatMap(x=>x.s).find(y=>y.id===id);if(w&&!stapOp(w,NIV))zetNiveau(NIVS.find(n=>stapOp(w,n.id)).id);
  walks().forEach((x,i)=>x.s.forEach((y,j)=>{if(y.id===id){stopSpeel();WI=i;W=j;renderUitleg();}}));}
function renderUitleg(){
  TK=null;
  const WALKS=walks(),wk=WALKS[WI],w=wk.s[W];
  toon(w.sc());caption(`${wk.n}: ${w.t}`,'Het beeld loopt mee met de stappen.');
  $('#left').innerHTML=`<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wex" role="group" aria-label="Kies een onderwerp">${WALKS.map((x,i)=>`<button type="button" class="chipbtn" data-wi="${i}" aria-pressed="${i===WI}">${x.n}</button>`).join('')}</div>
    <div class="wprog">Stap ${W+1} van ${wk.s.length}<span class="wdots">${wk.s.map((_,i)=>`<button type="button" aria-label="Stap ${i+1}" class="${i<W?'done':''} ${i===W?'on':''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W+1}. ${w.t}${nivLabel(n=>stapOp(w,n))}</h3><p>${w.p}</p></div>
    ${HULP_AAN()?UitlegHulp.html(w.id,LAB.HULP,{titel:w.t,laatste:WI===WALKS.length-1&&W===wk.s.length-1}):''}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W===0?'disabled':''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W===wk.s.length-1?'disabled':''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speel?'Pauzeren':'▶ Speel alles af'}</button></div></section>
    <section class="card uitleg"><div class="kop"><h2>Dit leer je</h2>
      <details class="info"><summary aria-label="${esc(LAB.uitlegInfo[0])}"><span aria-hidden="true">?</span></summary><div><p>${LAB.uitlegInfo[1]}</p></div></details></div>
      <ul class="doelen">${LAB.doelen.map(d=>`<li>${d}</li>`).join('')}</ul></section>
    <section class="card uitleg"><h2>Op een rij</h2>${LAB.opRij}</section>`;
  const ga=i=>{stopSpeel();W=i;renderUitleg();};
  $('#wvor').onclick=()=>ga(W-1);$('#wvol').onclick=()=>ga(W+1);
  $('#left').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>ga(+b.dataset.w));
  $('#left').querySelectorAll('[data-wi]').forEach(b=>b.onclick=()=>{stopSpeel();WI=+b.dataset.wi;W=0;renderUitleg();});
  $('#wspeel').onclick=()=>{
    if(speel){stopSpeel();renderUitleg();$('#wspeel').focus();return;}
    if(W===wk.s.length-1)W=0;
    const door=()=>{speel=setTimeout(()=>{if(W<walks()[WI].s.length-1){W++;door();renderUitleg();}else{speel=null;renderUitleg();}},5000);};
    door();renderUitleg();$('#wspeel').focus();};
  if(HULP_AAN())UitlegHulp.koppel({gaNaar:gaNaarStap});
}
document.addEventListener('keydown',e=>{if(TAB!=='uitleg'||e.target.closest('input,select,textarea,nav.tabs'))return;
  if(e.key==='ArrowRight'&&W<walks()[WI].s.length-1){$('#wvol').click();$('#wvol').focus();}
  if(e.key==='ArrowLeft'&&W>0){$('#wvor').click();$('#wvor').focus();}});

function start(){PROG=lees('voortgang',{});
  maakNiveaus();
  const hervat=HULP_AAN()?UitlegHulp.hervat():null;
  zetTab(hervat?'uitleg':TAB);if(hervat)gaNaarStap(hervat);}
