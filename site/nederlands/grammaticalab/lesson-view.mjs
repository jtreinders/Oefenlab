import {topics} from './catalog.mjs';
import {theory} from './theory.mjs';
import {extensionTheory,checkControl} from './theory-modules.mjs';
import {lessonFor,levelDescriptions} from './lesson-levels.mjs';
import theorySentence from './theory-example.mjs';
import {answer,words} from './answers.mjs';
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const options=(items,value)=>items.map(([id,label])=>`<option value="${esc(id)}" ${id===value?'selected':''}>${esc(label)}</option>`).join('');
const lessonTopics=[...topics,...Object.entries(extensionTheory).map(([id,t])=>({id,name:t.name,kind:'uitbreiding'}))];
const marked=text=>text.split(/(\[\[.*?\]\])/g).map(x=>x.startsWith('[[')?`<mark>${esc(x.slice(2,-2))}</mark>`:esc(x)).join('');
function examples(t,u){
 return t.markedExamples.map((text,i)=>{
  if(!t.exampleReason)return `<li>${marked(text)}</li>`;
  return `<li><details class="lesson-reason" data-lesson-example="${i}"
    data-lesson-topic="${u.topic}" data-lesson-level="${u.level||'1F'}" ${u.openExamples?.includes(i)?'open':''}>
    <summary>Bekijk de ontleding: ${esc(text.replace(/\[\[|\]\]/g,''))}</summary>
    <p>${marked(text)}</p><p>${esc(t.exampleReason)}</p>
  </details></li>`;
 }).join('');
}
function inspectExample(u,title){
 if(!theory[u.topic])return '';
 const expected=answer(theorySentence,u.topic),ids=Object.values(expected).flat();
 return `<h3>Zelf bekijken</h3><p>Bekijk de woorden en zinsdelen in dit vaste voorbeeld.</p>
  <div class="example-line">${theorySentence.tokens.map(t=>`<span class="${u.revealed&&ids.includes(t.id)?'marked':''}">${esc(t.text)}</span>`).join(' ')}</div>
  <button class="btn sec" id="reveal" aria-pressed="${u.revealed}">${u.revealed?'Verberg onderdelen':'Maak onderdelen zichtbaar'}</button>
  ${u.revealed?`<p>${Object.entries(expected).map(([key,value])=>`${esc(key==='woorden'?title.name:key)}: <b>${esc(words(theorySentence,value))}</b>`).join('<br>')}</p>`:''}`;
}
export function renderLesson(u){
 const t=lessonFor(u.topic,u.level||'1F'),title=lessonTopics.find(t=>t.id===u.topic);
 const feedback=u.controlChoice===undefined?null:checkControl(t,u.controlChoice);
 const kind=title.kind==='uitbreiding'?'Uitbreidingsmodule':title.kind==='woordsoort'?'Woordsoort — benoem losse woorden':'Zinsdeel — benoem woordgroepen';
 return `<section class="card"><h2>Uitleg</h2>
  <label>Grammaticaonderwerp<select id="theory-topic">${options(lessonTopics.map(t=>[t.id,t.name]),u.topic)}</select></label>
  ${theory[u.topic]?`<label>Uitlegniveau<select id="theory-level">${options(Object.entries(levelDescriptions).map(([id,text])=>[id,`${id} — ${text}`]),u.level||'1F')}</select></label>
  <p>Deze niveaus geven de opbouw van de uitleg aan; ze zijn geen leerjaarindeling.</p>`:''}
  <p class="tag">${kind}</p><h2>${esc(title.name)}</h2><p>${esc(t.definition)}</p>
  <h3>Herkennen en aanpakken</h3><ol>${t.strategy.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
  <section class="walk"><h3>Stap voor stap</h3><p>Stap ${u.step+1} van ${t.strategy.length}</p>
   <p>${esc(t.strategy[u.step])}</p><div class="actions">
    <button class="btn sec" data-walk="-1" ${u.step===0?'disabled':''}>Vorige</button>
    <button class="btn sec" data-walk="1" ${u.step===t.strategy.length-1?'disabled':''}>Volgende</button>
   </div>
  </section>
  <h3>Voorbeelden</h3><p>${t.exampleReason?'Open een voorbeeld om de markering en de reden te bekijken.':'De gemarkeerde delen laten het onderwerp van deze uitleg zien.'}</p>
  <ul>${examples(t,u)}</ul>${inspectExample(u,title)}
  <h3>Veelgemaakte fouten</h3><p>${esc(t.mistakes)}</p>
  <h3>Let ook hierop</h3><p>${esc(t.exceptions)}</p>
  <h3>Controleer jezelf</h3><p>${esc(t.control.question)}</p>
  <div class="actions">${t.control.options.map((x,i)=>`<button class="btn sec" data-control="${i}" aria-pressed="${u.controlChoice===i}">${esc(x)}</button>`).join('')}</div>
  <div class="fb ${feedback?(feedback.correct?'good':'bad'):''}" role="status" aria-live="polite">
   ${feedback?`<b>${feedback.correct?'✓ Goed.':'✗ Probeer opnieuw.'}</b> ${esc(feedback.feedback)}`:''}
  </div>
 </section>`;
}
