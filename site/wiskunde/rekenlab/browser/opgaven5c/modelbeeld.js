// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
const ns = 'http://www.w3.org/2000/svg';
const blauw = 'var(--vak, #1d4fd8)';
const inkt = 'var(--ol-ink, #182236)';
const zacht = 'var(--vak-soft, #e6edfe)';

function maak(naam, attrs, tekst) {
  const node = document.createElementNS(ns, naam);
  for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
  if (tekst !== undefined) node.textContent = tekst;
  return node;
}

const tekst = (waarde, x, y, extra = {}) => maak('text', { x, y, fill: inkt,
  'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': 14, ...extra }, waarde);

export function tekenStippenpatroon({ basis, stap }) {
  const aantal = [basis, basis + stap, basis + 2 * stap];
  const rijen = Math.ceil(aantal.at(-1) / 7);
  const hoogte = 54 + rijen * 13;
  const plaat = maak('svg', {
    class: 'meetbeeld', viewBox: `0 0 345 ${hoogte}`, role: 'img',
    'aria-label': `Figuur 1 heeft ${aantal[0]} stippen, figuur 2 heeft ${aantal[1]} stippen en figuur 3 heeft ${aantal[2]} stippen.`,
  });
  for (const [i,n] of aantal.entries()) {
    const links = 5 + 115 * i;
    plaat.append(maak('rect', { x: links, y: 1, width: 105, height: hoogte - 4, rx: 5, fill: zacht }));
    plaat.append(tekst('Figuur ' + (i + 1), links + 53, 20));
    for (let stip = 0; stip < n; stip++) {
      plaat.append(maak('circle', {
        cx: links + 13 + 13 * (stip % 7), cy: 37 + 13 * Math.floor(stip / 7), r: 4, fill: blauw,
      }));
    }
  }
  return plaat;
}

export function tekenNetwerk({ kanten }) {
  const punten = new Map([
    ['A',[40,102]], ['B',[160,30]], ['C',[160,174]], ['D',[280,102]],
  ]);
  const plaat = maak('svg', {
    class: 'meetbeeld', viewBox: '0 0 320 210', role: 'img',
    'aria-label': 'Netwerk met knopen A, B, C en D. De gewichten van de verbindingen staan ook in een tabel.',
  });
  for (const [van,naar] of kanten) {
    const [x1,y1] = punten.get(van);
    const [x2,y2] = punten.get(naar);
    plaat.append(maak('line', { x1, y1, x2, y2, stroke: blauw, 'stroke-width': 3 }));
  }
  for (const [van,naar,afstand] of kanten) {
    const [x1,y1] = punten.get(van);
    const [x2,y2] = punten.get(naar);
    const x = (x1 + x2) / 2 + (x1 === x2 ? 18 : 0);
    const y = (y1 + y2) / 2;
    plaat.append(maak('rect', { x: x - 14, y: y - 10, width: 28, height: 20, rx: 4, fill: 'white' }));
    plaat.append(tekst(afstand, x, y, { 'font-weight': 700 }));
  }
  for (const [naam,[cx,cy]] of punten) {
    plaat.append(maak('circle', { cx, cy, r: 15, fill: zacht, stroke: blauw, 'stroke-width': 2 }));
    plaat.append(tekst(naam, cx, cy, { 'font-weight': 700 }));
  }
  return plaat;
}
