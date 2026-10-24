(function(root){
'use strict';
const C=root.KwadratischeStappen;
function mount(host,kind,onEvent=()=>{},generator,taskFactory){
 let state;const prefix='stap-'+kind+'-'+(host.dataset.stepLevel||'basis')+'-';
 host.innerHTML='<p class="muted">Werk de stappen in volgorde af. Eén hele reeks telt als één opgave. Na een fout of hint telt de afronding als goed met hulp.</p><p class="muted">Typ breuken als 1/2. Je mag 2x, x² of x^2 gebruiken. Typ een vergelijking met =; typ eindantwoorden zonder x =.</p><p data-story></p><p class="formula" data-question></p><div data-graph hidden></div><p data-graph-description hidden></p><details data-graph-table hidden><summary>Tekstalternatief: tabel met grafiekwaarden</summary><div></div></details><p data-position></p><ol data-review aria-label="Goedgekeurde stappen"></ol><form novalidate><h3 data-title></h3><p data-prompt></p><div class="inputs" data-fields></div><div class="actions"><button type="submit" class="primary">Controleer</button><button type="button" data-hint>Hint</button><button type="button" data-restart>Opnieuw</button><button type="button" data-next>Volgende opgave</button><button type="button" data-advance hidden>Volgende stap</button></div><div class="feedback" data-feedback role="status" aria-live="polite"></div><p data-conclusion></p><div class="stap-hint" data-help role="status" aria-live="polite"></div></form>';
 const find=s=>host.querySelector(s),fields=find('[data-fields]'),status=find('[data-feedback]'),help=find('[data-help]');
 status.id=prefix+'feedback';help.id=prefix+'hint';find('[data-prompt]').id=prefix+'instructie';
 function report(result){status.replaceChildren();const strong=document.createElement('strong');strong.textContent=result.correct?'✓ Goed. ':result.valid?'✗ Nog niet goed. ':'! Controleer je invoer. ';status.append(strong,document.createTextNode(result.feedback));}
 function focusFirst(){fields.querySelector('input,select,textarea')?.focus();}
 let graphObserver=null;
 function drawGraph(){
  const target=find('[data-graph]'),description=find('[data-graph-description]'),table=find('[data-graph-table]');
  if(!state.task.graph){target.hidden=true;description.hidden=true;table.hidden=true;return;}
  const model=state.task.graph,reveal=state.accepted[model.revealAfter],plot=root.KwadratischeGrafiekBeeld.draw(model.curves,model.level,{width:Math.max(300,target.clientWidth||360),reveal,showVertex:reveal,showAxis:reveal,answerText:reveal,prefix:prefix+'beeld'});
  target.hidden=false;description.hidden=false;table.hidden=false;target.innerHTML=plot.svg;description.textContent=plot.description;
  const body=table.querySelector('div');body.replaceChildren();const rows=document.createElement('table'),head=document.createElement('tr');for(const label of ['Functie','x (benadering)','y (benadering)']){const th=document.createElement('th');th.scope='col';th.textContent=label;head.append(th);}rows.append(head);
  for(const row of plot.rows){const tr=document.createElement('tr');for(const value of [row.name,root.KwadratischeGrafiekRekenen.fmt(row.x),root.KwadratischeGrafiekRekenen.fmt(row.y)]){const td=document.createElement('td');td.textContent=value;tr.append(td);}rows.append(tr);}body.append(rows);
  if(!graphObserver&&typeof ResizeObserver!=='undefined'){let lastWidth=0;graphObserver=new ResizeObserver(()=>{const width=target.clientWidth;if(width&&width!==lastWidth){lastWidth=width;drawGraph();}});graphObserver.observe(target);}
 }
 function render(){
  drawGraph();const s=state.task.stages[state.index];find('[data-story]').textContent=state.task.story||'';find('[data-story]').hidden=!state.task.story;find('[data-conclusion]').textContent=state.accepted.at(-1)&&state.task.conclusion?state.task.conclusion(state.values.at(-1)):'';find('[data-question]').textContent=(state.task.normalQuestion&&state.index>0?state.task.normalQuestion:state.task.question);
  find('[data-position]').textContent='Stap '+(state.index+1)+' van '+state.task.stages.length;
  find('[data-title]').textContent=s.title;find('[data-prompt]').textContent=s.prompt;
  const review=find('[data-review]');review.replaceChildren();state.task.stages.forEach((step,i)=>{if(!state.accepted[i])return;const li=document.createElement('li');li.textContent=step.title+': '+state.values[i].map((v,j)=>step.options?.[j]?.find(o=>o.value===v)?.label||v).filter(Boolean).join(' ; ');review.append(li);});
  fields.replaceChildren();s.labels.forEach((name,i)=>{
   const label=document.createElement('label');label.textContent=name;
   const choices=s.options?.[i],input=document.createElement(choices?'select':s.textareas?.includes(i)?'textarea':'input');
   if(choices){const empty=document.createElement('option');empty.value='';empty.textContent='Kies…';input.append(empty);for(const item of choices){const option=document.createElement('option');option.value=item.value;option.textContent=item.label;input.append(option);}}
   else if(input.tagName==='INPUT')input.type='text';else input.maxLength=300;
   input.id=prefix+state.index+'-'+i;input.autocomplete='off';input.value=state.values[state.index][i]??'';if(choices)input.disabled=state.accepted[state.index];else input.readOnly=state.accepted[state.index];
   input.setAttribute('aria-describedby',prefix+'instructie '+status.id+' '+help.id);
   input.addEventListener('input',()=>{state.values[state.index][i]=input.value;input.removeAttribute('aria-invalid');});label.append(input);fields.append(label);
  });
  find('[data-advance]').hidden=!state.accepted[state.index]||state.index===state.task.stages.length-1;
  find('button[type=submit]').disabled=state.accepted[state.index];
 }
 function fresh(focus=false){state=C.initial(taskFactory?taskFactory():C.create(kind,generator?generator():undefined));status.replaceChildren();help.replaceChildren();render();if(focus)focusFirst();}
 find('form').addEventListener('submit',event=>{
  event.preventDefault();const result=C.submit(state,[...fields.querySelectorAll('input,select,textarea')].map(i=>i.value));state=result.state;
  result.events.forEach(onEvent);render();if(result.events.some(e=>e.type==='completed'))result.result.feedback+=(state.help?' Goed met hulp.':' Zelfstandig goed.');report(result.result);
  if(!result.result.valid){const input=fields.querySelectorAll('input,select,textarea')[result.result.field||0];input.setAttribute('aria-invalid','true');input.focus();}
 });
 find('[data-hint]').addEventListener('click',()=>{const result=C.hint(state);state=result.state;const stage=state.task.stages[state.index];const message=state.hints[state.index]===4&&!state.accepted[state.index]?'Antwoord: '+stage.answers.map((v,i)=>stage.options?.[i]?.find(o=>o.value===v)?.label||root.KwadratischeFormule.antwoord(v)).join(' ; '):result.message;help.textContent=(state.accepted[state.index]?'':'Hint '+state.hints[state.index]+' van 4: ')+message;});
 find('[data-advance]').addEventListener('click',()=>{state=C.advance(state);status.replaceChildren();help.replaceChildren();render();focusFirst();});
 find('[data-restart]').addEventListener('click',()=>{state=C.restart(state);status.replaceChildren();help.replaceChildren();render();focusFirst();});
 find('[data-next]').addEventListener('click',()=>fresh(true));
 fresh();return {getState:()=>state};
}
root.KwadratischeStappenUI=Object.freeze({mount});
})(globalThis);
