// In- en uitzoomen en schuiven op de kaart: knoppen, muis, toetsenbord en knijpen met twee vingers.
import {projection} from '../kaart.js';
import {views} from './atlas.js';
import {laagVoor,zichtbaar} from './ondergrond.js';

export const maxZoom = {europa:8, lage:8, wereld:8, 'oude-kaart':4};
const stap = 1.6;

// basisVan geeft de passende uitsnede bij een toestand; sleutelVan bepaalt wanneer de kaart weer passend begint.
// Standaard: de regio's van Grenzen door de tijd. Handelsroutes geeft per netwerk een eigen uitsnede mee.
export function camera(basisVan = state => views[state.view].bounds, sleutelVan = state => state.view) {
  let ref = null;
  let view = null;
  let uitsnede = null;
  let zoom = 1;
  let midden = [0,0];

  function basis() { return uitsnede; }

  function begrens() {
    const [w,s,e,n] = basis();
    const breed = (e-w)/zoom/2;
    const hoog = (n-s)/zoom/2;
    midden = [Math.min(e-breed,Math.max(w+breed,midden[0])),Math.min(n-hoog,Math.max(s+hoog,midden[1]))];
  }

  const cam = {
    get zoom() { return zoom; },
    get view() { return view; },
    // Een andere kaart (ander gebied, andere uitlegstap of opdracht) begint weer passend.
    volg(state) {
      if (state === ref && sleutelVan(state) === view) return;
      ref = state;
      view = sleutelVan(state);
      uitsnede = basisVan(state);
      cam.passend();
    },
    passend() {
      zoom = 1;
      const [w,s,e,n] = basis();
      midden = [(w+e)/2,(s+n)/2];
    },
    bounds() {
      const [w,s,e,n] = basis();
      const breed = (e-w)/zoom/2;
      const hoog = (n-s)/zoom/2;
      return [midden[0]-breed,midden[1]-hoog,midden[0]+breed,midden[1]+hoog];
    },
    // Zoom rond een punt in lengte/breedte; dat punt blijft op dezelfde plek in beeld.
    zoomRond(factor, punt = midden) {
      const nieuw = Math.min(maxZoom[view] ?? 8,Math.max(1,zoom*factor));
      const k = zoom/nieuw;
      midden = [punt[0]+(midden[0]-punt[0])*k,punt[1]+(midden[1]-punt[1])*k];
      zoom = nieuw;
      begrens();
    },
    schuif(dLon, dLat) {
      midden = [midden[0]+dLon,midden[1]+dLat];
      begrens();
    }
  };
  return cam;
}

export function koppel(api, cam) {
  const canvas = api.canvas;
  const balk = document.getElementById('beeldknoppen');
  balk.insertAdjacentHTML('beforeend',`<div class="kaartzoom" role="group" aria-label="Zoomen">
    <button type="button" class="btn sec" data-zoom="in" aria-label="Inzoomen">+</button>
    <button type="button" class="btn sec" data-zoom="uit" aria-label="Uitzoomen">−</button>
    <button type="button" class="btn sec" data-zoom="passend">Passend</button>
    <span class="kaartzoom-stand small" aria-live="polite"></span>
    <details class="info"><summary aria-label="Hoe zoom je?">?</summary><p>Zoom met + en −, met Ctrl en het scrollwiel,
    met dubbelklikken of door te knijpen met twee vingers. Schuif de kaart door te slepen. Met het toetsenbord:
    klik eerst op de kaart, gebruik dan + en − en de pijltjestoetsen. Met 0 staat de kaart weer passend.
    Zoom je in op de Lage Landen, dan krijg je een fijnere kaart.</p></details>
  </div>`);
  const stand = balk.querySelector('.kaartzoom-stand');
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-describedby','kaartzoom-hulp');
  balk.insertAdjacentHTML('beforeend','<span id="kaartzoom-hulp" hidden>Zoom met plus en min, schuif met de pijltjestoetsen.</span>');

  function bijwerken() {
    if (cam.view === null) return;
    const laag = laagVoor(zichtbaar(canvas,cam.bounds()));
    stand.textContent = `Zoom ${Math.round(cam.zoom*10)/10}× · ondergrond ${laag.schaal}`;
    balk.querySelector('[data-zoom=in]').disabled = cam.zoom >= (maxZoom[cam.view] ?? 8);
    balk.querySelector('[data-zoom=uit]').disabled = cam.zoom <= 1;
    balk.querySelector('[data-zoom=passend]').disabled = cam.zoom <= 1;
    canvas.style.touchAction = cam.zoom > 1 ? 'none' : 'pan-y';
  }
  function teken() {
    api.repaint();
    bijwerken();
  }

  const project = () => projection(canvas,cam.bounds());
  const inBeeld = event => {
    const rect = canvas.getBoundingClientRect();
    return [(event.clientX-rect.left)/rect.width*canvas.width,(event.clientY-rect.top)/rect.height*canvas.height];
  };

  balk.addEventListener('click',event => {
    const knop = event.target.closest('[data-zoom]');
    if (!knop) return;
    const actie = knop.dataset.zoom;
    if (actie === 'passend') cam.passend();
    else cam.zoomRond(actie === 'in' ? stap : 1/stap);
    teken();
    if (knop.disabled) canvas.focus();
  });

  canvas.addEventListener('keydown',event => {
    const p = project();
    const breed = p.degreesPerPixel*canvas.width*.15;
    const hoog = p.degreesPerPixel*canvas.height*.15;
    const schuif = {ArrowLeft:[-breed,0],ArrowRight:[breed,0],ArrowUp:[0,hoog],ArrowDown:[0,-hoog]}[event.key];
    if (schuif) cam.schuif(...schuif);
    else if (event.key === '+' || event.key === '=') cam.zoomRond(stap);
    else if (event.key === '-' || event.key === '_') cam.zoomRond(1/stap);
    else if (event.key === '0' || event.key === 'Home') cam.passend();
    else return;
    event.preventDefault();
    teken();
  });

  canvas.addEventListener('wheel',event => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    cam.zoomRond(Math.exp(-event.deltaY/300),project().invert(inBeeld(event)));
    teken();
  },{passive:false});

  canvas.addEventListener('dblclick',event => {
    event.preventDefault();
    cam.zoomRond(event.shiftKey ? 1/stap : stap,project().invert(inBeeld(event)));
    teken();
  });

  // Slepen en knijpen
  const wijzers = new Map();
  let gesleept = false;
  let vorige = null;
  const toestand = () => {
    const punten = [...wijzers.values()];
    const midden = punten.reduce(([x,y],[a,b]) => [x+a/punten.length,y+b/punten.length],[0,0]);
    const afstand = punten.length > 1 ? Math.hypot(punten[0][0]-punten[1][0],punten[0][1]-punten[1][1]) : 0;
    return {midden,afstand,aantal:punten.length};
  };
  canvas.addEventListener('pointerdown',event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    wijzers.set(event.pointerId,inBeeld(event));
    if (wijzers.size === 1) gesleept = false;
    vorige = toestand();
  });
  canvas.addEventListener('pointermove',event => {
    if (!wijzers.has(event.pointerId)) return;
    wijzers.set(event.pointerId,inBeeld(event));
    const nu = toestand();
    if (!vorige || nu.aantal !== vorige.aantal) { vorige = nu; return; }
    const p = project();
    if (nu.aantal === 1 && cam.zoom <= 1 && event.pointerType === 'touch') { vorige = nu; return; }
    const verschuiving = Math.hypot(nu.midden[0]-vorige.midden[0],nu.midden[1]-vorige.midden[1]);
    if (!gesleept && verschuiving < 4 && nu.aantal === 1) return;
    if (!gesleept) {
      gesleept = true;
      try { canvas.setPointerCapture(event.pointerId); } catch { /* niet nodig */ }
    }
    const [lon0,lat0] = p.invert(vorige.midden);
    const [lon1,lat1] = p.invert(nu.midden);
    cam.schuif(lon0-lon1,lat0-lat1);
    if (nu.aantal > 1 && vorige.afstand > 0) cam.zoomRond(nu.afstand/vorige.afstand,projection(canvas,cam.bounds()).invert(nu.midden));
    vorige = nu;
    teken();
  });
  const los = event => {
    wijzers.delete(event.pointerId);
    vorige = toestand();
  };
  canvas.addEventListener('pointerup',los);
  canvas.addEventListener('pointercancel',los);
  // Na slepen geen klik doorgeven (anders kiest de kaart een plaats).
  canvas.addEventListener('click',event => {
    if (gesleept) {
      event.stopImmediatePropagation();
      gesleept = false;
    }
  },true);

  bijwerken();
  return bijwerken;
}
