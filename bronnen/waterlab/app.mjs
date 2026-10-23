import {installFeedback} from './feedback.mjs';
import {createState,setPhase,step,submerged,record,sufficient} from './model.mjs';
import {goals,questions} from './data.mjs';
import {render2d} from './view2d.mjs';
import {activity} from './thermometer.mjs';
const $=id=>document.getElementById(id),clock=window.OefenlabAnimatie;
const state=setPhase(createState(),'ice');let unit='W1',tab='explain',selectedActivity='parts',goal=goals[0],viewer=null,index=0,helped=false,attempted=false,locked=false,progress={};
const trials=new Map();
let currentQuestionKey="";
try{progress=JSON.parse(localStorage.getItem('waterlab_v1')||'{}');if(!progress||typeof progress!=='object'||Array.isArray(progress))progress={};}catch{}
for(const g of goals){const stored=progress[g.id];if(stored){progress[g.id]={tries:Number.isFinite(stored.tries)?Math.max(0,stored.tries):0,evidence:Array.isArray(stored.evidence)?[...new Set(stored.evidence.filter(f=>questions.some(q=>q.goal===g.id&&q.family===f)))]:[]};}}
function save(){try{localStorage.setItem('waterlab_v1',JSON.stringify(progress));}catch{}}
function unitGoals(){return goals.filter(g=>unit==='W1'?['B1','B2','B3','B4','V1'].includes(g.id):['B5','B6','B7','B8','V2'].includes(g.id));}
function goalMenu(){$('goals').innerHTML=unitGoals().map(g=>`<button data-goal="${g.id}" aria-pressed="${g.id===goal.id}">${sufficient(progress[g.id])?'✓ ':''}${g.title}<small>${g.depth?'Verdieping':'Basis'} · ${new Set(progress[g.id]?.evidence||[]).size}/2 vraagfamilies</small></button>`).join('');$('progress').textContent=goals.filter(g=>sufficient(progress[g.id])).length+' van 10 doelen zelfstandig geoefend';document.querySelectorAll('[data-goal]').forEach(b=>b.onclick=()=>{pause();goal=goals.find(g=>g.id===b.dataset.goal);if(unit==='W2')selectedActivity=goal.activity;index=0;show();});}
function pause(){state.playing=false;clock.pause(true);$('play').textContent='Afspelen';}
function question(){return questions.filter(q=>q.goal===goal.id)[index%3];}
function loadQuestion(){const q=question();currentQuestionKey=q.goal+":"+q.family;const trial=trials.get(currentQuestionKey)||{};helped=!!trial.helped;attempted=!!trial.attempted;locked=!!trial.locked;$('prompt').textContent=q.prompt;$('q-count').textContent=goal.title+` · vraagfamilie ${index%3+1} van 3`;$('options').innerHTML=q.options.map((o,i)=>`<label><input type="radio" name="answer" value="${i}"> ${o}</label>`).join('');$('feedback').textContent='';$('check').disabled=locked;if(trial.choice!==undefined){const input=document.querySelector(`[name=answer][value="${trial.choice}"]`);if(input)input.checked=true;}if(locked)document.querySelectorAll('[name=answer]').forEach(e=>e.disabled=true);$('feedback').textContent=trial.feedback||'';}
function show(){goalMenu();$('lesson').hidden=tab!=='explain';$('practice').hidden=tab!=='practice';$('lab').hidden=tab==='practice';$('goal-kind').textContent=goal.depth?'Verdieping':'Basis';$('lesson-title').textContent=goal.title;$('lesson-text').textContent=goal.text;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));document.querySelectorAll('[data-unit]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.unit===unit)));$('phase-lab').hidden=unit!=='W1';$('thermo-lab').hidden=unit!=='W2';$('activity-label').hidden=unit!=='W2';$('activity-title').textContent=unit==='W1'?'Water in drie fasen':'Temperatuur onderzoeken';if(unit==='W2'){$('activity').value=selectedActivity;activity(selectedActivity);}if(tab==='practice')loadQuestion();}
for(const b of document.querySelectorAll('[data-unit]'))b.onclick=()=>{pause();unit=b.dataset.unit;goal=unitGoals()[0];if(unit==='W2')selectedActivity=goal.activity;index=0;show();};
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>{pause();tab=b.dataset.tab;show();};
$('try').onclick=()=>{tab='free';show();$('lab').scrollIntoView({behavior:'instant',block:'start'});};
$('activity').onchange=e=>{selectedActivity=e.target.value;activity(selectedActivity);};
function draw(){render2d($('scene'),state);if(viewer?.mode==='3d')viewer.update();}
const descriptions={ice:'IJs bij −10 °C: een open, regelmatig patroon. Elk molecuul trilt rond zijn vaste plaats.',liquid:'Vloeibaar water bij 20 °C: onregelmatig, gemiddeld dichter dan ijs. Moleculen wisselen van plaats en draaien.',gas:'Waterdamp bij 120 °C: grote afstanden. Moleculen bewegen vrij en botsen.'};
function phase(p){pause();setPhase(state,p);$('phase-description').textContent=descriptions[p];$('prediction-feedback').textContent='';document.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.phase===p)));draw();}
document.querySelectorAll('[data-phase]').forEach(b=>b.onclick=()=>phase(b.dataset.phase));
$('predict').onclick=()=>{const expected={ice:['open','vibrate'],liquid:['close','slide'],gas:['far','free']}[state.phase],a=$('prediction-distance').value,b=$('prediction-motion').value;$('prediction-feedback').textContent=!a||!b?'! Kies eerst afstand én bewegingsvrijheid.':a===expected[0]&&b===expected[1]?'✓ Goede voorspelling. Speel af en vergelijk.':'✗ Vergelijk het patroon en de bewegingsvrijheid. '+descriptions[state.phase];};
let frame=0,last=0;
function tick(now){if(!state.playing)return;const dt=last?(now-last)/1000:0;last=now;step(state,dt);draw();frame=clock.frame(tick);}
$('play').onclick=()=>{if(state.playing){pause();return;}state.playing=true;clock.pause(false);last=0;clock.cancelFrame(frame);frame=clock.frame(tick);$('play').textContent='Pauzeren';};
$('reset').onclick=()=>phase(state.phase);$('speed').onchange=e=>state.speed=+e.target.value;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
$('float-check').onclick=()=>{const f=submerged();$('float-image').innerHTML=`<svg viewBox="0 0 400 230" role="img" aria-label="IJsblok drijft met ongeveer 92 procent van het volume onder water"><path d="M20 90H380V220H20Z" fill="#b7dcf0"/><rect x="150" y="${90-100*(1-f)}" width="100" height="100" fill="#e5f5ff" stroke="#45566b" stroke-width="2"/><path d="M20 90H380" stroke="#2766ad" stroke-width="2"/><text x="25" y="65" fill="#16233b">IJs</text><text x="25" y="190" fill="#16233b">Vloeibaar water</text></svg>`;$('float-feedback').textContent=`${Math.abs(Number($('float-guess').value)-f*100)<3?'✓ Goede voorspelling.':'! Vergelijk met je voorspelling.'} Ongeveer ${Math.round(f*100)}% zit onder water: 0,917 / 0,998 ≈ 0,919. Dichtheid in g/cm³. De verplaatste hoeveelheid water weegt evenveel als het ijsblok.`;};
$('options').onchange=e=>{trials.set(currentQuestionKey,{...(trials.get(currentQuestionKey)||{}),choice:+e.target.value,helped,attempted,locked});};
$('answer-form').onsubmit=e=>{e.preventDefault();if(locked)return;const chosen=document.querySelector('[name=answer]:checked');if(!chosen){$('feedback').textContent='! Kies eerst een antwoord.';return;}const q=question(),correct=+chosen.value===q.answer;record(progress,q,correct,helped,!attempted);attempted=true;save();goalMenu();$('feedback').textContent=(correct?'✓ Goed. ':'✗ Nog niet. ')+q.feedback+(correct?(helped?' Dit antwoord was met hulp. Oefen een andere vraag zelfstandig.':' Je zelfstandige eerste antwoord telt mee.'):' Probeer opnieuw; deze vraag telt daarna als geholpen.');if(correct){locked=true;$('check').disabled=true;document.querySelectorAll('[name=answer]').forEach(e=>e.disabled=true);}else helped=true;trials.set(currentQuestionKey,{helped,attempted,locked,choice:+chosen.value,feedback:$('feedback').textContent});};
$('hint').onclick=()=>{helped=true;trials.set(currentQuestionKey,{...(trials.get(currentQuestionKey)||{}),helped:true});$('feedback').textContent='! Hint: '+goal.text;};
$('retry').onclick=()=>{const wasHelped=helped||attempted;trials.set(currentQuestionKey,{helped:wasHelped,attempted});loadQuestion();};
$('next').onclick=()=>{index++;loadQuestion();};
phase('ice');show();
// Geen autonome beweging bij openen; ook reduced-motion begint gepauzeerd.
import('./view3d.mjs').then(({mount})=>{viewer=mount($('scene'),state);}).catch(()=>{const p=document.createElement('p');p.textContent='3D is niet beschikbaar. Alle activiteiten werken in 2D.';$('scene').after(p);});

window.addEventListener('pagehide',pause);

export {state};
export function currentView(){return viewer;}

installFeedback(document.querySelectorAll('#feedback,#thermo-feedback,#prediction-feedback,#float-feedback,#scale-result'));
