import { categorieen, statussen, si, getal, macht, wetenschappelijk, alsDiameter } from './metingen.js';
import { detailbeeldenVoor, detailAtlas } from './detailbeelden.js';
import { alleDetailbeeldenVoor, heeftDetailtype } from './objectbeelden.js';
import { maakWerkvormen, bekend } from './werkvormen.js';
import { HULP } from './uitleghulp.js';
import { koppeling } from './koppeling.js';

const $ = selector => document.querySelector(selector);
const detail = $('#detail');
const chooser = $('#chooser');
let selectedId = null, infoTrigger = null, tab = 'vrij';
let visibleItems = [], objects = [], byId = new Map(), favorites = new Set(), comparison = [];

// De zoomapp Van atoom tot heelal draait in het iframe (?lab) en geeft window.zoomwereld vrij.
const kader = $('#zoomapp');
const zoomapp = await new Promise((klaar,mis) => {
  const begin = performance.now();
  (function kijk() {
    let app = null;
    try { app = kader.contentWindow.zoomwereld; } catch { /* nog niet geladen */ }
    if (app) klaar(app);
    else if (performance.now()-begin > 30000) mis(new Error('De zoomapp kon niet laden.'));
    else setTimeout(kijk,60);
  })();
});

const opt = (value, label) => new Option(label, value);
const fold = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const measure = meter => [si(meter), wetenschappelijk(meter) + ' m'].filter(Boolean).join(' · ');
const rangeLabel = o => o.bereik || 'Afgeronde referentiewaarde';

// Een maat uit de catalogus in beeld: het voorwerp zelf als de zoomapp dat heeft, anders een maatstreep.
function focusObject(o) {
  const voorwerp = zoomapp.byId[koppeling[o.id]];
  if (voorwerp) zoomapp.kies(voorwerp,true);
  else zoomapp.maatstreep({n:o.naam,m:o.meter});
}

/* ---------- macht van 10: de knoppen en het zoombeeld lopen gelijk ---------- */
let huidig = 1;
function voluit(p) {
  if (p >= 0 && p <= 12) return (10**p).toLocaleString('nl-NL').replace(/\./g,'\u00a0')+' m';
  if (p < 0 && p >= -12) return '0,'+'0'.repeat(-p-1)+'1 m';
  return p > 0 ? 'Een 1 met '+p+' nullen, in meter' : 'Een 1 op plaats '+(-p)+' achter de komma, in meter';
}
function toonMacht(p) {
  huidig = p;
  $('#macht-groot').textContent = macht(p)+' m';
  $('#macht-voluit').textContent = voluit(p);
  $('#macht-woord').textContent = p >= -15 ? 'Dat is ongeveer '+zoomapp.mens(10**p,2)+'.' : '';
  $('#macht-kleiner').disabled = p <= -35;
  $('#macht-groter').disabled = p >= 27;
}
$('#macht-kleiner').onclick = () => zoomapp.breedte(huidig-1);
$('#macht-groter').onclick = () => zoomapp.breedte(huidig+1);

function link(href, text) {
 const a = document.createElement('a');
 a.href = href;
 a.textContent = text;
 a.target = '_blank';
 a.rel = 'noopener';
 return a;
}
const soortBeeld = {
 'model/diagram': 'Model of diagram',
 'microscopie': 'Microscoopbeeld',
 'ruimtefoto': 'Ruimtefoto',
 'waarneming met beperkte resolutie': 'Waarneming met weinig details',
 'foto': 'Foto',
 'illustratie': 'Illustratie',
 'artistieke impressie': 'Artistieke impressie'
};

// Beeldmateriaal in de informatiekaart heeft geen invloed op de maatstreep of zoom.
function voegDetailbeeldToe(container, asset, hoofdbeeld = false) {
 const figure = document.createElement('figure');
 const photo = document.createElement('img');
 const caption = document.createElement('figcaption');
 const badge = document.createElement('strong');
 badge.className = 'beeldtype';
 badge.textContent = (soortBeeld[asset.type] || 'Waarneming') + ' · niet op schaal';
 photo.alt = asset.alt;
 photo.width = asset.breedte;
 photo.height = asset.hoogte;
 photo.decoding = 'async';
 photo.loading = hoofdbeeld ? 'eager' : 'lazy';
 let teruggevallen = false;
 photo.addEventListener('error',()=>{
   if(asset.fallback && !teruggevallen) {
     teruggevallen = true;
     if(typeof asset.fallback==='string') photo.src=asset.fallback;
     else {
       const vervanging = document.createElement('div');
       container.insertBefore(vervanging,figure);
       figure.remove();
       voegDetailbeeldToe(vervanging,asset.fallback,hoofdbeeld);
     }
     return;
   }
   photo.hidden = true;
   const melding = document.createElement('p');
   melding.textContent = 'Afbeelding kon niet laden. Bekijk de oorspronkelijke bron.';
   figure.insertBefore(melding,caption);
 },{once:!asset.fallback || typeof asset.fallback!=='string'});
 photo.src = asset.bestand;
 caption.append(badge);
 if(!asset.ingebouwd && asset.maker) {
   const naamsvermelding = document.createElement('p');
   naamsvermelding.className = 'beeldmaker';
   naamsvermelding.append(link(asset.bron,asset.maker));
   if(asset.licentie) naamsvermelding.append(' · ',asset.licentie_url ? link(asset.licentie_url,asset.licentie) : asset.licentie);
   caption.append(naamsvermelding);
 }
 if(asset.ingebouwd) {
   const openGroot = document.createElement('button');
   openGroot.type='button';
   openGroot.className='beeldvergroten btn sec';
   openGroot.textContent='Vergroot model';
   openGroot.addEventListener('click',()=>{
     const kijk=$('#beeldvergroting');
     const groot=photo.cloneNode(false);
     groot.loading='eager';
     const toelichting=document.createElement('p');
     toelichting.textContent=asset.aandachtspunt;
     $('#beeldvergroting-inhoud').replaceChildren(groot,toelichting);
     kijk.showModal();
   });
   caption.append(openGroot);
 }
 const uitklap = document.createElement('details');
 const samenvatting = document.createElement('summary');
 samenvatting.textContent = 'Bij dit beeld: toelichting en bron';
 uitklap.append(samenvatting);
 const beschrijving = document.createElement('p');
 beschrijving.textContent = asset.alt;
 uitklap.append(beschrijving);
 const note = asset.leerlingToelichting ?? asset.aandachtspunt;
 if(note) {
   const uitleg = document.createElement('p');
   uitleg.textContent = note;
   uitklap.append(uitleg);
 }
 const credits = document.createElement('p');
 credits.className = 'small';
 if(asset.ingebouwd) credits.append('Illustratie: Oefenlab. Bron voor de maat: ',link(asset.bron,asset.bronNaam));
 else {
   credits.append(link(asset.bron,asset.maker + ' · ' + asset.titel_bron));
   if(asset.licentie) credits.append(' · ',asset.licentie_url ? link(asset.licentie_url,asset.licentie) : asset.licentie);
   if(asset.bewerking) credits.append(' · '+asset.bewerking);
 }
 uitklap.append(credits);
 if(!asset.ingebouwd) uitklap.append(link(asset.bestand,'Bekijk de grote afbeelding'));
 caption.append(uitklap);
 figure.append(photo,caption);
 container.append(figure);
}

function show(o,trigger) {
 $('#name').textContent = o.naam;
 $('#measure').textContent = statussen[o.meetstatus] + ' · ' + o.maat + ' · ' + measure(o.meter) + ' (' + rangeLabel(o) + ')';
 $('#description').textContent = o.toelichting;
 const source = $('#source');
 [source.textContent,source.href] = o.bron;
 const photos = $('#objectfoto');
 const vervolg = $('#aanvullende-fotos');
 photos.replaceChildren();
 vervolg.replaceChildren();
 const extra = detailbeeldenVoor(o.id);
 const beeldlijst = alleDetailbeeldenVoor(o,extra,$('#beeldsoort').value);
 if(beeldlijst.length) {
   voegDetailbeeldToe(photos,beeldlijst[0],true);
   for (const beeld of beeldlijst.slice(1)) {
     const meer = document.createElement('details');
     const summary = document.createElement('summary');
     summary.textContent = 'Bekijk nog een afbeelding: ' + (soortBeeld[beeld.type] || 'Waarneming');
     meer.append(summary);
     voegDetailbeeldToe(meer,beeld);
     vervolg.append(meer);
   }
 }
 $('#favoriet').setAttribute('aria-pressed',String(favorites.has(o.id)));
 infoTrigger = trigger;
 detail.hidden = false;

 if (trigger === chooser || trigger === $('#bekijk-beelden')) {
   const r=detail.getBoundingClientRect();
   const breed=matchMedia('(min-width: 700px)').matches;
   const zichtbareKern=breed?230:280;
   if(r.top<0 || r.top+zichtbareKern>window.innerHeight) detail.scrollIntoView({block:'start'});
 }
}
function hideInfo(restoreFocus = true) {
 if (detail.hidden) return;
 detail.hidden = true;
 $('#objectfoto').replaceChildren();
 $('#aanvullende-fotos').replaceChildren();
 if (restoreFocus) (infoTrigger?.isConnected ? infoTrigger : chooser).focus({preventScroll:true});
 infoTrigger = null;
}

function filter() {
 const query = fold($('#zoek').value).trim().split(/\s+/);
 const category = $('#categorie').value;
 const kind = $('#meetstatus').value;
 const beeldsoort = $('#beeldsoort').value;
 const onlyFavorite = $('#alleen-favorieten').checked;
 const onlyImage = $('#alleen-beelden').checked;
 // Standaard alleen bekende dingen; met een zoekterm of een filter zoek je in alle maten.
 const onlyKnown = !onlyImage && $('#selectie').value === 'bekend' && !query.join('') && !category && !kind && !beeldsoort && !onlyFavorite;
 const heeftBeeld = o => heeftDetailtype(o,'');
 visibleItems = objects.filter(o => (!category || o.categorie===category) && (!kind || o.meetstatus===kind) &&
   (!beeldsoort || heeftDetailtype(o,beeldsoort)) && (!onlyFavorite || favorites.has(o.id)) && (!onlyImage || heeftBeeld(o)) && (!onlyKnown || bekend.includes(o.id)) && query.every(term => o.zoektekst.includes(term)));
 chooser.replaceChildren(opt('','Kies een object…'),...visibleItems.map(o=>opt(o.id,o.naam)));
 chooser.disabled = !visibleItems.length;
 if (visibleItems.some(o=>o.id===selectedId)) chooser.value = selectedId;
 else if (selectedId) {
   const focusInDetail = detail.contains(document.activeElement);
   selectedId = null;
   hideInfo(false);
   if (focusInDetail) (chooser.disabled ? $('#zoek') : chooser).focus();
 }
 $('#gevonden').textContent = visibleItems.length+' van '+objects.length+' resultaten · '+visibleItems.filter(heeftBeeld).length+' met beeld';
}
function selectObject(id, trigger) {
 const o = byId.get(id);
 if (!o) return;
 selectedId = id;
 focusObject(o);
 show(o,trigger);
}
function displayComparison() {
 const panel = $('#vergelijking');
 panel.hidden = !comparison.length;
 const list = $('#vergelijk-inhoud');
 list.replaceChildren();
 const max = Math.max(...comparison.map(o=>o.meter));
 for (const o of comparison) {
   const p = document.createElement('p');
   const line = document.createElement('hr');
   p.textContent = o.naam+' · '+o.maat+' · '+measure(o.meter);
   line.className = 'vergelijk-maat';
   line.style.width = 100*o.meter/max+'%';
   line.setAttribute('aria-hidden','true');
   list.append(p,line);
 }
 const result = document.createElement('p');
 if (comparison.length === 2) {
   const [a,b] = [...comparison].sort((a,b)=>a.meter-b.meter);
   result.textContent = 'De grotere maat is '+wetenschappelijk(b.meter/a.meter,3)+' keer de kleinere maat.'
     + (a.maat===b.maat ? '' : ' De twee meetdefinities verschillen.');
 } else result.textContent = 'Kies nog een object. De balken gebruiken straks dezelfde schaal.';
 list.append(result);
}

// Filters, kaart en vergelijking
const atlasLink = $('#planetoiden-atlas');
atlasLink.href = detailAtlas.bestand;
$('#planetoiden-bron').replaceChildren(link(detailAtlas.bron,detailAtlas.maker),
  ' · ',link(detailAtlas.licentie_url,detailAtlas.licentie),' · '+detailAtlas.bewerking);
$('#zoek').oninput = filter;
$('#zoek').onkeydown = event => {
 if (event.key === 'Enter' && visibleItems.length) {
   event.preventDefault();
   const id = visibleItems[0].id;
   chooser.value = id;
   selectObject(id,$('#zoek'));
   $('#name').tabIndex=-1;
   $('#name').focus({preventScroll:true});
   detail.scrollIntoView({block:'start'});
 }
};
for (const selector of ['#selectie','#categorie','#meetstatus','#alleen-favorieten','#alleen-beelden']) $(selector).onchange = filter;
$('#beeldsoort').onchange = () => {
 filter();
 if(selectedId && !detail.hidden) show(byId.get(selectedId),$('#beeldsoort'));
};
chooser.onchange = () => selectObject(chooser.value,chooser);
$('#beeldvergroting').addEventListener('close',()=>$('#beeldvergroting-inhoud').replaceChildren());
const beeldknop = $('#bekijk-beelden');
beeldknop.onclick = () => {
 $('#zoek').value = '';
 $('#categorie').value = '';
 $('#meetstatus').value = '';
 $('#beeldsoort').value = '';
 $('#alleen-favorieten').checked = false;
 $('#alleen-beelden').checked = true;
 filter();
 const first = visibleItems.find(o => o.id === 'mars') || visibleItems.find(o => detailbeeldenVoor(o.id).length);
 if (first) {
   chooser.value = first.id;
   selectObject(first.id,$('#bekijk-beelden'));
   $('#name').tabIndex=-1;
   $('#name').focus({preventScroll:true});
 }
};
$('#close').onclick = () => hideInfo();
$('#favoriet').onclick = () => {
 if (favorites.has(selectedId)) favorites.delete(selectedId);
 else favorites.add(selectedId);
 try { localStorage.setItem('schaallab_favorieten',JSON.stringify([...favorites])); } catch {}
 $('#favoriet').setAttribute('aria-pressed',String(favorites.has(selectedId)));
 filter();
};
$('#vergelijk').onclick = () => {
 const current = byId.get(selectedId);
 if (!comparison.includes(current)) comparison = [...comparison.slice(-1),current];
 displayComparison();
};
$('#wis-vergelijking').onclick = () => {
 comparison = [];
 displayComparison();
 (detail.hidden ? chooser : $('#vergelijk')).focus();
};
$('#opnieuw-in-beeld').onclick = () => {
 focusObject(byId.get(selectedId));
 $('#viewer').scrollIntoView({block:'nearest'});
};

document.addEventListener('keydown', event => {
 if (event.key==='Escape' && tab==='vrij' && !$('#beeldvergroting').open) hideInfo();
});

// Een klik in het zoombeeld: in Vrij proberen een kaartje, in Oefenen mogelijk het antwoord.
let werkvormen = null, hervatUitleg = null;
function toonVoorwerp(o) {
 $('#voorwerp').hidden = !o;
 if (!o) return;
 $('#voorwerp-naam').textContent = o.n;
 $('#voorwerp-maat').textContent = [zoomapp.mens(o.m),zoomapp.wet(o.m)].filter(Boolean).join(' = ');
 $('#voorwerp-tekst').textContent = o.t;
}
zoomapp.haak.macht = toonMacht;
zoomapp.haak.kies = (o,gestuurd) => {
 if (tab==='vrij') toonVoorwerp(o);
 else if (tab==='oefenen' && o && !gestuurd) werkvormen?.klik(o);
};

try {
 const response = await fetch('catalogus.json');
 if (!response.ok) throw new Error('Catalogus niet beschikbaar');
 objects = (await response.json()).map(alsDiameter).sort((a,b)=>a.meter-b.meter);
} catch {
 $('#gevonden').textContent = 'De catalogus kon niet laden. Herlaad deze pagina om opnieuw te proberen.';
}
if (objects.length) {
 const aantalDetailobjecten = objects.filter(o => heeftDetailtype(o,'')).length;
 beeldknop.textContent = 'Bekijk foto’s en modellen (' + aantalDetailobjecten + ' objecten)';
 beeldknop.hidden = false;

 byId = new Map(objects.map(o=>[o.id,o]));
 for (const o of objects) o.zoektekst = fold([o.naam,o.maat,categorieen[o.categorie],si(o.meter)].join(' '));
 try {
   const saved = JSON.parse(localStorage.getItem('schaallab_favorieten') || '[]');
   if (Array.isArray(saved)) favorites = new Set(saved.filter(id=>byId.has(id)));
 } catch {}
 for (const [id,label] of Object.entries(categorieen)) $('#categorie').add(opt(id,label));
 for (const [id,label] of Object.entries(statussen)) $('#meetstatus').add(opt(id,label));
 filter();
 werkvormen = maakWerkvormen(byId, focusObject, zoomapp, HULP);
 const tabs = [...document.querySelectorAll('[role=tab]')];
 let vrijeSchaal = zoomapp.doel;
 function open(id, focus = false) {
   if (id === tab) return;
   if (tab === 'vrij') vrijeSchaal = zoomapp.doel;
   tab = id;
   for (const button of tabs) {
     const active = button.getAttribute('aria-controls')===id;
     button.setAttribute('aria-selected',String(active));
     button.tabIndex = active ? 0 : -1;
     document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
     if (active && focus) button.focus();
   }
   zoomapp.maatstreep(null);
   if (id === 'vrij') { zoomapp.toets(false); zoomapp.kies(null); zoomapp.naar(vrijeSchaal); }
   werkvormen.open(id);
 }
 for (const [i,button] of tabs.entries()) {
   button.onclick = () => open(button.getAttribute('aria-controls'));
   button.onkeydown = event => {
     if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
     event.preventDefault();
     const index = event.key==='Home' ? 0 : event.key==='End' ? tabs.length-1 :
       (i+(event.key==='ArrowRight' ? 1 : -1)+tabs.length)%tabs.length;
     open(tabs[index].getAttribute('aria-controls'),true);
   };
 }
 hervatUitleg = () => { const terug = UitlegHulp.hervat(); if (terug && werkvormen.hervat(terug)) open('uitleg'); };
}
zoomapp.breedte(1);
toonMacht(1);
hervatUitleg?.();
