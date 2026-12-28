/* ============================================================
   NIVEAU, VOORTGANG, LEERPAD
   ============================================================ */
const loadJ=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v;}catch(e){return d;}};
const saveJ=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
/* onderbouw (klas 1-2): alleen in een lab met onderdelen met de tag :o (Stoffenlab, onderbouw) */
const HAS_ONDER=APPCFG.groups.some(([g,ids])=>ids.some(x=>/:[a-z]*o/.test(x)));
/* gedeelde niveaukeuze (gedeeld/niveau.js, LABSTIJL.md §4a): wat komt er per lab bij op havo/vwo? */
const NIV_EXTRA={stoffenlab:'moeilijkere opgaven bij dezelfde onderdelen',deeltjeslab:'de gemiddelde atoommassa en het massaspectrum',
  gaslab:'rekenen met de gaswetten en de algemene gaswet',materialenlab:'relatieve rek, mechanische spanning en de elasticiteitsmodulus'};
const NIVEAUS=APPID==='scheidingslab'?[{id:'vmbo',naam:'alle niveaus',ook:['havo'],soort:[]}]:[...(HAS_ONDER?[{id:'onder',naam:'onderbouw'}]:[]),{id:'vmbo',naam:'vmbo'},{id:'havo',naam:'havo/vwo',extra:NIV_EXTRA[APPID]}];
const nivLabel=l=>Niveau.label(NIVEAUS.filter(n=>n.id!=='onder'),NIV,n=>l.niv.includes(n));
let NIV=Niveau.start(NIVEAUS,loadJ(APPID+'-niveau','vmbo')); if(!['vmbo','havo'].concat(HAS_ONDER?['onder']:[]).includes(NIV)) NIV='vmbo';
/* niveau uit de link: ?niveau=onder|vmbo|havo (bijvoorbeeld vanuit Zo leer je dit of de oude Stoffenonderzoekslab-link) */
try{ const u=new URLSearchParams(location.search).get('niveau'); if(u&&['vmbo','havo'].concat(HAS_ONDER?['onder']:[]).includes(u)){ NIV=u; saveJ(APPID+'-niveau',NIV); } }catch(e){}
const NIV_LABEL={vmbo:'vmbo',havo:'havo/vwo',onder:'onderbouw'};
let PROG=loadJ(APPID+'-voortgang',{vmbo:{},havo:{}});
/* Scheidingsmethoden is op elk niveau gelijk en heeft geen niveaukeuze meer: neem de voortgang van havo/vwo mee. */
if(APPID==='scheidingslab'&&PROG.havo){ const V=PROG.vmbo||(PROG.vmbo={}); for(const [id,p] of Object.entries(PROG.havo)){ const v=V[id]||(V[id]={}); if(p.best!=null) v.best=Math.max(v.best||0,p.best); if(p.mastered) v.mastered=true; } delete PROG.havo; }
let CIRK=loadJ(APPID+'-cirkels',0);
const ROUND_LEN=6, MASTER=5;
const SUPPORT=['full','medium','none'], SUP_LABEL={full:'Met hulp',medium:'Minder hulp',none:'Zelfstandig'};

/* groep = kopje in het leerpad */
/* alle onderdelen; welke in een app komen en onder welk kopje staat in APPS (apps.js) */
/* eigen teksten voor de onderbouw-onderdelen (de rest komt van het vmbo-onderdeel) */
const ONDER_TEKST={};
const EXTRA_WALKS={};
const ALL_LEVELS={
 vw:{title:'Veilig werken',desc:'Gevarensymbolen, de chemiekaart, veiligheidsregels, glaswerk en de brander.',ex:'vlammetje op het etiket → ontvlambaar'},
 eig:{title:'Stofeigenschappen',desc:'Wat is een stofeigenschap en wat niet? Herken een stof aan zijn eigenschappen.',ex:'kleur, geur, brandbaarheid … maar niet vorm of volume'},
 rho:{title:'Dichtheid',desc:'Bereken ρ = m / V, zoek de stof op en voorspel: drijven, zweven of zinken?',ex:'157,4 g en 20 cm³ → 7,87 g/cm³ → ijzer'},
 fa:{title:'Fasen en faseovergangen',desc:'Vast, vloeibaar, gas in het deeltjesmodel. Toestandsaanduidingen en de zes faseovergangen.',ex:'ijsbloemen op het raam → rijpen · suikerwater → suiker (aq)'},
 zm:{title:'Zuivere stof of mengsel',desc:'Kijk naar de deeltjes: één soort of meer soorten? Homogeen of heterogeen?',ex:'kraanwater is een mengsel, gedestilleerd water niet'},
 kt:{title:'Kookpunt en kooktraject',desc:'Lees smeltpunt en kookpunt af in een grafiek. Zuivere stof of mengsel?',ex:'vlak stuk = smeltpunt of kookpunt'},
 mg:{title:'Soorten mengsels',desc:'Oplossing, suspensie, emulsie, rook, nevel en schuim. Oplosmiddel en emulgator.',ex:'vaste stof in vloeistof, troebel → suspensie'},
 re:{title:'Chemische reacties',desc:'Reactie of niet? Beginstoffen, reactieproducten en een reactieschema in woorden.',ex:'magnesium (s) + zuurstof (g) → magnesiumoxide (s)'},
 sf:{title:'Filtreren, bezinken, centrifugeren',desc:'Scheiden op deeltjesgrootte en dichtheid. Residu en filtraat.',ex:'koffie zetten → filtreren'},
 se:{title:'Extraheren en adsorberen',desc:'Scheiden op oplosbaarheid en aanhechtingsvermogen.',ex:'thee zetten → extraheren'},
 sk:{title:'Indampen en destilleren',desc:'Scheiden op kookpunt. Destillaat en residu.',ex:'zout uit zeewater → indampen'},
 sch:{title:'Kies de goede methode',desc:'Alle methoden door elkaar: kies de methode, benoem de onderdelen, scheid in twee stappen.',ex:'zand, zout en water → filtreren, dan indampen'},
 gr:{title:'Grootheden en eenheden',desc:'Wat meet je (grootheid) en in welke maat (eenheid)? Symbolen en afkortingen uit Binas.',ex:'massa (m) in kilogram (kg) · tijd (t) in seconde (s)'},
 vv:{title:'Omrekenen met voorvoegsels',desc:'kilo, milli, micro … Tel de boogjes op de trap of schuif de komma.',ex:'2 km = 2000 m · 3 mm = 0,003 m'},
 mt:{title:'Machten van tien',desc:'Grote en kleine getallen als macht van tien, en de wetenschappelijke notatie: een basisgetal tussen 1 en 10.',ex:'224,45 = 2,2445 · 10² · 0,043 = 4,3 · 10⁻²'},
 sc:{title:'Significante cijfers',desc:'Waarom je nooit precies meet. Telwaarde en meetwaarde. Bij × en : de significante cijfers, bij + en − de decimalen.',ex:'1000 × 35 mL = 3,5 · 10⁴ mL'},
 vt:{title:'Rekenen met een verhoudingstabel',desc:'Percentages uitrekenen met een tabel: de bekende verhouding links, je vraag rechts. Voor mengsels en voor een atoomsoort in een molecuul.',ex:'H in H₂O: 18 u ↔ 100%, 2 u ↔ 11,1%'},
 em:{title:'Massa omrekenen',desc:'mg, g, kg en ton. De trap met stappen van × 1000.',ex:'0,56 kg = 560 g'},
 ev:{title:'Volume bepalen',desc:'mL, L, cm³, dm³ omrekenen, de maatcilinder aflezen, onderdompelen en V = l × b × h.',ex:'1,2 dm³ = 1200 cm³ = 1200 mL'},
 pc:{title:'Massa- en volumepercentage',desc:'Hoeveel procent van het mengsel is de stof? Ook andersom rekenen en de goede gegevens kiezen.',ex:'25 g suiker in 250 g drank = 10%'},
 cn:{title:'Concentratie',desc:'Hoeveel gram stof is er opgelost in één liter? Bereken de concentratie in g/L, ook andersom.',ex:'6,0 g suiker in 0,25 L thee → 24 g/L'},
 co:{title:'Cohesie, adhesie, capillair',desc:'Aantrekking tussen dezelfde of andere moleculen. Waarom stijgt water in een dun buisje?',ex:'druppel op een blad → veel cohesie'},
 gasv:{title:'Gas en druk',desc:'Wat gebeurt er met de druk als je verwarmt, samenperst of gas bijpompt?',ex:'warmer → deeltjes sneller → druk hoger'},
 rek:{title:'Relatieve rek',desc:'ε = Δℓ / ℓ₀. Hoeveel rekt een draad of touw uit?',ex:'10% van 15,0 m = 1,50 m'},
 spa:{title:'Mechanische spanning',desc:'σ = F / A. De doorsnede van een draad is een cirkel: A = π r².',ex:'koperdraad d = 5,64 mm → max. 5,3·10² kg'},
 emod:{title:'Elasticiteitsmodulus',desc:'E = σ / ε. Bereken de rek of zoek uit van welk metaal een draad is.',ex:'E = 1,24·10¹¹ Pa → koper'},
 gas:{title:'Gaswetten',desc:'p/T, p·V en p/n zijn constant als de rest gelijk blijft. Temperatuur in kelvin.',ex:'gasfles van 20 °C naar 300 °C → p × 1,96'},
 pv:{title:'Algemene gaswet',desc:'p · V = n · R · T. Bereken de hoeveelheid gas, de druk of het volume.',ex:'1,45 atm, 300 mL, 20 °C → 1,81·10⁻² mol'},
 sv:{title:'Elementen en verbindingen',desc:'Herhaling: mengsel of zuivere stof, scheiden of ontleden, element of verbinding. Namen en symbolen.',ex:'CO₂ is ontleedbaar, O₂ niet'},
 ps:{title:'Het periodiek systeem',desc:'Groep en periode opzoeken, metalen en niet-metalen, edelgassen en halogenen, de zeven twee-atomige elementen.',ex:'koolstof: groep 14, periode 2 · broom: Br₂(l)'},
 at:{title:'Het atoommodel',desc:'Protonen, neutronen en elektronen. Atoomnummer, massagetal en de massa in u. Een tekening van een atoom aflezen.',ex:'Mn: 25 protonen, 55 − 25 = 30 neutronen'},
 iso:{title:'Isotopen',desc:'Atomen van hetzelfde element met een ander aantal neutronen. De notatie met massagetal en atoomnummer.',ex:'³⁵₁₇Cl en ³⁷₁₇Cl: 18 en 20 neutronen'},
 gam:{title:'Gemiddelde atoommassa',desc:'Isotopenmassa, het massaspectrum en de gewogen gemiddelde atoommassa. Ook terugrekenen naar het percentage.',ex:'chloor: 34,969 · 0,7576 + 36,966 · 0,2424 = 35,45 u'},
 io:{title:'Ionen',desc:'Elektronen afstaan of opnemen. De lading uit de groep, namen van ionen (-ide) en samengestelde ionen.',ex:'Na → Na⁺ · Cl → Cl⁻ (chloride-ion) · SO₄²⁻'},
 sz:{title:'Metaal, moleculaire stof of zout?',desc:'Kleur de atomen: geel + blauw is een zout, alleen geel een moleculaire stof, alleen blauw een metaal. Ionen of moleculen?',ex:'CaNO₃ → zout · PCl₅ → moleculaire stof'},
 oopl:{title:'Oplossen en filteren',desc:'Haal zout uit een mengsel van zand en zout: oplossen, filtreren, indampen. PLUS: alcohol als oplosmiddel.',ex:'zand blijft in het filter, zout zit in het filtraat'},
 omas:{title:'Massa meten',desc:'Weeg een leeg bekerglas en daarna met inhoud. Trek af, of gebruik de tarra-knop.',ex:'163,5 g − 85,0 g = 78,5 g vloeistof'},
 over:{title:'Eerlijk vergelijken',desc:'Welke stof is zwaarder? Vergelijk blokjes die even groot zijn: de massa van 1 cm³.',ex:'1 cm³ koper 8,96 g · 1 cm³ aluminium 2,70 g'},
 ouit:{title:'Uitzetten (PLUS)',desc:'Wat gebeurt er met massa, volume en dichtheid als je een stof verwarmt?',ex:'warmer → volume groter → dichtheid kleiner'},
 door:{title:'Alles door elkaar',desc:'Opgaven uit alle onderdelen hierboven, door elkaar. Zo onthoud je het beter.',ex:'een stof herkennen, dan dichtheid, dan een faseovergang …'},
};
/* onderbouw-onderdelen: dezelfde opgaven als het vmbo-onderdeel waar ze naar verwijzen (zie onderbouw.js) */
const ONDER_ALIAS={ovw:'vw',oeig:'eig',ozm:'zm',omg:'mg',oev:'ev',orho:'rho'};
for(const [o,b] of Object.entries(ONDER_ALIAS)) ALL_LEVELS[o]=Object.assign({},ALL_LEVELS[b],ONDER_TEKST[o]||{});
const LEVELS=APPCFG.groups.flatMap(([g,ids])=>ids.map(x=>{ const [id,niv='vh']=x.split(':'); return Object.assign({id,g,niv:niv==='v'?['vmbo']:niv==='h'?['havo']:niv==='vh'?['vmbo','havo']:[...niv].map(c=>({o:'onder',v:'vmbo',h:'havo'})[c])},ALL_LEVELS[id]); }));
/* door elkaar: elke opgave uit een ander onderdeel */
GEN.door=(sup,niv)=>{ const L=LEVELS.filter(l=>l.id!=='door'&&!l.extra&&l.niv.includes(niv)); const last=GEN.door.last; let l; do{ l=pick(L); } while(L.length>1&&l.id===last); GEN.door.last=l.id; const it=GEN[l.id](sup,niv); it.label=`${l.title}: ${it.label}`; it.key='mix'+it.key; it.from=l; return it; };
const lvls=()=>LEVELS.filter(l=>l.niv.includes(NIV));
const lvNum=l=>lvls().indexOf(l)+1;
let MIX=Object.assign({types:LEVELS.filter(l=>l.id!=='door'&&l.niv.some(n=>n!=='onder')).slice(0,3).map(l=>l.id),support:'adapt',count:6},loadJ(APPID+'-mix',{}));
let tab='verken', round=null, Q=null; const tally={ok:0,tot:0};

/* ============================================================
   KLEINE BOUWSTENEN
   ============================================================ */
function setScore(){ $('#score').textContent=tally.tot?`✓ ${tally.ok} van ${tally.tot} foutloos`:''; }
function hint(text,sup){ const h=sup||(Q?Q.support:'full'); if(!text||h==='none') return '';
  if(h==='medium') return `<div><button class="link hintbtn" type="button" onclick="this.parentNode.querySelector('.hand').hidden=false;this.remove()">Hint</button><p class="hand" hidden style="margin:0">${text}</p></div>`;
  return `<p class="hand" style="margin:0">${text}</p>`; }
function supportDots(){ const i=SUPPORT.indexOf(round.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0,1,2].map(k=>`<i class="${k<=2-i?'on':''}"></i>`).join('')} ${SUP_LABEL[round.support]}</span>`; }
function fbSet(el,k,m){ if(!el) return; el.className='fb '+k; el.innerHTML=m; }
const frac=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;

/* ============================================================
   RONDES
   ============================================================ */
function startRound(level){
  if(level==='mix'){ const types=MIX.types.filter(t=>lvls().some(l=>l.id===t)); const qs=[]; let k=0; while(qs.length<MIX.count&&k<200){ k++; qs.push({type:types[qs.length%types.length]}); }
    round={level:'mix',qs:shuffle(qs),i:0,results:[],support:MIX.support==='adapt'?'full':MIX.support,adaptive:MIX.support==='adapt',streak:0}; }
  else { const qs=[]; for(let i=0;i<ROUND_LEN;i++) qs.push({type:level}); round={level,qs,i:0,results:[],support:'full',adaptive:true,streak:0,seen:new Set()}; }
  round.selfPred=null; tally.ok=0;tally.tot=0;setScore();
  if(loadJ(APPID+'-geenvoorspelling',0)){ startQuestion(); } else renderSelfPredict();
}
function renderSelfPredict(){ Q=null; document.body.classList.remove('vraag-actief');
  const L=LEVELS.find(l=>l.id===round.level);
  left.innerHTML=`<section class="card" style="display:grid;gap:12px">
    <h2>${L?esc(L.title):'Eigen mix'}</h2>
    <p class="hand" style="margin:0">Voorspel eerst jezelf: hoeveel van de ${round.qs.length} opgaven ga jij foutloos maken?</p>
    <div class="opts" id="sp">${[...Array(round.qs.length+1)].map((_,n)=>`<button class="opt" data-n="${n}">${n}</button>`).join('')}</div>
    <p class="small" style="margin:0">Probeer de groene cirkel te halen. Zo doe je dat: denk eerst “ik kan het”. Maak dan de opgaven. Kijk daarna wat goed ging en wat anders kan. Elke keer dat je de cirkel rondmaakt, wordt hij sterker.</p>
    <div class="actions"><button class="link" id="skip">Overslaan</button></div></section>`;
  left.querySelectorAll('#sp .opt').forEach(b=>b.onclick=()=>{ round.selfPred=+b.dataset.n; startQuestion(); });
  $('#skip').onclick=()=>startQuestion();
  showView({html:`<div class="cyclewrap">${cycleSVG({green:CIRK})}</div>`,cap:`<div class="small">Groene cirkels die je al hebt rondgemaakt: <b>${CIRK}</b></div>`});
}
function startQuestion(){
  const spec=round.qs[round.i]; let it=null, k=0;
  do{ it=GEN[spec.type](round.support,NIV); k++; } while(round.seen&&round.seen.has(it.key)&&k<25);
  round.seen&&round.seen.add(it.key);
  Q=Object.assign(it,{type:spec.type,support:round.support,mist:0,done:false,revealed:false,si:0,st:{},predOk:null});
  renderQuestion(); window.scrollTo({top:0,behavior:'smooth'});
}
function adapt(clean){ if(!round.adaptive) return ''; const i=SUPPORT.indexOf(round.support);
  if(clean){ round.streak++; const need=round.support==='full'?2:3; if(i<2&&round.streak>=need){ round.support=SUPPORT[i+1]; round.streak=0; return 'up'; } }
  else { round.streak=0; if(i>0){ round.support=SUPPORT[i-1]; return 'down'; } }
  return ''; }

/* ============================================================
   VRAAG WEERGEVEN
   ============================================================ */
function renderQuestion(){
  document.body.classList.add('vraag-actief');
  const q=Q, L=LEVELS.find(l=>l.id===round.level);
  left.innerHTML=`<div class="qhead"><span>${L?lvNum(L)+'. '+esc(L.title):'Eigen mix'} · opgave ${round.i+1} van ${round.qs.length}${q.from?` · <b>${esc(q.from.title)}</b>`:''}</span>${supportDots()}<span class="grow"></span>${q.table?`<button class="link" id="tblbtn" type="button">${esc(q.table.t)}</button>`:''}<button class="link" id="stop">Stoppen</button></div>
    ${q.table?`<div class="card tblcard" id="tblbox" ${q.support==='full'?'':'hidden'}>${q.table.h}</div>`:''}
    <div class="prompt">${q.prompt}</div>${q.steps.map((s,i)=>`<div id="wrap-${i}"></div>`).join('')}<div class="actions" id="voorwrap"><button class="btn sec" type="button" id="voor">▶ Doe alles voor</button><span class="small">Deze opgave telt dan niet als foutloos.</span></div><div id="nextwrap"></div>`;
  $('#voor').onclick=doeVoor; toonVoor();
  $('#stop').onclick=()=>{Q=null;round=null;renderOefen();};
  if(q.table) $('#tblbtn').onclick=()=>{ const b=$('#tblbox'); b.hidden=!b.hidden; };
  for(let i=0;i<=q.si&&i<q.steps.length;i++) renderStep(i);
  if(q.done) renderNext();
  renderView();
}
/* ---------- Doe alles voor: de app maakt de opgave af, stap voor stap ---------- */
let voorLoopt=null;                // de opgave die nu wordt voorgedaan
function toonVoor(){ const w=$('#voorwrap'); if(!w) return; w.hidden=!!(Q&&Q.done); const b=$('#voor'); b.disabled=voorLoopt===Q; b.textContent=voorLoopt===Q?'Kijk mee …':'▶ Doe alles voor'; }
async function doeVoor(){
  const q=Q; if(!q||q.done||voorLoopt===q) return;
  q.revealed=true; voorLoopt=q; toonVoor();
  const wacht=ms=>new Promise(ok=>window.OefenlabAnimatie.timeout(ok,reduced?0:ms));
  const actief=()=>Q===q&&tab==='oefen'&&!q.done;
  try{
    await wacht(300);
    while(actief()){
      const i=q.si, s=q.steps[i], wrap=$('#wrap-'+i), knop=v=>b=>b.dataset.v===v&&!b.disabled;
      if(s.t==='choice'){ const r=[].concat(s.right), b=[...wrap.querySelectorAll('[data-v]')].find(x=>r.includes(x.dataset.v)&&!x.disabled); if(!b) return; b.click(); }
      else if(s.t==='num'){ for(const f of s.fields){ const x=document.getElementById(`f-${i}-${f.id}`); x.value=f.show??fmtAns(f); x.dispatchEvent(new Event('input')); await wacht(700); if(!actief()) return; } wrap.querySelector('.chk').click(); }
      else { for(const [k,r] of s.rows.entries()){ [...wrap.querySelectorAll(`[data-row="${k}"] .opt`)].find(knop(r.right))?.click(); await wacht(600); if(!actief()) return; } wrap.querySelector('.chk').click(); }
      if(Q===q&&q.si===i) return;  // niet verder gekomen: de leerling kan het zelf afmaken
      if(actief()) await wacht(3200);
    }
  } finally { if(voorLoopt===q) voorLoopt=null; if(Q===q) toonVoor(); }
}
function renderView(){ if(tab!=='oefen'||!Q) return; showView(Q.view?Q.view(Q):{html:'',cap:''}); }
let VIEWTOK=0;
/* Afbeeldingenbibliotheek (site/afbeeldingen/): lege plekken onder het beeld; koppelingen.js vult ze.
   Stoffenlab: foto's bij een grote stofkaart (categorie stoffen) of een mengsel (v.afbeelding, categorie mengsels).
   Scheidingslab: lijntekening van de opstelling (v.afbeelding, categorie proefopstellingen). */
const AFB_LABS=['stoffenlab','scheidingslab'];
function toonAfbeeldingen(st,v){ let extra=document.querySelector('#lab-afbeeldingen'); if(!extra){ extra=document.createElement('div'); extra.id='lab-afbeeldingen'; extra.className='ol-afbeeldingen-extra'; st.after(extra); } extra.replaceChildren();
  const voorbeelden=v.afbeelding?[[v.afbeelding,v.afbCat||'mengsels',v.afbType]]:window.APP_ID==='stoffenlab'?[...st.querySelectorAll('[data-stof-voorbeeld]')].filter(el=>el.dataset.stofVoorbeeld).map(el=>[el.dataset.stofVoorbeeld,'stoffen']):[];
  for(const [onderwerp,categorie,type] of voorbeelden){ const plek=document.createElement('div'); plek.className='ol-afbeelding-host'; plek.hidden=true; plek.dataset.afbeeldingOnderwerp=onderwerp; plek.dataset.afbeeldingCategorie=categorie; if(type) plek.dataset.afbeeldingType=type; extra.append(plek); } }
function showView(v){ const st=$('#view'), tok=++VIEWTOK; st.innerHTML=v.html||''; if(AFB_LABS.includes(window.APP_ID)) toonAfbeeldingen(st,v); $('#caption').innerHTML=v.cap||''; st.className=v.cls||''; if(v.after) window.OefenlabAnimatie.frame(()=>{ if(tok===VIEWTOK) v.after(st); }); }
const stepDone=i=>i<Q.si||Q.done;
function advance(){ Q.si++; renderView(); if(Q.si>=Q.steps.length){ finish(); return; } renderStep(Q.si); const el=$('#wrap-'+Q.si); el&&window.OefenlabAnimatie.timeout(()=>el.scrollIntoView({behavior:'smooth',block:'nearest'}),60); }
function revealBtn(wrap,fn){ if(Q.mist>=3&&!wrap.querySelector('.reveal')){ const b=document.createElement('button'); b.className='link reveal'; b.type='button'; b.textContent='Toon het antwoord'; b.onclick=fn; wrap.querySelector('.actions').appendChild(b);} }
function stepHead(n,s,done){ return `<section class="card step ${done?'done':''}"><h3><span class="num">${n}</span><span>${s.title}</span></h3>${s.hint&&!done?hint(s.hint):''}`; }
function renderStep(i){ const s=Q.steps[i], wrap=$('#wrap-'+i); ({choice:stChoice,num:stNum,rows:stRows})[s.t](s,i,wrap); }

/* ---------- meerkeuze (ook: voorspellen) ---------- */
function stChoice(s,i,wrap){
  const done=stepDone(i), rights=[].concat(s.right);
  wrap.innerHTML=`${stepHead(i+1,s,done)}${s.media?`<div class="stepmedia">${s.media}</div>`:''}
    <div class="${s.wide?'choices':'opts'}">${s.opts.map(o=>`<button class="${s.wide?'choice':'opt'}" type="button" data-v="${esc(o.v)}">${o.h??esc(o.v)}${o.sub?`<small>${o.sub}</small>`:''}</button>`).join('')}</div>
    <div class="actions"></div><div class="fb"></div></section>`;
  const bs=[...wrap.querySelectorAll('[data-v]')], fb=wrap.querySelector('.fb');
  const good=()=>s.why?'<b>Goed!</b> '+s.why:'<b>Goed!</b>';
  if(done){ bs.forEach(b=>{b.disabled=true; if(rights.includes(b.dataset.v)) b.classList.add('ok'); if(Q.st['pick'+i]===b.dataset.v&&!rights.includes(b.dataset.v)) b.classList.add('no');});
    fbSet(fb,Q.st['pred'+i]===false?'bad':'good',Q.st['fb'+i]||good()); return; }
  bs.forEach(b=>b.onclick=()=>{ const v=b.dataset.v, ok=rights.includes(v);
    if(s.predict){ // voorspelling: één keer kiezen, dan testen
      bs.forEach(x=>{x.disabled=true; if(rights.includes(x.dataset.v)) x.classList.add('ok');}); if(!ok){ b.classList.add('no'); Q.mist++; }
      Q.st['pick'+i]=v; Q.st['pred'+i]=ok; Q.predOk=(Q.predOk!==false)&&ok;
      const m=ok?`<b>Je voorspelling klopt!</b> ${s.why||''}`:`<b>Je voorspelling klopte niet.</b> Kijk goed wat er gebeurt. ${s.why||''} <span class="hand">Wat kan je de volgende keer anders doen?</span>`;
      Q.st['fb'+i]=m; fbSet(fb,ok?'good':'bad',m); Q.st.tested=true; s.onTest&&s.onTest(); advance(); return; }
    if(ok){ b.classList.add('ok'); bs.forEach(x=>x.disabled=true); Q.st['fb'+i]=good(); fbSet(fb,'good',good()); s.onOk&&s.onOk(); advance(); return; }
    Q.mist++; b.classList.add('no'); b.disabled=true; const w=typeof s.wrong==='function'?s.wrong(v):(s.wrong&&s.wrong[v]); fbSet(fb,'bad',w||'Nog niet goed. Probeer het nog eens.');
    revealBtn(wrap,()=>{ Q.revealed=true; bs.forEach(x=>{x.disabled=true; if(rights.includes(x.dataset.v)) x.classList.add('ok');}); const m='Het goede antwoord staat nu groen. '+(s.why||''); Q.st['fb'+i]=m; fbSet(fb,'bad',m); advance(); });
  });
}
/* ---------- getallen invullen ---------- */
function stNum(s,i,wrap){
  const done=stepDone(i);
  const fld=f=>`<label class="nf">${f.pre?`<span>${f.pre}</span>`:''}<input class="nin" id="f-${i}-${f.id}" inputmode="decimal" autocomplete="off" style="width:${f.w||'6em'}" aria-label="${esc(f.aria||f.pre||f.id)}" value="${done?esc(f.show??fmtAns(f)):esc(Q.st['v'+i+f.id]??'')}" ${done?'disabled':''}>${f.unit?`<span>${f.unit}</span>`:''}</label>`;
  wrap.innerHTML=`${stepHead(i+1,s,done)}${s.media?`<div class="stepmedia">${s.media}</div>`:''}${s.pre?`<div>${s.pre}</div>`:''}
    <div class="inrow2">${s.fields.map(fld).join('')}</div>
    <div class="actions">${done?'':'<button class="btn chk" type="button">Controleer</button>'}</div><div class="fb"></div></section>`;
  const fb=wrap.querySelector('.fb'), good=()=>'<b>Klopt!</b> '+(s.why||'');
  if(done){ fbSet(fb,'good',Q.st['fb'+i]||good()); return; }
  const ins=[...wrap.querySelectorAll('.nin')]; ins.forEach(x=>{ x.oninput=()=>{ Q.st['v'+i+x.id.split('-').pop()]=x.value; }; x.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); wrap.querySelector('.chk').click(); } }; });
  wrap.querySelector('.chk').onclick=()=>{
    let msg=null;
    s.fields.forEach(f=>{ const el=$(`#f-${i}-${f.id}`), v=num(el.value); const ok=f.ok?f.ok(v):(f.rel!=null?nearRel(v,f.want,f.rel):near(v,f.want,f.tol??Math.abs(f.want)*.011+1e-9));
      el.classList.toggle('ok',ok); el.classList.toggle('no',!ok);
      if(!ok&&!msg) msg=Number.isNaN(v)?`Vul ${f.aria||'een getal'} in.`:(f.msg&&f.msg(v))||s.wrongMsg||'Nog niet goed. Reken het nog eens na.'; });
    if(msg){ Q.mist++; fbSet(fb,'bad',msg); revealBtn(wrap,()=>{ Q.revealed=true; s.fields.forEach(f=>{const el=$(`#f-${i}-${f.id}`); el.value=f.show??fmtAns(f); el.disabled=true; el.classList.remove('no');}); wrap.querySelector('.chk')?.remove(); const m='Zo moet het: '+(s.why||''); Q.st['fb'+i]=m; fbSet(fb,'bad',m); advance(); }); return; }
    ins.forEach(x=>x.disabled=true); wrap.querySelector('.chk').remove(); Q.st['fb'+i]=good(); fbSet(fb,'good',good()); s.onOk&&s.onOk(); advance();
  };
  if(!done&&i===Q.si) window.OefenlabAnimatie.timeout(()=>ins[0]&&ins[0].focus({preventScroll:true}),80);
}
function fmtAns(f){ if(f.show!=null) return f.show; const w=f.want; if(NIV==='havo'&&(Math.abs(w)>=1e5||(Math.abs(w)<1e-3&&w!==0))) return sci(w,3); return String(+w.toPrecision(6)).replace('.',','); }
/* ---------- rijen: per regel een keuze (labels, sorteren) ---------- */
function stRows(s,i,wrap){
  const done=stepDone(i);
  wrap.innerHTML=`${stepHead(i+1,s,done)}${s.media?`<div class="stepmedia">${s.media}</div>`:''}
    <div class="forms">${s.rows.map((r,k)=>`<div class="frow"><span class="fname">${r.l}</span><div class="opts" data-row="${k}">${(r.opts||s.opts).map(o=>`<button class="opt" type="button" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
    <div class="actions">${done?'':'<button class="btn chk" type="button">Controleer</button>'}</div><div class="fb"></div></section>`;
  const fb=wrap.querySelector('.fb'); const sel=Q.st['rows'+i]||(Q.st['rows'+i]={});
  const paint=()=>wrap.querySelectorAll('[data-row]').forEach(g=>{ const k=g.dataset.row; g.querySelectorAll('.opt').forEach(b=>{ b.setAttribute('aria-pressed',sel[k]===b.dataset.v); b.classList.toggle('picked',sel[k]===b.dataset.v); }); });
  if(done){ s.rows.forEach((r,k)=>sel[k]=r.right); paint(); wrap.querySelectorAll('.opt').forEach(b=>{b.disabled=true; if(b.classList.contains('picked')) b.classList.add('ok');}); fbSet(fb,'good',Q.st['fb'+i]||'<b>Klopt!</b> '+(s.why||'')); return; }
  wrap.querySelectorAll('[data-row]').forEach(g=>g.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ sel[g.dataset.row]=b.dataset.v; g.querySelectorAll('.opt').forEach(x=>x.classList.remove('no')); paint(); }));
  paint();
  wrap.querySelector('.chk').onclick=()=>{ let bad=0, miss=0;
    s.rows.forEach((r,k)=>{ const g=wrap.querySelector(`[data-row="${k}"]`); g.querySelectorAll('.opt').forEach(b=>b.classList.remove('ok','no')); if(sel[k]==null){miss++;return;} const b=[...g.querySelectorAll('.opt')].find(x=>x.dataset.v===sel[k]); const ok=sel[k]===r.right; b.classList.add(ok?'ok':'no'); if(!ok) bad++; });
    if(miss){ fbSet(fb,'bad','Kies bij elke regel een antwoord.'); return; }
    if(bad){ Q.mist++; fbSet(fb,'bad',`${bad===1?'Eén regel is':bad+' regels zijn'} nog niet goed (rood). ${s.wrongMsg||''}`); revealBtn(wrap,()=>{ Q.revealed=true; s.rows.forEach((r,k)=>sel[k]=r.right); paint(); wrap.querySelectorAll('.opt').forEach(b=>{b.disabled=true;b.classList.remove('no'); if(b.classList.contains('picked')) b.classList.add('ok');}); wrap.querySelector('.chk')?.remove(); const m='Zo moet het. '+(s.why||''); Q.st['fb'+i]=m; fbSet(fb,'bad',m); advance(); }); return; }
    wrap.querySelectorAll('.opt').forEach(b=>b.disabled=true); wrap.querySelector('.chk').remove(); const m='<b>Klopt!</b> '+(s.why||''); Q.st['fb'+i]=m; fbSet(fb,'good',m); advance(); };
}

/* ============================================================
   AFRONDEN EN SAMENVATTING
   ============================================================ */
function finish(){
  const q=Q; q.done=true; toonVoor(); const clean=!q.revealed&&q.mist===0;
  round.results.push({q,clean,revealed:q.revealed,support:round.support}); tally.tot++; if(clean)tally.ok++; setScore();
  q.adapt=adapt(clean); renderView(); renderNext();
}
function renderNext(){
  const last=round.i===round.qs.length-1;
  const msg=Q.adapt==='up'?`<div class="fb good">Goed bezig! Bij de volgende opgave krijg je minder hulp: <b>${SUP_LABEL[round.support]}</b>.</div>`
           :Q.adapt==='down'?`<div class="fb info">Bij de volgende opgave krijg je weer meer hulp: <b>${SUP_LABEL[round.support]}</b>.</div>`:'';
  $('#nextwrap').innerHTML=`${Q.extra?`<div class="card extra">${Q.extra}</div>`:''}${msg}<div class="actions" style="margin-top:10px"><button class="btn" id="next">${last?'Bekijk je resultaat':'Volgende opgave →'}</button></div>`;
  $('#next').onclick=()=>{ if(last){ round.finished=true; Q=null; renderOefen(); } else { round.i++; startQuestion(); } };
  window.OefenlabAnimatie.timeout(()=>$('#next')?.focus({preventScroll:true}),30);
}
function renderSummary(){
  const R=round.results, clean=R.filter(r=>r.clean).length, rev=R.filter(r=>r.revealed).length, fix=R.length-clean-rev, L=LEVELS.find(l=>l.id===round.level);
  const sp=round.selfPred; let state=null, cyc='';
  if(!round.saved){ if(L){ const P=PROG[NIV]||(PROG[NIV]={}); const p=P[L.id]||{}; p.best=Math.max(p.best||0,clean); if(clean>=MASTER) p.mastered=true; P[L.id]=p; saveJ(APPID+'-voortgang',PROG); }
    if(sp!=null&&clean>=sp&&sp>=Math.ceil(R.length*.6)){ CIRK++; saveJ(APPID+'-cirkels',CIRK); round.green=true; } round.saved=true; }
  const good=R.filter(r=>r.clean).map(r=>r.q.label), bad=R.filter(r=>!r.clean).map(r=>r.q.label);
  if(sp!=null){
    if(round.green){ state='green'; cyc=`<div class="fb good"><b>Groene cirkel rond!</b> Je voorspelde ${sp} en je maakte er ${clean} foutloos. Je cirkel wordt sterker (${CIRK}×).</div>`; }
    else if(sp<Math.ceil(R.length*.6)&&clean<Math.ceil(R.length*.6)){ state='red'; cyc=`<div class="fb bad">Je voorspelde ${sp} en maakte er ${clean} foutloos. Pas op voor de rode cirkel (“zie je wel!”). Kijk hieronder wat al goed ging en probeer het nog eens met “ik kan het”.</div>`; }
    else if(clean>sp){ state='green'; cyc=`<div class="fb good">Je kon meer dan je dacht: je voorspelde ${sp}, je maakte er ${clean} foutloos. Durf de volgende keer hoger te voorspellen!</div>`; }
    else { cyc=`<div class="fb bad">Je voorspelde ${sp} en maakte er ${clean} foutloos. Dat is niet erg: kijk wat goed ging en wat anders kan.</div>`; }
  }
  const nextL=L&&clean>=MASTER?lvls()[lvls().indexOf(L)+1]:null;
  const verdict=!L?'':clean>=MASTER?`<div class="fb good"><b>Onderdeel gehaald!</b> ${nextL?`Ga door naar ${lvNum(nextL)}. ${esc(nextL.title)}.`:'Je hebt het hele leerpad gehaald.'}</div>`:`<div class="fb info">Nog niet gehaald: je hebt ${MASTER} van de ${ROUND_LEN} opgaven foutloos nodig.</div>`;
  left.innerHTML=`<section class="card" style="display:grid;gap:14px"><h2>Resultaat${L?': '+esc(L.title):''}</h2>
    <div class="sumgrid"><div><b>${clean}</b>foutloos</div><div><b>${fix}</b>na verbeteren</div><div><b>${rev}</b>antwoord bekeken</div></div>${verdict}${cyc}
    <div class="reflect"><div><h3>Wat ging goed?</h3><ul>${good.length?[...new Set(good)].map(t=>`<li>${t}</li>`).join(''):'<li class="small">Nog niets foutloos. Begin met veel hulp: dat is prima.</li>'}</ul></div>
      <div><h3>Wat kan anders?</h3><ul>${bad.length?[...new Set(bad)].map(t=>`<li>${t}</li>`).join(''):'<li class="small">Alles foutloos. Probeer het volgende onderdeel.</li>'}</ul>${bad.length?'<p class="small" style="margin:4px 0 0">Lees de uitleg bij deze opgaven nog eens, of bekijk de uitleg van dit onderdeel stap voor stap.</p>':''}</div></div>
    <div class="actions">${nextL?`<button class="btn" id="nextlvl">Naar ${lvNum(nextL)}. ${esc(nextL.title)}</button>`:''}<button class="btn ${nextL?'sec':''}" id="again">Nog een keer</button>${L&&L.id!=='door'?`<button class="btn sec" type="button" data-go="uitleg" data-id="${L.id}">Bekijk de uitleg</button>`:''}<button class="btn sec" id="home">Naar het leerpad</button></div></section>`;
  wireGo(left);
  if(nextL) $('#nextlvl').onclick=()=>{ setCur(nextL.id); startRound(nextL.id); };
  $('#again').onclick=()=>startRound(round.level); $('#home').onclick=()=>{round=null;renderOefen();};
  showView({html:`<div class="cyclewrap">${cycleSVG({green:CIRK,state})}</div>`,cap:`<div class="small">Groene cirkels rondgemaakt: <b>${CIRK}</b>. Een cirkel telt als je “ik kan het” voorspelt (minstens ${Math.ceil(R.length*.6)}) en dat ook haalt.</div>`});
}

/* ============================================================
   STARTPAGINA (LEERPAD)
   ============================================================ */
function renderOefen(){
  document.body.classList.toggle('vraag-actief',!!(round&&Q));
  if(round&&Q) return renderQuestion();
  if(round&&round.finished) return renderSummary();
  if(round&&!Q) return renderSelfPredict();
  const L=lvls(), P=PROG[NIV]||{}; const next=L.find(l=>!(P[l.id]&&P[l.id].mastered))||L[L.length-1];
  let lastG='';
  left.innerHTML=`<section class="card" style="display:grid;gap:12px">
    <div><div class="kop"><h2>Leerpad${APPID==='scheidingslab'?'':` <span class="nivtag">${NIV_LABEL[NIV]}</span>`}</h2><details class="info"><summary aria-label="Hoe werkt het leerpad?"><span aria-hidden="true">?</span></summary><div><p>De drie stipjes laten zien hoeveel hulp je krijgt. Na 2 of 3 opgaven goed op rij krijg je minder hulp. Na een fout krijg je weer meer hulp.</p><p>Een ronde heeft ${ROUND_LEN} opgaven. Een onderdeel is gehaald bij ${MASTER} van de ${ROUND_LEN} foutloos. Kom je er niet uit? Kies <b>Doe alles voor</b>. Die opgave telt dan niet als foutloos.</p><p><b>De groene cirkel.</b> ${CYCLE_TXT}</p></div></details></div><p class="hand" style="margin:.2em 0 0">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p></div>
    <ol class="path">${L.map(l=>{const p=P[l.id]||{}; const head=l.g!==lastG?`<li class="ghead">${esc(l.g)}</li>`:''; lastG=l.g; return head+`<li class="${p.mastered?'mastered':''} ${l===next?'next':''}"><span class="lvnum">${p.mastered?'✓':lvNum(l)}</span>
      <div class="lvtxt"><b>${esc(l.title)}${nivLabel(l)}</b><div class="small">${l.desc}</div><div class="ex">${l.ex}</div></div>
      <div class="lvact"><button class="btn ${l===next?'':'sec'}" data-level="${l.id}">${p.best!=null?'Opnieuw':'Start'}</button><span class="small">${p.best!=null?`beste: ${p.best} van ${ROUND_LEN}`:'nog niet gedaan'}</span>
        ${l.id!=='door'?`<span class="lvlinks"><button class="link" type="button" data-go="uitleg" data-id="${l.id}">Uitleg</button><button class="link" type="button" data-go="verken" data-id="${l.id}">Vrij proberen</button></span>`:''}</div></li>`;}).join('')}</ol>
    <p class="small" style="margin:0">Je voortgang blijft bewaard in deze browser. Bij elk onderdeel vind je ook een <b>uitleg</b> en een lab om <b>vrij te proberen</b>.</p></section>
  <details class="card settings" id="mixbox"><summary><b>Eigen mix</b> <span class="small">voor de docent: kies zelf de onderdelen en de hulp</span></summary>
    <div class="cols2" style="margin-top:12px">
      <fieldset><legend>Onderdelen</legend>${L.map(l=>`<label><input type="checkbox" data-t="${l.id}" ${MIX.types.includes(l.id)?'checked':''}><span>${esc(l.title)}</span></label>`).join('')}</fieldset>
      <div style="display:grid;gap:14px;align-content:start"><fieldset><legend>Hulp</legend>${[['adapt','Past zich aan (aanbevolen)'],['full','Altijd met hulp'],['medium','Altijd minder hulp'],['none','Altijd zelfstandig']].map(([v,t])=>`<label><input type="radio" name="xs" value="${v}" ${MIX.support===v?'checked':''}><span>${t}</span></label>`).join('')}</fieldset>
      <fieldset><legend>Aantal opgaven</legend>${[6,10,15].map(n=>`<label><input type="radio" name="xc" value="${n}" ${MIX.count===n?'checked':''}><span>${n}</span></label>`).join('')}</fieldset>
      <fieldset><legend>Zelf voorspellen</legend><label><input type="checkbox" id="nopred" ${loadJ(APPID+'-geenvoorspelling',0)?'checked':''}><span>Vraag niet om een voorspelling vooraf</span></label></fieldset></div>
    </div><div class="actions" style="margin-top:12px"><button class="btn" id="start">Start eigen mix</button><button class="link" id="reset">Voortgang wissen</button></div></details>${relatedLabs()}${siteNav()}`;
  left.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{ if(b.dataset.level!=='door') setCur(b.dataset.level); startRound(b.dataset.level); });
  wireGo(left);
  if(loadJ(APPID+'-mixopen',0)) $('#mixbox').open=true;
  $('#mixbox').ontoggle=e=>saveJ(APPID+'-mixopen',e.target.open?1:0);
  const upd=()=>{ const on=[...left.querySelectorAll('[data-t]')].filter(x=>x.checked).map(x=>x.dataset.t); MIX.types=[...MIX.types.filter(t=>!L.some(l=>l.id===t)),...on];
    MIX.support=document.querySelector('input[name=xs]:checked').value; MIX.count=+document.querySelector('input[name=xc]:checked').value; saveJ(APPID+'-mix',MIX);
    saveJ(APPID+'-geenvoorspelling',$('#nopred').checked?1:0); $('#start').disabled=!on.length; };
  $('#mixbox').querySelectorAll('input').forEach(i=>i.onchange=upd); upd();
  $('#start').onclick=()=>startRound('mix');
  $('#reset').onclick=()=>{ if(confirmReset()){ PROG[NIV]={}; saveJ(APPID+'-voortgang',PROG); renderOefen(); } };
  showView(homeView());
}
function relatedLabs(){ const A=Object.keys(APPS).filter(a=>a!==APPID&&(APPCFG.vak==='scheikunde'||APPS[a].vak===APPCFG.vak||a==='stoffenlab')); return `<section class="card" style="display:grid;gap:8px"><h3 style="margin:0">Andere labs</h3><div class="morelabs">${A.map(a=>`<a class="morelink" href="${APP_HREF(a)}"><span>${APPS[a].desc}</span><b>${APPS[a].title} →</b></a>`).join('')}</div></section>`; }
let resetArm=0; function confirmReset(){ const b=$('#reset'); if(Date.now()-resetArm<4000) return true; resetArm=Date.now(); b.textContent='Klik nog een keer om te wissen'; return false; }
function homeView(){ const h=APPCFG.home;
  if(h==='scheid') return {html:`<div class="methgrid">${Object.keys(METH).map(k=>`<figure><div class="mini">${APP[k]({t:.7})}</div><figcaption>${k}</figcaption></figure>`).join('')}</div>`,cap:`<div class="hand">Een mengsel kun je scheiden omdat de stoffen verschillen in een eigenschap. Zeven methoden.</div>`};
  if(h==='meet') return {html:`<div class="svgwrap">${ladderSVG('massa','kg','g')}</div>`,cap:`<div class="hand">Meten en rekenen: van kilogram naar gram is × 1000.</div>`};
  if(h==='gas') return {html:'<canvas class="gcan"></canvas>',cap:`<div class="hand">Gasdeeltjes botsen tegen de wand: dat is druk.</div>`,after:el=>new GasBox(el.querySelector('canvas'),{})};
  if(h==='cap') return {html:`<div class="svgwrap">${capSVG(1,'water')}</div>`,cap:`<div class="hand">Water kruipt omhoog in een dun buisje: capillaire werking.</div>`};
  return {html:`<canvas class="pcan" role="img" aria-label="Deeltjesmodel" aria-describedby="caption"></canvas>`,cap:`<div class="hand">Alles om je heen is gemaakt van stoffen. Hier zie je water met suiker erin opgelost: de rode bolletjes met twee kleine witte zijn watermoleculen, de grote witte bolletjes zijn suikermoleculen.</div>`,
  after:el=>new PBox(el.querySelector('canvas'),{fill:.85,s:10,dense:.2,groups:[{sp:'water',n:34,mode:'liquid'},{sp:'suiker',n:7,mode:'liquid'}]})}; }

/* ============================================================
   TABBLADEN EN NIVEAU
   ============================================================ */
const left=$('#left');
function render(){ if(APPID==='meetlab') Niveau.moeilijkheid(tab==='oefen'); if(tab!=='uitleg') stopStap(); document.body.classList.toggle('vraag-actief',tab==='oefen'&&!!Q); if(tab==='oefen') renderOefen(); else if(tab==='verken') renderVerken(); else renderUitleg(); }
for(const t of ['oefen','verken','uitleg']) $('#tab-'+t).onclick=()=>{ stopStap(); tab=t; paintTabs(); render(); };
function setNiv(n){ if(n===NIV) return; NIV=n; Niveau.bewaar(NIVEAUS,n); saveJ(APPID+'-niveau',NIV); round=null; Q=null; stopStap(); tally.ok=tally.tot=0; setScore(); paintNiv(); render(); }
function paintNiv(){ Niveau.regel(NIVEAUS,NIV); document.querySelectorAll('#niv button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===NIV));
  const ll=document.querySelector('.leren-link'); if(ll&&APPID==='stoffenlab') ll.href='../leren/index.html?lab='+(NIV==='onder'?'stoffenlab-onderbouw':'stoffenlab'); }
if(HAS_ONDER&&!document.querySelector('#niv [data-n="onder"]')) document.querySelector('#niv').insertAdjacentHTML('afterbegin','<button type="button" data-n="onder">onderbouw</button>');
document.querySelectorAll('#niv button').forEach(b=>b.onclick=()=>setNiv(b.dataset.n));
