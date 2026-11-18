/* Homepage B. Catalogus en bestaande bestemmingen blijven in onderdelen.js. */
const $=id=>document.getElementById(id);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function mountHome(){
 const target=$("results");if(!target)return;
 const site=window.SITE||{};
 $("titel").textContent=site.titel||"Oefenlab";document.title=site.titel||"Oefenlab";
 $("ondertitel").textContent=site.ondertitel||"";$("voettekst").textContent=site.voettekst||"";
 // De daadwerkelijke publicatieversie komt uit versie.json, niet uit een ongepubliceerde PR.
 // Alleen op jtreinders.nl: lokaal en in de controles bestaat versie.json niet (dat gaf een 404).
 const versionNode=$("siteversie");if(versionNode&&/(^|\.)jtreinders\.nl$/.test(location.hostname)){fetch("versie.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(v=>{if(v&&typeof v.siteversie==="string"&&/^v[0-9]+\.[0-9]{3}$/.test(v.siteversie))versionNode.textContent=" · "+v.siteversie;else if(v&&typeof v.commit==="string"&&/^[0-9a-f]{40}$/.test(v.commit))versionNode.textContent=" · release "+v.commit.slice(0,12);}).catch(()=>{});}
 if(!Array.isArray(window.ONDERDELEN)||!Array.isArray(window.VAKKEN)||!window.HOME_NIVEAUS){
  target.append(el("p","card","De lijst met onderdelen kan niet worden gelezen. Probeer de pagina opnieuw te laden."));return;
 }
 const catalog=window.ONDERDELEN,original=window.VAKKEN;
 const vakVan=item=>item.vak;
 const visibleSubjects=original.filter(s=>catalog.some(x=>x.vak===s.id));
 const subjectNav=$("subject-nav");
 if(subjectNav){
  subjectNav.replaceChildren(); // Statische crawlerlinks uit index.html vervangen.
  for(const s of [{id:"all",naam:"Alles",kleur:"#16233b"},...visibleSubjects]){
   const a=el("a","tile",s.naam);a.href=s.id==="all"?"#":"#vak-"+encodeURIComponent(s.id);a.setAttribute("aria-label",s.id==="all"?"Toon alle vakken":"Toon vak "+s.naam);if(s.id==="rekenen"){a.href="rekenen/start/index.html";a.setAttribute("aria-label","Open Reken & Bouw")}else a.dataset.filterVak=s.id;a.style.setProperty("--accent",s.kleur);subjectNav.append(a);
  }
 }
 const q=$("q"),vak=$("subject"),level=$("level"),bouw=$("bouw"),kind=$("kind");
 // De springlink verplaatst alleen focus; hij mag geen vakfilter of geschiedenis wijzigen.
 document.querySelector('.skip-link').addEventListener('click',e=>{e.preventDefault();q.focus()});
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
 const render=()=>{
  target.replaceChildren();let count=0;
  const needle=q.value.trim().toLocaleLowerCase("nl");
  for(const s of visibleSubjects){
   if(vak.value!=="all"&&vak.value!==s.id&&!(location.hash==="#wiskunde"&&vak.value==="wiskunde"&&s.id==="rekenen"))continue;
   const matches=catalog.filter(x=>vakVan(x)===s.id&&window.HOME_NIVEAUS.matches(x,level.value,bouw.value)&&(kind.value==="all"||x.soort===kind.value)&&(!needle||[x.titel,x.tekst,x.soort,window.HOME_NIVEAUS.label(x.schooltype,"school"),window.HOME_NIVEAUS.label(x.bouw,"bouw"),s.naam,(original.find(v=>v.id===x.vak)?.onderwerpen||[]).find(t=>t.id===x.onderwerp)?.naam,...(x.varianten||[]).map(v=>v.naam)].some(v=>String(v||"").toLocaleLowerCase("nl").includes(needle))));
   if(!matches.length)continue;
   const section=el("section","stack"),head=el("h2","subject",s.naam);head.id="result-vak-"+s.id;head.tabIndex=-1;head.style.setProperty("--accent",s.kleur);section.setAttribute("aria-labelledby",head.id);section.append(head);
   const source=original.find(v=>v.id===s.id);
   const topics=[...(source?.onderwerpen||[])];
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
   target.append(section);
  }
  if(!count)target.append(el("p","card","Geen resultaten. Verander je zoekopdracht of filters."));
  const counter=$("result-count");if(counter)counter.textContent=count+" "+(count===1?"onderdeel gevonden":"onderdelen gevonden")+(vak.value==="all"?"":" bij "+(visibleSubjects.find(s=>s.id===vak.value)?.naam||"dit vak"));
  document.querySelectorAll("[data-filter-vak]").forEach(a=>{const active=vak.value===a.dataset.filterVak;a.classList.toggle("is-active",active);if(active)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
 };
 [q,level,bouw,kind].forEach(x=>x.addEventListener(x===q?"input":"change",()=>{remember();render()}));
 vak.addEventListener("change",()=>{remember(true);render()});
 document.querySelectorAll("[data-filter-vak]").forEach(a=>a.addEventListener("click",e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();q.value="";level.value="all";bouw.value="all";kind.value="all";vak.value=a.dataset.filterVak;remember(true);render();
  const heading=target.querySelector("h2");if(heading){heading.focus({preventScroll:true});heading.scrollIntoView({block:"start",behavior:"auto"})}
 }));
 const reset=$("reset-filters");if(reset)reset.addEventListener("click",()=>{q.value="";vak.value="all";level.value="all";bouw.value="all";kind.value="all";remember(true);render();q.focus()});
 window.addEventListener("popstate",()=>{restore(history.state?.oefenlabHome);render()});
 window.addEventListener("hashchange",()=>{vak.value=fromHash();render()});
 restore(history.state?.oefenlabHome);
 /* Oude #wiskunde-links omvatten ook het vroegere rekenaanbod. Nieuwe #vak-wiskunde-links kiezen uitsluitend Wiskunde.
    Filters leven alleen in de browsergeschiedenis; er is geen opslag of netwerkverzoek nodig. */
 history.replaceState({...history.state,oefenlabHome:snapshot()},"");
 render();
}
document.addEventListener("DOMContentLoaded",mountHome);
