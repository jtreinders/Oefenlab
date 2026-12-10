// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { maakTabellen } from '../../opgaven4s/a/beeld.js';
import { lichaamSvg } from '../../opgaven4s/b/beeld.js';
import { table } from '../../gegevens4q/gegevens.js';

const NS = 'http://www.w3.org/2000/svg';
function svg(tag, attributen, tekst) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attributen)) node.setAttribute(key, value);
  if (tekst !== undefined) node.textContent = tekst;
  return node;
}

const canvas = viewBox => svg('svg', { viewBox, 'aria-hidden': 'true', class: 'beeld4t' });
const lijn = (x1, y1, x2, y2, klasse) => svg('line', {x1,y1,x2,y2,class: klasse});
const label = (x, y, tekst) => svg('text', {x,y,class:'aslabel'}, tekst);

function grafiek(v, gekozen) {
  const beeld = canvas('0 0 360 240');
  const y = v.y ?? (gekozen ? Array.from({length: v.lengte}, (_, i) => v.basis + i * Number(gekozen.replace(',','.'))) : [v.basis]);
  for (let i = 0; i < v.lengte; i++) {
    const xPos = 57 + i * (285 / (v.lengte - 1));
    const yPos = 202 - i * (175 / (v.lengte - 1));
    beeld.append(lijn(xPos, 27, xPos, 202, 'rooster'), lijn(57, yPos, 342, yPos, 'rooster'));
    beeld.append(label(xPos, 221, v.x[i] ?? '?'), label(31, yPos + 4, y[i] ?? ''));
  }
  beeld.append(lijn(57, 27, 57, 202, 'as'), lijn(57, 202, 342, 202, 'as'));
  if (v.punten) {
    for (const [px,py] of v.punten) {
      beeld.append(svg('circle',{
        cx:57 + px * 285 / (v.lengte - 1), cy:202 - py * 175 / (v.lengte - 1), r:3, class:'meetpunt',
      }));
    }
  }
  if (v.punt) {
    const [p,q] = v.punt;
    const x = 57 + p * 285 / (v.lengte - 1);
    const y = 202 - q * 175 / (v.lengte - 1);
    beeld.append(svg('circle', {cx:x,cy:y,r:5,class:'punt'}), label(x+12,y-8,'P'));
  }
  const alternatief = document.createElement('p');
  alternatief.textContent = `Horizontale labels: ${v.x.map(n => n ?? 'vraagteken').join(', ')}. Verticale labels: ${y.join(', ')}.`;
  if(v.punt){
    alternatief.textContent += v.punten
      ? ` P staat ${String(v.punt[1]).replace('.',',')} verticale roosterstappen boven de onderste lijn.`
      : ` P staat bij horizontaal streepje ${v.punt[0] + 1} en verticaal streepje ${v.punt[1] + 1}, vanaf de onderhoek geteld.`;
  }
  return [beeld, alternatief];
}

function doorsnede(v) {
  const figuur = canvas('0 0 220 185');
  const x = Math.max(...v.voorkant.map(p => p[0]));
  const hoog = Math.max(...v.voorkant.map(p => p[1]));
  const schaal = Math.min(170 / x, 125 / hoog);
  const punt = ([a,b]) => [110 + (a - x/2)*schaal, 155-b*schaal];
  const coords = v.voorkant.map(punt);
  figuur.append(svg('polygon', {points: coords.map(p => p.join(',')).join(' '), class:'doorsnede'}), label(110,175,'Dwarsdoorsnede'));
  return [lichaamSvg(v.model, 32, 22), figuur];
}

function delen(v) {
  const plaatjes = v.modellen.map((model, i) => {
    const figuur = document.createElement('figure');
    const bijschrift = document.createElement('figcaption');
    bijschrift.textContent = i === 0 ? 'Blok A' : v.weghalen ? 'Uitgenomen hoek B' : 'Bovenste blok B';
    figuur.append(lichaamSvg(model, 32, 30), bijschrift);
    return figuur;
  });
  const groep = document.createElement('div');
  groep.className = 'dubbelbeeld';
  groep.append(...plaatjes);
  return [groep];
}

function voorbeeld(optie, kant) {
  const figuur = document.createElement('figure');
  const caption = document.createElement('figcaption');
  caption.textContent = `Aanzicht ${optie.id}`;
  const matrix = kant === 'boven' ? optie.matrix : Array.from({length: Math.max(1, ...optie.matrix[0])}, (_, rij) =>
    optie.matrix[0].map(aantal => Number(aantal >= Math.max(1, ...optie.matrix[0]) - rij)));
  const vak = 21;
  const beeld = canvas(`0 0 ${vak * matrix[0].length + 2} ${vak * matrix.length + 2}`);
  matrix.forEach((rij,i) => rij.forEach((bezit,j) => beeld.append(svg('rect', {
    x: j*vak+1, y:i*vak+1, width:vak, height:vak, class: bezit ? 'blok' : 'leeg',
  }))));
  const tekst = document.createElement('span');
  tekst.className = 'ol-sr';
  tekst.textContent = kant === 'boven' ? `Rijen van voor naar achter: ${matrix.map(rij => rij.join(' ')).join(', ')}.`
    : `Zichtbare hoogtes van links naar rechts: ${optie.matrix[0].join(', ')}.`;
  figuur.append(caption, beeld, tekst);
  return figuur;
}

function aanzichten(v) {
  const koppen = ['Rij', ...v.stapels[0].map((_, i) => `Kolom ${i+1}`)];
  const rijen = v.stapels.map((rij,i) => [String(i+1), ...rij.map(String)]);
  const [tabel] = maakTabellen([table('Bouwplan, vooraan bij rij 1', koppen, rijen)]);
  if (!v.opties.length) {
    for (const rij of tabel.tBodies[0].rows) rij.cells[v.kolom+1].className = 'kijkkolom';
    return [tabel];
  }
  const groep = document.createElement('div');
  groep.className = 'aanzichten';
  groep.append(...v.opties.map(optie => voorbeeld(optie, v.kant)));
  return [tabel,groep];
}

function uitkomsten(v) {
  if (v.raster) {
    const aantal = v.raster[0];
    const koppen = ['1e / 2e', ...Array.from({length:aantal},(_,i)=>String(i+1))];
    const rijen = Array.from({length:aantal}, (_,i) => [String(i+1), ...v.uitkomsten.slice(i*aantal,(i+1)*aantal).map(([a,b])=>a+b)]);
    const [tabel] = maakTabellen([table('Som van de twee getallen', koppen, rijen)]);
    for (const rij of tabel.tBodies[0].rows) {
      const kop = document.createElement('th');
      kop.scope = 'row';
      kop.textContent = rij.cells[0].textContent;
      rij.cells[0].replaceWith(kop);
    }
    return [tabel];
  }
  const lijst = document.createElement('ul');
  lijst.className = 'uitkomsten';
  for (const item of v.uitkomsten) {
    const cel = document.createElement('li');
    cel.textContent = item.join(' ');
    lijst.append(cel);
  }
  return [lijst];
}

function tweeSchalen(v) {
  const panel = document.createElement('div');
  panel.className = 'meetgrafieken';
  const halveY = ([x,y])=>[x,y/2];
  const ruimer = {...v,y:v.meetgrafiek.yRuim,punt:halveY(v.punt),punten:v.punten.map(halveY)};
  for(const [letter,graph] of [['A',v],['B',ruimer]]){
    const figuur = document.createElement('figure');
    const bijschrift = document.createElement('figcaption');
    bijschrift.textContent = `Grafiek ${letter}`;
    figuur.append(bijschrift,...grafiek(graph));
    panel.append(figuur);
  }
  return [panel];
}

export function maakBeeld(visual, antwoord) {
  switch (visual.soort) {
    case 'assen': return visual.meetgrafiek ? tweeSchalen(visual) : grafiek(visual, antwoord.ystap);
    case 'prisma': return doorsnede(visual);
    case 'delen': return delen(visual);
    case 'aanzichten': return aanzichten(visual);
    case 'uitkomsten': return uitkomsten(visual);
    default: throw Error('Onbekende bronvisualisatie');
  }
}
