// Presentatiekeuzes voor Vrij proberen; rekenkern en bestaande bediening blijven ongemoeid.
const proberen=document.getElementById('proberen');
const nav=proberen?.querySelector('.buffers-keuze');
const panels=[...proberen.querySelectorAll('[data-buffer-panel]')];
const details=document.getElementById('berekening-details');
function selecteer(keuze){
  for(const knop of nav.querySelectorAll('[data-buffer-view]'))knop.setAttribute('aria-pressed',String(knop.dataset.bufferView===keuze));
  for(const panel of panels)panel.hidden=!(keuze==='alles'||panel.dataset.bufferPanel===keuze||(keuze==='berekening'&&panel.dataset.bufferPanel==='instellen'));
  if(details){if(keuze==='berekening')details.open=true;else if(keuze!=='alles')details.open=false;}
  // De berekening deelt de rechterkolom met de actuele pH, maar heeft een eigen snelkeuze.
  if(keuze==='berekening')details?.scrollIntoView({block:'nearest',behavior:'instant'});
}
if(nav){
  nav.addEventListener('click',event=>{const knop=event.target.closest('[data-buffer-view]');if(knop&&nav.contains(knop))selecteer(knop.dataset.bufferView)});
  selecteer('instellen');
}
