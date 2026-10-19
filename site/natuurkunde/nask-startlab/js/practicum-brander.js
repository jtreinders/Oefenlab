import { $, $$, btn, feedback } from './core.js';
import { PARTS13, BURNER_TEST13 } from './practicum-data.js';
import { stage } from './stage.js';
import { flameName } from './view2d.js';
import { toonAfbeelding } from '../../../afbeeldingen/bibliotheek.js';
export function burner13(controls,image,fb) {
 let step=1,target=0,picked='',prediction='',trial=0;
 const labels=['Onderdelen herkennen','Voorspellen','Experimenteren','Verklaren','Controleren'];
 controls.innerHTML=`<p class="attention">Alleen een simulatie. Steek geen echte brander zelfstandig aan. Volg de docent en het voorschrift. ‘Ruisend’ is een vlamtype; dit model maakt geen geluid.</p><nav class="step-dots" aria-label="Branderleerpad">${labels.map((s,i)=>btn(String(i+1),`data-burner-step="${i+1}" aria-label="${i+1}. ${s}"`)).join('')}</nav><h3 id="burner-step-title"></h3><section id="burner-parts-panel" class="stack"><p id="burner-part-target"></p><p>Klik een onderdeel in 2D of 3D, of gebruik dezelfde vijf keuzeknoppen. De nummers in 2D horen bij de knoppen.</p><div class="choices">${PARTS13.map((p,i)=>btn(`${i+1}. ${p[2]}`,`data-part13="${p[0]}" aria-pressed="false"`)).join('')}</div>${btn('Controleer onderdeel','id="check-part13"',true)}${btn('Volgend onderdeel','id="next-part13"')}</section><section id="burner-predict-panel" class="stack" hidden><label>Wat ga je onderzoeken?<select id="burner-task"><option value="air">Meer lucht bij dezelfde gasstand</option><option value="gas">Meer gas bij dezelfde luchtstand</option><option value="heat">Een stand voor rustig verwarmen</option></select></label><p id="burner-task-text"></p><label>Wat verwacht je?<select id="burner-prediction"><option value="">Kies…</option><option value="air">De vlam verandert van geel naar blauw.</option><option value="gas">De vlam wordt groter en blijft dezelfde soort.</option><option value="quiet">De stille blauwe vlam past bij rustig verwarmen.</option><option value="wrong">De luchtschijf regelt de gasstroom.</option></select></label>${btn('Voorspelling vastleggen','id="burner-unlock"',true)}</section><section id="burner-experiment-panel" class="stack" hidden><fieldset id="burner-settings" disabled><legend>Verander de instellingen in het model</legend><label>Gaskraan: <output id="gas-value">50%</output><input id="gas" type="range" min="0" max="100" value="50" step="1"></label><label>Luchtschijf: <output id="air-value">0%</output><input id="air" type="range" min="0" max="100" value="0" step="1"></label></fieldset><label class="ol-check"><input type="checkbox" id="cutaway"> Transparante doorsnede in 3D</label><p class="readout" id="flame-name"></p><p id="flame-use"></p><p id="burner-observations"></p><div class="ol-row">${btn('Nieuwe voorspelling','id="burner-lock"')}${btn('Stilstaand beeld: begin','id="burner-start"')}${btn('Stilstaand beeld: eind','id="burner-end"')}</div><p class="controls-note">Oranje stroompaden: gas. Blauwe stroompaden: lucht met zuurstof. De animatie toont mengen in de schoorsteen, geen echte ontsteking.</p>${btn('Ga naar verklaren','id="go-explain13"')}</section><section id="burner-explain-panel" class="stack" hidden><p>Gebruik wat je zag. Vergelijk een verandering terwijl de andere toevoer gelijk blijft.</p><label>Welke verklaring past bij je onderzoek?<select id="burner-reason"><option value="">Kies…</option><option value="air">De luchtschijf verandert de luchttoevoer en daarmee hier de vlamsoort.</option><option value="gas">De gaskraan verandert de gasstroom en daarmee hier vooral de grootte.</option><option value="heat">De stille blauwe stand past bij rustig verwarmen; geel is de pauzevlam.</option><option value="wrong">Gas en lucht zijn dezelfde stroom.</option></select></label>${btn('Controleer verklaring','id="check-reason13"',true)}<div class="ol-afbeelding-host" id="flame-photo13" hidden></div><p>De foto toont vier zichtbare varianten. Dit model gebruikt drie onderwijsstanden. Een foto laat geen geluid horen en is geen aansteekinstructie.</p></section><section id="burner-test-panel" class="stack" hidden><p>Los een nieuwe situatie op. Het model en de verklarende foto zijn tijdens deze controle verborgen.</p><h3 id="burner-test-question"></h3><label>Jouw antwoord<select id="burner-test-answer"></select></label>${btn('Controleer situatie','id="burner-test-check"',true)}${btn('Volgende situatie','id="burner-test-next"')}</section>`;
 const view=stage(image,{kind:'burner',gas:0,air:0,progress:0,cutaway:false,practicum13:true,parts13:true,hideName:true},{animate:true,title:'Onderzoek de virtuele brander',onPick:selectPart});
 function selectPart(id){if(step!==1||!PARTS13.some(p=>p[0]===id))return;picked=id;$$('[data-part13]',controls).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.part13===id)));feedback(fb,'hint','Onderdeel gekozen. Controleer nu je keuze.');}
 $$('[data-part13]',controls).forEach(b=>b.onclick=()=>selectPart(b.dataset.part13));
 function showPart(){picked='';$('#burner-part-target',controls).textContent='Wijs aan: '+PARTS13[target][1];$$('[data-part13]',controls).forEach(b=>b.setAttribute('aria-pressed','false'));fb.replaceChildren();}
 $('#check-part13',controls).onclick=()=>{if(!picked)return feedback(fb,'hint','Kies eerst een onderdeel in het model of met een keuzeknop.');const p=PARTS13[target];feedback(fb,picked===p[0]?'goed':'fout',`${p[1]}: ${p[3]} ${picked===p[0]?'Ga verder.':'Bekijk de vorm en probeer opnieuw.'}`);};
 $('#next-part13',controls).onclick=()=>{target=(target+1)%PARTS13.length;showPart()};
 function taskText(){
  $('#burner-task-text',controls).textContent={air:'Begin bij gas 50% en lucht 0%. Verander alleen de lucht naar 80%.',gas:'Begin bij gas 30% en lucht 45%. Verander alleen het gas naar 70%.',heat:'Begin bij gas 50% en lucht 0%. Zoek de onderwijsstand voor rustig verwarmen.'}[$('#burner-task',controls).value];
  if(step===2&&!prediction){const gasTask=$('#burner-task',controls).value==='gas';$('#gas',controls).value=gasTask?'30':'50';$('#air',controls).value=gasTask?'45':'0';update();}
 }
 function go(n){
  if((n===3||n===4)&&!prediction){feedback(fb,'hint','Leg eerst een voorspelling vast.');n=2;}
  step=n;$('#burner-step-title',controls).textContent=`Stap ${n}: ${labels[n-1]}`;
  if(n===2&&!prediction)taskText();
  ['parts','predict','experiment','explain','test'].forEach((s,i)=>$('#burner-'+s+'-panel',controls).hidden=n!==i+1);
  $$('[data-burner-step]',controls).forEach(b=>b.setAttribute('aria-current',+b.dataset.burnerStep===n?'step':'false'));
  image.hidden=n===5;view.update({parts13:n===1,hideName:n===1||n===2});
  toonAfbeelding($('#flame-photo13',controls),{id:n===4?'gasbrander-vlamstanden':'geen-herkenningsbeeld'});
 }
 function update(){
  const gas=+$('#gas',controls).value,air=+$('#air',controls).value;
  $('#gas-value',controls).value=gas+'%';$('#air-value',controls).value=air+'%';$('#flame-name',controls).textContent=flameName(gas,air);
  $('#flame-use',controls).textContent=gas===0?'Er stroomt geen gas; er is geen vlam.':air<20?'Pauzevlam: goed zichtbaar. Niet gebruiken om te verwarmen.':air<70?'Stille blauwe vlam: rustig verwarmen.':'Ruisende blauwe vlam: sterk verwarmen. Het model maakt geen geluid.';
  $('#burner-observations',controls).textContent=prediction?`Jouw resultaat: gas ${gas}%, lucht ${air}%, ${flameName(gas,air).toLowerCase()}.`:'';
  view.update({gas,air,cutaway:$('#cutaway',controls).checked});
 }
 $('#burner-unlock',controls).onclick=()=>{
  prediction=$('#burner-prediction',controls).value;if(!prediction)return feedback(fb,'hint','Kies eerst een voorspelling. Je hoeft de uitkomst nog niet te weten.');
  $('#burner-prediction',controls).disabled=true;$('#burner-task',controls).disabled=true;
  const gasTask=$('#burner-task',controls).value==='gas';$('#gas',controls).value=gasTask?'30':'50';$('#air',controls).value=gasTask?'45':'0';
  $('#burner-settings',controls).disabled=false;go(3);update();feedback(fb,'hint','Je voorspelling staat vast. Verander de gevraagde toevoer en bekijk wat er gebeurt.');
 };
 $('#burner-lock',controls).onclick=()=>{prediction='';$('#burner-settings',controls).disabled=true;$('#burner-prediction',controls).disabled=false;$('#burner-task',controls).disabled=false;$('#burner-prediction',controls).value='';$('#burner-reason',controls).value='';go(2);feedback(fb,'hint','Kies een nieuwe onderzoekssituatie en leg je verwachting vooraf vast.');};
 $('#burner-task',controls).onchange=taskText;$('#gas',controls).oninput=()=>{update();fb.replaceChildren()};$('#air',controls).oninput=()=>{update();fb.replaceChildren()};$('#cutaway',controls).onchange=update;
 $('#burner-start',controls).onclick=()=>view.clock.seek(0);$('#burner-end',controls).onclick=()=>view.clock.seek(1);$('#go-explain13',controls).onclick=()=>{go(4);fb.replaceChildren()};
 $('#check-reason13',controls).onclick=()=>{
  const task=$('#burner-task',controls).value,reason=$('#burner-reason',controls).value;if(!reason)return feedback(fb,'hint','Kies eerst je verklaring.');
  const gas=+$('#gas',controls).value,air=+$('#air',controls).value;
  const measured=task==='gas'?gas===70&&air===45:task==='air'?gas===50&&air===80:gas===50&&air>=20&&air<70;
  if(!measured)return feedback(fb,'hint','Je huidige instellingen beantwoorden de opdracht nog niet. Ga naar Experimenteren, verander de gevraagde toevoer en houd de andere gelijk.');
  feedback(fb,reason===task?'goed':'fout',`Je noteerde gas ${gas}% en lucht ${air}%: ${flameName(gas,air)}. ${reason===task?'Deze verklaring past bij je onderzoek.':'Kijk welke toevoer je veranderde en vergelijk de verklaring.'} ${prediction===task||task==='heat'&&prediction==='quiet'?'Je voorspelling past bij deze uitkomst.':'Je voorspelling verschilt van de uitkomst. Dat is leerzaam; gebruik je resultaten.'}`);
 };
 function test(){const q=BURNER_TEST13[trial];$('#burner-test-question',controls).textContent=q[0];$('#burner-test-answer',controls).innerHTML='<option value="">Kies…</option>'+q[2].map(x=>`<option>${x}</option>`).join('');fb.replaceChildren();}
 $('#burner-test-check',controls).onclick=()=>{const q=BURNER_TEST13[trial],v=$('#burner-test-answer',controls).value;if(!v)return feedback(fb,'hint','Kies eerst een antwoord.');feedback(fb,v===q[1]?'goed':'fout',q[3]);};
 $('#burner-test-next',controls).onclick=()=>{trial=(trial+1)%BURNER_TEST13.length;test()};
 $$('[data-burner-step]',controls).forEach(b=>b.onclick=()=>{fb.replaceChildren();go(+b.dataset.burnerStep)});
 showPart();taskText();test();go(1);return view;
}
