import {generate,definitions,publicQuestion,assess} from './index.mjs';
const el=id=>document.getElementById(id);let q,first=null,helped=false,hintLevel=0;
function option(host,value,label=value){const o=document.createElement('option');o.value=value;o.textContent=label;host.append(o);}
for(const [id,d]of Object.entries(definitions))option(el('skill'),id,d.label);
const params=new URLSearchParams(location.search);if(Object.hasOwn(definitions,params.get('skill')))el('skill').value=params.get('skill');if(/^[1-5]$/.test(params.get('tier')))el('tier').value=params.get('tier');
function variants(){el('variant').replaceChildren();for(const v of definitions[el('skill').value].variants)option(el('variant'),v);load();}
function load(){try{
 q=generate({skillId:el('skill').value,tier:Number(el('tier').value),variant:el('variant').value,seed:Number(el('seed').value)});const p=publicQuestion(q);first=null;helped=false;hintLevel=0;
 el('title').textContent=definitions[q.skillId].label;el('goal').textContent=definitions[q.skillId].tiers[q.tier-1];el('prompt').textContent=p.prompt;el('instruction').textContent=p.instruction;
 el('fields').replaceChildren();for(const f of p.fields){const label=document.createElement('label');label.textContent=f.label;const input=document.createElement(f.kind==='choice'?'select':'input');input.name=f.id;if(f.kind==='choice'){option(input,'','Kies');for(const x of f.options)option(input,x);}else{input.inputMode='text';input.autocomplete='off';}label.append(input);el('fields').append(label);}
 for(const id of ['feedback','hint-text','first'])el(id).textContent='';
 }catch(error){q=null;el('feedback').textContent='! '+error.message;}}
el('skill').onchange=variants;el('tier').onchange=load;el('variant').onchange=load;el('load').onclick=load;
el('hint').onclick=()=>{if(!q)return;helped=true;el('hint-text').textContent=q.hints[Math.min(hintLevel++,2)];};
el('answer').onsubmit=event=>{event.preventDefault();if(!q)return;const response=Object.fromEntries(new FormData(event.target));first??={response:structuredClone(response),helped};const result=assess(q,response);helped=true;el('feedback').textContent=result.correct?'✓ Alle gevraagde uitkomsten kloppen. Geen automatische beheersingsscore.':result.parts.filter(p=>!p.correct).map(p=>p.feedback).join(' ');el('first').textContent=`Eerste antwoord bewaard (${first.helped?'geholpen':'zelfstandig'}). Een verbetering vervangt dit niet.`;};
variants();
