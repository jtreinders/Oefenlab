// Topografie: oefenapp met een kaart van Nederland, Europa en de wereld.
// Vrij proberen: lagen aan en uit, klikken voor naam en feitje. Oefenen: aanwijzen, benoemen, koppelen en een toets.
import * as M from './model.js';
import {maakVoorbeeld} from './voorbeeld.js';
import {camera, teken, projectie} from './kaart.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opslag = (() => { try { return window.localStorage; } catch { return null; } })();
const SLEUTEL = {voortgang:'topografie_voortgang', instellingen:'topografie_instellingen'};

const GEBIEDEN = [
  {id:'nederland', naam:'Nederland', maxZoom:14},
  {id:'caribisch', naam:'Caribisch deel van het Koninkrijk', maxZoom:220, onder:'nederland'},
  {id:'europa', naam:'Europa', maxZoom:10},
  {id:'wereld', naam:'Wereld', maxZoom:8}
];
// Het menu onder Nederland: provincies en eilanden. De waarde is gebied/deel; een leeg deel is het hele gebied.
const PROVINCIES = [['drenthe','Drenthe'],['flevoland','Flevoland'],['fryslan','Fryslân (Friesland)'],['gelderland','Gelderland'],['groningen','Groningen'],
  ['limburg','Limburg'],['noord-brabant','Noord-Brabant'],['noord-holland','Noord-Holland'],['overijssel','Overijssel'],['utrecht','Utrecht'],['zeeland','Zeeland'],['zuid-holland','Zuid-Holland']];
const EILANDEN = [['aruba','Aruba'],['bonaire','Bonaire'],['curacao','Curaçao'],['saba','Saba'],['sint-eustatius','Sint Eustatius'],['sint-maarten','Sint Maarten']];
const VORMEN = [
  {id:'aanwijzen', naam:'Aanwijzen', uitleg:'Je krijgt een naam. Klik de plek aan op de kaart.'},
  {id:'benoemen', naam:'Benoemen', uitleg:'Een plek licht op. Kies of typ de naam.'},
  {id:'koppelen', naam:'Koppelen', uitleg:'Koppel een land of provincie aan de hoofdstad.'},
  {id:'toets', naam:'Toets', uitleg:'Een vaste set vragen, zonder hulp. Je score zie je aan het eind.'}
];
const RONDE = 10;
const STRAAL = 26;

const data = {};
async function laad(id) {
  data[id] ??= await import(`./data-${id}.js`);
  return data[id];
}

const bewaard = M.leesOpslag(opslag,SLEUTEL.instellingen,{});
const state = {
  tab:'vrij', gebied:bewaard.gebied ?? 'nederland', namen:true, kies:null,
  lagen:bewaard.lagen ?? {}, lijst:bewaard.lijst ?? {}, vorm:bewaard.vorm ?? 'aanwijzen',
  zonderKaart:!!bewaard.zonderKaart, typen:!!bewaard.typen,
  uit:bewaard.uit ?? {}, keuzeOpen:false, deel:bewaard.deel ?? '', docent:null, ronde:null, voorbeeld:false, toetsenbord:false
};
let voortgang = M.leesOpslag(opslag,SLEUTEL.voortgang,{});
const cam = camera();

function bewaarInstellingen() {
  M.bewaarOpslag(opslag,SLEUTEL.instellingen,{gebied:state.gebied, lagen:state.lagen, lijst:state.lijst,
    vorm:state.vorm, zonderKaart:state.zonderKaart, typen:state.typen,
    deel:state.deel,
    uit:Object.fromEntries(Object.entries(state.uit).filter(([k,v]) => v.length && !k.endsWith('/docent')))});
}
const D = () => data[state.gebied];
const itemVan = id => D().items.find(i => i.id === id);
const gebiedNaam = () => GEBIEDEN.find(g => g.id === state.gebied).naam;
const hoofdgebied = () => GEBIEDEN.find(g => g.id === state.gebied).onder ?? state.gebied;
const deelItem = () => state.deel ? itemVan(state.deel) ?? null : null;

// ---------- lijsten ----------
function lijsten() {
  if (state.deel) return D().lijsten.filter(l => l.provincie === state.deel);
  const l = D().lijsten.filter(x => !x.provincie);
  if (state.docent?.gebied === state.gebied && state.docent.items.length) {
    l.unshift({id:'docent', naam:`Lijst van je docent (${state.docent.items.length} plekken)`, items:state.docent.items});
  }
  return l;
}
function huidigeLijst() {
  const l = lijsten();
  const lijst = l.find(x => x.id === state.lijst[state.gebied]) ?? l[0];
  return M.metKeuze(lijst,state.uit[keuzeSleutel(lijst.id)]);
}
const keuzeSleutel = lijstId => `${state.gebied}/${lijstId}`;
const laagNaam = id => D().laagnamen?.[id] ?? M.LAGEN.find(l => l.id === id).naam;
// Liggen alle plekken van de lijst in één provincie? Dan zoomt de kaart daarop in.
function provincieVan(lijst) {
  const p = new Set((lijst.alle ?? lijst.items).map(id => itemVan(id).prov));
  return p.size === 1 ? itemVan([...p][0]) ?? null : null;
}
const bereikVan = provincie => provincie ? D().lijsten.find(l => l.provincie === provincie.id)?.bereik ?? null : null;
function koppelVoor(lijst) {
  for (const k of D().koppels) {
    const paren = k.paren.filter(([a,b]) => lijst.items.includes(a) || lijst.items.includes(b));
    if (paren.length >= 2 && (k.lijsten.includes(lijst.id) || lijst.id === 'docent')) return {...k, paren};
  }
  return null;
}
function lagenVanLijst(lijst) {
  return new Set(lijst.items.flatMap(id => M.lagenVan(itemVan(id))));
}
function standVan(vorm) {
  return voortgang[state.gebied]?.[vorm] ?? {};
}
function zetStand(vorm, stand) {
  voortgang = {...voortgang,[state.gebied]:{...(voortgang[state.gebied] ?? {}),[vorm]:stand}};
  M.bewaarOpslag(opslag,SLEUTEL.voortgang,voortgang);
}

// ---------- kaart ----------
const canvas = $('#kaart');
const ctx = canvas.getContext('2d');
let project = null;

// Is er een provincie of eiland gekozen? Dan alleen wat daarbij hoort of daar in beeld ligt.
function inDeel(i) {
  if (!state.deel) return true;
  if (i.prov) return i.prov === state.deel;
  const [w,s,e,n] = bereikVan(deelItem());
  return i.anker[0] > w && i.anker[0] < e && i.anker[1] > s && i.anker[1] < n;
}

// Welke plekken staan op de kaart? Vrij proberen: de lagen. Voor een ronde: precies de lijst.
// Tijdens een ronde blijven andere landen en wateren aanwijsbaar, maar plaatsen die niet meedoen verdwijnen (Nederland of eigen keuze).
function toonFilter() {
  const lagen = zichtLagen();
  const opLaag = i => M.lagenVan(i).some(l => lagen.has(l));
  if (state.tab === 'vrij') return i => opLaag(i) && inDeel(i);
  const lijst = state.ronde?.lijst ?? huidigeLijst();
  const ids = new Set(lijst.items);
  if (!state.ronde) return i => ids.has(i.id);
  const streng = hoofdgebied() === 'nederland' || lijst.gefilterd;
  return i => ids.has(i.id) || (opLaag(i) && !(streng && i.vorm === 'punt'));
}
const inBeeldProvincie = () => state.tab === 'vrij'
  ? deelItem()
  : provincieVan(state.ronde?.lijst ?? huidigeLijst());
let huisNu = null;
function zetHuis() {
  const p = inBeeldProvincie();
  const sleutel = `${state.gebied}/${p?.id ?? ''}`;
  if (sleutel === huisNu) return;
  huisNu = sleutel;
  cam.zetHuis(bereikVan(p));
}

function zichtLagen() {
  if (state.tab === 'oefen') return lagenVanLijst(state.ronde?.lijst ?? huidigeLijst());
  const gekozen = state.lagen[lagenSleutel()];
  const aanwezig = new Set(D().items.flatMap(i => M.lagenVan(i)));
  // Op een overzichtskaart staan de extra plaatsen eerst uit: anders wordt de kaart te vol.
  return new Set(gekozen ? gekozen.filter(l => aanwezig.has(l)) : state.deel ? aanwezig : [...aanwezig].filter(l => state.gebied === 'caribisch' ? l === 'provincies' : l !== 'plaatsen'));
}
const lagenSleutel = () => state.deel ? `${state.gebied}/deel` : state.gebied;

function voorbeeldNu() {
  if (state.tab !== 'oefen' || state.ronde || !state.voorbeeld) return null;
  const lijst = huidigeLijst();
  return maakVoorbeeld(state.vorm,lijst,koppelVoor(lijst),itemVan,soortNaam,state.zonderKaart,state.typen);
}

function kaartOpties() {
  const dpr = canvas.width/Math.max(1,canvas.getBoundingClientRect().width);
  const o = {lagen:zichtLagen(), toon:toonFilter(), provincie:inBeeldProvincie(), namen:state.namen, markeer:[], dpr, richtkruis:false};
  if (state.tab === 'vrij') {
    if (state.kies) o.markeer.push({item:state.kies, soort:'doel', label:state.namen ? null : state.kies.naam});
    o.richtkruis = state.toetsenbord && document.activeElement === canvas;
    return o;
  }
  const r = state.ronde;
  if (!r) {
    const v = voorbeeldNu();
    o.namen = v ? false : state.namen;
    if (v) o.markeer.push(...v.markeer);
    return o;
  }
  o.namen = false;
  if (r.klaar) {
    if (r.toon) o.markeer.push({item:r.toon, soort:'goed', label:r.toon.naam});
    return o;
  }
  const v = r.vraag;
  if (!v) return o;
  const doel = itemVan(v.id);
  if (v.vorm === 'aanwijzen') {
    if (v.antwoord && !r.toets) {
      if (!v.goed && v.gekozen) o.markeer.push({item:v.gekozen, soort:'fout', label:v.gekozen.naam});
      o.markeer.push({item:doel, soort:'goed', label:doel.naam});
      if (!v.goed && v.klik) o.kruis = v.klik;
    }
    o.richtkruis = !v.antwoord && !v.zonderKaart && state.toetsenbord && document.activeElement === canvas;
  } else if (v.vorm === 'benoemen') {
    o.markeer.push({item:doel, soort:v.antwoord && !r.toets ? 'goed' : 'doel', label:v.antwoord && !r.toets ? doel.naam : null});
  } else if (v.vorm === 'koppelen') {
    const vraagItem = itemVan(v.vraagId);
    o.markeer.push({item:vraagItem, soort:'doel', label:vraagItem.naam});
    if (v.antwoord && !r.toets) {
      const ander = itemVan(v.antwoordId);
      o.markeer.push({item:ander, soort:'goed', label:ander.naam});
    }
  }
  return o;
}

function maatVoeren() {
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(2,window.devicePixelRatio || 1);
  const b = Math.max(1,Math.round(r.width*dpr)), h = Math.max(1,Math.round(r.height*dpr));
  if (canvas.width !== b || canvas.height !== h) { canvas.width = b; canvas.height = h; }
  cam.zetBeeld(b/h);
}

let gepland = false;
function tekenKaart() {
  if (gepland) return;
  gepland = true;
  requestAnimationFrame(() => {
    gepland = false;
    if (!D()) return;
    maatVoeren();
    project = teken(ctx,D(),cam.bereik(),kaartOpties(),tekenKaart);
    bijwerkenZoom();
  });
}

function bijwerkenZoom() {
  const balk = $('#beeldknoppen');
  balk.querySelector('[data-zoom=in]').disabled = cam.zoom >= cam.max;
  balk.querySelector('[data-zoom=uit]').disabled = cam.zoom <= 1;
  balk.querySelector('[data-zoom=passend]').disabled = cam.isPassend;
  canvas.style.touchAction = cam.isPassend ? 'pan-y' : 'none';
}

// Zorg dat een plek in beeld is (bij ingezoomde kaart).
function inBeeld(item) {
  const [w,s,e,n] = cam.bereik();
  const [x,y] = item.anker;
  if (x < w || x > e || y < s || y > n) cam.naar(item.anker);
}

function kaartLabel() {
  const r = state.ronde;
  let t = `Kaart van ${deelItem()?.naam ?? gebiedNaam()}.`;
  if (state.tab === 'vrij') {
    const namen = [...zichtLagen()].map(l => laagNaam(l).toLowerCase());
    t += ` Lagen: ${namen.join(', ') || 'geen'}.`;
    if (state.kies) t += ` Gekozen: ${state.kies.naam}.`;
    t += ' Kies een plek ook met de keuzelijst Kies een plek.';
  } else if (r?.vraag && !r.klaar) {
    const v = r.vraag;
    if (v.vorm === 'benoemen') t += ` Eén plek is gemarkeerd. Die ligt ${M.ligging(v.richting)} vergeleken met de andere plekken uit deze lijst.`;
    if (v.vorm === 'aanwijzen') t += ' Klik op de plek, of kies Zonder kaart om de ligging in windrichtingen te kiezen.';
  }
  const voorbeeld = voorbeeldNu();
  if (voorbeeld) t += ' Uitgewerkt voorbeeld, zonder score. ' + voorbeeld.vraag + ' Antwoord: ' + voorbeeld.antwoord + '. ' + voorbeeld.uitleg;
  canvas.setAttribute('aria-label',t);
}

// ---------- invoer op de kaart ----------
const naarPunt = event => {
  const r = canvas.getBoundingClientRect();
  return [(event.clientX-r.left)/r.width*canvas.width,(event.clientY-r.top)/r.height*canvas.height];
};
const dprNu = () => canvas.width/Math.max(1,canvas.getBoundingClientRect().width);

function klikOp(lonlat) {
  if (!project) return;
  if (state.tab === 'vrij') {
    const kandidaten = D().items.filter(toonFilter());
    state.kies = M.aangewezen(lonlat,kandidaten,project,STRAAL*dprNu());
    toonPlek();
    syncKeuzelijst();
    tekenKaart();
    return;
  }
  const r = state.ronde;
  if (r?.vraag?.vorm === 'aanwijzen' && !r.vraag.antwoord && !r.vraag.zonderKaart) beantwoordAanwijzen(lonlat);
}

$('#beeldknoppen').addEventListener('click',event => {
  const knop = event.target.closest('[data-zoom]');
  if (!knop) return;
  if (knop.dataset.zoom === 'passend') cam.passend();
  else cam.zoomRond(knop.dataset.zoom === 'in' ? 1.6 : 1/1.6);
  tekenKaart();
  if (knop.disabled) canvas.focus();
});

canvas.addEventListener('keydown',event => {
  state.toetsenbord = true;
  const p = project ?? projectie(canvas.width,canvas.height,cam.bereik());
  const dx = p.graadPerPunt*canvas.width*.12, dy = p.graadPerPunt*canvas.height*.12;
  const schuif = {ArrowLeft:[-dx,0],ArrowRight:[dx,0],ArrowUp:[0,dy],ArrowDown:[0,-dy]}[event.key];
  if (schuif) cam.schuif(...schuif);
  else if (event.key === '+' || event.key === '=') cam.zoomRond(1.6);
  else if (event.key === '-' || event.key === '_') cam.zoomRond(1/1.6);
  else if (event.key === '0' || event.key === 'Home') cam.passend();
  else if (event.key === 'Enter' || event.key === ' ') klikOp(p.invert([canvas.width/2,canvas.height/2]));
  else return;
  event.preventDefault();
  tekenKaart();
});
canvas.addEventListener('focus',() => tekenKaart());
canvas.addEventListener('blur',() => tekenKaart());

canvas.addEventListener('wheel',event => {
  if (!event.ctrlKey && !event.metaKey) return;
  event.preventDefault();
  cam.zoomRond(Math.exp(-event.deltaY/300),project.invert(naarPunt(event)));
  tekenKaart();
},{passive:false});
canvas.addEventListener('dblclick',event => {
  event.preventDefault();
  if (state.ronde?.vraag?.vorm === 'aanwijzen' && !state.ronde.vraag.antwoord) return;
  cam.zoomRond(event.shiftKey ? 1/1.6 : 1.6,project.invert(naarPunt(event)));
  tekenKaart();
});

// Slepen, knijpen en klikken
const wijzers = new Map();
let gesleept = false, vorige = null;
const toestand = () => {
  const punten = [...wijzers.values()];
  const midden = punten.reduce(([x,y],[a,b]) => [x+a/punten.length,y+b/punten.length],[0,0]);
  const afstand = punten.length > 1 ? Math.hypot(punten[0][0]-punten[1][0],punten[0][1]-punten[1][1]) : 0;
  return {midden,afstand,aantal:punten.length};
};
canvas.addEventListener('pointerdown',event => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  state.toetsenbord = false;
  wijzers.set(event.pointerId,naarPunt(event));
  if (wijzers.size === 1) gesleept = false;
  vorige = toestand();
});
canvas.addEventListener('pointermove',event => {
  if (!wijzers.has(event.pointerId) || !project) return;
  wijzers.set(event.pointerId,naarPunt(event));
  const nu = toestand();
  if (!vorige || nu.aantal !== vorige.aantal) { vorige = nu; return; }
  if (nu.aantal === 1 && cam.isPassend && event.pointerType === 'touch') { vorige = nu; return; }
  const verschuiving = Math.hypot(nu.midden[0]-vorige.midden[0],nu.midden[1]-vorige.midden[1]);
  if (!gesleept && verschuiving < 5*dprNu() && nu.aantal === 1) return;
  if (!gesleept) { gesleept = true; try { canvas.setPointerCapture(event.pointerId); } catch { /* niet nodig */ } }
  const [a0,b0] = project.invert(vorige.midden), [a1,b1] = project.invert(nu.midden);
  cam.schuif(a0-a1,b0-b1);
  if (nu.aantal > 1 && vorige.afstand > 0) cam.zoomRond(nu.afstand/vorige.afstand,projectie(canvas.width,canvas.height,cam.bereik(),12*dprNu()).invert(nu.midden));
  project = projectie(canvas.width,canvas.height,cam.bereik(),12*dprNu());
  vorige = nu;
  tekenKaart();
});
const los = event => {
  const klik = wijzers.has(event.pointerId) && !gesleept && wijzers.size === 1 && event.type === 'pointerup';
  wijzers.delete(event.pointerId);
  vorige = toestand();
  if (klik && project) klikOp(project.invert(naarPunt(event)));
};
canvas.addEventListener('pointerup',los);
canvas.addEventListener('pointercancel',los);

new ResizeObserver(() => tekenKaart()).observe($('#stage'));

$('#namen').addEventListener('click',() => {
  state.namen = !state.namen;
  $('#namen').setAttribute('aria-pressed',String(!state.namen));
  toonPlek();
  tekenKaart();
});

// ---------- volledig scherm ----------
// Kaart én vragen gaan mee. Kan de browser geen echt volledig scherm (iPhone), dan vult het werkblad het venster.
const werkblad = $('#werkblad');
function zetVol(aan) {
  werkblad.classList.toggle('vol',aan);
  document.documentElement.style.overflow = aan ? 'hidden' : '';
  const knop = $('#volscherm');
  knop.setAttribute('aria-pressed',String(aan));
  knop.textContent = aan ? 'Verlaat volledig scherm' : 'Volledig scherm';
  tekenKaart();
}
$('#volscherm').addEventListener('click',async () => {
  const aan = !werkblad.classList.contains('vol');
  zetVol(aan);
  try {
    if (aan) await werkblad.requestFullscreen?.();
    else if (document.fullscreenElement) await document.exitFullscreen();
  } catch { /* het werkblad vult dan gewoon het venster */ }
});
document.addEventListener('fullscreenchange',() => { if (!document.fullscreenElement) zetVol(false); });
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && !document.fullscreenElement && werkblad.classList.contains('vol')) zetVol(false);
});

// ---------- gebied kiezen ----------
function renderGebieden() {
  $('#gebied-kop').textContent = 'Kies een gebied';
  renderDeel();
  $('#gebieden').innerHTML = GEBIEDEN.filter(g => !g.onder).map(g =>
    `<button type="button" data-gebied="${g.id}" aria-pressed="${g.id === hoofdgebied()}">${g.naam}</button>`).join('');
}
$('#gebieden').addEventListener('click',async event => {
  const knop = event.target.closest('[data-gebied]');
  if (!knop || (knop.dataset.gebied === state.gebied && !state.deel)) return;
  if (state.ronde && !state.ronde.klaar) stopRonde();
  await kiesGebied(knop.dataset.gebied);
});
// Menu met provincies en eilanden
function renderDeel() {
  const blok = $('#deelkeus');
  blok.hidden = hoofdgebied() !== 'nederland';
  const nu = `${state.gebied}/${state.deel}`;
  const optie = (waarde,naam) => `<option value="${waarde}" ${waarde === nu ? 'selected' : ''}>${naam}</option>`;
  $('#deel').innerHTML = optie('nederland/','Heel Nederland')
    + `<optgroup label="Provincies">${PROVINCIES.map(([id,naam]) => optie(`nederland/pv-${id}`,naam)).join('')}</optgroup>`
    + `<optgroup label="Caribisch deel van het Koninkrijk">${optie('caribisch/','Alle zes eilanden')}${EILANDEN.map(([id,naam]) => optie(`caribisch/ei-${id}`,naam)).join('')}</optgroup>`;
  $('#deeluitleg').hidden = state.gebied !== 'caribisch';
}
$('#deel').addEventListener('change',event => kiesDeel(event.target.value));
async function kiesDeel(waarde) {
  const [gebied,deel] = waarde.split('/');
  if (state.ronde) stopRonde();
  await kiesGebied(gebied,deel);
  $('#deel').focus({preventScroll:true});
}
async function kiesGebied(id, deel = '') {
  await laad(id);
  state.gebied = id;
  state.voorbeeld = false;
  state.kies = null;
  state.deel = data[id].items.some(i => i.id === deel) ? deel : '';
  state.keuzeOpen = false;
  huisNu = null;
  const g = GEBIEDEN.find(x => x.id === id);
  cam.zet(D().gebied.bereik,g.maxZoom);
  bewaarInstellingen();
  renderGebieden();
  render();
  renderDocent();
}

// ---------- tabbladen ----------
const tabs = [...document.querySelectorAll('nav.tabs [role=tab]')];
function kiesTab(tab, focus = false) {
  state.tab = tab;
  state.voorbeeld = false;
  for (const t of tabs) {
    const aan = t.dataset.tab === tab;
    t.setAttribute('aria-selected',String(aan));
    t.tabIndex = aan ? 0 : -1;
    if (aan && focus) t.focus();
  }
  $('#vrij').hidden = tab !== 'vrij';
  $('#oefen').hidden = tab !== 'oefen';
  render();
}
tabs.forEach((t,i) => {
  t.addEventListener('click',() => kiesTab(t.dataset.tab));
  t.addEventListener('keydown',event => {
    const stap = {ArrowRight:1,ArrowLeft:-1}[event.key];
    if (!stap) return;
    event.preventDefault();
    kiesTab(tabs[(i+stap+tabs.length) % tabs.length].dataset.tab,true);
  });
});

function render() {
  if (!D()) return;
  zetHuis();
  document.body.classList.toggle('vraag-actief',state.tab === 'oefen' && !!state.ronde && !state.ronde.klaar);
  $('#namen').hidden = state.tab === 'oefen' && !!state.ronde;
  if (state.tab === 'vrij') renderVrij(); else renderOefen();
  toonPlek();
  kaartLabel();
  tekenKaart();
}

// ---------- Vrij proberen ----------
function renderVrij() {
  const aanwezig = M.LAGEN.filter(l => D().items.some(i => M.lagenVan(i).includes(l.id)));
  const zicht = zichtLagen();
  const items = D().items.filter(toonFilter());
  const groepen = aanwezig.filter(l => zicht.has(l.id)).map(l => {
    const eigen = items.filter(i => i.laag === l.id).sort((a,b) => a.naam.localeCompare(b.naam,'nl'));
    return eigen.length ? `<optgroup label="${laagNaam(l.id)}">${eigen.map(i => `<option value="${i.id}">${esc(i.naam)}</option>`).join('')}</optgroup>` : '';
  }).join('');
  $('#vrij').innerHTML = `
    <div class="card">
      <p>Hier zijn geen opgaven en geen score. Zet kaartlagen aan en uit. Klik op een plek: je ziet de naam en soms een feitje.</p>
      <h3 id="lagen-kop">Kaartlagen</h3>
      <div class="lagen" role="group" aria-labelledby="lagen-kop">
        ${aanwezig.map(l => `<button type="button" class="chipbtn" data-laag="${l.id}" aria-pressed="${zicht.has(l.id)}">${laagNaam(l.id)}</button>`).join('')}
      </div>
    </div>
    <div class="pick">
      <label class="picklabel" for="plek">Kies een plek <span>(${items.length} plekken in beeld)</span></label>
      <p class="small">Met de pijlen blader je door de plekken. De kaart laat de plek zien.</p>
      <div class="pickrow">
        <button type="button" class="btn sec" data-blader="-1" aria-label="Vorige plek">←</button>
        <select id="plek"><option value="">Kies een plek</option>${groepen}</select>
        <button type="button" class="btn sec" data-blader="1" aria-label="Volgende plek">→</button>
      </div>
    </div>`;
  syncKeuzelijst();
}
function syncKeuzelijst() {
  const s = $('#plek');
  if (s) s.value = state.kies?.id ?? '';
}
$('#vrij').addEventListener('click',event => {
  const laag = event.target.closest('[data-laag]');
  if (laag) {
    const zicht = zichtLagen();
    if (zicht.has(laag.dataset.laag)) zicht.delete(laag.dataset.laag); else zicht.add(laag.dataset.laag);
    state.lagen[lagenSleutel()] = [...zicht];
    if (state.kies && !M.lagenVan(state.kies).some(l => zicht.has(l))) state.kies = null;
    bewaarInstellingen();
    render();
    $(`[data-laag="${laag.dataset.laag}"]`)?.focus();
    return;
  }
  const blader = event.target.closest('[data-blader]');
  if (blader) {
    const opties = [...$('#plek').options].filter(o => o.value);
    if (!opties.length) return;
    const nu = opties.findIndex(o => o.value === (state.kies?.id ?? ''));
    const volgende = opties[(nu+Number(blader.dataset.blader)+opties.length) % opties.length];
    kiesPlek(volgende.value);
  }
});
$('#vrij').addEventListener('change',event => {
  if (event.target.id === 'plek') kiesPlek(event.target.value);
});
function kiesPlek(id) {
  state.kies = id ? itemVan(id) : null;
  if (state.kies) inBeeld(state.kies);
  syncKeuzelijst();
  toonPlek();
  kaartLabel();
  tekenKaart();
}

function toonPlek() {
  const c = $('#caption');
  if (state.tab === 'vrij') {
    const i = state.kies;
    c.innerHTML = i
      ? `<div class="f">${esc(i.naam)}</div><div class="hand">${esc(i.feit ?? soortNaam(i) + '.')}</div>${i.laag === 'provincies' && i.id !== state.deel ? `<button type="button" class="btn sec deelknop" data-deel="${state.gebied}/${i.id}">Bekijk alleen ${esc(i.naam)}</button>` : ''}`
      : `<div class="hand">Klik op een plek op de kaart${state.namen ? '' : '. De namen zijn verborgen: dit is een blinde kaart'}.</div>`;
    return;
  }
  const r = state.ronde;
  if (!r) {
    const v = voorbeeldNu();
    c.innerHTML = v ? `<div class="hand">Uitgewerkt voorbeeld, geen score: ${esc(v.antwoord)}.</div>` : '<div class="hand">Kies een lijst en een vraagvorm. Druk dan op Start.</div>';
  }
  else if (r.klaar) c.innerHTML = r.toon ? `<div class="f">${esc(r.toon.naam)}</div><div class="hand">${esc(r.toon.feit ?? soortNaam(r.toon))}</div>` : '<div class="hand">Kies een plek uit je resultaat om hem op de kaart te zien.</div>';
  else c.innerHTML = `<div class="hand">${esc(r.lijst.naam)} · ${esc(gebiedNaam())}</div>`;
}
$('#caption').addEventListener('click',event => {
  const knop = event.target.closest('[data-deel]');
  if (knop) kiesDeel(knop.dataset.deel);
});
function soortNaam(i) {
  if (state.gebied === 'caribisch') return {provincies:'Eiland', hoofdsteden:'Hoofdplaats', plaatsen:'Plaats', gebieden:i.teken === 'berg' ? 'Berg' : 'Plek'}[i.laag] ?? '';
  return {landen:'Land', provincies:'Provincie', hoofdsteden:'Hoofdstad', steden:'Stad', plaatsen:'Plaats', wateren:'Water', rivieren:'Rivier',
    gebieden:{nederland:'Waddeneiland', europa:'Gebergte', wereld:'Werelddeel'}[state.gebied]}[i.laag] ?? '';
}

// ---------- Oefenen: instellingen ----------
function renderOefen() {
  if (state.ronde?.klaar) return renderResultaat();
  if (state.ronde) return renderVraag();
  const lijst = huidigeLijst();
  const koppel = koppelVoor(lijst);
  if (state.vorm === 'koppelen' && !koppel) state.vorm = 'aanwijzen';
  const vorm = VORMEN.find(v => v.id === state.vorm);
  const voorbeeld = voorbeeldNu();
  const stand = standVan(state.vorm === 'toets' ? 'aanwijzen' : state.vorm);
  const ids = state.vorm === 'koppelen' ? koppelIds(lijst,koppel) : lijst.items;
  let toets = voortgang[state.gebied]?.toets?.[lijst.id];
  if (toets && (toets.keuze ?? '') !== keuzeTekst(lijst)) toets = null;
  $('#oefen').innerHTML = `
    <div class="card">
      <h2>Oefenen</h2>
      <p>Kies een lijst en een vraagvorm. Wat je fout doet, komt vaker terug.</p>
      ${state.deel ? `<p>Je oefent plekken in <strong>${esc(deelItem().naam)}</strong>. Kies bij <em>Provincie of eiland</em> iets anders om te wisselen.</p>` : `<div class="velden">
        <label class="veld" for="lijst">Lijst
          <select id="lijst">${lijsten().map(l => `<option value="${l.id}" ${l.id === lijst.id ? 'selected' : ''}>${esc(l.naam)}</option>`).join('')}</select>
        </label>
      </div>`}
      ${keuzeBlok(lijst)}
      <h3 id="vorm-kop">Vraagvorm</h3>
      <div class="seg" role="group" aria-labelledby="vorm-kop">
        ${VORMEN.map(v => `<button type="button" data-vorm="${v.id}" aria-pressed="${v.id === state.vorm}" ${v.id === 'koppelen' && !koppel ? 'disabled' : ''}>${v.naam}</button>`).join('')}
      </div>
      <p>${vorm.uitleg}${!koppel ? ` <span class="small">${lijst.gefilterd && koppelVoor({...lijst, items:lijst.alle}) ? 'Koppelen kan niet: er doen te weinig plekken mee.' : 'Koppelen kan hier niet.'}</span>` : ''}</p>
      <button type="button" class="btn sec" id="voorbeeld" aria-expanded="${!!voorbeeld}" aria-controls="voorbeeld-uitleg" ${lijst.items.length ? '' : 'disabled'}>${voorbeeld ? 'Sluit voorbeeld' : 'Bekijk een voorbeeld'}</button>
      <div class="topo-voorbeeld" id="voorbeeld-uitleg" ${voorbeeld ? '' : 'hidden'}>
        ${voorbeeld ? `<strong>Uitgewerkt voorbeeld (geen score)</strong><p>${esc(voorbeeld.vraag)}</p><p><strong>Antwoord:</strong> ${esc(voorbeeld.antwoord)}</p><p>${esc(voorbeeld.uitleg)}</p>` : ''}
      </div>
      <label class="vinkje"><input type="checkbox" id="zonderkaart" ${state.zonderKaart ? 'checked' : ''}> Aanwijzen zonder kaart: kies de ligging in windrichtingen (handig met een schermlezer)</label>
      ${state.vorm === 'benoemen' ? `<label class="vinkje"><input type="checkbox" id="typen" ${state.typen ? 'checked' : ''}> Typ de naam in plaats van kiezen</label>` : ''}
      <p class="stand">${state.vorm === 'toets'
        ? (toets ? `Je vorige toets: ${toets.goed} van ${toets.aantal} goed.` : 'Je hebt deze toets nog niet gemaakt.')
        : `Je kent ${M.gekend(stand,ids)} van de ${ids.length} plekken uit deze lijst (2 keer goed op rij).`}</p>
      <div class="knoppen"><button type="button" class="btn" id="start" ${M.genoeg(lijst) ? '' : 'disabled'}>Start</button>
        ${M.genoeg(lijst) ? '' : `<span class="keuzefout">Vink minstens ${Math.min(M.MIN_PLEKKEN,lijst.alle.length)} plekken aan.</span>`}</div>
    </div>`;
}
const keuzeTekst = lijst => lijst.gefilterd ? lijst.items.join(',') : '';

// ---------- Oefenen: aanvinken welke plekken meedoen ----------
function keuzeGroepen(lijst) {
  if (lijst.basis) {
    return [{naam:'Plaatsen uit de basislijst', ids:lijst.basis},{naam:'Meer plaatsen', ids:lijst.alle.filter(id => !lijst.basis.includes(id))}];
  }
  const lagen = M.LAGEN.map(l => ({naam:laagNaam(l.id), ids:lijst.alle.filter(id => itemVan(id).laag === l.id)})).filter(g => g.ids.length);
  // Steden en hoofdsteden door elkaar: dan is één groep duidelijker.
  return lagen.every(g => g.ids.every(id => itemVan(id).vorm === 'punt')) ? [{naam:lijst.naam, ids:lijst.alle}] : lagen;
}
function keuzeBlok(lijst) {
  const aan = new Set(lijst.items);
  const opNaam = ids => [...ids].sort((a,b) => itemVan(a).naam.replace(/^'s-/,'').localeCompare(itemVan(b).naam.replace(/^'s-/,''),'nl'));
  return `<details class="keuze" id="keuze" ${state.keuzeOpen ? 'open' : ''}>
      <summary>Kies welke plekken meedoen <span class="keuzeaantal">${lijst.items.length} van ${lijst.alle.length}</span></summary>
      <div class="keuzeinhoud">
        <div class="lagen" role="group" aria-label="Snel kiezen">
          <button type="button" class="chipbtn" data-snel="alles" aria-pressed="${!lijst.gefilterd}">Alles aan</button>
          ${lijst.basis ? `<button type="button" class="chipbtn" data-snel="basis" aria-pressed="${lijst.items.join() === lijst.alle.filter(id => lijst.basis.includes(id)).join()}">Alleen de basislijst</button>` : ''}
          <button type="button" class="chipbtn" data-snel="niets" aria-pressed="${!lijst.items.length}">Alles uit</button>
        </div>
        ${keuzeGroepen(lijst).map(g => `<fieldset><legend>${esc(g.naam)}</legend><div class="vinkjes">
          ${opNaam(g.ids).map(id => `<label class="vinkje"><input type="checkbox" data-plek="${id}" ${aan.has(id) ? 'checked' : ''}> ${esc(itemVan(id).naam)}</label>`).join('')}
        </div></fieldset>`).join('')}
        <div class="knoppen"><button type="button" class="btn sec" id="deelkeuze" ${lijst.items.length ? '' : 'disabled'}>Kopieer een link met deze keuze</button></div>
        <p class="small" id="deelstatus" role="status"></p>
      </div>
    </details>`;
}
function zetKeuze(lijst, uit, focus) {
  state.uit[keuzeSleutel(lijst.id)] = uit;
  state.keuzeOpen = true;
  bewaarInstellingen();
  render();
  $(`#oefen ${focus}`)?.focus({preventScroll:true});
}
async function deelKeuze() {
  const link = M.docentLink(location.href,state.gebied,huidigeLijst().items);
  const s = $('#deelstatus');
  try { await navigator.clipboard.writeText(link); s.textContent = 'De link staat op het klembord. Wie hem opent, oefent precies deze plekken.'; }
  catch { s.innerHTML = `Kopiëren lukt niet automatisch. Houd deze link vast of klik er met rechts op: <a href="${esc(link)}">link met deze keuze</a>.`; }
}
$('#oefen').addEventListener('toggle',event => { if (event.target.id === 'keuze') state.keuzeOpen = event.target.open; },true);
function koppelIds(lijst, koppel) {
  return koppel.paren.map(([a,b]) => lijst.items.includes(a) ? a : b);
}
$('#oefen').addEventListener('change',event => {
  if (event.target.dataset.plek) {
    const lijst = huidigeLijst(), id = event.target.dataset.plek;
    const uit = lijst.alle.filter(x => x === id ? !event.target.checked : !lijst.items.includes(x));
    zetKeuze(lijst,uit,`[data-plek="${id}"]`);
    return;
  }
  if (event.target.id === 'lijst') { state.lijst[state.gebied] = event.target.value; bewaarInstellingen(); render(); $('#lijst').focus(); }
  if (event.target.id === 'zonderkaart') { state.zonderKaart = event.target.checked; bewaarInstellingen(); if(state.voorbeeld) { render(); $('#zonderkaart')?.focus(); } }
  if (event.target.id === 'typen') { state.typen = event.target.checked; bewaarInstellingen(); if(state.voorbeeld) { render(); $('#typen')?.focus(); } }
});
$('#oefen').addEventListener('click',event => {
  const vorm = event.target.closest('[data-vorm]');
  if (vorm && !vorm.disabled) { state.vorm = vorm.dataset.vorm; bewaarInstellingen(); render(); $(`[data-vorm="${state.vorm}"]`)?.focus(); return; }
  const knop = event.target.closest('button');
  if (!knop) return;
  if (knop.dataset.snel) {
    const lijst = huidigeLijst();
    const uit = {alles:[], niets:lijst.alle, basis:lijst.alle.filter(id => !lijst.basis?.includes(id))}[knop.dataset.snel];
    return zetKeuze(lijst,uit,`[data-snel="${knop.dataset.snel}"]`);
  }
  if (knop.id === 'deelkeuze') return deelKeuze();
  if (knop.id === 'voorbeeld') { state.voorbeeld = !state.voorbeeld; cam.passend(); render(); $('#voorbeeld')?.focus({preventScroll:true}); return; }
  if (knop.id === 'start') return startRonde();
  if (knop.id === 'stop') { stopRonde(); render(); $('#start')?.focus(); return; }
  if (knop.dataset.keuze !== undefined) return beantwoordKeuze(knop.dataset.keuze);
  if (knop.id === 'hint') return toonHint();
  if (knop.id === 'zonder') { state.ronde.vraag.zonderKaart = true; renderVraag(); return; }
  if (knop.id === 'volgende') return volgende();
  if (knop.id === 'opnieuw') { state.ronde = null; startRonde(); return; }
  if (knop.id === 'terug') { state.ronde = null; render(); return; }
  if (knop.dataset.toon) { state.ronde.toon = itemVan(knop.dataset.toon); inBeeld(state.ronde.toon); toonPlek(); tekenKaart(); }
});
$('#oefen').addEventListener('submit',event => {
  event.preventDefault();
  beantwoordTyp($('#typ').value);
});

// ---------- Oefenen: ronde ----------
function startRonde() {
  const lijst = huidigeLijst();
  if (!M.genoeg(lijst)) return;
  state.voorbeeld = false;
  const koppel = koppelVoor(lijst);
  const toets = state.vorm === 'toets';
  let vragen;
  if (toets) {
    const vormen = koppel ? ['aanwijzen','benoemen','koppelen'] : ['aanwijzen','benoemen'];
    vragen = M.maakToets(`${state.gebied}/${lijst.id}/${lijst.items.join(',')}`,lijst.items,vormen)
      .map(v => v.vorm === 'koppelen' && !koppel.paren.some(p => p.includes(v.id)) ? {...v,vorm:'benoemen'} : v);
  } else {
    const ids = state.vorm === 'koppelen' ? koppelIds(lijst,koppel) : lijst.items;
    vragen = M.maakRonde(ids,standVan(state.vorm),RONDE).map(id => ({id, vorm:state.vorm}));
  }
  state.ronde = {lijst, koppel, toets, vragen, basis:vragen.length, index:0, log:[], goed:0, hints:0, klaar:false};
  cam.passend();
  maakVraag();
  render();
  document.querySelector('#oefen .prompt')?.focus({preventScroll:true});
  vraagInBeeld();
}
/* Telefoon: de kaart plakt bovenaan tijdens een vraag. Schuif de vraag net onder de kaart, zodat je vraag en kaart samen ziet (zoals #1565/#1589). */
function vraagInBeeld() {
  if (werkblad.classList.contains('vol')) { document.querySelector('#oefen .prompt')?.scrollIntoView({block:'nearest'}); return; }
  if (!matchMedia('(max-width:880px)').matches) return;
  const p = document.querySelector('#oefen .prompt'), v = document.getElementById('viewer');
  if (!p || !v) return;
  const d = p.getBoundingClientRect().top - v.getBoundingClientRect().height - 8;
  if (d < 0 || p.getBoundingClientRect().top > innerHeight * .6) window.scrollBy(0, d);
}
function stopRonde() {
  state.ronde = null;
  $('#score').textContent = '';
}

function kaderLijst(r) {
  return M.kaderVan(r.lijst.alle.map(itemVan));
}

function maakVraag() {
  const r = state.ronde;
  const {id, vorm} = r.vragen[r.index];
  const doel = itemVan(id);
  const v = {id, vorm, antwoord:null, goed:null, hint:false, zonderKaart:state.zonderKaart && vorm === 'aanwijzen'};
  const kader = kaderLijst(r);
  v.richting = M.richting(doel.anker,kader);
  if (vorm === 'benoemen') {
    let pool = r.lijst.items.map(itemVan);
    if (pool.length < 4) pool = [...pool,...r.lijst.alle.map(itemVan).filter(i => !pool.includes(i))];
    if (pool.length < 4) pool = [...pool,...D().items.filter(i => i.laag === doel.laag && !pool.includes(i))];
    v.opties = M.keuzes(doel,pool,Math.random,4,kader).map(i => i.naam);
    v.juist = doel.naam;
    v.typen = state.typen && !r.toets;
  } else if (vorm === 'koppelen') {
    const paar = r.koppel.paren.find(p => p.includes(id));
    // Oranjestad ligt op twee eilanden: dan kun je niet vragen bij welk eiland het hoort.
    const uniek = r.koppel.paren.filter(p => itemVan(p[1]).naam === itemVan(paar[1]).naam).length === 1;
    const omdraaien = r.index % 2 === 1 && uniek;
    const [vraagId,antwoordId] = omdraaien ? [paar[1],paar[0]] : paar;
    v.vraagId = vraagId;
    v.antwoordId = antwoordId;
    v.omgedraaid = omdraaien;
    const pool = r.koppel.paren.map(p => itemVan(omdraaien ? p[0] : p[1]));
    const goede = itemVan(antwoordId);
    const namen = new Set();
    const los = pool.filter(i => i === goede || (i.naam !== goede.naam && !namen.has(i.naam) && namen.add(i.naam)));
    v.opties = M.keuzes(goede,los,Math.random,4).map(i => i.naam);
    v.juist = itemVan(antwoordId).naam;
  } else if (vorm === 'aanwijzen') {
    const andere = M.RICHTINGEN.filter(x => x !== v.richting);
    const rc = x => [M.RICHTINGEN.indexOf(x) % 3,Math.floor(M.RICHTINGEN.indexOf(x)/3)];
    const ver = x => Math.max(Math.abs(rc(x)[0]-rc(v.richting)[0]),Math.abs(rc(x)[1]-rc(v.richting)[1]));
    const verre = M.schud(andere.filter(x => ver(x) >= 2 && x !== 'midden'));
    const rest = M.schud(andere.filter(x => !verre.includes(x)));
    v.richtingOpties = M.schud([v.richting,...[...verre,...rest].slice(0,3)]);
  }
  if (!r.toets && vorm !== 'aanwijzen') inBeeld(doel);
  r.vraag = v;
}

// Groningen en Utrecht zijn stad én provincie: zeg erbij welke je bedoelt als ze allebei in de lijst staan.
const metSoort = item => state.ronde.lijst.alle.some(id => id !== item.id && itemVan(id).naam === item.naam)
  ? `${item.naam} (${item.bij ?? soortNaam(item).toLowerCase()})` : item.naam;

const vraagTekst = v => {
  const doel = itemVan(v.id);
  if (v.vorm === 'aanwijzen') return v.zonderKaart ? {ask:'Waar ligt deze plek?', big:metSoort(doel)} : {ask:'Wijs aan op de kaart:', big:metSoort(doel)};
  if (v.vorm === 'benoemen') return {ask:'Hoe heet de oranje plek op de kaart?', big:'?'};
  const a = itemVan(v.vraagId);
  const {soortA, soortB = 'hoofdstad'} = state.ronde.koppel;
  const deze = {provincie:'deze provincie', land:'dit land', eiland:'dit eiland'}[soortA];
  const welk = {provincie:'welke provincie', land:'welk land', eiland:'welk eiland'}[soortA];
  if (!v.omgedraaid) return {ask:`Wat is de ${soortB} van ${deze}?`, big:a.naam};
  return {ask:`Van ${welk} is dit de ${soortB}?`, big:a.naam};
};

function renderVraag() {
  const r = state.ronde;
  const v = r.vraag;
  const doel = itemVan(v.id);
  const {ask,big} = vraagTekst(v);
  const nr = r.index+1;
  const vormNaam = VORMEN.find(x => x.id === v.vorm).naam;
  let invoer = '';
  if (v.vorm === 'aanwijzen' && v.zonderKaart) {
    invoer = `<p>Vergelijk met de andere plekken uit deze lijst. Waar ligt ${esc(doel.naam)}?</p>
      <div class="choices">${v.richtingOpties.map(x => keuzeKnop(M.ligging(x).replace(/^in/,'In'),x,v)).join('')}</div>`;
  } else if (v.vorm === 'aanwijzen') {
    invoer = `<p>Klik op de kaart. Met het toetsenbord: ga naar de kaart, schuif met de pijltjes en druk op Enter bij het kruisje.</p>
      ${!v.antwoord ? '<div class="knoppen"><button type="button" class="btn sec" id="zonder">Zonder kaart</button></div>' : ''}`;
  } else if (v.vorm === 'benoemen' && v.typen) {
    invoer = `<p class="sr-only">De gemarkeerde plek ligt ${M.ligging(v.richting)} vergeleken met de andere plekken uit deze lijst.</p>
      <form class="inrow" id="typform"><label class="sr-only" for="typ">Naam van de plek</label>
      <input id="typ" autocomplete="off" spellcheck="false" ${v.antwoord ? 'disabled' : ''} value="${esc(v.getypt ?? '')}">
      <button class="btn" ${v.antwoord ? 'disabled' : ''}>Controleer</button></form>
      <p class="small">Hoofdletters en accenten tellen niet mee.</p>`;
  } else {
    const sr = v.vorm === 'benoemen' ? `<p class="sr-only">De gemarkeerde plek ligt ${M.ligging(v.richting)} vergeleken met de andere plekken uit deze lijst.</p>` : '';
    invoer = `${sr}<div class="choices">${v.opties.map(o => keuzeKnop(o,o,v)).join('')}</div>`;
  }
  const hintKnop = !r.toets && !v.antwoord ? '<button type="button" class="btn sec" id="hint">Hint</button>' : '';
  const verder = v.antwoord ? `<button type="button" class="btn" id="volgende">${r.index+1 >= r.vragen.length ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : '';
  $('#oefen').innerHTML = `
    <div class="card">
      <div class="qhead"><span><strong>${r.toets ? 'Toets' : vormNaam}</strong> · vraag ${nr} van ${r.vragen.length}</span>
        <span class="tag">${esc(r.lijst.naam)}</span><span class="grow"></span>
        <button type="button" class="btn sec" id="stop">Stoppen</button></div>
      <div class="prompt" tabindex="-1"><div class="ask">${esc(ask)}</div><div class="big">${esc(big)}</div></div>
    </div>
    <div class="card">
      ${invoer}
      <div class="fb ${v.fb?.soort ?? ''}" id="fb" role="status">${v.fb?.html ?? ''}</div>
      <div class="knoppen">${hintKnop}${verder}</div>
    </div>`;
  $('#score').textContent = r.toets ? `Toets: vraag ${nr} van ${r.vragen.length}` : `${r.goed} goed van ${r.index + (v.antwoord ? 1 : 0)}`;
  kaartLabel();
  tekenKaart();
}
function keuzeKnop(tekst, waarde, v) {
  let klas = 'choice';
  if (v.antwoord && !state.ronde.toets) {
    const juist = v.vorm === 'aanwijzen' ? v.richting : v.juist;
    if (waarde === juist) klas += ' ok'; else if (waarde === v.antwoord) klas += ' no';
  } else if (v.antwoord && waarde === v.antwoord) klas += ' ok';
  return `<button type="button" class="${klas}" data-keuze="${esc(waarde)}" ${v.antwoord ? 'disabled' : ''}>${esc(tekst)}</button>`;
}

function toonHint() {
  const r = state.ronde, v = r.vraag;
  if (v.hint) return;
  v.hint = true;
  r.hints++;
  const doel = itemVan(v.id);
  let t;
  if (v.vorm === 'aanwijzen') t = `${inZin(doel,true)} ligt ${M.ligging(v.richting)} van de kaart, vergeleken met de andere plekken uit deze lijst.`;
  else if (v.vorm === 'benoemen') t = `De naam begint met een ${v.juist[0] === "'" ? v.juist.slice(0,3) : v.juist[0]}.`;
  else t = `Het antwoord begint met een ${v.juist[0]}.`;
  v.fb = {soort:'hint', html:`<strong>Hint.</strong> ${esc(t)}`};
  renderVraag();
}

function beantwoordAanwijzen(lonlat) {
  const r = state.ronde, v = r.vraag;
  const doel = itemVan(v.id);
  const kandidaten = D().items.filter(toonFilter());
  const uit = M.kijkAanwijzenNa(doel,lonlat,kandidaten,project,STRAAL*dprNu());
  v.klik = lonlat;
  v.gekozen = uit.gekozen;
  rond(uit.goed,uit.goed ? doel.naam : (uit.gekozen?.naam ?? 'een lege plek'));
  if (!r.toets) {
    v.fb = uit.goed
      ? {soort:'good', html:`<strong>Goed!</strong> Dit is ${esc(inZin(doel))}.${doel.feit ? ' ' + esc(doel.feit) : ''}`}
      : {soort:'bad', html:`<strong>Niet goed.</strong> ${uit.gekozen ? `Je wees ${esc(inZin(uit.gekozen))} aan.` : 'Daar ligt geen plek uit deze lijst.'}
         ${esc(inZin(doel,true))} ligt ${M.ligging(v.richting)}: kijk naar de groene markering. Deze plek komt straks terug.`};
    if (!uit.goed) inBeeld(doel);
  }
  naAntwoord();
}

function beantwoordKeuze(waarde) {
  const r = state.ronde, v = r.vraag;
  if (v.antwoord) return;
  const doel = itemVan(v.id);
  if (v.vorm === 'aanwijzen') {
    const goed = waarde === v.richting;
    rond(goed,M.ligging(waarde));
    if (!r.toets) v.fb = goed
      ? {soort:'good', html:`<strong>Goed!</strong> ${esc(inZin(doel,true))} ligt ${M.ligging(v.richting)}.`}
      : {soort:'bad', html:`<strong>Niet goed.</strong> ${esc(inZin(doel,true))} ligt ${M.ligging(v.richting)}. Deze plek komt straks terug.`};
  } else {
    const goed = waarde === v.juist;
    rond(goed,waarde);
    if (!r.toets) v.fb = feedbackNaam(goed,v,doel);
  }
  naAntwoord();
}
function beantwoordTyp(tekst) {
  const r = state.ronde, v = r.vraag;
  if (v.antwoord || !tekst.trim()) return;
  const doel = itemVan(v.id);
  const goed = M.kijkNaamNa(tekst,doel);
  v.getypt = tekst;
  rond(goed,tekst);
  v.fb = feedbackNaam(goed,v,doel);
  naAntwoord();
}
/* Landnamen met een lidwoord in een lopende zin ("het Verenigd Koninkrijk"). Zelfde lijst als LAND_LIDWOORD in bronnen/topografie/namen.py. */
const LIDWOORD = {'Verenigd Koninkrijk':'het', 'Verenigde Staten':'de', 'Filipijnen':'de'};
function inZin(item, begin = false) {
  const l = LIDWOORD[item.naam];
  if (!l) return metSoort(item);
  return (begin ? l[0].toUpperCase() + l.slice(1) : l) + ' ' + item.naam;
}
function feedbackNaam(goed, v, doel) {
  if (v.vorm === 'koppelen') {
    const a = itemVan(v.vraagId), b = itemVan(v.antwoordId), {soortB = 'hoofdstad'} = state.ronde.koppel;
    const zin = v.omgedraaid ? `${a.naam} is de ${soortB} van ${inZin(b)}.` : `De ${soortB} van ${inZin(a)} is ${b.naam}.`;
    return goed ? {soort:'good', html:`<strong>Goed!</strong> ${esc(zin)}`}
      : {soort:'bad', html:`<strong>Niet goed.</strong> ${esc(zin)} Op de kaart zie je ze allebei. Deze vraag komt straks terug.`};
  }
  return goed ? {soort:'good', html:`<strong>Goed!</strong> Dit is ${esc(inZin(doel))}.${doel.feit ? ' ' + esc(doel.feit) : ''}`}
    : {soort:'bad', html:`<strong>Niet goed.</strong> Dit is ${esc(inZin(doel))}. Kijk goed waar het ligt. Deze plek komt straks terug.`};
}

function rond(goed, antwoord) {
  const r = state.ronde, v = r.vraag;
  v.antwoord = String(antwoord);
  v.goed = goed;
  if (goed) r.goed++;
  r.log.push({id:v.id, vorm:v.vorm, goed, antwoord:v.antwoord, vraagId:v.vraagId, hint:v.hint});
  if (!r.toets) {
    zetStand(v.vorm,M.verwerk(standVan(v.vorm),v.id,goed && !v.hint));
    if (!goed) r.vragen = M.naFout(r.vragen.map(x => x.id),r.index,v.id,r.basis).map(id => ({id, vorm:v.vorm}));
  } else {
    v.fb = {soort:'info', html:'Je antwoord is bewaard.'};
  }
}
function naAntwoord() {
  renderVraag();
  $('#volgende')?.focus();
}
function volgende() {
  const r = state.ronde;
  if (r.index+1 >= r.vragen.length) {
    r.klaar = true;
    if (r.toets) {
      const t = {...(voortgang[state.gebied]?.toets ?? {}),[r.lijst.id]:{goed:r.goed, aantal:r.vragen.length, keuze:keuzeTekst(r.lijst)}};
      voortgang = {...voortgang,[state.gebied]:{...(voortgang[state.gebied] ?? {}),toets:t}};
      M.bewaarOpslag(opslag,SLEUTEL.voortgang,voortgang);
    }
    $('#score').textContent = '';
    render();
    $('#oefen h2')?.focus();
    return;
  }
  r.index++;
  maakVraag();
  render();
  document.querySelector('#oefen .prompt')?.focus({preventScroll:true});
  vraagInBeeld();
}

function renderResultaat() {
  const r = state.ronde;
  const fout = r.log.filter(x => !x.goed).length;
  const regels = r.log.map(x => {
    const doel = itemVan(x.id);
    const wat = x.vorm === 'koppelen'
      ? `${itemVan(x.vraagId).naam} – ${itemVan(x.vraagId === x.id ? koppelAnder(x.id) : x.id).naam}`
      : doel.naam;
    return `<li><span class="${x.goed ? 'ok' : 'no'}">${x.goed ? '✓' : '✗'}</span>
      <span>${esc(VORMEN.find(v => v.id === x.vorm).naam)}: ${esc(wat)}${x.goed ? '' : ` <span class="small">(jouw antwoord: ${esc(x.antwoord)})</span>`}</span>
      <button type="button" data-toon="${x.id}">Toon op de kaart</button></li>`;
  }).join('');
  const zin = r.toets
    ? `Je score: <strong>${r.goed} van ${r.vragen.length}</strong>.`
    : fout === 0 ? 'Alles goed in deze ronde.' : `Je had ${fout} ${fout === 1 ? 'fout' : 'fouten'}. Die plekken komen in de volgende ronde vaker terug.`;
  $('#oefen').innerHTML = `
    <div class="card">
      <h2 tabindex="-1">${r.toets ? 'Toets klaar' : 'Ronde klaar'}</h2>
      <div class="sumgrid"><div><b>${r.goed}</b>goed</div><div><b>${fout}</b>fout</div><div><b>${r.toets ? '–' : r.hints}</b>hints</div></div>
      <p>${zin}</p>
      <ul class="reslist">${regels}</ul>
      <div class="knoppen"><button type="button" class="btn" id="opnieuw">${r.toets ? 'Maak de toets opnieuw' : 'Nog een ronde'}</button>
        <button type="button" class="btn sec" id="terug">Andere lijst of vraagvorm</button></div>
    </div>`;
}
function koppelAnder(id) {
  const p = state.ronde.koppel.paren.find(x => x.includes(id));
  return p[0] === id ? p[1] : p[0];
}

// ---------- Voor de docent ----------
function renderDocent() {
  const d = D();
  const weg = Object.entries(d.weggelaten);
  const groep = l => `<fieldset><legend>${esc(l.naam)}</legend><div class="vinkjes">
      ${l.items.map(id => `<label class="vinkje"><input type="checkbox" value="${id}" ${state.docent?.gebied === state.gebied && state.docent.items.includes(id) ? 'checked' : ''}> ${esc(itemVan(id).naam)}</label>`).join('')}
    </div></fieldset>`;
  const prov = d.lijsten.filter(l => l.provincie);
  const groepen = d.lijsten.filter(l => !l.provincie && l.id !== 'basis').map(groep).join('')
    + (prov.length ? `<details class="uitklap"><summary>Plaatsen per ${state.gebied === 'caribisch' ? 'eiland' : 'provincie'}</summary><div class="docentlijst">${prov.map(groep).join('')}</div></details>` : '');
  $('#docentinhoud').innerHTML = `
    <h3>Wat je hier oefent</h3>
    <p>Drie gebieden: Nederland, Europa en de wereld. Per gebied zijn er lijsten (provincies, steden, landen, zeeën, rivieren en meer).
    Vier vraagvormen: aanwijzen, benoemen, koppelen (land of provincie met hoofdstad) en een toets. Een ronde heeft ${RONDE} vragen.
    Een fout komt in dezelfde ronde drie vragen later terug en daarna in volgende rondes vaker (herhaling met bakjes).
    Voortgang blijft alleen in deze browser (localStorage). Er gaat niets naar een server.</p>
    <p><strong>Per provincie:</strong> kies bij <em>Provincie of eiland</em> een provincie. Vrij proberen en Oefenen gaan dan allebei alleen over die provincie en de kaart zoomt in. Bij <em>Kies welke plekken meedoen</em> vink je plekken aan of uit;
    <em>Alleen de basislijst</em> zet de extra plaatsen uit. De keuze blijft in deze browser bewaard. Met <em>Kopieer een link met deze keuze</em> geef je precies die plekken aan je leerlingen.</p>
    <p>De toets is een vaste set van hoogstens 12 vragen per lijst: elke keer dezelfde plekken in dezelfde volgorde. Er is geen hulp en de score komt aan het eind.</p>
    <p>Toegankelijk: Benoemen en Koppelen werken met toetsenbord en schermlezer. Bij Benoemen hoort de schermlezer de ligging in windrichtingen; de andere keuzes liggen dan in een ander deel van de kaart.
    Voor Aanwijzen is er <em>Zonder kaart</em>: de leerling kiest de ligging in windrichtingen. Met het toetsenbord kan het ook op de kaart: schuif met de pijltjes en druk op Enter bij het kruisje.</p>
    <h3>Docentlijst maken (${esc(gebiedNaam())})</h3>
    <div class="docentlijst" id="docentlijst">
      <p>Vink de plekken aan die je wilt oefenen. Je krijgt een link. Leerlingen die die link openen, zien bovenaan de lijst <em>Lijst van je docent</em>.
      De lijst zit alleen in de link; er gaat niets naar een server. Kies bovenaan eerst het gebied.</p>
      ${groepen}
      <div class="knoppen"><button type="button" class="btn" id="maaklink">Maak de link</button><button type="button" class="btn sec" id="kopieer" disabled>Kopieer</button></div>
      <label class="veld" for="docentlink">Link voor je leerlingen<input type="text" id="docentlink" readonly></label>
      <p class="small" id="docentstatus" role="status"></p>
    </div>
    <h3>Zo zijn de lijsten gekozen</h3>
    <p><em>Hele basislijst</em> volgt de Nederlandse plekken uit de basislijst topografie van Cito en het KNAG (2008), die leerlingen op de basisschool leren.
    De extra plaatsen per provincie zijn een eigen keuze op grootte en spreiding. De Randstad heeft geen officiële grens: dat vlak is een schets.
    Voor Rijnmond, Twente en Zeeuws-Vlaanderen is de regio-indeling van het CBS gebruikt.</p>
    <p>De andere lijsten zijn zelf samengesteld, niet overgenomen uit een lesmethode of atlas. Grote steden: de 25 grootste gemeenten op 1 januari 2024 (CBS),
    zonder gemeenten die naar een streek heten (Haarlemmermeer, Zaanstad, Westland). Europa: alle landen behalve de dwergstaten (Andorra, Liechtenstein, Monaco, San Marino, Vaticaanstad).
    Wereld: de 20 grootste landen naar oppervlakte en de 15 grootste naar inwoners (Natural Earth), zonder Antarctica en Groenland.
    Rivieren, zeeën en gebergten: een eigen keuze van grote en bekende namen.</p>
    <p>Nederlandse namen staan in een eigen, met de hand gecontroleerde tabel (exoniemen zoals Wenen, Praag, Peking, Donau, Pyreneeën).
    Een feitje staat er alleen als het in de brondata staat (inwoners van CBS of Natural Earth). Een grote stad ligt op het gewogen midden van de dichtst bebouwde buurten van de gemeente, een andere plaats op het midden van de woonkern.</p>
    ${weg.length ? `<p>Bewust weggelaten: ${weg.map(([n,r]) => `de hoofdstad van ${esc(n)} (${esc(r)})`).join('; ')}.</p>` : ''}
    <h3>Bronnen en licenties</h3>
    <p><a class="bron" href="https://www.naturalearthdata.com/">Natural Earth</a>: landen, zeeën, oceanen, rivieren, gebergten, werelddelen en hoofdsteden. Publiek domein. Made with Natural Earth.</p>
    <p><a class="bron" href="https://www.pdok.nl/">PDOK</a>: Kadaster Bestuurlijke Gebieden (provincies) en CBS Wijken en Buurten 2024 (gemeenten, inwoners, land en water, buurten). Licentie: <a class="bron" href="https://creativecommons.org/licenses/by/4.0/deed.nl">CC BY 4.0</a>, bron Kadaster en CBS.
    Ook via PDOK: Kadaster TOP500NL (plaatsen, meren, Schiphol, Afsluitdijk), CBS Bevolkingskernen 2021 (kleine plaatsen) en CBS Gebiedsindelingen 2024 (streken), CC BY 4.0;
    Nationaal Wegenbestand Vaarwegen van Rijkswaterstaat (rivieren en kanalen), CC0; Nationale Parken en Natura 2000 van RVO (De Biesbosch en de Veluwe), publiek domein.</p>
    <p>Reliëf: Natural Earth Shaded Relief (publiek domein), dezelfde beelden als in <a class="bron" href="../../geschiedenis/tijdreislab/index.html">Grenzen door de tijd</a>.</p>
    <p>Caribisch deel van het Koninkrijk: kusten van Aruba, Bonaire en Curaçao uit <a class="bron" href="https://www.geoboundaries.org/">geoBoundaries</a> (CC BY 4.0);
    Sint Maarten van het ministerie VROMI van Sint Maarten via <a class="bron" href="https://data.humdata.org/dataset/cod-ab-sxm">HDX</a> (CC BY-IGO); Saint-Martin van geo.api.gouv.fr (Licence Ouverte);
    Saba en Sint Eustatius uit ESA WorldCover 2021 (© ESA WorldCover project, bevat gewijzigde Copernicus Sentinel-gegevens, CC BY 4.0); ligging van plaatsen uit <a class="bron" href="https://www.geonames.org/">GeoNames</a> (CC BY 4.0).
    Welke plekken op de eilanden meedoen, is een eigen keuze.</p>
    <p>De kaart is vereenvoudigd: kusten en grenzen kunnen enkele honderden meters (Nederland) tot tientallen kilometers (wereld) afwijken. De Maas loopt hier door via de Bergsche Maas en de Nieuwe Waterweg is getekend met Het Scheur en de Maasmond erbij.</p>`;
}
// Dezelfde plek kan in meer lijsten staan (Zwolle is stad én hoofdstad): vink hem overal tegelijk aan of uit.
$('#docentinhoud').addEventListener('change',event => {
  if (event.target.type !== 'checkbox') return;
  for (const v of document.querySelectorAll(`#docentlijst input[value="${event.target.value}"]`)) v.checked = event.target.checked;
});
$('#docentinhoud').addEventListener('click',async event => {
  if (event.target.id === 'maaklink') {
    const ids = [...document.querySelectorAll('#docentlijst input[type=checkbox]:checked')].map(i => i.value);
    const uniek = [...new Set(ids)];
    if (!uniek.length) { $('#docentstatus').textContent = 'Vink eerst minstens één plek aan.'; return; }
    $('#docentlink').value = M.docentLink(location.href,state.gebied,uniek);
    $('#kopieer').disabled = false;
    $('#docentstatus').textContent = `De link is klaar: ${uniek.length} plekken.`;
  }
  if (event.target.id === 'kopieer') {
    try { await navigator.clipboard.writeText($('#docentlink').value); $('#docentstatus').textContent = 'De link staat op het klembord.'; }
    catch { $('#docentlink').select(); $('#docentstatus').textContent = 'Kopiëren lukt niet automatisch. De link is geselecteerd: kopieer hem met Ctrl+C.'; }
  }
});

// ---------- start ----------
async function start() {
  const zoek = new URLSearchParams(location.search);
  const gevraagd = zoek.get('gebied');
  if (GEBIEDEN.some(g => g.id === gevraagd)) { state.gebied = gevraagd; state.deel = ''; }
  if (!GEBIEDEN.some(g => g.id === state.gebied)) state.gebied = 'nederland';
  await laad(state.gebied);
  // Eerder gekozen provincie: die stond tot 17-12-2026 in de lijstkeuze.
  const oud = D().lijsten.find(l => l.id === state.lijst[state.gebied] && l.provincie);
  if (oud && !gevraagd) state.deel = oud.provincie;
  if (oud) delete state.lijst[state.gebied];
  if (!D().items.some(i => i.id === state.deel)) state.deel = '';
  const link = M.leesDocentLink(location.search,{[state.gebied]:D().items.map(i => i.id)});
  let tab = zoek.get('tab') === 'oefen' ? 'oefen' : 'vrij';
  if (link?.items.length) {
    state.docent = link;
    state.deel = '';
    state.lijst[state.gebied] = 'docent';
    tab = 'oefen';
  }
  cam.zet(D().gebied.bereik,GEBIEDEN.find(g => g.id === state.gebied).maxZoom);
  renderGebieden();
  renderDocent();
  kiesTab(tab);
}
await start();
