import {koppelWaterVergelijking} from './regionaal-vergelijken.mjs';
import {koppelOnderzoek,berekenOnderzoek,herstelOnderzoek} from './regionaal-onderzoek.mjs';
import {WATERPROFIELEN} from './regionale-profielen.mjs';
import {LOCATIES,GROEPEN,locatie} from './klimaatlocaties.mjs';
import {neerslagBij,REGENKLEUREN} from './klimaatdata.mjs';
import {maakWereldkaart} from './beeld/wereldkaart.mjs';
import {VRAGEN,NIVEAUS} from './didactiek/wereld.mjs';
import {scenesVoor} from './beeld/scenes.mjs';
import {tekenRegio,tekenJaar,zetJaarstand,zetLagen,aanwezigeLagen} from './beeld/regiobeeld.mjs';
import {simuleerJaar,MAANDNAMEN} from './kern/sneeuw.mjs';
import {NORMALEN} from './klimaatnormalen.mjs';
import { klimaatdiagramHTML, koppelKlimaatdiagram } from './klimaatdiagram.mjs';
import {PROCESNAMEN,STATUSTEKST,SEIZOENNAAM,GRENS} from './didactiek/regio.mjs';
import {koppelMoleculen} from './moleculair.mjs';
import {huidigeWerkvorm, opWerkvorm} from './werkvorm.mjs';
const $=s=>document.querySelector(s);
// Regionaal onderzoek met variabelen. Besluit JT 12-11-2026: gewoon aanbieden als onderwijsmodel met zichtbare grenzen
// (?onderzoek=regio). De oude proef-URL (?proef=waterbalans) blijft werken en doet hetzelfde.
const zoekdeel=new URLSearchParams(location.search);
const waterproef=zoekdeel.get('proef')==='waterbalans'||zoekdeel.get('onderzoek')==='regio';
let stopOnderzoek=null,waterVergelijking=null;
const st={beeld:'2d',water:{},tab:huidigeWerkvorm(),gekozen:'amazone',lagen:{klimaat:true,wind:false,regen:false},niveau:'basis',vraag:0,antwoorden:{},feedback:{},seizoen:{},vergelijk:null,regioLagen:{},jaar:{maand:4,verschil:0}};
// Zelfde opslagcontract als het lokale Weerlab; onbekende/ongeldige waarden worden genegeerd.
try {
 const a=JSON.parse(localStorage.getItem('weerlab_v1')||'null')?.atlas;
 if(a && typeof a==='object') {
  if(a.water&&typeof a.water==='object'&&!Array.isArray(a.water))for(const id of Object.keys(WATERPROFIELEN))if(a.water[id]&&typeof a.water[id]==='object')st.water[id]=a.water[id];
  // De werkvorm komt uit de gedeelde kop van het lab (werkvorm.mjs).
  if(['2d','3d'].includes(a.beeld))st.beeld=a.beeld;
  if(locatie(a.gekozen))st.gekozen=a.gekozen;
  if(a.lagen)for(const k of Object.keys(st.lagen))if(typeof a.lagen[k]==='boolean')st.lagen[k]=a.lagen[k];
  if(Object.keys(NIVEAUS).includes(a.niveau))st.niveau=a.niveau;
  if(Number.isInteger(a.vraag)&&a.vraag>=0&&a.vraag<2)st.vraag=a.vraag;
  if(a.antwoorden && typeof a.antwoorden==='object')for(const [k,v] of Object.entries(a.antwoorden))if(VRAGEN[k]&&Number.isInteger(v)&&v>=0&&v<VRAGEN[k].opties.length)st.antwoorden[k]=v;
  if(a.seizoen && typeof a.seizoen==='object')for(const [k,v] of Object.entries(a.seizoen))if(scenesVoor(k).some(s=>s.geo.seizoen===v))st.seizoen[k]=v;
  if(locatie(a.vergelijk))st.vergelijk=a.vergelijk;
  if(a.jaar && typeof a.jaar==='object'){if(Number.isInteger(a.jaar.maand)&&a.jaar.maand>=0&&a.jaar.maand<12)st.jaar.maand=a.jaar.maand;if(Number.isInteger(a.jaar.verschil)&&a.jaar.verschil>=-4&&a.jaar.verschil<=6)st.jaar.verschil=a.jaar.verschil;}
  if(a.regioLagen && typeof a.regioLagen==='object')for(const [k,v] of Object.entries(a.regioLagen))if(typeof v==='boolean'&&/^[a-z]+$/.test(k))st.regioLagen[k]=v;
 }
} catch {} // De kaart blijft werken bij geblokkeerde of beschadigde opslag.
function meldOpslag(gelukt){
 const melding=$('#opslag-status');if(!melding)return;
 if(gelukt){if(!melding.hidden){melding.hidden=true;melding.textContent='';}}
 else if(melding.hidden){melding.textContent='Lokaal bewaren lukt niet. Je kunt verder werken in dit tabblad. Kopieer je tekst voordat je afsluit.';melding.hidden=false;}
}
function bewaar(){
 let oud={};
 try { const o=JSON.parse(localStorage.getItem('weerlab_v1')||'{}');if(o&&typeof o==='object'&&!Array.isArray(o))oud=o; } catch {}
 try { localStorage.setItem('weerlab_v1',JSON.stringify({...oud,atlas:{tab:st.tab,beeld:st.beeld,gekozen:st.gekozen,lagen:st.lagen,niveau:st.niveau,vraag:st.vraag,antwoorden:st.antwoorden,seizoen:st.seizoen,vergelijk:st.vergelijk,regioLagen:st.regioLagen,jaar:st.jaar,water:st.water}}));meldOpslag(true); } catch {meldOpslag(false);}
}
let kaart,bol=null,bolBezig=false;
const actief=()=>st.beeld==='3d'&&bol?bol:kaart;
const TIP={'2d':'Sleep om te verplaatsen. Zoom met + en − of met twee vingers. Toetsenbord: focus op de kaart, dan pijltjes, +, − of Home. Kies een letter op de kaart of een locatie hieronder. Een verbindingslijntje wijst naar de exacte plek.',
 '3d':'Sleep om de bol te draaien. Zoom met + en −. Toetsenbord: focus op de bol, dan pijltjes, +, − of Home. Kies een letter op de bol of een locatie hieronder. Op een bol zie je de echte vorm en grootte van de werelddelen.'};
// Plat (2D) of bol (3D): zelfde lagen en locaties. De bol laadt pas bij de eerste keuze; zonder WebGL blijft de kaart staan.
async function zetBeeld(b){
 if(b==='3d'&&!bol){
  if(bolBezig)return;bolBezig=true;$('#beeld-status').textContent='De bol wordt geladen…';
  try{
   const {maakWereldbol}=await import('./beeld/wereldbol.mjs');
   $('#wereldbol').hidden=false;$('#wereldkaart').hidden=true;
   bol=await maakWereldbol($('#wereldbol'),{onSelect:selecteer});
   for(const k of Object.keys(st.lagen))bol.laag(k,st.lagen[k]);
   bol.select(st.gekozen);$('#beeld-status').textContent='';
  }catch(e){
   console.warn(e);b='2d';$('#beeld-status').textContent='De bol (3D) werkt niet in deze browser. Je ziet de platte kaart.';
  }
  bolBezig=false;
 }else $('#beeld-status').textContent='';
 st.beeld=b;
 $('#wereldbol').hidden=b!=='3d';$('#wereldkaart').hidden=b==='3d';
 document.querySelectorAll('[data-beeld]').forEach(k=>k.setAttribute('aria-pressed',String(k.dataset.beeld===b)));
 $('#kaart-tip').textContent=TIP[b];
 for(const [a,t] of Object.entries(b==='3d'?{links:'Bol naar links draaien',rechts:'Bol naar rechts draaien',boven:'Bol omhoog draaien',onder:'Bol omlaag draaien',reset:'Beginstand'}:{links:'Kaart naar het westen',rechts:'Kaart naar het oosten',boven:'Kaart naar het noorden',onder:'Kaart naar het zuiden',reset:'Hele wereld'})){const k=document.querySelector(`[data-map="${a}"]`);if(k){k.setAttribute('aria-label',t);if(a==='reset')k.textContent=t;}}
 if(b==='3d')bol?.ververs();else requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
 bewaar();
}
const regenTekst=p=>Math.round(neerslagBij(p.coord)/10)*10;
function selecteer(id){
 const p=locatie(id);if(!p)return;st.gekozen=id;kaart?.select(id);bol?.select(id);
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
function werkvormRegio(){
 const host=$('#water-onderzoek');if(!host)return;host.dataset.werkvorm=st.tab;
 const taken=$('#water-opdrachten'),vrij=$('#water-vrij'),uitleg=$('#water-uitleg');
 if(taken)taken.hidden=st.tab!=='oefenen';if(vrij)vrij.hidden=st.tab!=='vrij';if(uitleg)uitleg.hidden=st.tab!=='uitleg';
}
function leerinhoud(){
 werkvormRegio();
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
 stopOnderzoek?.();stopOnderzoek=null;waterVergelijking=null;
 stopSpeler();
 const id=new URLSearchParams(location.hash.slice(1)).get('regio'),p=locatie(id),regio=$('#regio-route');
 $('#wereld-route').hidden=!!p;regio.hidden=!p;
 if(!p){if(id){history.replaceState(null,'',location.pathname+location.search);$('#data-status').textContent='Onbekende regio. Kies een van de vijf locaties op de kaart.';}if(kaart)requestAnimationFrame(()=>{window.dispatchEvent(new Event('resize'));bol?.ververs();});return;}
 selecteer(id);
 regio.innerHTML=regioHTML(p);
 koppelRegio(p);
 koppelKlimaatdiagram(p);
 regio.focus();
}
// ---------- regionaal landschap (A4b.3) ----------
const sceneVan=id=>{const lijst=scenesVoor(id);return lijst.find(s=>s.geo.seizoen===st.seizoen[id])||lijst[0]||null;};
const soort=t=>`<span class="atlas-soort">${t}</span>`;
// Jaarmodus: alleen voor locaties met gemeten maandnormalen én een zomer- en winterbeeld.
const jaarModus=id=>!!NORMALEN[id]&&scenesVoor(id).length===2;
const glad=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t);};
const getal=(v,d=0)=>(Math.abs(v)<.5*10**-d?0:v).toLocaleString('nl-NL',{maximumFractionDigits:d,minimumFractionDigits:d}).replace('-','−');
let speler=null;
function stopSpeler(){if(speler){clearInterval(speler);speler=null;}const b=$('#jaar-speel');if(b){b.setAttribute('aria-pressed','false');b.textContent='▶ Speel het jaar af';}const st2=$('#jaar-status');if(st2)st2.setAttribute('aria-live','polite');}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpeler();});
let stopMoleculen=null,moleculen=null;
// Bij deze processen in de tabel hoort een faseovergang: de knop opent het moleculaire beeld daarvan.
const MOLECUULPROCES={verdamping:'verdamping',transpiratie:'verdamping',condensatie:'condensatie'};
const molKnop=id=>MOLECUULPROCES[id]?` <button type="button" class="mol-open" data-mol-open="${MOLECUULPROCES[id]}">Zoom in op de moleculen</button>`:'';
function koppelMolKnoppen(){document.querySelectorAll('[data-mol-open]').forEach(k=>k.onclick=()=>{moleculen?.kies(k.dataset.molOpen);$('#regio-moleculen').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});}
// Ruimtelijke illustraties zijn een losse indruk van het klimaat, geen invoer of uitvoer van de waterbalans.
const IMPRESSIES = {
 amazone:[['amazone','Tropisch regenwoud met een brede rivier en dicht, gelaagd bladerdak.']],
 sahara:[['sahara','Droog dal met zandduinen, rotsen en weinig begroeiing.']],
 griekenland:[['griekenland-zomer','Zomer: droge beek, warme rotshellingen en olijfbomen.'],['griekenland-winter','Winter: dezelfde kust, meer neerslag, groenere kruiden en stromende beek.']],
 canada:[['canada-zomer','Zomer: open meren en naaldbossen met lichte loofbomen.'],['canada-winter','Winter: sneeuw op grond en bomen, de meren zijn bevroren.']],
 groenland:[['groenland','Binnenland van de ijskap: windvormen in de sneeuw en gelaagd ijs, zonder zee.']]
};
function regioImpressie(id) {
 const items=IMPRESSIES[id] || [];
 if(!items.length)return '';
 return `<details class="wl-ruimtelijk"><summary>Bekijk het landschap in meer detail</summary><div class="wl-impressies">${items.map(([bestand,beschrijving])=>`<figure><img src="beeld/assets/impressie-${bestand}.webp" alt="${beschrijving}" loading="lazy" decoding="async"><figcaption>${beschrijving}</figcaption></figure>`).join('')}</div><p class="ol-muted">AI-illustraties van representatieve landschappen, geen foto's of berekende momentopnamen. Gebruik het model bovenaan om de invloed van je instellingen te onderzoeken.</p></details>`;
}

function regioHTML(p){
 const lijst=scenesVoor(p.id),sc=sceneVan(p.id);
 const seizoenen=lijst.length>1&&!jaarModus(p.id)&&!waterproef?`<div class="atlas-seizoen" role="group" aria-label="Seizoen">${lijst.map(s=>`<button type="button" data-seizoen="${s.geo.seizoen}" aria-pressed="${s===sc}">${SEIZOENNAAM[s.geo.seizoen]}</button>`).join('')}</div>`:'';
 const andere=LOCATIES.filter(l=>l.id!==p.id);
 return `<a href="#">← Terug naar de wereldkaart</a><p class="atlas-boven">Regionaal onderzoek · ${p.groep} / <span class="atlas-type">${p.type}</span></p><h2>${p.naam}</h2><p class="ol-lead">${p.thema}</p>
 ${sc?`<figure class="atlas-landschap"><div class="atlas-scenekop"><span>${soort('Schematisch')} Getekend landschap</span>${seizoenen}</div>
 <div class="atlas-scenevak"><svg id="regio-scene" viewBox="0 0 1600 900" role="img" aria-labelledby="regio-scene-titel"><title id="regio-scene-titel"></title></svg><p class="atlas-laden" id="regio-laden" role="status">Het landschap wordt getekend…</p></div>
 <figcaption id="regio-onderschrift"></figcaption></figure>
 ${regioImpressie(p.id)}
 ${waterproef&&WATERPROFIELEN[p.id]?'<section id="water-onderzoek" class="water-onderzoek"></section>':''}
 ${!waterproef&&WATERPROFIELEN[p.id]?`<p class="atlas-onderzoeklink"><a href="?onderzoek=regio#regio=${p.id}">Onderzoek dit landschap: verander zelf de variabelen →</a> <span>${soort('Berekend onderwijsmodel')} Regen, verdamping, bodemwater en afvoer over 30 dagen.</span></p>`:''}
 ${waterproef?`<p><a href="index.html?deel=wereld#regio=${p.id}">← Alleen het getekende landschap, zonder model</a></p>`:''}
 ${jaarModus(p.id)&&!waterproef?jaarHTML(p):''}
 ${klimaatdiagramHTML}
 <details class="atlas-regiolagen"><summary>Lagen in het landschap</summary><div id="regio-lagen"></div></details>
 <div class="atlas-grens"><strong>${waterproef?'Het landschap is schematisch. De afzonderlijke waterbalans rekent met onderwijskeuzes; wolken en stroomroutes zijn getekend.':GRENS}</strong></div>
 <h3>Begroeiing</h3><p id="regio-begroeiing"></p>
 <h3>De waterkringloop hier</h3><table class="atlas-processen"><thead><tr><th scope="col">Proces</th><th scope="col">In dit landschap</th></tr></thead><tbody id="regio-processen"></tbody></table><p class="atlas-bron">${soort('Schematisch')} Wat je hier kunt verwachten. Niet berekend.</p>`:''}
 <section id="regio-moleculen" class="mol" aria-label="Watermoleculen"></section>
 <h3>Wat ga je onderzoeken?</h3><p>${p.water}</p><p>${p.wind}</p><p>${p.seizoen}</p><dl><dt>Voorbeeldklimaat</dt><dd>${p.type} · ${p.kenmerken}</dd><dt>Ligging</dt><dd>${Math.abs(p.coord[1]).toLocaleString('nl-NL')}° ${p.coord[1]>0?'N':'Z'}, ${Math.abs(p.coord[0]).toLocaleString('nl-NL')}° ${p.coord[0]>0?'O':'W'}</dd><dt>Klimaatgemiddelde</dt><dd>Circa ${regenTekst(p).toLocaleString('nl-NL')} mm neerslag per jaar, GPCP 1991–2020, cel van 2,5°.</dd></dl>
 <h3>Vergelijk met een andere regio</h3><label class="atlas-vergelijkkeuze">Vergelijk ${p.naam} met <select id="regio-vergelijk"><option value="">Kies een regio</option>${andere.map(l=>`<option value="${l.id}" ${st.vergelijk===l.id?'selected':''}>${l.groep} · ${l.naam}</option>`).join('')}</select></label><div id="regio-vergelijking" aria-live="polite"></div>
 <p>Wil je zelf rekenen aan opstijgende lucht boven een berg? Open het <a href="index.html?proef=landschap&van=wereld&regio=${p.id}">gematigde voorbeeldlandschap</a>. Daar rekent het model wel, maar voor een algemeen voorbeeld, niet voor ${p.naam}.</p>`;
}
function jaarHTML(p){
 const n=NORMALEN[p.id];
 return `<section class="atlas-jaar" aria-labelledby="jaar-titel"><h3 id="jaar-titel">Een jaar sneeuw</h3>
 <p><strong>Voorspel eerst:</strong> in welke maand smelt de sneeuw weg? Speel daarna het jaar af.</p>
 <div class="atlas-jaarbediening"><button type="button" id="jaar-speel" aria-pressed="false">▶ Speel het jaar af</button>
 <label class="atlas-jaarmaand">Maand <input type="range" id="jaar-maand" min="0" max="11" step="1" value="${st.jaar.maand}"> <output id="jaar-maandnaam" for="jaar-maand"></output></label></div>
 <p id="jaar-status" class="atlas-jaarstatus" role="status" aria-live="polite"></p>
 <div id="jaar-grafiek" class="atlas-jaargrafiek"></div>
 <label class="atlas-jaarverschil">Wat als het elke maand <output id="jaar-verschiluit" for="jaar-verschil"></output> is? <input type="range" id="jaar-verschil" min="-4" max="6" step="1" value="${st.jaar.verschil}"></label>
 <p class="atlas-bron">Een gedachte-experiment: elke maand evenveel warmer of kouder. Geen voorspelling van het klimaat. De neerslag blijft gelijk.</p>
 <details><summary>Tabel met alle maanden</summary><div class="atlas-tabelvak"><table class="atlas-processen" id="jaar-tabel"></table></div></details>
 <details><summary>Voor de docent</summary><p>${soort('Klimaatgemiddelde')} Maandtemperatuur en -neerslag: ${n.station}, normalen ${n.periode} (${n.ligging}). ${n.bron}</p><p>${soort('Berekend')} Sneeuwval, regen, smelt en sneeuwvoorraad: graaddagenmodel per maand (Hock 2003). Onder −2 °C valt alle neerslag als sneeuw, boven 4 °C alles als regen, daartussen geleidelijk. Smelt = 3 mm water per graad boven 0 °C per dag. Getoetst aan het station: het model geeft 148 mm sneeuw per jaar, gemeten is 144 mm (neerslag min regen).</p><p>Grenzen: maandstappen, dus alle smelt valt in één maand (in werkelijkheid april–mei). Geen zon, wind of bos. De getoonde twaalf maanden volgen op één aanloopjaar. Bij blijvende kou kan sneeuw blijven toenemen: dit is geen berekend evenwicht. ${soort('Schematisch')} Meerijs: in beeld bij een maandgemiddelde onder 0 °C; in werkelijkheid smelt het ijs op grote meren vaak pas in juni. Het landschap toont alleen óf er sneeuw ligt, niet hoe dik.</p></details></section>`;
}
// Hydrologisch jaar: schuif 0 = oktober.
function toonMaand(p){
 const n=NORMALEN[p.id],r=simuleerJaar(n.temperatuur,n.neerslag,{verschil:st.jaar.verschil}),m=r.maanden[st.jaar.maand];
 const svg=$('#regio-scene');
 if(svg?.dataset.landschap==='klaar')zetJaarstand(svg,{sneeuw:glad(0,30,m.voorraad),ijs:m.temperatuur<0?1:0});
 const naam=m.naam[0].toUpperCase()+m.naam.slice(1);
 $('#jaar-maand').value=st.jaar.maand;$('#jaar-maandnaam').textContent=naam;
 $('#jaar-verschil').value=st.jaar.verschil;
 $('#jaar-verschiluit').textContent=st.jaar.verschil===0?'0 °C warmer':st.jaar.verschil>0?`${st.jaar.verschil} °C warmer`:`${-st.jaar.verschil} °C kouder`;
 const vorm=m.sneeuwval>m.regen*2?'vooral sneeuw':m.regen>m.sneeuwval*2?'vooral regen':'sneeuw en regen';
 $('#jaar-status').innerHTML=`<strong>${naam}</strong> · gemiddeld ${getal(m.temperatuur,1)} °C en ${getal(m.neerslag)} mm neerslag ${soort('Klimaatgemiddelde')}${st.jaar.verschil?' (met je verschil)':''}<br>Er valt ${vorm}. Sneeuwvoorraad: <strong>${getal(m.voorraad)} mm water</strong>. Smelt deze maand: ${getal(m.smelt)} mm ${soort('Berekend')}`;
 const max=Math.max(200,...r.maanden.map(x=>x.voorraad)),B=600,Hh=170,bw=B/12;
 $('#jaar-grafiek').innerHTML=`<svg viewBox="0 0 ${B} ${Hh+44}" role="img" aria-label="Sneeuwvoorraad per maand, van oktober tot september. Hoogste voorraad ${getal(r.samenvatting.piek)} mm water in ${MAANDNAMEN[r.samenvatting.piekMaand]}.">
 ${r.maanden.map((x,i)=>{const h=x.voorraad/max*Hh,hs=x.smelt/max*Hh,huidig=i===st.jaar.maand;return `<g><rect x="${i*bw+6}" y="${Hh-h+8}" width="${bw*.55}" height="${h}" fill="#c9dcef" stroke="#4a6f95" stroke-width="1"/><rect x="${i*bw+6+bw*.55}" y="${Hh-hs+8}" width="${bw*.25}" height="${hs}" fill="#2b6aa6"/>${huidig?`<rect x="${i*bw+2}" y="4" width="${bw-4}" height="${Hh+30}" fill="none" stroke="var(--vak)" stroke-width="3" rx="4"/>`:''}<text x="${i*bw+bw/2}" y="${Hh+30}" text-anchor="middle" font-size="20" fill="#16233b">${x.naam.slice(0,3)}</text></g>`;}).join('')}
 <line x1="0" y1="${Hh+8}" x2="${B}" y2="${Hh+8}" stroke="#55647e"/></svg>
 <p class="atlas-legendaregel"><span><i style="background:#c9dcef;border:1px solid #4a6f95"></i>Sneeuwvoorraad (mm water)</span><span><i style="background:#2b6aa6"></i>Smelt in die maand</span> ${soort('Berekend')}</p>`;
 $('#jaar-tabel').innerHTML=`<thead><tr><th scope="col">Maand</th><th scope="col">Temp. (°C)</th><th scope="col">Neerslag</th><th scope="col">Sneeuwval</th><th scope="col">Smelt</th><th scope="col">Voorraad</th></tr></thead><tbody>${r.maanden.map(x=>`<tr${x===m?' aria-current="true"':''}><th scope="row">${x.naam}</th><td>${getal(x.temperatuur,1)}</td><td>${getal(x.neerslag)}</td><td>${getal(x.sneeuwval)}</td><td>${getal(x.smelt)}</td><td>${getal(x.voorraad)}</td></tr>`).join('')}</tbody><caption>Alle hoeveelheden in mm water. Temperatuur en neerslag: klimaatgemiddelde; de rest: berekend.</caption>`;
}
function koppelJaar(p){
 $('#jaar-maand').oninput=e=>{stopSpeler();st.jaar.maand=+e.target.value;toonMaand(p);};
 $('#jaar-verschil').oninput=e=>{st.jaar.verschil=+e.target.value;toonMaand(p);};
 $('#jaar-speel').onclick=()=>{
  if(speler){stopSpeler();return;}
  const b=$('#jaar-speel');b.setAttribute('aria-pressed','true');b.textContent='❚❚ Pauzeren';
  $('#jaar-status').setAttribute('aria-live','off'); // niet elke maand voorlezen tijdens afspelen
  speler=setInterval(()=>{if(!document.body.contains(b)){stopSpeler();return;}st.jaar.maand=(st.jaar.maand+1)%12;toonMaand(p);bewaar();},1300);
 };
 toonMaand(p);
}
function vulScene(p){
 const sc=sceneVan(p.id);if(!sc)return;
 const svg=$('#regio-scene');
 if(jaarModus(p.id))return vulJaarScene(p);
 $('#regio-scene-titel').textContent=`${sc.didactiek.titel}. ${sc.didactiek.begroeiing.split('. ')[0]}.`;
 $('#regio-onderschrift').textContent=sc.didactiek.afbakening;
 $('#regio-begroeiing').textContent=sc.didactiek.begroeiing;
 $('#regio-processen').innerHTML=Object.entries(PROCESNAMEN).map(([id,naam])=>`<tr><th scope="row">${naam}</th><td>${STATUSTEKST[sc.animatie.processen[id].status]}${molKnop(id)}</td></tr>`).join('');koppelMolKnoppen();
 $('#regio-lagen').innerHTML=aanwezigeLagen(sc).map(l=>`<label class="ol-check"><input type="checkbox" data-regiolaag="${l.id}" ${st.regioLagen[l.id]===false?'':'checked'}> ${l.naam}</label>`).join('');
 document.querySelectorAll('[data-regiolaag]').forEach(c=>c.onchange=()=>{st.regioLagen[c.dataset.regiolaag]=c.checked;zetLagen(svg,st.regioLagen);});
 werkvormRegio();
 document.querySelectorAll('[data-seizoen]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.seizoen===sc.geo.seizoen));
 const laden=$('#regio-laden');laden.hidden=false;laden.textContent='Het landschap wordt getekend…';
 tekenRegio(svg,sc,st.regioLagen).then(klaar=>{if(klaar)laden.hidden=true;}).catch(()=>{laden.hidden=false;laden.textContent='Het landschap kon niet worden getekend. De tekst hieronder blijft beschikbaar.';});
}
function vulJaarScene(p){
 const [zomer,winter]=scenesVoor(p.id),svg=$('#regio-scene');
 $('#regio-scene-titel').textContent=`${p.naam} door het jaar. ${zomer.didactiek.begroeiing.split('. ')[0]}.`;
 $('#regio-onderschrift').textContent='Het zomer- en het winterbeeld vloeien in elkaar over. Of er sneeuw ligt, volgt uit het sneeuwmodel hieronder (berekend). Het landschap zelf is getekend (schematisch).';
 $('#regio-begroeiing').textContent=zomer.didactiek.begroeiing;
 $('#regio-processen').innerHTML=Object.entries(PROCESNAMEN).map(([id,naam])=>`<tr><th scope="row">${naam}</th><td>${STATUSTEKST[zomer.animatie.processen[id].status]}${molKnop(id)}</td></tr>`).join('');koppelMolKnoppen();
 $('#regio-lagen').innerHTML=aanwezigeLagen(zomer).map(l=>`<label class="ol-check"><input type="checkbox" data-regiolaag="${l.id}" ${st.regioLagen[l.id]===false?'':'checked'}> ${l.naam}</label>`).join('');
 document.querySelectorAll('[data-regiolaag]').forEach(c=>c.onchange=()=>{st.regioLagen[c.dataset.regiolaag]=c.checked;zetLagen(svg,st.regioLagen);});
 const laden=$('#regio-laden');laden.hidden=false;laden.textContent='Het landschap wordt getekend…';
 if(!waterproef)koppelJaar(p);
 tekenJaar(svg,zomer,winter,st.regioLagen).then(klaar=>{if(klaar){laden.hidden=true;if(waterproef)toonWaterSneeuw(p);else toonMaand(p);}}).catch(()=>{laden.hidden=false;laden.textContent='Het landschap kon niet worden getekend. De grafiek en de tabel blijven beschikbaar.';});
}
function toonWaterSneeuw(p){
 if(p.id!=='canada'||!st.water[p.id])return;
 const svg=$('#regio-scene');if(svg?.dataset.landschap!=='klaar')return;
 const s=st.water[p.id],r=berekenOnderzoek(p.id,s).gewijzigd.dagen[s.dag-1];
 zetJaarstand(svg,{sneeuw:glad(0,30,r.eind.sneeuw),ijs:r.parameters.temperatuur<0?1:0});
 $('#regio-onderschrift').textContent='Sneeuwdek volgt de dagvoorraad van het onderwijsmodel. Dikte en landschap zijn schematisch. Meerijs volgt alleen temperatuur onder nul, niet een berekende ijsvoorraad.';
}
function vulVergelijking(p){
 waterVergelijking=null;
 const doel=$('#regio-vergelijking'),q=locatie(st.vergelijk);
 if(!q||q.id===p.id){doel.innerHTML='';return;}
 const voor=(r)=>waterproef?(scenesVoor(r.id).find(s=>s.geo.seizoen===herstelOnderzoek(r.id,st.water[r.id]).seizoen)||sceneVan(r.id)):sceneVan(r.id);
 const a=voor(p),b=voor(q);
 const verschil=Object.keys(PROCESNAMEN).filter(id=>a&&b&&a.animatie.processen[id].status!==b.animatie.processen[id].status);
 doel.innerHTML=`${waterproef?'<section id="water-vergelijk-model" class="water-onderzoek"></section>':''}<div class="${waterproef?'water-vergelijkbeelden':'atlas-vergelijk'}">${waterproef?`<figure><svg id="regio-scene-1" viewBox="0 0 1600 900" role="img" aria-label="${a.didactiek.titel}"></svg><figcaption>${a.didactiek.titel} ${soort('Schematisch')}</figcaption></figure>`:''}<figure><svg id="regio-scene-2" viewBox="0 0 1600 900" role="img" aria-label="${b?b.didactiek.titel:q.naam}"></svg><figcaption>${b?b.didactiek.titel:q.naam} ${soort('Schematisch')}</figcaption></figure>
 ${waterproef?'</div><div class="water-vergelijk-tabellen">':''}<table class="atlas-processen"><thead><tr><th scope="col"></th><th scope="col">${p.naam}</th><th scope="col">${q.naam}</th></tr></thead><tbody>
 <tr><th scope="row">Klimaattype ${soort('Klimaatgemiddelde')}</th><td>${p.type}</td><td>${q.type}</td></tr>
 <tr><th scope="row">Neerslag per jaar ${soort('Klimaatgemiddelde')}</th><td>± ${regenTekst(p).toLocaleString('nl-NL')} mm</td><td>± ${regenTekst(q).toLocaleString('nl-NL')} mm</td></tr>
 <tr><th scope="row">Wind</th><td>${p.wind}</td><td>${q.wind}</td></tr>
 <tr><th scope="row">Water</th><td>${p.water}</td><td>${q.water}</td></tr>
 ${verschil.length?`<tr><th scope="rowgroup" colspan="3">Waterkringloop: wat verschilt ${soort('Schematisch')}</th></tr>`:''}${verschil.map(id=>`<tr><th scope="row">${PROCESNAMEN[id]}</th><td>${STATUSTEKST[a.animatie.processen[id].status]}</td><td>${STATUSTEKST[b.animatie.processen[id].status]}</td></tr>`).join('')}
 </tbody></table></div><p class="atlas-bron">Klimaattype: Beck et al. (2018), 1980–2016. Neerslag: GPCP v2.3, 1991–2020, cel van 2,5°; een grof gebiedsgemiddelde, geen meting op die plek. De twee landschappen staan niet op dezelfde schaal.</p>`;
 if(b)tekenRegio($('#regio-scene-2'),b,{}).catch(()=>{});
 if(waterproef){
  if(a)tekenRegio($('#regio-scene-1'),a,{}).catch(()=>{});
  waterVergelijking=koppelWaterVergelijking($('#water-vergelijk-model'),p.id,q.id,{leesLinks:()=>st.water[p.id],leesRechts:()=>st.water[q.id],opslaan:s=>{st.water[q.id]=s;bewaar();},seizoen:s=>{st.seizoen[q.id]=s;vulVergelijking(p);}});
 }
}
function koppelRegio(p){
 stopSpeler();vulScene(p);vulVergelijking(p);
 stopMoleculen?.();moleculen=koppelMoleculen($('#regio-moleculen'),p);stopMoleculen=moleculen.stop;
 if(waterproef&&WATERPROFIELEN[p.id])stopOnderzoek=koppelOnderzoek($('#water-onderzoek'),document.querySelector('.atlas-scenevak'),p.id,st.water[p.id],s=>{st.water[p.id]=s;bewaar();toonWaterSneeuw(p);waterVergelijking?.ververs();},seizoen=>{const ander=sceneVan(p.id)?.geo.seizoen!==seizoen;st.seizoen[p.id]=seizoen;if(!jaarModus(p.id)&&scenesVoor(p.id).length>1&&ander)vulScene(p);if(ander&&st.vergelijk)vulVergelijking(p);},id=>{st.vergelijk=id;st.water[id]=herstelOnderzoek(id);$('#regio-vergelijk').value=id;bewaar();vulVergelijking(p);},id=>({actief:st.vergelijk===id,toestand:st.water[id]}));
 werkvormRegio();
 document.querySelectorAll('[data-seizoen]').forEach(b=>b.onclick=()=>{st.seizoen[p.id]=b.dataset.seizoen;vulScene(p);});
 $('#regio-vergelijk').onchange=e=>{st.vergelijk=e.target.value||null;vulVergelijking(p);};
}

try{
 kaart=maakWereldkaart($('#wereldkaart'),{onSelect:selecteer});
 $('#locatiekeuzes').innerHTML=LOCATIES.map(p=>`<button data-kies-locatie="${p.id}" aria-pressed="false">${p.groep} · ${p.naam}</button>`).join('');
 document.querySelectorAll('[data-kies-locatie]').forEach(b=>b.onclick=()=>selecteer(b.dataset.kiesLocatie));
 document.querySelectorAll('[data-layer]').forEach(b=>b.onchange=()=>{st.lagen[b.dataset.layer]=b.checked;kaart.laag(b.dataset.layer,b.checked);bol?.laag(b.dataset.layer,b.checked);legenda();});
 document.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>actief().actie(b.dataset.map));
 for(const gastheer of ['#wereldkaart','#wereldbol'])$(gastheer).addEventListener('kaartzoom',e=>{if($(gastheer).hidden)return;$('#zoom-status').textContent=e.detail<=1.01?'Wereldbeeld':`${e.detail.toFixed(1).replace('.',',')}× ingezoomd`;});
 // Tabs staan in de gedeelde kop (lab.mjs). Oefenen gebruikt de kaart: vanaf een regiopagina terug naar de kaart.
 opWerkvorm(t=>{st.tab=t;leerinhoud();if(t==='oefenen'&&!waterproef&&$('#wereld-route').hidden)location.hash='';bewaar();});
 for(const k of Object.keys(st.lagen)){document.querySelector(`[data-layer="${k}"]`).checked=st.lagen[k];kaart.laag(k,st.lagen[k]);}
 document.querySelectorAll('[data-beeld]').forEach(k=>k.onclick=()=>zetBeeld(k.dataset.beeld));
 selecteer(st.gekozen);legenda();leerinhoud();route();if(st.beeld==='3d'){st.beeld='2d';zetBeeld('3d');}window.addEventListener('hashchange',()=>{route();bewaar();});
 // Microtaak bewaart nadat de specifieke bedieningshandler zijn toestand heeft bijgewerkt.
 for(const event of ['click','change','keydown'])document.querySelector('main').addEventListener(event,()=>queueMicrotask(bewaar));
 $('#data-status').textContent='Alle geografische gegevens staan lokaal. Geen live weerdata en geen leerlinggegevens naar een server.';
}catch(e){$('#wereldkaart').innerHTML='<p class="atlas-fout" role="alert">De wereldkaart kon niet worden geladen. Vernieuw de pagina om het opnieuw te proberen.</p>';console.error(e);}
