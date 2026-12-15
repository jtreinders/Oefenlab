// Venster met een echte atlaskaart (Shepherd, 1926). Zoomen en schuiven met knoppen, muis, touch en toetsenbord.
// Gebruikt de zoomrekening van zoom.js; de coördinaten zijn hier pixels van de scan.
import {camera,maxZoom} from './zoom.js';
import {oudeKaarten,bronregel,waarschuwing,atlasBron} from './oude-kaarten.js';

const stap = 1.6;
let venster = null;

function maak() {
  const d = document.createElement('dialog');
  d.className = 'oude-kaart';
  d.setAttribute('aria-labelledby','oude-kaart-titel');
  d.innerHTML = `<div class="ok-kop">
      <h2 id="oude-kaart-titel"></h2>
      <button type="button" class="btn sec" data-ok="sluit">Sluiten</button>
    </div>
    <p class="ok-engels"><span lang="en"></span> <span class="ok-vertaling"></span></p>
    <p class="ok-opdracht"></p>
    <div class="kaartzoom" role="group" aria-label="Zoomen op de oude kaart">
      <button type="button" class="btn sec" data-ok="in" aria-label="Inzoomen">+</button>
      <button type="button" class="btn sec" data-ok="uit" aria-label="Uitzoomen">−</button>
      <button type="button" class="btn sec" data-ok="passend">Passend</button>
      <span class="kaartzoom-stand small" aria-live="polite"></span>
      <details class="info"><summary aria-label="Hoe zoom je?">?</summary><p>Zoom met + en −, met het scrollwiel,
      met dubbelklikken of door te knijpen met twee vingers. Schuif de kaart door te slepen. Met het toetsenbord:
      klik eerst op de kaart, gebruik dan + en − en de pijltjestoetsen. Met 0 staat de kaart weer passend.</p></details>
    </div>
    <div class="ok-beeld" tabindex="0" role="group" aria-roledescription="kaart" aria-describedby="oude-kaart-hulp">
      <img alt="" draggable="false">
    </div>
    <span id="oude-kaart-hulp" hidden>Zoom met plus en min, schuif met de pijltjestoetsen.</span>
    <p class="small ok-let-op">${waarschuwing}</p>
    <p class="small ok-bron"></p>`;
  document.body.append(d);

  const beeld = d.querySelector('.ok-beeld');
  const img = beeld.querySelector('img');
  const stand = d.querySelector('.kaartzoom-stand');
  let kaart = null;
  let knop = null;
  const cam = camera(k => [0,0,k.breed,k.hoog], () => 'oude-kaart');

  function teken() {
    const [x0,y0] = cam.bounds();
    const z = cam.zoom;
    img.style.transform = `scale(${z}) translate(${-x0/kaart.breed*100}%,${-y0/kaart.hoog*100}%)`;
    stand.textContent = `Zoom ${Math.round(z*10)/10}×`;
    d.querySelector('[data-ok=in]').disabled = z >= maxZoom['oude-kaart'];
    d.querySelector('[data-ok=uit]').disabled = z <= 1;
    d.querySelector('[data-ok=passend]').disabled = z <= 1;
    beeld.style.touchAction = z > 1 ? 'none' : 'pan-y';
  }
  // Van een plek op het scherm naar pixels van de scan.
  const opKaart = (clientX,clientY) => {
    const r = beeld.getBoundingClientRect();
    const [x0,y0,x1,y1] = cam.bounds();
    return [x0+(clientX-r.left)/r.width*(x1-x0), y0+(clientY-r.top)/r.height*(y1-y0)];
  };
  const perSchermpixel = () => (cam.bounds()[2]-cam.bounds()[0])/beeld.getBoundingClientRect().width;

  d.addEventListener('click',event => {
    const actie = event.target.closest('[data-ok]')?.dataset.ok;
    if (!actie) return;
    if (actie === 'sluit') { d.close(); return; }
    if (actie === 'passend') cam.passend();
    else cam.zoomRond(actie === 'in' ? stap : 1/stap);
    teken();
    if (event.target.closest('button').disabled) beeld.focus();
  });
  d.addEventListener('close',() => knop?.focus());

  beeld.addEventListener('keydown',event => {
    const [x0,y0,x1,y1] = cam.bounds();
    const dx = (x1-x0)*.15, dy = (y1-y0)*.15;
    const schuif = {ArrowLeft:[-dx,0],ArrowRight:[dx,0],ArrowUp:[0,-dy],ArrowDown:[0,dy]}[event.key];
    if (schuif) cam.schuif(...schuif);
    else if (event.key === '+' || event.key === '=') cam.zoomRond(stap);
    else if (event.key === '-' || event.key === '_') cam.zoomRond(1/stap);
    else if (event.key === '0' || event.key === 'Home') cam.passend();
    else return;
    event.preventDefault();
    teken();
  });
  beeld.addEventListener('wheel',event => {
    event.preventDefault();
    cam.zoomRond(Math.exp(-event.deltaY/300),opKaart(event.clientX,event.clientY));
    teken();
  },{passive:false});
  beeld.addEventListener('dblclick',event => {
    event.preventDefault();
    cam.zoomRond(event.shiftKey ? 1/stap : stap,opKaart(event.clientX,event.clientY));
    teken();
  });

  // Slepen en knijpen
  const wijzers = new Map();
  let vorige = null;
  const toestand = () => {
    const punten = [...wijzers.values()];
    const midden = punten.reduce(([x,y],[a,b]) => [x+a/punten.length,y+b/punten.length],[0,0]);
    const afstand = punten.length > 1 ? Math.hypot(punten[0][0]-punten[1][0],punten[0][1]-punten[1][1]) : 0;
    return {midden,afstand,aantal:punten.length};
  };
  beeld.addEventListener('pointerdown',event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    wijzers.set(event.pointerId,[event.clientX,event.clientY]);
    vorige = toestand();
    try { beeld.setPointerCapture(event.pointerId); } catch { /* niet nodig */ }
  });
  beeld.addEventListener('pointermove',event => {
    if (!wijzers.has(event.pointerId)) return;
    wijzers.set(event.pointerId,[event.clientX,event.clientY]);
    const nu = toestand();
    if (!vorige || nu.aantal !== vorige.aantal) { vorige = nu; return; }
    if (nu.aantal === 1 && cam.zoom <= 1 && event.pointerType === 'touch') { vorige = nu; return; }
    const k = perSchermpixel();
    cam.schuif((vorige.midden[0]-nu.midden[0])*k,(vorige.midden[1]-nu.midden[1])*k);
    if (nu.aantal > 1 && vorige.afstand > 0) cam.zoomRond(nu.afstand/vorige.afstand,opKaart(...nu.midden));
    vorige = nu;
    teken();
  });
  const los = event => { wijzers.delete(event.pointerId); vorige = toestand(); };
  beeld.addEventListener('pointerup',los);
  beeld.addEventListener('pointercancel',los);

  return {
    open(jaar, opener) {
      kaart = oudeKaarten[jaar];
      if (!kaart) return;
      knop = opener;
      d.querySelector('#oude-kaart-titel').textContent = `Oude kaart van ${jaar}`;
      d.querySelector('.ok-engels [lang]').textContent = kaart.titel;
      d.querySelector('.ok-vertaling').textContent = `(${kaart.vertaling})`;
      d.querySelector('.ok-opdracht').textContent = kaart.opdracht;
      d.querySelector('.ok-bron').innerHTML = `Bron: ${bronregel(kaart)}. <a class="bron" href="${atlasBron[1]}">${atlasBron[0]}</a>`;
      beeld.style.setProperty('--verhouding',`${kaart.breed} / ${kaart.hoog}`);
      beeld.style.setProperty('--breed-hoog',kaart.breed/kaart.hoog);
      beeld.setAttribute('aria-label',`Oude kaart: ${kaart.titel}`);
      img.alt = `Gescande atlaskaart: ${kaart.titel} (W.R. Shepherd, ${kaart.uitgave ?? 1926})`;
      img.width = kaart.breed;
      img.height = kaart.hoog;
      if (img.getAttribute('src') !== kaart.bestand) img.src = kaart.bestand;
      cam.volg(kaart);
      cam.passend();
      teken();
      d.showModal();
      d.scrollTop = 0;
    }
  };
}

export const heeftOudeKaart = jaar => Object.hasOwn(oudeKaarten,jaar);

export function openOudeKaart(jaar, opener) {
  venster ??= maak();
  venster.open(jaar, opener);
}
