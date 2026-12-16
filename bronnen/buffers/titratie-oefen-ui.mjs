// Oefenen bij Titreren: vraag links, de proef rechts. Eerst een gerichte aanwijzing, na de tweede fout het antwoord.
import {maakRonde,beoordeel} from './titratie-oefenen.mjs';
import {volgorde} from './schudden.mjs';
import {maakVoordoen} from './voordoen.mjs';
const $=id=>document.getElementById(id);
export function startOefenen(toonProef){
 let ronde=[],nr=0,goed=0,mis=0,voor=false,af=false,aantal=7;
 const fb=(soort,t)=>{const f=$('feedback');f.className=soort?'fb '+soort:'';f.textContent=t;};
 const status=()=>{$('oefen-status').textContent=ronde[nr].soort==='open'?'Laatste vraag · deze kijk je zelf na':`Vraag ${nr+1} van ${aantal} · ${goed} in één keer goed`;};
 const beeld=na=>{const p=ronde[nr].proef;toonProef({...p,verberg:na?[]:p.verberg||[],nu:na,view:p.view});};
 function nieuw(){ronde=maakRonde();aantal=ronde.filter(v=>v.soort!=='open').length;nr=0;goed=0;toon();}
 function toon(){
  const v=ronde[nr];mis=0;voor=false;af=false;fb('','');status();
  $('question-titel').textContent=v.titel;$('question').textContent=v.vraag;$('oefen-volgende').hidden=true;
  for(const id of ['hint','check'])$(id).hidden=false;$('check').hidden=v.soort==='keuze';$('voordoen-rij').hidden=false;$('check').disabled=$('hint').disabled=false;
  $('check').textContent=v.soort==='open'?'Vergelijk met het modelantwoord':'Controleer';
  $('antwoord-getal').hidden=v.soort!=='getal';$('antwoord-open').hidden=v.soort!=='open';
  if(v.soort==='getal'){$('answer-label').textContent=v.label;}
  $('answer').value='';$('answer').disabled=false;$('answer-open').value='';
  $('oefen-opties').replaceChildren(...(v.soort==='keuze'?volgorde(v.opties.length).map(i=>{const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.i=i;b.textContent=v.opties[i];b.onclick=()=>antwoord(i);return b;}):[]));
  beeld(false);
 }
 const optie=i=>$('oefen-opties').querySelector(`[data-i="${i}"]`);
 function klaar(soort,t){
  af=true;fb(soort,t);const v=ronde[nr];
  if(v.soort==='keuze'){optie(v.goed).classList.add('ok');$('oefen-opties').querySelectorAll('button').forEach(b=>b.disabled=true);}
  $('answer').disabled=true;$('check').disabled=$('hint').disabled=true;$('voordoen-rij').hidden=true;status();beeld(true);
  const n=$('oefen-volgende');n.hidden=false;n.textContent=nr<ronde.length-1?'Volgende vraag →':'Bekijk je resultaat';n.onclick=()=>{nr++;nr<ronde.length?toon():resultaat();};n.focus({preventScroll:true});
 }
 function antwoord(a){
  if(af)return;const v=ronde[nr];
  if(v.soort==='open'){if(!$('answer-open').value.trim()){fb('hint','Schrijf eerst zelf een antwoord.');return;}klaar('info','Modelantwoord: '+v.uitleg+' Staat dit ook in jouw antwoord?');return;}
  const r=beoordeel(v,a);
  if(r.ongeldig){fb('hint',r.tekst);return;}
  if(r.ok){if(!mis&&!voor)goed++;klaar(voor?'info':'good',(voor?'Voorgedaan. ':'Goed. ')+r.tekst);return;}
  mis++;if(v.soort==='keuze'){optie(a).classList.add('no');optie(a).disabled=true;}
  if(mis===1){fb('bad',`Niet goed. ${r.tekst} Probeer het nog een keer.`);return;}
  klaar('bad',`Niet goed. ${v.soort==='getal'?`Het juiste antwoord is ${v.toon}${v.eenheid?' '+v.eenheid:''}. `:'Het goede antwoord staat nu groen. '}${v.uitleg}`);
 }
 function resultaat(){
  $('oefen-status').textContent='Resultaat';$('question-titel').textContent=`${goed} van ${aantal} in één keer goed`;$('question').textContent='';$('oefen-opties').replaceChildren();
  for(const id of ['antwoord-getal','antwoord-open','check','hint','voordoen-rij'])$(id).hidden=true;
  fb(goed>=6?'good':'info',goed>=6?'Goed gedaan!':'Kijk nog eens bij Uitleg. Doe daarna de ronde opnieuw: je krijgt andere getallen.');
  const n=$('oefen-volgende');n.hidden=false;n.textContent='Nog een ronde';n.onclick=nieuw;
 }
 $('oefenvorm').onsubmit=e=>{e.preventDefault();antwoord(ronde[nr]?.soort==='open'?null:$('answer').value);};
 $('hint').onclick=()=>fb('hint','Hint: '+ronde[nr].hint);
 maakVoordoen('voor-titratie','tab-oefenen',async({wacht,vul})=>{
  if(af)return;const v=ronde[nr];voor=true;fb('info',v.hint);await wacht(2200);if(af||ronde[nr]!==v)return;
  if(v.soort==='keuze'){antwoord(v.goed);return;}
  await vul(v.soort==='open'?'answer-open':'answer',v.soort==='open'?v.uitleg:v.toon);if(af||ronde[nr]!==v)return;antwoord(v.toon);
 });
 nieuw();
 return {toon:()=>{if(ronde[nr])beeld(af);}};
}
