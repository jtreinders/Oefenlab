import { crust, platesAt, quakeAt, tsunamiAt, tsunamiDistance } from './model.js';
import { plates, land, boundaries } from './kaartdata.js';

export const sites = [
  ['ijsland', 44.6, 14.2, 'IJsland', '⟷'],
  ['andes', 29.5, 64.5, 'Andes', '⟶⟵'],
  ['himalaya', 73.8, 33.4, 'Himalaya', '⟶⟵'],
  ['san-andreas', 16.9, 29.3, 'San Andreas', '⇅'],
  ['japan', 91.0, 41.0, 'Marianen', '⟶⟵'],
];

const labels = [
  [82, 91, 'Noord-Amerikaanse'], [63, 196, 'Pacifische'], [670, 208, 'Pacifische'],
  [234, 224, 'Zuid-Amerikaanse'], [370, 181, 'Afrikaanse'], [535, 65, 'Euraziatische'],
  [533, 149, 'Indische'], [610, 245, 'Australische'], [157, 253, 'Nazca'],
  [400, 333, 'Antarctische'], [478, 135, 'Arabische'],
];

const wereld = { x: 0, y: 0, breedte: 720, hoogte: 360 };
let mobiel;
let gekozenPlek = null;
let toonWereld = false;

function pasKaartAan() {
  const kaart = document.querySelector('#kaart');
  const knop = document.querySelector('#kaartzoom');
  const kanZoomen = mobiel.matches && gekozenPlek !== null;
  const ingezoomd = kanZoomen && !toonWereld;
  const naam = gekozenPlek?.[3];
  const breedte = 216;
  const hoogte = 108;
  const gebied = ingezoomd ? {
    x: Math.max(0, Math.min(wereld.breedte - breedte, gekozenPlek[1] / 100 * wereld.breedte - breedte / 2)),
    y: Math.max(0, Math.min(wereld.hoogte - hoogte, gekozenPlek[2] / 100 * wereld.hoogte - hoogte / 2)),
    breedte, hoogte,
  } : wereld;

  kaart.setAttribute('viewBox', `${gebied.x} ${gebied.y} ${gebied.breedte} ${gebied.hoogte}`);
  kaart.setAttribute('aria-label', ingezoomd ? `Kaart rond ${naam}. Donkere lijnen geven plaatgrenzen aan.` :
    'Wereldkaart van tektonische platen. Donkere lijnen geven plaatgrenzen aan.');
  document.querySelector('#kaarttitel').textContent = ingezoomd ? `Kaart rond ${naam}` : 'Wereldkaart';
  knop.hidden = !kanZoomen;
  knop.textContent = ingezoomd ? 'Toon wereldkaart' : `Zoom in op ${naam}`;

  sites.forEach(([id, x, y]) => {
    const punt = document.querySelector(`#kaartkeuzes [data-site="${id}"]`);
    punt.hidden = ingezoomd && id !== gekozenPlek[0];
    punt.style.left = `${(x * wereld.breedte / 100 - gebied.x) / gebied.breedte * 100}%`;
    punt.style.top = `${(y * wereld.hoogte / 100 - gebied.y) / gebied.hoogte * 100}%`;
  });
}

export function kaartGebied(id) {
  gekozenPlek = sites.find(([site]) => site === id) || null;
  toonWereld = false;
  pasKaartAan();
}

export function drawMap() {
  const svg = document.querySelector('#kaart');
  if (svg.hasChildNodes()) return;
  mobiel = matchMedia('(max-width: 520px)');
  svg.innerHTML = `<rect width="720" height="360" fill="#dbeaf2"/>
    <g fill-rule="evenodd">${plates}</g>
    <path d="${land}" fill="#f3f1df" fill-opacity=".72" stroke="#688586" stroke-width=".75"/>
    <path d="${boundaries}" fill="none" stroke="#354d5d" stroke-width="1.45"/>
    <g class="kaartlabels">${labels.map(([x,y,name]) => text(x,y,name,14,'middle')).join('')}</g>`;
  document.querySelector('#kaartkeuzes').innerHTML = sites.map(([id,x,y,name,symbol]) =>
    `<button type="button" class="kaartpunt" data-site="${id}" style="left:${x}%;top:${y}%" aria-label="${name} op de kaart" title="${name}"><span aria-hidden="true">${symbol}</span></button>`
  ).join('');
  document.querySelector('#kaartzoom').onclick = () => {
    toonWereld = !toonWereld;
    pasKaartAan();
  };
  mobiel.addEventListener('change', pasKaartAan);
}

export function mapContext(p, mode, navigate, active, modules) {
  const panel = document.querySelector('#kaartpaneel');
  const current = active.id;
  const onMap = sites.some(([id]) => id === current);
  panel.hidden = !onMap && !active.kaart;
  if (panel.hidden) return;
  drawMap();
  const edited = mode==='vrij' && active.fields.some(field => (!field.show || field.show(p)) && field.value !== p[field.id]);
  const status = document.querySelector('#kaartstatus');
  const label = !onMap ? 'Kies een plek op de kaart om daar te kijken' :
    sites.find(([id]) => id === current)[3] + (edited ? ' · doorsnede met eigen instellingen' : ' · doorsnede hieronder');
  if (status.textContent !== label) status.textContent = label;
  if (panel.dataset.site === current && panel.dataset.mode === mode) return;
  panel.dataset.site = current;
  panel.dataset.mode = mode;
  kaartGebied(current);
  for (const button of panel.querySelectorAll('[data-site]')) {
    button.setAttribute('aria-pressed', String(button.dataset.site === current));
    button.onclick = () => navigate(mode, modules.find(m => m.id === button.dataset.site));
  }
}

const text = (x, y, label, size = 17, anchor = 'start', color = '#16233b') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="700">${label}</text>`;
const line = (x1,y1,x2,y2,stroke='#395468',width=2, extra='') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const rect = (x,y,w,h,fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const path = (d,fill,stroke='none',width=1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
const arrow = (x,y,dx,dy,color='#382b45') => {
  const length = Math.hypot(dx,dy);
  if (length < 2) return '';
  const endX=x+dx, endY=y+dy, ux=dx/length, uy=dy/length;
  return line(x,y,endX,endY,color,3)+path(`M${endX},${endY} l${-10*ux-5*uy},${-10*uy+5*ux} l${10*uy},${-10*ux} Z`,color);
};
const ink = '#263d4c';
const sea = '#a4d5e5';
const ocean = '#44778a';
const continent = '#a67845';
const heat = '#b94323';
const mantle = '#e5b68f';
const stripes = `<defs><pattern id="mantel" patternUnits="userSpaceOnUse" width="12" height="12"><rect width="12" height="12" fill="${mantle}"/><path d="M0 11H12" stroke="#be8261" stroke-opacity=".35"/></pattern><clipPath id="frame"><rect x="14" y="46" width="572" height="222" rx="8"/></clipPath></defs>`;
const sky = '#e5f1f3';
const seaLevel = 104;
// Zee alleen boven oceaankorst. Bij subductie tekent de doorsnede zelf de zee tot aan de trog en de kust.
function seaBand(p, r) {
  const band = (x, w) => rect(x, seaLevel, w, 138 - seaLevel, sea);
  if (r.process === 'subduction' || r.process === 'collision') return '';
  return (p.leftCrust === 'oceaan' ? band(14, 286) : '') + (p.rightCrust === 'oceaan' ? band(300, 286) : '');
}
const processName = { ridge: 'Mid-oceanische rug', rift: 'Slenkvorming', transform: 'Transformbreuk', subduction: 'Subductie', collision: 'Gebergtevorming' };
const crustColor = kind => kind === 'land' ? continent : ocean;
const top = kind => kind === 'land' ? 100 : 138;
const thickness = kind => 5 + crust[kind].thickness * .72;

const punten = lijst => lijst.map(([x,y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
const vlak = (lijst, fill, stroke='none', width=1) => path(`M${punten(lijst)}Z`, fill, stroke, width);
const reeks = (n, functie) => Array.from({length:n+1}, (_,i) => functie(i/n));

// Eén schaal voor de duikende plaat: 0,26 beeldpunt per km, horizontaal en verticaal.
export const DUIK = { schaal:.26, scharnier:205, boven:137, straal:42, magma:178 };
/** Punt op de bovenkant van de duikende plaat, s beeldpunten voorbij het scharnier. Na de bocht is de helling precies de duikhoek. */
export function duikPunt(s, graden) {
  const hoek = graden * Math.PI / 180, bocht = DUIK.straal * hoek;
  if (s <= 0) return [DUIK.scharnier + s, DUIK.boven, 0];
  const a = Math.min(s, bocht) / DUIK.straal, rest = Math.max(0, s - bocht);
  return [DUIK.scharnier + DUIK.straal * Math.sin(a) + rest * Math.cos(hoek), DUIK.boven + DUIK.straal * (1 - Math.cos(a)) + rest * Math.sin(hoek), a];
}
// Afstand langs de plaat waarop hij hoogte y bereikt.
export function duikAfstand(y, graden) {
  const hoek = graden * Math.PI / 180, einde = DUIK.straal * (1 - Math.cos(hoek)), diep = y - DUIK.boven;
  return diep <= einde ? DUIK.straal * Math.acos(1 - diep / DUIK.straal) : DUIK.straal * hoek + (diep - einde) / Math.sin(hoek);
}

function subductie(p, r, time) {
  const mirrored = r.subducting === 'right';
  const overriding = mirrored ? p.leftCrust : p.rightCrust;
  const upper = top(overriding), onder = upper + (overriding === 'land' ? 56 : 15), dik = 10;
  const langs = s => duikPunt(s, p.dip);
  const trog = duikAfstand(DUIK.boven + 9, p.dip), diepste = duikAfstand(onder, p.dip);
  // Bij de start ligt de duikende plaat net onder de rand van de andere plaat.
  const lengte = Math.max(diepste + 3, r.normalDistance * DUIK.schaal);
  const plaat = reeks(60, f => langs(lengte * f));
  const onderkant = reeks(60, f => { const [x,y,a] = langs(lengte * (1 - f)); return [x - dik * Math.sin(a), y + dik * Math.cos(a)]; });
  // De bovenliggende plaat rust op de duikende plaat: van de trog tot zijn eigen onderkant.
  const contact = reeks(20, f => langs(trog + (diepste - trog) * f)).map(([x,y]) => [x,y]);
  const [tx,ty] = contact[0], helling = reeks(10, f => { const u = f * f * (3 - 2 * f); return [tx + 62 * f, ty + (upper - ty) * u]; });
  const [mx,my] = langs(duikAfstand(DUIK.magma, p.dip));
  const vulkaan = lengte > duikAfstand(DUIK.magma, p.dip), groei = vulkaan ? Math.min(1, .45 + (lengte - duikAfstand(DUIK.magma, p.dip)) / 70) : 0;
  const vx = Math.max(mx + 8, tx + 84), hoogte = (overriding === 'land' ? 34 : 43) * groei;
  const kust = helling.filter(([,y]) => y > seaLevel);
  const zeeEinde = overriding === 'land' ? [[(kust.at(-1) ?? helling[0])[0] + 2, seaLevel]] : [[600, upper], [600, seaLevel]];
  const zee = [[0, seaLevel], [0, DUIK.boven], ...reeks(12, f => langs(trog * f)).map(([x,y]) => [x,y]), ...kust, ...zeeEinde];
  let g = vlak([...plaat.length ? [[0, DUIK.boven]] : [], ...plaat.map(([x,y]) => [x,y]), ...onderkant, [0, DUIK.boven + dik]], ocean, ink, 1.4);
  g += vlak([...helling, [600, upper], [600, onder], [contact.at(-1)[0], onder], ...[...contact].reverse()], crustColor(overriding), ink, 1.4);
  g += vlak(zee, sea);
  if (vulkaan) {
    g += path(`M${mx} ${my} C${mx+6} ${my-22} ${vx-3} ${upper+44} ${vx} ${upper-hoogte+8}`, 'none', heat, 4);
    g += `<circle cx="${(mx+3).toFixed(1)}" cy="${(my-9).toFixed(1)}" r="5" fill="${heat}"/>`;
    g += vlak([[vx-26,upper+1],[vx-4,upper-hoogte],[vx+4,upper-hoogte],[vx+26,upper+1]], crustColor(overriding), ink, 1.4) + line(vx, upper-hoogte, vx, upper+3, heat, 4);
  }
  for (let i=0;i<6;i++) {
    const [x,y,a] = langs(trog + (lengte - trog) * (i+.5)/6);
    if (lengte > trog + 10) g += `<circle data-beving cx="${(x - 4*Math.sin(a)).toFixed(1)}" cy="${(y + 4*Math.cos(a)).toFixed(1)}" r="${3.2+(i===Math.floor((time*1.6)%6)?2:0)}" fill="#76244a" stroke="#fff4e8"/>`;
  }
  const x = n => mirrored ? 600 - n : n, kant = mirrored ? 'end' : 'start';
  return `<g ${mirrored ? 'transform="translate(600 0) scale(-1 1)"' : ''}>${g}</g>`
    + (vulkaan ? text(x(vx + 14), 62, 'vulkanische boog', 15, kant) : text(x(350), 62, 'nog geen magma', 15, kant))
    + line(x(tx - 3), ty - 8, x(120), 178, ink, 1.2) + text(x(112), 192, 'trog', 16, 'middle');
}

const aziatisch = '#c99a62';
function botsing(r) {
  const d = Math.min(1, r.normalDistance / 650), lagen = 5;
  // De korst wordt in het midden korter en dus dikker: ongeveer een derde omhoog, de rest omlaag.
  const bult = x => Math.exp(-(((x - 300) / 92) ** 2));
  const boven = x => 100 - 38 * d * bult(x), bodem = x => 131 + 76 * d * bult(x);
  // Overschuiving: Eurazië (rechts) schuift over India (links). De naad loopt schuin naar rechts de diepte in.
  const naad = f => 300 + 118 * d * (f - .35);
  const plooi = (x, f, kant) => d * bult(x) * 11 * Math.sin((x + kant * 13) / 11.5 + kant) * (1 - .55 * f);
  const hoogte = (x, f, kant) => boven(x) + (bodem(x) - boven(x)) * f + plooi(x, f, kant) - (kant > 0 ? 7 * d * bult(x) * (1 - f) : 0);
  let g = '';
  for (const kant of [-1, 1]) {
    const van = kant < 0 ? 0 : 230, tot = kant < 0 ? 400 : 600;
    const knip = reeks(12, f => [naad(f * 1.15), hoogte(naad(f * 1.15), f * 1.15, 0)]);
    const id = kant < 0 ? 'india' : 'eurazie', rand = kant < 0 ? 0 : 600;
    g += `<clipPath id="${id}"><path d="M${rand} 20L${punten([[knip[0][0], 20], ...knip, [knip.at(-1)[0], 280]])}L${rand} 280Z"/></clipPath><g clip-path="url(#${id})">`;
    for (let i = 0; i < lagen; i++) {
      const lijn = f => reeks(110, u => { const x = van + (tot - van) * u; return [x, hoogte(x, f, kant)]; });
      const kleur = kant < 0 ? [continent, '#8f6236'][i % 2] : [aziatisch, '#b38048'][i % 2];
      g += vlak([...lijn(i / lagen), ...lijn((i + 1) / lagen).reverse()], kleur, '#5b3e31', .8);
    }
    g += path(`M${punten(reeks(110, u => { const x = van + (tot - van) * u; return [x, hoogte(x, 0, kant)]; }))}`, 'none', ink, 1.6) + '</g>';
  }
  g += path(`M${punten(reeks(12, f => [naad(f), hoogte(naad(f), f, 0)]))}`, 'none', '#7a1f1f', 2.6);
  if (d > .15) {
    const [ax, ay] = [naad(.5), hoogte(naad(.5), .5, 0)];
    g += arrow(ax + 16, ay - 2, -17, -15, '#7a1f1f') + arrow(ax - 14, ay + 6, 17, 15, '#7a1f1f');
  }
  return g + text(300, Math.min(262, bodem(300) + 24), d > .1 ? 'dikkere korst' : 'twee continenten', 16, 'middle');
}

function rug(p, r, motion) {
  // De zeebodem loopt naar de rug toe omhoog. Oude korst en nieuwe korst vormen samen één laag.
  const hoogte = x => 138 - 20 * Math.exp(-Math.abs(x - 300) / 75), dik = 11, schaal = 1 / 3.5;
  const laag = (a, b, kleur, stroke = 'none') => { const l = reeks(24, u => a + (b - a) * u); return vlak([...l.map(x => [x, hoogte(x)]), ...[...l].reverse().map(x => [x, hoogte(x) + dik])], kleur, stroke, 1); };
  const onderrand = reeks(60, u => 600 * u);
  let g = vlak([...onderrand.map(x => [x, hoogte(x) + dik - 1]), [600, 150], [0, 150]], 'url(#mantel)');
  for (const [kant, afstand, soort] of [[-1, r.leftDistance, p.leftCrust], [1, r.rightDistance, p.rightCrust]]) {
    const grens = 300 + kant * Math.min(300, afstand * schaal);
    g += laag(grens, kant < 0 ? 0 : 600, crustColor(soort));
    // Eén streep per 2 miljoen jaar. Hij ontstaat bij de rug en schuift met de plaat mee.
    const tempo = r.tijd ? afstand * schaal / r.tijd : 0;
    for (let oud = 0; oud < r.tijd - 1e-9 && tempo > 0; oud = Math.floor(oud / 2 + 1e-9) * 2 + 2) {
      const eind = Math.min(r.tijd, Math.floor(oud / 2 + 1e-9) * 2 + 2);
      const jong = r.tijd - eind, oudst = r.tijd - oud;
      if (jong * tempo < 300) g += laag(300 + kant * jong * tempo, 300 + kant * Math.min(300, oudst * tempo), (oud / 2) % 2 ? '#c1d9df' : '#7fa9b5');
    }
    if (grens > 0 && grens < 600 && afstand > 0) g += line(grens, hoogte(grens), grens, hoogte(grens) + dik, ink, 1.6);
  }
  const rand = onderrand.map(x => [x, hoogte(x)]);
  g += path(`M${punten(rand)}`, 'none', ink, 1.5) + path(`M${punten(onderrand.map(x => [x, hoogte(x) + dik]))}`, 'none', ink, 1.5);
  g += path(`M262 246Q290 215 294 ${hoogte(294)+dik+16}Q296 ${hoogte(296)+2} 300 ${hoogte(300)-1}Q304 ${hoogte(304)+2} 306 ${hoogte(306)+dik+16}Q310 215 338 246Z`, heat);
  if (r.normalDistance > 0) g += text(452, 172, 'nieuwe korst: strepen', 14, 'middle') + line(400, 163, 300 + Math.max(4, r.rightDistance * schaal * .6), hoogte(300) + dik, ink, 1.1);
  return g + arrow(300, 222 + motion * 9, 0, -29, '#851e18') + text(345, 234, 'opwellend materiaal', 16);
}

function crossSection(p, r, time, namen) {
  const lx = top(p.leftCrust), rx = top(p.rightCrust);
  const a = thickness(p.leftCrust), b = thickness(p.rightCrust);
  const lc = crustColor(p.leftCrust), rc = crustColor(p.rightCrust);
  const distance = Math.min(1, r.normalDistance / 650);
  const motion = time > 0 ? Math.sin(time * 1.8) : 0;
  let sections = '';
  if (r.process === 'ridge') {
    sections += rug(p, { ...r, tijd: time }, motion);
  } else if (r.process === 'rift') {
    const spread = 8 + 36 * distance;
    const crest = 142;
    sections += path(`M0,${lx} H165 Q225,${lx} ${300-spread},${crest} L${300-spread},${crest+a} Q225,${lx+a} 165,${lx+a} H0Z`,lc,ink,1.3);
    sections += path(`M600,${rx} H435 Q375,${rx} ${300+spread},${crest} L${300+spread},${crest+b} Q375,${rx+b} 435,${rx+b} H600Z`,rc,ink,1.3);
    sections += path('M268 245 Q291 220 296 157 L304 157 Q309 220 332 245Z',heat);
    sections += arrow(300,216+motion*9,0,-29,'#851e18')+text(322,227,'opwellend materiaal',16);
  } else if (r.process === 'collision') {
    sections += botsing(r);
  } else if (r.process === 'subduction') {
    sections += subductie(p, r, time);
  } else {
    const leftOffset = r.slipDirection * Math.min(58, r.slipDistance * p.leftSpeed / ((p.leftSpeed+p.rightSpeed || 1)*7));
    const rightOffset = r.slipDirection * Math.min(58, r.slipDistance * p.rightSpeed / ((p.leftSpeed+p.rightSpeed || 1)*7));
    sections += rect(0,lx,296,a,lc)+rect(304,rx,296,b,rc);
    sections += path('M294 74l9 23-5 28 8 26-9 23 6 50-7 45','none','#76244a',3);
    sections += path(`M35,${202+leftOffset*.65} H292 M308,${202-rightOffset*.65} H566`,'none','#8a6245',5);
    sections += arrow(186,202+leftOffset*.65,0,r.slipDirection*p.leftSpeed*4)+arrow(414,202-rightOffset*.65,0,-r.slipDirection*p.rightSpeed*4);
    sections += text(300,254,'bovenaanzicht van dezelfde breuk',15,'middle');
    if (namen && !p.verbergNaam) sections += text(24,168,namen[0],14)+text(576,168,namen[1],14,'end')+arrow(40,258,0,-30)+text(52,248,'noord',13);
  }
  if (p.boundary !== 'transform') {
    const direction = p.boundary === 'open' ? -1 : 1;
    const leftX = 162 + motion * p.leftSpeed * direction * .5;
    const rightX = 438 - motion * p.rightSpeed * direction * .5;
    sections += arrow(leftX,78,p.leftSpeed * 6 * direction,0)+arrow(rightX,78,-p.rightSpeed * 6 * direction,0);
    if (r.slipSpeed > 0.1) sections += text(300,58,'ook beweging langs de grens',14,'middle');
  }
  return `${stripes}${rect(0,0,600,280,'#eef5f7')}${text(19,32,p.verbergNaam ? 'Wat gebeurt hier?' : processName[r.process],23)}
    <g clip-path="url(#frame)">${rect(14,46,572,222,'url(#mantel)')}${rect(14,46,572,seaLevel-46,sky)}${seaBand(p,r)}${sections}</g>`;
}

export function plateView(p, sim, fmt, namen) {
  const r = platesAt(p, sim.time);
  let caption = `${processName[r.process]}. ${crust[p.leftCrust].label} links en ${crust[p.rightCrust].label.toLowerCase()} rechts.`;
  if (r.process === 'subduction') caption += r.subducting === 'left' ? ' De linkerplaat duikt onder.' : ' De rechterplaat duikt onder.';
  if (r.process === 'transform') caption += ' De twee markeringen verschuiven langs dezelfde breuk.';
  const legend = [[crustColor(p.leftCrust), crust[p.leftCrust].label + ' (links)'], [r.process === 'collision' ? aziatisch : crustColor(p.rightCrust), crust[p.rightCrust].label + ' (rechts)']];
  return { svg: crossSection(p,r,sim.time,namen), height: 280, legend, caption, metrics: [
    ['Modeltijd', fmt(sim.time,2)+' miljoen jaar'],
    [p.boundary === 'open' ? 'Uit elkaar' : 'Naar elkaar toe', fmt(r.normalDistance,0)+' km'],
    ['Langs de grens', fmt(r.slipDistance,0)+' km'],
    ['Relatieve snelheid', fmt(p.leftSpeed+p.rightSpeed)+' cm/jaar'],
    ...(r.subducting ? [['Modeldiepte plaat',fmt(r.slabDepth,0)+' km']] : []),
  ].filter((_,i)=>!(p.boundary === 'transform' && i === 1)) };
}

export function quakeView(p, sim, fmt) {
  const r = quakeAt(p, sim.time);
  const scale = 2.45;
  const x = 119, surface = 102, y = surface + p.depth * scale;
  const sx = x + p.station * scale;
  const pulses = [
    [r.pRadius, '#175eb0', ''],
    [r.sRadius, '#972d58', 'stroke-dasharray="7 5"'],
  ].map(([radius,color,style]) => `<circle cx="${x}" cy="${y}" r="${radius*scale}" fill="none" stroke="${color}" stroke-width="3" ${style}/>`).join('');
  const key = `${line(305,58,334,58,'#175eb0',3)}${text(341,63,'P-golf',15)}${line(430,58,459,58,'#972d58',3,'stroke-dasharray="6 4"')}${text(466,63,'S-golf',15)}`;
  return { svg: `${stripes}${rect(0,0,600,316,'#eef5f7')}${text(19,32,'Aardbeving en meetstation',23)}
    <clipPath id="grond"><rect x="14" y="${surface}" width="572" height="166"/></clipPath><g clip-path="url(#frame)">${rect(14,surface,572,166,'url(#mantel)')}
    ${line(20,surface,580,surface,ink,3)}${path(`M${x-.55*(263-y)} 263L${x+.55*(y-surface)} ${surface}`,'none','#6d463b',5)}<g clip-path="url(#grond)">${pulses}</g>
    ${line(x,surface,x,y,ink,1.6,'stroke-dasharray="4 4"')}
    ${line(x,y,sx,surface,'#394d61',1.3,'stroke-dasharray="4 5"')}
    <circle cx="${x}" cy="${surface}" r="5" fill="#fff" stroke="${ink}" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="6" fill="#851e3b" stroke="white" stroke-width="2"/>
    ${path(`M${sx-10} 99l10 -17 10 17Z`,r.sReached?'#972d58':r.pReached?'#175eb0':'#faf4e1',ink,2)}
    ${text(x,90,'epicentrum',15,'middle')}${text(x+12,y+22,'hypocentrum',16)}
    ${text(sx,74,'station',15,'middle')}${key}</g>
    ${line(x,281,sx,281,ink,1.5)}${line(x,275,x,287,ink)}${line(sx,275,sx,287,ink)}
    ${text((x+sx)/2,305,fmt(p.station)+' km langs het oppervlak',16,'middle')}`,
    caption: `Hypocentrum op ${fmt(p.depth)} km diepte. Het epicentrum ligt er recht boven. ${r.sReached ? 'P- en S-golf zijn bij het station.' : r.pReached ? 'De P-golf is aangekomen. De S-golf is nog onderweg.' : 'Beide golven moeten het station nog bereiken.'}`,
    metrics: [['Modeltijd',fmt(sim.time)+' s'],['Afstand door de grond',fmt(r.distance)+' km'],
      ['Aankomst P / S',fmt(r.pArrival)+' / '+fmt(r.sArrival)+' s'],['Verschil S − P',fmt(r.sArrival-r.pArrival)+' s']] };
}

export function tsunamiView(p, sim, fmt) {
  const r = tsunamiAt(p, sim.time);
  const x = 75 + 330 * r.deepTravel / tsunamiDistance.deep + 127 * r.shelfTravel / tsunamiDistance.shelf;
  const deepBottom = 163 + p.ocean / 65;
  const shelfBottom = 123 + p.shelf / 12;
  const blend = Math.min(1, r.shelfTravel / 6000);
  const height = Math.min(45, (1-blend)*r.sourceHeight*14 + blend*r.shelfHeight*12);
  const width = 68 - 35*blend;
  const waterline = 106;
  const surface = r.sourceHeight === 0 ? `M14 ${waterline}H586` :
    `M14 ${waterline} H${x-width} Q${x-width*.55} ${waterline} ${x-width*.22} ${waterline-height*.68}
       Q${x} ${waterline-height*1.32} ${x+width*.27} ${waterline-height*.58}
       Q${x+width*.65} ${waterline} ${x+width} ${waterline} H586`;
  return { svg: `${stripes}${rect(0,0,600,316,'#eef5f7')}${text(19,32,'Vloedgolf door verplaatsing van de zeebodem',22)}
    <g clip-path="url(#frame)">${path(surface+' V268H14Z',sea)}${path(surface,'none','#146280',2.5)}
    ${path(`M14 ${deepBottom} H30 L56 ${deepBottom-p.lift*5} H96 L133 ${deepBottom} H385
      Q415 ${deepBottom} 425 ${shelfBottom} H542 L587 80 V268H14Z`,mantle,ink,2.4)}
    ${line(532,87,532,shelfBottom,ink,2,'stroke-dasharray="4 4"')}
    ${text(532,77,'meetpunt',16,'middle')}${text(264,146,'diepe oceaan',18,'middle')}${text(477,179,'plat',16,'middle')}
    ${p.lift ? arrow(76,deepBottom+7,0,-21,'#8e2d20') : ''}
    ${text(29,251,'bron',16)}</g>${text(234,293,'240 km oceaan',16,'middle')}
    ${text(486,293,'40 km ondiep',16,'middle')}`,
    caption: r.sourceHeight === 0 ? 'Geen verticale bodemverplaatsing. In dit model ontstaat geen tsunami.' :
      r.atStation ? 'De golf bereikt het meetpunt boven het ondiepe plat.' :
        r.onShelf ? 'Boven het ondiepe plat gaat de golf trager en wordt hij hoger.' : 'De lange golf loopt over de diepe oceaan.',
    metrics: [['Modeltijd',fmt(sim.time/60)+' min'],['Snelheid diep / ondiep',fmt(r.deepSpeed*3.6,0)+' / '+fmt(r.shelfSpeed*3.6,0)+' km/u'],
      ['Berekende aankomst',r.sourceHeight ? fmt(r.arrival/60)+' min' : '—'], ['Hoogte bron / plat',fmt(r.sourceHeight,2)+' / '+fmt(r.shelfHeight,2)+' m']] };
}
