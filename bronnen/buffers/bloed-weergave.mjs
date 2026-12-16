// Tabbladen en grafiekkeuze van de Bloed-pagina; de rekenkern en grafieken blijven ongemoeid.
import {volgorde} from './schudden.mjs';
const $=id=>document.getElementById(id);
// de voorspelvraag: het goede antwoord niet altijd op dezelfde plek
{const k=[...document.querySelectorAll('.antwoord')];if(k.length)k[0].parentElement.append(...volgorde(k.length).map(i=>k[i]));}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));
  for(const t of ['oefenen','proberen','uitleg'])$('tab-'+t).classList.toggle('hidden',t!==b.dataset.tab);
}));
function kies(g){
  document.querySelectorAll('[data-grafiek]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.grafiek===g)));
  document.querySelectorAll('[data-grafiekpaneel]').forEach(p=>p.hidden=p.dataset.grafiekpaneel!==g);
  try{localStorage.setItem('buffers_bloed_grafiek',g);}catch(e){}
}
document.querySelectorAll('[data-grafiek]').forEach(b=>b.addEventListener('click',()=>kies(b.dataset.grafiek)));
// zuurstofregelaars tonen vanzelf de zuurstofgrafiek
for(const id of ['pO2','hbPh'])$(id)?.addEventListener('input',()=>kies('hb'));
$('co2')?.addEventListener('input',()=>{if(!document.querySelector('[data-grafiek="conc"][aria-pressed="true"]'))kies('ph');});
try{const g=localStorage.getItem('buffers_bloed_grafiek');if(['ph','conc','hb'].includes(g))kies(g);}catch(e){}
