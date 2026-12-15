import { categorieen, statussen, pixels, begrens, pinchExponent, si, getal, macht, wetenschappelijk, alsDiameter } from './metingen.js';
import { beelden, schaalRasterbeelden, schaalModelVoor } from './beelden.js';
import { detailbeeldenVoor, detailAtlas } from './detailbeelden.js';
import { alleDetailbeeldenVoor, heeftDetailtype } from './objectbeelden.js';
import { maakWerkvormen, bekend } from './werkvormen.js';

const $ = selector => document.querySelector(selector);
const stage = $('#stage');
const zoom = $('#zoom');
const detail = $('#detail');
const chooser = $('#chooser');
const close = $('#close');
const status = $('#status');
const scale = $('#scale');
const scaleValue = scale.appendChild(document.createTextNode(''));
const scene = $('#scene');
const textMetrics = document.createElement('canvas').getContext('2d');
textMetrics.font = '14px "Atkinson Hyperlegible", sans-serif';
const fullscreen = $('#fullscreen');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (value,min,max) => Math.max(min, Math.min(max,value));
const imageCache = new Map();
const schaalAssets = new Map();
function schaalAsset(o){
 if(!schaalAssets.has(o.id)){
   const beeld=Object.hasOwn(beelden,o.id)?beelden[o.id]:null;
   schaalAssets.set(o.id,schaalRasterbeelden[o.id]||(beeld&&!beeld.foto?beeld:schaalModelVoor(o)));
 }
 return schaalAssets.get(o.id);
}
const maxImages = 24;
const maxVisible = 20;
const buttons = new Map();
const labelWidths = new Map();
const shown = new Map();
const rules = new Map();
let center = Number(zoom.value), target = center;
let selectedId = null, cameraAnchorId = null, infoTrigger = null, anchor = null;
let pending = false, candidates = [], layoutWidth = 0, layoutHeight = 0, tab = 'vrij';
let viewportWidth = stage.clientWidth, viewportHeight = stage.clientHeight;
let visibleItems = [], objects = [], byId = new Map(), favorites = new Set(), comparison = [];

const opt = (value, label) => new Option(label, value);
const fold = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const measure = meter => [si(meter), wetenschappelijk(meter) + ' m'].filter(Boolean).join(' · ');
const currentList = () => tab === 'vrij' ? visibleItems : objects;
const rangeLabel = o => o.bereik || 'Afgeronde referentiewaarde';

function imageFor(o){
 const asset=schaalAsset(o);
 if(!asset)return null;
 let entry=imageCache.get(o.id);
 if(!entry){
   const img=new Image();
   img.alt='';
   entry={img,state:'loading',fallbackUsed:false};
   const finish=state=>{
     entry.state=state;
     if(selectedId===o.id&&!detail.hidden)updateCredit(o);
     render();
   };
   img.decoding='async';
   img.onload=()=>finish('ready');
   img.onerror=()=>{
     if(!entry.fallbackUsed&&asset.fallback){
       entry.fallbackUsed=true;
       img.src=asset.fallback;
       return;
     }
     finish('error');
   };
   img.src=asset.src;
 }
 // Map-volgorde geeft het minst recent gebruikte beeld als eerste.
 imageCache.delete(o.id);
 imageCache.set(o.id,entry);
 if (imageCache.size>maxImages) {
   const victim=imageCache.keys().next().value;
   imageCache.get(victim).img.remove();
   imageCache.delete(victim);
 }
 return entry.state==='ready'?entry.img:null;
}

function render(){
 if(pending)return;
 pending=true;
 requestAnimationFrame(draw);
}
function updateCandidates(w,h){
 if(w===layoutWidth&&h===layoutHeight)return;
 layoutWidth=w;
 layoutHeight=h;
 candidates=[];
 for(let row=0;row<14;row++){
   for(let col=0;col<18;col++){
     const x=(col+.5)*w/18, y=(row+.5)*h/14;
     candidates.push({x,y,score:Math.hypot(x-w/2,y-(h-60)/2)});
   }
 }
 candidates.sort((a,b)=>a.score-b.score);
}
function place(o,size,w,h,occupied){
 if(!labelWidths.has(o.id))labelWidths.set(o.id,Math.ceil(textMetrics.measureText(o.naam).width)+14);
 const width=Math.min(w-24, Math.max(44,labelWidths.get(o.id)+8));
 const asset=schaalAsset(o);
 const entry=imageCache.get(o.id);
 const illustrated=asset&&!asset.foto&&entry?.state!=='error';
 const upright=illustrated ? asset.as==='hoogte' : /hoogte|waterdiepte/.test(o.maat);
 const ratio=entry?.state==='ready' ? entry.img.naturalWidth/entry.img.naturalHeight : asset?.verhouding||1;
 // Draai een hoogtebeeld alleen als het rechtop niet past; de maat blijft exact.
 const rotated=Boolean(upright&&illustrated&&size>h-68);
 const vertical=upright&&!rotated;
 const fraction=entry?.fallbackUsed?1:asset?.asFractie||1;
 const imageWidth=illustrated?(upright?size*ratio:size/fraction):0;
 const meetBegin=entry?.fallbackUsed?0:(asset?.asBegin||0)*imageWidth;
 const imageHeight=illustrated?(upright?size:imageWidth/ratio):0;
 const shapeWidth=illustrated?(rotated?imageHeight:imageWidth):vertical?14:size;
 const height=illustrated?(rotated?imageWidth:imageHeight):vertical?size:14;
 const radius=shapeWidth/2, halfHeight=height/2;
 const halfWidth=4+Math.max(radius+(vertical&&illustrated?12:0),width/2);
 const edge=8;
 const labelRoom=60;
 const xMin=halfWidth+4, xMax=w-xMin;
 const yMin=edge+halfHeight, yMax=h-halfHeight-56;
 if(xMin>xMax||height+labelRoom+edge>h)return null;
 const selected=o.id===cameraAnchorId;
 const positions=selected
   ? [{
     x:clamp(anchor?anchor.x*w:w/2,xMin,xMax),
     y:clamp(anchor?anchor.y*h:(h-labelRoom)/2,yMin,h-labelRoom-halfHeight)
   }]
   : candidates;
 // Maak alleen geometrieobjecten voor een kandidaat die daadwerkelijk past.
 candidate: for(const {x,y} of positions){
   if(x<xMin||x>xMax||y<yMin||y>yMax)continue;
   const left=x-halfWidth, right=x+halfWidth, top=y-halfHeight-4, bottom=y+halfHeight+52;
   for(const {bounds} of occupied){
     if(left<bounds.right&&right>bounds.left&&top<bounds.bottom&&bottom>bounds.top)continue candidate;
   }
   return {
     o,x,y,size,height,vertical,rotated,imageWidth,meetBegin,
     shape:{left:x-radius,right:x+radius,top:y-halfHeight,bottom:y+halfHeight},
     label:{left:x-width/2,top:y+halfHeight+4,width},
     bounds:{left,right,top,bottom}
   };
 }
 return null;
}
function updateButton(p){
 const {o,label}=p;
 let button=buttons.get(o.id);
 if(!button){
   button=document.createElement('button');
   button.type='button';
   button.className='item';
   button.dataset.objectId=o.id;
   button.setAttribute('aria-label',o.naam+', toon informatie');
   button.setAttribute('aria-controls','detail');
   const text=document.createElement('span');
   text.textContent=o.naam;
   button.append(text);
   button.onclick=()=>{
     selectedId=o.id;
     if(visibleItems.includes(o)) chooser.value=o.id;
     cameraAnchorId=o.id;
     const current=shown.get(o.id);
     anchor=current ? {x:current.x/layoutWidth,y:current.y/layoutHeight} : null;
     if (tab === 'vrij') show(o,button);
     else focusObject(o);
   };
   buttons.set(o.id,button);
   stage.append(button);
 }
 if (button.style.width!==label.width+'px') button.style.width=label.width+'px';
 button.style.transform='translate('+Math.round(label.left)+'px,'+Math.round(label.top)+'px)';
 if(o.id===selectedId)button.setAttribute('aria-current','true');
 else button.removeAttribute('aria-current');
 button.setAttribute('aria-expanded',String(tab==='vrij'&&!detail.hidden&&o.id===selectedId));
}
function drawShape(p) {
 const {o,x,y,size,shape,vertical,rotated,imageWidth,meetBegin} = p;
 const img = imageFor(o);
 if (img) {
   const layerWidth=Math.min(320,img.naturalWidth);
   if (!img.isConnected) {
     img.width=layerWidth;
     img.style.height=(layerWidth*img.naturalHeight/img.naturalWidth)+'px';
     scene.prepend(img);
   }
   img.dataset.schaalbeeld=o.id;
   const factor=imageWidth/layerWidth;
   img.style.transform='translate('+(rotated?shape.right:shape.left)+'px,'+shape.top+'px) '+(rotated?'rotate(90deg) ':'')+'scale('+factor+')';
 }
 let line=rules.get(o.id);
 if (!line) {
   line=document.createElement('div');
   line.className=vertical?'maatstreep verticaal':'maatstreep';
   rules.set(o.id,line);
   scene.append(line);
 }
 line.dataset.objectMaat=o.id;
 line.classList.toggle('verticaal',vertical);
 line.style[vertical?'width':'height']='';
 line.classList.toggle('gekozen',o.id===selectedId);
 line.style[vertical?'height':'width']=size+'px';
 const left=vertical ? img ? shape.right+3 : x-5 : shape.left+(img?meetBegin:0);
 const top=vertical ? shape.top : img ? shape.bottom-2 : y-5;
 line.style.transform='translate('+left+'px,'+top+'px)';
}

function draw() {
 pending = false;
 const w = viewportWidth, h = viewportHeight;
 if (!w || !h || !objects.length) return;
 if (Math.abs(target-center) < .003) center = target;
 else center += (target-center)*.26;
 updateCandidates(w,h);
 const meter = 10 ** center;
 const scaleText = measure(meter);
 if (scaleValue.data !== scaleText) {
   scaleValue.data = scaleText;
   zoom.setAttribute('aria-valuetext', scaleText.replace(' · ', ', ') + ' per schaalbalk');
 }
 if (Math.abs(Number(zoom.value)-target)>.00501) zoom.value = target;

 const visible = currentList().map(o => ({o,size:pixels(o.meter,center)}))
   .filter(p => p.size >= 3 && p.size <= Math.max(w-22,h-68))
   .sort((a,b) => Number(b.o.id===cameraAnchorId)-Number(a.o.id===cameraAnchorId) || b.size-a.size);
 const placements = [];
 for (const {o,size} of visible) {
   if (placements.length >= maxVisible) break;
   const placement = place(o,size,w,h,placements);
   if (placement) placements.push(placement);
 }
 shown.clear();
 for (const p of placements) shown.set(p.o.id,p);
 for (const [id,button] of buttons) {
   if (shown.has(id)) continue;
   if (document.activeElement===button) stage.focus({preventScroll:true});
   button.remove();
   buttons.delete(id);
   rules.get(id)?.remove();
   rules.delete(id);
   imageCache.get(id)?.img.remove();
 }
 for (const p of placements) {
   drawShape(p);
   updateButton(p);
 }
 const leeg = center < -18 && !placements.length ? ' Hier staan nog geen gemeten objectmaten in de catalogus.' : '';
 const gedraaid = placements.some(p=>p.rotated) ? ' Hoge beelden zijn waar nodig gedraaid om te passen.' : '';
 const message = (selectedId && !shown.has(selectedId) && tab === 'vrij' ? 'Gekozen object buiten beeld. ' : '') +
   (placements.length ? placements.length + ' maten in beeld. ' : 'Geen passende maat in beeld. ') +
   'De balk is 100 px. Tussenruimtes zijn vrij gekozen.' + gedraaid + leeg;
 if (status.firstChild.data !== message) status.firstChild.data = message;
 if (target !== center) render();
}

function set(value, direct = false) {
 target = begrens(Number(value));
 if (direct || reduceMotion.matches) center = target;
 render();
}

function focusObject(o, direct = false) {
 cameraAnchorId = o.id;
 anchor = null;
 const size = Math.min(160, stage.clientWidth-30, stage.clientHeight-85);
 set(Math.log10(100*o.meter/Math.max(32,size)),direct);
}

function pinAt(clientX,clientY) {
 const rect = stage.getBoundingClientRect();
 const x = clientX - rect.left, y = clientY - rect.top;
 const p = [...shown.values()].find(({bounds}) => x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom);
 if (!p) return;
 cameraAnchorId = p.o.id;
 anchor = {x:p.x/rect.width,y:p.y/rect.height};
}

function link(href, text) {
 const a = document.createElement('a');
 a.href = href;
 a.textContent = text;
 a.target = '_blank';
 a.rel = 'noopener';
 return a;
}
function updateCredit(o) {
 const asset = schaalAsset(o);
 const entry = imageCache.get(o.id);
 const credit = $('#credit');
 if (!asset || asset.foto || entry?.state === 'error') {
   credit.textContent = 'Zoombeeld: maatstreep op schaal.';
   return;
 }
 if (asset.schema) {
   credit.textContent = 'Zoombeeld: '+asset.alt+'. Dit is een schaalmodel, geen foto.';
   return;
 }
 if (entry?.fallbackUsed) {
   credit.textContent = asset.fallbackSchema ? 'Zoombeeld: schematisch schaalmodel van Oefenlab.' : 'Zoombeeld: oorspronkelijke schematische SVG van Oefenlab.';
   return;
 }
 credit.replaceChildren('Zoombeeld: ',link(asset.bron,asset.credit));
 if(asset.licentieUrl) credit.append(' · ',link(asset.licentieUrl,'licentie'));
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
 updateCredit(o);
 $('#favoriet').setAttribute('aria-pressed',String(favorites.has(o.id)));
 infoTrigger = trigger;
 detail.hidden = false;

 if (trigger.closest('#stage') || trigger === chooser || trigger === $('#bekijk-beelden')) {
   const r=detail.getBoundingClientRect();
   const breed=matchMedia('(min-width: 700px)').matches;
   const zichtbareKern=breed?230:280;
   if(r.top<0 || r.top+zichtbareKern>window.innerHeight) detail.scrollIntoView({block:'start'});
 }
 render();
}
function hideInfo(restoreFocus = true) {
 if (detail.hidden) return;
 detail.hidden = true;
 $('#objectfoto').replaceChildren();
 $('#aanvullende-fotos').replaceChildren();
 if (restoreFocus) (infoTrigger?.isConnected ? infoTrigger : chooser).focus({preventScroll:true});
 infoTrigger = null;
 render();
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
 render();
}
function selectObject(id, trigger) {
 const o = byId.get(id);
 if (!o) return;
 selectedId = id;
 focusObject(o, true);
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
close.onclick = () => hideInfo();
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
 stage.focus({preventScroll:true});
 $('#viewer').scrollIntoView({block:'nearest'});
};

$('#minus').onclick = () => set(target+1);
$('#plus').onclick = () => set(target-1);
zoom.oninput = () => set(zoom.value);
stage.addEventListener('wheel', event => {
 event.preventDefault();
 pinAt(event.clientX,event.clientY);
 const factor = event.deltaMode === 1 ? .045 : event.deltaMode === 2 ? .7 : .0025;
 set(target+clamp(event.deltaY*factor,-.8,.8));
},{passive:false});

const pointers = new Map();
let gesture = null;
const distance = () => {
 const [a,b] = pointers.values();
 return Math.hypot(a.x-b.x,a.y-b.y);
};
let knijpKlik = false;
stage.addEventListener('pointerdown', event => {
 // Een vinger op een objectlabel telt mee voor knijpen; een losse tik blijft een klik op het label.
 const opKnop = Boolean(event.target.closest('button'));
 if (pointers.size === 0) knijpKlik = false;
 if ((opKnop && event.pointerType!=='touch') || event.button!==0 || pointers.size===2) return;
 pointers.set(event.pointerId,{x:event.clientX,y:event.clientY,knop:opKnop});
 if (!opKnop) stage.setPointerCapture(event.pointerId);
 if (pointers.size === 1) gesture = {x:event.clientX,start:center};
 else {
   const [a,b] = pointers.values();
   pinAt((a.x+b.x)/2,(a.y+b.y)/2);
   gesture = {initialDistance:Math.max(1,distance()),start:center};
   knijpKlik = true;
 }
});
stage.addEventListener('click', event => {
 if (!knijpKlik || event.detail===0) return;
 knijpKlik = false;
 event.preventDefault();
 event.stopPropagation();
},true);
stage.addEventListener('pointermove', event => {
 if (!pointers.has(event.pointerId)) return;
 const vorige = pointers.get(event.pointerId);
 pointers.set(event.pointerId,{x:event.clientX,y:event.clientY,knop:vorige.knop});
 if (pointers.size === 2) set(pinchExponent(gesture.start,distance(),gesture.initialDistance),true);
 else if (!vorige.knop) set(gesture.start-(event.clientX-gesture.x)/clamp(stage.clientWidth/5,70,160),true);
});
function endPointer(event) {
 if (!pointers.delete(event.pointerId)) return;
 const [remaining] = pointers.values();
 gesture = remaining ? {x:remaining.x,start:center} : null;
 render();
}
for (const event of ['pointerup','pointercancel','lostpointercapture']) stage.addEventListener(event,endPointer);
stage.addEventListener('keydown', event => {
 if (['+','=','-','ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
   event.preventDefault();
   const moves = {'+':-.35,'=':-.35,'-':.35,ArrowLeft:-1,ArrowRight:1};
   set(event.key==='Home' ? Number(zoom.min) : event.key==='End' ? Number(zoom.max) : target+moves[event.key]);
 }
});
document.addEventListener('keydown', event => {
 if (event.key==='Escape' && tab==='vrij' && !$('#beeldvergroting').open) hideInfo();
});
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.onclick = async () => {
 try {
   if (document.fullscreenElement) await document.exitFullscreen();
   else await $('#viewer').requestFullscreen();
 } catch { fullscreen.textContent = 'Volledig scherm niet beschikbaar'; }
};
document.addEventListener('fullscreenchange', () => {
 const active = Boolean(document.fullscreenElement);
 fullscreen.setAttribute('aria-pressed',String(active));
 fullscreen.textContent = active ? 'Verlaat volledig scherm' : 'Volledig scherm';
});
new ResizeObserver(([entry]) => {
 viewportWidth=Math.floor(entry.contentRect.width);
 viewportHeight=Math.floor(entry.contentRect.height);
 render();
}).observe(stage);

try {
 const response = await fetch('catalogus.json');
 if (!response.ok) throw new Error('Catalogus niet beschikbaar');
 objects = (await response.json()).map(alsDiameter).sort((a,b)=>a.meter-b.meter);
} catch {
 status.textContent = 'De catalogus kon niet laden. Herlaad deze pagina om opnieuw te proberen.';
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
 const werkvormen = maakWerkvormen(byId, focusObject, zichtbaar => { $('#viewer').hidden = !zichtbaar; render(); });
 const tabs = [...document.querySelectorAll('[role=tab]')];
 let vrijeSchaal = center;
 let vrijeCamera = {id:cameraAnchorId,anchor};
 function open(id, focus = false) {
   if (id === tab) return;
   if (tab === 'vrij') {
     vrijeSchaal = target;
     vrijeCamera = {id:cameraAnchorId,anchor};
   }
   tab = id;
   for (const button of tabs) {
     const active = button.getAttribute('aria-controls')===id;
     button.setAttribute('aria-selected',String(active));
     button.tabIndex = active ? 0 : -1;
     document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
     if (active && focus) button.focus();
   }
   $('#viewer').hidden = id === 'oefenen';
   beeldknop.hidden = id !== 'vrij';
   werkvormen.open(id);
   if (id === 'vrij') {
     cameraAnchorId = vrijeCamera.id;
     anchor = vrijeCamera.anchor;
     set(vrijeSchaal,true);
   }
   render();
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
}
