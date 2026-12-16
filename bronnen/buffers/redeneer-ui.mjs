// Redeneren met buffers: ronde van zeven vragen, met het deeltjesvenster ernaast.
import {redeneerVragen,beoordeelRedenering} from './redeneren.mjs';
import {volgorde} from './schudden.mjs';
import {maakVatbeeld,beginbuffer,voegToe} from './vat-beeld.mjs';
const $=id=>document.getElementById(id);
let ronde=[],nr=0,goed=0,pogingen=0,vraag=null,beeld=null;
const SOORT={acid:'zuur',base:'base'},NA={acid:n=>`${n} mmol zoutzuur toegevoegd.`,base:n=>`${n} mmol natronloog toegevoegd.`,water:()=>'1,8 L water bij 0,2 L buffer: evenveel deeltjes, maar minder per liter.'};
function nieuweRonde(){ronde=volgorde(redeneerVragen.length);nr=0;goed=0;toon();}
function feedback(soort,t){const f=$('reden-feedback');f.className=soort?'fb '+soort:'';f.textContent=t;}
function toon(){
 vraag=redeneerVragen[ronde[nr]];pogingen=0;
 $('reden-status').textContent=`Vraag ${nr+1} van ${ronde.length} · ${goed} in één keer goed`;
 $('reden-titel').textContent=vraag.titel;$('reden-vraag').textContent=vraag.vraag;feedback('','');$('reden-volgende').hidden=true;
 $('reden-bijschrift').textContent='Dit zit er in de oplossing.';beeld.begin(beginbuffer(vraag.beeld.paar));
 $('reden-opties').replaceChildren(...volgorde(vraag.opties.length).map(i=>{const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.i=i;b.textContent=vraag.opties[i];b.onclick=()=>kies(i,b);return b;}));
}
function kies(i,b){
 const r=beoordeelRedenering(vraag,i);pogingen++;
 if(r.ok){if(pogingen===1)goed++;b.classList.add('ok');klaar('good',r.feedback);return;}
 b.classList.add('no');b.disabled=true;
 if(pogingen===1){feedback('bad',`Niet correct. ${vraag.fout[i]} Probeer het nog eens.`);return;}
 $('reden-opties').querySelector(`[data-i="${vraag.goed}"]`).classList.add('ok');klaar('bad',`Niet correct. ${vraag.fout[i]} Het goede antwoord staat nu groen. ${vraag.toelichting}`);
}
function klaar(soort,t){
 feedback(soort,t);$('reden-opties').querySelectorAll('button').forEach(k=>k.disabled=true);
 $('reden-status').textContent=`Vraag ${nr+1} van ${ronde.length} · ${goed} in één keer goed`;
 const {paar,wat,n}=vraag.beeld;if(wat){beeld.toon(voegToe(beginbuffer(paar),wat,n),SOORT[wat]);$('reden-bijschrift').textContent=NA[wat](n);}
 const v=$('reden-volgende');v.hidden=false;v.textContent=nr<ronde.length-1?'Volgende vraag →':'Bekijk je resultaat';v.onclick=()=>{nr++;nr<ronde.length?toon():resultaat();};v.focus({preventScroll:true});
}
function resultaat(){
 $('reden-status').textContent='Resultaat';$('reden-titel').textContent=`${goed} van ${ronde.length} in één keer goed`;$('reden-vraag').textContent='';$('reden-opties').replaceChildren();
 feedback(goed>=6?'good':'info',goed>=6?'Goed gedaan! Ga door met rekenen.':'Kijk nog eens bij Uitleg, stap 2 tot en met 4. Doe daarna de ronde opnieuw.');
 const v=$('reden-volgende');v.hidden=false;v.textContent='Nog een ronde';v.onclick=nieuweRonde;
}
export function startRedeneren(){beeld=maakVatbeeld({canvas:$('reden-vat'),ph:$('reden-ph'),telling:$('reden-telling'),legenda:$('reden-legenda')});nieuweRonde();}
