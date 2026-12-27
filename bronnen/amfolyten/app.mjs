// Amfolyten: scherm in labstijl (LABSTIJL.md). Links het werkblad (#werk), rechts één beeld (#beeld).
// Rekenen, vragen, uitleg en tekeningen staan in aparte modules zonder DOM.
import {STELSELS,AMFOLYTEN,KLEUREN,amfolyt,constanten,reactie,fracties,amfolytOplossing,benadering} from './stelsels.mjs';
import {komma,wet,esc} from './getallen.mjs';
import {teken,beschrijf} from './beeld.mjs';
import {STAPPEN,RONDE,BEHEERST,maakVraag,noot,schud,rng} from './leerpad.mjs';
import {SETS,migreer} from './opgaven.mjs';
import {uitlegStappen,BIJZONDER} from './uitleg.mjs';
import {HULP as UITLEGHULP} from './uitleghulp.mjs';
import {toetsAntwoord,leesGetal} from './rekenen.mjs';
import {leesVoortgang,bewaarVoortgang} from './voortgang.mjs';

const $=id=>document.getElementById(id),werk=$('werk');
const rustig=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
const vet=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const fb=(soort,kop,t)=>`<div class="fb ${soort}">${kop?`<b>${esc(kop)}</b> `:''}${esc(t)}</div>`;
const alsInvoer=(x,abs)=>abs?komma(x):Math.abs(x)<.01||Math.abs(x)>=1e4?x.toExponential(2).replace('.',',').replace('e+','e'):String(Number(x.toPrecision(3))).replace('.',',');

/* ---------- het beeld ---------- */
let B=null,anim={raf:0,t:1,bezig:false};
function stopAnimatie(){cancelAnimationFrame(anim.raf);anim.bezig=false;knoppen()}
function knoppen(){const is=B?.type==='reactie';$('animatieknoppen').hidden=!is;if(is)$('animPlay').textContent=anim.bezig?'Pauzeren':anim.t>=1?'▶ Speel af':'Verder'}
function schilder(){$('beeld').innerHTML=teken(B.type==='reactie'?{...B,t:anim.t}:B)}
function legenda(){let l='';
 if(B.type==='diagram'||B.type==='honderd')l=STELSELS[B.stelsel].vormen.map((v,i)=>`<span><i class="dot" style="background:${KLEUREN[i]}"></i>${esc(v)}</span>`).join('');
 if(B.type==='reactie'){const s=amfolyt(B.id).stelsel,kern={carbonaat:['#4a4a4a','C'],fosfaat:['#a77ce0','P'],sulfiet:['#f1d03a','S'],sulfaat:['#f1d03a','S'],oxalaat:['#4a4a4a','C'],citraat:['#4a4a4a','C'],glycine:['#4a4a4a','C']}[s];
  l=[['#f4f4f0','H'],['#ef6a6a','O'],kern,...(s==='glycine'?[['#4d8fe0','N']]:[])].map(([k,t])=>`<span><i class="dot" style="background:${k}"></i>${t}</span>`).join('')+'<span><i class="dot rand"></i>de H⁺ die overgaat</span>'}
 $('legenda').innerHTML=l}
// speel: laat een reactie meteen lopen. Bij "minder beweging" staat direct het eindbeeld er.
function toonBeeld(b,kop='',tekst='',{speel=false}={}){
 stopAnimatie();B=b;anim.t=b.type==='reactie'?(speel?0:(b.t??0)):1;if(speel&&rustig())anim.t=1;
 schilder();legenda();$('beeld').setAttribute('aria-label',beschrijf(b));
 $('caption').innerHTML=(kop?`<div class="f">${esc(kop)}</div>`:'')+(tekst?`<div class="hand">${esc(tekst)}</div>`:'');
 knoppen();if(speel&&!rustig())loop();
}
function loop(){
 if(rustig()){anim.t=1;schilder();knoppen();return}
 if(anim.t>=1)anim.t=0;anim.bezig=true;let vorig=null;knoppen();
 const tik=nu=>{if(!anim.bezig)return;if(vorig!==null)anim.t=Math.min(1,anim.t+(nu-vorig)/3200);vorig=nu;schilder();if(anim.t>=1){anim.bezig=false;knoppen();return}anim.raf=requestAnimationFrame(tik)};
 anim.raf=requestAnimationFrame(tik);
}
$('animPlay').addEventListener('click',()=>{if(anim.bezig)stopAnimatie();else loop()});
$('animReset').addEventListener('click',()=>{stopAnimatie();anim.t=0;schilder();knoppen()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAnimatie();stopSpeel()}});

/* ---------- tabbladen ---------- */
const TABS=[...document.querySelectorAll('[data-tab]')];let TAB='proberen';
function kiesTab(id,focus=false){
 stopSpeel();stopAnimatie();TAB=id;
 TABS.forEach(t=>{const aan=t.dataset.tab===id;t.setAttribute('aria-selected',String(aan));t.tabIndex=aan?0:-1;if(aan&&focus)t.focus()});
 $('werkblad').setAttribute('aria-labelledby','tab-'+id);$('naslag').hidden=id!=='uitleg';render();
}
TABS.forEach((t,i)=>{t.addEventListener('click',()=>kiesTab(t.dataset.tab));t.addEventListener('keydown',e=>{
 const naar={ArrowRight:(i+1)%TABS.length,ArrowLeft:(i+TABS.length-1)%TABS.length,Home:0,End:TABS.length-1}[e.key];
 if(naar!==undefined){e.preventDefault();e.stopPropagation();kiesTab(TABS[naar].dataset.tab,true)}})});
function render(){
 const vraag=TAB==='oefenen'&&!!(R?.q||O);document.body.classList.toggle('vraag-actief',vraag);
 $('score').textContent=TAB==='oefenen'&&R&&!R.klaar?`${R.goed} van ${R.res.length} foutloos`:'';
 ({proberen:renderVrij,uitleg:renderUitleg,oefenen:renderOefenen})[TAB]();
}
const opties=(sel,lijst=AMFOLYTEN)=>lijst.map(a=>`<option value="${a.id}" ${a.id===sel?'selected':''}>${esc(a.formule)} · ${esc(a.naam)}</option>`).join('');

/* ---------- Vrij proberen ---------- */
const MODI=[['verdeling','Verdeling'],['proton','H⁺ overdragen'],['voorspel','Zuur of basisch?'],['oplossing','Oplossing maken']];
const V={id:'hco3',modus:'verdeling',ph:7,rol:'zuur',c:'0,10',voorspel:null};
const leesC=()=>{const c=leesGetal(V.c);return Number.isFinite(c)&&c>=.0001&&c<=1?c:null};
function renderVrij(){
 const a=amfolyt(V.id),i=AMFOLYTEN.indexOf(a);
 werk.innerHTML=`<section class="card"><div class="kop"><h2>Vrij proberen</h2><details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Een <b>proton</b> is een H⁺-ion. Een <b>amfolyt</b> kan een H⁺ afstaan én opnemen. Het hangt van de andere stof af wat er gebeurt.</p><p>Kies een amfolyt. Kies daarna wat je wilt onderzoeken.</p></div></details></div>
  <p>Hier zijn geen opgaven en geen score. Kies een amfolyt en onderzoek wat hij doet.</p>
  <div class="pick"><label class="picklabel" for="stelsel">Kies een amfolyt <span>(${AMFOLYTEN.length} amfolyten)</span></label><div class="pickrow"><button type="button" class="btn sec" id="vorigeStof" aria-label="Vorige amfolyt">←</button><select id="stelsel">${opties(V.id)}</select><button type="button" class="btn sec" id="volgendeStof" aria-label="Volgende amfolyt">→</button></div>${noot(a.formule)?`<p class="small">${esc(noot(a.formule))}</p>`:''}</div>
  <div class="seg modi" role="group" aria-label="Wat wil je onderzoeken?">${MODI.map(([m,t])=>`<button type="button" data-modus="${m}" aria-pressed="${m===V.modus}">${t}</button>`).join('')}</div></section>
  <section class="card" id="modus"></section>`;
 const ga=id=>{V.id=id;V.voorspel=null;renderVrij()};
 $('stelsel').addEventListener('change',e=>{ga(e.target.value);$('stelsel').focus()});
 $('vorigeStof').addEventListener('click',()=>{ga(AMFOLYTEN[(i+AMFOLYTEN.length-1)%AMFOLYTEN.length].id);$('vorigeStof').focus()});
 $('volgendeStof').addEventListener('click',()=>{ga(AMFOLYTEN[(i+1)%AMFOLYTEN.length].id);$('volgendeStof').focus()});
 werk.querySelectorAll('[data-modus]').forEach(b=>b.addEventListener('click',()=>{V.modus=b.dataset.modus;renderVrij();werk.querySelector(`[data-modus=${V.modus}]`).focus()}));
 ({verdeling:vrijVerdeling,proton:vrijProton,voorspel:vrijVoorspel,oplossing:vrijOplossing})[V.modus](a,STELSELS[a.stelsel]);
}
function vrijVerdeling(a,s){
 $('modus').innerHTML=`<div class="kop"><h3>Verdeling bij een ingestelde pH</h3><details class="info"><summary aria-label="Wat betekent dit?"><span aria-hidden="true">?</span></summary><div><p>Jij stelt de pH van de omgeving in. Het model berekent hoeveel er van elke vorm is. Dit is dus niet de pH die een oplossing vanzelf krijgt. Die vind je bij <i>Oplossing maken</i>.</p></div></details></div>
  <label for="ph">Ingestelde pH: <b id="phGetal"></b></label><input id="ph" type="range" min="0" max="14" step=".01" value="${V.ph}">
  <div class="actions"><button type="button" class="btn sec" id="phLaag">pH − 0,5</button><button type="button" class="btn sec" id="phHoog">pH + 0,5</button><button type="button" class="btn sec" id="reset">Terug naar pH 7</button></div>
  <table class="telling"><thead><tr><th scope="col">Vorm</th><th scope="col">Aandeel</th></tr></thead><tbody id="fracties"></tbody></table><p class="small">${esc(BIJZONDER[a.id])}</p>`;
 const toon=()=>{const f=fracties(V.ph,s.pKas),top=f.indexOf(Math.max(...f));$('phGetal').textContent=komma(V.ph);$('ph').value=V.ph;$('ph').setAttribute('aria-valuetext','pH '+komma(V.ph));
  $('fracties').innerHTML=f.map((v,j)=>`<tr><td><i class="dot" style="background:${KLEUREN[j]}"></i>${esc(s.vormen[j])}</td><td>${komma(100*v)}%</td></tr>`).join('');
  toonBeeld({type:'diagram',stelsel:a.stelsel,ph:V.ph},`Meeste: ${s.vormen[top]}`,`Bij pH ${komma(V.ph)} is ${komma(100*f[top],1)}% van dit systeem ${s.vormen[top]}.`)};
 const zet=x=>{V.ph=Math.min(14,Math.max(0,Math.round(x*100)/100));toon()};
 $('ph').addEventListener('input',e=>zet(Number(e.target.value)));$('phLaag').addEventListener('click',()=>zet(V.ph-.5));$('phHoog').addEventListener('click',()=>zet(V.ph+.5));$('reset').addEventListener('click',()=>zet(7));toon();
}
function vrijProton(a){
 const r=reactie(a.id,V.rol);
 $('modus').innerHTML=`<h3>H⁺ overdragen</h3><p>Kies hoe ${esc(a.formule)} reageert met water. Speel de reactie af en volg de H⁺.</p>
  <div class="seg" role="group" aria-label="Gedrag"><button type="button" data-rol="zuur" aria-pressed="${V.rol==='zuur'}">Als zuur</button><button type="button" data-rol="base" aria-pressed="${V.rol==='base'}">Als base</button></div>
  <p class="vgl" id="animReactie">${esc(r.tekst)}</p><p class="hand">${V.rol==='zuur'?`${esc(a.formule)} staat een H⁺ af aan water. Water wordt H₃O⁺.`:`${esc(a.formule)} neemt een H⁺ op van water. Er blijft OH⁻ over.`}</p><p class="small">De tekening is plat. H-atomen aan C zijn niet getekend. De snelheid in het echt is heel anders.</p>`;
 $('modus').querySelectorAll('[data-rol]').forEach(b=>b.addEventListener('click',()=>{V.rol=b.dataset.rol;vrijProton(a);$('modus').querySelector(`[data-rol=${V.rol}]`).focus()}));
 toonBeeld({type:'reactie',id:a.id,rol:V.rol,t:0},r.tekst,'Druk op Speel af.');
}
const cInvoer=`<label for="conc">Concentratie (mol/L), van 0,0001 tot en met 1</label><div class="inrow"><input id="conc" type="text" inputmode="decimal" autocomplete="off"><button type="submit" class="btn">Bereken</button></div>`;
function vrijVoorspel(a){
 $('modus').innerHTML=`<h3>Zuur of basisch?</h3><p>Je lost ${esc(a.zout)} op in water: ${esc(V.c)} mol/L. Voorspel eerst. Wordt de oplossing zuur of basisch?</p>
  <div class="choices" role="group" aria-label="Voorspelling"><button type="button" class="choice" data-zb="zuur">zuur</button><button type="button" class="choice" data-zb="basisch">basisch</button></div><div id="zbUit" aria-live="polite"></div>`;
 const toon=()=>{const c=leesC()??.1,k=constanten(a.id),p=amfolytOplossing(a.id,c).pH,uit=p<7?'zuur':'basisch',goed=V.voorspel===uit;
  $('modus').querySelectorAll('[data-zb]').forEach(b=>{b.disabled=true;if(b.dataset.zb===uit)b.classList.add('ok');else if(b.dataset.zb===V.voorspel)b.classList.add('no')});
  $('zbUit').innerHTML=fb(goed?'good':'bad',goed?'Goed voorspeld!':'Het is andersom.',`De oplossing is ${uit}: het model geeft pH ${komma(p)}. Kz = ${wet(k.kz)} en Kb = ${wet(k.kb)}. ${k.overheerst==='zuur'?'Kz is groter, dus het zuurgedrag wint.':'Kb is groter, dus het basegedrag wint.'}`)+'<div class="actions"><button type="button" class="btn sec" id="zbWeer">Opnieuw</button></div>';
  $('zbWeer').addEventListener('click',()=>{V.voorspel=null;vrijVoorspel(a);$('modus').querySelector('[data-zb]').focus()});
  toonBeeld({type:'k',id:a.id},`${a.formule}: ${uit}`,'De grootste constante bepaalt of de oplossing zuur of basisch is.')};
 $('modus').querySelectorAll('[data-zb]').forEach(b=>b.addEventListener('click',()=>{V.voorspel=b.dataset.zb;toon();$('zbWeer').focus()}));
 if(V.voorspel)toon();else toonBeeld({type:'ladder',id:a.id},a.formule,'Gebruik de pKz van de stap ervoor en van de stap erna.');
}
function vrijOplossing(a,s){
 $('modus').innerHTML=`<div class="kop"><h3>Oplossing maken</h3><details class="info"><summary aria-label="Hoe rekent het model?"><span aria-hidden="true">?</span></summary><div><p>Het model kent alle evenwichten van dit systeem en van water. Het zoekt de pH waarbij alles tegelijk klopt. Dat hoef jij niet met de hand te doen.</p></div></details></div>
  <p>Los ${esc(a.zout)} op in water. Het model berekent zelf de pH.</p><form id="cForm" novalidate>${cInvoer}</form><div id="cUit" aria-live="polite"></div>`;
 $('conc').value=V.c;
 const toon=()=>{V.c=$('conc').value;const c=leesC();if(c===null){$('cUit').innerHTML=fb('hint','','Vul een concentratie in van 0,0001 tot en met 1 mol/L.');toonBeeld({type:'leeg',t:'?',onder:'Vul eerst een concentratie in.'});return}
  const o=amfolytOplossing(a.id,c),b=benadering(a.id),ver=Math.abs(b-o.pH)>.1;
  $('cUit').innerHTML=`<p class="uitkomst">Berekende pH: ${komma(o.pH)}</p><p>Benadering ½(pKz + pKz) = ${komma(b)}. ${ver?`Die wijkt hier ${komma(Math.abs(b-o.pH))} af. ${a.benadering===false?'Het zuur van de vorige stap is hier te sterk.':'De oplossing is verdund: water doet mee.'}`:'Die past hier goed.'}</p>
   <table class="telling"><thead><tr><th scope="col">Vorm</th><th scope="col">Concentratie (mol/L)</th></tr></thead><tbody>${o.fracties.map((v,j)=>`<tr><td><i class="dot" style="background:${KLEUREN[j]}"></i>${esc(s.vormen[j])}</td><td>${wet(v*c)}</td></tr>`).join('')}</tbody></table>`;
  toonBeeld({type:'honderd',stelsel:a.stelsel,fr:o.fracties},`${a.zout}: pH ${komma(o.pH)}`,'Water en natriumionen zijn niet getekend. Een vorm met minder dan 1 op de 100 zie je niet, maar hij is er wel.')};
 $('cForm').addEventListener('submit',e=>{e.preventDefault();toon()});toon();
}

/* ---------- Uitleg ---------- */
const W={id:'hco3',i:0,timer:null};const VOORBEELDEN=['hco3','h2po4','hpo4'];
function stopSpeel(){if(W.timer){clearInterval(W.timer);W.timer=null;const k=$('walkSpeel');if(k)k.textContent='▶ Speel alles af'}}
function renderUitleg(){
 const st=uitlegStappen(W.id),s=st[W.i],anders=!VOORBEELDEN.includes(W.id);
 werk.innerHTML=`<section class="card walk" id="walk"><div class="kop"><h2>Stap voor stap</h2><details class="info"><summary aria-label="Hoe werkt dit?"><span aria-hidden="true">?</span></summary><div><p>Kies een voorbeeld. Elk voorbeeld heeft dezelfde zeven stappen. Blader met de knoppen of met de pijltjes op je toetsenbord.</p></div></details></div>
  <div class="wex" role="group" aria-label="Voorbeeld">${VOORBEELDEN.map(id=>`<button type="button" class="chipbtn" data-wid="${id}" aria-pressed="${id===W.id}">${esc(amfolyt(id).formule)}</button>`).join('')}</div>
  <label class="small" for="wAnder">Of kies een andere amfolyt</label><select id="wAnder"><option value="">Kies …</option>${opties(anders?W.id:'',AMFOLYTEN.filter(a=>!VOORBEELDEN.includes(a.id)))}</select>
  <div class="wprog"><span>Stap ${W.i+1} van ${st.length}</span><span class="wdots" role="group" aria-label="Stappen">${st.map((x,i)=>`<button type="button" data-w="${i}" class="${i<W.i?'done':''} ${i===W.i?'on':''}" aria-label="Stap ${i+1}: ${esc(x.titel)}" ${i===W.i?'aria-current="step"':''}></button>`).join('')}</span></div>
  <div class="wstep" aria-live="polite"><h3>${W.i+1}. ${esc(s.titel)}</h3><p>${vet(s.tekst)}</p>${s.vergelijking?`<p class="vgl">${esc(s.vergelijking)}</p>`:''}</div>
  ${UitlegHulp.html(s.id,UITLEGHULP,{titel:s.titel,laatste:W.i===st.length-1})}
  <div class="actions"><button type="button" class="btn sec" id="walkVorige" ${W.i===0?'disabled':''}>← Vorige</button><button type="button" class="btn" id="walkVolgende" ${W.i===st.length-1?'disabled':''}>Volgende →</button><button type="button" class="btn sec" id="walkSpeel">${W.timer?'Pauzeren':'▶ Speel alles af'}</button></div></section>`;
 const naar=(i,focus)=>{stopSpeel();W.i=i;renderUitleg();if(focus){const k=$(focus);(k.disabled?$(focus==='walkVolgende'?'walkVorige':'walkVolgende'):k).focus()}};
 const stof=(id,sel)=>{stopSpeel();W.id=id;W.i=0;renderUitleg();werk.querySelector(sel).focus()};
 werk.querySelectorAll('[data-wid]').forEach(b=>b.addEventListener('click',()=>stof(b.dataset.wid,`[data-wid=${b.dataset.wid}]`)));
 $('wAnder').addEventListener('change',e=>{if(e.target.value)stof(e.target.value,'#wAnder')});
 werk.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>{naar(Number(b.dataset.w));werk.querySelector(`[data-w="${W.i}"]`).focus()}));
 $('walkVorige').addEventListener('click',()=>naar(W.i-1,'walkVorige'));$('walkVolgende').addEventListener('click',()=>naar(W.i+1,'walkVolgende'));
 $('walkSpeel').addEventListener('click',()=>{if(W.timer){stopSpeel();stopAnimatie();return}
  if(W.i===st.length-1)W.i=0;W.timer=setInterval(()=>{if(W.i<st.length-1){W.i++;if(W.i===st.length-1){clearInterval(W.timer);W.timer=null}const had=werk.contains(document.activeElement);renderUitleg();if(had)$('walkSpeel').focus({preventScroll:true})}},7000);renderUitleg();$('walkSpeel').focus()});
 toonBeeld(s.beeld,`${amfolyt(W.id).formule}: ${s.titel.toLowerCase().replace('kz','Kz').replace('kb','Kb')}`,s.beeld.type==='reactie'?'Volg de H⁺ met de gele rand.':'',{speel:s.beeld.type==='reactie'});
 UitlegHulp.koppel({gaNaar:gaNaarStap});
}
// Hulpknoppen (gedeeld/uitleghulp.js, als gewoon script in index.html). Hulp openen stopt Speel alles af: anders verdwijnt de hulp bij de volgende stap.
werk.addEventListener('click',e=>{if(e.target.closest('.uh-knop'))stopSpeel()});
function gaNaarStap(id){const i=uitlegStappen(W.id).findIndex(x=>x.id===id);if(i<0)return;stopSpeel();W.i=i;if(TAB!=='uitleg')kiesTab('uitleg');else renderUitleg()}
document.addEventListener('keydown',e=>{if(TAB!=='uitleg'||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea,[role=tab]'))return;
 if(e.key==='ArrowRight'&&!$('walkVolgende').disabled)$('walkVolgende').click();if(e.key==='ArrowLeft'&&!$('walkVorige').disabled)$('walkVorige').click()});

/* ---------- Oefenen: leerpad ---------- */
const HULP=['veel','minder','zelf'],HULPTEKST={veel:'Met hulp',minder:'Minder hulp',zelf:'Zelfstandig'};
let P=leesVoortgang('leerpad');if(!P.stappen||typeof P.stappen!=='object')P={stappen:{}};
let S=leesVoortgang('opgaven');if(!S.klaar||typeof S.klaar!=='object')S=migreer(leesVoortgang);
let R=null; // ronde: {stap,i,goed,fout,hints,res,hulp,reeks,seed,q,tussen,pogingen,klaarVraag}
let O=null; // opgave in stappen: {set,o,stap,pogingen,af,voor,hint}
const aantalKlaar=set=>set.opgaven.filter(o=>S.klaar[o.id]).length;
function renderOefenen(){if(R)return R.klaar?resultaat():vraag();if(O)return opgave();overzicht()}
function overzicht(){
 const volgende=STAPPEN.find(s=>!P.stappen[s.id]?.beheerst)?.id??SETS.find(s=>aantalKlaar(s)<s.opgaven.length)?.id;
 const rij=(id,nr,t,af,stand)=>`<li class="${af?'mastered':''} ${id===volgende?'next':''}"><span class="lvnum">${af?'<span aria-hidden="true">✓</span>':nr}</span><div class="lvtxt"><strong>${esc(t.titel)}</strong><span class="small">${esc(t.zin)}</span><span class="ex">${esc(t.ex)}</span></div><div class="lvact"><button type="button" class="btn sec" data-start="${id}" aria-label="Start ${esc(t.titel)}">Start</button><span class="small">${stand}</span></div></li>`;
 werk.innerHTML=`<section class="card" id="leerpad"><div class="kop"><h2>Leerpad</h2><details class="info"><summary aria-label="Hoe werkt het leerpad?"><span aria-hidden="true">?</span></summary><div><p>Een ronde heeft ${RONDE} vragen. Met ${BEHEERST} foutloos heb je de stap beheerst. Hints mag je gebruiken.</p><p>Je voortgang blijft bewaard in deze browser.</p></div></details></div>
  <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
  <ol class="path">${STAPPEN.map((s,i)=>{const p=P.stappen[s.id]||{};return rij(s.id,i+1,s,p.beheerst,p.beheerst?'beheerst':p.best!=null?`beste: ${p.best} van ${RONDE}`:'nog niet gedaan')}).join('')}${SETS.map((s,i)=>{const k=aantalKlaar(s);return rij(s.id,STAPPEN.length+i+1,s,k===s.opgaven.length,`${k} van ${s.opgaven.length} klaar`)}).join('')}</ol></section>`;
 werk.querySelectorAll('[data-start]').forEach(b=>b.addEventListener('click',()=>{const set=SETS.find(s=>s.id===b.dataset.start);if(set)startSet(set);else startRonde(b.dataset.start)}));
 toonBeeld({type:'schema',midden:'HCO₃⁻',links:'H₂CO₃',rechts:'CO₃²⁻'},'Een amfolyt kan twee kanten op','Kies links een stap.');
}
function startRonde(stap){R={stap,i:0,goed:0,fout:0,hints:0,res:[],hulp:'veel',reeks:0,seed:Math.floor(Math.random()*1e9)};O=null;nieuweVraag()}
function nieuweVraag(){Object.assign(R,{q:maakVraag(R.stap,R.seed+R.i*7919),pogingen:0,klaarVraag:false,hint:false,voor:false,fouteOpties:[],invoer:'',melding:'',let:''});
 R.tussen=R.hulp==='veel'&&R.q.voorstap?{klaar:false,fout:[],hint:false}:null;render();
 toonBeeld(R.q.beeld,'','Kijk eerst zelf. Na je antwoord zie je hier meer.');focusVraag(true)}
// nieuw: een nieuwe vraag begint bovenaan; op de telefoon schuift hij net onder het beeld.
function focusVraag(nieuw=false){(werk.querySelector('#lpVerder')||werk.querySelector('.actief .choice:not(:disabled)')||werk.querySelector('.actief input')||werk).focus?.({preventScroll:nieuw});if(nieuw)window.vraagInBeeld?.({vraag:'#werk'})}
const hintHtml=(t,open,hulp=R?.hulp)=>hulp==='veel'||open?`<p class="hand">${esc(t)}</p>`:hulp==='minder'?'<div><button type="button" class="link hintbtn" data-hint>Hint</button></div>':'';
const keuzes=(ops,goed,fout,klaar,attr)=>`<div class="choices">${ops.map((o,j)=>`<button type="button" class="choice ${klaar&&j===goed?'ok':''} ${fout.includes(j)?'no':''}" ${attr}="${j}" ${klaar||fout.includes(j)?'disabled':''}>${esc(o)}${klaar&&j===goed?' <span role="img" aria-label="goed">✓</span>':fout.includes(j)?' <span role="img" aria-label="fout">✗</span>':''}</button>`).join('')}</div>`;
const getalveld=(waarde,klaar)=>`<form class="invulform" novalidate><label class="small" for="lpIn">Jouw antwoord. Machten van tien: 6,2e-8 of 6,2 × 10^-8.</label><div class="inrow"><input id="lpIn" type="text" inputmode="text" autocomplete="off" value="${esc(waarde)}" ${klaar?'disabled':''}><button type="submit" class="btn" ${klaar?'disabled':''}>Controleer</button></div></form>`;
function vraag(){
 const q=R.q,st=STAPPEN.findIndex(s=>s.id===R.stap),n=HULP.indexOf(R.hulp),t=R.tussen,open=!t||t.klaar;
 const tus=t?`<section class="card step ${t.klaar?'done':'actief'}"><h3><span class="num">1</span>${esc(q.voorstap.vraag)}</h3>${t.klaar?'':hintHtml(q.voorstap.hint,true)}${keuzes(q.voorstap.opties,q.voorstap.goed,t.fout,t.klaar,'data-t')}<div aria-live="polite">${t.melding||''}</div></section>`:'';
 const hoofd=open?`<section class="card step ${R.klaarVraag?'done':'actief'}"><h3>${t?'<span class="num">2</span>':''}${q.soort==='keuze'?'Kies je antwoord':'Vul je antwoord in'}</h3>${R.klaarVraag?'':hintHtml(q.hint,R.hint)}${q.soort==='keuze'?keuzes(q.opties,q.goed,R.fouteOpties,R.klaarVraag,'data-k'):getalveld(R.invoer,R.klaarVraag)}
  <div id="lpFb" aria-live="polite">${R.melding}${R.let}</div><div class="actions">${R.klaarVraag?`<button type="button" class="btn" id="lpVerder">${R.i===RONDE-1?'Bekijk je resultaat':'Volgende vraag →'}</button>`:''}</div></section>`:'';
 werk.innerHTML=`<div class="qhead"><span>${st+1}. ${esc(STAPPEN[st].titel)} · vraag ${R.i+1} van ${RONDE}</span><span class="sup">${[0,1,2].map(k=>`<i class="${k<=2-n?'on':''}"></i>`).join('')} ${HULPTEKST[R.hulp]}</span><span class="grow"></span><button type="button" class="link" id="lpStop">Stoppen</button></div>
  <div class="prompt"><div class="ask lp-vraag">${esc(q.vraag)}</div>${q.noot?`<p class="small lp-noot">${esc(q.noot)}</p>`:''}</div>${tus}${hoofd}${R.klaarVraag?'':'<div class="actions"><button type="button" class="btn sec" id="lpVoor">Doe alles voor</button></div>'}`;
 $('lpStop').addEventListener('click',()=>{R=null;render();werk.querySelector('.next [data-start]')?.focus()});
 $('lpVoor')?.addEventListener('click',()=>{R.voor=true;if(R.tussen)R.tussen.klaar=true;R.invoer=q.soort==='getal'?alsInvoer(q.antwoord,q.abs):'';rondAf()});
 werk.querySelector('[data-hint]')?.addEventListener('click',()=>{R.hint=true;R.hints++;vraag();focusVraag()});
 werk.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{const j=Number(b.dataset.t);
  if(j===q.voorstap.goed){t.klaar=true;t.melding=''}else{t.fout.push(j);R.pogingen++;t.melding=fb('bad','Niet goed.',q.voorstap.hint)}vraag();focusVraag()}));
 werk.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>{const j=Number(b.dataset.k);if(j===q.goed)rondAf();else{R.fouteOpties.push(j);mis()}}));
 werk.querySelector('.invulform')?.addEventListener('submit',e=>{e.preventDefault();R.invoer=$('lpIn').value;
  if(!Number.isFinite(leesGetal(R.invoer))){R.melding=fb('hint','','Vul een getal in, bijvoorbeeld 4,68 of 6,2e-8.');vraag();$('lpIn').focus();return}
  if(toetsAntwoord(R.invoer,q.antwoord,q.rel,q.abs))rondAf();else mis()});
 $('lpVerder')?.addEventListener('click',()=>{R.i++;if(R.i>=RONDE){R.klaar=true;R.q=null;bewaarRonde();render();$('lpTerug').focus()}else nieuweVraag()});
}
// Eerste fout bij het antwoord: aanwijzing. Tweede fout: het antwoord met uitleg.
function mis(){R.pogingen++;R.missers=(R.missers||0)+1;if(R.missers>=2){R.fbFout=true;rondAf();return}R.melding=fb('bad','Niet goed.',`${R.q.hint} Probeer het nog een keer.`);vraag();focusVraag()}
function rondAf(){
 const q=R.q,schoon=!R.voor&&R.pogingen===0,opgelost=R.fbFout;R.klaarVraag=true;R.missers=0;R.fbFout=false;
 if(opgelost&&q.soort==='getal')R.invoer=alsInvoer(q.antwoord,q.abs);
 R.melding=R.voor?fb('info','Voorgedaan.',`${q.uitleg} Deze vraag telt niet als foutloos.`):opgelost?fb('bad','Niet goed.',`Dit is het antwoord. ${q.uitleg}`):fb('good','Goed!',q.uitleg);
 R.res.push({ok:schoon,vraag:q.vraag});if(schoon)R.goed++;else R.fout++;
 const n=HULP.indexOf(R.hulp);R.let='';
 if(schoon){R.reeks++;if(n<2&&R.reeks>=(n===0?2:3)){R.hulp=HULP[n+1];R.reeks=0;if(R.i<RONDE-1)R.let=fb('info','Goed bezig!',`Bij de volgende vraag krijg je minder hulp: ${HULPTEKST[R.hulp]}.`)}}
 else{R.reeks=0;if(n>0){R.hulp=HULP[n-1];if(R.i<RONDE-1)R.let=fb('info','',`Bij de volgende vraag krijg je weer meer hulp: ${HULPTEKST[R.hulp]}.`)}}
 render();toonBeeld(q.na,'',q.na.type==='reactie'?'Volg de H⁺ met de gele rand.':'Vergelijk het beeld met je antwoord.',{speel:q.na.type==='reactie'});focusVraag();
}
function bewaarRonde(){const p=P.stappen[R.stap]||(P.stappen[R.stap]={});p.best=Math.max(p.best||0,R.goed);if(R.goed>=BEHEERST)p.beheerst=true;bewaarVoortgang('leerpad',P)}
function resultaat(){
 const s=STAPPEN.find(x=>x.id===R.stap),ok=R.goed>=BEHEERST;
 werk.innerHTML=`<section class="card"><h2>Resultaat: ${esc(s.titel)}</h2><div class="sumgrid"><div><b>${R.goed}</b>foutloos</div><div><b>${R.fout}</b>met een fout of voorgedaan</div><div><b>${R.hints}</b>hints</div></div>
  ${ok?fb('good','Stap beheerst.','Ga verder met de volgende stap.'):fb('bad','Nog niet gehaald.',`Je hebt ${BEHEERST} van de ${RONDE} vragen foutloos nodig. Oefen deze stap nog een keer.`)}
  <ul class="reslist">${R.res.map(x=>`<li><span class="mk ${x.ok?'ok':'no'}" role="img" aria-label="${x.ok?'foutloos':'niet foutloos'}">${x.ok?'✓':'✗'}</span><span>${esc(x.vraag)}</span></li>`).join('')}</ul>
  <div class="actions"><button type="button" class="btn" id="lpTerug">Naar het leerpad</button><button type="button" class="btn sec" id="lpOpnieuw">Nog een ronde</button></div></section>`;
 const id=R.stap;$('lpTerug').addEventListener('click',()=>{R=null;render();werk.querySelector('.next [data-start]')?.focus()});$('lpOpnieuw').addEventListener('click',()=>startRonde(id));
}

/* ---------- Oefenen: opgaven in stappen ---------- */
// Meerkeuzeopties in een vaste, geschudde volgorde per stap (het goede antwoord staat niet steeds bovenaan).
const volgorde=(o,i)=>schud(rng([...o.id].reduce((a,c)=>a*31+c.charCodeAt(0),7)+i*101),o.stappen[i].opties.map((_,j)=>j));
function startSet(set,o){
 const nu=set.opgaven.find(x=>x.id===S.nu?.id),kies=o||(nu&&!S.klaar[nu.id]?nu:null)||set.opgaven.find(x=>!S.klaar[x.id])||set.opgaven[0];
 const stap=S.nu?.id===kies.id&&Number.isInteger(S.nu.stap)&&S.nu.stap>0&&S.nu.stap<kies.stappen.length?S.nu.stap:0;
 R=null;O={set,o:kies,stap,klaar:false,voor:stap>0&&S.nu.voor===true};stapSchoon();render();toonBeeld(kies.beeld,'','Gebruik dit beeld bij de opgave.');focusVraag(true)}
function stapSchoon(){Object.assign(O,{af:false,hint:false,fout:[],missers:0,invoer:'',melding:''})}
function bewaarStap(){S.nu={id:O.o.id,stap:O.stap,voor:O.voor};bewaarVoortgang('opgaven',S)}
function opgave(){
 const {set,o}=O,s=o.stappen[O.stap],nr=STAPPEN.length+SETS.indexOf(set)+1,laatste=O.stap===o.stappen.length-1;
 const eerder=o.stappen.slice(0,O.stap).map((x,i)=>`<li><b>${i+1}. ${esc(x.vraag)}</b><br>${esc(x.uitleg)}</li>`).join('');
 const vol=s.type==='keuze'?volgorde(o,O.stap):null;
 werk.innerHTML=`<div class="qhead"><span>${nr}. ${esc(set.titel)}</span><span class="grow"></span><button type="button" class="link" id="oStop">Stoppen</button></div>
  <section class="card"><label class="small" for="oKies">Opgave</label><select id="oKies">${set.opgaven.map((x,i)=>`<option value="${x.id}" ${x===o?'selected':''}>${S.klaar[x.id]?'✓ ':''}${i+1}. ${esc(x.titel)}</option>`).join('')}</select><h2>${esc(o.titel)}</h2><p>${esc(o.context)}</p>${eerder?`<ol class="eerder">${eerder}</ol>`:''}</section>
  <section class="card step ${O.af?'done':'actief'}"><h3><span class="num">${O.stap+1}</span>Stap ${O.stap+1} van ${o.stappen.length}</h3><p><b>${esc(s.vraag)}</b></p>${O.hint&&!O.af?`<p class="hand">${esc(s.hint)}</p>`:''}
  ${s.type==='keuze'?keuzes(vol.map(j=>s.opties[j]),vol.indexOf(s.goed),O.fout,O.af,'data-k'):getalveld(O.invoer,O.af)}<div id="lpFb" aria-live="polite">${O.melding}</div>
  <div class="actions">${O.af?`<button type="button" class="btn" id="lpVerder">${laatste?'Volgende opgave →':'Volgende stap →'}</button>`:`${O.hint?'':'<button type="button" class="btn sec" id="oHint">Hint</button>'}<button type="button" class="btn sec" id="oVoor">Doe deze stap voor</button>`}</div></section>`;
 const klaar=(soort,kop,t)=>{O.af=true;O.melding=fb(soort,kop,t);
  if(laatste){if(!O.voor)S.klaar[o.id]=true;delete S.nu;bewaarVoortgang('opgaven',S);O.melding+=O.voor?fb('info','Opgave voorgedaan.','Maak hem later zelf. Dan telt hij mee.'):fb('info','Opgave klaar.',`Je hebt er nu ${aantalKlaar(set)} van de ${set.opgaven.length}.`);if(o.beeld.type==='diagram')toonBeeld({...o.beeld,lijnen:true},'','Vergelijk het beeld met je antwoorden.')}
  else{S.nu={id:o.id,stap:O.stap+1,voor:O.voor};bewaarVoortgang('opgaven',S)}opgave();focusVraag()};
 const foutje=()=>{O.missers++;if(O.missers>=2){O.voor=true;if(s.type==='getal')O.invoer=alsInvoer(s.antwoord,s.abs);klaar('bad','Niet goed.',`Dit is het antwoord. ${s.uitleg}`);return}O.hint=true;O.melding=fb('bad','Niet goed.','Lees de hint en probeer het nog een keer.');opgave();focusVraag()};
 $('oStop').addEventListener('click',()=>{O=null;render();werk.querySelector('.next [data-start]')?.focus()});
 $('oKies').addEventListener('change',e=>{startSet(set,set.opgaven.find(x=>x.id===e.target.value));$('oKies').focus()});
 $('oHint')?.addEventListener('click',()=>{O.hint=true;opgave();focusVraag()});
 $('oVoor')?.addEventListener('click',()=>{O.voor=true;if(s.type==='getal')O.invoer=alsInvoer(s.antwoord,s.abs);klaar('info','Voorgedaan.',s.uitleg)});
 werk.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>{const j=Number(b.dataset.k);if(vol[j]===s.goed)klaar('good','Goed!',s.uitleg);else{O.fout.push(j);foutje()}}));
 werk.querySelector('.invulform')?.addEventListener('submit',e=>{e.preventDefault();O.invoer=$('lpIn').value;
  if(!Number.isFinite(leesGetal(O.invoer))){O.melding=fb('hint','','Vul een getal in, bijvoorbeeld 4,68 of 6,2e-8.');opgave();$('lpIn').focus();return}
  if(toetsAntwoord(O.invoer,s.antwoord,s.rel,s.abs))klaar('good','Goed!',s.uitleg);else foutje()});
 $('lpVerder')?.addEventListener('click',()=>{if(!laatste){O.stap++;stapSchoon();bewaarStap();render();focusVraag();return}
  const i=set.opgaven.indexOf(o),rest=[...set.opgaven.slice(i+1),...set.opgaven.slice(0,i)].find(x=>!S.klaar[x.id]);if(rest)startSet(set,rest);else{O=null;render();werk.querySelector('.next [data-start]')?.focus()}});
}

/* ---------- start ---------- */
// Vrij proberen (besluit JT 31-10-2026). Een tab in de link gaat voor; wie al geoefend heeft, gaat verder met Oefenen.
{const h=location.hash.slice(1),bezig=Object.keys(P.stappen).length||Object.keys(S.klaar).length||S.nu;
 const terug=UitlegHulp.hervat();if(terug)gaNaarStap(terug);else kiesTab(['oefenen','uitleg','proberen'].includes(h)?h:bezig?'oefenen':'proberen')}
// Voor tests: de huidige vraag.
window.__amfolyten={vraag:()=>R?.q,opgave:()=>O&&{o:O.o,stap:O.stap}};
