// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { tekenFiguur } from '../meetkunde4p/figuur.js';

const ns = 'http://www.w3.org/2000/svg';
const kleur = 'var(--vak, #1d4fd8)';
const inkt = 'var(--ol-ink, #182236)';

function maak(tag, attrs, tekst) {
  const node = document.createElementNS(ns, tag);
  for (const [key, waarde] of Object.entries(attrs)) node.setAttribute(key, waarde);
  if (tekst !== undefined) node.textContent = tekst;
  return node;
}

const lijn = ([x1, y1], [x2, y2], stroke = inkt, dikte = 1.5) =>
  maak('line', { x1, y1, x2, y2, stroke, 'stroke-width': dikte, 'stroke-linecap': 'round' });
const label = (tekst, [x, y], grootte = 13, anchor = 'middle') =>
  maak('text', { x, y, 'font-size': grootte, fill: inkt, 'text-anchor': anchor, 'dominant-baseline': 'middle' }, tekst);
const punt = (x, y, straal, graden) => {
  const rad = graden * Math.PI / 180;
  return [x + straal * Math.cos(rad), y - straal * Math.sin(rad)];
};

function svg(viewBox, beschrijving) {
  return maak('svg', { viewBox, role: 'img', 'aria-label': beschrijving, class: 'meetbeeld' });
}

function thermometer({ onder, stap, streep }) {
  const beschrijving = `Thermometer in graden Celsius. De onderste streep is ${onder}. Elke vijfde streep is genummerd. De vloeistof staat ${streep} streepjes boven de onderste streep. De middelste genummerde streep is ${onder + stap * 5}.`;
  const beeld = svg('0 0 170 238', beschrijving);
  const y = index => 190 - index * 16;
  beeld.append(maak('rect', { x: 65, y: 22, width: 18, height: 184, rx: 9, fill: 'white', stroke: inkt }));
  beeld.append(lijn([74, y(streep)], [74, 213], kleur, 9));
  beeld.append(maak('circle', { cx: 74, cy: 213, r: 12, fill: kleur }));
  beeld.append(label('°C', [132, 13]));
  for (let i = 0; i <= 10; i++) {
    beeld.append(lijn([88, y(i)], [i % 5 ? 98 : 108, y(i)]));
    if (i % 5 === 0) beeld.append(label(onder + i * stap, [116, y(i)], 13, 'start'));
  }
  return beeld;
}

function balkuitslag({ l, b, h }) {
  const beschrijving = `Uitslag van een balk. Twee vlakken van ${l} bij ${b}, twee van ${l} bij ${h} en twee van ${b} bij ${h} centimeter.`;
  const beeld = svg('0 0 320 210', beschrijving);
  const s = Math.min(290 / (2 * l + 2 * b), 184 / (h + 2 * b));
  const links = (320 - s * (2 * l + 2 * b)) / 2;
  const boven = (210 - s * (h + 2 * b)) / 2;
  const vlakken = [
    [0, b, l, h], [l, b, b, h], [l + b, b, l, h], [2 * l + b, b, b, h],
    [0, 0, l, b], [0, b + h, l, b],
  ];
  for (const [x, y, w, hoogte] of vlakken) {
    beeld.append(maak('rect', {
      x: links + x * s, y: boven + y * s, width: w * s, height: hoogte * s,
      stroke: inkt, fill: 'var(--vak-soft, #e6edfe)',
    }));
    if (w * s >= 32 && hoogte * s >= 21) {
      beeld.append(label(`${w}×${hoogte}`, [links + (x + w / 2) * s, boven + (y + hoogte / 2) * s], 11));
    }
  }
  return beeld;
}

function gradenboog({ links, stap, waarde }, velden) {
  const middelpunt = [180, 161];
  const straal = 145;
  const [x, y] = middelpunt;
  const p = (r, a) => punt(x, y, r, a);
  const nul = links ? 180 : 0;
  const hoek = a => links ? 180 - a : a;
  const gegeven = waarde !== undefined;
  const beschrijving = gegeven
    ? `Gradenboog met het horizontale been naar ${links ? 'links' : 'rechts'}. Bij het blauwe been lees je ${hoek(waarde)} op de schaal vanaf rechts en ${180 - hoek(waarde)} op de schaal vanaf links.`
    : `Gradenboog. Kies een streep met de muis of gebruik het invoerveld. Begin te tellen aan de ${links ? 'linker' : 'rechter'}kant.`;
  const beeld = svg('0 0 360 183', beschrijving);
  beeld.append(maak('path', {
    d: `M ${x - straal} ${y} A ${straal} ${straal} 0 0 1 ${x + straal} ${y} Z`,
    fill: 'var(--vak-soft, #e6edfe)', stroke: inkt,
  }));
  for (let a = 0; a <= 180; a += stap) {
    const lang = a % 10 === 0;
    beeld.append(lijn(p(straal, a), p(straal - (lang ? 9 : 5), a), inkt, 1));
    if (lang) {
      beeld.append(label(a, p(124, a), 11));
      beeld.append(label(180 - a, p(103, a), 11));
    }
  }
  beeld.append(lijn(middelpunt, p(straal, nul), kleur, 3));
  const been = lijn(middelpunt, middelpunt, kleur, 3);
  beeld.append(been);
  function tekenBeen(a) {
    const zichtbaar = Number.isFinite(a) && a >= 0 && a <= 180;
    been.setAttribute('visibility', zichtbaar ? 'visible' : 'hidden');
    if (!zichtbaar) return;
    const [ex, ey] = p(straal, hoek(a));
    been.setAttribute('x2', ex);
    been.setAttribute('y2', ey);
  }
  if (gegeven) tekenBeen(waarde);
  else {
    beeld.classList.add('meetbeeld-interactief');
    velden.onChange(({ waarde: invoer }) => tekenBeen(invoer.trim() ? Number(invoer.replace(',', '.')) : NaN));
    beeld.addEventListener('click', event => {
      const cursor = new DOMPoint(event.clientX, event.clientY).matrixTransform(beeld.getScreenCTM().inverse());
      const dx = cursor.x - x;
      const dy = y - cursor.y;
      if (dy < -4 || Math.hypot(dx, dy) < 70) return;
      const a = Math.atan2(Math.max(0, dy), dx) * 180 / Math.PI;
      velden.set('waarde', String(Math.round(hoek(a) / stap) * stap));
    });
  }
  return beeld;
}

function hoekrelatie({ relatie, bekend, hoeklabels }) {
  if (relatie === 'driehoek') {
    const [a, b] = bekend;
    const c = 180 - a - b;
    const sin = graden => Math.sin(graden * Math.PI / 180);
    const punten = [[0, 0], [100, 0], punt(0, 0, 100 * sin(b) / sin(c), a)];
    const { svg: figuur } = tekenFiguur({
      punten, hoeken: punten.map((top, i) => ({
        punten: [punten[(i + 2) % 3], top, punten[(i + 1) % 3]],
        naam: (hoeklabels ?? [a + '°', b + '°', '?'])[i],
      })),
    });
    figuur.setAttribute('aria-label', hoeklabels ? `Driehoek met de hoeklabels ${hoeklabels.join(', ')}.`
      : `Driehoek met hoeken van ${a} en ${b} graden en één onbekende hoek.`);
    const groep = document.createElement('div');
    groep.className = 'geometry-figures';
    groep.append(figuur);
    return groep;
  }
  const vol = relatie === 'rond-punt';
  const beeld = svg(vol ? '0 0 320 212' : '0 0 320 129',
    `Hoeken ${vol ? 'rond een punt' : 'langs een rechte lijn'}. ${hoeklabels ? 'Hoeklabels: ' + hoeklabels.join(', ') : 'Gegeven: ' + bekend.join(', ') + ' graden. Eén hoek ontbreekt.'}`);
  const x = 160;
  const y = 106;
  const totaal = vol ? 360 : 180;
  const grenzen = bekend.reduce((rij, hoek) => [...rij, rij.at(-1) + hoek], [0]);
  const p = (r, n) => punt(x, y, r, n);
  for (const vanaf of [...grenzen, ...(vol ? [] : [180])]) beeld.append(lijn([x, y], p(85, vanaf), kleur, 2));
  grenzen.forEach((vanaf, i) => {
    const tot = grenzen[i + 1] ?? totaal;
    const r = 28;
    beeld.append(maak('path', {
      d: `M ${p(r, vanaf).join(' ')} A ${r} ${r} 0 ${tot - vanaf > 180 ? 1 : 0} 0 ${p(r, tot).join(' ')}`,
      stroke: inkt, fill: 'none',
    }));
    beeld.append(label(hoeklabels?.[i] ?? (i < bekend.length ? bekend[i] + '°' : '?'), p(49, (vanaf + tot) / 2)));
  });
  return beeld;
}

function cirkeldelen({ deel, draai }) {
  const beschrijving = {
    Straal: 'Gemarkeerd: een recht lijnstuk van het midden naar de rand.',
    Diameter: 'Gemarkeerd: een recht lijnstuk tussen twee punten op de rand, door het midden.',
    Middelpunt: 'Gemarkeerd: een punt precies midden in de cirkel.',
    Boog: 'Gemarkeerd: een gebogen stuk van de rand.',
  }[deel];
  const beeld = svg('0 0 224 174', beschrijving);
  const [x, y, r] = [112, 87, 67];
  const p = hoek => punt(x, y, r, hoek);
  beeld.append(maak('circle', { cx: x, cy: y, r, stroke: inkt, fill: 'none', 'stroke-width': 2 }));
  beeld.append(maak('circle', { cx: x, cy: y, r: deel === 'Middelpunt' ? 6 : 2, fill: deel === 'Middelpunt' ? kleur : inkt }));
  if (deel === 'Straal' || deel === 'Diameter') {
    beeld.append(lijn(deel === 'Straal' ? [x, y] : p(draai + 180), p(draai), kleur, 4));
  } else if (deel === 'Boog') {
    beeld.append(maak('path', {
      d: `M ${p(draai).join(' ')} A ${r} ${r} 0 0 0 ${p(draai + 95).join(' ')}`,
      stroke: kleur, fill: 'none', 'stroke-width': 5, 'stroke-linecap': 'round',
    }));
  }
  return beeld;
}

export function tekenMeetbeeld(model, velden) {
  switch (model.soort) {
    case 'thermometer': return thermometer(model);
    case 'balkuitslag': return balkuitslag(model);
    case 'gradenboog': return gradenboog(model, velden);
    case 'hoekrelatie': return hoekrelatie(model);
    case 'cirkeldelen': return cirkeldelen(model);
    default: throw new Error('Onbekend meetbeeld');
  }
}
