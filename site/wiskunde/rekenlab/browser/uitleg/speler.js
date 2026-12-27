// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenspeler: uitleg in stappen met een bewegend SVG-beeld.
// Gebruik: maakStappenspeler({titel, stappen:[tekst...], beelden:[scène...]})
// beelden heeft één scène meer dan stappen: de eerste scène is de beginsituatie.
// Een scène mag een eigen `duur` hebben (ms, voor een langere beweging). `maat: [breedte, hoogte]` op de eerste scène
// kiest een ander tekenvel: op 400 breed is tekst ook op een telefoon goed te lezen.
import {BREEDTE, HOOGTE, tekenScene, mengScenes} from './beelden.js';

const DUUR = 700;          // ms per overgang, als de scène zelf geen `duur` heeft
const PAUZE = 3800;        // ms per stap bij afspelen (plus wat een langere overgang extra kost)

function rustigeBeweging(){
 try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
}

const MODELNAMEN = {strook:'Strook', taart:'Taart'};
const MODEL_SLEUTEL = 'rekenlab_beeldmodel';
function leesModel(){ try { return localStorage.getItem(MODEL_SLEUTEL); } catch { return null; } }
function bewaarModel(m){ try { localStorage.setItem(MODEL_SLEUTEL, m); } catch {} }

// beelden: een lijst scènes, of per model een lijst, bijvoorbeeld {strook:[...], taart:[...]}.
export function maakStappenspeler({titel = '', inleiding = '', stappen = [], beelden = []}){
 const teksten = [inleiding || 'Bekijk het voorbeeld. Klik op Volgende of Speel af.', ...stappen];
 const varianten = Array.isArray(beelden) ? {standaard: beelden} : beelden;
 const modellen = Object.keys(varianten);
 let model = modellen.includes(leesModel()) ? leesModel() : modellen[0];
 beelden = varianten[model];
 const totaal = Math.min(teksten.length, ...modellen.map(m => varianten[m].length));
 const fig = document.createElement('figure');
 fig.className = 'stappenspeler';
 const svgNS = 'http://www.w3.org/2000/svg';
 const svg = document.createElementNS(svgNS, 'svg');
 svg.setAttribute('viewBox', `0 0 ${BREEDTE} ${HOOGTE}`);
 svg.setAttribute('role', 'img');
 svg.classList.add('sp-beeld');
 const cap = document.createElement('figcaption');
 const teller = document.createElement('p');
 teller.className = 'sp-teller';
 const tekst = document.createElement('p');
 tekst.className = 'sp-tekst';
 tekst.setAttribute('aria-live', 'polite');
 const knoppen = document.createElement('div');
 knoppen.className = 'sp-knoppen';
 const maakKnop = (label, klasse = 'ol-btn-ghost') => {
  const k = document.createElement('button');
  k.type = 'button'; k.className = klasse; k.textContent = label;
  knoppen.append(k); return k;
 };
 const vorige = maakKnop('Vorige');
 const speel = maakKnop('Speel af', 'ol-btn');
 const volgende = maakKnop('Volgende');
 const opnieuw = maakKnop('Opnieuw');
 cap.append(teller, tekst, knoppen);
 if(modellen.length > 1){
  const keuze = document.createElement('div');
  keuze.className = 'sp-model';
  keuze.setAttribute('role', 'group');
  keuze.setAttribute('aria-label', 'Kies de tekening');
  const label = document.createElement('span');
  label.textContent = 'Tekening:';
  keuze.append(label);
  for(const m of modellen){
   const k = document.createElement('button');
   k.type = 'button'; k.className = 'ol-btn-ghost'; k.dataset.model = m;
   k.textContent = MODELNAMEN[m] || m;
   k.setAttribute('aria-pressed', String(m === model));
   k.addEventListener('click', () => {
    model = m; beelden = varianten[m]; bewaarModel(m); cancelAnimationFrame(animatie);
    for(const b of keuze.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.model === m));
    teken(beelden[stap]);
   });
   keuze.append(k);
  }
  fig.append(keuze);
 }
 fig.append(svg, cap);

 let stap = 0, animatie = 0, klok = 0, speelt = false;

 function teken(scene){
  svg.setAttribute('viewBox', `0 0 ${(beelden[0].maat || [BREEDTE, HOOGTE]).join(' ')}`);
  svg.innerHTML = tekenScene(scene);
 }
 function toon(nieuw, vloeiend = true){
  const van = beelden[stap], terug = nieuw < stap;
  stap = Math.max(0, Math.min(totaal - 1, nieuw));
  const naar = beelden[stap];
  teller.textContent = stap === 0 ? `Voorbeeld · ${totaal - 1} stappen` : `Stap ${stap} van ${totaal - 1}`;
  tekst.textContent = teksten[stap];
  svg.setAttribute('aria-label', `${titel}. ${teksten[stap]}`);
  vorige.disabled = stap === 0;
  volgende.disabled = stap === totaal - 1;
  cancelAnimationFrame(animatie);
  if(!vloeiend || rustigeBeweging() || van === naar){ teken(naar); return; }
  const start = performance.now(), duur = terug ? DUUR : naar.duur || DUUR;
  const frame = nu => {
   const t = Math.min(1, (nu - start) / duur);
   const zacht = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
   teken(t >= 1 ? naar : mengScenes(van, naar, zacht));
   if(t < 1) animatie = requestAnimationFrame(frame);
  };
  animatie = requestAnimationFrame(frame);
 }
 function stop(){
  speelt = false; clearTimeout(klok);
  speel.textContent = 'Speel af';
  speel.setAttribute('aria-pressed', 'false');
 }
 function verder(){
  if(!speelt) return;
  if(stap >= totaal - 1){ stop(); return; }
  toon(stap + 1);
  klok = setTimeout(verder, PAUZE + Math.max(0, (beelden[stap].duur || DUUR) - DUUR));
 }
 speel.addEventListener('click', () => {
  if(speelt){ stop(); return; }
  speelt = true;
  speel.textContent = 'Pauze';
  speel.setAttribute('aria-pressed', 'true');
  if(stap >= totaal - 1) toon(0, false);
  klok = setTimeout(verder, stap === 0 ? 600 : 0);
 });
 vorige.addEventListener('click', () => { stop(); toon(stap - 1); });
 volgende.addEventListener('click', () => { stop(); toon(stap + 1); });
 opnieuw.addEventListener('click', () => { stop(); toon(0, false); });
 speel.setAttribute('aria-pressed', 'false');
 toon(0, false);
 return fig;
}
