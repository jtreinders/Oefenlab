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
