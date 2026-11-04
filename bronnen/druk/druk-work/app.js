(()=>{'use strict';
const $=id=>document.getElementById(id),fmt=n=>new Intl.NumberFormat('nl-NL',{maximumSignificantDigits:6}).format(n),parse=s=>/^[-+]?\d*(?:[.,]\d+)?$/.test(String(s).trim())&&String(s).trim()!==''?Number(String(s).trim().replace(',','.')):NaN;
const pressure=(F,A)=>F/(A/10000),topics=['Kracht en oppervlakte','Rekenen met druk','Eenheden omrekenen','Druk in de praktijk'],goals=['Kracht en oppervlakte','Druk berekenen','Eenheden','Toepassen'];
const lessons=[
['Een kracht kan een materiaal vervormen. Hoe groot dat vervormend effect is, hangt af van twee dingen: de grootte van de kracht en de grootte van het oppervlak. Vergelijk steeds hetzelfde materiaal onder dezelfde omstandigheden.','De oranje pijl stelt de kracht voor. Bij dezelfde oppervlakte geeft een grotere kracht een grotere druk.','De blauwe lijn stelt het contactoppervlak voor. Dezelfde kracht over een groter oppervlak geeft een kleinere druk.','Druk combineert beide: p = F / A. Twee keer zoveel kracht én twee keer zoveel oppervlakte geven dezelfde druk.'],
['Druk is kracht per oppervlakte-eenheid. We gebruiken het symbool p.','Bereken druk met p = F / A. Bij 200 N op 100 cm² is p = 2 N/cm².','Zoek je de kracht? Gebruik F = p · A. Zoeken we de oppervlakte, dan is A = F / p.','Controleer de eenheden. N en cm² leveren N/cm². N en m² leveren Pa, want 1 Pa = 1 N/m².'],
['Een vierkante meter bevat 100 × 100 = 10.000 vierkante centimeter. Dus 1 m² = 10.000 cm².','Voor dezelfde kracht is het getal voor de oppervlakte in m² 10.000 keer kleiner dan in cm².','Daarom is het drukgetal in Pa 10.000 keer groter: 1 N/cm² = 10.000 Pa.','Van N/cm² naar Pa: × 10.000. Van Pa naar N/cm²: ÷ 10.000. Bijvoorbeeld 2 N/cm² = 20.000 Pa.'],
['Sneeuwschoenen verdelen dezelfde kracht over meer sneeuw. De gemiddelde druk wordt kleiner.','Een brede fundering verdeelt de kracht van een gebouw over een groter oppervlak. De druk op de grond wordt kleiner.','Een scherp mes of een smalle punt heeft een klein contactoppervlak. Bij dezelfde kracht is de druk groter.','Kijk altijd naar de totale contactoppervlakte én de kracht. Alleen een grotere massa vertelt nog niet welke situatie de grootste druk geeft.']];
const numeric=(q,g,a,u,h,sol)=>({q,g,answer:a,unit:u,h,sol});
const pick=(q,options,a,h,sol)=>({q,g:'Vergelijk onder gelijke omstandigheden.',choices:options,answer:a,h,sol});
const bank=[
[pick('De kracht wordt twee keer zo groot. De contactoppervlakte blijft gelijk. Wat gebeurt er met de druk?',['Twee keer zo groot','Twee keer zo klein','Gelijk'],0,'Gebruik p = F / A.','De teller verdubbelt: de druk wordt twee keer zo groot.'),pick('De contactoppervlakte verdubbelt bij dezelfde kracht. Wat gebeurt er met de druk?',['Twee keer zo groot','Twee keer zo klein','Gelijk'],1,'Deel dezelfde kracht door een groter oppervlak.','De noemer verdubbelt: de druk halveert.'),pick('Kracht én oppervlakte verdubbelen. Wat gebeurt er met de druk?',['Twee keer zo groot','Twee keer zo klein','Gelijk'],2,'Vervang F en A door 2F en 2A.','2F / 2A = F / A. De druk blijft gelijk.'),pick('A: 200 N op 100 cm². B: 200 N op 200 cm². Waar is de druk groter?',['Bij A','Bij B','Even groot'],0,'Bereken voor beide de kracht per cm².','A: 2 N/cm². B: 1 N/cm². A heeft de grootste druk.'),pick('A: 400 N op 200 cm². B: 200 N op 50 cm². Waar is de druk groter?',['Bij A','Bij B','Even groot'],1,'De grootste kracht hoeft niet de grootste druk te geven.','A: 2 N/cm². B: 4 N/cm². De druk bij B is groter.')],
[numeric('Bereken de druk.','F = 300 N; A = 150 cm²',2,'N/cm²','p = F / A','p = 300 / 150 = 2 N/cm².'),numeric('Bereken de druk in pascal.','F = 600 N; A = 0,03 m²',20000,'Pa','1 Pa = 1 N/m²; p = F / A.','p = 600 / 0,03 = 20.000 Pa.'),numeric('Bereken de kracht.','p = 4 N/cm²; A = 25 cm²',100,'N','F = p · A','F = 4 × 25 = 100 N.'),numeric('Bereken de contactoppervlakte.','F = 800 N; p = 20.000 Pa',.04,'m²','A = F / p; Pa is N/m².','A = 800 / 20.000 = 0,04 m².'),numeric('Een leerling staat stil op twee voeten. Bereken de druk.','m = 60 kg; g = 10 N/kg; per voet 150 cm²',2,'N/cm²','Bereken F = m · g en tel beide contactoppervlakken op.','F = 60 × 10 = 600 N. A = 2 × 150 = 300 cm². p = 600 / 300 = 2 N/cm².'),numeric('Bereken de kracht op een ondergrond.','p = 30.000 Pa; A = 0,2 m²',6000,'N','F = p · A','F = 30.000 × 0,2 = 6.000 N.')],
[numeric('Reken om naar pascal.','3 N/cm²',30000,'Pa','Van N/cm² naar Pa: × 10.000.','3 × 10.000 = 30.000 Pa.'),numeric('Reken om naar N/cm².','45.000 Pa',4.5,'N/cm²','Van Pa naar N/cm²: ÷ 10.000.','45.000 / 10.000 = 4,5 N/cm².'),numeric('Reken de oppervlakte om naar m².','250 cm²',.025,'m²','1 m² = 10.000 cm².','250 / 10.000 = 0,025 m².'),numeric('Reken de oppervlakte om naar cm².','0,08 m²',800,'cm²','1 m² = 10.000 cm².','0,08 × 10.000 = 800 cm².'),numeric('Reken om naar pascal.','0,12 N/cm²',1200,'Pa','Vermenigvuldig met 10.000.','0,12 × 10.000 = 1.200 Pa.'),numeric('Bereken de druk in pascal.','F = 500 N; A = 250 cm²',20000,'Pa','Reken A om naar m², of reken N/cm² achteraf om.','250 cm² = 0,025 m². p = 500 / 0,025 = 20.000 Pa.')],
[pick('Waarom helpen sneeuwschoenen tegen wegzakken?',['De kracht verdwijnt','Het contactoppervlak wordt groter','De massa wordt kleiner'],1,'Wat verandert er aan F en A?','Bij dezelfde kracht neemt het oppervlak toe, waardoor de druk afneemt.'),pick('Waarom krijgt een gebouw een brede fundering?',['Om de druk op de grond te verkleinen','Om de zwaartekracht uit te schakelen','Om de druk te vergroten'],0,'Een brede fundering vergroot het contactoppervlak.','De kracht wordt over meer grond verdeeld. p = F / A wordt kleiner.'),pick('Waarom snijdt een scherp mes bij dezelfde kracht gemakkelijker?',['Het oppervlak is groter','De druk is kleiner','Het contactoppervlak is kleiner en de druk groter'],2,'Kijk naar het contactoppervlak van de snede.','Een kleiner snijvlak geeft bij dezelfde kracht een grotere druk.'),pick('Een voertuig krijgt extra banden. Totale kracht gelijk, totale contactoppervlakte groter. Wat gebeurt er?',['Gemiddelde druk neemt af','Gemiddelde druk neemt toe','Druk blijft altijd gelijk'],0,'Gebruik het totale contactoppervlak van alle banden.','Dezelfde kracht over een groter totaal oppervlak geeft een kleinere gemiddelde druk.'),numeric('Een punt wordt smaller. Bereken de nieuwe druk.','F = 20 N; nieuw contactoppervlak = 0,02 cm²',1000,'N/cm²','De druk op de punt is F / A.','p = 20 / 0,02 = 1.000 N/cm².')]
];
let mode='explain',topic=0,index=[0,0,0,0],task,solved=false,assisted=false,step=0,lessonTimer=0,c={F1:200,F2:200,A1:100,A2:200},context='blocks',fraction=0,running=false,raf=0,last=0,dirty=false,history=[],inputMode='force',units={A:'cm2',B:'cm2'};
let stats=[0,0,0,0];try{const x=JSON.parse(localStorage.getItem('druk_progress'));if(Array.isArray(x)&&x.length===4&&x.every(n=>Number.isSafeInteger(n)&&n>=0))stats=x;}catch{}
function feedback(s,kind='info'){$('feedback').className='ol-feedback is-'+kind;$('feedback').replaceChildren();const p=document.createElement('p');p.textContent=s;$('feedback').append(p);}
function stop(){window.OefenlabAnimatie.cancelFrame(raf);running=false;$('pause').disabled=true;$('pause').textContent='Pauze';}
function stopLesson(){window.OefenlabAnimatie.clear(lessonTimer);lessonTimer=0;$('play').textContent='Afspelen';}
function progress(){$('score').textContent=stats[topic]+' zelfstandig goed';$('progress').textContent='Zelfstandig goed zonder hint of eerdere fout: '+stats.reduce((a,b)=>a+b,0)+'. Opdrachten komen na één ronde terug.';}
function draw(){$('stepText').hidden=mode!=='explain';const mask=mode==='practice',focus=mode==='explain'?step:-1;let s='';[1,2].forEach((n,i)=>{const x=200+i*400,F=c['F'+n],A=c['A'+n],p=pressure(F,A),width=80+150*Math.sqrt(A/Math.max(c.A1,c.A2)),d=fraction*32*p/(p+20000),y=295+d,foot=(context==='knife'||context==='pin')?width/4:width;
s+=`<text x="${x}" y="32" text-anchor="middle" class="label">Proef ${i?'B':'A'}</text><rect x="${i*400+22}" y="295" width="356" height="105" fill="${context==='snow'?'#e4f1fc':'#e5dfd2'}"/><path d="M${x-foot/2} 295 V${y} H${x+foot/2} V295" fill="#b7a58b" stroke="#7d6b54" stroke-width="2"/>`;
if(context==='pin')s+=`<path d="M${x-40} ${y-110} H${x+40} V${y-98} H${x+22} V${y-40} L${x+width/8} ${y} H${x-width/8} L${x-22} ${y-40} V${y-98} H${x-40} Z" fill="#b8c4d6" stroke="#55647e" stroke-width="2"/>`;
else if(context==='knife')s+=`<path d="M${x-55} 205 H${x+55} L${x+width/8} ${y} H${x-width/8} Z" fill="#b8c4d6" stroke="#55647e" stroke-width="2"/>`;
else if(context==='foundation')s+=`<rect x="${x-45}" y="${y-100}" width="90" height="80" fill="#d5a08a"/><rect x="${x-width/2}" y="${y-20}" width="${width}" height="20" fill="#b8c4d6" stroke="#55647e" stroke-width="2"/>`;
else s+=`<rect x="${x-width/2}" y="${y-70}" width="${width}" height="70" rx="${context==='snow'?24:4}" fill="#bdcce4" stroke="#55647e" stroke-width="2"/>`;
const contact=(context==='knife'||context==='pin')?width/4:width;
s+=`<line x1="${x}" y1="120" x2="${x}" y2="${y-78}" stroke="#c2410c" stroke-width="${focus===1?7:4}" marker-end="url(#forceArrow)"/><text x="${x}" y="92" text-anchor="middle" class="forceLabel">F = ${mask?'?':fmt(F)+' N'}</text><line x1="${x-contact/2}" y1="${y}" x2="${x+contact/2}" y2="${y}" stroke="#1d4fd8" stroke-width="${focus===2?8:5}"/><text x="${x}" y="365" text-anchor="middle">A = ${mask?'?':fmt(A)+' cm²'}</text><text x="${x}" y="425" text-anchor="middle">${mask?'Gebruik de opdrachtgegevens':'p = '+fmt(p/10000)+' N/cm²'}</text>`;
});$('drawing').innerHTML=s;$('scene').setAttribute('aria-label',mask?'Schematische illustratie. Gebruik de gegevens in de opdracht.':`Proef A: ${fmt(c.F1)} newton op ${fmt(c.A1)} vierkante centimeter. Proef B: ${fmt(c.F2)} newton op ${fmt(c.A2)} vierkante centimeter.`);$('caption').textContent=mask?'De tekening is alleen een illustratie; de getallen staan in de opdracht.':'Oranje pijl: kracht. Blauwe lijn: contactoppervlak (schematisch, geen schaaltekening).';$('readout').textContent=mask?'Kies de juiste formule en gebruik passende eenheden.':`A: ${fmt(pressure(c.F1,c.A1))} Pa · B: ${fmt(pressure(c.F2,c.A2))} Pa`;$('conversion').hidden=topic!==2||mask;$('conversion').innerHTML='1 m² = <b>10.000 cm²</b><br>1 N/cm² = <b>10.000 Pa</b>';$('animate').disabled=mask||dirty;$('saveTrial').disabled=dirty;}
function lesson(){ $('theory').innerHTML='<p>'+lessons[topic][0]+'</p>';$('stepText').textContent=`${step+1}/4 — ${lessons[topic][step]}`;if(window.OefenlabUitleg)OefenlabUitleg.wissel($('drawing'),draw,topic+'/'+step);else draw();}
function newTask(){task=bank[topic][index[topic]%bank[topic].length];solved=false;assisted=$('level').value==='help';$('question').textContent=task.q;$('given').textContent=task.g;$('scaffold').textContent=assisted?task.h:'Werk zelfstandig. Je mag een rekenmachine gebruiken.';$('answer').value='';$('answer').hidden=!!task.choices;$('choice').hidden=!task.choices;$('answerLabel').hidden=!!task.choices;$('answerLabel').textContent='Antwoord in '+(task.unit||'')+' (zonder eenheid)';$('choice').replaceChildren(new Option('Kies een antwoord',''));if(task.choices)task.choices.forEach((v,i)=>$('choice').add(new Option(v,String(i))));$('check').disabled=false;feedback('Lees de opdracht. Gebruik bij decimalen een komma of punt; geen duizendtalscheiding.');draw();progress();}
function setMode(m){stop();stopLesson();mode=m;fraction=0;['practice','free','explain'].forEach(x=>{$('panel-'+x).hidden=x!==m;$('tab-'+x).setAttribute('aria-selected',String(x===m));$('tab-'+x).tabIndex=x===m?0:-1;});$('historyBox').hidden=m!=='free'||!history.length;if(m==='practice')newTask();else if(m==='explain'){step=0;lesson();feedback('Speel de vier uitlegstappen af of ga zelf stap voor stap.');}else{feedback('Verander een instelling en kies Pas proef toe.');draw();}progress();}
function select(t){topic=t;stop();stopLesson();fraction=0;step=0;$('sceneTitle').textContent=topics[t];$('goal').textContent=goals[t];document.querySelectorAll('.topic').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===t)));if(mode==='practice')newTask();else lesson();progress();}
function markDirty(){dirty=true;stop();stopLesson();draw();feedback('Je instellingen zijn gewijzigd. Kies Pas proef toe om de berekening en tekening bij te werken.');}
function apply(){const mult=inputMode==='mass'?10:1,F1=parse($('forceA').value)*mult,F2=$('sameForce').checked?F1:parse($('forceB').value)*mult,A1=parse($('areaA').value)*(units.A==='m2'?10000:1),A2=parse($('areaB').value)*(units.B==='m2'?10000:1);if(![F1,F2,A1,A2].every(Number.isFinite)||F1<0||F2<0||F1>1e8||F2>1e8||A1<1e-6||A2<1e-6||A1>1e8||A2>1e8){feedback('Gebruik geldige getallen: kracht 0–100.000.000 N en oppervlakte 0,000001–100.000.000 cm². Gebruik geen duizendtalscheiding.','bad');return false;}c={F1,F2,A1,A2};$('forceB').value=String(F2/mult).replace('.',',');dirty=false;fraction=0;stop();draw();feedback('Proef bijgewerkt. Vergelijk de druk en bekijk het schematische indrukken.','good');return true;}
function frame(t){if(!running)return;fraction=Math.min(1,fraction+(t-last)/4000);last=t;draw();if(fraction<1)raf=window.OefenlabAnimatie.frame(frame);else stop();}
function animate(){if(dirty||mode==='practice')return;stop();fraction=0;if(matchMedia('(prefers-reduced-motion: reduce)').matches){fraction=1;draw();return;}running=true;last=window.OefenlabAnimatie.now();$('pause').disabled=false;raf=window.OefenlabAnimatie.frame(frame);}
function historyRender(){$('history').innerHTML=history.map((v,i)=>`<tr><th>${i+1}</th><td>${fmt(v.F1)} / ${fmt(v.F2)} N</td><td>${fmt(v.A1)} / ${fmt(v.A2)} cm²</td><td>${fmt(pressure(v.F1,v.A1))} / ${fmt(pressure(v.F2,v.A2))} Pa</td></tr>`).join('');$('historyBox').hidden=mode!=='free'||!history.length;}
$('topics').innerHTML=topics.map((t,i)=>`<button class="topic" aria-pressed="${i===0}" data-topic="${i}"><b>${i+1}</b><span>${t}</span></button>`).join('');document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>select(Number(b.dataset.topic)));const tabs=[...document.querySelectorAll('[data-tab]')];tabs.forEach((b,i)=>{b.onclick=()=>setMode(b.dataset.tab);b.onkeydown=e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%3;else if(e.key==='ArrowLeft')j=(i+2)%3;else if(e.key==='Home')j=0;else if(e.key==='End')j=2;else return;e.preventDefault();tabs[j].click();tabs[j].focus();};});
$('check').onclick=()=>{if(solved)return;const val=task.choices?($('choice').value===''?NaN:Number($('choice').value)):parse($('answer').value);if(!Number.isFinite(val)){feedback('Vul eerst een geldig antwoord in.','bad');return;}if(Math.abs(val-task.answer)>Math.max(1e-9,Math.abs(task.answer)*.001)){assisted=true;feedback('Nog niet goed. Controleer de formule, totale oppervlakte en eenheden.','bad');return;}solved=true;$('check').disabled=true;if(!assisted){stats[topic]++;try{localStorage.setItem('druk_progress',JSON.stringify(stats));}catch{}}feedback('Goed! '+task.sol,'good');progress();};$('answer').onkeydown=e=>{if(e.key==='Enter')$('check').click();};$('hint').onclick=()=>{assisted=true;feedback(task.h);};$('solution').onclick=()=>{assisted=true;solved=true;$('check').disabled=true;feedback(task.sol);};$('next').onclick=()=>{index[topic]++;newTask();};$('level').onchange=()=>{assisted=true;$('scaffold').textContent=$('level').value==='help'?task.h:'Kies Volgende voor een nieuwe zelfstandige opdracht.';};
$('step').onclick=()=>{stopLesson();step=Math.min(3,step+1);lesson();};$('restart').onclick=()=>{stopLesson();step=0;lesson();};$('play').onclick=()=>{if(lessonTimer){stopLesson();return;}if(step===3)step=0;lesson();$('play').textContent='Pauze uitleg';lessonTimer=window.OefenlabAnimatie.interval(()=>{step++;lesson();if(step===3)stopLesson();},6500);};
$('animate').onclick=animate;$('pause').onclick=()=>{if(running){window.OefenlabAnimatie.cancelFrame(raf);running=false;$('pause').textContent='Verder';}else{running=true;last=window.OefenlabAnimatie.now();$('pause').textContent='Pauze';raf=window.OefenlabAnimatie.frame(frame);}};$('reset').onclick=()=>{stop();fraction=0;draw();};$('apply').onclick=apply;
['forceA','forceB','areaA','areaB'].forEach(id=>$(id).oninput=markDirty);$('sameForce').onchange=()=>{$('forceB').disabled=$('sameForce').checked;markDirty();};
['A','B'].forEach(k=>$('unit'+k).onchange=()=>{const val=parse($('area'+k).value),next=$('unit'+k).value;if(Number.isFinite(val))$('area'+k).value=String(val*(units[k]==='cm2'&&next==='m2'?.0001:units[k]==='m2'&&next==='cm2'?10000:1));units[k]=next;markDirty();});
$('inputMode').onchange=()=>{const next=$('inputMode').value;['A','B'].forEach(k=>{const v=parse($('force'+k).value);if(Number.isFinite(v))$('force'+k).value=String(v*(inputMode===next?1:next==='mass'?.1:10));$('forceLabel'+k).textContent=next==='mass'?'Massa (kg)':'Kracht (N)';});inputMode=next;markDirty();};
$('context').onchange=()=>{context=$('context').value;const pointed=context==='knife'||context==='pin';if(pointed&&inputMode==='mass'){$('inputMode').value='force';$('inputMode').onchange();}$('inputMode').disabled=pointed;$('contextNote').textContent=pointed?'Vergelijk twee contactvlakken onder dezelfde aangelegde kracht. De vorm is schematisch.':context==='snow'?'Vergelijk de totale oppervlakte van twee schoenen met die van twee sneeuwschoenen.':context==='foundation'?'Vergelijk twee funderingen die dezelfde kracht over een andere oppervlakte verdelen.':'Vergelijk twee blokken op hetzelfde materiaal.';const values=pointed?[20,1,.02]:context==='snow'?[600,300,1200]:context==='foundation'?[100000,10000,40000]:[200,100,200];$('sameForce').checked=true;$('forceB').disabled=true;['A','B'].forEach((k,i)=>{$('force'+k).value=String(values[0]/(inputMode==='mass'?10:1));$('area'+k).value=String(values[i+1]);$('unit'+k).value='cm2';units[k]='cm2';});apply();};
$('saveTrial').onclick=()=>{if(dirty)return;history.push({...c});if(history.length>5)history.shift();historyRender();feedback('Vergelijking toegevoegd aan de tabel.');};$('clearTrials').onclick=()=>{history=[];historyRender();feedback('De vergelijkingstabel is leeg.');};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();stopLesson();}});
/* ---------- leerpad: één ronde = alle opgaven van een onderwerp, hulp past zich aan (LABSTIJL §5) ----------
   Een laag om de bestaande oefeningen heen. Zonder ronde (en in de tests) werkt alles zoals voorheen. */
const SUPPORT=['full','medium','none'],SUP_LABEL={full:'Met hulp',medium:'Minder hulp',none:'Zelfstandig'};
const PAD_DESC=['Wat gebeurt er met de druk als kracht of oppervlakte verandert?','Bereken p = F / A, F = p · A en A = F / p.','Van N/cm² naar Pa en terug.','Sneeuwschoenen, fundering, mes en punaise.'];
const PAD_EX=['twee keer zoveel kracht: twee keer zoveel druk','p = F / A','1 N/cm² = 10.000 Pa','druk klein houden of juist groot maken'];
let ronde=null,pad={},vrijOef=false;
try{const p=JSON.parse(localStorage.getItem('druk-voortgang')||'{}');if(p&&typeof p==='object')pad=p;}catch{}
const bewaarPad=()=>{try{localStorage.setItem('druk-voortgang',JSON.stringify(pad));}catch{}};
const esc=t=>String(t).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const info=(label,html)=>'<details class="info"><summary aria-label="'+esc(label)+'"><span aria-hidden="true">?</span></summary><div>'+html+'</div></details>';
const rondeLen=t=>bank[t].length,beheerst=t=>bank[t].length-1;
const inRonde=()=>mode==='practice'&&ronde&&!ronde.klaar,inVrij=()=>mode==='practice'&&!ronde&&vrijOef;
function oefStaat(){
 const oef=mode==='practice',leeg=oef&&(!ronde||ronde.klaar)&&!inVrij();
 $('leerpad').hidden=!leeg;$('taakblok').hidden=leeg;$('rondekop').hidden=!(inRonde()||inVrij());$('topics').hidden=oef&&!inVrij();document.body.classList.toggle('leerpad-actief',leeg);
 ['level'].forEach(id=>$(id).hidden=!!inRonde());document.querySelector('label[for="level"]').hidden=!!inRonde();
 $('hint').hidden=false;
 if(leeg)(ronde?renderResultaat:renderLeerpad)();else if(inRonde())rondeUI();
 else if(inVrij()){$('rondekop').innerHTML='<span>Vrij oefenen · zonder ronde en zonder leerpad</span><span class="grow"></span><button type="button" class="link" id="stop">Naar het leerpad</button>';$('stop').onclick=()=>{vrijOef=false;oefStaat();};$('next').textContent='Volgende';$('next').className='ol-btn-ghost';}
}
function renderLeerpad(){
 const next=topics.find((t,i)=>!(pad[i]&&pad[i].mastered))||topics[topics.length-1];
 $('leerpad').innerHTML='<div class="kop"><h2>Leerpad</h2>'+info('Hoe werkt de hulp?','<p>Je begint <b>Met hulp</b>: de hint staat bij de opgave.</p><p>Gaat het goed, dan krijg je <b>Minder hulp</b> (de hint zit achter een knop) en daarna ga je <b>Zelfstandig</b> verder. Maak je een fout, dan krijg je weer meer hulp.</p><p>Kom je er niet uit? Kies <b>Bekijk uitwerking</b>. Die opgave telt dan niet als foutloos.</p>')+'</div>'+
  '<p class="leerpadzin">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>'+
  '<ol class="path">'+topics.map((t,i)=>{const p=pad[i]||{};return '<li class="'+(p.mastered?'mastered ':'')+(t===next?'next':'')+'"><span class="lvnum">'+(p.mastered?'✓':i+1)+'</span><div class="lvtxt"><strong>'+t+'</strong><span class="small">'+PAD_DESC[i]+'</span><span class="ex">'+PAD_EX[i]+'</span></div><div class="lvact"><button type="button" class="btn sec" data-start="'+i+'" aria-label="Start '+esc(t)+'">Start</button><span class="small">'+(p.mastered?'beheerst':p.best?'beste: '+p.best+' van '+rondeLen(i):'nog niet gedaan')+'</span></div></li>';}).join('')+'</ol>'+
  '<p class="small">Een ronde is alle opgaven van een onderwerp (5 of 6). Heb je ze op één na allemaal in één keer goed, dan beheers je het onderwerp. Je voortgang blijft bewaard in deze browser.</p>'+
  '<p class="small">Liever zelf kiezen? <button type="button" class="link" id="vrijOefenen">Oefen vrij, zonder ronde</button>: je kiest zelf het onderwerp en de hulp.</p>';
 $('vrijOefenen').onclick=()=>vrijOefenen();
 $('leerpad').querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>startRonde(+b.dataset.start));
}
function vrijOefenen(){ronde=null;vrijOef=true;if(mode!=='practice')setMode('practice');else newTask();oefStaat();}
function startRonde(t){
 vrijOef=false;ronde={level:t,i:0,goed:0,fout:0,hints:0,support:'full',streak:0,res:[],af:false,gepoogd:false,start:index[t]};
 if(mode!=='practice')setMode('practice');select(t);
 try{history.replaceState(null,'','#niveau'+(t+1));}catch{}
}
function supportDots(){const i=SUPPORT.indexOf(ronde.support);return '<span class="sup" title="Hoeveel hulp je krijgt">'+[0,1,2].map(k=>'<i class="'+(k<=2-i?'on':'')+'"></i>').join('')+' '+SUP_LABEL[ronde.support]+'</span>';}
function rondeUI(){
 const n=rondeLen(ronde.level);
 $('rondekop').innerHTML='<span>'+(ronde.level+1)+'. '+topics[ronde.level]+' · opgave '+(ronde.i+1)+' van '+n+'</span>'+supportDots()+'<span class="grow"></span><span class="score">'+ronde.goed+' van '+(ronde.i+(ronde.af?1:0))+' foutloos</span><button type="button" class="link" id="stop">Stoppen</button>';
 $('stop').onclick=()=>{ronde=null;try{history.replaceState(null,'',location.pathname+location.search);}catch{}oefStaat();};
 $('hint').hidden=ronde.support==='none';
 $('next').textContent=ronde.af?(ronde.i===n-1?'Bekijk je resultaat':'Volgende opgave →'):'Volgende';$('next').className=ronde.af?'ol-btn':'ol-btn-ghost';
}
function adapt(schoon){
 const i=SUPPORT.indexOf(ronde.support);
 if(schoon){ronde.streak++;const nodig=ronde.support==='full'?2:3;if(i<2&&ronde.streak>=nodig){ronde.support=SUPPORT[i+1];ronde.streak=0;return '<div class="fb good">Goed bezig! Bij de volgende opgave krijg je minder hulp: <b>'+SUP_LABEL[ronde.support]+'</b>.</div>';}}
 else{ronde.streak=0;if(i>0){ronde.support=SUPPORT[i-1];return '<div class="fb info">Bij de volgende opgave krijg je weer meer hulp: <b>'+SUP_LABEL[ronde.support]+'</b>.</div>';}}
 return '';
}
function rondeAf(schoon){
 if(!inRonde()||ronde.af)return;
 ronde.af=true;ronde.res.push({ok:schoon,t:task.q});schoon?ronde.goed++:ronde.fout++;
 const melding=adapt(schoon);if(melding)$('feedback').insertAdjacentHTML('afterend','<div id="rondeMelding">'+melding+'</div>');
 rondeUI();
}
function renderResultaat(){
 const t=ronde.level,n=rondeLen(t),m=beheerst(t);
 $('leerpad').innerHTML='<h2>Resultaat: '+topics[t]+'</h2><div class="sumgrid"><div><b>'+ronde.goed+'</b>goed</div><div><b>'+ronde.fout+'</b>met een fout</div><div><b>'+ronde.hints+'</b>hints</div></div>'+
  (ronde.goed>=m?'<div class="fb good"><b>Onderwerp beheerst.</b> Ga verder met het volgende onderwerp.</div>':'<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt '+m+' van de '+n+' opgaven foutloos nodig. Oefen dit onderwerp nog een keer.</div>')+
  '<ul class="reslist">'+ronde.res.map(r=>'<li><span class="mk '+(r.ok?'ok':'no')+'">'+(r.ok?'✓':'✗')+'</span>'+esc(r.t)+'</li>').join('')+'</ul>'+
  '<div class="actions"><button type="button" class="btn" id="naarPad">Naar het leerpad</button><button type="button" class="btn sec" id="nogeens">Nog een keer</button></div>';
 $('naarPad').onclick=()=>{ronde=null;oefStaat();};$('nogeens').onclick=()=>startRonde(ronde.level);
}
/* bestaande functies aanvullen */
{
 const _newTask=newTask;newTask=function(){
  if(inRonde())$('level').value=ronde.support==='full'?'help':'independent';
  _newTask();
  document.getElementById('rondeMelding')?.remove();
  if(inRonde()){
   if(ronde.af&&ronde.taak===task){solved=true;$('check').disabled=true;feedback('Deze opgave heb je al gedaan. Kies Volgende opgave.');}
   else{ronde.taak=task;ronde.af=false;ronde.gepoogd=false;}
   oefStaat();
  }
 };
 const _setMode=setMode;setMode=function(m){
  _setMode(m);
  if(m==='practice'&&inRonde()&&topic!==ronde.level){select(ronde.level);}
  oefStaat();
 };
 document.querySelectorAll('[data-tab]').forEach(b=>{b.onclick=()=>setMode(b.dataset.tab);});
 const _check=$('check').onclick;$('check').onclick=()=>{const voor=solved;_check();
  if(!inRonde()||voor)return;
  if(solved)rondeAf(!ronde.gepoogd);else if(/Nog niet goed/.test($('feedback').textContent))ronde.gepoogd=true;};
 const _hint=$('hint').onclick;$('hint').onclick=()=>{if(inRonde())ronde.hints++;_hint();};
 const _sol=$('solution').onclick;$('solution').onclick=()=>{const voor=solved;_sol();if(inRonde()&&!voor)rondeAf(false);};
 const _next=$('next').onclick;$('next').onclick=()=>{
  if(inRonde()){
   if(!ronde.af){feedback('Maak eerst deze opgave af. Kom je er niet uit? Kies Bekijk uitwerking.');return;}
   ronde.i++;
   if(ronde.i>=rondeLen(ronde.level)){ronde.klaar=true;const p=pad[ronde.level]||{};p.best=Math.max(p.best||0,ronde.goed);if(ronde.goed>=beheerst(ronde.level))p.mastered=true;pad[ronde.level]=p;bewaarPad();document.getElementById('rondeMelding')?.remove();try{history.replaceState(null,'',location.pathname+location.search);}catch{}oefStaat();window.scrollTo?.({top:0});return;}
  }
  _next();
 };
}

window.Druk={start:startRonde,vrijOefenen,ronde:()=>ronde,model:{pressure,parse},select,mode:setMode,getState:()=>JSON.parse(JSON.stringify({topic,mode,c,task,solved,assisted,stats,fraction,running,dirty,history}))};select(0);setMode('explain');{const m=/^#niveau([1-4])$/.exec(location.hash||'');if(m)startRonde(+m[1]-1);}
OefenlabAnimatie.restart=()=>{$('reset').click();if(mode==='explain')$('restart').click();};
})();
