// Uitleg in stappen voor Titreren en Bloed: stipjes, Vorige/Volgende en Speel alles af.
// beeld(stap) zet het beeld naast de tekst; zichtbaar() zegt of het tabblad Uitleg open is.
const $=id=>document.getElementById(id);
// hulp = de hulpteksten bij de stappen (gedeeld/uitleghulp.js, als gewoon script in de pagina).
export function maakStapper({stappen,beeld,zichtbaar,hulp,duur=9500}){
 let stap=0,speelt=false,klok=null;
 const laatste=stappen.length-1;
 const knop=()=>{$('stap-speel').textContent=speelt?'⏸ Pauze':stap===laatste?'↺ Speel opnieuw af':'▶ Speel alles af';};
 const stop=()=>{speelt=false;clearTimeout(klok);knop();};
 const toon=()=>{
  const s=stappen[stap];
  $('stappen-teller').textContent=`Stap ${stap+1} van ${stappen.length}`;
  $('stap-titel').textContent=s.t;$('stap-tekst').textContent=s.p;$('stap-formule').textContent=s.f;
  $('stap-hulp').innerHTML=UitlegHulp.html(s.id,hulp,{titel:s.t,laatste:stap===laatste});
  $('vorige').disabled=stap===0;$('volgende').disabled=stap===laatste;
  [...$('stap-stippen').children].forEach((b,i)=>{b.className=i<stap?'done':i===stap?'on':'';if(i===stap)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  knop();beeld(s);
 };
 const ga=(i,zelf=true)=>{if(zelf)stop();stap=Math.max(0,Math.min(laatste,i));toon();};
 const speel=()=>{klok=setTimeout(()=>{if(!speelt)return;if(!zichtbaar()){stop();return;}ga(stap+1,false);if(stap<laatste)speel();else stop();},duur);};
 $('stap-stippen').replaceChildren(...stappen.map((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Stap ${i+1}: ${s.t}`);b.onclick=()=>ga(i);return b;}));
 $('vorige').onclick=()=>{ga(stap-1);if(stap===0)$('volgende').focus();};
 $('volgende').onclick=()=>{ga(stap+1);if(stap===laatste)$('stap-speel').focus();};
 $('stap-speel').onclick=()=>{if(speelt){stop();return;}if(stap===laatste)ga(0);speelt=true;knop();speel();};
 const gaNaarStap=id=>{const i=stappen.findIndex(s=>s.id===id);if(i>=0)ga(i);return i>=0;};
 UitlegHulp.koppel({gaNaar:gaNaarStap});
 // hulp openen stopt Speel alles af: anders verdwijnt de hulp bij de volgende stap
 $('stap-hulp').addEventListener('click',e=>{if(e.target.closest('.uh-knop'))stop();});
 // hervat() is waar als de leerling terugkomt van een link in een hulptekst; de stap staat dan klaar
 return {toon,stop,hervat:()=>gaNaarStap(UitlegHulp.hervat())};
}
