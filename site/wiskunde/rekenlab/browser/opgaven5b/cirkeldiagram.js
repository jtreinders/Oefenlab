// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
const ns = 'http://www.w3.org/2000/svg';
const kleuren = ['#1d4fd8', '#8753ad', '#087f8c', '#a34d17'];

function element(naam, attrs, tekst) {
  const el = document.createElementNS(ns, naam);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (tekst !== undefined) el.textContent = tekst;
  return el;
}

function positie(graden, r) {
  const rad = (graden - 90) * Math.PI / 180;
  return [110 + r * Math.cos(rad), 110 + r * Math.sin(rad)];
}

export function tekenCirkeldiagram({ sectoren, maat }) {
  const groep = document.createElement('figure');
  groep.className = 'pie-chart';
  const svg = element('svg', { viewBox: '0 0 220 220', 'aria-hidden': 'true' });
  const legenda = document.createElement('ul');
  let van = 0;
  for (const [i, sector] of sectoren.entries()) {
    const hoek = sector.aandeel * 36 / 10;
    const tot = van + hoek;
    const [x, y] = positie(van, 100);
    const [ex, ey] = positie(tot, 100);
    const label = String.fromCharCode(65 + i);
    svg.append(element('path', {
      d: `M 110 110 L ${x} ${y} A 100 100 0 ${hoek > 180 ? 1 : 0} 1 ${ex} ${ey} Z`,
      fill: kleuren[i], stroke: 'white', 'stroke-width': 2,
    }));
    const [tx, ty] = positie((van + tot) / 2, 67);
    svg.append(element('text', {
      x: tx, y: ty, 'text-anchor': 'middle', 'dominant-baseline': 'middle',
      fill: 'white', 'font-size': 20, 'font-weight': 700,
    }, label));
    const regel = document.createElement('li');
    const grootte = sector.maatOnbekend ? 'maat gevraagd' : maat === 'graden' ? String(hoek).replace('.', ',') + '°' : sector.aandeel + '%';
    regel.textContent = `${label}. ${sector.label}, ${grootte}`;
    legenda.append(regel);
    van = tot;
  }
  groep.append(svg, legenda);
  return groep;
}
