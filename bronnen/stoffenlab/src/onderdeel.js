/* ============================================================
   ONDERDELEN: bij elk onderdeel van het leerpad een uitleg en een vrij lab
   ============================================================ */
const LABFN={vw:[labVeilig,'Stel de brander in, of lees een chemiekaart.'],re:[labProef,'Doe een proefje en beslis: is het een chemische reactie?'],
 sf:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. In het beeld zie je ook de deeltjes.'],se:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. In het beeld zie je ook de deeltjes.'],sk:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. In het beeld zie je ook de deeltjes.'],
 em:[labEenheden,'Typ een getal en kies de eenheden.'],ev:[labEenheden,'Typ een getal en kies de eenheden.'],eig:[labEig,'Doe proefjes met een stof, of raad een geheime stof.'],fa:[labFasen,'Verander de temperatuur en kijk wat de moleculen doen.'],
 zm:[labDeeltjes,'Doe stoffen in het bakje. Zuivere stof of mengsel? Homogeen of heterogeen?'],kt:[labFase,'Verwarm een stof en kijk naar de deeltjes en de grafiek.'],
 mg:[labMeng,'Maak een mengsel. Roer, schud of laat staan. In het beeld zie je ook de deeltjes.'],sch:[labScheid,'Kies een mengsel en probeer een scheidingsmethode. In het beeld zie je ook de deeltjes.'],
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
/* achter het ?-knopje: wat je in het beeld ziet (en wat niet) */
const BEELDINFO={
 stoffenlab:'<p>In een deeltjesbeeld zie je maar een paar deeltjes, heel sterk vergroot. In het echt zijn het er heel veel meer.</p><p>De kleuren zijn een afspraak. Losse deeltjes hebben geen kleur. Bij water is het zuurstofatoom rood en zijn de twee waterstofatomen wit.</p><p>Een korrel zand of een druppel olie bestaat zelf uit heel veel deeltjes. Daarom is die groter getekend.</p>',
 scheidingslab:'<p>Je ziet de opstelling en je zoomt in op de deeltjes. De deeltjes zijn heel sterk vergroot.</p><p>De kleuren zijn een afspraak. Bij water is het zuurstofatoom rood en zijn de twee waterstofatomen wit.</p>',
 deeltjeslab:'<p>De tekeningen zijn modellen. Ze laten zien welke deeltjes er zijn en hoeveel, niet hoe een atoom er echt uitziet.</p><p>De kleuren en de afstanden zijn niet echt.</p>',
 gaslab:'<p>Elk bolletje is een gasdeeltje. In het echt zijn het er heel veel meer en zijn ze heel veel kleiner.</p><p>Hoe vaker en harder de deeltjes tegen de wand botsen, hoe hoger de druk.</p>'};
function renderVerken(){
  const L=curPart(), [fn,d]=LABFN[L.id]||LABFN[ONDER_ALIAS[L.id]]||[labMeng,''];
  left.innerHTML=`<section class="card" style="display:grid;gap:12px"><div class="parthead"><h2>Vrij proberen</h2>${partSelect()}</div>
    <div class="kop"><p style="flex:1 1 12em"><b>${lvNum(L)}. ${esc(L.title)}.</b> ${d} <span class="small">Hier zijn geen opgaven en geen score.</span></p>${BEELDINFO[APPID]?`<details class="info"><summary aria-label="Wat zie je in het beeld?"><span aria-hidden="true">?</span></summary><div>${BEELDINFO[APPID]}</div></details>`:''}</div>
    <div id="labui" style="display:grid;gap:12px"></div><div class="actions golinks">${crossLinks(L,'verken')}</div>${moreLinks(ONDER_ALIAS[L.id]||L.id)}</section>${bottomNav()}`;
  $('#partsel').onchange=e=>{ setCur(e.target.value); renderVerken(); };
  wireGo(left); wireNav(); fn($('#labui'));
}

/* ---------- UITLEG: stap voor stap + samenvatting ---------- */
let STAP=Object.assign({i:0},loadJ(APPID+'-stap',{})), STAP_PLAY=false, STAP_END=false, stapTimer=null;
function stopStap(){ STAP_PLAY=false; window.OefenlabAnimatie.clear(stapTimer); }
/* de knop onder de stap: afspelen, pauze, opnieuw */
function vplay(state){ const b=$('#wplay'); if(!b) return; b.dataset.state=state; b.textContent={play:'▶ Speel alles af',pause:'⏸ Pauze',verder:'▶ Verder',replay:'↺ Speel opnieuw af'}[state]; }
function renderUitleg(){
  const focus=left.contains(document.activeElement)&&(document.activeElement.id||document.activeElement.dataset.k&&'stip');
  const L=curPart(), W=buildWalks(), steps=W[L.id]||W[ONDER_ALIAS[L.id]]||(EXTRA_WALKS[L.id]?EXTRA_WALKS[L.id]():[]); const n=steps.length; STAP.i=Math.max(0,Math.min(STAP.i||0,n-1)); saveJ(APPID+'-stap',STAP);
  const i=STAP.i, s=steps[i]; let st=0; for(let k=i;k>=0;k--) if(steps[k].clr||k===0){ st=k; break; }
  const lines=steps.slice(st,i+1).flatMap((x,k)=>[].concat(x.c||[]).map(c=>({c,now:st+k===i})));
  const last=i===n-1;
  left.innerHTML=`<section class="card walk"><div class="parthead"><h2>Uitleg</h2>${partSelect()}</div>
     <div class="wprog"><span>Stap ${i+1} van ${n}</span><span class="wdots">${steps.map((x,k)=>`<button type="button" class="dot2 ${k===i?'on':k<i?'done':''}" data-k="${k}" aria-label="Stap ${k+1}: ${esc(x.h)}"${k===i?' aria-current="step"':''}></button>`).join('')}</span></div>
     <div class="wstep" aria-live="polite"><h3><span class="num">${i+1}</span><span>${esc(s.h)}${nivLabel(L)}</span></h3><p class="stappar">${s.p}</p></div>
     ${window.HULP_STOFFEN&&window.UitlegHulp?UitlegHulp.html(s.uid,{[s.uid]:HULP_STOFFEN[s.uid],vervolg:(window.HULP_VERVOLG||{})[APPID]},{titel:s.h,laatste:last&&parts().at(-1).id===L.id}):''}
     <div class="actions stapnav"><button class="btn sec" id="sprev" type="button" ${i===0?'disabled':''}>← Vorige</button><button class="btn" id="snext" type="button" ${last?'disabled':''}>Volgende →</button><button class="btn sec" id="wplay" type="button">▶ Speel alles af</button></div>
     <p class="small" style="margin:0">Pijltjestoetsen werken ook.</p>
     ${last?`<div class="fb good" style="margin:0"><b>Klaar met de uitleg.</b> Probeer het nu zelf of ga oefenen.</div><div class="actions golinks">${crossLinks(L,'uitleg-end')}</div>${moreLinks(ONDER_ALIAS[L.id]||L.id)}`:`<div class="actions golinks">${crossLinks(L,'uitleg')}</div>`}</section>
   ${SAMV[ONDER_ALIAS[L.id]||L.id]?`<details class="card sam" ${loadJ(APPID+'-samopen',0)?'open':''}><summary><b>Samenvatting</b> <span class="small">alles van dit onderdeel op een rij</span></summary><div class="uitleg" style="display:grid;gap:8px;margin-top:8px">${SAMV[ONDER_ALIAS[L.id]||L.id]()}</div></details>`:''}
   ${bottomNav()}`;
  $('#partsel').onchange=e=>{ stopStap(); setCur(e.target.value); renderUitleg(); };
  left.querySelectorAll('.dot2').forEach(b=>b.onclick=()=>{ stopStap(); STAP.i=+b.dataset.k; renderUitleg(); });
  $('#wplay').onclick=onVplay;
  // de kaart wordt opnieuw getekend: houd de focus op dezelfde knop
  if(focus){ let f=focus==='stip'?left.querySelector('.dot2.on'):document.getElementById(focus); if(f&&f.disabled) f=$('#wplay'); f&&f.focus({preventScroll:true}); }
  $('#sprev').onclick=()=>{ stopStap(); STAP.i--; renderUitleg(); };
  $('#snext').onclick=()=>{ stopStap(); STAP.i++; renderUitleg(); };
  const sam=left.querySelector('details.sam'); if(sam) sam.ontoggle=()=>saveJ(APPID+'-samopen',sam.open?1:0);
  wireGo(left); wireNav();
  if(window.HULP_STOFFEN&&window.UitlegHulp) UitlegHulp.koppel({gaNaar:gaNaarStap});
  let v=s.v();
  const praktijk={
    'ovw|Veilig werken':'practicumwerkplek',
    'ovw|Practicummateriaal':['veiligheidsbril','reageerbuisknijper-foto'],
    'oev|Een maatcilinder aflezen':'maatcilinder-10ml-vloeistof-a',
    'omas|Weeg eerst het lege glas':'bekerglas-150ml-schuin',
    'orho|Drijft het?':'kurk-en-ijzer-in-water',
    'ouit|In de praktijk':'brug-uitzetvoeg-praktijk',
  }[L.id+'|'+s.h];
  if(praktijk)v=obKijk(v,praktijk);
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
/* Hulpknoppen (gedeeld/uitleghulp.js; teksten in uitleghulp.js): zoek een stap op zijn vaste uid, eerst in het gekozen onderdeel. */
function zoekStap(uid){ const W=buildWalks(), P=parts(); for(const L of [curPart(),...P]){ const st=W[L.id]||W[ONDER_ALIAS[L.id]]||(EXTRA_WALKS[L.id]?EXTRA_WALKS[L.id]():[]), i=st.findIndex(x=>x.uid===uid); if(i>=0) return {id:L.id,i}; } return null; }
function gaNaarStap(uid){ const z=uid&&zoekStap(uid); if(!z) return false; stopStap(); if(z.id!==CUR) setCur(z.id); STAP.i=z.i; renderUitleg(); return true; }
/* na een uitstapje naar een ander lab verder bij dezelfde stap (aangeroepen in shell.html, als alle uitleg geladen is) */
function hervatUitleg(){ const z=window.HULP_STOFFEN&&window.UitlegHulp&&zoekStap(UitlegHulp.hervat()); if(!z) return; tab='uitleg'; if(z.id!==CUR) setCur(z.id); STAP.i=z.i; }
document.addEventListener('click',e=>{ if(STAP_PLAY&&e.target.closest('.uh-knop')){ if(OefenlabAnimatie.paused) OefenlabAnimatie.pause(false); stopStap(); vplay('play'); } });
function onVplay(){
  if(OefenlabAnimatie.paused){OefenlabAnimatie.pause(false);vplay(STAP_PLAY?'pause':'play');return;}
  const st=$('#wplay').dataset.state;
  if(st==='pause'){OefenlabAnimatie.pause(true);vplay('verder');return;}
  if(st==='replay')STAP.i=0;STAP_PLAY=true;renderUitleg();
}
document.addEventListener('keydown',e=>{ if(tab!=='uitleg'||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if(e.key==='ArrowRight'){ const b=$('#snext'); if(b&&!b.disabled) b.click(); } if(e.key==='ArrowLeft'){ const b=$('#sprev'); if(b&&!b.disabled) b.click(); } });
/* rechtstreeks openen vanuit een ander lab of het Toetslab: ?onderdeel=fa&tab=uitleg */
(()=>{ const U=new URLSearchParams(location.search), o=U.get('onderdeel'), t=U.get('tab');
  if(o&&LEVELS.some(l=>l.id===o)){ const L=LEVELS.find(l=>l.id===o); if(!L.niv.includes(NIV)) NIV=L.niv[0]; CUR=o; saveJ(APPID+'-onderdeel',o); STAP.i=0; }
  const TABS={oefen:'oefen',oefenen:'oefen',verken:'verken',vrij:'verken','vrij-proberen':'verken',uitleg:'uitleg'}; tab=TABS[t]||tab; })();
