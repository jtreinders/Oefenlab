// Topografie: rekenwerk zonder scherm. Nakijken, herhaling, docentlink en ligging in windrichtingen.
// Wordt getest met node --test bronnen/topografie/tests/model.test.mjs.

export const LAGEN = [
  {id:'landen', naam:'Landen'},
  {id:'provincies', naam:'Provincies'},
  {id:'hoofdsteden', naam:'Hoofdsteden'},
  {id:'steden', naam:'Steden'},
  {id:'plaatsen', naam:'Meer plaatsen'},
  {id:'wateren', naam:'Zeeën en wateren'},
  {id:'rivieren', naam:'Rivieren'},
  {id:'gebieden', naam:'Gebergten en gebieden'}
];

export const lagenVan = item => item.lagen ?? [item.laag];

// ---------- namen nakijken ----------
// Hoofdletters, accenten, spaties, streepjes en apostrofs tellen niet mee.
export function normaliseer(tekst) {
  return String(tekst ?? '').normalize('NFD').replace(/[̀-ͯ]/g,'')
    .toLowerCase().replace(/ł/g,'l').replace(/[^a-z0-9]/g,'');
}

export function kijkNaamNa(invoer, item) {
  const n = normaliseer(invoer);
  if (!n) return false;
  return [item.naam, ...(item.alias ?? [])].some(naam => normaliseer(naam) === n);
}

// ---------- meetkunde ----------
export function puntInRing([x,y], ring) {
  let binnen = false;
  for (let i = 0, j = ring.length-1; i < ring.length; j = i++) {
    const [xi,yi] = ring[i], [xj,yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < (xj-xi)*(y-yi)/(yj-yi)+xi) binnen = !binnen;
  }
  return binnen;
}

// Vlak = lijst van polygonen; polygoon = [buitenring, gat, ...]. Even-oneven regel.
export function puntInVlak(p, vlak) {
  return vlak.some(polygoon => polygoon.reduce((binnen,ring) => puntInRing(p,ring) ? !binnen : binnen,false));
}

function afstandTotStuk([px,py], [ax,ay], [bx,by]) {
  const dx = bx-ax, dy = by-ay;
  const l = dx*dx+dy*dy;
  const t = l ? Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/l)) : 0;
  return Math.hypot(px-ax-t*dx,py-ay-t*dy);
}

export function afstandTotLijn(p, lijn) {
  let min = Infinity;
  for (let i = 1; i < lijn.length; i++) min = Math.min(min,afstandTotStuk(p,lijn[i-1],lijn[i]));
  return lijn.length === 1 ? Math.hypot(p[0]-lijn[0][0],p[1]-lijn[0][1]) : min;
}

// Grootte van een item op het scherm (diagonaal van het omhullende kader), in beeldpunten.
export function schermGrootte(item, project) {
  if (item.vorm === 'punt') return 0;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const ringen = item.vorm === 'lijn' ? item.geo : item.geo.map(p => p[0]);
  for (const ring of ringen) for (const q of ring) {
    const [x,y] = project(q);
    x0 = Math.min(x0,x); y0 = Math.min(y0,y); x1 = Math.max(x1,x); y1 = Math.max(y1,y);
  }
  return Math.hypot(x1-x0,y1-y0);
}

// Afstand in beeldpunten van een klik tot een item (0 = erop of erin).
export function afstand(item, klik, project) {
  const kp = project(klik);
  if (item.vorm === 'punt') {
    const [x,y] = project(item.geo);
    return Math.hypot(kp[0]-x,kp[1]-y);
  }
  if (item.vorm === 'lijn') return Math.min(...item.geo.map(l => afstandTotLijn(kp,l.map(project))));
  if (puntInVlak(klik,item.geo)) return 0;
  let min = Infinity;
  for (const polygoon of item.geo) for (const ring of polygoon) min = Math.min(min,afstandTotLijn(kp,ring.map(project)));
  return min;
}

// Wat wijst de leerling aan? Punten gaan voor lijnen, lijnen voor vlakken; bij vlakken het kleinste.
export function aangewezen(klik, kandidaten, project, straal) {
  const punten = kandidaten.filter(i => i.vorm === 'punt')
    .map(i => [afstand(i,klik,project),i]).filter(([d]) => d <= straal).sort((a,b) => a[0]-b[0]);
  if (punten.length) return punten[0][1];
  const lijnen = kandidaten.filter(i => i.vorm === 'lijn')
    .map(i => [afstand(i,klik,project),i]).filter(([d]) => d <= straal*.5).sort((a,b) => a[0]-b[0]);
  if (lijnen.length) return lijnen[0][1];
  const vlakken = kandidaten.filter(i => i.vorm === 'vlak')
    .map(i => [afstand(i,klik,project),schermGrootte(i,project),i])
    .filter(([d,g,i]) => d === 0 || (g < straal*2 && Math.hypot(...verschil(project(klik),project(i.anker))) <= straal));
  vlakken.sort((a,b) => a[1]-b[1]);
  return vlakken[0]?.[2] ?? null;
}
const verschil = ([a,b],[c,d]) => [a-c,b-d];

// Aanwijzen nakijken. Ruim: bij een punt telt de dichtstbijzijnde plek binnen de straal,
// bij een lijn een halve straal, bij een klein vlak ook een klik vlak bij het midden.
export function kijkAanwijzenNa(doel, klik, kandidaten, project, straal = 26) {
  const d = afstand(doel,klik,project);
  const gekozen = aangewezen(klik,kandidaten,project,straal);
  let goed;
  if (doel.vorm === 'punt') goed = d <= straal*.45 || (d <= straal && gekozen === doel);
  else if (doel.vorm === 'lijn') goed = d <= straal*.5;
  else {
    const klein = schermGrootte(doel,project) < straal*2;
    const bijMidden = Math.hypot(...verschil(project(klik),project(doel.anker))) <= straal;
    goed = d === 0 || d <= 6 || (klein && bijMidden);
  }
  return {goed, gekozen: goed ? doel : gekozen, afstand: d};
}

// ---------- ligging in windrichtingen ----------
export const RICHTINGEN = ['noordwesten','noorden','noordoosten','westen','midden','oosten','zuidwesten','zuiden','zuidoosten'];

export function kaderVan(items) {
  const xs = items.map(i => i.anker[0]), ys = items.map(i => i.anker[1]);
  return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
}

// Ligging van een anker in een kader van 3 × 3 vakken.
export function richting([x,y], [w,s,e,n]) {
  const kol = e > w ? Math.min(2,Math.max(0,Math.floor((x-w)/(e-w)*3))) : 1;
  const rij = n > s ? Math.min(2,Math.max(0,Math.floor((n-y)/(n-s)*3))) : 1;
  return RICHTINGEN[rij*3+kol];
}

export const ligging = r => r === 'midden' ? 'in het midden' : `in het ${r}`;

// ---------- toeval ----------
export function rng(zaad = Date.now()) {
  let a = typeof zaad === 'string' ? [...zaad].reduce((h,c) => Math.imul(h^c.charCodeAt(0),16777619),2166136261) : zaad;
  return () => {
    a = (a+0x6D2B79F5)|0;
    let t = Math.imul(a^(a>>>15),1|a);
    t = (t+Math.imul(t^(t>>>7),61|t))^t;
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}

export function schud(lijst, rnd = Math.random) {
  const a = [...lijst];
  for (let i = a.length-1; i > 0; i--) {
    const j = Math.floor(rnd()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

// Afleiders: liefst plekken met een andere ligging, zodat de vraag ook zonder kaart (met een schermlezer)
// te beantwoorden is. Geeft het doel plus drie anderen, in willekeurige volgorde.
export function keuzes(doel, pool, rnd = Math.random, aantal = 4, kader = null) {
  const anderen = schud(pool.filter(i => i.id !== doel.id && i.naam !== doel.naam),rnd);
  const gekozen = [];
  if (kader) {
    const bezet = new Set([richting(doel.anker,kader)]);
    for (const i of anderen) {
      if (gekozen.length >= aantal-1) break;
      const r = richting(i.anker,kader);
      if (!bezet.has(r)) { bezet.add(r); gekozen.push(i); }
    }
  }
  for (const i of anderen) if (gekozen.length < aantal-1 && !gekozen.includes(i)) gekozen.push(i);
  return schud([doel,...gekozen],rnd);
}

// ---------- herhaling ----------
// Per plek een bak 0–3. Goed: een bak hoger. Fout: terug naar bak 0. Lage bakken komen vaker.
export const GEWICHT = [8,4,2,1];
export const NIEUW = 5;
export const GEKEND = 2;

export function verwerk(stand, id, goed) {
  const oud = stand[id] ?? {b:0,g:0,f:0,n:true};
  const nieuw = goed
    ? {b:Math.min(3,(oud.n ? 1 : oud.b+1)),g:oud.g+1,f:oud.f}
    : {b:0,g:oud.g,f:oud.f+1};
  return {...stand,[id]:nieuw};
}

export const gewicht = (stand, id) => stand[id] ? GEWICHT[stand[id].b] : NIEUW;
export const gekend = (stand, ids) => ids.filter(id => (stand[id]?.b ?? 0) >= GEKEND).length;

// Een ronde: trek gewogen zonder terugleggen; is de lijst korter dan de ronde, dan opnieuw (nooit twee keer op rij).
export function maakRonde(ids, stand, lengte = 10, rnd = Math.random) {
  const rij = [];
  while (rij.length < lengte && ids.length) {
    let pot = ids.filter(id => !rij.includes(id) || rij.length >= ids.length);
    if (rij.length >= ids.length) pot = ids.filter(id => id !== rij.at(-1) || ids.length === 1);
    const totaal = pot.reduce((s,id) => s+gewicht(stand,id),0);
    let r = rnd()*totaal;
    let kies = pot[pot.length-1];
    for (const id of pot) { r -= gewicht(stand,id); if (r < 0) { kies = id; break; } }
    rij.push(kies);
  }
  return rij;
}

// Fout gemaakt: dezelfde plek komt drie vragen later terug. De ronde wordt daardoor langer,
// maar hoogstens max vragen langer dan de oorspronkelijke lengte (basis).
export function naFout(rij, index, id, basis = rij.length, max = 4) {
  const nieuw = [...rij];
  if (rij.length - basis >= max) return nieuw;
  const plek = Math.min(index+3,nieuw.length);
  if (nieuw.slice(index+1,plek+1).includes(id)) return nieuw;
  nieuw.splice(plek,0,id);
  return nieuw;
}

// Toets: een vaste set. Zelfde lijst = zelfde vragen in dezelfde volgorde.
export function maakToets(sleutel, ids, vormen, max = 12) {
  const rnd = rng(sleutel);
  const gekozen = schud(ids,rnd).slice(0,max);
  return gekozen.map((id,i) => ({id, vorm:vormen[i % vormen.length]}));
}

// ---------- opslag ----------
export function leesOpslag(opslag, sleutel, standaard) {
  try {
    const t = opslag?.getItem(sleutel);
    return t ? JSON.parse(t) : standaard;
  } catch { return standaard; }
}

export function bewaarOpslag(opslag, sleutel, waarde) {
  try { opslag?.setItem(sleutel,JSON.stringify(waarde)); return true; } catch { return false; }
}

// ---------- zelf kiezen welke plekken meedoen ----------
export const MIN_PLEKKEN = 3;

// Haalt de uitgevinkte plekken uit een lijst. alle = de hele lijst, gefilterd = er staat iets uit.
export function metKeuze(lijst, uit = []) {
  const weg = new Set(uit);
  const items = lijst.items.filter(id => !weg.has(id));
  return {...lijst, alle:lijst.items, items, gefilterd:items.length < lijst.items.length};
}

// Genoeg plekken om te oefenen? Een korte lijst (van een docent) mag met minder.
export const genoeg = lijst => lijst.items.length >= Math.min(MIN_PLEKKEN,lijst.alle.length) && lijst.items.length > 0;

// ---------- docentlijst ----------
export function docentLink(basis, gebied, ids) {
  const url = new URL(basis);
  url.search = '';
  url.hash = '';
  url.searchParams.set('gebied',gebied);
  url.searchParams.set('items',ids.join(','));
  return url.href.replace(/%2C/g,',');
}

// Leest ?gebied=…&items=…; houdt alleen bekende plekken over, zonder dubbele.
export function leesDocentLink(zoek, gebieden) {
  const p = new URLSearchParams(zoek);
  const gebied = p.get('gebied');
  if (!gebied || !gebieden[gebied]) return null;
  const bekend = new Set(gebieden[gebied]);
  const items = [...new Set((p.get('items') ?? '').split(',').map(s => s.trim()).filter(id => bekend.has(id)))];
  return {gebied, items};
}
