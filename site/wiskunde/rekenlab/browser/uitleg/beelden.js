// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Beeldbouwers voor de stappenspeler.
// Een scène is {items:[...]} met per item een `soort` en een `id`.
// Items met hetzelfde id in twee stappen worden vloeiend in elkaar overgezet:
// getallen schuiven mee, nieuwe items verschijnen en verdwenen items vervagen.
// Kleuren komen uit CSS (klassen sb-*), zodat de vakkleur van de pagina geldt.

export const BREEDTE = 600;
export const HOOGTE = 240;

const esc = tekst => String(tekst ?? '')
 .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const r = getal => Math.round(getal * 10) / 10;

function strook(it){
 const {x=50,y=60,b=500,h=44,delen=1,gekleurd=0,label='',zicht=1,nummers=false,markeer=0} = it;
 const n = Math.max(1, Math.round(delen));
 const stuk = b / n;
 let s = `<g class="sb-strook" opacity="${r(zicht)}">`;
 s += `<rect class="sb-leeg" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${h}" rx="4"/>`;
 const deel = Math.max(1e-9, delen);
 const vul = Math.max(0, Math.min(gekleurd / deel, 1)) * b;
 if(vul > 0) s += `<rect class="sb-vul" x="${r(x)}" y="${r(y)}" width="${r(vul)}" height="${h}" rx="4"/>`;
 if(markeer > 0) s += `<rect class="sb-markeer" x="${r(x)}" y="${r(y - 4)}" width="${r(Math.min(markeer / deel, 1) * b)}" height="${h + 8}" rx="6"/>`;
 for(let i = 1; i < n; i++) s += `<line class="sb-deel" x1="${r(x + i * stuk)}" y1="${r(y)}" x2="${r(x + i * stuk)}" y2="${r(y + h)}"/>`;
 s += `<rect class="sb-rand" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${h}" rx="4"/>`;
 if(nummers) for(let i = 0; i < n; i++) s += `<text class="sb-klein" x="${r(x + (i + .5) * stuk)}" y="${r(y + h + 18)}" text-anchor="middle">${i + 1}</text>`;
 if(label) s += `<text class="sb-tekst" x="${r(x + b + 12)}" y="${r(y + h / 2 + 6)}">${esc(label)}</text>`;
 return s + '</g>';
}

function getallenlijn(it){
 const {x=50,y=130,b=500,min=0,max=1,stappen=1,labels=[],punten=[],sprong=null,sprongen=null,zicht=1} = it;
 const pos = v => x + (v - min) / (max - min) * b;
 const n = Math.max(1, Math.round(stappen));
 let s = `<g class="sb-lijn" opacity="${r(zicht)}">`;
 s += `<line class="sb-as" x1="${r(x - 10)}" y1="${r(y)}" x2="${r(x + b + 16)}" y2="${r(y)}"/>`;
 s += `<path class="sb-as-punt" d="M${r(x + b + 16)} ${r(y)} l-10 -6 v12 z"/>`;
 for(let i = 0; i <= n; i++){
  const px = x + i * b / n;
  s += `<line class="sb-streep" x1="${r(px)}" y1="${r(y - 10)}" x2="${r(px)}" y2="${r(y + 10)}"/>`;
 }
 for(const {v,t} of labels) s += `<text class="sb-klein" x="${r(pos(v))}" y="${r(y + 32)}" text-anchor="middle">${esc(t)}</text>`;
 for(const sp of sprongen || (sprong ? [sprong] : [])){
  const {van=min,naar=min,aantal=1,t=''} = sp;
  if(t) s += `<text class="sb-klein sb-vet sb-nadruk" x="${r((pos(van) + pos(naar)) / 2)}" y="${r(y - 58)}" text-anchor="middle">${esc(t)}</text>`;
  const k = Math.max(1, Math.round(aantal));
  const w = (naar - van) / k;
  for(let i = 0; i < k; i++){
   const a = pos(van + i * w), z = pos(van + (i + 1) * w);
   if(Math.abs(z - a) < 1) continue;
   s += `<path class="sb-sprong" d="M${r(a)} ${r(y - 12)} Q${r((a + z) / 2)} ${r(y - 52)} ${r(z)} ${r(y - 12)}"/>`;
  }
 }
 for(const {v,t='',zicht: pz=1} of punten){
  s += `<g opacity="${r(pz)}"><circle class="sb-punt" cx="${r(pos(v))}" cy="${r(y)}" r="9"/>`;
  if(t) s += `<text class="sb-tekst sb-vet" x="${r(pos(v))}" y="${r(y - 22)}" text-anchor="middle">${esc(t)}</text>`;
  s += '</g>';
 }
 return s + '</g>';
}

// Kleur 2 en 3 (LABSTIJL.md §8.5): tint op een vorm, vlak achter een getal in de som. Zonder tint is het de vakkleur.
const tintklas = tint => tint && Math.round(tint) > 1 ? ` sb-tint${Math.round(tint)}` : '';
const achter = (vlak, x, y, b, h, zicht = 1) => vlak ? `<rect class="sb-stukvul${tintklas(vlak)}" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${r(h)}" rx="6" opacity="${r(zicht)}"/>` : '';

function breuk(it){
 const {x=300,y=120,teller='',noemer='',grootte=30,zicht=1,nadruk='',vlak=0} = it;
 const b = Math.max(String(teller).length, String(noemer).length) * grootte * .62 + 10;
 const tk = nadruk === 'teller' ? ' sb-nadruk' : '', nk = nadruk === 'noemer' ? ' sb-nadruk' : '';
 return `<g opacity="${r(zicht)}">` + achter(vlak, x - b / 2 - 5, y - grootte - 6, b + 10, grootte * 2.1 + 8) +
  `<text class="sb-tekst sb-vet${tk}" x="${r(x)}" y="${r(y - 8)}" style="font-size:${grootte}px" text-anchor="middle">${esc(teller)}</text>` +
  `<line class="sb-breukstreep" x1="${r(x - b / 2)}" y1="${r(y)}" x2="${r(x + b / 2)}" y2="${r(y)}"/>` +
  `<text class="sb-tekst sb-vet${nk}" x="${r(x)}" y="${r(y + grootte * .95)}" style="font-size:${grootte}px" text-anchor="middle">${esc(noemer)}</text></g>`;
}

function tekst(it){
 const {x=300,y=40,t='',grootte=22,anker='middle',zicht=1,vet=false,nadruk=false,vlak=0} = it;
 const b = String(t).length * grootte * .56 + 12, links = anker === 'start' ? x - 6 : anker === 'end' ? x - b + 6 : x - b / 2;
 return achter(vlak, links, y - grootte * .92, b, grootte * 1.24, zicht) + `<text class="sb-tekst${vet ? ' sb-vet' : ''}${nadruk ? ' sb-nadruk' : ''}" x="${r(x)}" y="${r(y)}" style="font-size:${grootte}px" text-anchor="${anker}" opacity="${r(zicht)}">${esc(t)}</text>`;
}

function pijl(it){
 const {x1=0,y1=0,x2=0,y2=0,t='',zicht=1,boog=0} = it;
 const mx = (x1 + x2) / 2 + boog, my = (y1 + y2) / 2;
 const hoek = Math.atan2(y2 - my, x2 - mx);
 const kop = (a) => `${r(x2 - 11 * Math.cos(hoek + a))} ${r(y2 - 11 * Math.sin(hoek + a))}`;
 let s = `<g opacity="${r(zicht)}"><path class="sb-pijl" d="M${r(x1)} ${r(y1)} Q${r(mx)} ${r(my)} ${r(x2)} ${r(y2)}"/>`;
 s += `<path class="sb-pijlkop" d="M${r(x2)} ${r(y2)} L${kop(.45)} L${kop(-.45)} z"/>`;
 if(t && boog) s += `<text class="sb-tekst sb-vet sb-nadruk" x="${r(mx + boog * .35 + 8)}" y="${r(my + 6)}" style="font-size:20px">${esc(t)}</text>`;
 else if(t) s += `<text class="sb-tekst sb-vet sb-nadruk" x="${r(mx)}" y="${r(my - 12)}" style="font-size:20px" text-anchor="middle">${esc(t)}</text>`;
 return s + '</g>';
}

function lijnstuk(it){
 const {x1=0,y1=0,x2=0,y2=0,zicht=1,stippel=true} = it;
 return `<line class="sb-hulplijn${stippel ? ' sb-stippel' : ''}" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" opacity="${r(zicht)}"/>`;
}

function sector(cx, cy, straal, van, tot){
 // hoeken in graden, 0 = boven, met de klok mee
 const p = g => [cx + straal * Math.sin(g * Math.PI / 180), cy - straal * Math.cos(g * Math.PI / 180)];
 const [x1, y1] = p(van), [x2, y2] = p(tot);
 const groot = tot - van > 180 ? 1 : 0;
 return `M${r(cx)} ${r(cy)} L${r(x1)} ${r(y1)} A${r(straal)} ${r(straal)} 0 ${groot} 1 ${r(x2)} ${r(y2)} Z`;
}

function taart(it){
 const {cx=300,cy=120,straal=80,delen=1,gekleurd=0,markeer=0,nummers=false,label='',zicht=1} = it;
 const n = Math.max(1, Math.round(delen));
 const deel = Math.max(1e-9, delen);
 const f = Math.max(0, Math.min(gekleurd / deel, 1));
 let s = `<g class="sb-taart" opacity="${r(zicht)}">`;
 s += `<circle class="sb-leeg" cx="${r(cx)}" cy="${r(cy)}" r="${r(straal)}"/>`;
 if(f >= .999) s += `<circle class="sb-vul" cx="${r(cx)}" cy="${r(cy)}" r="${r(straal)}"/>`;
 else if(f > 0) s += `<path class="sb-vul" d="${sector(cx, cy, straal, 0, f * 360)}"/>`;
 if(n > 1) for(let i = 0; i < n; i++){
  const g = i * 360 / n * Math.PI / 180;
  s += `<line class="sb-deel" x1="${r(cx)}" y1="${r(cy)}" x2="${r(cx + straal * Math.sin(g))}" y2="${r(cy - straal * Math.cos(g))}"/>`;
 }
 s += `<circle class="sb-rand" cx="${r(cx)}" cy="${r(cy)}" r="${r(straal)}"/>`;
 const m = Math.max(0, Math.min(markeer / deel, 1));
 if(m > 0 && m < .999) s += `<path class="sb-markeer" d="${sector(cx, cy, straal + 5, 0, m * 360)}"/>`;
 else if(m >= .999) s += `<circle class="sb-markeer" cx="${r(cx)}" cy="${r(cy)}" r="${r(straal + 5)}"/>`;
 if(nummers && n <= 12) for(let i = 0; i < n; i++){
  const g = (i + .5) * 360 / n * Math.PI / 180;
  s += `<text class="sb-klein sb-vet" x="${r(cx + straal * .66 * Math.sin(g))}" y="${r(cy - straal * .66 * Math.cos(g) + 5)}" text-anchor="middle">${i + 1}</text>`;
 }
 if(label) s += `<text class="sb-tekst" x="${r(cx)}" y="${r(cy + straal + 24)}" text-anchor="middle">${esc(label)}</text>`;
 return s + '</g>';
}

// Plaatswaardekaart: kolommen met koppen (D H T E) en één of meer rijen cijfers.
function kaart(it){
 const {x=120,y=70,kolommen=['D','H','T','E'],rijen=[],cel=72,h=44,nadruk=-1,zicht=1} = it;
 let s = `<g opacity="${r(zicht)}">`;
 kolommen.forEach((k, i) => {
  const kx = x + i * cel;
  s += `<rect class="${i === nadruk ? 'sb-kaartkop sb-kaartnadruk' : 'sb-kaartkop'}" x="${r(kx)}" y="${r(y)}" width="${cel}" height="${h}"/>`;
  s += `<text class="sb-tekst sb-vet" x="${r(kx + cel / 2)}" y="${r(y + h / 2 + 8)}" text-anchor="middle">${esc(k)}</text>`;
 });
 rijen.forEach((rij, j) => {
  const ry = y + h * (j + 1);
  kolommen.forEach((_, i) => {
   const kx = x + i * cel;
   s += `<rect class="sb-leeg sb-kaartcel${i === nadruk ? ' sb-kaartnadruk' : ''}" x="${r(kx)}" y="${r(ry)}" width="${cel}" height="${h}"/>`;
   const c = rij[i] ?? '';
   if(c !== '') s += `<text class="sb-tekst sb-vet" x="${r(kx + cel / 2)}" y="${r(ry + h / 2 + 8)}" text-anchor="middle">${esc(c)}</text>`;
  });
 });
 return s + '</g>';
}

// Kolomsom: regels rechts uitgelijnd, streep, uitkomst van rechts naar links zichtbaar.
function kolomsom(it){
 const {x=330,y=70,regels=[],uitkomst='',getoond=99,onthoud=[],cel=34,zicht=1,nadruk=-1,tinten=[]} = it;
 const kolom = i => x - (i + .5) * cel; // i = 0 is de eenhedenkolom
 let s = `<g opacity="${r(zicht)}">`;
 if(nadruk >= 0) s += `<rect class="sb-kolomnadruk" x="${r(kolom(nadruk) - cel / 2)}" y="${r(y - 50)}" width="${cel}" height="${r(46 * (regels.length + 1) + 30)}" rx="6"/>`;
 onthoud.forEach((c, i) => { if(c) s += `<text class="sb-klein sb-nadruk sb-vet" x="${r(kolom(i))}" y="${r(y - 30)}" text-anchor="middle">${esc(c)}</text>`; });
 regels.forEach((regel, j) => {
  const ry = y + j * 40;
  const tekens = [...String(regel)].reverse();
  if(tinten[j]){ const n = tekens.filter(c => /\d/.test(c)).length; s += achter(tinten[j], x - n * cel, ry - 24, n * cel, 32); }
  tekens.forEach((c, i) => { if(c.trim()) s += `<text class="sb-tekst sb-vet sb-mono" x="${r(kolom(i))}" y="${r(ry)}" text-anchor="middle">${esc(c)}</text>`; });
 });
 const sy = y + regels.length * 40 - 26;
 s += `<line class="sb-breukstreep" x1="${r(x - cel * 5)}" y1="${r(sy)}" x2="${r(x)}" y2="${r(sy)}"/>`;
 const cijfers = [...String(uitkomst)].reverse();
 const n = Math.round(getoond);
 cijfers.forEach((c, i) => { if(i < n && c.trim()) s += `<text class="sb-tekst sb-vet sb-mono" x="${r(kolom(i))}" y="${r(sy + 32)}" text-anchor="middle">${esc(c)}</text>`; });
 return s + '</g>';
}

// Rooster van rondjes of vakjes: rijen × kolommen, eerste `gekleurd` cellen gekleurd.
function rooster(it){
 const {x=60,y=60,rijen=1,kolommen=1,cel=30,gekleurd=0,vorm='vak',vormen='',groepRijen=false,groepKolommen=0,zicht=1,rijlabels=false} = it;
 const R = Math.max(0, Math.round(rijen)), K = Math.max(0, Math.round(kolommen));
 const kleur = Math.round(gekleurd);
 let s = `<g opacity="${r(zicht)}">`;
 let n = 0;
 for(let j = 0; j < R; j++) for(let i = 0; i < K; i++){
  const cx = x + i * cel + cel / 2, cy = y + j * cel + cel / 2;
  const v = vormen ? (vormen[n] || '') : vorm;
  const klasse = n < kleur || v === 'R' || v === 'V' ? 'sb-vul' : 'sb-leeg';
  if(v === 'rond' || v === 'r' || v === 'R') s += `<circle class="${klasse} sb-celrand" cx="${r(cx)}" cy="${r(cy)}" r="${r(cel * .38)}"/>`;
  else if(v && v !== '-') s += `<rect class="${klasse} sb-celrand" x="${r(cx - cel * .4)}" y="${r(cy - cel * .4)}" width="${r(cel * .8)}" height="${r(cel * .8)}" rx="3"/>`;
  n++;
 }
 if(groepRijen) for(let j = 0; j < R; j++) s += `<rect class="sb-groep" x="${r(x - 3)}" y="${r(y + j * cel + 1)}" width="${r(K * cel + 6)}" height="${r(cel - 2)}" rx="8"/>`;
 if(groepKolommen > 0) for(let i = 0; i < K; i += groepKolommen) s += `<rect class="sb-groep" x="${r(x + i * cel + 1)}" y="${r(y - 3)}" width="${r(Math.min(groepKolommen, K - i) * cel - 2)}" height="${r(R * cel + 6)}" rx="8"/>`;
 if(rijlabels) for(let j = 0; j < R; j++) s += `<text class="sb-klein" x="${r(x - 10)}" y="${r(y + j * cel + cel / 2 + 6)}" text-anchor="end">${j + 1}</text>`;
 return s + '</g>';
}

// Oppervlaktemodel voor vermenigvuldigen: rechthoek gesplitst in delen met labels.
function vlak(it){
 const {x=80,y=60,b=380,h=120,delen=[],hoogteLabel='',zicht=1,toonWaarden=1} = it;
 const totaal = delen.reduce((a, d) => a + (d.w || 0), 0) || 1;
 let s = `<g opacity="${r(zicht)}">`;
 let dx = x;
 delen.forEach((d, i) => {
  const w = b * (d.w || 0) / totaal;
  s += `<rect class="${i % 2 ? 'sb-vlak2' : 'sb-vlak1'}" x="${r(dx)}" y="${r(y)}" width="${r(w)}" height="${h}"/>`;
  s += `<text class="sb-tekst sb-vet" x="${r(dx + w / 2)}" y="${r(y - 10)}" text-anchor="middle">${esc(d.label ?? '')}</text>`;
  if(d.waarde) s += `<text class="sb-tekst sb-vet" x="${r(dx + w / 2)}" y="${r(y + h / 2 + 8)}" text-anchor="middle" opacity="${r(toonWaarden)}">${esc(d.waarde)}</text>`;
  dx += w;
 });
 s += `<rect class="sb-rand" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${h}"/>`;
 if(hoogteLabel) s += `<text class="sb-tekst sb-vet" x="${r(x - 12)}" y="${r(y + h / 2 + 8)}" text-anchor="end">${esc(hoogteLabel)}</text>`;
 return s + '</g>';
}

// Rekenbord: regels onder elkaar; per regel een stuk met nadruk. Regels verschijnen één voor één.
// Een regel is een tekst, of [voor, nadruk, na].
function regels(it){
 const {x=300,y=80,regels:lijst=[],getoond=99,grootte=26,afstand=42,anker='middle',zicht=1} = it;
 const n = Math.round(getoond);
 let s = `<g opacity="${r(zicht)}">`;
 lijst.forEach((regel, i) => {
  if(i >= n) return;
  const [voor, nadruk, na] = Array.isArray(regel) ? regel : [regel, '', ''];
  s += `<text class="sb-tekst sb-vet sb-mono" x="${r(x)}" y="${r(y + i * afstand)}" text-anchor="${anker}" style="font-size:${grootte}px">` +
   `${esc(voor)}${nadruk ? `<tspan class="sb-nadruk sb-onderstreep">${esc(nadruk)}</tspan>` : ''}${esc(na || '')}</text>`;
 });
 return s + '</g>';
}

// Verhoudingstabel: rijen met een label links, kolommen met waarden, pijlen tussen kolommen.
function vtabel(it){
 const {x=150,y=70,rijlabels=[],kolommen=[],cel=96,h=42,pijlen=[],nadruk=-1,zicht=1} = it;
 const lw = rijlabels.length ? 120 : 0;
 let s = `<g opacity="${r(zicht)}">`;
 rijlabels.forEach((l, j) => {
  s += `<rect class="sb-kaartkop" x="${r(x)}" y="${r(y + j * h)}" width="${lw}" height="${h}"/>`;
  s += `<text class="sb-klein sb-vet" x="${r(x + 8)}" y="${r(y + j * h + h / 2 + 6)}">${esc(l)}</text>`;
 });
 kolommen.forEach((kol, i) => {
  const kx = x + lw + i * cel;
  kol.forEach((waarde, j) => {
   s += `<rect class="sb-leeg sb-kaartcel${i === nadruk ? ' sb-kaartnadruk' : ''}" x="${r(kx)}" y="${r(y + j * h)}" width="${cel}" height="${h}"/>`;
   if(waarde !== '') s += `<text class="sb-tekst sb-vet" x="${r(kx + cel / 2)}" y="${r(y + j * h + h / 2 + 8)}" text-anchor="middle">${esc(waarde)}</text>`;
  });
 });
 const rijen = Math.max(1, ...kolommen.map(k => k.length));
 for(const {van=0,naar=1,t='',onder=false,zicht: pz=1} of pijlen){
  const x1 = x + lw + (van + .5) * cel, x2 = x + lw + (naar + .5) * cel;
  const yy = onder ? y + rijen * h + 4 : y - 4;
  const top = onder ? yy + 30 : yy - 30;
  const hoek = Math.atan2(yy - top, x2 - (x1 + x2) / 2);
  s += `<g opacity="${r(pz)}"><path class="sb-pijl" d="M${r(x1)} ${r(yy)} Q${r((x1 + x2) / 2)} ${r(top)} ${r(x2)} ${r(yy)}"/>`;
  const kop = a => `${r(x2 - 10 * Math.cos(hoek + a))} ${r(yy - 10 * Math.sin(hoek + a))}`;
  s += `<path class="sb-pijlkop" d="M${r(x2)} ${r(yy)} L${kop(.5)} L${kop(-.5)} z"/>`;
  if(t) s += `<text class="sb-tekst sb-vet sb-nadruk" x="${r((x1 + x2) / 2)}" y="${r(onder ? top + 18 : top - 2)}" text-anchor="middle" style="font-size:20px">${esc(t)}</text></g>`;
  else s += '</g>';
 }
 return s + '</g>';
}

// Dubbele strook: bovenaan percentages of breuken, onderaan hoeveelheden, met gevuld deel.
function dubbelstrook(it){
 const {x=60,y=96,b=460,h=40,vul=0,boven=[],onder=[],zicht=1,markeerVan=null,markeerTot=null} = it;
 let s = `<g opacity="${r(zicht)}">`;
 s += `<rect class="sb-leeg" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${h}" rx="4"/>`;
 if(vul > 0) s += `<rect class="sb-vul" x="${r(x)}" y="${r(y)}" width="${r(Math.min(vul, 1.6) * b)}" height="${h}" rx="4"/>`;
 if(markeerVan !== null && markeerTot !== null) s += `<rect class="sb-markeer" x="${r(x + markeerVan * b)}" y="${r(y - 4)}" width="${r((markeerTot - markeerVan) * b)}" height="${h + 8}" rx="6"/>`;
 s += `<rect class="sb-rand" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${h}" rx="4"/>`;
 for(const {v,t,zicht: z=1} of boven){
  s += `<g opacity="${r(z)}"><line class="sb-streep" x1="${r(x + v * b)}" y1="${r(y - 8)}" x2="${r(x + v * b)}" y2="${r(y)}"/>`;
  s += `<text class="sb-klein sb-vet" x="${r(x + v * b)}" y="${r(y - 14)}" text-anchor="middle">${esc(t)}</text></g>`;
 }
 for(const {v,t,zicht: z=1} of onder){
  s += `<g opacity="${r(z)}"><line class="sb-streep" x1="${r(x + v * b)}" y1="${r(y + h)}" x2="${r(x + v * b)}" y2="${r(y + h + 8)}"/>`;
  s += `<text class="sb-klein sb-vet" x="${r(x + v * b)}" y="${r(y + h + 28)}" text-anchor="middle">${esc(t)}</text></g>`;
 }
 return s + '</g>';
}

// Veelhoek met hoekpunten en labels (bijv. driehoeken of rechthoeken bij gelijkvormigheid).
// Met kleur (0 tot 1) en tint krijgt hij dezelfde kleuren als een `stuk`.
function veelhoek(it){
 const {punten=[],labels=[],vul=true,zicht=1,kleur=null,tint=1} = it;
 if(!punten.length) return '';
 const d = punten.map(([px, py], i) => `${i ? 'L' : 'M'}${r(px)} ${r(py)}`).join(' ') + ' Z';
 let s = `<g opacity="${kleur === null ? r(zicht) : r2(zicht)}">` + (kleur === null ? `<path class="${vul ? 'sb-vlak1' : 'sb-leeg'} sb-celrand" d="${d}"/>` : `<path class="sb-leeg" d="${d}"/><path class="sb-stukvul${tintklas(tint)}" d="${d}" style="opacity:${r2(kleur)}"/><path class="sb-rand" d="${d}" stroke-linejoin="round"/>`);
 for(const {x: lx, y: ly, t, nadruk} of labels) s += `<text class="sb-klein sb-vet${nadruk ? ' sb-nadruk' : ''}" x="${r(lx)}" y="${r(ly)}" text-anchor="middle">${esc(t)}</text>`;
 return s + '</g>';
}

// Cirkel met middelpunt en (optioneel) straal, diameter of boog in nadruk.
function cirkel(it){
 const {cx=300,cy=130,straal=70,vul=true,toon=[],boogVan=20,boogTot=80,labels=[],zicht=1} = it;
 const p = g => [cx + straal * Math.cos(g * Math.PI / 180), cy - straal * Math.sin(g * Math.PI / 180)];
 let s = `<g opacity="${r(zicht)}"><circle class="${vul ? 'sb-vlak1' : 'sb-leeg'} sb-rand" cx="${r(cx)}" cy="${r(cy)}" r="${r(straal)}"/>`;
 if(toon.includes('straal')) s += `<line class="sb-lijnnadruk" x1="${r(cx)}" y1="${r(cy)}" x2="${r(cx + straal)}" y2="${r(cy)}"/>`;
 if(toon.includes('diameter')) s += `<line class="sb-lijnnadruk" x1="${r(cx - straal)}" y1="${r(cy)}" x2="${r(cx + straal)}" y2="${r(cy)}"/>`;
 if(toon.includes('boog')){ const [x1, y1] = p(boogVan), [x2, y2] = p(boogTot); s += `<path class="sb-lijnnadruk" d="M${r(x1)} ${r(y1)} A${r(straal)} ${r(straal)} 0 ${boogTot - boogVan > 180 ? 1 : 0} 0 ${r(x2)} ${r(y2)}"/>`; }
 if(toon.includes('middelpunt') || toon.includes('straal')) s += `<circle class="sb-as-punt" cx="${r(cx)}" cy="${r(cy)}" r="4"/>`;
 for(const {x: lx, y: ly, t, nadruk} of labels) s += `<text class="sb-klein sb-vet${nadruk ? ' sb-nadruk' : ''}" x="${r(lx)}" y="${r(ly)}" text-anchor="middle">${esc(t)}</text>`;
 return s + '</g>';
}

// Hoek: twee benen vanuit een hoekpunt, hoeken in graden (0 = rechts, tegen de klok in).
function hoek(it){
 const {x=300,y=180,lengte=150,van=0,tot=60,boog=40,t='',recht=false,zicht=1,nadruk=true} = it;
 const p = (g, l) => [x + l * Math.cos(g * Math.PI / 180), y - l * Math.sin(g * Math.PI / 180)];
 const [ax, ay] = p(van, lengte), [bx, by] = p(tot, lengte);
 let s = `<g opacity="${r(zicht)}"><path class="sb-lijn-dik" d="M${r(ax)} ${r(ay)} L${r(x)} ${r(y)} L${r(bx)} ${r(by)}"/>`;
 if(recht){ const [c1x, c1y] = p(van, 18), [c2x, c2y] = p(tot, 18), [c3x, c3y] = [c1x + c2x - x, c1y + c2y - y];
  s += `<path class="sb-lijnnadruk" d="M${r(c1x)} ${r(c1y)} L${r(c3x)} ${r(c3y)} L${r(c2x)} ${r(c2y)}"/>`; }
 else if(Math.abs(tot - van) > .5){ const [x1, y1] = p(van, boog), [x2, y2] = p(tot, boog); const groot = Math.abs(tot - van) > 180 ? 1 : 0;
  s += `<path class="${nadruk ? 'sb-lijnnadruk' : 'sb-hulplijn'}" d="M${r(x1)} ${r(y1)} A${r(boog)} ${r(boog)} 0 ${groot} ${tot > van ? 0 : 1} ${r(x2)} ${r(y2)}"/>`; }
 if(t){ const m = (van + tot) / 2, [tx, ty] = p(m, boog + 26); s += `<text class="sb-klein sb-vet sb-nadruk" x="${r(tx)}" y="${r(ty + 6)}" text-anchor="middle">${esc(t)}</text>`; }
 return s + '</g>';
}

// Assenstelsel met roosterlijnen en punten {px,py,t}; lijnen [{van:[px,py],naar:[px,py],stippel}].
function assen(it){
 const {x=180,y=20,cel=20,minx=-5,maxx=5,miny=-4,maxy=4,punten=[],lijnen=[],veelhoeken=[],zicht=1} = it;
 const X = v => x + (v - minx) * cel, Y = v => y + (maxy - v) * cel;
 let s = `<g opacity="${r(zicht)}">`;
 for(let v = minx; v <= maxx; v++) s += `<line class="sb-raster" x1="${r(X(v))}" y1="${r(Y(miny))}" x2="${r(X(v))}" y2="${r(Y(maxy))}"/>`;
 for(let v = miny; v <= maxy; v++) s += `<line class="sb-raster" x1="${r(X(minx))}" y1="${r(Y(v))}" x2="${r(X(maxx))}" y2="${r(Y(v))}"/>`;
 if(minx <= 0 && maxx >= 0) s += `<line class="sb-as" x1="${r(X(0))}" y1="${r(Y(miny))}" x2="${r(X(0))}" y2="${r(Y(maxy))}"/>`;
 if(miny <= 0 && maxy >= 0) s += `<line class="sb-as" x1="${r(X(minx))}" y1="${r(Y(0))}" x2="${r(X(maxx))}" y2="${r(Y(0))}"/>`;
 for(const {punten: pp, nadruk} of veelhoeken) s += `<path class="${nadruk ? 'sb-vlak2' : 'sb-vlak1'} sb-celrand" d="${pp.map(([a, b], i) => `${i ? 'L' : 'M'}${r(X(a))} ${r(Y(b))}`).join(' ')} Z"/>`;
 for(const {van: [a, b], naar: [c, d], stippel, pijl} of lijnen){
  s += `<line class="${stippel ? 'sb-hulplijn sb-stippel' : 'sb-lijnnadruk'}" x1="${r(X(a))}" y1="${r(Y(b))}" x2="${r(X(c))}" y2="${r(Y(d))}"/>`;
  if(pijl){ const h = Math.atan2(Y(d) - Y(b), X(c) - X(a)); const k = g => `${r(X(c) - 11 * Math.cos(h + g))} ${r(Y(d) - 11 * Math.sin(h + g))}`; s += `<path class="sb-pijlkop" d="M${r(X(c))} ${r(Y(d))} L${k(.45)} L${k(-.45)} z"/>`; }
 }
 for(const {px, py, t, onder} of punten){
  s += `<circle class="sb-punt" cx="${r(X(px))}" cy="${r(Y(py))}" r="6"/>`;
  if(t) s += `<text class="sb-klein sb-vet" x="${r(X(px) + 10)}" y="${r(Y(py) + (onder ? 20 : -8))}">${esc(t)}</text>`;
 }
 return s + '</g>';
}

// Balk in scheve projectie: l (breed), h (hoog), d (diep, getekend onder 45°).
function blok(it){
 const {x=200,y=200,l=120,h=80,d=50,labels=[],zicht=1,nadruk=''} = it;
 const dx = d * .6, dy = d * .6;
 const voor = `M${r(x)} ${r(y)} L${r(x + l)} ${r(y)} L${r(x + l)} ${r(y - h)} L${r(x)} ${r(y - h)} Z`;
 const boven = `M${r(x)} ${r(y - h)} L${r(x + dx)} ${r(y - h - dy)} L${r(x + l + dx)} ${r(y - h - dy)} L${r(x + l)} ${r(y - h)} Z`;
 const zij = `M${r(x + l)} ${r(y)} L${r(x + l + dx)} ${r(y - dy)} L${r(x + l + dx)} ${r(y - h - dy)} L${r(x + l)} ${r(y - h)} Z`;
 let s = `<g opacity="${r(zicht)}">`;
 s += `<path class="${String(nadruk).includes('voor') ? 'sb-vlak2' : 'sb-vlak1'} sb-celrand" d="${voor}"/>`;
 s += `<path class="${String(nadruk).includes('boven') ? 'sb-vlak2' : 'sb-vlak3'} sb-celrand" d="${boven}"/>`;
 s += `<path class="${String(nadruk).includes('zij') ? 'sb-vlak2' : 'sb-vlak3'} sb-celrand" d="${zij}"/>`;
 for(const {x: lx, y: ly, t, nadruk: n} of labels) s += `<text class="sb-klein sb-vet${n ? ' sb-nadruk' : ''}" x="${r(lx)}" y="${r(ly)}" text-anchor="middle">${esc(t)}</text>`;
 return s + '</g>';
}

// Lijnen tekenen (los of als pad): [{x1,y1,x2,y2,nadruk}] plus labels.
function lijnen(it){
 const {lijnen: ll=[],labels=[],zicht=1} = it;
 let s = `<g opacity="${r(zicht)}">`;
 for(const {x1, y1, x2, y2, nadruk, stippel} of ll) s += `<line class="${nadruk ? 'sb-lijnnadruk' : stippel ? 'sb-hulplijn sb-stippel' : 'sb-lijn-dik'}" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}"/>`;
 for(const {x: lx, y: ly, t, nadruk} of labels) s += `<text class="sb-klein sb-vet${nadruk ? ' sb-nadruk' : ''}" x="${r(lx)}" y="${r(ly)}" text-anchor="middle">${esc(t)}</text>`;
 return s + '</g>';
}

// Gradenboog: halve cirkel met streepjes per 10° en getallen per 30°. dubbel:1 geeft ook een binnenste schaal die links begint.
function gradenboog(it){
 const {x=300,y=190,straal=150,dubbel=0,zicht=1} = it;
 const p = (g, l) => [x + l * Math.cos(g * Math.PI / 180), y - l * Math.sin(g * Math.PI / 180)];
 let s = `<g opacity="${r(zicht)}"><path class="sb-vlak3 sb-celrand" d="M${r(x - straal)} ${r(y)} A${r(straal)} ${r(straal)} 0 0 1 ${r(x + straal)} ${r(y)} Z"/>`;
 for(let g = 0; g <= 180; g += 10){ const [a, b] = p(g, straal), [c, d] = p(g, straal - (g % 30 ? 8 : 14)); s += `<line class="sb-celrand" x1="${r(a)}" y1="${r(b)}" x2="${r(c)}" y2="${r(d)}"/>`;
  if(g % 30 === 0){ const [tx, ty] = p(g, straal - 30); s += `<text class="sb-klein" x="${r(tx)}" y="${r(ty + (dubbel && g % 180 === 0 ? -5 : 6))}" text-anchor="middle" style="font-size:14px">${g}</text>`; if(dubbel){ const [ix, iy] = p(180 - g, straal - 52); s += `<text class="sb-klein" x="${r(ix)}" y="${r(iy + (g % 180 ? 6 : -5))}" text-anchor="middle" style="font-size:14px">${g}</text>`; } } }
 return s + `<circle class="sb-as-punt" cx="${r(x)}" cy="${r(y)}" r="4"/></g>`;
}

// Cilinder of kegel (rechtop): x,y = midden van het grondvlak.
function cilinder(it){
 const {x=200,y=190,straal=60,h=120,kegel=false,nadruk='',labels=[],zicht=1} = it;
 const ry = straal * .3, top = y - h, nd = String(nadruk);
 const ell = (cy, k) => `<ellipse class="${k} sb-celrand" cx="${r(x)}" cy="${r(cy)}" rx="${r(straal)}" ry="${r(ry)}"/>`;
 let s = `<g opacity="${r(zicht)}">`;
 if(kegel){
  s += `<path class="${nd.includes('mantel') ? 'sb-vlak2' : 'sb-vlak1'} sb-celrand" d="M${r(x - straal)} ${r(y)} L${r(x)} ${r(top)} L${r(x + straal)} ${r(y)} A${r(straal)} ${r(ry)} 0 0 1 ${r(x - straal)} ${r(y)} Z"/>`;
  s += `<path class="sb-hulplijn sb-stippel" d="M${r(x - straal)} ${r(y)} A${r(straal)} ${r(ry)} 0 0 1 ${r(x + straal)} ${r(y)}"/>`;
 } else {
  s += `<path class="${nd.includes('mantel') ? 'sb-vlak2' : 'sb-vlak1'} sb-celrand" d="M${r(x - straal)} ${r(top)} L${r(x - straal)} ${r(y)} A${r(straal)} ${r(ry)} 0 0 0 ${r(x + straal)} ${r(y)} L${r(x + straal)} ${r(top)}"/>`;
  if(nd.includes('grondvlak')) s += ell(y, 'sb-vlak2') ; else s += `<path class="sb-hulplijn sb-stippel" d="M${r(x - straal)} ${r(y)} A${r(straal)} ${r(ry)} 0 0 1 ${r(x + straal)} ${r(y)}"/>`;
  s += ell(top, nd.includes('grondvlak') ? 'sb-vlak2' : 'sb-vlak3');
 }
 for(const {x: lx, y: ly, t, nadruk: n} of labels) s += `<text class="sb-klein sb-vet${n ? ' sb-nadruk' : ''}" x="${r(lx)}" y="${r(ly)}" text-anchor="middle">${esc(t)}</text>`;
 return s + '</g>';
}

// Grafiek met assen, streepjes, reeksen (lijnen), staven en afleeslijnen.
function grafiek(it){
 const {x=90,y=40,b=420,h=160,minx=0,maxx=10,miny=0,maxy=10,stapx=1,stapy=1,xnaam='',ynaam='',reeksen=[],staven=[],lezen=[],punten=[],labelsy=true,labelsx=true,xlabels=null,letter=14,zicht=1} = it;
 const X = v => x + (v - minx) / (maxx - minx) * b, Y = v => y + h - (v - miny) / (maxy - miny) * h;
 const getal = v => String(Math.round(v * 100) / 100).replace('.', ',');
 const ax = Y(Math.min(Math.max(0, miny), maxy)), ay = X(Math.min(Math.max(0, minx), maxx));
 let s = `<g opacity="${r(zicht)}">`;
 for(let v = miny; v <= maxy + 1e-9; v += stapy) s += `<line class="sb-raster" x1="${r(x)}" y1="${r(Y(v))}" x2="${r(x + b)}" y2="${r(Y(v))}"/>`;
 for(const {x: sx, v, t, nadruk, breedte = .6, basis = Math.max(miny, 0)} of staven){
  const w = breedte * b / (maxx - minx);
  s += `<rect class="${nadruk ? 'sb-vlak2' : 'sb-vul'} sb-celrand" x="${r(X(sx) - w / 2)}" y="${r(Y(Math.max(v, basis)))}" width="${r(w)}" height="${r(Math.abs(Y(basis) - Y(v)))}"/>`;
  if(t) s += `<text class="sb-klein sb-vet${nadruk ? ' sb-nadruk' : ''}" x="${r(X(sx))}" y="${r(Y(Math.max(v, basis)) - 6)}" text-anchor="middle">${esc(t)}</text>`;
 }
 s += `<line class="sb-as" x1="${r(x)}" y1="${r(ax)}" x2="${r(x + b + 10)}" y2="${r(ax)}"/><line class="sb-as" x1="${r(ay)}" y1="${r(y + h)}" x2="${r(ay)}" y2="${r(y - 8)}"/>`;
 if(labelsx) for(const [v, t] of (xlabels || (() => { const l = []; for(let v = minx; v <= maxx + 1e-9; v += stapx) l.push([v, getal(v)]); return l; })())){
  s += `<line class="sb-as" x1="${r(X(v))}" y1="${r(ax)}" x2="${r(X(v))}" y2="${r(ax + 5)}"/><text class="sb-klein" x="${r(X(v))}" y="${r(ax + 20)}" text-anchor="middle" style="font-size:${letter}px">${esc(t)}</text>`;
 }
 if(labelsy) for(let v = miny; v <= maxy + 1e-9; v += stapy) s += `<text class="sb-klein" x="${r(ay - 8)}" y="${r(Y(v) + 5)}" text-anchor="end" style="font-size:${letter}px">${getal(v)}</text>`;
 if(xnaam) s += `<text class="sb-klein" x="${r(x + b + 14)}" y="${r(ax + 5)}" style="font-size:${letter}px">${esc(xnaam)}</text>`;
 if(ynaam) s += `<text class="sb-klein" x="${r(ay + 8)}" y="${r(y - 10)}" style="font-size:${letter}px">${esc(ynaam)}</text>`;
 for(const {punten: pp = [], nadruk, stippen, stippel} of reeksen){
  if(pp.length > 1) s += `<path class="${nadruk ? 'sb-lijnnadruk' : stippel ? 'sb-hulplijn sb-stippel' : 'sb-grafieklijn'}" d="${pp.map(([a, c], i) => `${i ? 'L' : 'M'}${r(X(a))} ${r(Y(c))}`).join(' ')}"/>`;
  if(stippen) for(const [a, c] of pp) s += `<circle class="sb-punt" cx="${r(X(a))}" cy="${r(Y(c))}" r="5"/>`;
 }
 for(const {x: lx, y: ly, t} of lezen){
  s += `<path class="sb-hulplijn sb-stippel" d="M${r(X(lx))} ${r(ax)} L${r(X(lx))} ${r(Y(ly))} L${r(ay)} ${r(Y(ly))}"/>`;
  s += `<circle class="sb-punt" cx="${r(X(lx))}" cy="${r(Y(ly))}" r="6"/>`;
  if(t) s += `<text class="sb-klein sb-vet sb-nadruk" x="${r(X(lx) + 10)}" y="${r(Y(ly) - 8)}">${esc(t)}</text>`;
 }
 for(const {x: px, y: py, t, onder} of punten){
  s += `<circle class="sb-punt" cx="${r(X(px))}" cy="${r(Y(py))}" r="6"/>`;
  if(t) s += `<text class="sb-klein sb-vet sb-nadruk" x="${r(X(px))}" y="${r(Y(py) + (onder ? 24 : -10))}" text-anchor="middle">${esc(t)}</text>`;
 }
 return s + '</g>';
}

// Netwerk: knopen {n,x,y} en kanten {a,b,t,nadruk}.
function graaf(it){
 const {knopen=[],kanten=[],zicht=1} = it;
 const k = new Map(knopen.map(n => [n.n, n]));
 let s = `<g opacity="${r(zicht)}">`;
 for(const {a, b, t, nadruk} of kanten){ const p = k.get(a), q = k.get(b); if(!p || !q) continue;
  s += `<line class="${nadruk ? 'sb-lijnnadruk' : 'sb-lijn-dik'}" x1="${r(p.x)}" y1="${r(p.y)}" x2="${r(q.x)}" y2="${r(q.y)}"/>`;
  if(t) s += `<text class="sb-klein sb-vet${nadruk ? ' sb-nadruk' : ''}" x="${r((p.x + q.x) / 2)}" y="${r((p.y + q.y) / 2 - 8)}" text-anchor="middle">${esc(t)}</text>`; }
 for(const {n, x: nx, y: ny, nadruk} of knopen) s += `<circle class="${nadruk ? 'sb-vlak2' : 'sb-leeg'} sb-celrand" cx="${r(nx)}" cy="${r(ny)}" r="18"/><text class="sb-klein sb-vet" x="${r(nx)}" y="${r(ny + 6)}" text-anchor="middle">${esc(n)}</text>`;
 return s + '</g>';
}

// ---- losse stukken die kunnen schuiven, gesneden en samengevoegd worden (sinds de uitgebreide animaties, 12-2026) ----
const r2 = getal => Math.round(getal * 100) / 100;

// Eén rechthoekig stuk. kleur: 0 = wit, 1 = vol. rand: 0 = geen lijn (het stuk zit nog vast aan de rest). wit: 0 = doorzichtig.
// lijn: dikte van de rand (voor heel kleine stukjes). t: tekst in het stuk, met letter als grootte.
function stuk(it){
 const {x=0,y=0,b=40,h=40,kleur=0,rand=1,wit=1,lijn=2,t='',letter=16,tint=1,zicht=1} = it;
 const vak = `x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${r(h)}"`;
 return `<g opacity="${r2(zicht)}"><rect class="sb-leeg" ${vak} style="opacity:${r2(wit)}"/><rect class="sb-stukvul${tintklas(tint)}" ${vak} style="opacity:${r2(kleur)};stroke-width:${r2(Math.min(lijn, 2))}"/><rect class="sb-rand" ${vak} style="opacity:${r2(rand)};stroke-width:${r2(lijn)}"/>${t === '' ? '' : `<text class="sb-tekst sb-vet" x="${r(x + b / 2)}" y="${r(y + h / 2 + letter * .36)}" style="font-size:${letter}px" text-anchor="middle">${esc(t)}</text>`}</g>`;
}

// Een fiche of knikker: rond, of vierkant met vierkant:1.
function fiche(it){
 const {x=0,y=0,straal=14,vierkant=0,kleur=0,t='',letter=16,tint=1,zicht=1} = it;
 const vorm = (klas, stijl = '') => vierkant ? `<rect class="${klas}" x="${r(x - straal)}" y="${r(y - straal)}" width="${r(2 * straal)}" height="${r(2 * straal)}"${stijl}/>` : `<circle class="${klas}" cx="${r(x)}" cy="${r(y)}" r="${r(straal)}"${stijl}/>`;
 return `<g opacity="${r2(zicht)}">${vorm('sb-leeg')}${vorm('sb-stukvul' + tintklas(tint), ` style="opacity:${r2(kleur)}"`)}${vorm('sb-rand')}${t === '' ? '' : `<text class="sb-tekst sb-vet" x="${r(x)}" y="${r(y + letter * .36)}" style="font-size:${letter}px" text-anchor="middle">${esc(t)}</text>`}</g>`;
}

// Een duizendblok: een vierkant met een dak en een zijkant.
function kubus(it){
 const {x=0,y=0,maat=54,diep=12,kleur=1,zicht=1} = it, a = r(maat), d = r(diep);
 const vlakken = [`M${r(x)} ${r(y)}h${a}v${a}h${-a}z`, `M${r(x)} ${r(y)}l${d} ${-d}h${a}l${-d} ${d}z`, `M${r(x + maat)} ${r(y)}l${d} ${-d}v${a}l${-d} ${d}z`];
 return `<g opacity="${r2(zicht)}">${vlakken.map(p => `<path class="sb-leeg" d="${p}"/><path class="sb-stukvul" d="${p}" style="opacity:${r2(kleur)}"/><path class="sb-rand" d="${p}" stroke-linejoin="round"/>`).join('')}</g>`;
}

// Een getal dat meetelt terwijl het beeld beweegt: v loopt van de oude naar de nieuwe waarde.
function getal(it){
 const {x=0,y=0,v=0,dec=0,voor='',na='',grootte=22,anker='middle',nadruk=false,vlak=0,zicht=1} = it;
 const kleinste = Math.pow(10, -dec) / 1000;
 return tekst({x, y, grootte, anker, nadruk, vlak, vet:true, zicht, t:voor + (Math.floor((v + kleinste) * 10 ** dec) / 10 ** dec).toFixed(dec).replace('.', ',') + na});
}

// Een heuvel met een bal: v = 0 links beneden, .5 op de top, 1 rechts beneden.
function heuvel(it){
 const {x=30,y=170,b=340,h=90,v=.5,bal=1,zicht=1} = it;
 const hoogte = q => y - h * (1 - Math.cos(2 * Math.PI * q)) / 2;
 let d = ''; for(let k = 0; k <= 40; k++) d += `${k ? 'L' : 'M'}${r(x + b * k / 40)} ${r(hoogte(k / 40))}`;
 const helling = -Math.PI * h / b * Math.sin(2 * Math.PI * v), lang = Math.hypot(1, helling);
 return `<g opacity="${r2(zicht)}"><path class="sb-sprong" d="${d}"/>${bal ? `<circle class="sb-punt" cx="${r(x + b * v + 11 * helling / lang)}" cy="${r(hoogte(v) - 11 / lang)}" r="10"/>` : ''}</g>`;
}

// Eén punt van een taart, van hoek `van` tot `tot` (graden, 0 = boven). uit: zo ver schuift de punt naar buiten.
function taartpunt(it){
 const {cx=100,cy=100,straal=60,van=0,tot=90,uit=0,kleur=0,rand=1,wit=1,tint=1,zicht=1} = it;
 const g = (van + tot) / 2 * Math.PI / 180;
 const d = tot - van > 359.5 ? `M${r(cx)} ${r(cy - straal)} a${r(straal)} ${r(straal)} 0 1 1 -.01 0 Z` : sector(cx + uit * Math.sin(g), cy - uit * Math.cos(g), straal, van, tot);
 return `<g opacity="${r2(zicht)}"><path class="sb-leeg" d="${d}" style="opacity:${r2(wit)}"/><path class="sb-stukvul${tintklas(tint)}" d="${d}" style="opacity:${r2(kleur)}"/><path class="sb-rand" d="${d}" stroke-linejoin="round" style="opacity:${r2(rand)}"/></g>`;
}

// Snijlijn. Laat hem groeien met begin:{x2:x1, y2:y1, zicht:1}.
function snede(it){
 const {x1=0,y1=0,x2=0,y2=0,nadruk=0,zicht=1} = it;
 return `<g opacity="${r2(zicht)}"><line class="sb-as" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}"/><line class="sb-snede" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" style="opacity:${r2(nadruk)}"/></g>`;
}

// Rechte lijn in kleur 1, 2 of 3, bijvoorbeeld in een grafiek. Laat hem groeien met begin:{x2, y2, zicht:1}.
function lijn(it){
 const {x1=0,y1=0,x2=0,y2=0,tint=1,dik=4,stippel=0,zicht=1} = it;
 return `<line class="sb-sprong${tintklas(tint)}${stippel ? ' sb-stippel' : ''}" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" style="stroke-width:${r(dik)}" stroke-linecap="round" opacity="${r2(zicht)}"/>`;
}

// Stippellijn om een groep: een rechthoek, of een ring als er een straal is.
function kader(it){
 const {x=0,y=0,b=100,h=60,cx=0,cy=0,straal=0,zicht=1} = it;
 return straal > 0
  ? `<circle class="sb-markeer" cx="${r(cx)}" cy="${r(cy)}" r="${r(straal)}" opacity="${r2(zicht)}"/>`
  : `<rect class="sb-markeer" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${r(h)}" rx="8" opacity="${r2(zicht)}"/>`;
}

// Een punt dat over de getallenlijn springt: v loopt van 0 naar 1, met `stukken` sprongen op de hele lijn.
function springer(it){
 const {x=30,y=120,b=340,stukken=4,v=0,hoog=34,tint=1,zicht=1} = it;
 const w = b / stukken, n = v * stukken, heel = Math.floor(n + 1e-6), f = Math.max(0, n - heel);
 const boog = (i, tot) => { let d = ''; for(let k = 0; k <= 12; k++){ const q = tot * k / 12; d += `${k ? 'L' : 'M'}${r(x + (i + q) * w)} ${r(y - 10 - Math.sin(Math.PI * q) * hoog)}`; } return `<path class="sb-sprong${tintklas(tint)}" d="${d}"/>`; };
 let s = `<g opacity="${r2(zicht)}">`;
 for(let i = 0; i < heel; i++) s += boog(i, 1);
 if(f > .01) s += boog(heel, f);
 return s + `<circle class="sb-punt${tintklas(tint)}" cx="${r(x + n * w)}" cy="${r(y - Math.sin(Math.PI * f) * (hoog + 10))}" r="10"/></g>`;
}

// Sprongen van x1 naar x2, naar links of naar rechts. v = 0 tot 1: hoe ver de bal is. n sprongen; bal: 0 = alleen de bogen.
function hop(it){
 const {x1=0,x2=100,y=120,n=1,v=1,hoog=34,bal=1,tint=1,zicht=1} = it;
 const w = (x2 - x1) / n, ver = v * n, heel = Math.floor(ver + 1e-6), f = Math.max(0, ver - heel);
 const boog = (i, tot) => { let d = ''; for(let k = 0; k <= 12; k++){ const q = tot * k / 12; d += `${k ? 'L' : 'M'}${r(x1 + (i + q) * w)} ${r(y - 10 - Math.sin(Math.PI * q) * hoog)}`; } return `<path class="sb-sprong${tintklas(tint)}" d="${d}"/>`; };
 let s = `<g opacity="${r2(zicht)}">`;
 for(let i = 0; i < heel; i++) s += boog(i, 1);
 if(f > .01) s += boog(heel, f);
 return s + (bal ? `<circle class="sb-punt${tintklas(tint)}" cx="${r(x1 + ver * w)}" cy="${r(y - Math.sin(Math.PI * f) * (hoog + 10))}" r="10"/>` : '') + '</g>';
}

// Thermometer. v = stand; schaal van min tot max, met een streepje per graad en een getal per `per` graden.
function thermometer(it){
 const {x=60,y=20,h=180,min=-8,max=4,v=0,per=2,zicht=1} = it, Y = q => y + (max - q) / (max - min) * h;
 let s = `<g opacity="${r2(zicht)}"><rect class="sb-leeg" x="${r(x - 9)}" y="${r(y - 12)}" width="18" height="${r(h + 24)}" rx="9"/><rect class="sb-stukvul" x="${r(x - 5)}" y="${r(Y(v))}" width="10" height="${r(y + h + 10 - Y(v))}"/><circle class="sb-stukvul" cx="${r(x)}" cy="${r(y + h + 16)}" r="13"/>`;
 s += `<rect class="sb-rand" x="${r(x - 9)}" y="${r(y - 12)}" width="18" height="${r(h + 18)}" rx="9"/><circle class="sb-rand" cx="${r(x)}" cy="${r(y + h + 16)}" r="14"/><rect class="sb-stukvul" x="${r(x - 5)}" y="${r(y + h - 4)}" width="10" height="16"/>`;
 for(let q = min; q <= max; q++){ const groot = q % per === 0; s += `<line class="sb-streep" x1="${r(x + 9)}" y1="${r(Y(q))}" x2="${r(x + (groot ? 21 : 15))}" y2="${r(Y(q))}"/>`; if(groot) s += `<text class="sb-klein${q === 0 ? ' sb-vet' : ''}" x="${r(x + 26)}" y="${r(Y(q) + 6)}">${String(q).replace('-', '−')}</text>`; }
 return s + '</g>';
}

// Een vat met vloeistof: beker, of fles met een hals (nek:1). v = 0 tot 1: hoe vol het lijf is. x = midden, y = onderkant.
function vat(it){
 const {x=60,y=180,b=50,h=100,v=0,nek=0,tint=1,zicht=1} = it, l = x - b / 2, n = b * .32, s1 = h * .2, s2 = h * .14;
 const d = nek ? `M${r(l)} ${r(y)} v${r(-h)} l${r((b - n) / 2)} ${r(-s1)} v${r(-s2)} h${r(n)} v${r(s2)} l${r((b - n) / 2)} ${r(s1)} v${r(h)} z` : `M${r(l)} ${r(y - h)} V${r(y)} H${r(l + b)} V${r(y - h)}`;
 return `<g opacity="${r2(zicht)}">${v > .001 ? `<rect class="sb-stukvul${tintklas(tint)}" x="${r(l + 1)}" y="${r(y - h * v)}" width="${r(b - 2)}" height="${r(h * v)}"/>` : ''}<path class="sb-rand" d="${d}" style="stroke-width:3" stroke-linejoin="round"/></g>`;
}

// Een poppetje, met of zonder bril.
function poppetje(it){
 const {x=0,y=0,maat=1,bril=0,kleur=0,tint=1,zicht=1} = it;
 const lijf = 'M-15 32 Q-15 11 0 11 Q15 11 15 32 Z';
 return `<g opacity="${r2(zicht)}" transform="translate(${r(x)} ${r(y)}) scale(${r2(maat)})"><path class="sb-leeg" d="${lijf}"/><path class="sb-stukvul${tintklas(tint)}" d="${lijf}" style="opacity:${r2(kleur)}"/><path class="sb-rand" d="${lijf}"/><circle class="sb-leeg" r="11"/><circle class="sb-rand" r="11"/>${bril ? '<path class="sb-rand" d="M-9 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M1 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/>' : ''}</g>`;
}

export const bouwers = {stuk, fiche, kubus, getal, heuvel, taartpunt, snede, kader, springer, hop, lijn, thermometer, vat, poppetje, strook, taart, getallenlijn, breuk, tekst, pijl, lijnstuk, kaart, kolomsom, rooster, vlak, regels, vtabel, dubbelstrook, veelhoek, cirkel, hoek, assen, blok, lijnen, gradenboog, cilinder, grafiek, graaf};

export function tekenScene(scene){
 const delen = (scene?.items || []).map(it => (bouwers[it.soort] || (() => ''))(it)).join('');
 return delen;
}

// ---- overgangen -------------------------------------------------------
function mengWaarde(a, b, t){
 if(typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
 if(Array.isArray(a) && Array.isArray(b)){
  return b.map((bi, i) => i < a.length ? mengWaarde(a[i], bi, t) : mengWaarde(fadeIn(bi), bi, t));
 }
 if(a && b && typeof a === 'object' && typeof b === 'object'){
  const uit = {};
  for(const k of new Set([...Object.keys(a), ...Object.keys(b)])){
   const av = k in a ? a[k] : (k === 'zicht' ? 1 : undefined);
   const bv = k in b ? b[k] : (k === 'zicht' ? 1 : undefined);
   uit[k] = av !== undefined && bv !== undefined ? mengWaarde(av, bv, t) : (bv !== undefined ? bv : av);
  }
  return uit;
 }
 return t < .5 ? a : b;
}
const fadeIn = it => (it && typeof it === 'object' && !Array.isArray(it)) ? {...it, zicht: 0} : it;

// Waarden die een item heeft als ze er niet bij staan. Zonder deze lijst springt zo'n waarde pas aan het eind van de overgang.
const VORM = {tint:1, rand:1, wit:1}, LETTERS = {vlak:0, nadruk:false, grootte:22};
const STANDAARD = {stuk:VORM, taartpunt:{...VORM, uit:0}, fiche:{tint:1}, poppetje:{tint:1, kleur:0}, springer:{tint:1}, hop:{tint:1}, lijn:{tint:1}, vat:{tint:1}, tekst:LETTERS, getal:LETTERS, breuk:{vlak:0}};
function mengItem(a, b, t){
 const van = {...STANDAARD[a.soort], ...a}, naar = {...STANDAARD[b.soort], ...b}, uit = mengWaarde(van, naar, t);
 // Kleuren lopen niet in elkaar over: halverwege wisselen ze.
 for(const k of ['tint', 'vlak']) if(k in naar) uit[k] = t < .5 ? van[k] : naar[k];
 return uit;
}

// Extra velden op een item in `naar`:
// fase:[a,b]  het item beweegt alleen in dat deel van de overgang, zodat dingen na elkaar gebeuren;
// begin:{...} waar een nieuw item begint (anders verschijnt het op zijn eigen plek).
export function mengScenes(van, naar, t){
 // Oude tekst verdwijnt voordat nieuwe verschijnt; anders staan ze even door elkaar.
 const isTekst = it => it.soort === 'tekst' || it.soort === 'breuk' || it.soort === 'getal';
 const eigen = it => it.fase ? Math.max(0, Math.min(1, (t - it.fase[0]) / (it.fase[1] - it.fase[0]))) : t;
 const oud = new Map((van?.items || []).map(it => [it.id, it]));
 const items = [];
 for(const it of naar?.items || []){
  const vorig = oud.get(it.id);
  items.push(vorig && vorig.soort === it.soort ? mengItem(vorig, it, eigen(it)) : mengWaarde({...it, zicht: 0, ...it.begin}, it, isTekst(it) && !it.fase ? Math.max(0, 2 * t - 1) : eigen(it)));
  oud.delete(it.id);
 }
 for(const it of oud.values()) items.push({...it, zicht: (it.zicht ?? 1) * (isTekst(it) ? Math.max(0, 1 - 2 * t) : 1 - t)});
 return {items};
}
