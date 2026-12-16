// Doe alles voor: gedeelde bediening. De opgave zelf vult de aanroeper in.
const $=id=>document.getElementById(id);
const rustig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// Getal zoals een leerling het intikt: 4,87 of 3,16e-5
export function alsAntwoord(x){const a=Math.abs(x);if(a!==0&&(a<.001||a>=1e5))return x.toExponential(3).replace('.',',').replace('e+','e');return String(Number(x.toPrecision(5))).replace('.',',');}
// Stopt vanzelf als het blok uit beeld gaat (ander onderdeel of tabblad).
export function maakVoordoen(knopId,blokId,doe){
 const knop=$(knopId);let bezig=false;
 const stop=Symbol('stop'),check=()=>{if(!$(blokId).offsetParent)throw stop;};
 const wacht=async ms=>{await new Promise(ok=>setTimeout(ok,rustig()?0:ms));check();};
 const vul=async(id,t)=>{const e=$(id);e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}));await wacht(900);};
 knop.onclick=async()=>{if(bezig)return;bezig=true;const tekst=knop.textContent;knop.textContent='Kijk mee …';knop.setAttribute('aria-disabled','true');
  try{await doe({wacht,vul});}catch(e){if(e!==stop)throw e;}
  finally{bezig=false;knop.textContent=tekst;knop.removeAttribute('aria-disabled');}};
}
