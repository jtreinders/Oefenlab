import { $, $$, btn, feedback, shuffle } from './core.js';
import { EMERGENCY } from './data.js';
import { SAFETY13, EMERGENCY13 } from './practicum-data.js';
import { safetyIcon } from './view2d.js';
import { toonAfbeelding } from '../../../afbeeldingen/bibliotheek.js';
export function safety13(controls,image,fb) {
 let selected=0,judgement=null;const completed=new Set();
 controls.innerHTML=`<p class="attention">Dit is herkennen en oefenen. Bij echte practica zijn school- en docentinstructies leidend. Meld incidenten direct. Deze activiteit vervangt geen veiligheidsinstructie.</p><div class="safety-grid">${SAFETY13.map((s,i)=>btn(s.name,`data-situation="${i}"`)).join('')}</div><div id="safety-question" class="stack"><h3 id="safety-title"></h3><div id="safety-scene"></div><label>Welk risico hoort hierbij?<select id="safety-risk"></select></label><p>Beoordeel de beschreven situatie.</p><div class="ol-row">${btn('Veilig','data-safe="true" aria-pressed="false"')}${btn('Onveilig','data-safe="false" aria-pressed="false"')}</div><label>Wat doe je?<select id="safety-action"></select></label>${btn('Controleer risico en handeling','id="check-safety"',true)}<p id="safety-progress" role="status"></p></div>`;
 image.innerHTML=`<h3>Veiligheidsmiddelen herkennen</h3><label>Incident<select id="emergency-case">${EMERGENCY13.map((_,i)=>`<option value="${i}">Situatie ${i+1}</option>`).join('')}</select></label><p id="emergency-question"></p><label>Kies de voorziening<select id="emergency-answer"><option value="">Kies…</option>${EMERGENCY.map(e=>`<option value="${e.id}">${e.name}</option>`).join('')}</select></label>${btn('Controleer voorziening','id="check-emergency"',true)}<div id="emergency-feedback" aria-live="polite"></div><details><summary>Verken de zes middelen</summary><div class="safety-grid">${EMERGENCY.map(e=>btn(safetyIcon(e.id)+e.name,`data-emergency="${e.id}"`)).join('')}</div><p id="emergency-info" class="attention">Kies een middel om de functie te leren.</p></details><div class="ol-afbeelding-host" id="protection13"></div><div class="ol-afbeelding-host" id="glasses13"></div>`;
 toonAfbeelding($('#protection13',image),{id:'leerling-labjas-veiligheidsbril'});toonAfbeelding($('#glasses13',image),{id:'veiligheidsbril'});
 function show(){
  const s=SAFETY13[selected];judgement=null;
  $('#safety-title',controls).textContent=s.name;
  $('#safety-scene',controls).innerHTML=safetyIcon(s.tool==='proeven'?'fles':s.tool);
  $('#safety-risk',controls).innerHTML='<option value="">Kies…</option>'+shuffle([s.risk,...SAFETY13.filter(x=>x.risk!==s.risk).slice(0,2).map(x=>x.risk)]).map(x=>`<option>${x}</option>`).join('');
  $('#safety-action',controls).innerHTML='<option value="">Kies…</option>'+shuffle(s.actions).map(x=>`<option>${x}</option>`).join('');
  $$('[data-safe]',controls).forEach(b=>b.setAttribute('aria-pressed','false'));fb.replaceChildren();
  $('#safety-progress',controls).textContent=`${completed.size} van ${SAFETY13.length} situaties geoefend. Geen zelfstandige score uit deze activiteit.`;
 }
 $$('[data-situation]',controls).forEach(b=>b.onclick=()=>{selected=+b.dataset.situation;show()});
 $$('[data-safe]',controls).forEach(b=>b.onclick=()=>{judgement=b.dataset.safe==='true';$$('[data-safe]',controls).forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 $('#check-safety',controls).onclick=()=>{
  const s=SAFETY13[selected],risk=$('#safety-risk',controls).value,action=$('#safety-action',controls).value;
  if(judgement===null||!risk||!action)return feedback(fb,'hint','Kies het risico, beoordeel veilig of onveilig en kies de handeling.');
  const ok=judgement===s.safe&&risk===s.risk&&action===s.actions[0];if(ok)completed.add(selected);
  feedback(fb,ok?'goed':'fout',`${s.why} Risico: ${s.risk.toLowerCase()}. Juiste handeling: ${s.actions[0].toLowerCase()}.${ok?' Bekijk ook een andere situatie.':' Vergelijk alle drie je keuzes en probeer opnieuw.'}`);
  $('#safety-progress',controls).textContent=`${completed.size} van ${SAFETY13.length} situaties geoefend. Geen zelfstandige score uit deze activiteit.`;
 };
 function incident(){ $('#emergency-question',image).textContent=EMERGENCY13[+$('#emergency-case',image).value][0];$('#emergency-answer',image).value='';$('#emergency-feedback',image).replaceChildren(); }
 $('#emergency-case',image).onchange=incident;
 $('#check-emergency',image).onclick=()=>{
  const [,answer,why]=EMERGENCY13[+$('#emergency-case',image).value],choice=$('#emergency-answer',image).value;
  if(!choice)return feedback($('#emergency-feedback',image),'hint','Kies eerst een veiligheidsvoorziening.');
  feedback($('#emergency-feedback',image),choice===answer?'goed':'fout',why);
 };
 $$('[data-emergency]',image).forEach(b=>b.onclick=()=>{const e=EMERGENCY.find(x=>x.id===b.dataset.emergency);$('#emergency-info',image).textContent=e.name+': '+e.use});
 show();incident();return {destroy(){}};
}
