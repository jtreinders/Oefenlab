import {LOCATIES,GROEPEN,locatie} from './klimaatlocaties.mjs';
import {neerslagBij,REGENKLEUREN} from './klimaatdata.mjs';
import {maakWereldkaart} from './beeld/wereldkaart.mjs';
import {VRAGEN,NIVEAUS} from './didactiek/wereld.mjs';
import {scenesVoor} from './beeld/scenes.mjs';
import {tekenRegio,zetLagen,aanwezigeLagen} from './beeld/regiobeeld.mjs';
import {PROCESNAMEN,STATUSTEKST,SEIZOENNAAM,GRENS} from './didactiek/regio.mjs';
const $=s=>document.querySelector(s);
const st={tab:'uitleg',gekozen:'amazone',lagen:{klimaat:true,wind:false,regen:false},niveau:'basis',vraag:0,antwoorden:{},feedback:{},seizoen:{},vergelijk:null,regioLagen:{}};
// Zelfde opslagcontract als het lokale Weerlab; onbekende/ongeldige waarden worden genegeerd.
try {
 const a=JSON.parse(localStorage.getItem('weerlab_v1')||'null')?.atlas;
 if(a && typeof a==='object') {
  if(['uitleg','oefenen','vrij'].includes(a.tab))st.tab=a.tab;
  if(locatie(a.gekozen))st.gekozen=a.gekozen;
  if(a.lagen)for(const k of Object.keys(st.lagen))if(typeof a.lagen[k]==='boolean')st.lagen[k]=a.lagen[k];
  if(Object.keys(NIVEAUS).includes(a.niveau))st.niveau=a.niveau;
  if(Number.isInteger(a.vraag)&&a.vraag>=0&&a.vraag<2)st.vraag=a.vraag;
  if(a.antwoorden && typeof a.antwoorden==='object')for(const [k,v] of Object.entries(a.antwoorden))if(VRAGEN[k]&&Number.isInteger(v)&&v>=0&&v<VRAGEN[k].opties.length)st.antwoorden[k]=v;
  if(a.seizoen && typeof a.seizoen==='object')for(const [k,v] of Object.entries(a.seizoen))if(scenesVoor(k).some(s=>s.geo.seizoen===v))st.seizoen[k]=v;
  if(locatie(a.vergelijk))st.vergelijk=a.vergelijk;
  if(a.regioLagen && typeof a.regioLagen==='object')for(const [k,v] of Object.entries(a.regioLagen))if(typeof v==='boolean'&&/^[a-z]+$/.test(k))st.regioLagen[k]=v;
 }
} catch {} // De kaart blijft werken bij geblokkeerde of beschadigde opslag.
function bewaar(){
 let oud={};
 try { const o=JSON.parse(localStorage.getItem('weerlab_v1')||'{}');if(o&&typeof o==='object'&&!Array.isArray(o))oud=o; } catch {}
 try { localStorage.setItem('weerlab_v1',JSON.stringify({...oud,atlas:{tab:st.tab,gekozen:st.gekozen,lagen:st.lagen,niveau:st.niveau,vraag:st.vraag,antwoorden:st.antwoorden,seizoen:st.seizoen,vergelijk:st.vergelijk,regioLagen:st.regioLagen}})); } catch {}
}
let kaart;
const regenTekst=p=>Math.round(neerslagBij(p.coord)/10)*10;
function selecteer(id){
 const p=locatie(id);if(!p)return;st.gekozen=id;kaart?.select(id);
 document.querySelectorAll('[data-kies-locatie]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kiesLocatie===id));
 const g=GROEPEN.find(g=>g.id===p.groep);
 $('#locatie-info').innerHTML=`<p class="atlas-boven">02 / Jouw onderzoekslocatie</p><span class="atlas-klimaatletter" style="background:${g.kleur}">${p.groep}</span><h2>${p.naam}</h2><p class="atlas-boven">${p.land} · <span class="atlas-type">${p.type}</span></p><p><strong>${p.thema}</strong></p><p>${p.kenmerken}</p><p><strong>Neerslag</strong><br>Circa ${regenTekst(p).toLocaleString('nl-NL')} mm/jaar in de GPCP-cel (1991–2020). Dit is een grof gebiedsgemiddelde.</p><details><summary>Water en wind</summary><p>${p.water}</p><p>${p.wind}</p><p>${p.seizoen}</p></details><p><a class="atlas-actie" href="#regio=${p.id}">Onderzoek deze regio →</a></p><p class="atlas-tip">Bekijk een getekend landschap en het klimaatprofiel.</p>`;
}
function legenda(){
 const labels=[];
 if(st.lagen.klimaat)labels.push(...GROEPEN.map(g=>`<span><i style="background:${g.kleur}"></i><b>${g.id}</b> ${g.naam}</span>`));
 if(st.lagen.regen)labels.push(...['< 250','250–500','500–1.000','1.000–2.000','2.000–3.000','≥ 3.000'].map((s,i)=>`<span><i style="background:${REGENKLEUREN[i]}"></i>${s} mm/jaar</span>`));
 if(st.lagen.wind)labels.push('<span>→ Richting van luchtstroming</span><span>┄ ITCZ-referentie rond de evenaar</span><span>0–30°: passaten naar evenaar en westen</span><span>30–60°: westenwinden naar polen en oosten</span><span>60–90°: polaire oostenwinden naar evenaar en westen</span>');
 $('#legenda').innerHTML=labels.join('')||'<span>Basiskaart · zet een themalaag aan.</span>';
 $('#laag-info').textContent=[st.lagen.klimaat?'Klimaatclassificatie: Beck et al. (2018), 1980–2016, 0,5°.':'',st.lagen.regen?'Klimaatgemiddelde: GPCP v2.3 / NOAA PSL, 1991–2020, mm/jaar, 2,5° (circa 280 km noord-zuid).':'',st.lagen.wind?'Schematisch: gemiddelde windgordels. ITCZ en drukgordels verschuiven per seizoen en liggen niet overal op dezelfde breedte.':'',st.lagen.klimaat&&st.lagen.regen?'Beide datalagen staan aan: de kleuren mengen. Zet één laag uit om de eigen legenda te gebruiken.':''].filter(Boolean).join(' ');
}
function huidigeVragen(){return VRAGEN.filter(v=>v.niveau===st.niveau);}
function leerinhoud(){
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',st.tab===b.dataset.tab));
 if(st.tab==='uitleg'){$('#leerinhoud').innerHTML='<strong>Van wereldpatroon naar één plek</strong><p>Begin met de klimaatlaag. De vijf letters horen bij vijf hoofdgroepen van Köppen. Kies een onderzoekslocatie. Vergelijk daarna de wind- en neerslaglaag: stijgende lucht koelt af, dalende lucht warmt op.</p>';return;}
 if(st.tab==='vrij'){$('#leerinhoud').innerHTML='<strong>Vrij proberen</strong><p>Hier zijn geen opgaven en geen score. Vergelijk bijvoorbeeld Amazone en Sahara. Zet één laag tegelijk aan. Welke verschillen kun je verklaren? Bekijk ook Griekenland: een jaargemiddelde laat het verschil tussen zomer en winter niet zien.</p>';return;}
 const v=huidigeVragen()[st.vraag],key=VRAGEN.indexOf(v),antwoord=st.antwoorden[key];
 $('#leerinhoud').innerHTML=`<div class="atlas-oefen"><label>Niveau <select id="atlas-niveau">${Object.entries(NIVEAUS).map(([id,n])=>`<option value="${id}" ${st.niveau===id?'selected':''}>${n}</option>`).join('')}</select></label><span>Vraag ${st.vraag+1} van ${huidigeVragen().length}</span></div><p><strong>${v.vraag}</strong></p><div class="atlas-oefen"><label>Je antwoord <select id="atlas-antwoord"><option value="">Kies een antwoord</option>${v.opties.map((o,i)=>`<option value="${i}" ${antwoord===i?'selected':''}>${o}</option>`).join('')}</select></label><button class="atlas-actie" id="atlas-controleer">Controleer</button><button id="atlas-hint">Hint</button><button id="atlas-opnieuw">Opnieuw</button><button id="atlas-volgende">Volgende →</button></div><div class="atlas-feedback" role="status" id="atlas-feedback">${st.feedback[key]||'Kijk op de kaart en kies een antwoord.'}</div>`;
 $('#atlas-niveau').onchange=e=>{st.niveau=e.target.value;st.vraag=0;leerinhoud();};
 $('#atlas-antwoord').onchange=e=>{if(e.target.value==='')delete st.antwoorden[key];else st.antwoorden[key]=+e.target.value;delete st.feedback[key];$('#atlas-feedback').textContent='Antwoord gekozen. Klik op Controleer.';};
 $('#atlas-controleer').onclick=()=>{const a=st.antwoorden[key];st.feedback[key]=a===undefined?'! Kies eerst een antwoord.':a===v.goed?`✓ <strong>Goed!</strong> ${v.uitleg}`:`✗ <strong>Kijk nog eens.</strong> ${v.hint} Kies opnieuw en controleer je antwoord.`;$('#atlas-feedback').innerHTML=st.feedback[key];};
 $('#atlas-hint').onclick=()=>{$('#atlas-feedback').textContent='! '+v.hint;};
 $('#atlas-opnieuw').onclick=()=>{delete st.antwoorden[key];delete st.feedback[key];leerinhoud();$('#atlas-antwoord').focus();};
 $('#atlas-volgende').onclick=()=>{st.vraag=(st.vraag+1)%huidigeVragen().length;leerinhoud();$('#atlas-antwoord').focus();};
}
function route(){
 const id=new URLSearchParams(location.hash.slice(1)).get('regio'),p=locatie(id),regio=$('#regio-route');
 $('#wereld-route').hidden=!!p;regio.hidden=!p;
 if(!p){if(id){history.replaceState(null,'',location.pathname+location.search);$('#data-status').textContent='Onbekende regio. Kies een van de vijf locaties op de kaart.';}if(kaart)requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));return;}
 selecteer(id);
 regio.innerHTML=regioHTML(p);
 koppelRegio(p);
 regio.focus();
}
// ---------- regionaal landschap (A4b.3) ----------
const sceneVan=id=>{const lijst=scenesVoor(id);return lijst.find(s=>s.geo.seizoen===st.seizoen[id])||lijst[0]||null;};
const soort=t=>`<span class="atlas-soort">${t}</span>`;
function regioHTML(p){
 const lijst=scenesVoor(p.id),sc=sceneVan(p.id);
 const seizoenen=lijst.length>1?`<div class="atlas-seizoen" role="group" aria-label="Seizoen">${lijst.map(s=>`<button type="button" data-seizoen="${s.geo.seizoen}" aria-pressed="${s===sc}">${SEIZOENNAAM[s.geo.seizoen]}</button>`).join('')}</div>`:'';
 const andere=LOCATIES.filter(l=>l.id!==p.id);
 return `<a href="#">← Terug naar de wereldkaart</a><p class="atlas-boven">Regionaal onderzoek · ${p.groep} / <span class="atlas-type">${p.type}</span></p><h2>${p.naam}</h2><p class="ol-lead">${p.thema}</p>
 ${sc?`<figure class="atlas-landschap"><div class="atlas-scenekop"><span>${soort('Schematisch')} Getekend landschap</span>${seizoenen}</div>
 <div class="atlas-scenevak"><svg id="regio-scene" viewBox="0 0 1600 900" role="img" aria-labelledby="regio-scene-titel"><title id="regio-scene-titel"></title></svg><p class="atlas-laden" id="regio-laden" role="status">Het landschap wordt getekend…</p></div>
 <figcaption id="regio-onderschrift"></figcaption></figure>
 <details class="atlas-regiolagen"><summary>Lagen in het landschap</summary><div id="regio-lagen"></div></details>
 <div class="atlas-grens"><strong>${GRENS}</strong></div>
 <h3>Begroeiing</h3><p id="regio-begroeiing"></p>
 <h3>De waterkringloop hier</h3><table class="atlas-processen"><thead><tr><th scope="col">Proces</th><th scope="col">In dit landschap</th></tr></thead><tbody id="regio-processen"></tbody></table><p class="atlas-bron">${soort('Schematisch')} Wat je hier kunt verwachten. Niet berekend.</p>`:''}
 <h3>Wat ga je onderzoeken?</h3><p>${p.water}</p><p>${p.wind}</p><p>${p.seizoen}</p><dl><dt>Voorbeeldklimaat</dt><dd>${p.type} · ${p.kenmerken}</dd><dt>Ligging</dt><dd>${Math.abs(p.coord[1]).toLocaleString('nl-NL')}° ${p.coord[1]>0?'N':'Z'}, ${Math.abs(p.coord[0]).toLocaleString('nl-NL')}° ${p.coord[0]>0?'O':'W'}</dd><dt>Klimaatgemiddelde</dt><dd>Circa ${regenTekst(p).toLocaleString('nl-NL')} mm neerslag per jaar, GPCP 1991–2020, cel van 2,5°.</dd></dl>
 <h3>Vergelijk met een andere regio</h3><label class="atlas-vergelijkkeuze">Vergelijk ${p.naam} met <select id="regio-vergelijk"><option value="">Kies een regio</option>${andere.map(l=>`<option value="${l.id}" ${st.vergelijk===l.id?'selected':''}>${l.groep} · ${l.naam}</option>`).join('')}</select></label><div id="regio-vergelijking" aria-live="polite"></div>
 <p>Wil je zelf rekenen aan opstijgende lucht boven een berg? Open het <a href="index.html?proef=landschap&van=wereld&regio=${p.id}">gematigde voorbeeldlandschap</a>. Daar rekent het model wel, maar voor een algemeen voorbeeld, niet voor ${p.naam}.</p>`;
}
function vulScene(p){
 const sc=sceneVan(p.id);if(!sc)return;
 const svg=$('#regio-scene');
 $('#regio-scene-titel').textContent=`${sc.didactiek.titel}. ${sc.didactiek.begroeiing.split('. ')[0]}.`;
 $('#regio-onderschrift').textContent=sc.didactiek.afbakening;
 $('#regio-begroeiing').textContent=sc.didactiek.begroeiing;
 $('#regio-processen').innerHTML=Object.entries(PROCESNAMEN).map(([id,naam])=>`<tr><th scope="row">${naam}</th><td>${STATUSTEKST[sc.animatie.processen[id].status]}</td></tr>`).join('');
 $('#regio-lagen').innerHTML=aanwezigeLagen(sc).map(l=>`<label class="ol-check"><input type="checkbox" data-regiolaag="${l.id}" ${st.regioLagen[l.id]===false?'':'checked'}> ${l.naam}</label>`).join('');
 document.querySelectorAll('[data-regiolaag]').forEach(c=>c.onchange=()=>{st.regioLagen[c.dataset.regiolaag]=c.checked;zetLagen(svg,st.regioLagen);});
 document.querySelectorAll('[data-seizoen]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.seizoen===sc.geo.seizoen));
 const laden=$('#regio-laden');laden.hidden=false;laden.textContent='Het landschap wordt getekend…';
 tekenRegio(svg,sc,st.regioLagen).then(klaar=>{if(klaar)laden.hidden=true;}).catch(()=>{laden.hidden=false;laden.textContent='Het landschap kon niet worden getekend. De tekst hieronder blijft beschikbaar.';});
}
function vulVergelijking(p){
 const doel=$('#regio-vergelijking'),q=locatie(st.vergelijk);
 if(!q||q.id===p.id){doel.innerHTML='';return;}
 const a=sceneVan(p.id),b=sceneVan(q.id);
 const verschil=Object.keys(PROCESNAMEN).filter(id=>a&&b&&a.animatie.processen[id].status!==b.animatie.processen[id].status);
 doel.innerHTML=`<div class="atlas-vergelijk"><figure><svg id="regio-scene-2" viewBox="0 0 1600 900" role="img" aria-label="${b?b.didactiek.titel:q.naam}"></svg><figcaption>${b?b.didactiek.titel:q.naam} ${soort('Schematisch')}</figcaption></figure>
 <table class="atlas-processen"><thead><tr><th scope="col"></th><th scope="col">${p.naam}</th><th scope="col">${q.naam}</th></tr></thead><tbody>
 <tr><th scope="row">Klimaattype ${soort('Klimaatgemiddelde')}</th><td>${p.type}</td><td>${q.type}</td></tr>
 <tr><th scope="row">Neerslag per jaar ${soort('Klimaatgemiddelde')}</th><td>± ${regenTekst(p).toLocaleString('nl-NL')} mm</td><td>± ${regenTekst(q).toLocaleString('nl-NL')} mm</td></tr>
 <tr><th scope="row">Wind</th><td>${p.wind}</td><td>${q.wind}</td></tr>
 <tr><th scope="row">Water</th><td>${p.water}</td><td>${q.water}</td></tr>
 ${verschil.length?`<tr><th scope="rowgroup" colspan="3">Waterkringloop: wat verschilt ${soort('Schematisch')}</th></tr>`:''}${verschil.map(id=>`<tr><th scope="row">${PROCESNAMEN[id]}</th><td>${STATUSTEKST[a.animatie.processen[id].status]}</td><td>${STATUSTEKST[b.animatie.processen[id].status]}</td></tr>`).join('')}
 </tbody></table></div><p class="atlas-bron">Klimaattype: Beck et al. (2018), 1980–2016. Neerslag: GPCP v2.3, 1991–2020, cel van 2,5°; een grof gebiedsgemiddelde, geen meting op die plek. De twee landschappen staan niet op dezelfde schaal.</p>`;
 if(b)tekenRegio($('#regio-scene-2'),b,{}).catch(()=>{});
}
function koppelRegio(p){
 vulScene(p);vulVergelijking(p);
 document.querySelectorAll('[data-seizoen]').forEach(b=>b.onclick=()=>{st.seizoen[p.id]=b.dataset.seizoen;vulScene(p);});
 $('#regio-vergelijk').onchange=e=>{st.vergelijk=e.target.value||null;vulVergelijking(p);};
}

try{
 kaart=maakWereldkaart($('#wereldkaart'),{onSelect:selecteer});
 $('#locatiekeuzes').innerHTML=LOCATIES.map(p=>`<button data-kies-locatie="${p.id}" aria-pressed="false">${p.groep} · ${p.naam}</button>`).join('');
 document.querySelectorAll('[data-kies-locatie]').forEach(b=>b.onclick=()=>selecteer(b.dataset.kiesLocatie));
 document.querySelectorAll('[data-layer]').forEach(b=>b.onchange=()=>{st.lagen[b.dataset.layer]=b.checked;kaart.laag(b.dataset.layer,b.checked);legenda();});
 document.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>kaart.actie(b.dataset.map));
 $('#wereldkaart').addEventListener('kaartzoom',e=>{$('#zoom-status').textContent=e.detail<=1.01?'Wereldbeeld':`${e.detail.toFixed(1).replace('.',',')}× ingezoomd`;});
 document.querySelectorAll('[data-tab]').forEach(b=>{b.onclick=()=>{st.tab=b.dataset.tab;leerinhoud();if($('#wereld-route').hidden)location.hash='';};b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const tabs=[...document.querySelectorAll('[data-tab]')],i=tabs.indexOf(b),next=tabs[(i+(e.key==='ArrowRight'?1:2))%3];next.click();next.focus();}};});
 for(const k of Object.keys(st.lagen)){document.querySelector(`[data-layer="${k}"]`).checked=st.lagen[k];kaart.laag(k,st.lagen[k]);}
 selecteer(st.gekozen);legenda();leerinhoud();route();window.addEventListener('hashchange',()=>{route();bewaar();});
 // Microtaak bewaart nadat de specifieke bedieningshandler zijn toestand heeft bijgewerkt.
 for(const event of ['click','change','keydown'])document.querySelector('main').addEventListener(event,()=>queueMicrotask(bewaar));
 $('#data-status').textContent='Alle geografische gegevens staan lokaal. Geen live weerdata en geen leerlinggegevens naar een server.';
}catch(e){$('#wereldkaart').innerHTML='<p class="atlas-fout" role="alert">De wereldkaart kon niet worden geladen. Vernieuw de pagina om het opnieuw te proberen.</p>';console.error(e);}
