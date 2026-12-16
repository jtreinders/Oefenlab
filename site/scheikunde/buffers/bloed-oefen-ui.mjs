// Oefenen bij Buffer in je bloed: de voorspelvraag en het leerpad, met het beeld ernaast.
import {STAPPEN,isGoed} from './bloed-oefenen.mjs';
import {volgorde} from './schudden.mjs';
import {maakVoordoen} from './voordoen.mjs';
const $=id=>document.getElementById(id);
let stap=0,afgerond=false,mis=false,goed=0,beeld=()=>{},laatste=null;
const toonBeeld=b=>{laatste=b;beeld(b);};
const fb=(id,soort,t)=>{const e=$(id);e.className=soort?'fb '+soort:'';e.textContent=t;};
/* ---------- voorspelvraag ---------- */
{const k=[...document.querySelectorAll('.antwoord')];k[0].parentElement.append(...volgorde(k.length).map(i=>k[i]));
 for(const b of k)b.addEventListener('click',()=>{
  if(b.dataset.goed==='1'){fb('feedback','good','Juist: de concentraties veranderen; bij dezelfde temperatuur blijft K′z gelijk.');b.classList.add('ok');toonBeeld({g:'ph',co2:0,naar:10});}
  else{fb('feedback','bad','Niet juist. '+b.dataset.fout+' Probeer het nog een keer.');b.classList.add('no');}});
 $('hint').addEventListener('click',()=>fb('feedback','hint','Hint: schrijf K′z = [H₃O⁺][HCO₃⁻]/[CO₂*]. Bij constante temperatuur moet de nieuwe toestand opnieuw aan deze verhouding voldoen.'));}
/* ---------- leerpad ---------- */
function toon(){
 const s=STAPPEN[stap];afgerond=false;mis=false;
 $('leerpadVoortgang').textContent=`Stap ${stap+1} van ${STAPPEN.length} · ${goed} in één keer goed`;$('leerpadVraag').textContent=s.vraag;
 $('leerpadOpties').replaceChildren(...volgorde(s.opties.length).map(i=>{const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.i=i;b.textContent=s.opties[i];b.onclick=()=>kies(i,b);return b;}));
 fb('leerpadFeedback','','');$('leerpadVerder').disabled=true;$('leerpadHint').disabled=false;$('leerpadVerder').textContent=stap===STAPPEN.length-1?'Opnieuw oefenen':'Volgende stap';
 if(!document.getElementById('tab-oefenen').classList.contains('hidden'))toonBeeld(s.beeld);else laatste=s.beeld;
}
function kies(i,b,voor=false){
 if(afgerond)return;const s=STAPPEN[stap];
 if(!isGoed(stap,i)){mis=true;b.classList.add('no');b.disabled=true;fb('leerpadFeedback','bad',`Nog niet juist. ${s.fout[i]} Probeer het nog een keer.`);return;}
 afgerond=true;if(!mis&&!voor)goed++;b.classList.add('ok');
 const eind=stap===STAPPEN.length-1?` Je had ${goed} van de ${STAPPEN.length} stappen in één keer goed.`:'';
 fb('leerpadFeedback',voor?'info':'good',(voor?'Voorgedaan. ':'Goed. ')+s.uitleg+eind);
 $('leerpadVoortgang').textContent=`Stap ${stap+1} van ${STAPPEN.length} · ${goed} in één keer goed`;
 $('leerpadVerder').disabled=false;$('leerpadHint').disabled=true;$('leerpadOpties').querySelectorAll('button').forEach(x=>x.disabled=true);toonBeeld(s.na);
}
$('leerpadHint').addEventListener('click',()=>fb('leerpadFeedback','hint',STAPPEN[stap].hint));
$('leerpadVerder').addEventListener('click',()=>{if(!afgerond)return;stap=(stap+1)%STAPPEN.length;if(!stap)goed=0;toon();});
maakVoordoen('voor-bloed','tab-oefenen',async({wacht})=>{
 if(afgerond)return;const nu=stap,s=STAPPEN[nu];fb('leerpadFeedback','info',s.hint);await wacht(2600);
 if(stap===nu&&!afgerond)kies(s.goed,$('leerpadOpties').querySelector(`[data-i="${s.goed}"]`),true);
});
toon();
export function koppelBeeld(f){beeld=f;return ()=>beeld(laatste);}
