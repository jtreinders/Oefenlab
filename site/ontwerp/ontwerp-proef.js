/* Geïsoleerde ontwerp-preview; de catalogus wordt gelezen uit de actuele onderdelen.js. */
const $=id=>document.getElementById(id);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function mountHome(){
 const target=$("results");if(!target)return;
 const catalog=window.ONDERDELEN||[],original=window.VAKKEN||[];
 const rekenen={id:"rekenen",naam:"Rekenen",kleur:"#0e7490"};
 const subjects=[...original];
 if(catalog.some(x=>x.vak==="wiskunde"&&x.onderwerp==="rekenen"))subjects.splice(subjects.findIndex(s=>s.id==="wiskunde")+1,0,rekenen);
 const vakVan=item=>item.vak==="wiskunde"&&item.onderwerp==="rekenen"?"rekenen":item.vak;
 const subjectNav=$("subject-nav");
 if(subjectNav){
  for(const s of subjects){
   const a=el("a","tile",s.naam);a.href="#vak-"+encodeURIComponent(s.id);a.dataset.filterVak=s.id;a.style.setProperty("--accent",s.kleur);subjectNav.append(a);
  }
 }
 const q=$("q"),vak=$("subject"),level=$("level"),kind=$("kind");
 vak.replaceChildren(new Option("Alle vakken","all"),...subjects.map(s=>new Option(s.naam,s.id)));
 const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));const id=h.startsWith("vak-")?h.slice(4):"";return subjects.some(s=>s.id===id)?id:"all"};
 vak.value=fromHash();
 const kinds=[...new Set(catalog.map(x=>x.soort).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"nl"));
 kind.replaceChildren(new Option("Alle soorten","all"),...kinds.map(x=>new Option(x,x)));
 /* Niveaus blijven letterlijke labels, dus geen schijnprecisie met substringfilters. */
 const levels=[...new Set(catalog.map(x=>x.niveau).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"nl"));
 level.replaceChildren(new Option("Alle niveaulabels","all"),...levels.map(x=>new Option(x,x)));
 const render=()=>{
  target.replaceChildren();let count=0;
  const needle=q.value.trim().toLocaleLowerCase("nl");
  for(const s of subjects){
   if(vak.value!=="all"&&vak.value!==s.id)continue;
   const matches=catalog.filter(x=>vakVan(x)===s.id&&(level.value==="all"||x.niveau===level.value)&&(kind.value==="all"||x.soort===kind.value)&&(!needle||[x.titel,x.tekst,x.soort,x.niveau].some(v=>String(v||"").toLocaleLowerCase("nl").includes(needle))));
   if(!matches.length)continue;
   const section=el("section","stack"),head=el("h2","subject",s.naam);head.style.setProperty("--accent",s.kleur);section.append(head);
   const grid=el("div","grid");
   for(const item of matches){count++;const link=el("a","tile");link.href="../"+(item.bestand||item.varianten?.[0]?.bestand||"#");link.style.setProperty("--accent",s.kleur);if(item.plaatje){const img=el("img","tile-image");img.src="../"+item.plaatje;img.alt="";img.loading="lazy";img.addEventListener("error",()=>img.remove(),{once:true});link.append(img)}link.append(el("strong","",item.titel),el("span","pill",[item.niveau,item.soort].filter(Boolean).join(" · ")),el("p","muted",item.tekst||""));grid.append(link)}
   section.append(grid);target.append(section);
  }
  if(!count)target.append(el("p","card","Geen resultaten. Verander je zoekopdracht of filters."));
  const counter=$("result-count");if(counter)counter.textContent=count+" "+(count===1?"onderdeel gevonden":"onderdelen gevonden");
  document.querySelectorAll("[data-filter-vak]").forEach(a=>{const active=vak.value===a.dataset.filterVak;a.classList.toggle("is-active",active);if(active)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
 };
 [q,vak,level,kind].forEach(x=>x.addEventListener(x===q?"input":"change",render));
 document.querySelectorAll("[data-filter-vak]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();location.hash="vak-"+encodeURIComponent(a.dataset.filterVak);vak.value=a.dataset.filterVak;render();target.scrollIntoView({block:"start",behavior:"auto"})}));
 const reset=$("reset-filters");if(reset)reset.addEventListener("click",()=>{q.value="";vak.value="all";level.value="all";kind.value="all";history.replaceState(null,"",location.pathname+location.search);render();q.focus()});
 window.addEventListener("hashchange",()=>{vak.value=fromHash();render()});
 render();
}
function mountLab(){
 const content=$("mode-content");if(!content)return;
 const buttons=[...document.querySelectorAll("[data-mode]")],saved={answer:"",feedback:"",feedbackClass:"feedback hidden",force:"40"};
 const info={u:{heading:"Uitleg — Begrijpen",text:"Een kracht teken je als een pijl. De richting, lengte en het aangrijpingspunt geven de kracht weer.",cls:"content-u"},o:{heading:"Oefenen — Toepassen",text:"Teken een kracht van 40 N naar rechts. Gebruik de schaal 1 cm = 10 N.",cls:"content-o"},v:{heading:"Vrij proberen — Ontdekken",text:"Verander zelf de grootte van de kracht en bekijk het effect.",cls:"content-v"}};
 function choose(id){
  buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===id)));
  content.className="card stack "+info[id].cls;content.replaceChildren(el("h2","",info[id].heading),el("p","",info[id].text));
  if(id==="o"){
   content.append(el("p","muted","Opdracht 1 van 8 (demonstratie)"));
   const ans=el("input","field");ans.type="number";ans.step="any";ans.value=saved.answer;ans.placeholder="Lengte in cm";ans.setAttribute("aria-label","Lengte van de pijl in centimeter");ans.addEventListener("input",()=>saved.answer=ans.value);content.append(ans);
   const actions=el("div","row"),check=el("button","","Controleer"),hint=el("button","secondary","Hint"),feedback=el("div",saved.feedbackClass,saved.feedback);
   check.onclick=()=>{const good=ans.value.trim()!==""&&Number(ans.value)===4;saved.feedbackClass="feedback"+(good?"":" bad");saved.feedback=good?"✓ Goed: 40 ÷ 10 = 4 cm.":"✕ Nog niet goed. Deel 40 N door 10 N per cm.";feedback.className=saved.feedbackClass;feedback.textContent=saved.feedback};
   hint.onclick=()=>{saved.feedbackClass="feedback hint";saved.feedback="Hint: deel de kracht door de schaalwaarde.";feedback.className=saved.feedbackClass;feedback.textContent=saved.feedback};
   actions.append(check,hint);content.append(actions,feedback);
  }else if(id==="v"){
   const label=el("label","","Kracht (N): "),range=el("input");range.type="range";range.min="0";range.max="100";range.value=saved.force;const out=el("output","",saved.force+" N");
   range.addEventListener("input",()=>{saved.force=range.value;out.textContent=saved.force+" N"});label.append(range,out);content.append(label);
  }
 }
 buttons.forEach(b=>b.addEventListener("click",()=>choose(b.dataset.mode)));
 choose("o");
}
document.addEventListener("DOMContentLoaded",()=>{mountHome();mountLab()});
