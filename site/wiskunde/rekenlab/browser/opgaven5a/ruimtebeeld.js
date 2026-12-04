// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
const ns = 'http://www.w3.org/2000/svg';
const inkt = 'var(--ol-ink, #182236)';
const lijnkleur = 'var(--ol-line, #bbc9e0)';
const kleur = 'var(--vak, #1d4fd8)';

function maak(tag, attrs, tekst) {
  const node = document.createElementNS(ns, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (tekst !== undefined) node.textContent = tekst;
  return node;
}

const lijn = ([x1, y1], [x2, y2], stroke, breedte = 1.5, streep = '') => maak('line', {
  x1, y1, x2, y2, stroke, 'stroke-width': breedte, 'stroke-dasharray': streep,
});
const tekst = (waarde, [x, y], extra = {}) => maak('text', { x, y, fill: inkt, 'font-size': 12, ...extra }, waarde);
const stip = ([cx, cy]) => maak('circle', { cx, cy, r: 4, fill: kleur });
const svg = (viewBox, beschrijving, interactief = false) => maak('svg', {
  class: 'meetbeeld' + (interactief ? ' meetbeeld-interactief' : ''),
  viewBox, role: 'img', 'aria-label': beschrijving,
});
const lt = positie => positie.join('; ');

function assen({ punten, spiegelas, gesloten, verbinden, plaatsen, nieuwPunt }, velden) {
  const beschrijving = punten.map(({ naam, positie }) => `${naam}: ${lt(positie)}.`).join(' ')
    + (spiegelas ? ` Spiegelas: ${spiegelas.verticaal ? 'x' : 'y'} = ${spiegelas.as}.` : '')
    + (plaatsen ? ' Plaats het punt op het rooster of gebruik de coördinaatvelden.' : '');
  const plaat = svg('0 0 360 360', beschrijving, plaatsen);
  plaat.append(maak('rect', { x: 0, y: 0, width: 360, height: 360, fill: 'transparent' }));
  const max = Math.max(5, ...punten.flatMap(({ positie }) => positie.map(Math.abs)));
  const grens = plaatsen ? Math.min(24, Math.max(max + 9, 2 * max)) : max + 1;
  const s = 157 / grens;
  const projecteer = ([x, y]) => [180 + s * x, 180 - s * y];
  const maatstap = grens >= 12 ? 4 : grens >= 7 ? 2 : 1;
  for (let n = -grens; n <= grens; n++) {
    const kleurRaster = n === 0 ? inkt : lijnkleur;
    const dikte = n === 0 ? 1.5 : 0.6;
    plaat.append(lijn(projecteer([n, -grens]), projecteer([n, grens]), kleurRaster, dikte));
    plaat.append(lijn(projecteer([-grens, n]), projecteer([grens, n]), kleurRaster, dikte));
    if (n && n % maatstap === 0) {
      plaat.append(tekst(n, [projecteer([n, 0])[0], 193], { 'text-anchor': 'middle' }));
      plaat.append(tekst(n, [175, projecteer([0, n])[1] - 3], { 'text-anchor': 'end' }));
    }
  }
  plaat.append(tekst('x', [345, 175]), tekst('y', [186, 16]), tekst('0', [174, 193], { 'text-anchor': 'end' }));
  if (spiegelas) {
    const { verticaal, as } = spiegelas;
    const [van, tot] = verticaal ? [[as, -grens], [as, grens]] : [[-grens, as], [grens, as]];
    plaat.append(lijn(projecteer(van), projecteer(tot), kleur, 2, '6 4'));
  }
  if (gesloten || verbinden) {
    plaat.append(maak(gesloten ? 'polygon' : 'polyline', {
      points: punten.map(({ positie }) => projecteer(positie).join(',')).join(' '),
      fill: gesloten ? 'var(--vak-soft, #e6edfe)' : 'none', stroke: kleur, 'stroke-width': 2,
    }));
  }
  for (const { naam, positie } of punten) {
    const [x, y] = projecteer(positie);
    plaat.append(stip([x, y]), tekst(naam, [x + 7, y - 7], { 'font-weight': 700 }));
  }
  if (!plaatsen) return plaat;

  const proef = maak('g', { 'aria-hidden': 'true' });
  plaat.append(proef);
  velden.onChange(({ x, y }) => {
    proef.replaceChildren();
    if (!/^-?\d+$/.test(x.trim()) || !/^-?\d+$/.test(y.trim()) || Math.max(Math.abs(x), Math.abs(y)) > grens) return;
    const doel = projecteer([Number(x), Number(y)]);
    if (nieuwPunt === 'C') {
      proef.append(lijn(projecteer(punten[0].positie), doel, kleur, 2, '6 4'),
        lijn(projecteer(punten[1].positie), doel, kleur, 2, '6 4'));
    }
    proef.append(stip(doel), tekst(nieuwPunt ?? 'P′', [doel[0] + 7, doel[1] - 7], { 'font-weight': 700 }));
  });
  plaat.addEventListener('click', event => {
    const punt = new DOMPoint(event.clientX, event.clientY).matrixTransform(plaat.getScreenCTM().inverse());
    const x = Math.round((punt.x - 180) / s);
    const y = Math.round((180 - punt.y) / s);
    if (Math.max(Math.abs(x), Math.abs(y)) > grens) return;
    velden.set('x', String(x));
    velden.set('y', String(y));
  });
  return plaat;
}

function driehoek({ verhouding: [a, b], zijden: [onder, rechts, schuin], hoek }) {
  const verhouding = Math.min(214 / a, 139 / b);
  const breedte = a * verhouding;
  const hoogte = b * verhouding;
  const links = (320 - breedte) / 2;
  const y = 172;
  const rechtsX = links + breedte;
  const top = y - hoogte;
  const beschrijving = `Rechthoekige driehoek. Horizontale rechthoekszijde: ${onder || 'zonder label'}. Verticale rechthoekszijde: ${rechts || 'zonder label'}. Schuine zijde: ${schuin || 'zonder label'}.`
    + (hoek !== undefined ? ` Hoek A ligt linksonder en is gemarkeerd met '${hoek}'.` : '');
  const plaat = svg('0 0 320 210', beschrijving);
  plaat.append(maak('polygon', {
    points: `${links},${y} ${rechtsX},${y} ${rechtsX},${top}`,
    fill: 'var(--vak-soft, #e6edfe)', stroke: kleur, 'stroke-width': 2,
  }));
  const r = Math.min(12, breedte / 4, hoogte / 4);
  plaat.append(maak('path', { d: `M ${rechtsX-r} ${y} v ${-r} h ${r}`, stroke: inkt, fill: 'none' }));
  plaat.append(tekst(onder, [(links + rechtsX) / 2, y + 17], { 'text-anchor': 'middle' }));
  plaat.append(tekst(rechts, [rechtsX + 8, (top + y) / 2]));
  plaat.append(tekst(schuin, [(links + rechtsX) / 2 - 7, (top + y) / 2 - 8], { 'text-anchor': 'end' }));
  if (hoek !== undefined) plaat.append(tekst('A ' + hoek, [links - 9, y + 16], { 'text-anchor': 'end' }));
  return plaat;
}

export function tekenRuimtebeeld(model, velden) {
  return model.soort === 'coordinaten' ? assen(model, velden) : driehoek(model);
}
