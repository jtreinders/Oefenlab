(function(){
'use strict';
const $=id=>document.getElementById(id),U=ECO_UI,E=ECO_ENGINE,A=ECO_ART;
const missions=[
{id:'droog',hab:'bos',mode:'simpel',name:'1 · Een droog bos',level:'Start · directe gevolgen',target:'gras',rounds:3,ctl:{regen:.3},intro:'Er valt drie jaar weinig regen. Onderzoek de grassen en kruiden.',predict:'Wat verwacht je van de biomassa van grassen en kruiden?',why:'Waarom verandert de plantengroei bij weinig regen?',answers:['Er is minder water beschikbaar.','Planten hebben geen licht meer nodig.','Alle planten worden door wolven opgegeten.'],correct:0,hint:'Planten hebben naast licht ook water nodig. Bekijk het schuifje Neerslag.'},
{id:'kap',hab:'bos',mode:'simpel',name:'2 · Boskap werkt door',level:'Voedselketen',target:'mees',rounds:3,event:'kap',intro:'Een deel van de eiken en struiken wordt gekapt. Volg eik → rups → koolmees.',predict:'Wat verwacht je na drie rondes bij de koolmees?',why:'Via welke voedselrelatie kan boskap de koolmees beïnvloeden?',answers:['Koolmezen eten wolven.','Rupsen eten bladeren; koolmezen eten rupsen.','Koolmezen gebruiken nitraat voor fotosynthese.'],correct:1,hint:'Selecteer de koolmees en bekijk zijn voedsel. Volg daarna de pijl terug naar de producent.'},
{id:'rups',hab:'bos',mode:'simpel',name:'3 · Een rupsenplaag',level:'Meerdere relaties',target:'struik',rounds:2,event:'rupsen',intro:'Er komen veel rupsen bij. In de eerste twee jaren worden rupsen ook minder gevangen. Bekijk de gevolgen voor het struikgewas.',predict:'Wat verwacht je bij het struikgewas?',why:'Waarom kan het struikgewas afnemen tijdens deze plaag?',answers:['Rupsen breken alleen dode resten af.','Meer rupsen geven struiken vanzelf meer licht.','Meer rupsen kunnen samen meer bladeren eten.'],correct:2,hint:'Klik op Rupsen. Welke producenten staan bij Eet?'},
{id:'vis',hab:'noordzee',mode:'simpel',name:'4 · Een jaar overbevissing',level:'Start · directe gevolgen',target:'haring',rounds:1,event:'overbevissing',intro:'De vloot vangt in één jaar veel haring, kabeljauw en zandspiering. Bekijk eerst de haring.',predict:'Wat verwacht je bij de haring na dit jaar?',why:'Waar komt de koolstof uit de gevangen vissen terecht?',answers:['De gevangen vissen worden uit het gebied afgevoerd.','Alle koolstof verdwijnt uit de natuur.','Alle gevangen vis wordt direct fytoplankton.'],correct:0,hint:'Een vangst verplaatst stoffen naar buiten het onderzochte ecosysteem.'},
{id:'algen',hab:'noordzee',mode:'complex',name:'5 · Algen en zuurstof',level:'Kringlopen',target:'fyto',rounds:3,event:'eutro',intro:'Rivieren voeren extra nitraat aan. Volg de algen, reducenten en de laagste zuurstofwaarde per ronde.',predict:'Wat verwacht je bij de algen na de eerste ronde?',predictRound:1,why:'Waardoor kan na een algenbloei zuurstoftekort ontstaan?',answers:['Nitraat is hetzelfde als zuurstof.','Bacteriën verbruiken zuurstof bij het afbreken van dode algen.','Zeehonden gebruiken zuurstof uit de bodem.'],correct:1,hint:'Let op het blok Zuurstof en op de rol van mariene bacteriën.'},
{id:'licht',hab:'noordzee',mode:'complex',name:'6 · Minder zonlicht',level:'Zelf verklaren',target:'fyto',rounds:3,ctl:{zon:.3},intro:'Verander alleen het zonlicht. Onderzoek hoe minder licht doorwerkt in het voedselweb.',predict:'Wat verwacht je bij fytoplankton na drie rondes?',why:'Welke verklaring past bij de ingreep?',answers:['Algen groeien zonder energiebron.','Vissen maken zelf voedsel door fotosynthese.','Minder licht remt de fotosynthese van algen.'],correct:2,hint:'Begin bij de producenten en volg daarna hun consumenten.'}
].concat(ECO_MEADOW_VIEW.missions);
let active='vrij',previous='oefenen',free=null,pr=null,busy=false,done={},savedScene=null,motion=true;
const storage='ecosysteemlab_v2';
function pack(st){if(!st)return null;const {model,...rest}=st;return rest;}
function unpack(st){if(!st||!ECO_DATA[st.hab]||!['simpel','complex'].includes(st.mode))return null;const fresh=E.newGame(st.hab,st.mode);if(!Array.isArray(st.B)||st.B.length!==fresh.B.length||!st.B.every(x=>Number.isFinite(x)&&x>=0))return null;return Object.assign(fresh,st,{model:fresh.model});}
function snapshot(){return {st:U.G.st,sel:U.G.sel,oldLog:U.G.oldLog||[],pendingEvent:U.G.pendingEvent};}
function persist(){if(busy)return;try{if(active==='vrij'&&U.G.st)free=snapshot();if(active==='oefenen'&&pr)pr.snap=snapshot();localStorage.setItem(storage,JSON.stringify({v:2,active,done,free:free?{...free,st:pack(free.st)}:null,pr:pr?{...pr,reference:pack(pr.reference),snap:{...pr.snap,st:pack(pr.snap.st)}}:null}));}catch(e){$('saveNote').textContent='Opslaan is niet beschikbaar. Je kunt wel blijven spelen.';}}
function restore(snap){if(!snap||!snap.st){document.querySelectorAll('.hab-card').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hab===U.G.hab));document.querySelectorAll('.mode-btn').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===U.G.mode));$('startCx').hidden=U.G.mode!=='complex';document.body.dataset.hab=U.G.hab;U.hints();$('start').hidden=false;$('game').hidden=true;U.G.st=null;return;}busy=true;const st=snap.st;U.G.hab=st.hab;U.G.mode=st.mode;U.start(st.hab,st.mode,{});Object.assign(U.G,{st,sel:snap.sel,oldLog:snap.oldLog||[],pendingEvent:snap.pendingEvent});document.body.dataset.hab=st.hab;$('cZon').value=st.controls.zon*100;$('cRegen').value=st.controls.regen*100;$('cMens').value=st.controls.mens*100;$('cMow').value=(st.controls.maaien||0)*100;$('cBuffer').checked=!!st.controls.buffer;U.events();U.web();U.controls();U.render();busy=false;scene();}
function tab(name){if(active==='vrij'&&U.G.st)free=snapshot();if(active==='oefenen'&&pr)pr.snap=snapshot();if(name==='uitleg')previous=active;active=name;document.body.dataset.tab=name;document.querySelectorAll('button[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===name));$('practice').hidden=name!=='oefenen';$('uitleg').hidden=name!=='uitleg';$('simHost').hidden=name==='uitleg'||(name==='oefenen'&&!pr);if(name==='vrij')restore(free);if(name==='oefenen'&&pr)restore(pr.snap);if(name==='oefenen')renderPractice();persist();}
function menu(){ $('missions').innerHTML=missions.map(m=>`<button type="button" class="mission" data-mission="${m.id}" aria-pressed="${!!pr&&pr.id===m.id}"><span class="small muted">${ECO_DATA[m.hab].naam} · ${m.level}</span><b>${m.name}</b><span>${m.rounds} ${m.rounds===1?'ronde':'rondes'}${done[m.id]?' · ✓ Afgerond':''}</span></button>`).join('');$('missions').querySelectorAll('button').forEach(b=>b.onclick=()=>begin(b.dataset.mission));}
function begin(id){const m=missions.find(x=>x.id===id);if(!m)return;busy=true;pr={id,prediction:'',answer:'',checked:false,note:'',snap:null,reference:null,plan:{mens:.1,maaien:.2,buffer:true}};U.G.oldLog=[];U.start(m.hab,m.mode,{});pr.snap=snapshot();busy=false;$('simHost').hidden=false;renderPractice();scene();persist();}
function direction(a,b){const d=a/b-1;return Math.abs(d)<.04?'gelijk':d>0?'meer':'minder';}
function renderPractice(){menu();const box=$('assignment');box.hidden=!pr;if(!pr)return;const m=missions.find(x=>x.id===pr.id),st=pr.snap.st,r=st.ronde,finished=r>=m.rounds;
box.innerHTML=`<div class="assignment-head"><span class="chip">${ECO_DATA[m.hab].naam} · ${m.mode==='complex'?'met kringlopen':'voedselweb'}</span><b>Ronde ${r} van ${m.rounds}</b></div><h3>${m.name}</h3><p>${m.intro}</p>${m.challenge?planForm(r):''}<fieldset ${r?'disabled':''}><legend><b>1 · Voorspel</b> — ${m.predict}</legend><div class="choices">${[['meer','Neemt toe'],['gelijk','Blijft ongeveer gelijk'],['minder','Neemt af']].map(([v,t])=>`<label><input type="radio" name="prediction" value="${v}" ${pr.prediction===v?'checked':''}>${t}</label>`).join('')}</div></fieldset><div><b>2 · Onderzoek</b><p>${r===0?'Je voorspelling mag afwijken van de uitkomst. De proef verandert alleen de beschreven instellingen.':finished?'De proef is klaar. Vergelijk je voorspelling met de gemeten verandering.':'Bekijk het voedselweb en het logboek. Ga daarna één ronde verder.'}</p><button type="button" id="researchNext" class="btn" ${!pr.prediction||finished?'disabled':''}>${r===0?'Voer de eerste ronde uit':'Volgende onderzoeksronde'}</button></div>${r?resultTable(st,m):''}${r&&pr.reference?comparison(st,m):''}<fieldset ${!finished?'disabled':''}><legend><b>3 · Verklaar</b> — ${m.why}</legend><div class="choices vertical">${m.answers.map((t,i)=>`<label><input type="radio" name="reason" value="${i}" ${pr.answer===String(i)?'checked':''}>${t}</label>`).join('')}</div></fieldset><label for="researchNote">Jouw conclusie <span class="small muted">(optioneel, wordt niet automatisch beoordeeld)</span></label><textarea id="researchNote" rows="2" maxlength="1000" placeholder="Ik verwachtte … Ik zag … Dat komt doordat …"></textarea><div class="action-row"><button type="button" id="checkResearch" class="btn" ${!finished?'disabled':''}>Controleer</button><button type="button" id="hintResearch" class="btn-ghost">Hint</button><button type="button" id="resetResearch" class="btn-ghost">Opnieuw</button><button type="button" id="nextResearch" class="btn-ghost" ${!pr.checked?'disabled':''}>Volgende</button></div><div id="researchFeedback" role="status" class="research-feedback" ${pr.checked?'':'hidden'}>${pr.checked?'✓ <b>Goed verklaard.</b> Je hebt dit onderzoek afgerond.':''}</div>`;
$('researchNote').value=pr.note;
if(m.challenge){['planMest','planMow','planBuffer'].forEach(id=>$(id).onchange=()=>{pr.plan={mens:+$('planMest').value,maaien:+$('planMow').value,buffer:$('planBuffer').checked};persist();});}
box.querySelectorAll('[name=prediction]').forEach(input=>input.onchange=()=>{pr.prediction=input.value;$('researchNext').disabled=false;persist();});
box.querySelectorAll('[name=reason]').forEach(input=>input.onchange=()=>{pr.answer=input.value;pr.checked=false;$('researchFeedback').hidden=true;$('nextResearch').disabled=true;persist();});
$('researchNote').oninput=()=>{pr.note=$('researchNote').value;persist();};
$('researchNext').onclick=()=>{if(!pr.prediction||st.ronde>=m.rounds)return;busy=true;if(st.ronde===0){if(m.ctl)Object.assign(st.controls,m.ctl);if(m.challenge)Object.assign(st.controls,pr.plan);if(m.compare){pr.reference=E.newGame(m.hab,m.mode,{});Object.assign(pr.reference.controls,st.controls);if(m.compare==='buffer')pr.reference.controls.buffer=false;else pr.reference.controls.mens=0;}U.G.pendingEvent=m.event||null;}U.next();if(pr.reference)E.nextRound(pr.reference);pr.snap=snapshot();busy=false;scene();renderPractice();persist();$('assignment').scrollIntoView({block:'start',behavior:'instant'});};
$('resetResearch').onclick=()=>begin(m.id);
$('hintResearch').onclick=()=>feedback('! <b>Hint.</b> '+m.hint);
$('checkResearch').onclick=()=>{if(pr.answer===''){feedback('! <b>Kies een verklaring.</b> Bekijk daarna opnieuw de uitkomst.');return;}if(+pr.answer===m.correct){if(m.challenge&&!ECO_MEADOW_VIEW.goals(st,pr.reference).every(g=>g.ok)){feedback('! <b>Verklaring goed, beheerdoelen nog niet gehaald.</b> Bekijk de vier doelen. Kies Opnieuw en pas je beheer aan.');return;}pr.checked=true;done[m.id]=true;feedback('✓ <b>Goed verklaard.</b> '+m.answers[m.correct]+' Een afwijkende voorspelling is niet fout: het onderzoek helpt je die bij te stellen.');$('nextResearch').disabled=false;menu();persist();}else feedback('✗ <b>Nog niet.</b> '+m.hint+' Kies een verklaring die bij deze ingreep past.');};
$('nextResearch').onclick=()=>{if(pr.checked)begin(missions[(missions.indexOf(m)+1)%missions.length].id);};
}
function planForm(r){return `<fieldset ${r?'disabled':''}><legend>Jouw beheerplan</legend><div class="plan-controls"><label>Mestgift<select id="planMest">${[[0,'Geen'],[.05,'5%'],[.1,'10%'],[.2,'20%'],[.4,'40%'],[.8,'80%']].map(([v,t])=>`<option value="${v}" ${pr.plan.mens===v?'selected':''}>${t} van de maximale modelgift</option>`).join('')}</select></label><label>Maaibeheer<select id="planMow">${[[0,'Geen'],[.1,'10%'],[.2,'20%'],[.3,'30%'],[.5,'50%']].map(([v,t])=>`<option value="${v}" ${pr.plan.maaien===v?'selected':''}>${t}</option>`).join('')}</select></label><label class="buffer-label"><input id="planBuffer" type="checkbox" ${pr.plan.buffer?'checked':''}>Onbemeste oeverstrook</label></div></fieldset>`;}
function comparison(st,m){const ref=pr.reference;let html=`<div class="result"><b>Vergelijking met ${m.compare==='buffer'?'dezelfde proef zonder oeverstrook':'hetzelfde maaibeheer zonder mest'}</b><table><thead><tr><th>Meting na ${st.ronde} rondes</th><th>Jouw proef</th><th>Vergelijkingsproef</th></tr></thead><tbody><tr><th>Naar de sloot (kg N/ha)</th><td>${st.meadowTotals.runoff.toFixed(1)}</td><td>${ref.meadowTotals.runoff.toFixed(1)}</td></tr><tr><th>Geoogst gras (kg C/ha)</th><td>${st.meadowTotals.grassYield.toFixed(1)}</td><td>${ref.meadowTotals.grassYield.toFixed(1)}</td></tr><tr><th>Hoornblad (% van start)</th><td>${Math.round(st.B[st.model.idx.hoornblad]/st.model.P[st.model.idx.hoornblad].B0*100)}%</td><td>${Math.round(ref.B[ref.model.idx.hoornblad]/ref.model.P[ref.model.idx.hoornblad].B0*100)}%</td></tr></tbody></table>`;if(m.challenge)html+='<ul>'+ECO_MEADOW_VIEW.goals(st,ref).map(g=>'<li>'+(g.ok?'✓ ':'✗ ')+g.text+'</li>').join('')+'</ul>';return html+'</div>';}

function feedback(html){const el=$('researchFeedback'),k=html.trim()[0];el.hidden=false;el.className='research-feedback '+(k==='✗'?'is-fout':k==='!'?'is-hint':'is-goed');el.innerHTML=html;}
function resultTable(st,m){const round=m.predictRound||m.rounds,obs=st.history.find(h=>h.ronde===Math.min(st.ronde,round)),i=st.model.idx[m.target],base=st.model.P[i].B0,found=direction(obs.B[i],base);return `<div class="result"><b>Waarneming bij ${st.model.P[i].naam}</b><p>Ronde ${obs.ronde}: ${Math.round(obs.B[i]/base*100)}% van de beginbiomassa. ${obs.ronde===round?'Je voorspelde: '+({meer:'toename',gelijk:'ongeveer gelijk',minder:'afname'}[pr.prediction])+'. De uitkomst is '+({meer:'een toename',gelijk:'ongeveer gelijk',minder:'een afname'}[found])+'.':'Dit is een tussenstand.'}</p>${m.id==='algen'?`<p>Laagste zuurstofwaarde deze ronde: <b>${Math.round(st.lastReport.o2min)}%</b>. Kijk ook naar eerdere rondes: een korte daling kan aan het einde van een ronde al deels hersteld zijn.</p>`:''}</div>`;}
function ratio(id){const st=U.G.st;return st.B[st.model.idx[id]]/st.model.P[st.model.idx[id]].B0;}
const paint=A.paint;
function landscape(hab,fallback){return A.laag(hab,0,0,1000,245,fallback,'none');}
function speciesButton(id,x,y,w=64,h=w*.76){
const st=U.G.st,i=st.model.idx[id],p=st.model.P[i],r=ratio(id);if(!r)return '';
const pct=Math.round(r*100);
return `<g role="button" tabindex="0" class="scene-species" data-species="${i}" aria-label="${p.naam}: ${pct} procent van de start"><title>${p.naam} · ${pct}%</title><rect x="${x-3}" y="${y-3}" width="${w+6}" height="${h+6}" rx="7" fill="#fff" fill-opacity="0"/><g opacity="${Math.max(.34,Math.min(1,r))}">${paint(id,x,y,w,h)}</g></g>`;
}
function bloom(path,ratio,threshold){return ratio>threshold?`<path d="${path}" fill="#58782e" opacity="${Math.min(.62,.27+(ratio-threshold)*.12)}" pointer-events="none"/>`:'';}
function scene(){if(!U.G.st||busy)return;const focused=document.activeElement;const restoreFocus=focused&&focused.dataset.species!==undefined?{id:focused.dataset.species,parent:focused.closest('#scene')?'scene':'speciesList'}:null;const st=U.G.st,isBos=st.hab==='bos';let art='',txt='';
if(isBos){
 const trees=ratio('eik'),grass=ratio('gras');
 art=landscape('bos','<rect width="1000" height="245" fill="#d9e8ba"/><path d="M0 152Q260 115 520 151T1000 137V245H0Z" fill="#9fb984"/>');
 const xs=[28,130,243,344,473,582,686,798,900],order=[0,5,2,7,3,8,1,6,4];
 const activeTrees=Math.round(Math.min(trees,1)*9);
 for(let i=0;i<xs.length;i++) {
   let x=xs[i],base=155+(i%3)*7;
   art+=order[i]<activeTrees?speciesButton('eik',x,base-108,105,108):A.laag('stronk',x+34,base-20,34,25,`<path d="M${x+39} ${base-12}h20v12h-20Z" fill="#967454"/>`);
 }
 if(grass<.6)art+='<path d="M0 215Q180 194 365 209T720 201T1000 211V245H0Z" fill="#886b34" opacity=".34" pointer-events="none"/>';
 for(let i=0;i<Math.round(Math.min(grass,2)*16);i++)art+=paint('gras',i*61%950,183+(i%3)*14,44,32);
 art+=speciesButton('hert',218,108,105,100)+speciesButton('vos',660,161,96,59)+speciesButton('wolf',830,146,101,68)+speciesButton('konijn',386,166,63,54)+speciesButton('mees',124,50,54)+speciesButton('uil',884,46,54)+speciesButton('bosbes',505,168,62,54)+speciesButton('rups',568,166,47,37);
 txt=`Eiken ${Math.round(trees*100)}% · grassen en kruiden ${Math.round(grass*100)}% van de start. ${grass<.6?'De lage begroeiing is sterk afgenomen.':''} ${trees<.6?'Er staan minder boomkronen.':''}`;
}else if(st.hab==='weide'){
 const meadow=ECO_MEADOW_VIEW.draw(st,speciesButton,$('flowLayer').checked,{landscape,paint,bloom});art=meadow.art;txt=meadow.text;ECO_MEADOW_VIEW.stats(st,$('meadowStats'));
}else{
 const algae=ratio('fyto'),veg=ratio('zeegras'),oxygen=st.o2;
 art=landscape('noordzee','<rect width="1000" height="245" fill="#e7eff0"/><path d="M0 95H1000V245H0Z" fill="#a9ccd0"/><path d="M0 74L238 93H0Z" fill="#d9c9a3"/><path d="M0 214Q300 187 590 217T1000 203V245H0Z" fill="#c7ba97"/>');
 art+=bloom('M0 101Q170 95 350 100T700 101T1000 102V245H0Z',algae,1.6);
 for(let i=0;i<Math.round(Math.min(veg,2)*9);i++)art+=paint('zeegras',255+i*34,177-(i%3)*7,59,61);
 for(let i=0;i<Math.round(Math.min(ratio('wier'),2)*4);i++)art+=paint('wier',747+i*29,170-(i%2)*10,62,67);
 art+=speciesButton('zeehond',58,25,118,61)+speciesButton('rotgans',182,37,48,44)+speciesButton('kabeljauw',570,110,157,58)+speciesButton('haring',302,109,91,36)+speciesButton('spiering',443,155,83,29)+speciesButton('mossel',102,205,61,32)+speciesButton('krab',181,201,57,38)+speciesButton('zeester',634,198,58,43)+speciesButton('zeeegel',835,193,51,42);
 art+='<rect x="12" y="106" width="180" height="87" rx="9" fill="#f7faf4" stroke="#71877b"/><text x="23" y="125" fill="#344f49" font-size="13">Plankton · sterk vergroot</text>'+speciesButton('fyto',25,132,65)+speciesButton('zoo',108,132,65);
 if(oxygen<50)art+=`<rect x="230" y="198" width="740" height="35" rx="8" fill="none" stroke="#976131" stroke-width="2" stroke-dasharray="6 4" pointer-events="none"/><rect x="700" y="211" width="273" height="24" fill="#fff5df" pointer-events="none"/><text x="709" y="228" font-size="14" fill="#78501c" pointer-events="none">Meetwaarde: weinig zuurstof (${Math.round(oxygen)}%)</text>`;
 txt=`Fytoplankton ${Math.round(algae*100)}% · zeegras ${Math.round(veg*100)}% van de start. Zuurstof nu ${Math.round(oxygen)}%${st.lastReport?', minimum afgelopen ronde '+Math.round(st.lastReport.o2min)+'%':''}. ${algae>1.6?'De algen maken het water groener.':''} Zuurstoftekort, verzuring en microplastics zijn niet rechtstreeks zichtbaar.`;
}
$('scene').innerHTML=`<svg viewBox="0 0 1000 245" role="group" aria-label="${isBos?'Boslandschap':st.hab==='weide'?'Weide en sloot':'Doorsnede van de Noordzeekust'}">${art}</svg>`;$('sceneStatus').textContent=txt;const sceneKey=st.hab+':'+st.ronde+':'+active;if(motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&savedScene!==null&&savedScene!==sceneKey)$('scene').firstChild.classList.add('scene-enter');savedScene=sceneKey;
$('speciesList').innerHTML=st.model.P.map((p,i)=>`<button type="button" class="species-choice" data-species="${i}" aria-pressed="${U.G.sel===i}">${A.icon(p.id)}<span>${p.naam}<small>${st.extinct[i]?'lokaal uitgestorven':Math.round(st.B[i]/p.B0*100)+'%'}</small></span></button>`).join('');
if(st.mode==='complex')$('speciesList').innerHTML+=`<button type="button" class="species-choice" data-species="dec">${A.icon(st.model.dec.id)}<span>Reducenten<small>${Math.round(st.Bd/st.model.dec.B0*100)}%</small></span></button>`;
['scene','speciesList'].forEach(id=>$(id).querySelectorAll('[data-species]').forEach(node=>{const choose=()=>{U.select(node.dataset.species==='dec'?'dec':+node.dataset.species);scene();persist();};node.onclick=choose;if(node.tagName.toLowerCase()==='g')node.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}};}));
if(restoreFocus){const replacement=$(restoreFocus.parent).querySelector('[data-species="'+restoreFocus.id+'"]');if(replacement)replacement.focus({preventScroll:true});}
const ids=U.G.sel!==null&&U.G.sel!=='dec'?[U.G.sel]:st.model.P.map((p,i)=>i);
$('chartTable').innerHTML='<table><caption>Biomassa in % van de start · laatste tien meetmomenten</caption><thead><tr><th>Soort</th>'+st.history.slice(-10).map(h=>'<th>R'+h.ronde+'</th>').join('')+'</tr></thead><tbody>'+ids.map(i=>'<tr><th>'+st.model.P[i].naam+'</th>'+st.history.slice(-10).map(h=>'<td>'+Math.round(h.B[i]/st.model.P[i].B0*100)+'%</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function init(){document.querySelectorAll('.hab-card').forEach(card=>{
const icon=card.querySelector('svg');
if(!icon)return;
const photo=new Image();
photo.alt='';
photo.className='eco-hab-preview';
photo.onload=()=>icon.replaceWith(photo);
photo.src=`ecosysteemlab-beeld/${card.dataset.hab}.webp`;
});$('flowLayer').onchange=scene;$('motionToggle').onclick=()=>{motion=!motion;$('motionToggle').textContent=motion?'Overgangen uitzetten':'Overgangen aanzetten';$('motionToggle').setAttribute('aria-pressed',motion);if(!motion)$('scene').querySelectorAll('.scene-enter').forEach(n=>n.classList.remove('scene-enter'));};document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));$('uitleg').querySelector('.dlg-body').insertAdjacentHTML('afterbegin','<section class="worked-example"><h3>Voorbeeld: boskap werkt door</h3><div class="example-chain">'+A.icon('eik')+'<b>Eik →</b>'+A.icon('rups')+'<b>Rups →</b>'+A.icon('mees')+'<b>Koolmees</b></div><p>Na boskap is er minder blad beschikbaar. Dat kan leiden tot minder rupsen en daarna minder voedsel voor koolmezen. De uitkomst hangt ook af van ander voedsel en andere predatoren. Onderzoek 2 laat je dit volgen.</p><p><b>Zo lees je 49%:</b> de biomassa is 49% van de beginwaarde, dus 51% lager. Dit zegt niet dat er precies 51% minder dieren zijn.</p></section>');$('uitleg').insertAdjacentHTML('beforeend','<p class="small muted">Bron voor de uitleg over energieoverdracht: OpenStax, Biology 2e, §46.2. De populaties en effectgroottes zijn vereenvoudigde modelwaarden, geen voorspellingen voor een echt gebied.</p>');
$('simHost').insertAdjacentHTML('beforeend','<p id="saveNote" class="small muted">Je spel en onderzoeksvoortgang worden alleen op dit apparaat bewaard.</p>');
$('btnStart').addEventListener('click',()=>{U.G.oldLog=[];free=snapshot();scene();persist();});
// Keep selection, chart and pending event snapshots current after the original handlers.
document.addEventListener('click',e=>{if(e.target.closest('.node,[data-sel],[data-chart],.ev')){scene();persist();}});
if(matchMedia('(max-width:650px)').matches)document.querySelector('.web-details').open=false;
$('landscapeJump').onclick=()=>{const landscape=$('landscape');landscape.open=true;landscape.querySelector('summary').focus({preventScroll:true});landscape.scrollIntoView({block:'start'});};
try{const saved=JSON.parse(localStorage.getItem(storage)||'null');if(saved&&saved.v===2){done=saved.done||{};if(saved.free){saved.free.st=unpack(saved.free.st);if(saved.free.st)free=saved.free;}if(saved.pr&&missions.some(m=>m.id===saved.pr.id)){saved.pr.snap.st=unpack(saved.pr.snap.st);if(saved.pr.reference)saved.pr.reference=unpack(saved.pr.reference);if(saved.pr.snap.st)pr=saved.pr;}if(['oefenen','vrij','uitleg'].includes(saved.active))active=saved.active;}}catch(e){}
// Deeplink vanuit Zo leer je dit: ?tab=oefen, ?tab=vrij of ?tab=uitleg
{const u=new URLSearchParams(location.search).get('tab'),m={oefen:'oefenen',oefenen:'oefenen',vrij:'vrij',uitleg:'uitleg'};if(m[u])active=m[u];}
const initial=active;active='uitleg';tab(initial);menu();
}
window.ECO_APP={tab,get previous(){return previous;},changed(){if(!busy){scene();persist();}},clearFree(){free=null;U.G.st=null;persist();},missions,begin,get state(){return {active,free,pr,done};}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

// Hulpknoppen bij Uitleg (gedeeld/uitleghulp.js). Teksten: ecosysteemlab-hulp/uitleghulp.js, met de data-hulp van het blok als sleutel.
window.ECO_HULP = (function () {
  const blokken = [...document.querySelectorAll('#uitleg [data-hulp]')], stapKnop = i => document.querySelector(`[data-ketenstap="${i - 1}"]`);
  function toon(plek, id, groep, titel, laatste) { plek.innerHTML = UitlegHulp.html(id, window.HULP_ECOSYSTEMEN, { groep, titel, laatste }); UitlegHulp.koppel({ gaNaar }); }
  function gaNaar(id) {
    window.ECO_APP.tab('uitleg');
    const keten = /^keten-(\d)$/.exec(id); if (keten) { stapKnop(+keten[1]).click(); stapKnop(+keten[1]).focus(); return; }
    const kop = document.querySelector(`#uitleg [data-hulp="${id}"]`)?.closest('section').querySelector('h3'); if (kop) { kop.tabIndex = -1; const los = window.parent === window; /* op een dia niet de hele presentatie meeschuiven */ kop.focus({ preventScroll: !los }); if (los) kop.scrollIntoView({ block: 'start' }); }
  }
  blokken.forEach((b, i) => toon(b, b.dataset.hulp, b.dataset.hulp, b.closest('section').querySelector('h3').textContent, i === blokken.length - 1));
  return { toon, gaNaar };
})();

(function voedselketen() {
  const box = document.getElementById('bosketen');
  const keuzes = [...box.querySelectorAll('[data-ketenstap]')];
  const beelden = [...box.querySelectorAll('figure')];
  const pijlen = [...box.querySelectorAll('.keten-pijl')];
  const tekst = document.getElementById('keten-tekst');
  const vorige = document.getElementById('keten-vorige');
  const volgende = document.getElementById('keten-volgende');
  const lessen = [
    tekst.textContent,
    '2 van 3. De rups eet eikenbladeren. De pijl loopt van de eik naar de rups.',
    '3 van 3. De koolmees eet de rups. De pijlen volgen de energie van het voedsel naar de eter.'
  ];
  let stap = 0;
  function toon(i) {
    stap = i;
    tekst.textContent = lessen[i];
    beelden.forEach((beeld, n) => beeld.classList.toggle('aan', n <= i));
    pijlen.forEach((pijl, n) => pijl.classList.toggle('aan', n < i));
    keuzes.forEach((knop, n) => {
      if (n === i) knop.setAttribute('aria-current', 'step');
      else knop.removeAttribute('aria-current');
    });
    const focus = document.activeElement;
    window.ECO_HULP.toon(document.getElementById('keten-hulp'), `keten-${i + 1}`, 'keten', lessen[i].slice(8).split('.')[0]);
    vorige.disabled = i === 0;
    volgende.disabled = i === lessen.length - 1;
    if ((focus === vorige && vorige.disabled) || (focus === volgende && volgende.disabled)) keuzes[i].focus();
  }
  keuzes.forEach((knop, i) => knop.addEventListener('click', () => toon(i)));
  vorige.addEventListener('click', () => toon(stap - 1));
  volgende.addEventListener('click', () => toon(stap + 1));
  toon(0);
})();

// Terug uit een ander lab: open de uitleg bij het blok waar de leerling was.
{ const terug = UitlegHulp.hervat(); if (terug) window.ECO_HULP.gaNaar(terug); }
