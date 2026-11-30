/* De homepage gebruikt de catalogus en de bestaande classificaties uit onderdelen.js. */
const $=id=>document.getElementById(id);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function mountHome(){
 const target=$("results");
 const results=$("zoekresultaten");
 const form=$("home-search");
 const site=window.SITE||{};
 if(site.voettekst) $("voettekst").textContent=site.voettekst;
 // De daadwerkelijke publicatieversie komt uit versie.json, niet uit een ongepubliceerde PR.
 // Alleen op jtreinders.nl: lokaal en in de controles bestaat versie.json niet (dat gaf een 404).
 const versionNode=$("siteversie");if(versionNode&&/(^|\.)jtreinders\.nl$/.test(location.hostname)){fetch("versie.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(v=>{if(v&&typeof v.siteversie==="string"&&/^v[0-9]+\.[0-9]{3}$/.test(v.siteversie))versionNode.textContent=" · "+v.siteversie;else if(v&&typeof v.commit==="string"&&/^[0-9a-f]{40}$/.test(v.commit))versionNode.textContent=" · release "+v.commit.slice(0,12);}).catch(()=>{});}
 if(!Array.isArray(window.ONDERDELEN)||!Array.isArray(window.VAKKEN)||!window.HOME_NIVEAUS){
  form.replaceWith(el("p","card","De lijst met onderdelen kan niet worden gelezen. Je kunt hieronder wel een vak kiezen."));return;
 }
 const catalog=window.ONDERDELEN,original=window.VAKKEN;
 const visibleSubjects=original.filter(s=>catalog.some(x=>x.vak===s.id));
 const subjectNav=$("subject-nav");
 const fallbackTiles=new Map([...subjectNav.children].map(tile=>[tile.dataset.vakTegel,tile]));
 const toolIds=new Set(["toetslab","presentatielab","examentrainer"]);
 const tiles=visibleSubjects.filter(s=>!toolIds.has(s.id)).map(subject=>{
  const tile=fallbackTiles.get(subject.id)||el("a","vak-tegel",subject.naam);
  tile.dataset.vakTegel=subject.id;
  if(subject.id!=="rekenen"){
   tile.href="#vak-"+encodeURIComponent(subject.id);
   tile.dataset.filterVak=subject.id;
  }
  return tile;
 });
 subjectNav.replaceChildren(...tiles);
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
 }
 const snapshot=()=>({q:q.value,level:level.value,bouw:bouw.value,kind:kind.value});
 function remember(push=false){
  const hash=!push&&vak.value==="wiskunde"&&location.hash==="#wiskunde"?"#wiskunde":vak.value==="all"?"":"#vak-"+encodeURIComponent(vak.value);
  const url=location.pathname+location.search+hash;
  history[push?"pushState":"replaceState"]({...history.state,oefenlabHome:snapshot()},"",url);
 }
 const laatsteWijzigingen=document.querySelector(".logboek-home");
 const render=()=>{
  const content=document.createDocumentFragment();let count=0;
  const needle=q.value.trim().toLocaleLowerCase("nl");
  if(laatsteWijzigingen)laatsteWijzigingen.hidden=Boolean(needle)||[vak,kind,level,bouw].some(filter=>filter.value!=="all");
  for(const s of visibleSubjects){
   if(vak.value!=="all"&&vak.value!==s.id&&!(location.hash==="#wiskunde"&&vak.value==="wiskunde"&&s.id==="rekenen"))continue;
   const matches=catalog.filter(x=>x.vak===s.id&&window.HOME_NIVEAUS.matches(x,level.value,bouw.value)&&(kind.value==="all"||x.soort===kind.value)&&(!needle||[x.titel,x.tekst,x.soort,window.HOME_NIVEAUS.label(x.schooltype,"school"),window.HOME_NIVEAUS.label(x.bouw,"bouw"),s.naam,s.onderwerpen?.find(t=>t.id===x.onderwerp)?.naam,...(x.varianten||[]).map(v=>v.naam)].some(v=>String(v||"").toLocaleLowerCase("nl").includes(needle))));
   if(!matches.length)continue;
   const section=el("section","stack"),head=el("h2","subject",s.naam);head.id="result-vak-"+s.id;head.tabIndex=-1;head.style.setProperty("--accent",s.kleur);section.setAttribute("aria-labelledby",head.id);section.append(head);
   const topics=[...(s.onderwerpen||[])];
   const known=topics.map(t=>t.id);
   if(matches.some(x=>!known.includes(x.onderwerp)))topics.push({id:null,naam:"Overig"});
   const topicList=el("div","topic-list");
   for(const topic of topics){
   const list=matches.filter(x=>topic.id===null?!known.includes(x.onderwerp):x.onderwerp===topic.id);
   if(!list.length)continue;
   const topicSection=el("div","stack topic-group n"+Math.min(list.length,4)),topicHead=el("h3","topic-heading",topic.naam),grid=el("div","grid app-grid");
   topicSection.append(topicHead);
   for(const item of list){
    count++;
    const card=el("article","tile app-card");card.style.setProperty("--accent",s.kleur);
    const heading=el("h4"),link=el("a","app-link",item.titel);
    link.href=(item.bestand||item.varianten?.[0]?.bestand||"#");
    if(item.plaatje){
     const img=el("img","tile-image");img.src=item.plaatje;img.alt="";img.loading="lazy";img.width=480;img.height=240;
     img.addEventListener("error",()=>{const fallback=el("p","image-fallback","Afbeelding niet beschikbaar");img.replaceWith(fallback)},{once:true});card.append(img);
    }
    heading.append(link);card.append(heading);
    const labels=el("div","kaartlabels");
    if(item.soort)labels.append(el("span","pill",item.soort));
    for(const value of [window.HOME_NIVEAUS.label(item.schooltype,"school"),window.HOME_NIVEAUS.label(item.bouw,"bouw")])if(value)labels.append(el("span","pill niveau-label",value));
    const KWALITEIT={beta:["Bèta","Dit onderdeel wordt nog verbeterd."],proefversie:["Proefversie","Dit onderdeel is experimenteel en wordt nog getest."],ontwikkeling:["In ontwikkeling","Aan dit onderdeel wordt nog gewerkt. Er kunnen fouten in zitten."]};
    if(KWALITEIT[item.kwaliteitsstatus]){const [label,uitleg]=KWALITEIT[item.kwaliteitsstatus];const badge=el("span","pill kwaliteitslabel kwaliteitslabel-"+item.kwaliteitsstatus,label);badge.title=uitleg;labels.append(badge);}
    if(item.mobiel===false){const badge=el("span","pill mobiellabel","Niet geschikt voor mobiel");badge.title="Werkt het best op een laptop, computer of tablet.";labels.append(badge);}
    if(item.slot)labels.append(el("span","pill slot","met toegangscode"));
    card.append(labels,el("p","muted",item.tekst||""));
    if(item.varianten?.length){
     const variants=el("div","variants");variants.setAttribute("role","group");variants.setAttribute("aria-label","Versies van "+item.titel);
     for(const variant of item.varianten){const a=el("a","variant-link",variant.naam);a.href=variant.bestand;variants.append(a)}
     card.append(variants);
    }
    grid.append(card);
   }
   topicSection.append(grid);topicList.append(topicSection);
   }
   const infoVakken=new Set(["rekenen","wiskunde","natuurkunde","scheikunde","biologie","aardrijkskunde","engels"]);
   if(infoVakken.has(s.id)){
    const info=el("a","subject-info-link","Over dit vak");
    info.href=s.id+"/info.html";
    info.setAttribute("aria-label","Meer informatie over "+s.naam);
    section.append(info);
   }
   section.append(topicList);
   content.append(section);
  }
  if(!count)content.append(el("p","card","Geen resultaten. Verander je zoekopdracht of filters."));
  target.replaceChildren(content);
  const counter=$("result-count");if(counter)counter.textContent=count+" "+(count===1?"onderdeel gevonden":"onderdelen gevonden")+(vak.value==="all"?"":" bij "+(visibleSubjects.find(s=>s.id===vak.value)?.naam||"dit vak"));
  document.querySelectorAll("[data-filter-vak]").forEach(a=>{const active=vak.value===a.dataset.filterVak;if(active)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
 };
 [q,level,bouw,kind].forEach(x=>x.addEventListener(x===q?"input":"change",()=>{remember();render()}));
 vak.addEventListener("change",()=>{remember(true);render()});
 document.querySelectorAll("[data-filter-vak]").forEach(a=>a.addEventListener("click",e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();q.value="";level.value="all";bouw.value="all";kind.value="all";vak.value=a.dataset.filterVak;remember(true);render();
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
 const reset=$("reset-filters");if(reset)reset.addEventListener("click",()=>{q.value="";vak.value="all";level.value="all";bouw.value="all";kind.value="all";remember(true);render();q.focus()});
 window.addEventListener("popstate",()=>{restore(history.state?.oefenlabHome);render()});
 window.addEventListener("hashchange",()=>{vak.value=fromHash();render()});
 restore(history.state?.oefenlabHome);
 /* Oude #wiskunde-links omvatten ook het vroegere rekenaanbod. Nieuwe #vak-wiskunde-links kiezen uitsluitend Wiskunde.
    Filters leven alleen in de browsergeschiedenis; er is geen opslag of netwerkverzoek nodig. */
 history.replaceState({...history.state,oefenlabHome:snapshot()},"");
 form.inert=false;
 results.hidden=false;
 render();
}
document.addEventListener("DOMContentLoaded",mountHome);
