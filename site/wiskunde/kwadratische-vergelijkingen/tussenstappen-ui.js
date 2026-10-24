(function(root){
'use strict';
const C=root.KwadratischeStappen;
function mount(host,kind,onEvent=()=>{},generator){
 let state;const prefix='stap-'+kind+'-'+(host.dataset.stepLevel||'basis')+'-';
 host.innerHTML='<p class="muted">Werk de stappen in volgorde af. Eén hele reeks telt als één opgave. Na een fout of hint telt de afronding als goed met hulp.</p><p class="muted">Typ breuken als 1/2. Je mag 2x, x² of x^2 gebruiken. Typ een vergelijking met =; typ eindantwoorden zonder x =.</p><p class="formula" data-question></p><p data-position></p><ol data-review aria-label="Goedgekeurde stappen"></ol><form novalidate><h3 data-title></h3><p data-prompt></p><div class="inputs" data-fields></div><div class="actions"><button type="submit" class="primary">Controleer</button><button type="button" data-hint>Hint</button><button type="button" data-restart>Opnieuw</button><button type="button" data-next>Volgende opgave</button><button type="button" data-advance hidden>Volgende stap</button></div><div class="feedback" data-feedback role="status" aria-live="polite"></div><div class="stap-hint" data-help role="status" aria-live="polite"></div></form>';
 const find=s=>host.querySelector(s),fields=find('[data-fields]'),status=find('[data-feedback]'),help=find('[data-help]');
 status.id=prefix+'feedback';help.id=prefix+'hint';find('[data-prompt]').id=prefix+'instructie';
 function report(result){status.replaceChildren();const strong=document.createElement('strong');strong.textContent=result.correct?'✓ Goed. ':result.valid?'✗ Nog niet goed. ':'! Controleer je invoer. ';status.append(strong,document.createTextNode(result.feedback));}
 function focusFirst(){fields.querySelector('input')?.focus();}
 function render(){
  const s=state.task.stages[state.index];find('[data-question]').textContent=(state.task.normalQuestion&&state.index>0?state.task.normalQuestion:state.task.question);
  find('[data-position]').textContent='Stap '+(state.index+1)+' van '+state.task.stages.length;
  find('[data-title]').textContent=s.title;find('[data-prompt]').textContent=s.prompt;
  const review=find('[data-review]');review.replaceChildren();state.task.stages.forEach((step,i)=>{if(!state.accepted[i])return;const li=document.createElement('li');li.textContent=step.title+': '+state.values[i].filter(Boolean).join(' of ');review.append(li);});
  fields.replaceChildren();s.labels.forEach((name,i)=>{
   const label=document.createElement('label');label.textContent=name;
   const input=document.createElement('input');input.type='text';input.id=prefix+state.index+'-'+i;input.autocomplete='off';input.value=state.values[state.index][i];input.readOnly=state.accepted[state.index];
   input.setAttribute('aria-describedby',prefix+'instructie '+status.id+' '+help.id);
   input.addEventListener('input',()=>{state.values[state.index][i]=input.value;input.removeAttribute('aria-invalid');});label.append(input);fields.append(label);
  });
  find('[data-advance]').hidden=!state.accepted[state.index]||state.index===state.task.stages.length-1;
  find('button[type=submit]').disabled=state.accepted[state.index];
 }
 function fresh(focus=false){state=C.initial(C.create(kind,generator?generator():undefined));status.replaceChildren();help.replaceChildren();render();if(focus)focusFirst();}
 find('form').addEventListener('submit',event=>{
  event.preventDefault();const result=C.submit(state,[...fields.querySelectorAll('input')].map(i=>i.value));state=result.state;
  result.events.forEach(onEvent);render();if(result.events.some(e=>e.type==='completed'))result.result.feedback+=(state.help?' Goed met hulp.':' Zelfstandig goed.');report(result.result);
  if(!result.result.valid){const input=fields.querySelectorAll('input')[result.result.field||0];input.setAttribute('aria-invalid','true');input.focus();}
 });
 find('[data-hint]').addEventListener('click',()=>{const result=C.hint(state);state=result.state;help.textContent=(state.accepted[state.index]?'':'Hint '+state.hints[state.index]+' van 4: ')+result.message;});
 find('[data-advance]').addEventListener('click',()=>{state=C.advance(state);status.replaceChildren();help.replaceChildren();render();focusFirst();});
 find('[data-restart]').addEventListener('click',()=>{state=C.restart(state);status.replaceChildren();help.replaceChildren();render();focusFirst();});
 find('[data-next]').addEventListener('click',()=>fresh(true));
 fresh();return {getState:()=>state};
}
root.KwadratischeStappenUI=Object.freeze({mount});
})(globalThis);
