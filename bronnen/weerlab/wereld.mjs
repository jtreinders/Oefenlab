import {LOCATIES,GROEPEN,locatie} from './klimaatlocaties.mjs';
import {neerslagBij,REGENKLEUREN} from './klimaatdata.mjs';
import {maakWereldkaart} from './beeld/wereldkaart.mjs';
import {VRAGEN,NIVEAUS} from './didactiek/wereld.mjs';
const $=s=>document.querySelector(s);
const st={tab:'uitleg',gekozen:'amazone',lagen:{klimaat:true,wind:false,regen:false},niveau:'basis',vraag:0,antwoorden:{},feedback:{}};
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
 }
} catch {} // De kaart blijft werken bij geblokkeerde of beschadigde opslag.
function bewaar(){
 let oud={};
 try { const o=JSON.parse(localStorage.getItem('weerlab_v1')||'{}');if(o&&typeof o==='object'&&!Array.isArray(o))oud=o; } catch {}
 try { localStorage.setItem('weerlab_v1',JSON.stringify({...oud,atlas:{tab:st.tab,gekozen:st.gekozen,lagen:st.lagen,niveau:st.niveau,vraag:st.vraag,antwoorden:st.antwoorden}})); } catch {}
}
let kaart;
const regenTekst=p=>Math.round(neerslagBij(p.coord)/10)*10;
function selecteer(id){
 const p=locatie(id);if(!p)return;st.gekozen=id;kaart?.select(id);
 document.querySelectorAll('[data-kies-locatie]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kiesLocatie===id));
 const g=GROEPEN.find(g=>g.id===p.groep);
 $('#locatie-info').innerHTML=`<p class="atlas-boven">02 / Jouw onderzoekslocatie</p><span class="atlas-klimaatletter" style="background:${g.kleur}">${p.groep}</span><h2>${p.naam}</h2><p class="atlas-boven">${p.land} · <span class="atlas-type">${p.type}</span></p><p><strong>${p.thema}</strong></p><p>${p.kenmerken}</p><p><strong>Neerslag</strong><br>Circa ${regenTekst(p).toLocaleString('nl-NL')} mm/jaar in de GPCP-cel (1991–2020). Dit is een grof gebiedsgemiddelde.</p><details><summary>Water en wind</summary><p>${p.water}</p><p>${p.wind}</p><p>${p.seizoen}</p></details><p><a class="atlas-actie" href="#regio=${p.id}">Onderzoek deze regio →</a></p><p class="atlas-tip">Bekijk het klimaatprofiel. Een regionale simulatie volgt later.</p>`;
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
 regio.innerHTML=`<a href="#">← Terug naar de wereldkaart</a><p class="atlas-boven">Regionaal onderzoek · ${p.groep} / <span class="atlas-type">${p.type}</span></p><h2>${p.naam}</h2><p class="ol-lead">${p.thema}</p><div class="atlas-grens"><strong>Dit is het klimaatprofiel, nog geen regionale simulatie.</strong><p>Het landschap en de berekeningen voor ${p.naam} zijn nog niet beschikbaar. Het gematigde Weerlab-landschap is geen wetenschappelijk model voor deze locatie.</p></div><h3>Wat ga je onderzoeken?</h3><p>${p.water}</p><p>${p.wind}</p><p>${p.seizoen}</p><dl><dt>Voorbeeldklimaat</dt><dd>${p.type} · ${p.kenmerken}</dd><dt>Ligging</dt><dd>${Math.abs(p.coord[1])}° ${p.coord[1]>0?'N':'Z'}, ${Math.abs(p.coord[0])}° ${p.coord[0]>0?'O':'W'}</dd><dt>Klimaatgemiddelde</dt><dd>Circa ${regenTekst(p).toLocaleString('nl-NL')} mm neerslag per jaar, GPCP 1991–2020, cel van 2,5°.</dd></dl><p>Wil je alvast oefenen met opstijgende lucht boven een berg? Open het bestaande <a href="index.html?proef=landschap&van=wereld&regio=${p.id}">gematigde voorbeeldlandschap</a>. Je onderzoekt daar een algemeen voorbeeld, geen ${p.naam}-simulatie.</p>`;
 regio.focus();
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
