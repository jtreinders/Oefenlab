<script>
/* ---------- Uitleg: stap voor stap, geanimeerd ---------- */
window.SVS=(function(){
const STEPS=[
 {id:'mond',k:'mond',r:'r-mond',t:'De mond',chips:['mech','chem'],dur:4,tekst:['Je tanden snijden en malen het eten klein. Dat heet mechanische vertering.','Je tong mengt het eten met speeksel. In speeksel zit een enzym: {amy}. Dat begint met het afbreken van zetmeel. Dat heet chemische vertering.','Bij het slikken sluit het strotklepje je luchtpijp af.']},
 {id:'slokdarm',k:'slokdarm',r:'r-slokdarm',t:'De slokdarm',chips:['tr'],dur:4,tekst:['De slokdarm is een gespierde buis van je keel naar je maag.','Kringspieren knijpen achter de hap samen. Zo duwen ze de hap omlaag. Dat heet peristaltiek.','In de slokdarm wordt niets verteerd.']},
 {id:'maag',k:'maag',r:'r-maag',t:'De maag',chips:['mech','chem'],dur:5,tekst:['De maagwand kneedt het eten tot een dikke brij.','Maagsap bevat zoutzuur. Dat doodt bacteriën.','{Pep} begint met het afbreken van eiwit.','De maagportier laat de brij beetje bij beetje door naar de darm.']},
 {id:'twaalfvingerige-darm',k:'twaalf',r:'r-twaalf',t:'De twaalfvingerige darm',chips:['chem','help'],dur:5,juice:true,extra:['galblaas','alvleesklier','lever'],tekst:['Hier komen twee sappen bij het eten.','Gal komt uit de lever en de galblaas. Gal maakt vet in kleine druppeltjes. Gal is geen enzym.','Alvleessap komt uit de alvleesklier. Daarin zitten {amy2}, {prot} en {lip}.']},
 {id:'dunne-darm',k:'dunne',r:'r-dunne',t:'De dunne darm',chips:['chem','opn'],dur:6,tekst:['Enzymen maken de vertering af. Zetmeel wordt glucose. Eiwit wordt aminozuren. Vet wordt vetzuren en glycerol.','De wand zit vol darmvlokken. Daardoor is het oppervlak heel groot.','Glucose en aminozuren gaan door de wand het bloed in. Dat heet opname. Veel vetproducten gaan eerst via de lymfe naar het bloed.']},
 {id:'dikke-darm',k:'dikke',r:'r-dikke',t:'De dikke darm',chips:['opn'],dur:5,tekst:['Hier gaat het laatste water terug het bloed in.','De resten worden steeds dikker.','Darmbacteriën breken een deel van de vezels af.']},
 {id:'endeldarm',k:'endel',r:'r-endel',t:'De endeldarm en de anus',chips:['uit'],dur:3,tekst:['De endeldarm bewaart de ontlasting.','Is hij vol, dan voel je aandrang.','Je ontspant de kringspier van de anus. Dan gaat de ontlasting naar buiten.']},
 {id:'samengevat',k:null,r:null,t:'Samengevat',chips:['mech','chem','opn'],dur:4,tekst:['Je eten wordt kleiner gemaakt: mechanische vertering.','Enzymen breken het af tot kleine deeltjes: chemische vertering.','Bij opname gaan stoffen door de darmwand het lichaam in. Dat is iets anders dan verteren. Onverteerde resten gaan verder naar de dikke darm; uiteindelijk verlaat ontlasting het lichaam.']}];
const ROUTES=['r-mond','r-slokdarm','r-maag','r-twaalf','r-dunne','r-dikke','r-endel'];
let cur=0,seen=new Set([0]),all=false,figClk=null,figPP=null,miniClk=null,miniPP=null,miniTick=null,raf=0,phase='playing',doneAt=0,vb=null,vbFrom=null,vbTo=null,vbT=1;
let S={};
function mount(){
  const host=$('#svsCard');if(!host)return;
  host.innerHTML=`<h2>Stap voor stap: de reis van je eten</h2>
  <div class="svs">
   <div class="svs-text">
    <p class="small" id="svsCount"></p>
    <h3 id="svsTitle"></h3>
    <div class="chips" id="svsChips"></div>
    <div id="svsBody" style="display:grid;gap:8px"></div>
    <div id="svsHulp"></div>
    <div class="detail" id="svsMini" hidden><svg id="svsMiniSvg" viewBox="0 0 360 230" role="img" aria-label="Bewegende tekening bij deze stap"></svg></div>
    <div class="svs-nav"><button class="btn ghost" id="svsPrev">← Vorige</button><button class="btn" id="svsNext">Volgende →</button><button class="btn ghost" id="svsAll">▶ Speel alles af</button></div>
    <div class="svs-dots" role="group" aria-label="Kies een stap">${STEPS.map((s,i)=>`<button data-i="${i}" aria-label="Stap ${i+1}: ${s.t}">${i+1}</button>`).join('')}</div>
   </div>
   <div class="stage svs-fig" id="svsFig"></div>
  </div>`;
  buildFig();
  $('#svsPrev').onclick=()=>{all=false;go(cur-1);};
  $('#svsNext').onclick=()=>{all=false;go(cur+1);};
  $('#svsAll').onclick=()=>{all=true;go(0);};
  host.querySelectorAll('.svs-dots button').forEach(b=>b.onclick=()=>{all=false;go(+b.dataset.i);});
  $('#svsHulp').onclick=e=>{if(e.target.closest('.uh-knop'))all=false;};
  figPP=makePP($('#svsFig'),st=>{
    if(st==='done'){if(all&&cur===STEPS.length-1){go(0);}else play();}
    else{figClk.on=!figClk.on;figPP.set(figClk.on?'playing':'paused');if(all&&!figClk.on)all=false;}
  });
  miniPP=makePP($('#svsMini'),()=>{miniClk.on=!miniClk.on;miniPP.set(miniClk.on?'playing':'paused');});
  go(cur,true);
  cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
}
function buildFig(){
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','plaatsvg');svg.setAttribute('viewBox',BASE.join(' '));svg.setAttribute('role','img');svg.setAttribute('aria-label','De plaat zoomt in op het orgaan van deze stap');
  $('#svsFig').appendChild(svg);
  E('rect',{x:BASE[0],y:BASE[1],width:BASE[2],height:BASE[3],fill:'#fff'},svg);
  const defs=E('defs',{},svg),cp=E('clipPath',{id:'svsclip'},defs);S.fp=E('path',{d:''},cp);
  const href=$('#body .plaat').getAttribute('href');
  E('image',{href,x:0,y:0,width:705,height:1000},svg);
  S.dim=E('rect',{x:-20,y:0,width:745,height:1000,fill:'#fff',opacity:0},svg);
  const fg=E('g',{'clip-path':'url(#svsclip)'},svg);E('image',{href,x:0,y:0,width:705,height:1000},fg);
  S.hot={};$$('#body .organ').forEach(o=>{const g=E('g',{},svg);o.querySelectorAll('.hot').forEach(p=>E('path',{d:p.getAttribute('d'),fill:'none',stroke:'none'},g));S.hot[o.dataset.organ]=g;});
  S.outline=E('g',{fill:'none',stroke:'#e0a91a','stroke-width':4,'stroke-linejoin':'round'},svg);
  S.routes={};ROUTES.concat(['d-gal','d-panc']).forEach(id=>{S.routes[id]=E('path',{d:$('#'+id).getAttribute('d'),fill:'none',stroke:'none'},svg);});
  S.trail=E('path',{fill:'none',stroke:'#2c7a67','stroke-width':6,'stroke-linecap':'round',opacity:.75},svg);
  S.drops=[];['d-gal','d-panc'].forEach((id,j)=>{for(let i=0;i<6;i++)S.drops.push({p:S.routes[id],o:i/6,e:E('circle',{r:5,fill:j?'#e7a530':'#2f6b4f',stroke:'#fff','stroke-width':1.2},svg)});});
  S.bolus=E('circle',{r:11,fill:'#c9a24a',stroke:'#5a372d','stroke-width':2},svg);
  S.lab=E('g',{},svg);S.labBg=E('rect',{rx:8,fill:'#fff',stroke:'#16233b','stroke-width':2},S.lab);S.labT=E('text',{'font-size':24,'font-weight':700,fill:'#16233b','font-family':'Atkinson Hyperlegible,system-ui,sans-serif'},S.lab);
  S.svg=svg;vb=BASE.slice();
}
function bbox(keys){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;keys.forEach(k=>{const g=S.hot[k];if(!g)return;const b=g.getBBox();if(!b.width)return;x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height);});
  return x0<1e9?{x:x0,y:y0,w:x1-x0,h:y1-y0}:null;}
function verteringOpname(){
  return `<div class="detail"><svg viewBox="0 0 360 236" role="img" aria-label="In de darm: enzymen maken zetmeel tot losse glucosemoleculen. Glucose en water gaan door de darmwand naar het bloed; onverteerde resten gaan verder door de darm.">
   <rect x="4" y="4" width="352" height="128" rx="9" fill="#fff3db" stroke="#997855"/>
   <rect x="4" y="132" width="352" height="37" fill="#d68c86" stroke="#93545a"/>
   <rect x="4" y="169" width="352" height="63" rx="7" fill="#fbe1e6" stroke="#a7495a"/>
   <g font-family="Atkinson Hyperlegible, sans-serif" fill="#272b36" font-size="12">
    <text x="12" y="20" font-weight="700">Inhoud dunne darm</text>
    <text x="12" y="43">Zetmeel</text>
    <text x="139" y="43">Glucose</text>
    <path d="M37 67 H95" stroke="#765b26" stroke-width="3"/>
    <g fill="#e8cf6f" stroke="#765b26" stroke-width="1.2">
     <circle cx="35" cy="67" r="7"/><circle cx="50" cy="67" r="7"/><circle cx="65" cy="67" r="7"/><circle cx="80" cy="67" r="7"/><circle cx="95" cy="67" r="7"/>
     <circle cx="150" cy="62" r="6"/><circle cx="171" cy="62" r="6"/><circle cx="192" cy="62" r="6"/><circle cx="165" cy="79" r="6"/><circle cx="185" cy="79" r="6"/>
    </g>
    <path d="M108 67 H137 L128 61 M137 67 L128 73" fill="none" stroke="#69429a" stroke-width="2.7" stroke-linecap="round"/>
    <text x="12" y="98" font-weight="700" fill="#69429a">1 Verteren (enzymen)</text>
    <path d="M239 53 q7 11 0 15 q-7 -4 0 -15" fill="#4485b0" stroke="#255779"/>
    <text x="231" y="43">Water</text>
    <path d="M165 92 V196 L159 186 M165 196 L171 186 M239 80 V196 L233 186 M239 196 L245 186" fill="none" stroke="#9e273a" stroke-width="2.6" stroke-linecap="round"/>
    <text x="12" y="153" font-weight="700">Darmwand</text>
    <text x="12" y="188" font-weight="700">Bloedvat</text>
    <text x="12" y="217" font-weight="700" fill="#9e273a">2 Opnemen</text>
    <circle cx="165" cy="205" r="6" fill="#e8cf6f" stroke="#765b26"/>
    <path d="M239 198 q7 10 0 14 q-7 -4 0 -14" fill="#4485b0" stroke="#255779"/>
    <path d="M287 76 q9 -8 16 1 t13 -1" fill="none" stroke="#735239" stroke-width="6" stroke-linecap="round"/>
    <path d="M276 91 H343 L336 85 M343 91 L336 97" fill="none" stroke="#735239" stroke-width="2"/>
    <text x="309" y="108" text-anchor="middle" font-size="11">Resten</text><text x="309" y="121" text-anchor="middle" font-size="10">naar dikke darm</text>
   </g>
  </svg></div>
  <p class="small">Vereenvoudigd schema: water, mineralen en vitaminen hoeven niet eerst te worden verteerd. Veel vetproducten gaan eerst via lymfevaten (hier niet getekend) naar het bloed.</p>
  <details><summary>Zelfcheck: glucose zit nog in de darm. Is het al opgenomen?</summary><p>Nee. Het zetmeel is verteerd, maar pas als glucose de darmwand passeert, is het opgenomen. Water kan worden opgenomen zonder eerst te worden verteerd.</p></details>
  <p class="small">Bron: <a href="https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works">NIDDK, Your digestive system</a>.</p>`;
}
/* hulpknoppen (gedeeld/uitleghulp.js): teksten in uitleghulp.js, met de id van de stap als sleutel */
function naar(id){const i=STEPS.findIndex(s=>s.id===id);if(i<0)return;all=false;openTab('uitleg');go(i);}
function hulp(st,i){if(!window.UitlegHulp)return;$('#svsHulp').innerHTML=UitlegHulp.html(st.id,window.HULP_SPIJSVERTERING,{titel:st.t,laatste:i===STEPS.length-1});UitlegHulp.koppel({gaNaar:naar});}
function go(i,first){
  i=Math.max(0,Math.min(STEPS.length-1,i));cur=i;seen.add(i);const st=STEPS[i];
  $('#svsCount').textContent=`Stap ${i+1} van ${STEPS.length}`;$('#svsTitle').textContent=st.t;
  $('#svsChips').innerHTML=st.chips.map(c=>`<span class="chip ${CH[c][0]}">${CH[c][1]}</span>`).join('');
  $('#svsBody').innerHTML=st.tekst.map(p=>`<p>${tx(p)}</p>`).join('')+(i===STEPS.length-1?verteringOpname():'');
  hulp(st,i);
  $('#svsPrev').disabled=i===0;$('#svsNext').disabled=i===STEPS.length-1;
  $$('.svs-dots button').forEach((b,j)=>{b.toggleAttribute('aria-current',false);if(j===i)b.setAttribute('aria-current','step');b.classList.toggle('seen',seen.has(j));});
  /* kleine animatie van het orgaan */
  const mini=$('#svsMini');mini.hidden=!st.k;
  if(st.k){const sv=$('#svsMiniSvg');sv.innerHTML='';sv.setAttribute('aria-label','Bewegende tekening bij deze stap: '+st.t);miniTick=DET[st.k](sv);miniClk=makeClock();if(RM)miniClk.t=2.5;miniPP.set(miniClk.on?'playing':'paused');}else miniTick=null;
  /* plaat: inzoomen, omtrek, route */
  S.outline.innerHTML='';
  const keys=st.k?[st.k].concat(st.extra||[]):Object.keys(S.hot);
  keys.forEach(k=>{if(S.hot[k])S.hot[k].querySelectorAll('path').forEach(p=>E('path',{d:p.getAttribute('d')},S.outline));});
  S.fp.setAttribute('d',st.k?[...S.outline.querySelectorAll('path')].map(p=>p.getAttribute('d')).join(' '):'');
  S.dim.setAttribute('opacity',st.k?.6:0);
  let to=BASE.slice();const b=st.k?bbox(keys):null;
  if(b){const AR=BASE[2]/BASE[3];let w=Math.max(b.w,b.h*AR)*1.5+160,h=w/AR;if(h>BASE[3]){h=BASE[3];w=h*AR;}to=[b.x+b.w/2-w/2,b.y+b.h/2-h/2,w,h];}
  vbFrom=vb.slice();vbTo=to;vbT=first||RM?1:0;
  S.lab.style.display=st.k?'':'none';
  if(st.k){const L=LAB.find(l=>l[0]===st.k);S.labT.textContent=st.t.replace(/^De /,'');const bx=b||{x:300,y:300,w:0,h:0};
    S.labT.setAttribute('x',bx.x+bx.w/2);S.labT.setAttribute('y',Math.max(28,bx.y-16));S.labT.setAttribute('text-anchor','middle');}
  play();
}
function play(){figClk=makeClock();figClk.on=true;phase='playing';figPP.set('playing');doneAt=0;}
function routeD(i){const st=STEPS[i];if(st.r)return S.routes[st.r];return null;}
function loop(now){
  raf=requestAnimationFrame(loop);
  if(!$('#p-uitleg').classList.contains('on')||!S.svg)return;
  if(miniTick)miniTick(miniClk.step(now));
  if(vbT<1){vbT=Math.min(1,vbT+.035);const k=vbT<.5?2*vbT*vbT:1-Math.pow(-2*vbT+2,2)/2;vb=vbFrom.map((f,j)=>f+(vbTo[j]-f)*k);S.svg.setAttribute('viewBox',vb.map(n=>n.toFixed(1)).join(' '));}
  const st=STEPS[cur],t=figClk.step(now),dur=st.dur,k=Math.min(1,t/dur);
  /* labelkader */
  if(st.k){const bb=S.labT.getBBox();S.labBg.setAttribute('x',bb.x-8);S.labBg.setAttribute('y',bb.y-4);S.labBg.setAttribute('width',bb.width+16);S.labBg.setAttribute('height',bb.height+8);}
  if(st.r){const p=routeD(cur),L=p.getTotalLength(),q=p.getPointAtLength(L*k);
    S.bolus.style.display='';S.bolus.setAttribute('cx',q.x);S.bolus.setAttribute('cy',q.y);
    if(S.trail.getAttribute('d')!==p.getAttribute('d')){S.trail.setAttribute('d',p.getAttribute('d'));S.trail.setAttribute('pathLength',100);}
    S.trail.style.display='';S.trail.setAttribute('stroke-dasharray',`${(k*100).toFixed(2)} 1000`);
  } else {S.bolus.style.display='none';S.trail.style.display='none';}
  S.drops.forEach(d=>{const on=!!st.juice;d.e.style.display=on?'':'none';if(on){const L=d.p.getTotalLength(),q=d.p.getPointAtLength(((t*.45+d.o)%1)*L);d.e.setAttribute('cx',q.x);d.e.setAttribute('cy',q.y);}});
  if(k>=1&&phase==='playing'){
    if(all&&cur<STEPS.length-1){if(!doneAt)doneAt=now;if(now-doneAt>1400)go(cur+1);}
    else{phase='done';figPP.set('done');if(all&&cur===STEPS.length-1)all=false;}
  }
}
onTab.push(n=>{if(n==='uitleg'&&$('#svsBody'))go(cur,true);});
return {mount,naar};
})();
</script>
