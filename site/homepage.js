/* De homepage gebruikt de catalogus en de bestaande classificaties uit onderdelen.js. */
const $=id=>document.getElementById(id);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
/* UITGELICHT: de onderdelen die de voorpagina standaard toont, in deze volgorde.
   Gebruik het bestand uit onderdelen.js. Een blok met titel en bestanden voegt
   meerdere onderdelen samen tot één kaart met een knop per versie.
   Een blok met titel en bestand geeft een onderdeel hier een duidelijkere titel. */
const UITGELICHT=[
 "natuurkunde/heelallab/index.html",
 "scheikunde/reactielab.html",
 {titel:"Boerenlab",tekst:"Leid 25 jaar een boerenbedrijf op de klei of in de Sahel.",bestanden:{"Groningen":"aardrijkskunde/boerenlab-groningen.html","Sahel":"aardrijkskunde/boerenlab-sahel.html"},plaatje:"aardrijkskunde/boerenlab-sahel.html"},
 "wiskunde/parabolenlab.html",
 "biologie/spijsvertering/spijsverteringslab.html",
 "maatschappijleer/verkiezingen/",
 {titel:"Rekenen: alle onderwerpen",bestand:"wiskunde/rekenlab/index.html"},
 /* Grammatica Nederlands komt terug zodra het uit "In ontwikkeling" is (besluit JT 07-12-2026, #1080). */
 "nederlands/tekstenbank/index.html"
];
/* Een vak krijgt een eigen rij vanaf twaalf zichtbare onderdelen.
   Gebruik alleen links uit de gewone vakgroepen, in de gewenste volgorde. */
const UITGELICHT_PER_VAK={
 wiskunde:["wiskunde/vergelijkingen/index.html","wiskunde/parabolenlab.html","wiskunde/pythagoraslab.html"],
 rekenen:["wiskunde/rekenlab/index.html","rekenen/breuken.html","rekenen/procenten.html"],
 natuurkunde:["natuurkunde/kracht-en-beweging/","natuurkunde/lenzenlab/index.html","natuurkunde/heelallab/index.html"],
 scheikunde:["scheikunde/reactielab.html","scheikunde/titreerlab.html","scheikunde/buffers/"],
 biologie:["biologie/fotosynthese/fotosyntheselab.html","biologie/bloedsomloop/bloedsomlooplab.html","biologie/spijsvertering/spijsverteringslab.html"],
 aardrijkskunde:["aardrijkskunde/weerlab/index.html","aardrijkskunde/waterbouwlab/index.html","aardrijkskunde/platentektonieklab/index.html"],
 techniek:["techniek/motorenlab/","techniek/roboticalab/","techniek/bouwtechnieklab/"],
 nederlands:["nederlands/tekstenbank/index.html","nederlands/tekstverbanden/index.html","nederlands/verhalen-lezen/index.html"]
};
const MIN_ONDERDELEN_UITGELICHT=12;
/* NIEUW: zoveel nieuwe onderdelen uit het logboek (wat-is-er-nieuw/berichten.json) toont de voorpagina. */
const AANTAL_NIEUW=4;
const ALLE_HASH="#alle-vakken";
const KWALITEIT={ontwikkeling:["In ontwikkeling","Aan dit onderdeel wordt nog gewerkt. Er kunnen fouten in zitten."]};
function maakKaart(item,s){
    const card=el("article","tile app-card");card.style.setProperty("--accent",s.kleur);
    const heading=el("h4"),link=el("a","app-link",item.titel);
    link.href=(item.bestand||item.varianten?.[0]?.bestand||"#");
    if(item.plaatje){
     const img=el("img","tile-image");img.alt="";img.loading="lazy";img.decoding="async";img.width=480;img.height=240;
     img.addEventListener("error",()=>{const fallback=el("p","image-fallback","Afbeelding niet beschikbaar");img.replaceWith(fallback)},{once:true});img.src=item.plaatje;card.append(img);
    }
    heading.append(link);card.append(heading);
    card.append(el("p","muted kaarttekst",item.tekst||""));
    if(item.varianten?.length){
     const variants=el("div","variants");variants.setAttribute("role","group");variants.setAttribute("aria-label","Versies van "+item.titel);
     for(const variant of item.varianten){const a=el("a","variant-link",variant.naam);a.href=variant.bestand;variants.append(a)}
     card.append(variants);
    }
    /* Labels staan onderaan, zodat alle kaarten even hoog zijn. "Lab" zegt niets extra's en krijgt geen label. */
    const labels=el("div","kaartlabels");
    if(item.soort&&item.soort!=="Lab")labels.append(el("span","pill",item.soort));
    for(const [tekst,soort] of window.HOME_NIVEAUS.schoolLabels(item))labels.append(el("span","pill niveau-label niveau-"+soort,tekst));
    const bouwTekst=window.HOME_NIVEAUS.bouwLabel(item.bouw);if(bouwTekst)labels.append(el("span","pill bouw-label",bouwTekst));
    if(KWALITEIT[item.kwaliteitsstatus]){const [label,uitleg]=KWALITEIT[item.kwaliteitsstatus];const badge=el("span","pill kwaliteitslabel kwaliteitslabel-"+item.kwaliteitsstatus,label);badge.title=uitleg;labels.append(badge);}
    if(item.mobiel===false){const badge=el("span","pill mobiellabel","Niet geschikt voor mobiel");badge.title="Werkt het best op een laptop, computer of tablet.";labels.append(badge);}
    if(item.slot)labels.append(el("span","pill slot","met toegangscode"));
    card.append(labels);
    return card;
}
/* Haal inhoud onderaan pas op in de buurt van het scherm. */
function bijScrollen(anker,laad){
 const start=()=>laad().catch(()=>{});
 if(!("IntersectionObserver" in window)){start();return;}
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  observer.disconnect();
  start();
 },{rootMargin:"350px"});
 observer.observe(anker);
}
function mountHome(){
 const target=$("results");
 const results=$("zoekresultaten");
 const form=$("home-search");
 const site=window.SITE||{};
 if(site.voettekst) $("voettekst").textContent=site.voettekst;
 // De daadwerkelijke publicatieversie komt uit versie.json, niet uit een ongepubliceerde PR.
 // Alleen op jtreinders.nl: lokaal en in de controles bestaat versie.json niet (dat gaf een 404).
 const versionNode=$("siteversie");
 if(versionNode&&/(^|\.)jtreinders\.nl$/.test(location.hostname)){
  bijScrollen(versionNode.parentElement,async()=>{
   // SFTP en de Plesk-ZIP schrijven 'commit' als eerste veld. De rest is een bestandslijst.
   const response=await fetch("versie.json",{headers:{Range:"bytes=0-511"},cache:"no-store"});
   if(!response.ok||!response.body)return;
   const reader=response.body.getReader(),decoder=new TextDecoder();
   let begin="";
   try {
    while(begin.length<512){
     const {value,done}=await reader.read();
     if(done)break;
     begin+=decoder.decode(value.subarray(0,512-begin.length),{stream:true});
    }
   } finally { await reader.cancel(); }
   // Lees een klein, compleet manifest ook in het oude siteversie-formaat.
   // Van het grote manifest bestaat het begin alleen uit de eerste velden.
   let v;
   if(begin.length<512){
    try { v=JSON.parse(begin); } catch { /* mogelijk alleen het begin van de respons */ }
   }
   if(!v)v={commit:begin.match(/^\s*\{\s*"commit"\s*:\s*"([0-9a-f]{40})"\s*[,}]/)?.[1]};
   if(typeof v.siteversie==="string"&&/^v[0-9]+\.[0-9]{3}$/.test(v.siteversie))versionNode.textContent=" · "+v.siteversie;
   else if(typeof v.commit==="string"&&/^[0-9a-f]{40}$/.test(v.commit))versionNode.textContent=" · release "+v.commit.slice(0,12);
  });
 }
 if(!Array.isArray(window.ONDERDELEN)||!Array.isArray(window.VAKKEN)||!window.HOME_NIVEAUS){
  form.replaceWith(el("p","card","De lijst met onderdelen kan niet worden gelezen. Je kunt hieronder wel een vak kiezen."));return;
 }
 const catalog=window.ONDERDELEN,original=window.VAKKEN;
 /* Onderwerpen met een tussenpagina (zie onderdelen.js) staan alleen los in beeld als je zoekt. */
 const opTussenpagina=new Set(original.flatMap(s=>(s.onderwerpen||[]).filter(t=>t.tussenpagina).map(t=>s.id+"/"+t.id)));
 const perVak=new Map(original.map(s=>[s.id,[]]));
 for(const item of catalog)perVak.get(item.vak)?.push(item);
 const visibleSubjects=original.filter(s=>perVak.get(s.id).length);
 const onderwerpNamen=new Map(original.flatMap(s=>(s.onderwerpen||[]).map(t=>[s.id+"/"+t.id,t.naam])));
 // Duitse ß en ss zijn voor het zoeken gelijk: de hoofdletter van ß is SS.
 const zoekvorm=v=>String(v||"").toLowerCase().replaceAll("ß","ss");
 const zoekvelden=new WeakMap();
 function komtOvereen(item,s,needle){
  if(!zoekvelden.has(item)){
   const velden=[item.titel,item.tekst,item.soort,item.zoektekst,window.HOME_NIVEAUS.zoekLabels(item),s.naam,
    onderwerpNamen.get(s.id+"/"+item.onderwerp),...(item.varianten||[]).map(v=>v.naam)];
   zoekvelden.set(item,velden.map(v=>zoekvorm(v)));
  }
  return zoekvelden.get(item).some(veld=>veld.includes(needle));
 }
 const subjectNav=$("subject-nav");
 const fallbackTiles=new Map([...subjectNav.children].map(tile=>[tile.dataset.vakTegel,tile]));
 const toolIds=new Set(["toetslab","presentatielab","examentrainer"]);
 const tiles=visibleSubjects.filter(s=>!toolIds.has(s.id)).map(subject=>{
  const tile=fallbackTiles.get(subject.id)||el("a","vak-tegel",subject.naam);
  tile.dataset.vakTegel=subject.id;
  tile.href="#vak-"+encodeURIComponent(subject.id);
  tile.dataset.filterVak=subject.id;
  return tile;
 });
 const alleTegel=fallbackTiles.get("alle");
 if(alleTegel){alleTegel.href=ALLE_HASH;alleTegel.dataset.filterVak="all";tiles.unshift(alleTegel);}
 subjectNav.replaceChildren(...tiles);
 let toonAlles=location.hash===ALLE_HASH;
 const q=$("q"),vak=$("subject"),level=$("level"),bouw=$("bouw"),kind=$("kind");
 // De springlink verplaatst alleen focus; hij mag geen vakfilter of geschiedenis wijzigen.
 for(const shortcut of document.querySelectorAll(".skip-link, .search-shortcut")){
  shortcut.addEventListener("click",event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   q.focus();
  });
 }
 const menu=document.querySelector(".home-menu");
 menu.addEventListener("keydown",event=>{
  if(event.key!=="Escape"||!menu.open)return;
  menu.open=false;
  menu.querySelector("summary").focus();
 });
 vak.replaceChildren(new Option("Alle vakken","all"),...visibleSubjects.map(s=>new Option(s.naam,s.id)));
 const fromHash=()=>{
  let h;try{h=decodeURIComponent(location.hash.slice(1))}catch{return "all"}
  const id=h.startsWith("vak-")?h.slice(4):h;
  return visibleSubjects.some(s=>s.id===id)?id:"all";
 };
 const kinds=[...new Set(catalog.map(x=>x.soort).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"nl"));
 kind.replaceChildren(new Option("Alle soorten","all"),...kinds.map(x=>new Option(x,x)));
 const schooltypes=window.HOME_NIVEAUS.schooltypes, bouwen=window.HOME_NIVEAUS.bouwen;
 level.replaceChildren(new Option("Alle schooltypen","all"),...schooltypes.map(x=>new Option(x.naam,x.id)));
 bouw.replaceChildren(new Option("Alle bouwen","all"),...bouwen.map(x=>new Option(x.naam,x.id)));
 const choices=schooltypes.map(x=>x.id), bouwChoices=bouwen.map(x=>x.id);
 function restore(saved){
  q.value=saved?.q||"";
  level.value=choices.includes(saved?.level)?saved.level:"all";
  bouw.value=bouwChoices.includes(saved?.bouw)?saved.bouw:"all";
  kind.value=kinds.includes(saved?.kind)?saved.kind:"all";
  vak.value=fromHash();
  /* Staan er filters aan (bijvoorbeeld na teruggaan), dan blijft Uitgebreid zoeken open. */
  if(aantalFilters())$("uitgebreid").open=true;
 }
 function aantalFilters(){return [kind,level,bouw].filter(f=>f.value!=="all").length}
 function toonFilters(){const n=aantalFilters();$("filters-aan").textContent=n?" ("+n+(n===1?" filter aan)":" filters aan)"):"";}
 const snapshot=()=>({q:q.value,level:level.value,bouw:bouw.value,kind:kind.value});
 function remember(push=false){
  const hash=!push&&vak.value==="wiskunde"&&location.hash==="#wiskunde"?"#wiskunde":vak.value==="all"?(toonAlles?ALLE_HASH:""):"#vak-"+encodeURIComponent(vak.value);
  const url=location.pathname+location.search+hash;
  history[push?"pushState":"replaceState"]({...history.state,oefenlabHome:snapshot()},"",url);
 }
 const vakVan=id=>original.find(s=>s.id===id)||{naam:id,kleur:"#1d4fd8"};
 const zoekBestand=b=>catalog.find(x=>x.bestand===b||x.varianten?.some(v=>v.bestand===b));
 const uitgelicht=UITGELICHT.map(keuze=>{
  if(typeof keuze==="string")return zoekBestand(keuze);
  if(keuze.bestand){const x=zoekBestand(keuze.bestand);return x&&{...x,titel:keuze.titel||x.titel};}
  const delen=Object.entries(keuze.bestanden).map(([naam,b])=>[naam,zoekBestand(b)]).filter(([,x])=>x);
  if(!delen.length)return null;
  const eerste=delen[0][1],beeld=zoekBestand(keuze.plaatje)||eerste;
  return {...eerste,titel:keuze.titel,tekst:keuze.tekst||eerste.tekst,plaatje:beeld.plaatje,varianten:delen.map(([naam,x])=>({naam,bestand:x.bestand}))};
 }).filter(Boolean);
 const kop=$("resultatenkop"),counter=$("result-count"),resetKnop=$("reset-filters");
 // Het nieuwsblok wordt één keer opgebouwd en blijft bewaard tussen het wisselen van filters.
 const nieuwBlok=el("section","stack nieuw-blok");nieuwBlok.hidden=true;nieuwBlok.setAttribute("aria-labelledby","nieuwkop");
 const nieuwKop=el("h2","subject","Nieuw op Oefenlab");nieuwKop.id="nieuwkop";nieuwKop.style.setProperty("--accent","var(--turquoise)");
 const nieuwGrid=el("div","grid kaart-rij"),nieuwLink=el("a","subject-info-link","Alles wat er nieuw is");nieuwLink.href="wat-is-er-nieuw/";
 nieuwBlok.append(nieuwKop,nieuwGrid,nieuwLink);
 // Houd de startkaarten en hun focus vast wanneer het nieuws later binnenkomt.
 const datumformaat=new Intl.DateTimeFormat("nl-NL",{day:"numeric",month:"long",timeZone:"UTC"});
 async function laadNieuws(){
  const response=await fetch("wat-is-er-nieuw/berichten.json");
  const berichten=response.ok?await response.json():[];
  if(!Array.isArray(berichten))return;
  const gezien=new Set(uitgelicht.map(x=>x.bestand));
  const kaarten=[];
  for(const b of [...berichten].sort((a,c)=>String(c.publicatiedatum).localeCompare(String(a.publicatiedatum)))){
   if(kaarten.length>=AANTAL_NIEUW)break;
   if(b?.type!=="nieuw"||typeof b.url!=="string"||!/^[a-z0-9][a-z0-9/_.-]*$/.test(b.url))continue;
   const item=zoekBestand(b.url)||zoekBestand(b.url.replace(/index\.html$/,""))||zoekBestand(b.url+"index.html");
   const sleutel=item?.bestand||b.url;
   if(gezien.has(sleutel))continue;gezien.add(sleutel);
   // Een pagina binnen een lab (bijvoorbeeld de havo/vwo-versie) leent het kaartplaatje van dat lab.
   const ouder=item?null:catalog.find(x=>typeof x.bestand==="string"&&x.bestand.endsWith("/")&&b.url.startsWith(x.bestand));
   const kaart=item?maakKaart(item,vakVan(item.vak)):maakKaart({titel:b.onderdeel||b.titel,tekst:b.omschrijving,bestand:b.url,plaatje:ouder?.plaatje,soort:ouder?.soort},vakVan(b.vak));
   if(/^\d{4}-\d{2}-\d{2}$/.test(b.publicatiedatum||"")){const t=el("time","pill nieuw-datum","Nieuw sinds "+datumformaat.format(new Date(b.publicatiedatum)));t.dateTime=b.publicatiedatum;kaart.querySelector(".kaartlabels")?.prepend(t);}
   kaarten.push(metVak(kaart,item||b));
  }
  if(kaarten.length){
   nieuwGrid.replaceChildren(...kaarten);
   nieuwBlok.hidden=false;
   window.OefenlabPlek?.toon();
  }
 }
 const isStart=()=>!toonAlles&&vak.value==="all"&&!q.value.trim()&&[kind,level,bouw].every(f=>f.value==="all");
 const metVak=(kaart,item)=>{const v=vakVan(item.vak);kaart.querySelector(".kaartlabels")?.prepend(el("span","pill vak-label",v.naam));return kaart;};
 let startGrid,allesLink;
 let gewoneKaarten=new Map();
 function renderStart(){
  gewoneKaarten.clear();
  kop.textContent="Uitgelicht";
  counter.textContent="Een keuze uit "+catalog.length+" onderdelen. Kies een vak of Alle vakken om alles te zien.";
  resetKnop.hidden=true;
  if(!startGrid){
   startGrid=el("div","grid kaart-rij");
   for(const item of uitgelicht)startGrid.append(metVak(maakKaart(item,vakVan(item.vak)),item));
   allesLink=el("a","subject-info-link","Bekijk alle onderdelen");allesLink.href=ALLE_HASH;
   allesLink.addEventListener("click",e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();kiesAlles();});
   if(window.OefenlabPlek?.herstel)laadNieuws().catch(()=>{});
   else bijScrollen(allesLink,laadNieuws);
  }
  target.replaceChildren(startGrid,allesLink,nieuwBlok);
  markeerTegels();
 }
 function markeerTegels(){
  document.querySelectorAll("[data-filter-vak]").forEach(a=>{const f=a.dataset.filterVak;const active=f==="all"?vak.value==="all"&&toonAlles:vak.value===f;if(active)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
 }
 function kiesAlles(){
  q.value="";level.value="all";bouw.value="all";kind.value="all";vak.value="all";toonAlles=true;remember(true);render();
  focusResult(target.querySelector("h2")||kop);
 }
 const render=()=>{
  toonFilters();
  if(isStart())return renderStart();
  kop.textContent="Oefenmateriaal";resetKnop.hidden=false;
  const content=document.createDocumentFragment();let count=0;
  const volgendeKaarten=new Map();
  const needle=zoekvorm(q.value).trim();
  const vrijBladeren=!needle&&!aantalFilters();
  for(const s of visibleSubjects){
   if(vak.value!=="all"&&vak.value!==s.id&&!(location.hash==="#wiskunde"&&vak.value==="wiskunde"&&s.id==="rekenen"))continue;
   const matches=perVak.get(s.id).filter(item=>(needle||!opTussenpagina.has(item.vak+"/"+item.onderwerp))&&
    window.HOME_NIVEAUS.matches(item,level.value,bouw.value)&&
    (kind.value==="all"||item.soort===kind.value)&&(!needle||komtOvereen(item,s,needle)));
   if(!matches.length)continue;
   const section=el("section","stack"),head=el("h2","subject",s.naam);head.id="result-vak-"+s.id;head.tabIndex=-1;head.style.setProperty("--accent",s.kleur);section.setAttribute("aria-labelledby",head.id);section.append(head);
   const keuzes=UITGELICHT_PER_VAK[s.id];
   if(vrijBladeren&&vak.value===s.id&&matches.length>=MIN_ONDERDELEN_UITGELICHT&&keuzes){
    const kaarten=[...new Set(keuzes)].map(bestand=>matches.find(item=>item.bestand===bestand))
     .filter(item=>item&&item.kwaliteitsstatus!=="ontwikkeling");
    if(kaarten.length===3){
     const rij=el("section","stack vak-uitgelicht"),titel=el("h3","topic-heading","Uitgelicht");
     titel.id="uitgelicht-"+s.id;
     rij.setAttribute("aria-labelledby",titel.id);
     const grid=el("div","grid kaart-rij");
     grid.append(...kaarten.map(item=>maakKaart(item,s)));
     rij.append(titel,grid);
     section.append(rij);
    }
   }
   /* Groepen (besluit JT 21-12-2026): onderwerpen met dezelfde groep staan samen onder één kop.
      Zonder groep is de naam van het onderwerp de kop. Eén groep in beeld: geen kop. */
   const groepen=[];
   for(const t of (s.onderwerpen||[])){
    const naam=t.groep||t.naam;let g=groepen.find(x=>x.naam===naam);
    if(!g){g={naam,ids:new Set()};groepen.push(g)}
    g.ids.add(t.id);
   }
   const known=(s.onderwerpen||[]).map(t=>t.id);
   if(matches.some(x=>!known.includes(x.onderwerp)))groepen.push({naam:"Overig",ids:null});
   const gevuld=groepen.map(g=>({...g,list:matches.filter(x=>g.ids===null?!known.includes(x.onderwerp):g.ids.has(x.onderwerp))})).filter(g=>g.list.length);
   const topicList=el("div","topic-list");
   const metKop=gevuld.length>1;
   for(const [i,groep] of gevuld.entries()){
   const list=groep.list;
   const topicSection=el("div","stack topic-group n"+Math.min(list.length,4)),grid=el("div","grid app-grid");
   if(metKop){const topicHead=el("h3","topic-heading",groep.naam);topicHead.id="groep-"+s.id+"-"+i;topicHead.tabIndex=-1;topicSection.append(topicHead);topicSection.setAttribute("aria-labelledby",topicHead.id);topicSection.setAttribute("role","group");}
   for(const item of list){
    count++;
    // Hergebruik kaarten die in de resultaten blijven als de leerling zijn zoekterm aanvult.
    const vorigeKaart=gewoneKaarten.get(item);
    const kaart=vorigeKaart&&!vorigeKaart.querySelector(".image-fallback")?vorigeKaart:maakKaart(item,s);
    volgendeKaarten.set(item,kaart);
    grid.append(kaart);
   }
   topicSection.append(grid);topicList.append(topicSection);
   }
   /* Eén vak gekozen: een rij knoppen naar de groepen, zodat je niet hoeft te scrollen om te zien wat er is. */
   if(vak.value===s.id&&gevuld.length>2){
    const nav=el("nav","groep-nav");nav.setAttribute("aria-label","Onderwerpen in "+s.naam);
    const lijst=el("ul");
    for(const [i,groep] of gevuld.entries()){
     const li=el("li"),a=el("a","",groep.naam);a.href="#groep-"+s.id+"-"+i;
     a.append(el("span","groep-aantal"," ("+groep.list.length+")"));
     a.addEventListener("click",e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();const h=document.getElementById("groep-"+s.id+"-"+i);if(h)focusResult(h);});
     li.append(a);lijst.append(li);
    }
    nav.append(lijst);section.append(nav);
   }
   const infoVakken=new Set(["rekenen","wiskunde","natuurkunde","scheikunde","biologie","aardrijkskunde","engels"]);
   if(infoVakken.has(s.id)){
    const info=el("a","subject-info-link","Over dit vak");
    info.href=s.id+"/info.html";
    info.setAttribute("aria-label","Meer informatie over "+s.naam);
    section.append(info);
   }
   /* Leerlijnen: labs op volgorde per onderwerp (besluit JT 29-12-2026). Alleen als dit vak gekozen is. */
   const LEERLIJNEN={natuurkunde:["natuurkunde/leerlijnen/index.html","Leerlijnen: labs op volgorde"],scheikunde:["scheikunde/leerlijnen/index.html","Leerlijnen: labs op volgorde"]};
   if(vak.value===s.id&&LEERLIJNEN[s.id]){
    const lijn=el("a","subject-info-link",LEERLIJNEN[s.id][1]);
    lijn.href=LEERLIJNEN[s.id][0];
    section.append(lijn);
   }
   section.append(topicList);
   content.append(section);
  }
  if(!count)content.append(el("p","card","Geen resultaten. Verander je zoekopdracht of filters."));
  target.replaceChildren(content);
  gewoneKaarten=volgendeKaarten;
  if(counter)counter.textContent=count+" "+(count===1?"onderdeel gevonden":"onderdelen gevonden")+(vak.value==="all"?"":" bij "+(visibleSubjects.find(s=>s.id===vak.value)?.naam||"dit vak"));
  markeerTegels();
 };
 [q,level,bouw,kind].forEach(x=>x.addEventListener(x===q?"input":"change",()=>{remember();render()}));
 vak.addEventListener("change",()=>{toonAlles=vak.value==="all";remember(true);render()});
 document.querySelectorAll("[data-filter-vak]").forEach(a=>a.addEventListener("click",e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();if(a.dataset.filterVak==="all")return kiesAlles();
  toonAlles=false;q.value="";level.value="all";bouw.value="all";kind.value="all";vak.value=a.dataset.filterVak;remember(true);render();
  focusResult(target.querySelector("h2")||$("resultatenkop"));
 }));
 function focusResult(heading=$("resultatenkop")){
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:"start",behavior:"auto"});
 }
 form.addEventListener("submit",event=>{
  event.preventDefault();
  focusResult();
 });
 const reset=$("reset-filters");if(reset)reset.addEventListener("click",()=>{toonAlles=true;q.value="";vak.value="all";level.value="all";bouw.value="all";kind.value="all";remember(true);render();q.focus()});
 window.addEventListener("popstate",()=>{toonAlles=location.hash===ALLE_HASH;restore(history.state?.oefenlabHome);render()});
 window.addEventListener("hashchange",()=>{toonAlles=location.hash===ALLE_HASH;vak.value=fromHash();render()});
 /* Terug uit een onderdeel: zelfde filters, en dezelfde tegel op dezelfde plek (gedeeld/plek.js). */
 const plek=window.OefenlabPlek;
 if(plek){
  plek.extra=snapshot;
  plek.naam=()=>q.value.trim()?"zoekresultaten":vak.value!=="all"?vakVan(vak.value).naam:toonAlles?"alle vakken":"de startpagina";
 }
 restore(history.state?.oefenlabHome||plek?.herstel?.extra);
 /* Oude #wiskunde-links omvatten ook het vroegere rekenaanbod. Nieuwe #vak-wiskunde-links kiezen uitsluitend Wiskunde.
    Filters leven in de browsergeschiedenis en, voor het teruggaan, in sessionStorage van dit tabblad. Er is geen netwerkverzoek nodig. */
 history.replaceState({...history.state,oefenlabHome:snapshot()},"");
 form.inert=false;
 results.hidden=false;
 render();
 plek?.toon();
}
document.addEventListener("DOMContentLoaded",mountHome);
