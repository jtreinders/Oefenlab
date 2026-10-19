import { $, $$, btn, feedback } from './core.js';
import { MATERIALS } from './data.js';
import { MATERIAL13, USE13, material13 } from './practicum-data.js';
import { stage } from './stage.js';
const names = () => MATERIALS.map(m=>`<option value="${m.id}">${m.id==='brander'?'Gasbrander':m.name}</option>`).join('');
export function bank13(controls,image,fb) {
 let selected=MATERIALS[0],mode='explore',index=0,attempted=false;
 controls.innerHTML=`<p>Kies hoe je wilt werken. Verkennen toont namen en gebruik. Bij Test jezelf herken je het voorwerp eerst zonder naam.</p><div class="ol-seg">${btn('Verkennen','id="bank-explore" aria-pressed="true"')}${btn('Test jezelf','id="bank-test" aria-pressed="false"')}</div><div id="bank-exploration" class="stack">${btn('Hele werkbank bekijken','id="bench-overview"')}<div class="select-grid">${MATERIALS.map(m=>btn(m.id==='brander'?'Gasbrander':m.name,`data-material="${m.id}" aria-pressed="false"`)).join('')}</div><h3 id="material-name"></h3><p id="material-shape"></p><p id="material-use"></p></div><div id="bank-question" class="stack" hidden><p id="bank-count"></p><label>Hoe heet het getoonde voorwerp?<select id="name-material"><option value="">Kies…</option>${names()}</select></label>${btn('Controleer de naam','id="check-name"',true)}${btn('Volgend voorwerp','id="bank-next" disabled')}<p class="controls-note">Dit is oefenen met feedback. Deze activiteit levert geen zelfstandige punten in Oefenen op.</p></div>`;
 const view=stage(image,{kind:'material',material:selected.id,practicum13:true,imageId13:MATERIAL13[selected.id][1]}, {title:'Bekijk en herken',onPick:id=>{
  if(mode!=='explore'||!material13(id))return;
  selected=material13(id);show();feedback(fb,'hint',`Je koos ${selected.name.toLowerCase()}. ${selected.use}`);
 }});
 function show() {
  const test=mode==='test';attempted=false;
  $('#bank-exploration',controls).hidden=test;$('#bank-question',controls).hidden=!test;
  $('#bank-explore',controls).setAttribute('aria-pressed',String(!test));$('#bank-test',controls).setAttribute('aria-pressed',String(test));
  $('#material-name',controls).textContent=test?'':selected.id==='brander'?'Gasbrander':selected.name;
  $('#material-shape',controls).textContent=test?'':MATERIAL13[selected.id][0];$('#material-use',controls).textContent=test?'':selected.use;
  $('#name-material',controls).value='';$('#check-name',controls).disabled=false;$('#bank-next',controls).disabled=true;
  $('#bank-count',controls).textContent=`Voorwerp ${index+1} van ${MATERIALS.length}`;
  $$('[data-material]',controls).forEach(b=>b.setAttribute('aria-pressed',String(!test&&b.dataset.material===selected.id)));
  view.update({kind:'material',material:selected.id,practicum13:true,hideName:test,imageId13:MATERIAL13[selected.id][1]});fb.replaceChildren();
 }
 $('#bank-explore',controls).onclick=()=>{mode='explore';show()};
 $('#bank-test',controls).onclick=()=>{mode='test';index=0;selected=MATERIALS[index];show()};
 $$('[data-material]',controls).forEach(b=>b.onclick=()=>{selected=material13(b.dataset.material);show()});
 $('#bench-overview',controls).onclick=()=>{
  view.update({kind:'bench',practicum13:true,imageId13:null,hideName:false});$('#material-name',controls).textContent='Werkbank: kies een voorwerp in het beeld';$('#material-use',controls).textContent='Ook de twaalf materiaalknoppen zijn bruikbaar met het toetsenbord.';$('#material-shape',controls).textContent='';
 };
 $('#check-name',controls).onclick=()=>{
  const value=$('#name-material',controls).value;
  if(!value)return feedback(fb,'hint','Kies eerst een naam. Bekijk de vorm en onderdelen.');
  const ok=value===selected.id;attempted=true;
  feedback(fb,ok?'goed':'fout',`Dit is een ${selected.name.toLowerCase()}. ${MATERIAL13[selected.id][0]} ${selected.use}${ok?' Ga verder met het volgende voorwerp.':' Bekijk de uitleg en probeer dezelfde vraag opnieuw.'}`);
  view.update({hideName:false});$('#bank-next',controls).disabled=false;$('#check-name',controls).disabled=ok;
 };
 $('#bank-next',controls).onclick=()=>{if(!attempted)return;index=(index+1)%MATERIALS.length;selected=MATERIALS[index];show();$('#name-material',controls).focus()};
 show();return view;
}
export function applications13(controls,image,fb) {
 let index=0;
 controls.innerHTML=`<h3>Kies materiaal voor een handeling</h3><label>Praktijksituatie<select id="use-task">${USE13.map((_,i)=>`<option value="${i}">Opdracht ${i+1}</option>`).join('')}</select></label><p id="material-task"></p><label>Welk materiaal kies je?<select id="use-material"><option value="">Kies…</option>${names()}</select></label>${btn('Controleer materiaalkeuze','id="check-use"',true)}${btn('Andere handeling','id="new-material-task"')}<hr><h3>Bouw een eenvoudige statiefopstelling</h3><p>Je wilt glaswerk vastzetten aan een stevig ondersteunde verticale staaf. Kies eerst de ondersteuning en daarna het onderdeel dat het glaswerk vastklemt. De docent bepaalt bij een echte proef de complete veilige opstelling.</p><label>Ondersteuning<select id="setup-support"><option value="">Kies…</option><option value="rek">Reageerbuisrek</option><option value="statief">Compleet statief met voet en staaf</option><option value="voet">Alleen een losse voet</option></select></label><label>Vasthouden<select id="setup-holder"><option value="">Kies…</option><option value="borstel">Borstel</option><option value="klem">Statiefklem</option><option value="knijper">Handknijper</option></select></label>${btn('Controleer opstelling','id="check-setup"',true)}`;
 const view=stage(image,{kind:'collection',materials:[],practicum13:true}, {title:'Jouw materiaalkeuze'});
 function reset(){ $('#material-task',controls).textContent=USE13[index][0];$('#use-material',controls).value='';view.update({kind:'collection',materials:[],imageId13:null});fb.replaceChildren(); }
 $('#use-task',controls).onchange=()=>{index=+$('#use-task',controls).value;reset()};
 $('#new-material-task',controls).onclick=()=>{index=(index+1)%USE13.length;$('#use-task',controls).value=String(index);reset()};
 $('#use-material',controls).onchange=()=>{view.update({kind:'collection',materials:[],imageId13:null});fb.replaceChildren()};
 $('#check-use',controls).onclick=()=>{
  const id=$('#use-material',controls).value;if(!id)return feedback(fb,'hint','Kies eerst zelf een materiaal. Let op handeling, hoeveelheid en nauwkeurigheid.');
  const task=USE13[index],ok=task[1].includes(id);
  view.update({kind:'material',material:id,hideName:false,imageId13:MATERIAL13[id][1]});
  feedback(fb,ok?'goed':'fout',task[2]+(ok?'':' Vergelijk de handeling met de functie van je gekozen materiaal en probeer opnieuw.'));
 };
 for(const selector of ['#setup-support','#setup-holder'])$(selector,controls).onchange=()=>{
  const ids=[$('#setup-support',controls).value,$('#setup-holder',controls).value].filter(Boolean);
  view.update({kind:'collection',materials:ids,hideName:true,imageId13:null});fb.replaceChildren();
 };
 $('#check-setup',controls).onclick=()=>{
  const a=$('#setup-support',controls).value,b=$('#setup-holder',controls).value;
  if(!a||!b)return feedback(fb,'hint','Kies beide onderdelen.');
  const ok=a==='statief'&&b==='klem';if(ok)view.update({kind:'material',material:'statief',hideName:false,imageId13:'statief-lijntekening'});
  feedback(fb,ok?'goed':'fout',ok?'Een compleet statief ondersteunt de opstelling. De statiefklem houdt het glaswerk vast. Het model toont voet, staaf en klem; de docent controleert een echte opstelling.':'Een losse voet heeft nog geen verticale staaf. Een handknijper is geen bevestiging aan de staaf. Vergelijk ondersteunen met vastklemmen.');
 };
 reset();return view;
}
