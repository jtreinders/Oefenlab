import {tasks} from './tasks.mjs';
import {assess,newAttemptState,revealHint,submit,unitOptions} from './contract.mjs';
const el=id=>document.getElementById(id);
const add=(select,value,label)=>{const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);};
for(const t of tasks)add(el('task'),t.id,`Proeftier ${t.tier}: ${t.id}`);
for(const id of ['unit','reference-unit']){add(el(id),'','Kies een eenheid');for(const unit of unitOptions)add(el(id),unit,unit);}
const sessions=new Map();let task,state;
function change(){
 task=tasks.find(t=>t.id===el('task').value);state=sessions.get(task.id)??newAttemptState(task.id);
 el('estimate-form').reset();el('reference').replaceChildren();add(el('reference'),'','Kies een referentie');for(const r of task.references)add(el('reference'),r.id,r.label);add(el('reference'),'custom','Eigen referentie (licht toe)');
 el('prompt').textContent=task.prompt;el('rubric').textContent=JSON.stringify(task,null,2);
 el('hint-text').hidden=true;el('feedback').textContent='';showFirst();
}
function showFirst(){el('first').textContent=state.first?`Eerste antwoord bewaard: ${state.first.response.estimate.value} ${state.first.response.estimate.unit}. ${state.attempts.length} poging(en).${state.first.hintUsed?' Hint gebruikt vóór het eerste antwoord.':''}`:'';}
el('task').addEventListener('change',change);
el('hint').addEventListener('click',()=>{state=revealHint(state);sessions.set(task.id,state);el('hint-text').textContent=task.hint;el('hint-text').hidden=false;});
el('estimate-form').addEventListener('submit',event=>{
 event.preventDefault();const response={estimate:{value:el('value').value,unit:el('unit').value},reference:{id:el('reference').value,value:el('reference-value').value,unit:el('reference-unit').value,count:el('count').value},explanation:el('explanation').value};
 state=submit(state,task,response);sessions.set(task.id,state);const r=assess(task,response);
 el('feedback').textContent=r.unit!=='compatible'?'! Kies een eenheid voor de gevraagde grootheid.':r.number==='invalid'?'! Vul een positief getal met komma of punt in.':`${r.number==='reasonable'?'✓ Je schatting past binnen een taakband.':'! Je schatting valt buiten de taakbanden; een andere goede onderbouwing kan nog passen.'} ${r.reference==='supported'?'Je referentiemaat past bij een taakmodel.':'Je referentiemaat vraagt verdere controle.'} ${r.coherence==='review'?'De schatting en je referentierekening verschillen; licht dat toe. ':''}${r.reasoning==='missing'?'Voeg je toelichting toe.':'Een docent beoordeelt je toelichting en eventuele andere aannames.'}`;
 showFirst();
});
change();
