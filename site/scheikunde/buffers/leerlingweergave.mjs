// Onderdeelkeuze in Vrij proberen: Deeltjes, Grafieken, Berekening of Structuur.
// De rekenkern en de instellingen blijven ongemoeid als je wisselt.
const proberen=document.getElementById('proberen');
const nav=proberen?.querySelector('.buffers-keuze');
const panels=[...(proberen?.querySelectorAll('[data-buffer-panel]')||[])];
function selecteer(keuze){
  for(const knop of nav.querySelectorAll('[data-buffer-view]'))knop.setAttribute('aria-pressed',String(knop.dataset.bufferView===keuze));
  for(const panel of panels)panel.hidden=panel.dataset.bufferPanel!==keuze;
  try{localStorage.setItem('buffers_weergave',keuze);}catch(e){}
  // grafieken krijgen pas een breedte als ze zichtbaar zijn: teken opnieuw
  window.dispatchEvent(new Event('buffers-herteken'));
}
if(nav){
  nav.addEventListener('click',event=>{const knop=event.target.closest('[data-buffer-view]');if(knop&&nav.contains(knop))selecteer(knop.dataset.bufferView)});
  let start='deeltjes';try{const k=localStorage.getItem('buffers_weergave');if(panels.some(p=>p.dataset.bufferPanel===k))start=k;}catch(e){}
  selecteer(start);
}

// Oefenen: eerst een lijst met onderdelen, daarna één onderdeel tegelijk (zoals in het Titreerlab).
const lijst=document.getElementById('oefenlijst');
const keuze=document.getElementById('oefenkeuze');
const terug=document.getElementById('oefenterug');
const BLOKKEN=['redeneerblok','oefenen','oude-casus','combi-blok','vrije-chemie','examenblok','examenvragen-blok'];
const lees=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f;}catch(e){return f;}};
let geopend=new Set(lees('buffers_oefenen',[]));
function status(id){
  const v=lees('buffers_voortgang',{})||{};
  if(id==='oefenen'&&Number.isSafeInteger(v.good)&&v.good>0)return `${v.good} goed`;
  if(id==='examenblok'&&Array.isArray(v.examHistory)&&v.examHistory.length)return `${v.examHistory.length} afgerond`;
  if(id==='examenvragen-blok'){const e=lees('buffers_examenvragen',{})||{};const n=Object.values(e).filter(Boolean).length;if(n)return `${n} van 4 af`;}
  return geopend.has(id)?'geoefend':'nog niet gedaan';
}
function toonLijst(){
  for(const id of BLOKKEN)document.getElementById(id)?.classList.add('hidden');
  keuze.classList.remove('hidden');terug.classList.add('hidden');
  const eerste=BLOKKEN.find(id=>!geopend.has(id));
  for(const li of lijst.children){li.querySelector('.status').textContent=status(li.dataset.start);li.classList.toggle('volgende',li.dataset.start===eerste);}
}
function toonBlok(id){
  for(const b of BLOKKEN)document.getElementById(b)?.classList.toggle('hidden',b!==id);
  keuze.classList.add('hidden');terug.classList.remove('hidden');
  const li=lijst.querySelector(`[data-start="${id}"]`);
  document.getElementById('oefen-plek').textContent=`Onderdeel ${[...lijst.children].indexOf(li)+1} van ${BLOKKEN.length}`;
  geopend.add(id);try{localStorage.setItem('buffers_oefenen',JSON.stringify([...geopend]));}catch(e){}
  window.scrollTo?.({top:0});
  document.getElementById('naar-oefenlijst').focus({preventScroll:true});
}
if(lijst){
  lijst.addEventListener('click',e=>{const b=e.target.closest('button');const li=b?.closest('li');if(li)toonBlok(li.dataset.start);});
  document.getElementById('naar-oefenlijst').addEventListener('click',()=>{toonLijst();lijst.querySelector('li.volgende button, li button')?.focus();});
  window.addEventListener('buffers-tab',()=>{if(!document.getElementById('oefenwerk').classList.contains('hidden'))toonLijst();});
  toonLijst();
}
