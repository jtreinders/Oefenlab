/* ============================================================
   TOETSLAB — oefentoetsen per onderwerp, alles in de browser
   Vragenbanken melden zich aan met TOETSLAB.add({...}) (zie banken/LEESMIJ)
   ============================================================ */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const loadJ=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v;}catch(e){return d;}};
const saveJ=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const nl=(x,d=1)=>Number.isFinite(x)?(+x.toFixed(d)).toLocaleString('nl-NL',{maximumFractionDigits:d}):'?';
const num=s=>{ if(s==null) return NaN; let t=String(s).trim().replace(/\s+/g,'').replace(/[−–]/g,'-'); if(!t) return NaN; const br=/^(-?\d+)\/(\d+)$/.exec(t); if(br) return +br[2]?(+br[1])/(+br[2]):NaN; if(/^-?[\d.]+,\d+$/.test(t)) t=t.replace(/\./g,'').replace(',','.'); else t=t.replace(',','.'); return /^-?\d*\.?\d+(e-?\d+)?$/i.test(t)?parseFloat(t):NaN; };
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){ const m=a.length,n=b.length; if(!m) return n; if(!n) return m; let p=[...Array(n+1).keys()]; for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; }

const VAKKEN={scheikunde:'Scheikunde',natuurkunde:'Natuurkunde',biologie:'Biologie',wiskunde:'Wiskunde',aardrijkskunde:'Aardrijkskunde',nederlands:'Nederlands',engels:'Engels',duits:'Duits',frans:'Frans',techniek:'Techniek',maatschappijleer:'Maatschappijleer',geschiedenis:'Geschiedenis','hoger-onderwijs':'Hoger onderwijs','lichamelijke-opvoeding':'Lichamelijke opvoeding',koken:'Koken',overig:'Overig'};
const NIVEAUS=[['vmbo-bk','vmbo basis'],['vmbo-kgt','vmbo kader/TL'],['vmbo-gt','TL'],['havo','havo/vwo'],['mbo-23','mbo 2/3'],['mbo-4','mbo 4'],['hbo','hbo/wo']];
const NIVNAAM=Object.fromEntries(NIVEAUS);
const niveauNaam=(bank,niveau)=>bank.niveauNamen?.[niveau]||NIVNAAM[niveau]||niveau;
const TOETSLAB={banken:[],add(b){ this.banken.push(b); }};
TOETSLAB.vraagtypen={};
window.TOETSLAB=TOETSLAB;

/* Optioneel generatiecontract. Oude vaste vragen blijven ongewijzigd.
   Elke poging krijgt een eigen, serialiseerbare momentopname; figuren zijn vast. */
function genereerVraag(template,seed){
  if(!template.genereer) return template;
  const fouten=[];
  for(let poging=0;poging<4;poging++){
    const s=poging===3?0:(seed+poging)>>>0;
    try {
      const data=JSON.parse(JSON.stringify(template.genereer(s)));
      const q=Object.assign({},template,data,{id:template.id,ld:template.ld,type:template.type,p:template.p,
        niv:template.niv.slice(),jaren:template.jaren.slice(),moeilijkheid:template.moeilijkheid,
        rtti:template.rtti,vaard:template.vaard,ftag:template.ftag,
        templateId:template.id,seed:s,generatorVersie:template.generatorVersie,generatiePogingen:poging+1,reserve:poging===3});
      delete q.genereer; delete q.valideer;
      if(!template.valideer(q)) throw Error('Onafhankelijke controle mislukt');
      if(poging) console.warn('Oefentoetsen: hergeneratie',template.id,fouten);
      return q;
    } catch(e){ fouten.push(e.message); }
  }
  throw Error('Er kon geen geldige opgave worden gemaakt: '+template.id);
}
TOETSLAB.genereer=genereerVraag;

/* ---------- figuren die vragen kunnen gebruiken: fig:'ghs:corrosief', 'deeltjes:...', 'kromme:...', 'svg:<svg…>' ---------- */
const FIGS={};
function figHTML(f){ if(!f) return ''; if(typeof f==='function') return f(); const [k,...r]=f.split(':'); const a=r.join(':');
  if(k==='svg') return a; if(FIGS[k]) return FIGS[k](a); return ''; }
FIGS.img=a=>`<img src="${a}" alt="" class="qimg">`;
/* deeltjes: 'vast|vloeibaar|gas;rood*10,blauw*4' — eenvoudige bolletjes, vaste plek zonder toeval */
FIGS.deeltjes=a=>{ const [fase,lst]=a.split(';'); const C={rood:'#d83a3a',blauw:'#4a84d6',geel:'#e6c34a',groen:'#3f9a4c',grijs:'#8a8d91',paars:'#7d4fc0',wit:'#f4f1e6'};
  const groepen=(lst||'').split(',').filter(Boolean).map(x=>x.split('*'));
  const P=[]; groepen.forEach(([c,n])=>{ for(let i=0;i<+n;i++) P.push(C[c]||c); });
  const kleuren={rood:'rode',blauw:'blauwe',geel:'gele',groen:'groene',grijs:'grijze',paars:'paarse'};
  const verdeling={
    vast:'De deeltjes staan in een regelmatig rooster.',
    vloeibaar:'De deeltjes staan dicht bij elkaar, onregelmatig verspreid in het onderste deel van het vak.',
    gas:'De deeltjes staan ver uit elkaar, verspreid door het hele vak.',
  };
  const omschrijving=[groepen.map(([c,n])=>`${n} ${kleuren[c]||c} deeltjes`).join(' en ')+'.', verdeling[fase]].join(' ');
  let s=7; const R=()=>(s=(s*16807)%2147483647)/2147483647; const mix=P.map(c=>[R(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  let pts=[]; if(fase==='vast'){ const cols=Math.ceil(Math.sqrt(mix.length*1.6)); mix.forEach((c,i)=>pts.push([60+(i%cols)*26,170-Math.floor(i/cols)*26,c])); }
  else mix.forEach((c,i)=>{ const yTop=fase==='gas'?20:80; pts.push([20+R()*220,yTop+R()*(190-yTop),c]); });
  return `<svg viewBox="0 0 260 210" class="qfig" role="img" aria-label="${esc(omschrijving)}"><rect x="2" y="2" width="256" height="206" rx="10" fill="#fff" stroke="#16233b" stroke-width="2"/>${fase==='vloeibaar'?'<rect x="4" y="70" width="252" height="136" fill="#e3effa"/>':''}${pts.map(([x,y,c])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="${c}" stroke="#16233b" stroke-width="1.5"/>`).join('')}</svg>`; };
/* kromme: 'mp,bp,zuiver|mengsel,van,tot,titel' — opwarmkromme */
FIGS.kromme=a=>{ const [mp,bp,soort,t0,t1,titel]=a.split(','); const M=+mp,B=+bp,T0=+t0,T1=+t1,pure=soort!=='mengsel';
  const pts=pure?[[0,T0],[2,M],[5,M],[8,B],[12,B],[13.5,T1]]:[[0,T0],[2,M],[5,M+4],[8,B],[12,B+14],[13.5,T1]];
  const W=320,H=210,ml=44,mb=34,mt=26,mr=12, X=x=>ml+x/13.5*(W-ml-mr), R0=T1-T0, step=R0>300?100:R0>120?20:10, lo=Math.floor(T0/step)*step, hi=Math.ceil(T1/step)*step, Y=y=>H-mb-(y-lo)/(hi-lo)*(H-mt-mb); let g=''; for(let v=lo;v<=hi;v+=step) g+=`<line x1="${ml}" x2="${W-mr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#dde4ef"/><text x="${ml-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#16233b">${v}</text>`;
  // De tijdas heeft geen schaal. Geef de knikken in leesvolgorde, met waarden
  // bij benadering zoals af te lezen op de getekende temperatuuras.
  const afgerond=pts.map(([,temp])=>Math.round(temp/5)*5);
  const omschrijving=`${titel? titel+'. ':''}Horizontaal staat de tijd, verticaal de temperatuur in graden Celsius. Van links naar rechts zijn de temperaturen bij het begin, de vier knikken en het eind ongeveer ${afgerond.join(', ')} graden Celsius. ${pure?'Tussen de eerste twee en tussen de laatste twee knikken is de lijn horizontaal.':'De lijn stijgt overal, met een kleinere helling tussen de eerste twee en tussen de laatste twee knikken.'}`;
  return `<svg viewBox="0 0 ${W} ${H}" class="qfig" role="img" aria-label="${esc(omschrijving)}">${g}<path d="${pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="#2f6fb0" stroke-width="3"/>
   <line x1="${ml}" y1="${H-mb}" x2="${W-mr}" y2="${H-mb}" stroke="#16233b" stroke-width="2"/><line x1="${ml}" y1="${mt}" x2="${ml}" y2="${H-mb}" stroke="#16233b" stroke-width="2"/>
   <text x="${(W+ml)/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="#16233b">tijd →</text><text x="12" y="${mt-10}" font-size="12" fill="#16233b">°C</text>${titel?`<text x="${W-mr}" y="${mt-10}" text-anchor="end" font-size="12" font-weight="700" fill="#16233b">${esc(titel)}</text>`:''}</svg>`; };

/* ============================================================ STATUS */
let SEL=Object.assign({vak:'',jaar:0,niv:''},loadJ('toetslab-keuze',{}));
let CUR=null;   // de lopende toets
const view=$('#app');
function setVak(v){ document.body.dataset.vak=v||''; }

/* ---------- vragen kiezen ---------- */
const forNiv=(q,niv)=>!q.niv||!niv||q.niv.includes(niv);
/* ---------- soort vraag voor leerlingen (proef, 2 januari 2027) ----------
   Weten, Toepassen of Inzicht volgt uit het RTTI-label van de vraag; er is dus geen tweede label om bij te houden.
   De regel voor het indelen staat in banken/LEESMIJ.txt. Alleen banken die daarmee zijn nagelopen staan in DENKBANKEN. */
const DENK={weten:'Weten',toepassen:'Toepassen',inzicht:'Inzicht'};
const DENKBANKEN=['elektriciteit-in-huis','ademhaling-en-verbranding','koude-oorlog','procenten'];
const heeftDenk=b=>DENKBANKEN.includes(b.id);
const denkOf=q=>({R:'weten',I:'inzicht'})[rttiOf(q)]||'toepassen';
const forKeuze=(q,st)=>forNiv(q,st.niv)&&(!st.denk||denkOf(q)===st.denk)&&(!q.jaren||!st.jaar||q.jaren.includes(st.jaar))&&(!st.moeilijkheid||!q.moeilijkheid||q.moeilijkheid===st.moeilijkheid);
const OPENTYPES=['open','getal','woord','getal-exact','vergelijking-stappen','tabel','grafiek','puntpaar','inklemmen','fysica-getal','fysica-velden','kracht-vector','kracht-punt','kracht-pijl'];
const isReken=q=>q.type==='bereken'||q.reken===true;
const forSoort=(q,soort)=>!soort||soort==='alle'||q.type==='bereken'||(soort==='open'?OPENTYPES.includes(q.type):!OPENTYPES.includes(q.type));
const vraagfamilie=q=>q.familie||q.templateId||q.id;
const pastBijInstelling=(q,st)=>forKeuze(q,st)&&forSoort(q,st.soort)&&matchFilter(q,st.filter);
const beschikbareVragen=(bank,st)=>bank.vragen.filter(q=>st.lds.includes(q.ld)&&pastBijInstelling(q,st));
const aantalFamilies=vragen=>new Set(vragen.map(vraagfamilie)).size;
function pickQuestions(bank,st){
  const vragen=beschikbareVragen(bank,st);
  const aantal=aantalFamilies(vragen), want=Math.min(st.n||aantal,aantal);
  const rekenDoelen=new Set(bank.leerdoelen.filter(l=>l.rekenminimum??bank.rekenminimum).map(l=>l.id));
  // Geef ieder beschikbaar leerdoel bij gelijke aantallen een gelijke kans.
  const doelVolgorde=new Map(shuffle([...new Set(vragen.map(q=>q.ld))]).map((ld,i)=>[ld,i]));
  const pool=shuffle(vragen).map(q=>({q,familie:vraagfamilie(q),reken:rekenDoelen.has(q.ld)&&isReken(q)}));
  pool.sort((a,b)=>doelVolgorde.get(a.q.ld)-doelVolgorde.get(b.q.ld));
  const rekenFamilies=new Set(pool.filter(k=>k.reken).map(k=>k.familie));
  let nodig=Math.min(want,rekenFamilies.size,Math.max(2,Math.round(want*.2)));
  const out=[], gebruikt=new Set(), perDoel=new Map();
  while(out.length<want){
    let beste, laagste=Infinity;
    for(const kandidaat of pool){
      const {q,familie,reken}=kandidaat;
      if(gebruikt.has(familie)) continue;
      // Bewaar genoeg plaatsen en families voor de ingestelde rekenreserve.
      if(nodig&&!reken&&(want-out.length===nodig||
        (rekenFamilies.size===nodig&&rekenFamilies.has(familie)))) continue;
      const aantalDoel=perDoel.get(q.ld)||0;
      if(aantalDoel<laagste||(aantalDoel===laagste&&nodig&&reken&&!beste.reken)){
        beste=kandidaat;
        laagste=aantalDoel;
      }
    }
    out.push(beste.q);
    gebruikt.add(beste.familie);
    perDoel.set(beste.q.ld,laagste+1);
    rekenFamilies.delete(beste.familie);
    if(beste.reken&&nodig) nodig--;
  }
  // volgorde van de leerdoelen aanhouden, zoals in een echte toets
  const ldOrder=bank.leerdoelen.map(l=>l.id); out.sort((a,b)=>ldOrder.indexOf(a.ld)-ldOrder.indexOf(b.ld));
  // vragen met hetzelfde informatieblok (groep) bij elkaar, in de volgorde van de bank
  const res=[], seen=new Set(), pos=q=>bank.vragen.indexOf(q);
  out.forEach(q=>{ if(seen.has(q)) return; if(q.groep){ out.filter(x=>x.groep===q.groep).sort((a,b)=>pos(a)-pos(b)).forEach(x=>{ seen.add(x); res.push(x); }); } else { seen.add(q); res.push(q); } });
  return res; }
const maxP=q=>q.p||1;

/* ============================================================ STARTSCHERM */
// Zoals bij Zo leer je dit kan kader de onderbouwvragen van gemengde
// techniekbanken gebruiken. TL en mbo zijn geen vervanging voor kader.
function filterNiveau(bank, keuze){
  const niveaus=bank.niveaus||[];
  if(niveaus.includes(keuze)) return keuze;
  if(keuze==='vmbo-kgt' && bank.vak==='techniek' && niveaus.includes('hbo') && niveaus.includes('vmbo-bk')) return 'vmbo-bk';
  return '';
}
function renderHome(){ if(TOETSLAB.ruimInvoerOp)TOETSLAB.ruimInvoerOp(); CUR=null; setVak(SEL.vak);
  const B=TOETSLAB.banken, vakken=[...new Set(B.map(b=>b.vak))], jaren=[...new Set(B.flatMap(b=>b.jaren||[]))].sort(), nivs=NIVEAUS.filter(([k])=>B.some(b=>(b.niveaus||[]).includes(k)));
  const match=B.filter(b=>(!SEL.vak||b.vak===SEL.vak)&&(!SEL.jaar||(b.jaren||[]).includes(SEL.jaar))&&(!SEL.niv||filterNiveau(b,SEL.niv)));
  const seg=(id,opts,cur)=>`<div class="ol-seg" id="${id}" role="group">${opts.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${String(v)===String(cur)}">${t}</button>`).join('')}</div>`;
  view.innerHTML=`<section class="ol-card"><h2 class="ol-h2">Kies je toets</h2>
    <div class="filters"><div><span class="ol-label">Vak</span>${seg('fvak',[['','alle'],...vakken.map(v=>[v,VAKKEN[v]||v])],SEL.vak)}</div>
    <div><span class="ol-label">Leerjaar</span>${seg('fjaar',[[0,'alle'],...jaren.map(j=>[j,j])],SEL.jaar)}</div>
    <div><span class="ol-label">Niveau</span>${seg('fniv',[['','alle'],...nivs],SEL.niv)}</div></div></section>
   <div class="toetsgrid">${match.length?match.map(b=>{ const H=loadJ('toetslab-hist-'+b.id,[]), last=H[H.length-1];
     return `<article class="ol-card toetskaart" style="--kv:var(--vak-${b.vak})"><div class="tk-vak">${VAKKEN[b.vak]||b.vak}${(b.jaren||[]).length?' · leerjaar '+b.jaren.join(' en '):''}</div><h3 class="ol-h2">${esc(b.titel)}</h3>
       <p class="ol-muted" style="margin:0">${esc(b.omschrijving||'')}</p><div class="tk-niv">${(b.niveaus||[]).map(n=>`<span>${esc(niveauNaam(b,n))}</span>`).join('')}</div>
       ${last?`<p class="small" style="margin:0">Laatst: <b>${nl(last.cijfer)}</b> (${Math.round(last.pct)}%) · ${H.length}× gemaakt</p>`:''}
       <div class="ol-row"><button class="ol-btn" type="button" data-open="${b.id}">Open</button></div></article>`; }).join(''):'<p class="ol-muted">Geen toetsen voor deze keuze. Kies “alle” bij een van de filters.</p>'}</div>
   <p class="ol-muted small">Je antwoorden en scores blijven alleen in deze browser. Er wordt niets opgestuurd.</p>`;
  const wire=(id,key,cast)=>view.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{ SEL[key]=cast(b.dataset.v); saveJ('toetslab-keuze',SEL); renderHome(); });
  wire('fvak','vak',String); wire('fjaar','jaar',Number); wire('fniv','niv',String);
  view.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>renderToets(b.dataset.open,SEL.niv));
}

/* ============================================================ TOETSPAGINA (instellen) */
function renderToets(id,filter,doelen){ if(TOETSLAB.ruimInvoerOp)TOETSLAB.ruimInvoerOp(); const b=TOETSLAB.banken.find(x=>x.id===id); if(!b) return renderHome(); setVak(b.vak);
  const pref=loadJ('toetslab-pref-'+id,{}); const gekozen=filterNiveau(b,filter);
  const niv=gekozen|| (b.niveaus.includes(pref.niv)?pref.niv:b.niveaus[0]);
  if(gekozen && gekozen!==pref.niv) delete pref.lds;
  const st={niv,mode:pref.mode||'oefen',n:[0,10,15,25].includes(pref.n)?pref.n:15,soort:pref.soort||'alle',wordAntw:pref.wordAntw!==false,lds:pref.lds&&pref.lds.length?pref.lds:b.leerdoelen.map(l=>l.id),denk:heeftDenk(b)&&DENK[pref.denk]?pref.denk:''};
  if(b.generatief||b.jaarKeuze){
    st.jaar=b.jaren.includes(SEL.jaar)?SEL.jaar:(b.jaren.includes(pref.jaar)?pref.jaar:0);
    if(b.generatief) st.moeilijkheid=[1,2,3].includes(pref.moeilijkheid)?pref.moeilijkheid:0;
  }
  /* link vanuit een lab: alleen de leerdoelen van dat lab staan aan */
  const vooraf=(doelen||[]).filter(x=>b.leerdoelen.some(l=>l.id===x)); if(vooraf.length) st.lds=vooraf;
  const H=loadJ('toetslab-hist-'+id,[]);
  const draw=()=>{ const lds=b.leerdoelen.filter(l=>b.vragen.some(q=>q.ld===l.id&&pastBijInstelling(q,st)));
    const avail=aantalFamilies(beschikbareVragen(b,st));
    const aanbod=avail
      ? (avail<st.n?`Je toets krijgt ${avail} van de ${st.n} gevraagde vragen.`:`${avail} ${avail===1?'vraag':'verschillende vragen'} beschikbaar.`)
      : (st.lds.length?'Geen vragen voor deze keuze. Pas je keuze aan.':'Kies een leerdoel om te starten.');
    view.innerHTML=`<nav class="crumbs"><button class="linkbtn" type="button" id="home">← Alle toetsen</button></nav>
    <section class="ol-card"><div class="tk-vak">${VAKKEN[b.vak]||b.vak}${(b.jaren||[]).length?' · leerjaar '+b.jaren.join(' en '):''}</div><h2 class="ol-title" style="font-size:1.6rem">${esc(b.titel)}</h2>
      <div><span class="ol-label">Niveau</span><div class="ol-seg" id="tniv">${b.niveaus.map(n=>`<button type="button" data-v="${n}" aria-pressed="${n===st.niv}">${esc(niveauNaam(b,n))}</button>`).join('')}</div></div>
      ${b.generatief||b.jaarKeuze?`<div><span class="ol-label">Leerjaar</span><div class="ol-seg" id="tjaar">${[[0,'alle'],...b.jaren.map(j=>[j,j])].map(([j,t])=>`<button type="button" data-v="${j}" aria-pressed="${j===st.jaar}">${t}</button>`).join('')}</div></div>`:''}
      ${b.generatief?`<div><span class="ol-label">Moeilijkheid</span><div class="ol-seg" id="tmoeilijk">${[[0,'gemengd'],[1,'1 · basis'],[2,'2 · oefenen'],[3,'3 · uitdaging']].map(([m,t])=>`<button type="button" data-v="${m}" aria-pressed="${m===st.moeilijkheid}">${t}</button>`).join('')}</div></div>`:''}
      <div><span class="ol-label">Soort</span><div class="ol-seg" id="tmode"><button type="button" data-v="oefen" aria-pressed="${st.mode==='oefen'}">Oefentoets: na elke vraag nakijken</button><button type="button" data-v="toets" aria-pressed="${st.mode==='toets'}">Toets: alles aan het eind nakijken</button></div></div>
      <div><span class="ol-label">Vragen</span><div class="ol-seg" id="tsoort"><button type="button" data-v="alle" aria-pressed="${st.soort==='alle'}">open en gesloten</button><button type="button" data-v="gesloten" aria-pressed="${st.soort==='gesloten'}">alleen gesloten (kiezen)</button><button type="button" data-v="open" aria-pressed="${st.soort==='open'}">alleen open (schrijven en rekenen)</button></div></div>
      ${heeftDenk(b)?`<div><span class="ol-label">Weten, toepassen of inzicht</span><div class="ol-seg" id="tdenk">${[['','gemengd'],...Object.entries(DENK)].map(([k,t])=>{ const n=k?aantalFamilies(beschikbareVragen(b,{...st,denk:k})):1; return `<button type="button" data-v="${k}" aria-pressed="${k===st.denk}" ${n||k===st.denk?'':'disabled'}>${k?`${t} (${n})`:t}</button>`; }).join('')}</div>
        <p class="ol-muted small">Weten: het antwoord staat in de uitleg. Toepassen: je gebruikt wat je weet, bijvoorbeeld in een som. Inzicht: je bedenkt zelf het verband.</p></div>`:''}
      <div><span class="ol-label">Aantal vragen</span><div class="ol-seg" id="tn">${[10,15,25,0].map(n=>`<button type="button" data-v="${n}" aria-pressed="${n===st.n}">${n||'alle ('+avail+')'}</button>`).join('')}</div></div>
      <fieldset class="ldset"><legend class="ol-label">Wat wil je oefenen?</legend>
        <div class="ol-row" style="margin-bottom:6px"><button class="linkbtn" type="button" id="ldall">alles aan</button><button class="linkbtn" type="button" id="ldnone">alles uit</button></div>
        ${lds.map(l=>`<label class="ol-check"><input type="checkbox" data-ld="${l.id}" ${st.lds.includes(l.id)?'checked':''}><span>${esc(l.t)}</span></label>`).join('')}</fieldset>
      ${b.generatief?'<p class="ol-muted small">Bij een nieuwe toets krijgen de opgaven nieuwe gegevens.</p>':''}
      <div class="ol-row"><button class="ol-btn" type="button" id="go" aria-describedby="beschikbaar" ${avail?'':'disabled'}>Start</button><span class="ol-muted" id="beschikbaar">${aanbod}</span></div><p id="startmelding" role="status"></p>
      <div class="wordkeuze"><span class="ol-label">Liever op papier?</span>
        <label class="ol-check"><input type="checkbox" id="wordantw" ${st.wordAntw?'checked':''}><span>Antwoorden en uitleg achteraan</span></label>
        <div class="ol-row"><button class="ol-btn-ghost" type="button" id="word" ${avail?'':'disabled'}>Download in Word</button><span class="ol-muted" id="wordmelding" role="status"></span></div></div></section>
    ${H.length?`<section class="ol-card"><h3 class="ol-h2">Eerdere pogingen</h3><div class="hist">${H.slice(-8).map(h=>`<div title="${esc(h.datum)}"><i style="height:${Math.max(4,h.pct)}%"></i><span>${nl(h.cijfer)}</span></div>`).join('')}</div><button class="linkbtn" type="button" id="wis">Wis mijn scores van deze toets</button></section>`:''}`;
    $('#home').onclick=renderHome;
    const seg=(id,key,cast)=>view.querySelectorAll('#'+id+' button').forEach(x=>x.onclick=()=>{ st[key]=cast(x.dataset.v); if(key==='niv') st.lds=b.leerdoelen.map(l=>l.id); draw(); });
    seg('tniv','niv',String); seg('tmode','mode',String); seg('tn','n',Number); seg('tsoort','soort',String); seg('tdenk','denk',String);
    if(b.generatief||b.jaarKeuze) seg('tjaar','jaar',Number);
    if(b.generatief) seg('tmoeilijk','moeilijkheid',Number);
    view.querySelectorAll('[data-ld]').forEach(c=>c.onchange=()=>{ st.lds=[...view.querySelectorAll('[data-ld]:checked')].map(x=>x.dataset.ld); draw(); });
    $('#ldall').onclick=()=>{ st.lds=b.leerdoelen.map(l=>l.id); draw(); }; $('#ldnone').onclick=()=>{ st.lds=[]; draw(); };
    if($('#wis')) $('#wis').onclick=()=>{ saveJ('toetslab-hist-'+id,[]); renderToets(id); };
    $('#wordantw').onchange=e=>{ st.wordAntw=e.target.checked; saveJ('toetslab-pref-'+id,st); };
    $('#word').onclick=async()=>{ const knop=$('#word'), meld=t=>{ if(knop.isConnected) $('#wordmelding').textContent=t; };
      saveJ('toetslab-pref-'+id,st); knop.disabled=true; meld('Je toets wordt gemaakt …');
      try { const w=await maakWord(b,Object.assign({},st,{lds:st.lds.slice()}),st.wordAntw); window.ToetslabWord.download(w);
        meld(w.beeldfouten?'Je toets is gedownload. Niet elke afbeelding kon mee; daar staat nu een beschrijving.':'Je toets is gedownload. Klik nog een keer voor een nieuwe versie.'); }
      catch(e){ console.error(e); meld('Het Word-bestand kon niet worden gemaakt. Probeer het opnieuw.'); }
      knop.disabled=false; };
    $('#go').onclick=()=>{ saveJ('toetslab-pref-'+id,st); startToets(b,st); }; };
  draw(); window.scrollTo({top:0});
}

/* ============================================================ VRAGEN MAKEN */
const maakInstanties=qs=>qs.map(q=>prepare(q.genereer?genereerVraag(q,Math.floor(Math.random()*4294967296)):q));
/* Dezelfde keuze als Word-bestand. word.js wordt pas geladen als iemand erop klikt. */
let wordLaden=null;
const laadWord=()=>window.ToetslabWord?Promise.resolve():(wordLaden??=new Promise((ok,fout)=>{ const s=document.createElement('script'); s.src='word.js'; s.onload=ok; s.onerror=()=>{ wordLaden=null; s.remove(); fout(Error('word.js niet geladen')); }; document.head.append(s); }));
function maakWord(b,st,antwoorden){
  return wordVan({bank:b,vak:VAKKEN[b.vak]||b.vak,niveau:niveauNaam(b,st.niv),vragen:maakInstanties(pickQuestions(b,st)).map(q=>metDenk(b,q)),antwoorden});
}
/* het woord dat in Word achter de punten staat */
const metDenk=(b,q)=>heeftDenk(b)?{...q,denk:DENK[denkOf(q)]}:q;
async function wordVan(gegevens){
  await laadWord();
  const A=window.ToetslabAlgebra, K=window.ToetslabKrachten;
  return window.ToetslabWord.maak({...gegevens,denk:q=>q.denk||'',maxP,isReken,figHTML,goodAnswer,
    breuk:x=>A.fmt(A.number(String(x))),
    leegWerkvlak:q=>(q.type==='grafiek'?A.plot(q.grenzen,{labelX:q.variabele,labelY:q.labelY||'y'}):K.plot(q)).slice(4)});
}
function startToets(b,st){
  const qs=pickQuestions(b,st);
  if(!qs.length){ renderToets(b.id); $('#startmelding').textContent='Geen vragen voor deze keuze. Pas je keuze aan.'; return; }
  let instanties;
  try { instanties=maakInstanties(qs); }
  catch(e){ console.error(e); renderToets(b.id); $('#startmelding').textContent='Deze toets kon niet worden gestart. Probeer het opnieuw of kies andere onderwerpen.'; return; }
  CUR={b,st,qs:instanties,i:0,ans:{},res:{},done:false,tegels:st.soort==='gesloten'};
  renderQ();
}
/* door elkaar zetten van keuzes, maar onthouden wat goed is */
function prepare(q){ const Q=Object.assign({},q);
  if(q.type==='mc'||q.type==='mm'){ const idx=shuffle(q.opts.map((_,i)=>i)); if(q.vast) idx.sort((a,b)=>a-b); Q._ord=idx; }
  if(q.type==='koppel'){ Q._right=shuffle([...new Set(q.paren.map(p=>p[1]).concat(q.extra||[]))]); }
  if(q.type==='volgorde'){ let o; do{ o=shuffle(q.items.map((_,i)=>i)); } while(o.every((v,i)=>v===i)&&q.items.length>1); Q._ord=o; }
  return Q; }

function renderQ(){ if(TOETSLAB.ruimInvoerOp)TOETSLAB.ruimInvoerOp(); const C=CUR, index=C.i, q=C.qs[index], n=C.qs.length, toets=C.st.mode==='toets', L=C.b.leerdoelen.find(l=>l.id===q.ld);
  const done=C.res[C.i]!=null&&!toets;
  view.innerHTML=`<nav class="crumbs"><button class="linkbtn" type="button" id="stop">← Stoppen</button><span class="ol-muted">${esc(C.b.titel)}${C.st.titel?' · gericht oefenen':''} · vraag ${C.i+1} van ${n}</span></nav>
   <div class="voortgang" aria-hidden="true">${C.qs.map((_,k)=>`<i class="${k===C.i?'nu':''} ${C.res[k]!=null&&!toets?(C.res[k].pt>=maxP(C.qs[k])?'goed':C.res[k].pt>0?'half':'fout'):(C.ans[k]!=null?'gedaan':'')}"></i>`).join('')}</div>
   <section class="ol-card vraag"><div class="qhead"><span class="ol-muted small">${esc(L?L.t:'')}${q.templateId?` · moeilijkheid ${q.moeilijkheid} · ${q.rtti}`:''}${heeftDenk(C.b)?' · '+DENK[denkOf(q)]:''}</span><span class="punten">${maxP(q)} ${maxP(q)===1?'punt':'punten'}</span></div>
    ${q.ctx?`<div class="ctx">${q.ctx}</div>`:''}${q.fig?`<div class="figwrap">${figHTML(q.fig)}</div>`:''}<div class="q">${q.q}</div>
    <div id="inv"></div><div id="fb"></div>
    <div class="ol-row knoppen" id="knoppen"></div></section>`;
  $('#stop').onclick=()=>{ if(confirm2()) renderToets(C.b.id); };
  RENDER[q.type](q,$('#inv'),C.ans[C.i],v=>{ C.ans[index]=v; },done);
  const K=$('#knoppen'), last=C.i===n-1;
  if(toets){
    K.innerHTML=`${C.i>0?'<button class="ol-btn-ghost" type="button" id="prev">← Vorige</button>':''}<button class="ol-btn" type="button" id="next">${last?'Inleveren':'Volgende →'}</button>`;
    if($('#prev')) $('#prev').onclick=()=>{ collect(); C.i--; renderQ(); };
    $('#next').onclick=()=>{ collect(); if(last){ const open=C.qs.filter((_,k)=>C.ans[k]==null).length; if(open&&!confirmLeeg(open)) return; finish(); } else { C.i++; renderQ(); } };
  } else if(done){ showFb(q,C.res[C.i]); K.innerHTML=`<button class="ol-btn" type="button" id="next">${last?'Bekijk je resultaat':'Volgende vraag →'}</button>`; $('#next').onclick=()=>{ if(last) finish(); else { C.i++; renderQ(); } }; }
  else { K.innerHTML=`<button class="ol-btn" type="button" id="chk">${q.type==='open'?'Bekijk het antwoordmodel':'Controleer'}</button>${q.hint?'<button class="ol-btn-ghost" type="button" id="hint">Hint</button>':''}<button class="ol-btn-ghost" type="button" id="skip">Sla over</button>`;
    $('#chk').onclick=()=>{ collect(); if(q.type!=='open'&&C.ans[C.i]==null){ setFb('hint','!','Nog geen antwoord','Vul eerst iets in of kies een antwoord.'); return; } check(); };
    if($('#hint')) $('#hint').onclick=()=>setFb('hint','!','Hint',q.hint);
    $('#skip').onclick=()=>{ C.res[C.i]={pt:0,skip:true}; if(last) finish(); else { C.i++; renderQ(); } }; }
  window.scrollTo({top:0,behavior:'smooth'});
}
let armed=0; function confirm2(){ if(Date.now()-armed<4000) return true; armed=Date.now(); $('#stop').textContent='Klik nog een keer om te stoppen'; return false; }
let armedL=0; function confirmLeeg(n){ if(Date.now()-armedL<5000) return true; armedL=Date.now(); setFb('hint','!',`${n} ${n===1?'vraag is':'vragen zijn'} nog leeg`,'Klik nog een keer op Inleveren als je toch wilt inleveren.'); return false; }
function collect(){ const q=CUR.qs[CUR.i]; const v=COLLECT[q.type]?COLLECT[q.type]():undefined; if(v!==undefined) CUR.ans[CUR.i]=v; }
function setFb(kind,icon,title,txt){ $('#fb').innerHTML=`<div class="ol-feedback is-${kind}"><span class="ol-fb-icon">${icon}</span><p><b>${title}</b>${txt?' '+txt:''}</p></div>`; }
function check(){ const C=CUR,q=C.qs[C.i]; if(q.type==='open'){ renderOpenScore(q); return; } C.res[C.i]=score(q,C.ans[C.i]); renderQ(); }
function showFb(q,r){ const full=r.pt>=maxP(q);
  if(r.skip) return setFb('fout','✗','Overgeslagen.',`Het goede antwoord: ${goodAnswer(q)}. ${q.uitleg||''}`);
  setFb(full?'goed':r.pt>0?'hint':'fout',full?'✓':r.pt>0?'½':'✗',full?'Goed!':r.pt>0?`Deels goed (${nl(r.pt)} van ${maxP(q)}).`:'Niet goed.',`${full?'':'Het goede antwoord: '+goodAnswer(q)+'. '}${r.msg?r.msg+' ':''}${q.uitleg||''}`); }

/* ============================================================ VRAAGSOORTEN */
const RENDER={}, COLLECT={}, SCORE={};
/* meerkeuze: opts, a = index */
RENDER.mc=(q,el,v,set,done)=>{ el.innerHTML=`<div class="keuzes">${q._ord.map(i=>`<button type="button" class="keuze" data-i="${i}" aria-pressed="${v===i}" ${done?'disabled':''}>${q.opts[i]}</button>`).join('')}</div>`;
  el.querySelectorAll('.keuze').forEach(b=>b.onclick=()=>{ el.querySelectorAll('.keuze').forEach(x=>x.setAttribute('aria-pressed',x===b)); set(+b.dataset.i); });
  if(done) el.querySelectorAll('.keuze').forEach(b=>{ const i=+b.dataset.i; if(i===q.a) b.classList.add('ok'); else if(i===v) b.classList.add('no'); }); };
SCORE.mc=(q,v)=>({pt:v===q.a?maxP(q):0,msg:v!==q.a&&q.fout&&q.fout[v]?q.fout[v]:''});
/* meer antwoorden goed: a = [indexen] */
RENDER.mm=(q,el,v,set,done)=>{ const S=new Set(v||[]); el.innerHTML=`<p class="ol-muted small" style="margin:0 0 6px">Kies ${q.a.length} antwoorden.</p><div class="keuzes">${q._ord.map(i=>`<button type="button" class="keuze vink" data-i="${i}" aria-pressed="${S.has(i)}" ${done?'disabled':''}>${q.opts[i]}</button>`).join('')}</div>`;
  el.querySelectorAll('.keuze').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; S.has(i)?S.delete(i):S.add(i); b.setAttribute('aria-pressed',S.has(i)); set(S.size?[...S]:null); });
  if(done) el.querySelectorAll('.keuze').forEach(b=>{ const i=+b.dataset.i; if(q.a.includes(i)) b.classList.add('ok'); else if(S.has(i)) b.classList.add('no'); }); };
SCORE.mm=(q,v)=>{ const S=new Set(v||[]); let g=0; q.a.forEach(i=>{ if(S.has(i)) g++; }); const wrong=[...S].filter(i=>!q.a.includes(i)).length; const pt=Math.max(0,(g-wrong))/q.a.length*maxP(q); return {pt:Math.round(pt*2)/2}; };
/* juist/onjuist per bewering: rij = [tekst, true/false] */
RENDER.jo=(q,el,v,set,done)=>{ const A=v||{}; el.innerHTML=`<div class="rijen">${q.rij.map((r,k)=>`<div class="rij"><span>${r[0]}</span><div class="ol-seg">${['juist','onjuist'].map(o=>`<button type="button" data-k="${k}" data-o="${o}" aria-pressed="${A[k]===o}" ${done?'disabled':''}>${o}</button>`).join('')}</div></div>`).join('')}</div>`;
  el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ A[b.dataset.k]=b.dataset.o; el.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b)); set(Object.keys(A).length?Object.assign({},A):null); });
  if(done) el.querySelectorAll('[data-o]').forEach(b=>{ const r=q.rij[b.dataset.k], good=(r[1]?'juist':'onjuist')===b.dataset.o; if(good) b.classList.add('ok'); else if(A[b.dataset.k]===b.dataset.o) b.classList.add('no'); }); };
SCORE.jo=(q,v)=>{ const A=v||{}; const g=q.rij.filter((r,k)=>A[k]===(r[1]?'juist':'onjuist')).length; return {pt:Math.round(g/q.rij.length*maxP(q)*2)/2}; };
/* getal: a, tol (absoluut) of rel, eenheid, fouten: [[waarde, melding]] */
RENDER.getal=(q,el,v,set,done)=>{ el.innerHTML=`<label class="getal"><input class="ol-input" id="gin" inputmode="${q.maatinvoer?'text':'decimal'}" autocomplete="off" value="${esc(v??'')}" ${done?'disabled':''} aria-label="antwoord${q.eenheid?' in '+esc(q.eenheid):''}"> <span>${q.eenheid||''}</span></label>${q.maatinvoer?`<p class="ol-muted small">Gebruik een komma of punt voor decimalen, zonder duizendtalscheiding. ${q.eenheid?'Een gelijkwaardige maat met eenheid mag ook.':'Een breuk zoals 1/2 mag ook.'}</p>`:''}`;
  const i=$('#gin'); i.oninput=()=>set(i.value.trim()?i.value:null); i.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); ($('#chk')||$('#next'))?.click(); } }; if(!done) setTimeout(()=>i.focus({preventScroll:true}),60); };
COLLECT.getal=()=>{ const i=$('#gin'); return i&&i.value.trim()?i.value:null; };
/* Alleen nieuwe vragen kiezen deze strikte maatparser; oude antwoorden houden
   hun bestaande interpretatie. Eenheden zijn een expliciete dimensietabel. */
function maatGetal(q,v){
  if(!q.maatinvoer) return num(v);
  const s=String(v??'').trim().replace(/[−–]/g,'-');
  if(s.length>120) return NaN;
  const m=/^([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+))(?:\s*\/\s*(\d+))?\s*([a-zA-Z%°²³0-9^]*)$/.exec(s);
  if(!m) return NaN;
  let x=Number(m[1].replace(',','.'));
  if(m[2]){ if(Number(m[2])===0) return NaN; x/=Number(m[2]); }
  if(m[3]){ const u=m[3].replace(/\^?2/g,'²').replace(/\^?3/g,'³');
    if(!Object.hasOwn(q.eenheidConversies||{},u)) return NaN; x*=q.eenheidConversies[u]; }
  return Number.isFinite(x)?x:NaN;
}
SCORE.getal=(q,v)=>{ const x=maatGetal(q,v); const tol=q.tol!=null?q.tol:Math.abs(q.a)*(q.rel||.02)+1e-9; const ok=Number.isFinite(x)&&Math.abs(x-q.a)<=tol;
  let msg=''; if(!ok&&Number.isFinite(x)&&q.fouten) for(const [w,m] of q.fouten) if(Math.abs(x-w)<=Math.max(tol,Math.abs(w)*.02)){ msg=m; break; } if(!Number.isFinite(x)) msg='Dat is geen getal.';
  return {pt:ok?maxP(q):0,msg}; };
/* woord: a = [goede antwoorden]; kleine typfouten mogen */
RENDER.woord=(q,el,v,set,done)=>{ el.innerHTML=`<input class="ol-input woordin" id="win" autocomplete="off" spellcheck="false" value="${esc(v??'')}" ${done?'disabled':''} aria-label="antwoord">`;
  const i=$('#win');
  if(q.exact==='taal'){
    i.maxLength=200;i.setAttribute('autocapitalize','none');
    if(q.taal)i.lang=q.taal;
    el.insertAdjacentHTML('beforeend',`<p class="ol-muted small">Accenten en spelling tellen mee. ${q.hoofdletters?'Hoofdletters tellen ook mee.':'Hoofdletters maken hier niet uit.'} Spaties aan het begin of einde maken niet uit.</p>${q.tekens?.length?`<div class="taal-tekens" role="group" aria-label="Letters met accent invoegen">${q.tekens.map(t=>`<button type="button" class="ol-btn-ghost" data-teken="${esc(t)}" ${done?'disabled':''}>${esc(t)}</button>`).join('')}</div>`:''}`);
    el.querySelectorAll('[data-teken]').forEach(b=>b.onclick=()=>{i.setRangeText(b.dataset.teken,i.selectionStart,i.selectionEnd,'end');i.dispatchEvent(new Event('input',{bubbles:true}));i.focus({preventScroll:true});});
  }
  i.oninput=()=>set(i.value.trim()?i.value:null); i.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); ($('#chk')||$('#next'))?.click(); } }; if(!done) setTimeout(()=>i.focus({preventScroll:true}),60); };
COLLECT.woord=()=>{ const i=$('#win'); return i&&i.value.trim()?i.value:null; };
/* exact:'formule' = hoofdletters tellen, geen typfouten (Co ≠ CO); exact:'naam' = geen typfouten (ijzer(II) ≠ ijzer(III)) */
const SUBN=s=>String(s||'').replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320)).replace(/[⁰¹²³⁴-⁹⁺⁻]/g,'');
const exactKey=(s,m)=>{ s=SUBN(s).replace(/[\s\-–]/g,''); return m==='formule'?s:s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); };
// Alleen taalvragen kiezen deze strikte sleutel: accenten/woordgrenzen blijven staan.
const taalKey=(s,hoofdletters)=>{const t=String(s??'').normalize('NFC').replace(/[’‘]/g,"'").trim().replace(/\s+/g,' ');return hoofdletters?t:t.toLocaleLowerCase();};
SCORE.woord=(q,v)=>{ if(q.exact==='taal'){const x=taalKey(v,q.hoofdletters);return {pt:q.a.some(a=>taalKey(a,q.hoofdletters)===x)?maxP(q):0};} if(q.exact){ const x=exactKey(v,q.exact); return {pt:q.a.some(a=>exactKey(a,q.exact)===x)?maxP(q):0}; } const x=norm(v); const ok=q.a.some(a=>{ const y=norm(a); return x===y||(y.length>=6&&lev(x,y)<=1)||(y.length>=10&&lev(x,y)<=2); }); return {pt:ok?maxP(q):0}; };
/* koppelen: paren = [[links, rechts]], extra = afleiders */
RENDER.koppel=(q,el,v,set,done)=>{ const A=v||{}; el.innerHTML=`<div class="rijen">${q.paren.map((p,k)=>`<div class="rij"><span>${p[0]}</span><select data-k="${k}" ${done?'disabled':''} aria-label="kies bij ${esc(p[0])}"><option value="">kies …</option>${q._right.map(r=>`<option ${A[k]===r?'selected':''}>${esc(r)}</option>`).join('')}</select></div>`).join('')}</div>`;
  el.querySelectorAll('select').forEach(s=>s.onchange=()=>{ A[s.dataset.k]=s.value||undefined; if(!s.value) delete A[s.dataset.k]; set(Object.keys(A).length?Object.assign({},A):null); });
  if(done) el.querySelectorAll('select').forEach(s=>{ s.classList.add(q.paren[s.dataset.k][1]===s.value?'ok':'no'); }); };
SCORE.koppel=(q,v)=>{ const A=v||{}; const g=q.paren.filter((p,k)=>A[k]===p[1]).length; return {pt:Math.round(g/q.paren.length*maxP(q)*2)/2}; };
/* volgorde: items in de goede volgorde */
RENDER.volgorde=(q,el,v,set,done)=>{
  const o=v||q._ord.slice();
  const verplaats=(k,delta)=>{
    const doel=k+delta;
    [o[k],o[doel]]=[o[doel],o[k]];
    set(o.slice());
    draw();
    const richting=doel===0?'d':doel===o.length-1?'u':delta<0?'u':'d';
    el.querySelector(`[data-${richting}="${doel}"]`).focus();
  };
  const draw=()=>{
    el.innerHTML=`<ol class="volg">${o.map((i,k)=>`<li class="${done?(i===k?'ok':'no'):''}"><span>${q.items[i]}</span>${done?'':`<span class="pijlen"><button type="button" class="ol-btn-ghost" data-u="${k}" ${k===0?'disabled':''} aria-label="Stap ${k+1} omhoog">↑</button><button type="button" class="ol-btn-ghost" data-d="${k}" ${k===o.length-1?'disabled':''} aria-label="Stap ${k+1} omlaag">↓</button></span>`}</li>`).join('')}</ol>`;
    el.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>verplaats(+b.dataset.u,-1));
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>verplaats(+b.dataset.d,1));
  };
  draw();
  if(!v) set(o.slice());
};
SCORE.volgorde=(q,v)=>{ const o=Array.isArray(v)?v:[]; if(o.length!==q.items.length||new Set(o).size!==o.length||o.some(i=>!Number.isInteger(i)||i<0||i>=q.items.length)) return {pt:0}; const g=o.filter((i,k)=>i===k).length; return {pt:g===o.length?maxP(q):Math.round(g/o.length*maxP(q)*2)/2*(o.length>2?1:0)}; };
/* open vraag: model = antwoordmodel, punten = [[omschrijving, punten]] — de leerling kijkt zelf na */
RENDER.open=(q,el,v,set,done)=>{ el.innerHTML=`<textarea class="ol-input open" id="oin" rows="4" ${done?'disabled':''} aria-label="jouw antwoord">${esc(v??'')}</textarea>`; const t=$('#oin'); t.oninput=()=>set(t.value.trim()?t.value:null); };
COLLECT.open=()=>{ const t=$('#oin'); return t&&t.value.trim()?t.value:null; };
function renderOpenScore(q,toetsK){ const C=CUR; const K=toetsK!=null?toetsK:C.i; const box=toetsK!=null?document.querySelector(`#nk-${K}`):$('#fb');
  box.innerHTML=`<div class="ol-feedback is-info"><span class="ol-fb-icon">i</span><div><p><b>Antwoordmodel</b></p><p>${q.model}</p>
    <p style="margin-top:8px"><b>Kijk jezelf na:</b> vink aan wat in jouw antwoord staat.</p>${q.punten.map((p,k)=>`<label class="ol-check"><input type="checkbox" data-pp="${k}"><span>${p[0]} <i class="ol-muted">(${p[1]}p)</i></span></label>`).join('')}
    <div class="ol-row"><button class="ol-btn" type="button" id="oke-${K}">Klaar met nakijken</button></div></div></div>`;
  if(toetsK==null){ $('#chk').remove(); $('#skip')?.remove(); $('#hint')?.remove(); $('#oin').disabled=true; }
  $(`#oke-${K}`).onclick=()=>{ const pt=[...box.querySelectorAll('[data-pp]:checked')].reduce((s,x)=>s+q.punten[x.dataset.pp][1],0); C.res[K]={pt:Math.min(pt,maxP(q)),self:true};
    if(toetsK!=null){ box.innerHTML=`<div class="ol-feedback is-${pt>=maxP(q)?'goed':pt>0?'hint':'fout'}"><span class="ol-fb-icon">${pt>=maxP(q)?'✓':pt>0?'½':'✗'}</span><p><b>Zelf nagekeken: ${nl(Math.min(pt,maxP(q)))} van ${maxP(q)}.</b></p></div>`; updateTotal(); }
    else renderQ(); }; }

/* ============================================================ BEREKENING: formule, invullen, uitkomst
   formule:[[tokens]] (eerste = standaard), extra:[afleider-tegels], vars:{naam:waarde}, doel, a, tol, eenheid, eenheden, afl:[getallen]
   Leerlingen bouwen de formule met tegels, vullen de getallen in en geven de uitkomst met eenheid.
   Met tegels (makkelijker): ook de getallen en de uitkomst kies je uit tegels. */
const fmtN=x=>typeof x==='number'?String(+x.toPrecision(6)).replace('.',','):String(x);
function berekDelen(q){ const p=q.p||3; return p>=3?[p/3,p/3,p/3]:[p/2,0,p/2]; }
RENDER.bereken=(q,el,v,set,done)=>{
  const st=Object.assign({f:[],in:{},a:'',e:'',tegels:CUR.tegels},v||{}); if(st.tegels==null) st.tegels=CUR.tegels;
  const F=q.formule[0], slots=F.filter(t=>t in q.vars), save=()=>set(Object.assign({},st,{f:st.f.slice(),in:Object.assign({},st.in)}));
  if(!q._tf) q._tf=shuffle([...new Set(F.concat(q.extra||[]))]);
  if(!q._tn) q._tn=shuffle([...new Set(Object.values(q.vars).concat(q.afl||[]))].map(fmtN));
  if(!q._ta){ const c=[q.a,...(q.fouten||[]).map(f=>f[0]),q.a*10,q.a/10,q.a*100].map(x=>q.templateId?+(+x).toFixed(q.dec??6):+(+x).toPrecision(3)); q._ta=shuffle([...new Set(c)].slice(0,4)).map(fmtN); }
  const R=done?score(q,st):null;
  const draw=()=>{ const r=done?R.parts:null;
    const fSlots=F.map((_,k)=>`<button type="button" class="slot ${st.f[k]?'vol':''}" data-fs="${k}" ${done?'disabled':''} aria-label="plek ${k+1} van de formule">${st.f[k]?esc(st.f[k]):'&nbsp;'}</button>`).join('');
    const fTiles=q._tf.map((t,i)=>`<button type="button" class="tegel" draggable="true" data-ft="${i}" ${done?'disabled':''}>${esc(t)}</button>`).join('');
    const inv=F.map(t=>t in q.vars?(st.tegels?`<button type="button" class="slot getal ${st.in[t]?'vol':''}" data-is="${esc(t)}" ${done?'disabled':''} aria-label="getal voor ${esc(t)}">${st.in[t]?esc(st.in[t]):'&nbsp;'}</button>`
        :`<input class="ol-input invul" data-iv="${esc(t)}" inputmode="decimal" autocomplete="off" value="${esc(st.in[t]||'')}" ${done?'disabled':''} aria-label="getal voor ${esc(t)}" size="6">`):`<span class="tok">${esc(t)}</span>`).join(' ');
    el.innerHTML=`<div class="bereken">
      <div class="bstap ${r?(r[0]?'ok':'no'):''}"><div class="bkop"><span class="bnr">1</span> Schrijf de formule op <span class="ol-muted small">(klik of sleep de stukjes)</span></div>
        <div class="slots" data-zone="f">${fSlots}</div>${done?'':`<div class="tegels">${fTiles}</div>`}</div>
      <div class="bstap ${r?(r[1]?'ok':'no'):''}"><div class="bkop"><span class="bnr">2</span> Vul de getallen in</div><div class="invulrij">${inv}</div>
        ${st.tegels&&!done?`<div class="tegels">${q._tn.map((t,i)=>`<button type="button" class="tegel" draggable="true" data-nt="${i}">${esc(t)}</button>`).join('')}</div>`:''}</div>
      <div class="bstap ${r?(r[2]?'ok':'no'):''}"><div class="bkop"><span class="bnr">3</span> Reken uit en geef de eenheid</div>
        <div class="ol-row"><span class="tok">${esc(q.doel)} =</span>${st.tegels?`<span class="ol-seg" id="bopt">${q._ta.map(t=>`<button type="button" data-ba="${esc(t)}" aria-pressed="${st.a===t}" ${done?'disabled':''}>${esc(t)}</button>`).join('')}</span>`
          :`<input class="ol-input" id="ba" inputmode="decimal" autocomplete="off" value="${esc(st.a)}" ${done?'disabled':''} aria-label="uitkomst" style="width:7em">`}
          <select id="be" ${done?'disabled':''} aria-label="eenheid"><option value="">eenheid …</option>${(q.eenheden||[q.eenheid]).map(e=>`<option ${st.e===e?'selected':''}>${esc(e)}</option>`).join('')}</select></div></div>
      ${done?'':`<button type="button" class="linkbtn" id="bmode">${st.tegels?'Liever zelf typen':'Makkelijker: met tegels'}</button>`}</div>`;
    if(done) return;
    const putF=t=>{ for(let k=0;k<F.length;k++) if(!st.f[k]){ st.f[k]=t; save(); draw(); return; } };
    el.querySelectorAll('[data-ft]').forEach(b=>{ b.onclick=()=>putF(q._tf[b.dataset.ft]); b.ondragstart=e=>e.dataTransfer.setData('text/plain','f:'+b.dataset.ft); });
    el.querySelectorAll('[data-fs]').forEach(b=>{ b.onclick=()=>{ st.f[b.dataset.fs]=undefined; save(); draw(); };
      b.ondragover=e=>e.preventDefault(); b.ondrop=e=>{ e.preventDefault(); const d=e.dataTransfer.getData('text/plain'); if(d.startsWith('f:')){ st.f[b.dataset.fs]=q._tf[d.slice(2)]; save(); draw(); } }; });
    const putN=t=>{ const k=slots.find(x=>!st.in[x]); if(k){ st.in[k]=t; save(); draw(); } };
    el.querySelectorAll('[data-nt]').forEach(b=>{ b.onclick=()=>putN(q._tn[b.dataset.nt]); b.ondragstart=e=>e.dataTransfer.setData('text/plain','n:'+b.dataset.nt); });
    el.querySelectorAll('[data-is]').forEach(b=>{ b.onclick=()=>{ delete st.in[b.dataset.is]; save(); draw(); };
      b.ondragover=e=>e.preventDefault(); b.ondrop=e=>{ e.preventDefault(); const d=e.dataTransfer.getData('text/plain'); if(d.startsWith('n:')){ st.in[b.dataset.is]=q._tn[d.slice(2)]; save(); draw(); } }; });
    el.querySelectorAll('[data-iv]').forEach(i=>i.oninput=()=>{ st.in[i.dataset.iv]=i.value;
      if(q.templateId) el.querySelectorAll('[data-iv]').forEach(other=>{if(other!==i&&other.dataset.iv===i.dataset.iv)other.value=i.value;});
      save(); });
    el.querySelectorAll('[data-ba]').forEach(b=>b.onclick=()=>{ st.a=b.dataset.ba; save(); draw(); });
    const ba=el.querySelector('#ba'); if(ba) ba.oninput=()=>{ st.a=ba.value; save(); };
    el.querySelector('#be').onchange=e=>{ st.e=e.target.value; save(); };
    el.querySelector('#bmode').onclick=()=>{ st.tegels=!st.tegels; CUR.tegels=st.tegels; st.in={}; st.a=''; save(); draw(); }; };
  draw(); if(!v) save(); };
/* formule vergelijken: omgedraaid (m : V = ρ) en verwisselde factoren of termen (V × ρ) zijn ook goed */
const OPS=['×',':','+','−'];
function zijKey(t){ if(!t.length||t.length%2===0) return null;
  for(let k=0;k<t.length;k++){ const isOp=OPS.includes(t[k])||t[k]==='='; if((k%2===1)!==isOp) return null; }
  const ops=t.filter((_,k)=>k%2), keer=ops.every(o=>o==='×'||o===':'), plus=ops.every(o=>o==='+'||o==='−');
  if(!keer&&!plus) return 'X|'+t.join(' ');
  const items=t.filter((_,k)=>k%2===0).map((x,k)=>(k===0?(keer?'×':'+'):ops[k-1])+x); return items.sort().join('|'); }
function formuleKey(t){ t=Array.from(t||[]); const i=t.indexOf('='); if(i<0||t.indexOf('=',i+1)>=0||t.some(x=>x==null)) return null; const L=zijKey(t.slice(0,i)), R=zijKey(t.slice(i+1)); return L&&R?[L,R]:null; }
function formuleGoed(q,f){ if(q.templateId&&q.geometrie) return window.ToetslabMeetkunde.formuleGoed(q,f);
  const s=formuleKey(f); if(!s) return false;
  return q.formule.some(g=>{ const k=formuleKey(g); return k&&((s[0]===k[0]&&s[1]===k[1])||(s[0]===k[1]&&s[1]===k[0])); }); }
SCORE.bereken=(q,v)=>{ const st=v||{}; const F=formuleGoed(q,st.f||[]);
  const near=(x,w)=>Number.isFinite(x)&&Math.abs(x-w)<=(q.templateId?1e-9:Math.abs(w)*.011+1e-9);
  const I=Object.entries(q.vars).every(([k,w])=>near(num(st.in&&st.in[k]),w));
  const factor=q.templateId?q.eenheidConversies?.[st.e]:undefined;
  const x=num(st.a)*(factor??1), tol=q.tol!=null?q.tol:Math.abs(q.a)*(q.rel||.02)+1e-9, getalGoed=Number.isFinite(x)&&Math.abs(x-q.a)<=tol, A=getalGoed&&(!q.eenheid||st.e===q.eenheid||Number.isFinite(factor));
  const W=berekDelen(q), pt=Math.round(((F?W[0]:0)+(I?W[1]:0)+(A?W[2]:0))*2)/2;
  const msg=[]; let atag=null; if(!F) msg.push('De formule klopt niet.'); if(!I) msg.push('De ingevulde getallen kloppen niet.');
  if(!A){ if(getalGoed){ msg.push('De eenheid klopt niet.'); atag='eenheid'; } else { let m='De uitkomst klopt niet.'; atag='rekenen'; if(Number.isFinite(x)&&q.fouten) for(const f of q.fouten) if(Math.abs(x-f[0])<=Math.max(tol,Math.abs(f[0])*.02)){ m=f[1]; if(f[2]) atag=f[2]; break; } msg.push(m); } }
  return {pt,parts:[F,I,A],atag,msg:msg.join(' ')}; };
const berekTekst=q=>{ const F=q.formule[0]; return `${F.join(' ')} → ${F.map(t=>t in q.vars?fmtN(q.vars[t]):t).join(' ')} = ${fmtN(q.a)} ${q.eenheid||''}`; };

function score(q,v){ if(v==null) return {pt:0,skip:true}; return SCORE[q.type](q,v); }
/* Twee decimalen is te grof voor kleine getallen: 0,0025 km werd "0 km". Dan tonen we drie cijfers. */
function nlAntwoord(q){ const x=q.a, d=q.dec??2; if(!x||Math.abs(+x.toFixed(d)-x)<=Math.abs(x)*.005) return nl(x,d);
  if(Math.abs(x)<1e-4){ const [m,e]=x.toExponential(2).split('e'); return `${nl(+m,2)} × 10<sup>${String(+e).replace('-','−')}</sup>`; }
  return nl(+x.toPrecision(3),8); }
function goodAnswer(q){ if(TOETSLAB.vraagtypen[q.type])return TOETSLAB.vraagtypen[q.type].goed(q); switch(q.type){
  case 'bereken': return berekTekst(q);
  case 'mc': return q.opts[q.a]; case 'mm': return q.a.map(i=>q.opts[i]).join(' en ');
  case 'jo': return q.rij.map(r=>`${r[0]}: ${r[1]?'juist':'onjuist'}`).join(' · ');
  case 'getal': return `${nlAntwoord(q)} ${q.eenheid||''}`; case 'woord': return q.a[0];
  case 'koppel': return q.paren.map(p=>`${p[0]} → ${p[1]}`).join(' · '); case 'volgorde': return q.items.join(' → '); case 'open': return q.model; } return ''; }
function showAnswer(q,v){ if(v==null) return '<i>niet ingevuld</i>'; if(TOETSLAB.vraagtypen[q.type])return TOETSLAB.vraagtypen[q.type].antwoord(q,v); switch(q.type){
  case 'bereken': return `${(v.f||[]).map(t=>t||'…').join(' ')} → ${q.formule[0].map(t=>t in q.vars?(v.in&&v.in[t]||'…'):t).join(' ')} = ${esc(v.a||'…')} ${esc(v.e||'')}`;
  case 'mc': return q.opts[v]; case 'mm': return v.map(i=>q.opts[i]).join(' en ');
  case 'jo': return q.rij.map((r,k)=>`${r[0]}: ${v[k]||'—'}`).join(' · '); case 'getal': return q.maatinvoer?`${esc(v)}${q.eenheid?' (gevraagd in '+esc(q.eenheid)+')':''}`:`${esc(v)} ${q.eenheid||''}`; case 'woord': return esc(v);
  case 'koppel': return q.paren.map((p,k)=>`${p[0]} → ${v[k]||'—'}`).join(' · '); case 'volgorde': return v.map(i=>q.items[i]).join(' → '); case 'open': return esc(v); } return ''; }

/* ============================================================ ANALYSE: feedback op basis van je fouten
   Elke vraag heeft (vooraf) labels:
   - rtti: R (reproductie), T1 (toepassen, bekende opgave), T2 (toepassen, nieuwe situatie), I (inzicht).
     Niet ingevuld? Dan kiest de app: berekening → T1, open vraag → T2, vraag met informatieblok → T2, anders R.
   - vaard: kennen, rekenen, bron (informatie uit tekst, tabel of grafiek halen), uitleggen. Meestal automatisch.
   - ftag: de foutsoort als de leerling dit fout heeft. Bij meerkeuze per antwoord: ftag:{1:'verwisseling',3:'deeltjesmodel'},
     of één woord voor alle foute antwoorden: ftag:'verwisseling'. Bij berekeningen bepaalt de app de foutsoort per stap.
   Een bank kan eigen foutsoorten toevoegen met foutsoorten:{naam:{t:'kop',tip:'advies'}}.
   De regels geven pas advies bij een patroon (meerdere vragen), nooit op één fout. */
const RTTI={R:'Kennen (R)',T1:'Toepassen: bekende opgaven (T1)',T2:'Toepassen: nieuwe situaties (T2)',I:'Inzicht (I)'};
const VAARD={kennen:'Begrippen kennen',rekenen:'Rekenen',bron:'Informatie uit tekst, tabel of grafiek',uitleggen:'Uitleggen in eigen woorden'};
const FOUTSOORT={
  formule:{t:'Je kiest vaak de verkeerde formule',tip:'Leer de formules uit je hoofd en schrijf bij elke berekening eerst de formule op. Kijk wat er gevraagd wordt: dat moet links van het =-teken staan.',reken:1},
  invullen:{t:'Je vult de verkeerde getallen in',tip:'Schrijf eerst de gegevens onder elkaar, met hun eenheid: m = … g, V = … cm³. Dan zie je welk getal waar hoort.',reken:1},
  rekenen:{t:'Formule en invullen gaan goed, maar het uitrekenen niet',tip:'Reken nog een keer met je rekenmachine en kijk of je antwoord kan kloppen: schat eerst ongeveer wat eruit moet komen.',reken:1},
  eenheid:{t:'Je vergeet de eenheid of kiest de verkeerde',tip:'Zet bij elke uitkomst de eenheid. Controleer: past die eenheid bij wat er gevraagd wordt?',reken:1},
  omrekenen:{t:'Je rekent eenheden niet om',tip:'Kijk eerst of alle gegevens dezelfde eenheid hebben (bijvoorbeeld kg en g). Reken om voordat je de formule invult.',reken:1},
  verwisseling:{t:'Je haalt begrippen door elkaar',tip:'Zet begrippen die op elkaar lijken naast elkaar en schrijf bij elk een eigen voorbeeld. Let op het verschil.'},
  redenering:{t:'Je redenering klopt nog niet',tip:'Schrijf je redenering in stappen: wat is gegeven → welke regel hoort erbij → wat volgt daaruit?'},
  aflezen:{t:'Je leest tabellen of grafieken niet nauwkeurig af',tip:'Kijk eerst wat er in de kopjes of bij de assen staat en welke eenheid erbij hoort. Leg een liniaal langs de lijn of de rij.'},
  onvolledig:{t:'Je antwoorden zijn vaak maar half compleet',tip:'Kijk hoeveel punten een vraag waard is en hoeveel dingen er gevraagd worden. Controleer aan het eind of je alles hebt genoemd.'},
  begrip:{t:'Een paar begrippen ken je nog niet goed',tip:'Leer de begrippen opnieuw en test jezelf: dek de uitleg af en probeer hem zelf te zeggen.'}};
const foutsoort=(b,t)=>(b.foutsoorten&&b.foutsoorten[t])||FOUTSOORT[t];
function rttiOf(q){ if(q.rtti) return q.rtti; if(q.type==='bereken'||q.type==='getal') return 'T1'; if(q.type==='open'||q.ctx) return 'T2'; return 'R'; }
function vaardOf(q){ if(q.vaard) return q.vaard; if(q.type==='bereken'||q.type==='getal') return 'rekenen'; if(q.type==='open') return 'uitleggen';
  if(q.ctx||/^kromme/.test(q.fig||'')) return 'bron'; return 'kennen'; }
function bronOf(q){ if(/^kromme/.test(q.fig||'')) return 'grafiek'; if(/<table/i.test(q.ctx||'')) return 'tabel'; return 'tekst'; }
function tagsOf(q,r,v){ if(!r||r.skip||r.pt>=maxP(q)) return [];
  if(q.type==='bereken'){ const [F,I,A]=r.parts||[]; const t=[]; if(!F) t.push('formule'); else if(!I) t.push('invullen'); if(!A&&r.atag) t.push(r.atag); return t; }
  const ft=q.ftag; if(q.type==='mc'&&ft) return [typeof ft==='string'?ft:ft[v]].filter(Boolean);
  if((q.type==='mm'||q.type==='open')&&r.pt>0) return ['onvolledig'];
  return typeof ft==='string'?[ft]:[]; }
const pct=(a,b)=>b?a/b:0;
function analyse(){ const C=CUR,b=C.b; const rows=C.qs.map((q,k)=>{ const r=C.res[k]; return {q,r,f:r?pct(r.pt,maxP(q)):0,p:r?r.pt:0,mx:maxP(q),rtti:rttiOf(q),vaard:vaardOf(q),tags:tagsOf(q,r,C.ans[k])}; });
  const groep=key=>{ const G={}; rows.forEach(x=>{ const g=G[x[key]]||(G[x[key]]={n:0,p:0,mx:0}); g.n++; g.p+=x.p; g.mx+=x.mx; }); return G; };
  const tagN={}; rows.forEach(x=>x.tags.forEach(t=>(tagN[t]=tagN[t]||[]).push(x)));
  return {rows,rt:groep('rtti'),va:groep('vaard'),tagN}; }
function adviezen(A){ const C=CUR,b=C.b, rows=A.rows, out=[];
  const H0=loadJ('toetslab-hist-'+b.id,[]), vorige=(C.saved?H0.slice(0,-1):H0).filter(h=>h.tg||h.rt).slice(-4);
  const eerder=(soort,k)=>vorige.some(h=>soort==='tag'?(h.tg||{})[k]>=1:(h[soort]&&h[soort][k]&&h[soort][k][1]>=2&&h[soort][k][0]/h[soort][k][1]<.6));
  const kort=t=>t.replace(/^Je kunt /,'').replace(/\.$/,'').split(/, | en /)[0]; const lds=xs=>{ const L=[...new Set(xs.map(x=>x.q.ld))].map(id=>b.leerdoelen.find(l=>l.id===id)).filter(Boolean).map(l=>({t:kort(l.t)})); return L.length>3?L.slice(0,3).concat({t:'nog '+(L.length-3)+' andere'}):L; };
  // 1. foutsoorten: minstens 2 vragen met dezelfde fout
  for(const [t,xs] of Object.entries(A.tagN)){ const F=foutsoort(b,t); if(!F||xs.length<2) continue;
    out.push({prio:xs.length*2+(F.reken?1:0),kop:F.t,tip:F.tip,waar:F.reken?'':lds(xs).map(l=>l.t).join(', '),filter:{tag:t},eerder:eerder('tag',t)}); }
  // 2. soort vraag: duidelijk zwakker dan de rest (minstens 3 vragen, verschil ≥ 25 procentpunt)
  const zwak=(key,k)=>{ const In=rows.filter(x=>x[key]===k), Uit=rows.filter(x=>x[key]!==k); if(In.length<3||Uit.length<3) return null;
    const a=pct(In.reduce((s,x)=>s+x.p,0),In.reduce((s,x)=>s+x.mx,0)), o=pct(Uit.reduce((s,x)=>s+x.p,0),Uit.reduce((s,x)=>s+x.mx,0)); return a<.7&&o-a>=.25?{a,o,In}:null; };
  const RT={R:['De begrippen zelf ken je nog niet goed genoeg','Leer eerst de begrippen en definities. Gebruik de uitleg in het lab en test jezelf.'],
    T1:['Bekende opgaven gaan nog niet goed','Oefen de standaardstappen die je in de les hebt geleerd, bijvoorbeeld: formule, invullen, uitrekenen, eenheid.'],
    T2:['Toepassen in een nieuwe situatie is nog lastig','Zoek bij zo’n vraag eerst: welk begrip of welke regel hoort hierbij? Schrijf dat op en pas het dan toe op de situatie.'],
    I:['Inzichtvragen zijn nog lastig','Leg verbanden: waarom gebeurt iets? Schrijf je antwoord als: … , want … , dus … .']};
  for(const k of ['R','T1','T2','I']){ const z=zwak('rtti',k); if(z) out.push({prio:(z.o-z.a)*10+z.In.length*.5,kop:(z.o>=.6?(k==='R'?'Toepassen gaat goed, maar de begrippen zelf ken je nog niet goed genoeg':k==='T2'||k==='I'?'Je kent de leerstof, maar '+RT[k][0].charAt(0).toLowerCase()+RT[k][0].slice(1):RT[k][0]):RT[k][0]),tip:RT[k][1],waar:k==='R'?lds(z.In.filter(x=>x.f<1)).map(l=>l.t).join(', '):'',filter:{rtti:k},eerder:eerder('rt',k)}); }
  const z=zwak('vaard','bron'); if(z){ // ligt het aan lezen of aan de leerstof? Kijk naar dezelfde onderwerpen zonder bron
    const ldsB=new Set(z.In.filter(x=>x.f<1).map(x=>x.q.ld)), zelfde=rows.filter(x=>x.vaard!=='bron'&&ldsB.has(x.q.ld)), ok=zelfde.length>=2&&pct(zelfde.reduce((s,x)=>s+x.p,0),zelfde.reduce((s,x)=>s+x.mx,0))>=.7;
    const soorten=[...new Set(z.In.filter(x=>x.f<1).map(x=>bronOf(x.q)))].join(' en ');
    out.push({prio:(z.o-z.a)*10+1,kop:`Vragen met een ${soorten} gaan minder goed dan andere vragen`,tip:ok?'Over dezelfde onderwerpen weet je het wel, dus het zit in het lezen. Lees eerst de vraag, zoek dan in de bron alleen wat je nodig hebt en onderstreep het.':'Het kan aan het lezen liggen, maar ook aan de leerstof: dezelfde onderwerpen gaan ook zonder bron niet goed. Herhaal eerst die leerstof.',filter:{vaard:'bron'},eerder:eerder('va','bron')}); }
  const u=zwak('vaard','uitleggen'); if(u) out.push({prio:(u.o-u.a)*10,kop:'Bij open vragen mis je punten',tip:'Gebruik vaktaal en leg uit met “omdat” of “want”. Vergelijk je antwoord met het antwoordmodel: wat mist er?',filter:{vaard:'uitleggen'},eerder:eerder('va','uitleggen')});
  const rk=zwak('vaard','rekenen'); if(rk&&!out.some(o=>o.filter.tag&&FOUTSOORT[o.filter.tag]&&FOUTSOORT[o.filter.tag].reken)) out.push({prio:(rk.o-rk.a)*10,kop:'Berekeningen gaan minder goed dan de rest',tip:'Werk elke berekening in vier stappen uit: formule, invullen, uitrekenen, eenheid.',filter:{vaard:'rekenen'},eerder:eerder('va','rekenen')});
  out.sort((a,b)=>b.prio-a.prio);
  // dubbele adviezen over hetzelfde weglaten (rekenen als vaardigheid én als T1)
  const res=[]; for(const o of out){ if(o.filter.rtti==='T1'&&res.some(r=>r.filter.vaard==='rekenen'||(r.filter.tag&&FOUTSOORT[r.filter.tag]&&FOUTSOORT[r.filter.tag].reken))) continue; if(o.filter.tag==='begrip'&&out.some(r=>r.filter.rtti==='R')) continue; res.push(o); if(res.length===3) break; }
  return res; }
const matchFilter=(q,f)=>!f||(f.rtti?rttiOf(q)===f.rtti:f.vaard?vaardOf(q)===f.vaard:f.tag?(FOUTSOORT[f.tag]&&FOUTSOORT[f.tag].reken?q.type==='bereken'||q.type==='getal':f.tag==='onvolledig'?q.type==='mm'||q.type==='open':q.ftag&&(q.ftag===f.tag||Object.values(q.ftag).includes(f.tag))):true);
function renderAnalyse(){ const C=CUR,b=C.b, box=$('#analyse'); if(!box) return;
  const T=totals(); if(T.openLeft){ box.innerHTML='<h3 class="ol-h2">Wat kun je verbeteren?</h3><p class="ol-muted">Kijk eerst de open vragen na. Daarna krijg je hier advies.</p>'; return; }
  const A=analyse(), adv=adviezen(A), tot=pct(T.pt,T.mx);
  const oefen={...C.st,mode:'oefen',n:5,soort:'alle',denk:'',lds:b.leerdoelen.map(l=>l.id)};
  const kansen=adv.map(a=>{ const st={...oefen,filter:a.filter,titel:a.kop};
    return {a,st,n:Math.min(st.n,aantalFamilies(beschikbareVragen(b,st)))}; });
  const balk=(g,naam)=>{ const p=pct(g.p,g.mx)*100, cls=p>=80?'goed':p>=55?'half':'fout'; return `<div class="ldrij"><div><span>${naam}</span><span class="ol-muted small">${nl(g.p)} van ${g.mx} · ${g.n} ${g.n===1?'vraag':'vragen'}</span></div><div class="balk ${cls}"><i style="width:${p}%"></i></div></div>`; };
  box.innerHTML=`<h3 class="ol-h2">Wat kun je verbeteren?</h3>
   ${adv.length?`<div class="advies">${kansen.map(({a,n},i)=>`<div class="ol-feedback is-hint adv"><span class="ol-fb-icon">${i+1}</span><div><p><b>${esc(a.kop)}.</b>${a.eerder?' <span class="eerder">Dit zag je ook bij een vorige toets.</span>':''}</p>${a.waar?`<p class="small">Vooral bij: ${esc(a.waar)}</p>`:''}<p>${esc(a.tip)}</p>${n>=3?`<p><button class="ol-btn-ghost" type="button" data-oefen="${i}">Oefen ${n} vragen hierover</button></p>`:''}</div></div>`).join('')}</div>`
     :`<div class="ol-feedback is-${tot>=.8?'goed':'info'}"><span class="ol-fb-icon">${tot>=.8?'✓':'i'}</span><p>${tot>=.8?'<b>Sterk gedaan!</b> Er is geen duidelijk zwak punt. Probeer een hoger niveau of meer inzichtvragen.':'<b>Geen duidelijk patroon.</b> Je fouten zijn verspreid. Begin bij het onderwerp met de laagste score hierboven.'}</p></div>`}
   <details class="profiel"><summary>Per soort vraag</summary><div class="perld">${heeftDenk(b)?Object.keys(DENK).map(k=>{ const g=A.rows.filter(x=>denkOf(x.q)===k); return g.length?balk({n:g.length,p:g.reduce((s,x)=>s+x.p,0),mx:g.reduce((s,x)=>s+x.mx,0)},DENK[k]):''; }).join(''):['R','T1','T2','I'].filter(k=>A.rt[k]).map(k=>balk(A.rt[k],RTTI[k])).join('')}</div>
     <div class="perld" style="margin-top:10px">${Object.keys(VAARD).filter(k=>A.va[k]).map(k=>balk(A.va[k],VAARD[k])).join('')}</div>
     <p class="ol-muted small">Advies krijg je pas als iets bij meerdere vragen misgaat. Eén fout zegt nog niet zoveel.</p></details>`;
  box.querySelectorAll('[data-oefen]').forEach(x=>x.onclick=()=>startToets(b,kansen[+x.dataset.oefen].st));
  if(!C.savedA){ C.savedA=true; const H=loadJ('toetslab-hist-'+b.id,[]), last=H[H.length-1]; if(last&&C.saved){ last.rt=Object.fromEntries(Object.entries(A.rt).map(([k,g])=>[k,[g.p,g.mx]])); last.va=Object.fromEntries(Object.entries(A.va).map(([k,g])=>[k,[g.p,g.mx]])); last.tg=Object.fromEntries(Object.entries(A.tagN).map(([k,x])=>[k,x.length])); saveJ('toetslab-hist-'+b.id,H); } } }

/* ============================================================ RESULTAAT */
function finish(){ if(TOETSLAB.ruimInvoerOp)TOETSLAB.ruimInvoerOp(); const C=CUR; C.done=true;
  C.qs.forEach((q,k)=>{ if(C.res[k]==null&&q.type!=='open') C.res[k]=score(q,C.ans[k]); });
  renderResult(); }
function totals(){ const C=CUR; let pt=0,mx=0; const per={};
  C.qs.forEach((q,k)=>{ const r=C.res[k]; const p=r?r.pt:0; pt+=p; mx+=maxP(q); const P=per[q.ld]||(per[q.ld]={pt:0,mx:0,open:0}); P.pt+=p; P.mx+=maxP(q); if(!r) P.open++; });
  return {pt,mx,per,openLeft:C.qs.some((q,k)=>!C.res[k])}; }
function renderResult(){ const C=CUR, b=C.b;
  view.innerHTML=`<nav class="crumbs"><button class="linkbtn" type="button" id="back">← ${esc(b.titel)}</button></nav>
   <section class="ol-card" id="tot"></section>
   <section class="ol-card" id="analyse"></section>
   ${C.st.mode==='toets'||C.qs.some(q=>q.type==='open')?`<section class="ol-card"><h3 class="ol-h2">Nakijken</h3><div class="nakijk">${C.qs.map((q,k)=>{ const r=C.res[k];
     return `<details class="nk" ${q.type==='open'&&!r?'open':''}><summary><span class="nkst ${r?(r.pt>=maxP(q)?'goed':r.pt>0?'half':'fout'):'open'}">${r?(r.pt>=maxP(q)?'✓':r.pt>0?'½':'✗'):'?'}</span> Vraag ${k+1}: ${esc(strip(q.q)).slice(0,90)}</summary>
       <div class="nkbody">${q.fig?`<div class="figwrap">${figHTML(q.fig)}</div>`:''}<p><b>Jouw antwoord:</b> ${showAnswer(q,C.ans[k])}</p>${q.type==='open'?`<div id="nk-${k}"></div>`:`<p><b>Goed antwoord:</b> ${goodAnswer(q)}</p>${q.uitleg?`<p class="ol-muted">${q.uitleg}</p>`:''}`}</div></details>`; }).join('')}</div></section>`:''}`;
  $('#back').onclick=()=>renderToets(b.id);
  C.qs.forEach((q,k)=>{ if(q.type==='open'&&!C.res[k]&&document.querySelector('#nk-'+k)) renderOpenScore(q,k); else if(q.type==='open'&&C.res[k]&&document.querySelector('#nk-'+k)) document.querySelector('#nk-'+k).innerHTML=`<p><b>Antwoordmodel:</b> ${q.model}</p>`; });
  updateTotal(); window.scrollTo({top:0}); }
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
function updateTotal(){ const C=CUR,b=C.b, T=totals(), pct=T.mx?T.pt/T.mx*100:0, cijfer=Math.round((T.pt/T.mx*9+1)*10)/10;
  const box=$('#tot'); if(!box) return;
  box.innerHTML=`<h2 class="ol-title" style="font-size:1.6rem">Resultaat</h2>
   <div class="ol-score"><div><b>${nl(T.pt)} / ${T.mx}</b><span>punten</span></div><div><b>${Math.round(pct)}%</b><span>goed</span></div><div><b>${nl(cijfer)}</b><span>cijfer (punten ÷ max × 9 + 1)</span></div></div>
   ${T.openLeft?'<div class="ol-feedback is-hint"><span class="ol-fb-icon">!</span><p><b>Nog niet klaar.</b> Kijk hieronder de open vragen zelf na. Dan klopt je score.</p></div>':''}
   <h3 class="ol-h2">Per onderwerp</h3><div class="perld">${b.leerdoelen.filter(l=>T.per[l.id]).map(l=>{ const P=T.per[l.id], p=P.mx?P.pt/P.mx*100:0, cls=p>=80?'goed':p>=55?'half':'fout';
     return `<div class="ldrij"><div><span>${esc(l.t)}</span><span class="ol-muted small">${nl(P.pt)} van ${P.mx}</span></div><div class="balk ${cls}"><i style="width:${p}%"></i></div>
       ${p<80&&l.lab?`<a class="lablink" href="${l.lab[0]}">${esc(l.lab[1])} →</a>`:''}</div>`; }).join('')}</div>
   <div class="ol-row"><button class="ol-btn" type="button" id="again">Nieuwe toets</button><button class="ol-btn-ghost" type="button" id="homeb">Alle toetsen</button></div>`;
  $('#again').onclick=()=>startToets(b,C.st.filter?Object.assign({mode:'oefen',n:15,soort:'alle'},loadJ('toetslab-pref-'+b.id,{}),{filter:null,titel:null,niv:C.st.niv,lds:b.leerdoelen.map(l=>l.id)}):C.st); $('#homeb').onclick=renderHome;
  if(!T.openLeft&&!C.saved&&!C.st.filter){ C.saved=true; const H=loadJ('toetslab-hist-'+b.id,[]); H.push({datum:new Date().toLocaleDateString('nl-NL'),pct,cijfer,niv:C.st.niv}); saveJ('toetslab-hist-'+b.id,H.slice(-30)); }
  renderAnalyse(); }

/* ============================================================ OPSTARTEN */
/* ?toets=krachten opent een toets; &ld=pijlen,schalen en &niveau=vmbo-gt zetten leerdoelen en niveau vooraf goed. */
window.addEventListener('DOMContentLoaded',()=>{ if(window.OEFENBLAD) return; const z=new URLSearchParams(location.search), id=z.get('toets');
  if(id&&TOETSLAB.banken.some(b=>b.id===id)) renderToets(id,z.get('niveau')||'',(z.get('ld')||'').split(',')); else renderHome(); });
