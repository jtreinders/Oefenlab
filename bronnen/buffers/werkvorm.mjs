// Tabbladen van Titreren en Bloed. Het beeld rechts blijft staan; alleen de kolom links wisselt.
// wissel(nieuw,oud) wordt aangeroepen na elke wissel; ?tab= kiest het begin, anders Vrij proberen.
const NAMEN=['oefenen','proberen','uitleg'];
export function maakWerkvormen(wissel){
 let nu=null;
 const kies=naam=>{const oud=nu;nu=naam;
  document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.tab===naam)));
  for(const t of NAMEN)document.getElementById('tab-'+t).classList.toggle('hidden',t!==naam);
  document.body.dataset.werkvorm=naam;if(oud!==naam)wissel(naam,oud);};
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>kies(b.dataset.tab));
 document.querySelectorAll('[data-ga-naar]').forEach(b=>b.onclick=()=>{kies(b.dataset.gaNaar);document.querySelector(`[data-tab="${b.dataset.gaNaar}"]`).focus({preventScroll:true});window.scrollTo({top:0});});
 return {kies,nu:()=>nu,begin:()=>kies({oefen:'oefenen',oefenen:'oefenen',uitleg:'uitleg'}[new URLSearchParams(location.search).get('tab')]||'proberen')};
}
