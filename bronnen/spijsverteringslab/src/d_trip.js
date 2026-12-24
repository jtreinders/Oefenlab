
/* ---------- reis van een hapje (2D en 3D) ---------- */
const TRIP=[['mond',2.4,'#c9a24a',6,'Kauwen en speeksel: {amy} begint met zetmeel.'],['slokdarm',1.8,'#c9a24a',6,'Peristaltiek duwt de hap omlaag.'],
 ['maag',4,'#d7a37a',7,'Kneden en maagsap: {pep} begint met eiwit.'],['twaalf',2.4,'#e0b57c',6,'Gal en alvleessap komen erbij.'],
 ['dunne',7,'#e8c690',5,'Vertering afmaken en opnemen via bloed en lymfe.'],['dikke',4.5,'#8b5a35',8,'Het laatste water gaat het bloed in.'],['endel',2,'#5c351d',8,'Opslaan en via de anus naar buiten.']];
let tripRaf=0, tripOn=false, tripDone=false, tripPaused=false, guess=null;
const bolus=$('#bolus'), flow=$('#flow');
/* afspeelknop in het beeld: pauzeert de reis of de 3D-animatie, en speelt de reis opnieuw af */
const stagePP=makePP($('#viewwrap'),st=>{
  if(tripOn){tripPaused=!tripPaused;stagePP.set(tripPaused?'paused':'playing');}
  else if(tripDone){startTrip();}
  else if(V3on()&&current){V3.paused=!V3.paused;stagePP.set(V3.paused?'paused':'playing');}
});
function stageState(){
  const show=tripOn||tripDone||(V3on()&&!!current);stagePP.el.hidden=!show;
  if(tripOn)stagePP.set(tripPaused?'paused':'playing');else if(tripDone)stagePP.set('done');else if(window.V3)stagePP.set(V3.paused?'paused':'playing');
}
function stopTrip(keepDone){cancelAnimationFrame(tripRaf);tripOn=false;tripPaused=false;if(!keepDone)tripDone=false;bolus.setAttribute('visibility','hidden');flow.innerHTML='';$$('#body .organ').forEach(o=>o.classList.remove('glow'));$('#travel').disabled=false;if(V3on())V3.trip(-1);stageState();}
/* eerst voorspellen, dan kijken */
const GUESS=[['maag','Maag'],['dunne','Dunne darm'],['dikke','Dikke darm']];
$('#travel').onclick=()=>{
  if(current)unzoom(); stopTrip();
  info.innerHTML=`<h2>Een hapje boterham op reis</h2>
   <p><b>Voorspel eerst:</b> in welk orgaan blijft het hapje het langst?</p>
   <div class="seg">${GUESS.map(([k,n])=>`<button class="opt" data-g="${k}">${n}</button>`).join('')}</div>
   <button class="linkbtn" data-g="">Sla over en kijk meteen</button>`;
  info.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{guess=b.dataset.g||null;startTrip();});
  info.querySelector('[data-g]').focus();
};
function afterTrip(){
  const n=ORG.dikke.n;
  if(guess===null){info.insertAdjacentHTML('beforeend',`<p class="msg">Het hapje blijft het langst in de <b>dikke darm</b>: 12 tot 48 uur.</p>`);return;}
  const ok=guess==='dikke';
  info.insertAdjacentHTML('beforeend',ok?`<p class="msg good" role="status"><span aria-hidden="true">✓</span> <b>Goed voorspeld.</b> In de dikke darm blijft het hapje 12 tot 48 uur. Daar gaat langzaam het laatste water het bloed in.</p>`
   :`<p class="msg bad" role="status"><span aria-hidden="true">✗</span> <b>Niet goed voorspeld.</b> Je koos de ${ORG[guess].n.toLowerCase()} (${ORG[guess].tijd}). Het langst blijft het hapje in de dikke darm: 12 tot 48 uur.</p>`);
}
function startTrip(){
  if(current)unzoom(); stopTrip(); $('#travel').disabled=true; tripOn=true; tripDone=false; stageState();
  info.innerHTML=`<h2>Een hapje boterham op reis</h2><ol class="trip">${TRIP.map(([k,,,,w])=>`<li><b>${ORG[k].n}</b> <span class="small">(${ORG[k].tijd})</span><br><span class="small">${tx(w)}</span></li>`).join('')}</ol><p class="small">De echte reis duurt één tot drie dagen. Hier gaat het sneller.</p>`;
  const segs=TRIP.map(s=>{const p=$('#r-'+s[0]);return{s,p,L:p.getTotalLength()}});
  const clk=makeClock();clk.on=true; const three=V3on(); if(!three)bolus.setAttribute('visibility','visible');
  const drops=[];if(!three)['d-gal','d-panc'].forEach((id,j)=>{const p=$('#'+id),L=p.getTotalLength();for(let i=0;i<5;i++)drops.push({p,L,o:i/5,e:E('circle',{r:4,fill:j?'#e7a530':'var(--o-gall)',stroke:'#fff','stroke-width':1},flow)});});
  const step=now=>{clk.on=!tripPaused;let t=clk.step(now)*(RM?100:1), acc=0, i=0;
    while(i<segs.length&&t>acc+segs[i].s[1]){acc+=segs[i].s[1];i++;}
    if(i>=segs.length){stopTrip();tripDone=true;stageState();info.querySelectorAll('.trip li').forEach(l=>l.className='done');afterTrip();return;}
    const sg=segs[i], k=(t-acc)/sg.s[1];
    info.querySelectorAll('.trip li').forEach((l,j)=>l.className=j<i?'done':j===i?'now':'');
    if(V3on()){V3.trip(i,k);}
    else{const pt=sg.p.getPointAtLength(k*sg.L);
      bolus.setAttribute('cx',pt.x);bolus.setAttribute('cy',pt.y);bolus.setAttribute('fill',sg.s[2]);bolus.setAttribute('r',sg.s[3]*1.4);
      $$('#body .organ').forEach(o=>o.classList.toggle('glow',o.dataset.organ===sg.s[0]||(sg.s[0]==='twaalf'&&['galblaas','alvleesklier'].includes(o.dataset.organ))));
      drops.forEach(d=>{const on=sg.s[0]==='twaalf';d.e.style.display=on?'':'none';if(on){const q=d.p.getPointAtLength(((k*2+d.o)%1)*d.L);d.e.setAttribute('cx',q.x);d.e.setAttribute('cy',q.y);}});}
    tripRaf=requestAnimationFrame(step);};
  tripRaf=requestAnimationFrame(step);
}

/* ---------- 2D / 3D wisselen ---------- */
function setDim(d){
  $$('#dim button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===d));
  stopTrip(); if(current){if(V3on())V3.unzoom();else unzoom2D();$('#back').hidden=true;stopDetail();current=null;}
  if(window.V3)V3.paused=false;
  store.set('dim',d);
  if(d==='3'){
    $('#wrap3d').hidden=false;
    V3.start(()=>{$('#wrap2d').hidden=true;homeCard();stageState();});
  } else {
    if(window.V3)V3.stop(); $('#wrap3d').hidden=true; $('#wrap2d').hidden=false; homeCard(); stageState();
  }
}
$$('#dim button').forEach(b=>b.onclick=()=>setDim(b.dataset.d));

/* ---------- uitleg ---------- */
const ENZROWS=[['amy','speekselklieren','mond','zetmeel','maltose (2 glucose aan elkaar)','≈ 7'],['pep','maagwand','maag','eiwit','kortere stukjes eiwit','≈ 2'],
 ['amy2','alvleesklier','dunne darm','zetmeel','maltose','≈ 8'],['prot','alvleesklier','dunne darm','eiwit','aminozuren','≈ 8'],
 ['lip','alvleesklier','dunne darm','vet','vetzuren en glycerol','≈ 8'],['malt','wand van de dunne darm','dunne darm','maltose','glucose','≈ 8']];
function lockFigure(){
  /* klein, statisch slot-sleutelplaatje */
  const kinds=[['zetmeel','#4f8fd0','{amy2}'],['eiwit','#8c5bc4','{prot}'],['vet','#d17a2c','{lip}']];
  return `<svg viewBox="0 0 440 130" role="img" aria-label="Elk enzym past op één stof">${kinds.map(([k,c,n],i)=>{const x=20+i*140;
    const notch={zetmeel:'L-14,10 L-3,0 L-14,-10',eiwit:'L-14,9 A9,9 0 0 0 -14,-9',vet:'L-14,8 L-3,8 L-3,-8 L-14,-8'}[k];
    const key={zetmeel:'<polygon points="-7,0 -3.5,-6 3.5,-6 7,0 3.5,6 -3.5,6" fill="#e8cf6f" stroke="#5a372d"/>',eiwit:'<circle r="6" fill="#e48a8a" stroke="#5a372d"/>',vet:'<rect x="-6" y="-3" width="12" height="6" rx="2" fill="#f2d64b" stroke="#5a372d"/>'}[k];
    return `<g transform="translate(${x+78},56) scale(1.6)"><path d="M-14,-24 C10,-36 34,-14 30,6 C28,26 6,34 -14,24 ${notch} Z" fill="${c}" stroke="#5a372d" stroke-width="1"/></g>
    <g transform="translate(${x+34},56) scale(1.6)">${key}<g transform="translate(-12,0)">${key}</g></g>
    <text x="${x+70}" y="118" text-anchor="middle" font-family="Atkinson Hyperlegible,sans-serif" font-size="13" font-weight="700" fill="var(--ink)">${tx(n)} + ${k}</text>`;}).join('')}</svg>`;
}
function renderUitleg(){
  const P=$('#p-uitleg');
  P.innerHTML=`<div class="card" id="svsCard"></div>
  <div class="ulay mt">
   <div class="stage" id="uFig"></div>
   <div class="card"><h2>De weg van het voedsel</h2>
    <p>Je eten legt in één tot drie dagen ongeveer 9 meter af. Onderweg wordt het <b>kleiner gemaakt</b>, <b>afgebroken</b> door enzymen en <b>opgenomen</b> via bloed of lymfe. Wat overblijft, gaat eruit.</p>
    <ol class="route">${ORDER.map((k,i)=>`<li><span class="num">${i+1}</span><div><button data-go="${k}">${ORG[k].n}</button><p>${tx(ORG[k].kort)} <span class="small">(${ORG[k].tijd})</span></p></div></li>`).join('')}</ol>
    <p class="small">Klik op een orgaan om het in <b>Vrij proberen</b> van dichtbij te bekijken.</p>
   </div></div>
  <div class="grid2 mt">
   <div class="card"><h2>Vier soorten processen</h2><div class="proc">
    <div><span class="chip c-mech" style="justify-self:start">mechanisch</span><p>Voedsel kleiner maken: kauwen in de mond, kneden in de maag. De stof verandert niet.</p></div>
    <div><span class="chip c-chem" style="justify-self:start">chemisch</span><p>Grote moleculen afbreken tot kleine. Dat doen <b>enzymen</b>.</p></div>
    <div><span class="chip c-opn" style="justify-self:start">opname</span><p>Voedingsstoffen gaan door de darmwand het lichaam in, vooral in de dunne darm. Glucose en aminozuren gaan naar het bloed; veel vetproducten eerst naar de lymfe.</p></div>
    <div><span class="chip c-tr" style="justify-self:start">transport</span><p>Spieren in de wand duwen het voedsel verder: peristaltiek.</p></div></div></div>
   <div class="card"><h2>Hulporganen</h2><p>Door deze organen gaat geen voedsel. Ze maken of bewaren sappen voor de vertering.</p>
    <ul class="steps"><li><b>Lever</b> maakt gal.</li><li><b>Galblaas</b> bewaart gal en spuit die in de twaalfvingerige darm.</li><li><b>Alvleesklier</b> maakt alvleessap met ${tx('{amy2}, {prot} en {lip}')}.</li></ul>
    <p class="small">Gal is geen enzym. Gal maakt grote vetdruppels klein (emulgeren), zodat ${tx('{lip}')} meer vet tegelijk kan afbreken.</p></div>
  </div>
  <div class="card mt"><h2>Enzymen</h2>
   <div class="grid2">
    <div style="display:grid;gap:10px;align-content:start">
     <p>Een enzym is een eiwit dat een stof in stukken knipt. Het heeft een uitsparing met een vaste vorm: het <b>actieve centrum</b>. Alleen de stof met precies de goede vorm past erin, zoals een sleutel in een slot. Daarom breekt ${tx('{amy2}')} wel zetmeel af, maar geen eiwit.</p>
     <p>Na het knippen laat het enzym de stukjes los en pakt het het volgende molecuul. Het enzym zelf blijft heel en kan steeds opnieuw werken.</p>
     ${LEVEL==='onder'?'<p class="small">In de onderbouw noemen we de enzymen enzym 1 (zetmeel), enzym 2 (eiwit) en enzym 3 (vet). Zet de knop bovenaan op Bovenbouw voor de echte namen.</p>':''}
    </div>
    <div class="detail">${lockFigure()}</div>
   </div>
   <div class="proc">
    <div><b>Temperatuur</b><p>Enzymen in je lichaam werken het snelst bij ongeveer 37 °C. Bij kou bewegen de deeltjes langzaam: het enzym werkt traag maar is niet kapot. Boven ongeveer 55 °C verandert het enzym blijvend van vorm. Het werkt dan nooit meer.</p></div>
    <div><b>Zuurgraad (pH)</b><p>Elk enzym heeft een eigen beste pH. ${tx('{Pep}')} werkt in de zure maag (pH 2). De enzymen in de dunne darm werken het best bij pH 8.</p></div>
    <div><b>Eindproducten</b><p>Zetmeel → glucose. Eiwit → aminozuren. Vet → vetzuren en glycerol. Maltase breekt maltose af tot glucose; andere enzymen in de darmwand (peptidasen) breken kleine eiwitstukjes af tot aminozuren. De verteringsproducten kunnen door de darmwand worden opgenomen, via bloed of lymfe.</p></div>
   </div>
   <div class="tablewrap"><table><thead><tr><th>Enzym</th><th>Gemaakt in</th><th>Werkt in</th><th>Breekt af</th><th>Tot</th><th>Beste pH</th></tr></thead>
    <tbody>${ENZROWS.map(r=>`<tr><td><b>${en(r[0][0].toUpperCase()+r[0].slice(1))}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody></table></div>
   <p class="small">Probeer het zelf in <b>Vrij proberen → Enzymen</b>.</p>
  </div>`;
  const fig=body.cloneNode(true); fig.removeAttribute('id'); fig.setAttribute('viewBox',BASE.join(' '));
  fig.classList.remove('dim','hidelab'); ['#routes','#flow','#bolus'].forEach(s=>{const x=fig.querySelector(s);if(x)x.remove();});
  fig.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  ['#routes','#flow','#bolus','#dimmer','#focus','defs'].forEach(s=>{const x=fig.querySelector(s);if(x)x.remove();});
  fig.querySelectorAll('.lab g').forEach(l=>l.style.display='');
  fig.querySelectorAll('.organ').forEach(o=>{o.classList.remove('sel','glow');o.style.opacity='';o.onclick=()=>goOrgan(o.dataset.organ);});
  $('#uFig').appendChild(fig);
  P.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>goOrgan(b.dataset.go));
  if(window.SVS)SVS.mount();
}
function goOrgan(k){openTab('vrij');openSub('lichaam');zoomTo(k);$('#p-vrij').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});}
onLevel.push(renderUitleg);
homeCard();stageState();
</script>
