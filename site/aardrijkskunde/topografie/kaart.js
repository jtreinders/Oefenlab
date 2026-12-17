// Topografie: de kaart tekenen, zoomen en schuiven.
// Projectie, reliëf en zoomrekening zijn een eigen kopie van Grenzen door de tijd (geschiedenis/kaart.js,
// tijdreislab/ondergrond.js en tijdreislab/zoom.js), aangepast voor deze app.
import {lagenVan} from './model.js';

export const kleur = {
  zee:'#dcebf0', land:'#f6f1e5', kust:'#a9987d', grens:'#b5a58a', rivier:'#6fa3bb', provincie:'#8d7b5c',
  water:'#4f8aa6', gebergte:'#8a6a2c', inkt:'#203443', vak:'#7a5a12', goed:'#17703f', fout:'#b3261e', markeer:'#c2410c'
};

// Lengte/breedte naar beeldpunten, met de inverse.
export function projectie(breedte, hoogte, [west,zuid,oost,noord], marge = 12) {
  const aspect = Math.cos((zuid+noord)*Math.PI/360);
  const mx = (west+oost)/2, my = (zuid+noord)/2;
  const schaal = Math.min((breedte-2*marge)/((oost-west)*aspect),(hoogte-2*marge)/(noord-zuid));
  const p = ([lon,lat]) => [breedte/2+(lon-mx)*schaal*aspect,hoogte/2-(lat-my)*schaal];
  p.invert = ([x,y]) => [mx+(x-breedte/2)/(schaal*aspect),my-(y-hoogte/2)/schaal];
  p.graadPerPunt = 1/schaal;
  return p;
}

// ---------- camera ----------
export function camera() {
  let basis = [0,0,1,1], zoom = 1, midden = [0,0], max = 8, huis = null, beeld = null;
  // Beginstand: het hele gebied, of één provincie (huis).
  const thuis = () => {
    const [w,s,e,n] = huis ?? basis;
    const bw = basis[2]-basis[0], bh = basis[3]-basis[1];
    // Is het kaartvak breder dan het gebied, dan past een provincie ook in die ruimte ernaast.
    const ruim = beeld ? Math.max(1,beeld/(bw*Math.cos((basis[1]+basis[3])*Math.PI/360)/bh)) : 1;
    return {zoom:huis ? Math.min(max,Math.max(1,Math.min(bw*ruim/(e-w),bh/(n-s)))) : 1, midden:[(w+e)/2,(s+n)/2]};
  };
  const cam = {
    get zoom() { return zoom; },
    get max() { return max; },
    zet(bereik, maxZoom = 8) { basis = bereik; max = maxZoom; huis = null; cam.passend(); },
    // Breedte gedeeld door hoogte van het kaartvak. Stond de kaart passend, dan blijft hij passend.
    zetBeeld(verhouding) {
      if (beeld === verhouding) return;
      const was = cam.isPassend;
      beeld = verhouding;
      if (was) cam.passend();
    },
    zetHuis(bereik) { huis = bereik; cam.passend(); },
    passend() { ({zoom,midden} = thuis()); cam.begrens(); },
    get isPassend() {
      const t = thuis();
      return Math.abs(zoom/t.zoom-1) < .001 && (zoom <= 1 || Math.hypot(midden[0]-t.midden[0],midden[1]-t.midden[1]) < (basis[2]-basis[0])*.001);
    },
    bereik() {
      const b = (basis[2]-basis[0])/zoom/2, h = (basis[3]-basis[1])/zoom/2;
      return [midden[0]-b,midden[1]-h,midden[0]+b,midden[1]+h];
    },
    zoomRond(f, punt = midden) {
      const nieuw = Math.min(max,Math.max(1,zoom*f));
      const k = zoom/nieuw;
      midden = [punt[0]+(midden[0]-punt[0])*k,punt[1]+(midden[1]-punt[1])*k];
      zoom = nieuw;
      cam.begrens();
    },
    schuif(dx, dy) { midden = [midden[0]+dx,midden[1]+dy]; cam.begrens(); },
    naar(punt, minZoom = 1) { if (zoom < minZoom) zoom = Math.min(max,minZoom); midden = [...punt]; cam.begrens(); },
    begrens() {
      const [w,s,e,n] = basis;
      const b = (e-w)/zoom/2, h = (n-s)/zoom/2;
      midden = [Math.min(e-b,Math.max(w+b,midden[0])),Math.min(n-h,Math.max(s+h,midden[1]))];
    }
  };
  return cam;
}

// ---------- tekenen ----------
function pad(ctx, ring, p) {
  ring.forEach((q,i) => { const [x,y] = p(q); i ? ctx.lineTo(x,y) : ctx.moveTo(x,y); });
}
function vlakPad(ctx, vlak, p) {
  ctx.beginPath();
  for (const polygoon of vlak) for (const ring of polygoon) { pad(ctx,ring,p); ctx.closePath(); }
}
function lijnPad(ctx, lijnen, p) {
  ctx.beginPath();
  for (const l of lijnen) pad(ctx,l,p);
}

const reliefBeelden = new Map();
function relief(bestand, klaar) {
  if (typeof Image === 'undefined') return null;
  let r = reliefBeelden.get(bestand);
  if (!r) {
    r = {beeld:new Image(),klaar:false};
    r.beeld.decoding = 'async';
    r.beeld.onload = () => { r.klaar = true; klaar(); };
    r.beeld.onerror = () => {};
    r.beeld.src = new URL(bestand,import.meta.url).href;
    reliefBeelden.set(bestand,r);
  }
  return r.klaar ? r.beeld : null;
}

function tekenRelief(ctx, p, data, klaar) {
  if (!data.gebied.relief) return;
  const beeld = relief(data.gebied.relief.bestand,klaar);
  if (!beeld) return;
  const [w,s,e,n] = data.gebied.relief.bereik;
  const [x0,y0] = p([w,n]), [x1,y1] = p([e,s]);
  const {width,height} = ctx.canvas;
  const kx = beeld.naturalWidth/(x1-x0), ky = beeld.naturalHeight/(y1-y0);
  const bx0 = Math.max(x0,0), by0 = Math.max(y0,0), bx1 = Math.min(x1,width), by1 = Math.min(y1,height);
  if (bx1 <= bx0 || by1 <= by0) return;
  ctx.save();
  vlakPad(ctx,data.land,p);
  ctx.clip('evenodd');
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(beeld,(bx0-x0)*kx,(by0-y0)*ky,(bx1-bx0)*kx,(by1-by0)*ky,bx0,by0,bx1-bx0,by1-by0);
  ctx.restore();
}

function tekst(ctx, t, x, y, {grootte, kleur:k = kleur.inkt, cursief = false, gewicht = 700}) {
  ctx.font = `${cursief ? 'italic ' : ''}${gewicht} ${grootte}px "Atkinson Hyperlegible", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(255,255,255,.92)';
  ctx.lineWidth = grootte*.32;
  ctx.strokeText(t,x,y);
  ctx.fillStyle = k;
  ctx.fillText(t,x,y);
}

// Is een vlak op deze kaart smaller dan zoveel punten?
function kleinVlak(item, p, grens) {
  let links = Infinity, rechts = -Infinity;
  for (const polygoon of item.geo) for (const [lon] of polygoon[0]) { links = Math.min(links,lon); rechts = Math.max(rechts,lon); }
  return p([rechts,item.anker[1]])[0]-p([links,item.anker[1]])[0] < grens;
}

const zichtbaarItem = (item, lagen) => lagenVan(item).some(l => lagen.has(l));

// opties: lagen (Set), toon (functie: welke plekken), provincie (item dat oplicht, met alle provinciegrenzen), namen (bool), markeer [{item, soort:'doel'|'goed'|'fout'|'keuze', label}], kruis [lon,lat], richtkruis (bool), dpr
export function teken(ctx, data, bereik, opties, opnieuw) {
  const {width:B,height:H} = ctx.canvas;
  const dpr = opties.dpr ?? 1;
  const p = projectie(B,H,bereik,12*dpr);
  const lagen = opties.lagen;
  ctx.save();
  ctx.fillStyle = kleur.zee;
  ctx.fillRect(0,0,B,H);
  vlakPad(ctx,data.land,p);
  ctx.fillStyle = kleur.land;
  ctx.fill('evenodd');
  tekenRelief(ctx,p,data,opnieuw);
  if (data.meren.length) { vlakPad(ctx,data.meren,p); ctx.fillStyle = kleur.zee; ctx.fill('evenodd'); }
  vlakPad(ctx,data.land,p);
  ctx.strokeStyle = kleur.kust;
  ctx.lineWidth = 1*dpr;
  ctx.stroke();

  const zicht = data.items.filter(opties.toon ?? (i => zichtbaarItem(i,lagen)));
  // één provincie: de rest van de kaart iets lichter
  if (opties.provincie) {
    ctx.beginPath();
    ctx.rect(0,0,B,H);
    for (const polygoon of opties.provincie.geo) for (const ring of polygoon) { pad(ctx,ring,p); ctx.closePath(); }
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.fill('evenodd');
  }
  // gebieden (gebergten, eilanden, werelddelen)
  for (const i of zicht.filter(i => i.laag === 'gebieden' && i.vorm === 'vlak')) {
    vlakPad(ctx,i.geo,p);
    ctx.fillStyle = 'rgba(138,106,44,.13)';
    ctx.fill('evenodd');
    ctx.strokeStyle = 'rgba(138,106,44,.55)';
    ctx.lineWidth = 1.2*dpr;
    ctx.setLineDash([4*dpr,3*dpr]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // landsgrenzen
  ctx.strokeStyle = kleur.grens;
  ctx.lineWidth = (lagen.has('landen') ? 1.3 : .9)*dpr;
  lijnPad(ctx,data.grenzen,p);
  ctx.stroke();
  // provincies
  for (const i of opties.provincie ? data.items.filter(i => i.laag === 'provincies') : zicht.filter(i => i.laag === 'provincies')) {
    vlakPad(ctx,i.geo,p);
    ctx.strokeStyle = kleur.provincie;
    ctx.lineWidth = 1.3*dpr;
    ctx.stroke();
    // een eilandje dat op de overzichtskaart bijna niet te zien is, krijgt een ring
    if (kleinVlak(i,p,16*dpr)) {
      ctx.beginPath();
      ctx.arc(...p(i.anker),9*dpr,0,Math.PI*2);
      ctx.stroke();
    }
  }
  // rivieren
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const i of zicht.filter(i => i.vorm === 'lijn')) {
    lijnPad(ctx,i.geo,p);
    ctx.strokeStyle = i.laag === 'gebieden' ? kleur.inkt : kleur.rivier;
    ctx.lineWidth = (i.laag === 'gebieden' ? 3 : 2.2)*dpr;
    ctx.stroke();
  }

  // gemarkeerde vlakken en lijnen
  const markKleur = s => s === 'goed' ? kleur.goed : s === 'fout' ? kleur.fout : kleur.markeer;
  for (const m of opties.markeer ?? []) {
    const i = m.item;
    ctx.strokeStyle = markKleur(m.soort);
    if (i.vorm === 'vlak') {
      vlakPad(ctx,i.geo,p);
      ctx.fillStyle = m.soort === 'goed' ? 'rgba(23,112,63,.28)' : m.soort === 'fout' ? 'rgba(179,38,30,.18)' : 'rgba(194,65,12,.30)';
      ctx.fill('evenodd');
      ctx.lineWidth = 2.6*dpr;
      ctx.stroke();
      // klein vlak: ook een ring om het midden, zodat je het ziet
      const [x,y] = p(i.anker);
      if (kleinVlak(i,p,24*dpr)) { ctx.beginPath(); ctx.arc(x,y,14*dpr,0,Math.PI*2); ctx.stroke(); }
    } else if (i.vorm === 'lijn') {
      lijnPad(ctx,i.geo,p);
      ctx.lineWidth = 6*dpr;
      ctx.stroke();
    }
  }

  // punten
  for (const i of zicht.filter(i => i.vorm === 'punt')) {
    const [x,y] = p(i.geo);
    const hoofd = lagenVan(i).includes('hoofdsteden');
    ctx.beginPath();
    if (hoofd) ctx.rect(x-4.5*dpr,y-4.5*dpr,9*dpr,9*dpr);
    else if (i.teken === 'berg') { ctx.moveTo(x,y-6*dpr); ctx.lineTo(x+6*dpr,y+5*dpr); ctx.lineTo(x-6*dpr,y+5*dpr); ctx.closePath(); }
    else ctx.arc(x,y,4*dpr,0,Math.PI*2);
    ctx.fillStyle = kleur.inkt;
    ctx.fill();
    ctx.lineWidth = 1.6*dpr;
    ctx.strokeStyle = '#fff';
    ctx.stroke();
  }
  for (const m of opties.markeer ?? []) {
    if (m.item.vorm !== 'punt') continue;
    const [x,y] = p(m.item.geo);
    ctx.beginPath();
    ctx.arc(x,y,11*dpr,0,Math.PI*2);
    ctx.lineWidth = 3.5*dpr;
    ctx.strokeStyle = markKleur(m.soort);
    ctx.stroke();
  }

  // namen, met eenvoudige botsingscontrole (punten eerst)
  const bezet = [];
  const vrij = (x,y,b,h) => !bezet.some(([a,c,d,e]) => x < a+d && a < x+b && y < c+e && c < y+h);
  // Probeer een paar plekken rond het anker; past er geen, dan valt de naam weg (behalve verplichte namen).
  const label = (t,x,y,stijl,verplicht = false,punt = false) => {
    ctx.font = `${stijl.cursief ? 'italic ' : ''}${stijl.gewicht ?? 700} ${stijl.grootte}px "Atkinson Hyperlegible", sans-serif`;
    const b = ctx.measureText(t).width+6*dpr, h = stijl.grootte*1.2;
    const plekken = punt
      ? [[0,-h*.85],[0,h*.85],[b/2+6*dpr,0],[-b/2-6*dpr,0]]
      : [[0,0],[0,-h],[0,h]];
    for (const [dx,dy] of plekken) {
      let px = x+dx;
      const py = y+dy;
      px = Math.min(Math.max(px,b/2),B-b/2);
      if (verplicht || vrij(px-b/2,py-h/2,b,h)) {
        bezet.push([px-b/2,py-h/2,b,h]);
        tekst(ctx,t,px,py,stijl);
        return;
      }
    }
  };
  for (const i of zicht.filter(i => i.vorm === 'punt')) {
    const [x,y] = p(i.geo);
    bezet.push([x-5*dpr,y-5*dpr,10*dpr,10*dpr]);
  }
  bezet.push([0,H-40*dpr,190*dpr,40*dpr]);   // schaalstok
  bezet.push([B-42*dpr,0,42*dpr,46*dpr]);    // noordpijl
  const g = 13*dpr;
  for (const m of opties.markeer ?? []) {
    if (!m.label) continue;
    const [x,y] = p(m.item.anker);
    const dy = m.item.vorm === 'punt' ? -17*dpr : 0;
    label(m.label,x,y+dy,{grootte:15*dpr,kleur:markKleur(m.soort)},true);
  }
  if (opties.namen) {
    const volgorde = ['hoofdsteden','provincies','landen','steden','plaatsen','wateren','gebieden','rivieren'];
    const stijl = {
      hoofdsteden:{grootte:g}, steden:{grootte:g*.95,gewicht:400}, plaatsen:{grootte:g*.95,gewicht:400}, landen:{grootte:g*1.02},
      provincies:{grootte:g*1.05,kleur:'#5c4a2a'}, wateren:{grootte:g,kleur:'#24607c',cursief:true},
      rivieren:{grootte:g*.92,kleur:'#24607c',cursief:true}, gebieden:{grootte:g,kleur:'#6b4f1d',cursief:true}
    };
    const gemarkeerd = new Set((opties.markeer ?? []).filter(m => m.label).map(m => m.item.id));
    for (const laag of volgorde) {
      for (const i of zicht.filter(i => i.laag === laag && !gemarkeerd.has(i.id))) {
        const [x,y] = p(i.anker);
        if (x < 0 || y < 0 || x > B || y > H) continue;
        label(i.naam,x,y,stijl[laag],false,i.vorm === 'punt' || (i.laag === 'provincies' && kleinVlak(i,p,60*dpr)));
      }
    }
    // namen voor houvast, waar niet naar gevraagd wordt
    for (const b of data.bijschriften ?? []) {
      const [x,y] = p(b.anker);
      if (x > 0 && y > 0 && x < B && y < H) label(b.naam,x,y,{grootte:g*.95,gewicht:400,kleur:'#4f6270',cursief:true});
    }
  }

  // waar de leerling klikte
  if (opties.kruis) {
    const [x,y] = p(opties.kruis);
    ctx.strokeStyle = kleur.fout;
    ctx.lineWidth = 3*dpr;
    ctx.beginPath();
    ctx.moveTo(x-7*dpr,y-7*dpr); ctx.lineTo(x+7*dpr,y+7*dpr);
    ctx.moveTo(x+7*dpr,y-7*dpr); ctx.lineTo(x-7*dpr,y+7*dpr);
    ctx.stroke();
  }
  // richtkruis voor aanwijzen met het toetsenbord
  if (opties.richtkruis) {
    const x = B/2, y = H/2;
    ctx.strokeStyle = kleur.inkt;
    ctx.lineWidth = 2*dpr;
    ctx.beginPath();
    ctx.arc(x,y,10*dpr,0,Math.PI*2);
    ctx.moveTo(x-18*dpr,y); ctx.lineTo(x-5*dpr,y); ctx.moveTo(x+5*dpr,y); ctx.lineTo(x+18*dpr,y);
    ctx.moveTo(x,y-18*dpr); ctx.lineTo(x,y-5*dpr); ctx.moveTo(x,y+5*dpr); ctx.lineTo(x,y+18*dpr);
    ctx.stroke();
  }
  // schaalstok (niet op de wereldkaart: daar verschilt de schaal te veel per breedtegraad) en noordpijl
  if (bereik[3]-bereik[1] < 45) schaalstok(ctx,p,B,H,dpr);
  noordpijl(ctx,B,dpr);
  ctx.restore();
  return p;
}

// Schaalstok linksonder: een rond getal kilometers.
function schaalstok(ctx, p, B, H, dpr) {
  const kmPerPunt = p.graadPerPunt*111.32;
  const doel = 110*dpr*kmPerPunt;
  const stappen = [.5,1,2,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000];
  const km = stappen.filter(s => s <= doel).at(-1) ?? .5;
  const lengte = km/kmPerPunt;
  const x = 12*dpr, y = H-14*dpr;
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.fillRect(x-6*dpr,y-22*dpr,lengte+70*dpr,30*dpr);
  ctx.strokeStyle = kleur.inkt;
  ctx.lineWidth = 2*dpr;
  ctx.beginPath();
  ctx.moveTo(x,y-6*dpr); ctx.lineTo(x,y); ctx.lineTo(x+lengte,y); ctx.lineTo(x+lengte,y-6*dpr);
  ctx.stroke();
  ctx.font = `700 ${12*dpr}px "Atkinson Hyperlegible", sans-serif`;
  ctx.fillStyle = kleur.inkt;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`${km.toLocaleString('nl-NL')} km`,x+lengte+6*dpr,y);
}

function noordpijl(ctx, B, dpr) {
  const x = B-22*dpr, y = 16*dpr;
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.beginPath(); ctx.arc(x,y+12*dpr,15*dpr,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = kleur.inkt;
  ctx.beginPath();
  ctx.moveTo(x,y+2*dpr); ctx.lineTo(x+6*dpr,y+20*dpr); ctx.lineTo(x,y+15*dpr); ctx.lineTo(x-6*dpr,y+20*dpr);
  ctx.closePath(); ctx.fill();
  ctx.font = `700 ${10*dpr}px "Atkinson Hyperlegible", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N',x,y+25*dpr);
}
