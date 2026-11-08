import {generate,variantsByTier,publicQuestion,feedback} from './index.mjs';
import {renderScale,renderSequentialScale} from './schaal.mjs';
const el=id=>document.getElementById(id);let q,helped=false,first=null,hintLevel=0,representations=new Set();
for(let tier=1;tier<=5;tier++)for(const variant of variantsByTier[tier-1]){const o=document.createElement('option');o.value=`${tier}:${variant}`;o.textContent=`Tier ${tier} · ${variant}`;el('task').append(o);}
const params=new URLSearchParams(location.search);if(params.has('task'))el('task').value=params.get('task');
function load(){const [tier,variant]=el('task').value.split(':');q=generate({tier:Number(tier),variant,seed:Number(el('seed').value)});const p=publicQuestion(q);helped=false;first=null;hintLevel=0;representations=new Set(p.data.scale?[el('route').value]:['text']);
 el('title').textContent=`Tier ${tier} · ${variant}`;el('prompt').textContent=p.prompt;el('instruction').textContent=p.instruction;el('visual').replaceChildren();
 el('route-control').hidden=!p.data.scale;
 if(p.data.scale)(el('route').value==='sequential'?renderSequentialScale:renderScale)(el('visual'),p.data.scale,p.data.unit);
 if(p.data.instruments){const box=document.createElement('div');box.className='instrument-grid';for(const t of p.data.instruments.tools){const a=document.createElement('article');a.textContent=`Instrument ${t.id} · bereik ${t.min}–${t.max} ${p.data.unit} · resolutie ${t.step} ${p.data.unit} · aparte fout ±${t.error} ${p.data.unit}`;box.append(a);}el('visual').append(box);}
 el('fields').replaceChildren();for(const f of p.fields){const label=document.createElement('label');label.textContent=f.label;const input=document.createElement(f.kind==='number'?'input':'select');input.id=f.id;input.name=f.id;if(f.kind==='number'){input.inputMode='decimal';input.autocomplete='off';}else{for(const x of ['',...f.options]){const o=document.createElement('option');o.value=x;o.textContent=x||'Kies';input.append(o);}}label.append(input);el('fields').append(label);}
 for(const id of ['feedback','hint-text','first'])el(id).textContent='';
}
el('load').onclick=load;el('task').onchange=load;
el('route').onchange=()=>{
 if(!q.data.scale)return;
 representations.add(el('route').value);
 (el('route').value==='sequential'?renderSequentialScale:renderScale)(el('visual'),q.data.scale,q.data.unit);
};
el('hint').onclick=()=>{helped=true;el('hint-text').textContent=q.hints[Math.min(hintLevel++,q.hints.length-1)];};
el('answer').onsubmit=event=>{event.preventDefault();const response=Object.fromEntries(new FormData(event.target));first??={response:structuredClone(response),helped,representations:[...representations]};const result=feedback(q,response);el('feedback').textContent=result.correct?'✓ Alle onderdelen zijn juist. Dit is geen automatische beheersingsbeslissing.':result.parts.filter(x=>!x.correct).map(x=>x.feedback).join(' ');el('first').textContent=`Eerste antwoord bewaard (${first.helped?'geholpen':'zelfstandig'}; vorm: ${first.representations.join(' + ')}). Verbeteringen veranderen dit niet.`;};
load();
