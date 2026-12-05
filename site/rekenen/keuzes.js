// Zelf kiezen: grootheid en eenheid (#584) en assen van een grafiek aflezen (#585).
// Los van de Rekenlab-motor: geen munten. De eerste poging telt als "zelfstandig goed".
// Gebruik: startKeuzes(element, 'grootheid' | 'assen')

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const schud = a => { const b = [...a]; for(let i = b.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

const GROOTHEID_VAN = {mm:'lengte', cm:'lengte', m:'lengte', km:'lengte', g:'massa', kg:'massa', ton:'massa', mL:'inhoud', L:'inhoud', 'cm³':'inhoud', 'm²':'oppervlakte', 'cm²':'oppervlakte', s:'tijd', minuut:'tijd', uur:'tijd', dag:'tijd', '°C':'temperatuur', 'km/h':'snelheid'};
const GROOTHEDEN = ['lengte', 'massa', 'inhoud', 'oppervlakte', 'tijd', 'temperatuur', 'snelheid'];
const EENHEDEN = Object.keys(GROOTHEID_VAN);

// Situaties: goed = de handigste eenheid(en); kan = klopt wel, maar is onhandig.
const SITUATIES = [
 {t:'Hoeveel water past er in een emmer?', g:'inhoud', goed:['L'], kan:['mL', 'cm³']},
 {t:'Hoe zwaar is een appel?', g:'massa', goed:['g'], kan:['kg']},
 {t:'Hoe lang duurt een voetbalwedstrijd?', g:'tijd', goed:['minuut'], kan:['uur', 's']},
 {t:'Hoe ver is het van Utrecht naar Amsterdam?', g:'lengte', goed:['km'], kan:['m']},
 {t:'Hoe warm is het buiten?', g:'temperatuur', goed:['°C'], kan:[]},
 {t:'Hoe groot is de vloer van je slaapkamer?', g:'oppervlakte', goed:['m²'], kan:['cm²']},
 {t:'Hoe hard rijdt een scooter?', g:'snelheid', goed:['km/h'], kan:[]},
 {t:'Hoe dik is een euromunt?', g:'lengte', goed:['mm'], kan:['cm']},
 {t:'Hoe zwaar is een vrachtwagen?', g:'massa', goed:['ton'], kan:['kg']},
 {t:'Hoeveel medicijn zit er in een theelepel?', g:'inhoud', goed:['mL'], kan:['cm³']},
 {t:'Hoe lang is een schoolbank?', g:'lengte', goed:['cm', 'm'], kan:['mm']},
 {t:'Hoe lang duurt een sprint van 100 meter?', g:'tijd', goed:['s'], kan:[]},
 {t:'Hoe groot is een postzegel?', g:'oppervlakte', goed:['cm²'], kan:[]},
 {t:'Hoe lang duurt de zomervakantie?', g:'tijd', goed:['dag'], kan:['uur']}
];

// Grafieken: x- en y-as met grootheid, eenheid en stap per streepje.
const GRAFIEKEN = [
 {titel:'Een kop thee koelt af', x:['tijd', 'minuut', 5], y:['temperatuur', '°C', 20], punten:[[0,90],[5,70],[10,56],[15,46],[20,39],[25,34],[30,30]], xmax:30, ymax:100},
 {titel:'Een fietstocht', x:['tijd', 'uur', 1], y:['lengte', 'km', 10], punten:[[0,0],[1,15],[2,32],[3,40],[4,58],[5,70]], xmax:5, ymax:80},
 {titel:'Een plant groeit', x:['tijd', 'dag', 2], y:['lengte', 'cm', 5], punten:[[0,2],[2,4],[4,7],[6,12],[8,18],[10,23],[12,26]], xmax:12, ymax:30},
 {titel:'Een emmer loopt vol', x:['tijd', 's', 10], y:['inhoud', 'L', 2], punten:[[0,0],[10,2.5],[20,5],[30,7.5],[40,10],[50,12]], xmax:50, ymax:12},
 {titel:'Een hardloper traint', x:['tijd', 'minuut', 10], y:['lengte', 'km', 2], punten:[[0,0],[10,2],[20,4.2],[30,6],[40,7.6],[50,9.5],[60,11]], xmax:60, ymax:12},
 {titel:'Een baby wordt gewogen', x:['tijd', 'dag', 5], y:['massa', 'kg', 0.5], punten:[[0,3.5],[5,3.4],[10,3.6],[15,3.8],[20,4.1],[25,4.3],[30,4.6]], xmax:30, ymax:5}
];
const kort = {minuut:'min', uur:'u', dag:'dag', s:'s'};

function grafiekSvg(gr){
 const X = v => 70 + v / gr.xmax * 400, Y = v => 220 - v / gr.ymax * 180;
 let s = `<svg viewBox="0 0 520 270" class="kz-grafiek" role="img" aria-label="Grafiek: ${esc(gr.titel)}. De assen hebben streepjes met getallen. De namen van de assen zijn weggelaten.">`;
 for(let v = 0; v <= gr.xmax + 1e-9; v += gr.x[2]) s += `<line x1="${X(v)}" y1="220" x2="${X(v)}" y2="226" class="kz-as"/><text x="${X(v)}" y="244" text-anchor="middle">${String(v).replace('.', ',')}</text>`;
 for(let v = 0; v <= gr.ymax + 1e-9; v += gr.y[2]) s += `<line x1="64" y1="${Y(v)}" x2="70" y2="${Y(v)}" class="kz-as"/><line x1="70" y1="${Y(v)}" x2="470" y2="${Y(v)}" class="kz-raster"/><text x="58" y="${Y(v) + 5}" text-anchor="end">${String(v).replace('.', ',')}</text>`;
 s += `<line x1="70" y1="220" x2="480" y2="220" class="kz-as"/><line x1="70" y1="220" x2="70" y2="28" class="kz-as"/>`;
 s += `<text x="490" y="226" class="kz-vet">?</text><text x="70" y="20" text-anchor="middle" class="kz-vet">?</text>`;
 s += `<path d="${gr.punten.map(([a, b], i) => `${i ? 'L' : 'M'}${X(a)} ${Y(b)}`).join(' ')}" class="kz-lijn"/>`;
 return s + '</svg>';
}

function keuze(id, label, opties){
 return `<p class="ol-row kz-keuze"><label for="${id}">${label}</label> <select id="${id}" class="ol-input kz-select"><option value="">kies…</option>${opties.map(o => `<option>${esc(o)}</option>`).join('')}</select></p>`;
}

export function startKeuzes(root, soort){
 const kaart = document.createElement('section');
 kaart.className = 'ol-card kz';
 kaart.setAttribute('aria-labelledby', 'kz-kop');
 const kop = soort === 'grootheid' ? 'Zelf kiezen: grootheid en eenheid' : 'Zelf aflezen: de assen van een grafiek';
 const uitleg = soort === 'grootheid' ? 'Wat ga je meten, en in welke eenheid? Kies zelf.' : 'Bij deze grafiek ontbreken de namen van de assen. Kies per as de grootheid, de eenheid en de stap per streepje.';
 kaart.innerHTML = `<h2 id="kz-kop">${kop}</h2><p class="ol-muted">${uitleg} Je eerste poging telt als zelfstandig. Deze opgaven tellen niet mee voor munten.</p>
  <div class="kz-werk"></div>
  <div class="cf-knoppen"><button type="button" class="ol-btn" data-actie="controleer">Controleer</button> <button type="button" class="ol-btn-ghost" data-actie="nieuw">Volgende</button></div>
  <div class="kz-fb" aria-live="polite"></div><p class="ol-muted kz-score"></p>`;
 root.append(kaart);
 const werk = kaart.querySelector('.kz-werk'), fb = kaart.querySelector('.kz-fb'), score = kaart.querySelector('.kz-score');
 let rij = schud(soort === 'grootheid' ? SITUATIES : GRAFIEKEN), nr = -1, item, eerste, zelf = 0, gedaan = 0, magFocus = false;
 function nieuw(){
  nr = (nr + 1) % rij.length; item = rij[nr]; eerste = true; fb.innerHTML = '';
  if(soort === 'grootheid'){
   werk.innerHTML = `<p class="kz-vraag"><strong>${esc(item.t)}</strong></p>` + keuze('kz-g', 'Grootheid:', GROOTHEDEN) + keuze('kz-e', 'Eenheid:', EENHEDEN);
  } else {
   const stappen = [...new Set([item.x[2], item.y[2], 0.5, 1, 2, 5, 10, 20, 50].map(String))].sort((a, b) => a - b).map(v => v.replace('.', ','));
   const tijdEenheden = ['s', 'minuut', 'uur', 'dag'], ander = ['°C', 'km', 'cm', 'L', 'kg', 'g', 'm'];
   werk.innerHTML = `<p class="kz-vraag"><strong>${esc(item.titel)}</strong></p>${grafiekSvg(item)}
    <div class="kz-assen"><fieldset><legend>Horizontale as</legend>${keuze('kz-xg', 'Grootheid:', GROOTHEDEN)}${keuze('kz-xe', 'Eenheid:', [...tijdEenheden, ...ander])}${keuze('kz-xs', 'Stap per streepje:', stappen)}</fieldset>
    <fieldset><legend>Verticale as</legend>${keuze('kz-yg', 'Grootheid:', GROOTHEDEN)}${keuze('kz-ye', 'Eenheid:', [...tijdEenheden, ...ander])}${keuze('kz-ys', 'Stap per streepje:', stappen)}</fieldset></div>
`;
  }
  if(magFocus) werk.querySelector('select')?.focus();
 }
 const waarde = id => werk.querySelector('#' + id)?.value || '';
 function oordeel(){
  werk.querySelectorAll('select').forEach(s => s.classList.remove('cf-fout', 'cf-goed'));
  const fout = (id, tekst, uitleg) => { werk.querySelector('#' + id)?.classList.add('cf-fout'); return {goed:false, tekst, uitleg, veld:werk.querySelector('#' + id)}; };
  if(soort === 'grootheid'){
   const g = waarde('kz-g'), e = waarde('kz-e');
   if(!g) return fout('kz-g', 'Kies eerst een grootheid.', '');
   if(!e) return fout('kz-e', 'Kies ook een eenheid.', '');
   if(g !== item.g) return fout('kz-g', `Je meet hier geen ${g}.`, `Denk na: wat wil je weten? Hier gaat het om ${item.g}.`);
   if(GROOTHEID_VAN[e] !== item.g) return fout('kz-e', `${e} hoort niet bij ${item.g}.`, `${e} is een eenheid van ${GROOTHEID_VAN[e]}. Kies een eenheid van ${item.g}.`);
   if(!item.goed.includes(e)) return fout('kz-e', `${e} kan wel, maar is niet handig.`, `Met ${item.goed.join(' of ')} krijg je een getal dat je je beter kunt voorstellen.`);
   return {goed:true, tekst:`${item.g} in ${e}.`, uitleg:'Die keuze past bij de vraag.'};
  }
  for(const [as, naam, [g, e, s]] of [['x', 'horizontale', item.x], ['y', 'verticale', item.y]]){
   const kg = waarde(`kz-${as}g`), ke = waarde(`kz-${as}e`), ks = waarde(`kz-${as}s`).replace(',', '.');
   if(!kg || !ke || !ks) return fout(`kz-${as}${!kg ? 'g' : !ke ? 'e' : 's'}`, `Vul bij de ${naam} as alles in.`, '');
   const andere = as === 'x' ? item.y : item.x;
   if(kg === andere[0] && ke === andere[1]) return fout(`kz-${as}g`, 'Je hebt de assen verwisseld.', `Op de horizontale as staat meestal de tijd. Hier is dat ${item.x[0]} in ${item.x[1]}.`);
   if(kg !== g) return fout(`kz-${as}g`, `De ${naam} as klopt niet.`, `Kijk naar de titel: "${item.titel}". Op de ${naam} as staat ${g}.`);
   if(ke !== e) return fout(`kz-${as}e`, `De eenheid op de ${naam} as klopt niet.`, GROOTHEID_VAN[ke] !== g ? `${ke} is geen eenheid van ${g}.` : `Denk aan de situatie en de getallen langs de as. Hier is het ${e}.`);
   if(Number(ks) !== s) return fout(`kz-${as}s`, `De stap op de ${naam} as klopt niet.`, `Neem twee streepjes naast elkaar en trek de getallen van elkaar af. Hier is dat ${String(s).replace('.', ',')}.`);
  }
  return {goed:true, tekst:`Horizontaal: ${item.x[0]} in ${item.x[1]}, stap ${String(item.x[2]).replace('.', ',')}. Verticaal: ${item.y[0]} in ${item.y[1]}, stap ${String(item.y[2]).replace('.', ',')}.`, uitleg:''};
 }
 function controleer(){
  const r = oordeel();
  if(r.goed !== false || (r.uitleg !== '' || !/^(Kies|Vul)/.test(r.tekst))){
   if(eerste){ gedaan++; if(r.goed) zelf++; eerste = false; }
  }
  if(r.goed) werk.querySelectorAll('select').forEach(s => s.classList.add('cf-goed'));
  fb.innerHTML = `<div class="ol-feedback ${r.goed ? 'is-goed' : 'is-fout'}"><span class="ol-fb-icon" aria-hidden="true">${r.goed ? '✓' : '✗'}</span><p><strong>${r.goed ? 'Goed.' : 'Nog niet.'}</strong> ${esc(r.tekst)} ${esc(r.uitleg)}${r.goed ? ' Kies Volgende.' : ''}</p></div>`;
  score.textContent = gedaan ? `Zelfstandig goed bij de eerste poging: ${zelf} van ${gedaan}.` : '';
  if(!r.goed) r.veld?.focus();
 }
 kaart.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  magFocus = true;
  if(b.dataset.actie === 'nieuw') nieuw(); else if(b.dataset.actie === 'controleer') controleer();
 });
 nieuw();
 return kaart;
}

export const _test = {SITUATIES, GRAFIEKEN, GROOTHEID_VAN};
