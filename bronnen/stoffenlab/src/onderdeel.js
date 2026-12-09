/* ============================================================
   ONDERDELEN: bij elk onderdeel van het leerpad een uitleg en een vrij lab
   ============================================================ */
const LABFN={vw:[labVeilig,'Stel de brander in, of lees een chemiekaart.'],re:[labProef,'Doe een proefje en beslis: is het een chemische reactie?'],
 sf:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. Rechts zie je de deeltjes.'],se:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. Rechts zie je de deeltjes.'],sk:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. Rechts zie je de deeltjes.'],
 em:[labEenheden,'Typ een getal en kies de eenheden.'],ev:[labEenheden,'Typ een getal en kies de eenheden.'],eig:[labEig,'Doe proefjes met een stof, of raad een geheime stof.'],fa:[labFasen,'Verander de temperatuur en kijk wat de moleculen doen.'],
 zm:[labDeeltjes,'Doe stoffen in het bakje. Zuivere stof of mengsel? Homogeen of heterogeen?'],kt:[labFase,'Verwarm een stof en kijk naar de deeltjes en de grafiek.'],
 mg:[labMeng,'Maak een mengsel. Roer, schud of laat staan. Rechts zie je de deeltjes.'],sch:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. Rechts zie je de deeltjes.'],
 co:[labCap,'Kies een vloeistof en maak het buisje dunner of dikker.'],gasv:[labGas,'Verwarm, pers samen of pomp gas bij. Wat doet de druk?'],
 eh:[labEenheden,'Typ een getal en kies de eenheden.'],pc:[labProcent,'Meng zelf en kijk wat er met het percentage gebeurt.'],rho:[labDicht,'Drijft het, zweeft het of zinkt het? Of meet zelf een blokje op.'],
 rek:[labTrek,'Hang massa aan een draad: spanning, rek en breken.'],spa:[labTrek,'Hang massa aan een draad: spanning, rek en breken.'],emod:[labTrek,'Hang massa aan een draad: spanning, rek en breken.'],
 gas:[labGas,'Verander volume, temperatuur en hoeveelheid gas. Je ziet de druk in pascal.'],pv:[labGas,'Verander volume, temperatuur en hoeveelheid gas. Je ziet de druk in pascal.']};
let CUR=loadJ(APPID+'-onderdeel','eig');
const parts=()=>lvls().filter(l=>l.id!=='door');
function curPart(){ const P=parts(); let L=P.find(l=>l.id===CUR); if(!L){ L=P[0]; CUR=L.id; } return L; }
function setCur(id){ CUR=id; saveJ(APPID+'-onderdeel',id); STAP.i=0; }
function partSelect(){ let g='', h=''; parts().forEach(l=>{ if(l.g!==g){ if(g) h+='</optgroup>'; h+=`<optgroup label="${esc(l.g)}">`; g=l.g; } h+=`<option value="${l.id}" ${l.id===CUR?'selected':''}>${lvNum(l)}. ${esc(l.title)}${l.extra?' (extra)':''}</option>`; });
  return `<label class="partsel"><span class="small">Onderdeel</span><select id="partsel">${h}</optgroup></select></label>`; }
/* knoppen naar dezelfde plek in de andere tabbladen */
function crossLinks(L,here){ const B=[]; if(here!=='uitleg') B.push(`<button class="btn sec" type="button" data-go="uitleg">Uitleg</button>`); if(here!=='verken') B.push(`<button class="btn sec" type="button" data-go="verken">Vrij proberen</button>`); B.push(`<button class="btn ${here==='uitleg-end'?'':'sec'}" type="button" data-go="oefen">Oefenen</button>`); return B.join(''); }
function wireGo(root){ root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>goTab(b.dataset.go,b.dataset.id||CUR)); }
function goTab(t,id){ stopStap(); if(id&&id!=='door'&&id!=='mix') setCur(id);
  if(t==='oefen'&&id&&id!=='door'&&id!=='mix'){ tab='oefen'; paintTabs(); startRound(id); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(t==='oefen'){ round=null; Q=null; }
  tab=t; paintTabs(); render(); window.scrollTo({top:0,behavior:'smooth'}); }
function paintTabs(){ document.querySelectorAll('nav.tabs button').forEach(b=>b.setAttribute('aria-selected',b.id==='tab-'+tab)); }
/* onderaan: vorig en volgend onderdeel, zoals op de rest van de site */
function bottomNav(){ const P=parts(), i=P.findIndex(l=>l.id===CUR), a=P[i-1], b=P[i+1];
  return `<nav class="bottom">${a?`<button class="navbtn" type="button" data-nav="${a.id}">← ${lvNum(a)}. ${esc(a.title)}</button>`:`<button class="navbtn" type="button" data-nav="@pad">← Leerpad</button>`}${b?`<button class="navbtn primary" type="button" data-nav="${b.id}">${lvNum(b)}. ${esc(b.title)} →</button>`:`<button class="navbtn primary" type="button" data-nav="@pad">Naar het leerpad</button>`}</nav>`; }
function wireNav(){ document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{ const v=b.dataset.nav; stopStap(); if(v==='@pad'){ goTab('oefen'); return; } setCur(v); render(); window.scrollTo({top:0,behavior:'smooth'}); }); }
function siteNav(){ const S=window.SITE_NAV; if(!S) return ''; return `<nav class="bottom">${S.prev?`<a class="navbtn" href="${S.prev.href}">← ${esc(S.prev.t)}</a>`:'<span></span>'}${S.next?`<a class="navbtn primary" href="${S.next.href}">${esc(S.next.t)} →</a>`:''}</nav>`; }

/* ---------- VRIJ PROBEREN ---------- */
function renderVerken(){ vplay(null);
  const L=curPart(), [fn,d]=LABFN[L.id]||LABFN[ONDER_ALIAS[L.id]]||[labMeng,''];
  left.innerHTML=`<section class="card" style="display:grid;gap:12px"><div class="parthead"><h2>Vrij proberen</h2>${partSelect()}</div>
    <p style="margin:0"><b>${lvNum(L)}. ${esc(L.title)}.</b> ${d} <span class="small">Hier zijn geen opgaven en geen score.</span></p>
    <div id="labui" style="display:grid;gap:12px"></div><div class="actions golinks">${crossLinks(L,'verken')}</div>${moreLinks(ONDER_ALIAS[L.id]||L.id)}</section>${bottomNav()}`;
  $('#partsel').onchange=e=>{ setCur(e.target.value); renderVerken(); };
  wireGo(left); wireNav(); fn($('#labui'));
}

/* ---------- UITLEG: stap voor stap + samenvatting ---------- */
let STAP=Object.assign({i:0},loadJ(APPID+'-stap',{})), STAP_PLAY=false, STAP_END=false, stapTimer=null;
function stopStap(){ STAP_PLAY=false; window.OefenlabAnimatie.clear(stapTimer); }
const ICON={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
 replay:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z" fill="currentColor"/></svg>'};
/* de knop in het beeld: afspelen, pauze, opnieuw */
function vplay(state){ const b=$('#vplay'); if(!b) return; if(!state){ b.hidden=true; return; } b.hidden=false; b.dataset.state=state; b.innerHTML=ICON[state];
  const lab={play:'Uitleg afspelen',pause:'Pauze',replay:'Uitleg opnieuw afspelen'}[state]; b.setAttribute('aria-label',lab); b.title=lab; }
function renderUitleg(){
  const L=curPart(), W=buildWalks(), steps=W[L.id]||W[ONDER_ALIAS[L.id]]||(EXTRA_WALKS[L.id]?EXTRA_WALKS[L.id]():[]); const n=steps.length; STAP.i=Math.max(0,Math.min(STAP.i||0,n-1)); saveJ(APPID+'-stap',STAP);
  const i=STAP.i, s=steps[i]; let st=0; for(let k=i;k>=0;k--) if(steps[k].clr||k===0){ st=k; break; }
  const lines=steps.slice(st,i+1).flatMap((x,k)=>[].concat(x.c||[]).map(c=>({c,now:st+k===i})));
  const last=i===n-1;
  left.innerHTML=`<section class="card" style="display:grid;gap:10px"><div class="parthead"><h2>Uitleg</h2>${partSelect()}</div>
     <div class="stapkop"><span>${lvNum(L)}. ${esc(L.title)}</span><span>stap ${i+1} van ${n}</span></div>
     <div class="dots" aria-hidden="true">${steps.map((_,k)=>`<button type="button" class="dot2 ${k===i?'on':k<i?'done':''}" data-k="${k}" tabindex="-1" aria-label="stap ${k+1}"></button>`).join('')}</div>
     <div aria-live="polite"><h3><span class="num">${i+1}</span><span>${esc(s.h)}</span></h3><p class="stappar">${s.p}</p></div>
     <div class="actions stapnav"><button class="btn sec" id="sprev" type="button" ${i===0?'disabled':''}>◀ Vorige</button><button class="btn" id="snext" type="button" ${last?'disabled':''}>Volgende ▶</button></div>
     <p class="small" style="margin:0">Met de knop rechtsboven in het beeld speel je de hele uitleg achter elkaar af. Pijltjestoetsen werken ook.</p>
     ${last?`<div class="fb good" style="margin:0"><b>Klaar met de uitleg.</b> Probeer het nu zelf of ga oefenen.</div><div class="actions golinks">${crossLinks(L,'uitleg-end')}</div>${moreLinks(ONDER_ALIAS[L.id]||L.id)}`:`<div class="actions golinks">${crossLinks(L,'uitleg')}</div>`}</section>
   ${SAMV[ONDER_ALIAS[L.id]||L.id]?`<details class="card sam" ${loadJ(APPID+'-samopen',0)?'open':''}><summary><b>Samenvatting</b> <span class="small">alles van dit onderdeel op een rij</span></summary><div class="uitleg" style="display:grid;gap:8px;margin-top:8px">${SAMV[ONDER_ALIAS[L.id]||L.id]()}</div></details>`:''}
   ${bottomNav()}`;
  $('#partsel').onchange=e=>{ stopStap(); setCur(e.target.value); renderUitleg(); };
  left.querySelectorAll('.dot2').forEach(b=>b.onclick=()=>{ stopStap(); STAP.i=+b.dataset.k; renderUitleg(); });
  $('#sprev').onclick=()=>{ stopStap(); STAP.i--; renderUitleg(); };
  $('#snext').onclick=()=>{ stopStap(); STAP.i++; renderUitleg(); };
  const sam=left.querySelector('details.sam'); if(sam) sam.ontoggle=()=>saveJ(APPID+'-samopen',sam.open?1:0);
  wireGo(left); wireNav();
  let v=s.v();
  const praktijk={
    'ovw|Veilig werken':'practicumwerkplek',
    'ovw|Practicummateriaal':['veiligheidsbril','reageerbuisknijper-foto'],
    'oev|Een maatcilinder aflezen':'maatcilinder-10ml-vloeistof-a',
    'omas|Weeg eerst het lege glas':'bekerglas-150ml-schuin',
    'orho|Drijft het?':'kurk-en-ijzer-in-water',
  }[L.id+'|'+s.h];
  if(praktijk)v=obKijk(v,praktijk);
  if(L.id==='over'&&s.h==='Welke stof is zwaarder?')v=obPraktijkAlsHoofd(v,'hout-en-spijker-vergelijking');
  if(L.id==='ouit'&&s.h==='In de praktijk')v=obPraktijkAlsHoofd(v,'brug-uitzetvoeg-praktijk');
  if((ONDER_ALIAS[L.id]||L.id)==='mg') v.afbeelding=({'Suspensie':'suspensie','Emulsie':'emulsie','Ontmengen en emulgator':'emulsie'})[s.h];
  if(['sf','sk'].includes(L.id)){v.afbeelding=({'Filtreren':'filtreren','Indampen':'indampen'})[s.h];v.afbCat='proefopstellingen';v.afbType='lijntekening';}
  const board=lines.length?`<div class="vboard">${lines.map(x=>`<div class="cline${x.now?' new':''}">${x.c}</div>`).join('')}</div>`:'';
  const uitlegBeeld=()=>showView(Object.assign({},v,{cap:'<div class="ol-uitleg-notitie"><b>'+esc(s.h)+'</b><p>'+s.p+'</p></div>'+board+(v.cap||'')}));
  if(window.OefenlabUitleg)OefenlabUitleg.wissel($('#view'),uitlegBeeld,CUR+'/'+i);else uitlegBeeld();
  window.OefenlabAnimatie.clear(stapTimer);
  if(STAP_PLAY){ if(!last){ vplay('pause'); stapTimer=window.OefenlabAnimatie.timeout(()=>{ if(tab!=='uitleg'){ stopStap(); return; } STAP.i++; renderUitleg(); },Math.max(5500,3000+s.p.length*45)); }
    else { stapTimer=window.OefenlabAnimatie.timeout(()=>{ STAP_PLAY=false; vplay('replay'); },Math.max(4000,2000+s.p.length*40)); vplay('pause'); } }
  else vplay(last?'replay':'play');
}
function onVplay(){
  if(OefenlabAnimatie.paused){OefenlabAnimatie.pause(false);vplay(STAP_PLAY?'pause':'play');return;}
  const st=$('#vplay').dataset.state;
  if(st==='pause'){OefenlabAnimatie.pause(true);vplay('play');return;}
  if(st==='replay')STAP.i=0;STAP_PLAY=true;renderUitleg();
}
document.addEventListener('keydown',e=>{ if(tab!=='uitleg'||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if(e.key==='ArrowRight'){ const b=$('#snext'); if(b&&!b.disabled){ b.click(); $('#snext')?.focus(); } } if(e.key==='ArrowLeft'){ const b=$('#sprev'); if(b&&!b.disabled){ b.click(); $('#sprev')?.focus(); } } });
/* rechtstreeks openen vanuit een ander lab of het Toetslab: ?onderdeel=fa&tab=uitleg */
(()=>{ const U=new URLSearchParams(location.search), o=U.get('onderdeel'), t=U.get('tab');
  if(o&&LEVELS.some(l=>l.id===o)){ const L=LEVELS.find(l=>l.id===o); if(!L.niv.includes(NIV)) NIV=L.niv[0]; CUR=o; saveJ(APPID+'-onderdeel',o); STAP.i=0; }
  if(['oefen','verken','uitleg'].includes(t)){ tab=t; document.querySelectorAll('nav.tabs button').forEach(b=>b.setAttribute('aria-selected',b.id==='tab-'+t)); } })();
