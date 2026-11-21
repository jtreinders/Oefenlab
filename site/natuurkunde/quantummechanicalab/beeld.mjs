export const kleuren = {
  inkt: '#16233b', zacht: '#4c5b72', lijn: '#d8e2ed', raster: '#e8eef5',
  oranje: '#b73b0a', blauw: '#155f88', paars: '#67409a', groen: '#156650',
  achtergrond: '#f7faff'
};
const formatters = new Map();
export function getal(waarde, cijfers = 2) {
  if (!formatters.has(cijfers)) formatters.set(cijfers, new Intl.NumberFormat('nl-NL', { maximumFractionDigits: cijfers }));
  return formatters.get(cijfers).format(waarde);
}

export function element(tag, klasse, tekst) {
  const node = document.createElement(tag);
  if (klasse) node.className = klasse;
  if (tekst !== undefined) node.textContent = tekst;
  return node;
}

export function knop(tekst, actie, primair = false) {
  const node = element('button', primair ? 'btn' : 'btn sec', tekst);
  node.type = 'button';
  node.addEventListener('click', actie);
  return node;
}

export function schuif(naam, min, max, stap, waarde, wijzig, toon = getal) {
  const label = element('label', 'q-control');
  const kop = element('span', '', naam);
  const uitvoer = element('output', '', toon(waarde));
  uitvoer.setAttribute('aria-hidden', 'true');
  const invoer = element('input');
  Object.assign(invoer, { type: 'range', min, max, step: stap });
  invoer.setAttribute('aria-label', naam);
  function zet(nieuw) {
    invoer.value = nieuw;
    uitvoer.value = toon(+invoer.value);
    invoer.setAttribute('aria-valuetext', uitvoer.value);
  }
  zet(waarde);
  invoer.addEventListener('input', () => {
    zet(invoer.value);
    wijzig(+invoer.value);
  });
  kop.append(uitvoer);
  label.append(kop, invoer);
  return { label, invoer, zet };
}

export function keuze(naam, opties, waarde, wijzig) {
  const label = element('label', 'q-control', naam);
  const invoer = element('select');
  invoer.setAttribute('aria-label', naam);
  function vul(nieuw, selectie) {
    invoer.replaceChildren(...nieuw.map(([value, tekst]) => new Option(tekst, value)));
    invoer.value = selectie;
  }
  vul(opties, waarde);
  invoer.addEventListener('change', () => wijzig(invoer.value));
  label.append(invoer);
  return { label, invoer, vul };
}

export function canvas(naam) {
  const node = element('canvas');
  node.setAttribute('role', 'img');
  node.setAttribute('aria-label', naam);
  return node;
}

export function tekenvlak(node, hoogte) {
  const w = node.clientWidth;
  if (!w) return null;
  if (innerWidth <= 520) hoogte = Math.max(108, Math.round(hoogte * .82));
  const pixel = Math.min(window.devicePixelRatio || 1, 2.5);
  const breedte = Math.round(w * pixel);
  const h = Math.round(hoogte * pixel);
  if (node.width !== breedte || node.height !== h) {
    node.width = breedte;
    node.height = h;
    node.style.height = hoogte + 'px';
  }
  const ctx = node.getContext('2d');
  ctx.setTransform(breedte / w, 0, 0, h / hoogte, 0, 0);
  ctx.clearRect(0, 0, w, hoogte);
  ctx.font = '12px "Atkinson Hyperlegible", sans-serif';
  ctx.textBaseline = 'middle';
  return { ctx, w, h: hoogte };
}

export function tekst(ctx, inhoud, x, y, align = 'left') {
  ctx.textAlign = align;
  ctx.fillStyle = kleuren.inkt;
  ctx.fillText(inhoud, x, y);
}

export function lijn(ctx, x, y, xx, yy, kleur, breedte = 1) {
  ctx.strokeStyle = kleur;
  ctx.lineWidth = breedte;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(xx, yy);
  ctx.stroke();
}

export function assen(vlak, { xMin, xMax, yMin = 0, yMax, xNaam, yNaam, xStappen = 4, yStappen = 2 }) {
  const { ctx, w, h } = vlak;
  const yLabels = Array.from({ length: yStappen + 1 }, (_, i) => getal(yMin + (yMax - yMin) * i / yStappen, 3));
  const l = Math.max(w < 340 ? 42 : 48, Math.ceil(Math.max(...yLabels.map(label => ctx.measureText(label).width))) + 9);
  const r = w - 19, b = h - 36, t = 24;
  const x = v => l + (v - xMin) / (xMax - xMin) * (r - l);
  const y = v => b - (v - yMin) / (yMax - yMin) * (b - t);
  ctx.fillStyle = kleuren.achtergrond;
  ctx.fillRect(l, t, r - l, b - t);
  for (let i = 0; i <= yStappen; i++) {
    const v = yMin + (yMax - yMin) * i / yStappen;
    lijn(ctx, l, y(v), r, y(v), kleuren.raster);
    tekst(ctx, yLabels[i], l - 5, y(v), 'right');
  }
  for (let i = 0; xStappen && i <= xStappen; i++) {
    const v = xMin + (xMax - xMin) * i / xStappen;
    lijn(ctx, x(v), t, x(v), b, kleuren.raster);
    tekst(ctx, getal(v, 2), x(v), b + 10, 'center');
  }
  if (yMin < 0 && yMax > 0) lijn(ctx, l, y(0), r, y(0), kleuren.lijn);
  tekst(ctx, yNaam, l, 9);
  tekst(ctx, xNaam, r, h - 6, 'right');
  return { ctx, x, y, l, r, b, t };
}

export function clip(grafiek, teken) {
  const { ctx, l, t, r, b } = grafiek;
  ctx.save();
  ctx.beginPath();
  ctx.rect(l, t, r - l, b - t);
  ctx.clip();
  teken();
  ctx.restore();
}

export function curve({ ctx, x, y }, waarden, xMin, dx, kleur, { streep = [], vul = false } = {}) {
  ctx.beginPath();
  ctx.moveTo(x(xMin), y(waarden[0]));
  for (let i = 1; i < waarden.length; i++) ctx.lineTo(x(xMin + i * dx), y(waarden[i]));
  if (vul) {
    ctx.lineTo(x(xMin + (waarden.length - 1) * dx), y(0));
    ctx.lineTo(x(xMin), y(0));
    ctx.closePath();
    ctx.fillStyle = kleur + '24';
    ctx.fill();
  }
  ctx.strokeStyle = kleur;
  ctx.lineWidth = 2;
  ctx.setLineDash(streep);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function paneel() {
  const regelaars = element('div');
  const beeld = element('div', 'q-view');
  const podium = element('div', 'q-stage');
  const bijschrift = element('div', 'q-caption');
  beeld.append(podium, bijschrift);
  return { regelaars, beeld, podium, bijschrift };
}

export function legenda(ouder, ...regels) {
  const node = element('div', 'q-legend');
  for (const [symbool, naam, kleur] of regels) {
    const item = element('span');
    const teken = element('strong', '', symbool + ' ');
    teken.style.color = kleur;
    teken.setAttribute('aria-hidden', 'true');
    item.append(teken, naam);
    node.append(item);
  }
  ouder.append(node);
}

export function uitlezing(ouder, labels, toon = getal) {
  const lijst = element('ul', 'q-stats');
  const velden = labels.map(label => {
    const item = element('li');
    const waarde = element('strong');
    item.append(label, waarde);
    lijst.append(item);
    return waarde;
  });
  ouder.append(lijst);
  return waarden => waarden.forEach((waarde, i) => {
    const nieuw = typeof waarde === 'number' ? toon(waarde) : waarde;
    if (velden[i].textContent !== nieuw) velden[i].textContent = nieuw;
  });
}

const minderBeweging = matchMedia('(prefers-reduced-motion: reduce)');

export function afspelen(beeld, { stap, opnieuw, stapNaam, snelheid = true, resetNaam = 'Opnieuw' }) {
  const balk = element('div', 'q-actions q-player');
  beeld.prepend(balk);
  let actief = false, zichtbaar = false, loopt = false, laatst = null, taak = 0, tempo = 1;
  const start = knop('Afspelen', () => zetLoopt(!loopt), true);
  balk.append(start, knop(stapNaam, () => { zetLoopt(false); stap(0); }),
    knop(resetNaam, () => { zetLoopt(false); opnieuw(); }));
  if (snelheid) balk.append(keuze('Afspeelsnelheid', [[.25, '0,25×'], [.5, '0,5×'],
    [1, '1×'], [2, '2×']], 1, v => { tempo = +v; }).label);

  function plan() {
    const nodig = loopt && actief && zichtbaar && !document.hidden;
    if (nodig && !taak) taak = requestAnimationFrame(tik);
    if (!nodig) {
      cancelAnimationFrame(taak);
      taak = 0;
      laatst = null;
    }
  }
  function tik(tijd) {
    taak = 0;
    const dt = laatst === null ? 0 : Math.min((tijd - laatst) / 1000, .08) * tempo;
    laatst = tijd;
    if (dt && stap(dt) === false) zetLoopt(false);
    plan();
  }
  function zetLoopt(aan) {
    loopt = aan;
    start.textContent = aan ? 'Pauzeren' : 'Afspelen';
    plan();
  }
  new IntersectionObserver(([entry]) => { zichtbaar = entry.isIntersecting; plan(); }).observe(beeld);
  document.addEventListener('visibilitychange', plan);
  minderBeweging.addEventListener('change', () => { if (minderBeweging.matches) zetLoopt(false); });
  return {
    stop: () => zetLoopt(false),
    uitschakelen(uit) {
      for (const node of balk.querySelectorAll('button, select')) node.disabled = uit;
    },
    toon(aan) { actief = aan; plan(); }
  };
}

export function bijMaat(beeld, teken) {
  let gepland = 0;
  new ResizeObserver(() => {
    if (gepland) return;
    // Een gewijzigde canvasmaat kan zelf de hoogte van het beeld veranderen.
    gepland = requestAnimationFrame(() => {
      gepland = 0;
      teken();
    });
  }).observe(beeld);
}
