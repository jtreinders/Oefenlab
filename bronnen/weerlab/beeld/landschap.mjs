// Tekent de doorsnede als SVG uit de uitkomst van de rekenkern.
// Vier lagen (ontwerp deel 8): decor, terrein, processen, bediening.
// Leest alleen; verandert niets aan de modeluitkomst.
import {DOORSNEDE, profiel, terreinhoogte} from '../kern/landschap.mjs';

const NS = 'http://www.w3.org/2000/svg';
export const BREEDTE = 1000, HOOGTE = 440, ZEE = 300, SCHAAL = 0.07; // px per m: hoogte sterk overdreven
const X = km => km / DOORSNEDE.lengte * BREEDTE;
const Y = m => ZEE - m * SCHAAL;

/** Waar valt sneeuw in plaats van regen? Het pakketje is daar 0 °C of kouder. */
export function sneeuwInfo(res) {
  const koud = res.punten.filter(p => p.zone === 'loef' && p.T <= 0);
  return {
    sneeuw: res.punten.some(p => p.regen > 0.003 && p.T <= 0),
    sneeuwgrens: koud.length ? Math.min(...koud.map(p => p.z)) : null
  };
}

function el(tag, attrs, ouder) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (ouder) ouder.append(e);
  return e;
}

/** Een pakketje lucht dat meebeweegt: het zet uit bij het stijgen, kleurt met de temperatuur en krijgt een wolk als het verzadigd is. */
function pakketje(res, svg, defs) {
  const P = res.punten, n = 24, T = P.map(p => p.T), tMin = Math.min(...T), tMax = Math.max(...T, tMin + 1);
  const regels = Array.from({length: n + 1}, (_, i) => {
    const p = P[Math.round(i / n * (P.length - 1))], f = (p.T - tMin) / (tMax - tMin);
    const kleur = [59, 130, 214].map((v, k) => Math.round(v + ([232, 120, 60][k] - v) * f)).join(' ');
    // Straal volgens het volume van lucht: bij lagere druk is hetzelfde pakketje groter (uitvergroot).
    const groot = 1 + Math.max(0, p.z) / 2600, op = (i === 0 || i === n) ? 0 : 1;
    return {t: `${(i / n * 100).toFixed(1)}%{transform:translate(${X(p.x).toFixed(1)}px,${(Y(p.z) - 30).toFixed(1)}px) scale(${groot.toFixed(2)});opacity:${op};color:rgb(${kleur})}`,
      w: `${(i / n * 100).toFixed(1)}%{opacity:${p.rv >= 99.5 ? 1 : 0}}`};
  });
  el('style', {}, defs).textContent = `@keyframes wl-pakket{${regels.map(r => r.t).join('')}}@keyframes wl-pakketwolk{${regels.map(r => r.w).join('')}}`;
  const midden = P[Math.round(P.length * .3)];
  const g = el('g', {'data-pakketje': '', class: 'wl-pakket', transform: `translate(${X(midden.x)} ${Y(midden.z) - 30})`, color: '#3b82d6', 'pointer-events': 'none'}, svg);
  el('circle', {r: 15, fill: 'currentColor', 'fill-opacity': .32, stroke: 'currentColor', 'stroke-width': 3}, g);
  const wolk = el('g', {class: 'wl-pakketwolk', opacity: 0}, g);
  for (const [x, y, r] of [[-5, 2, 5], [1, -2, 6.5], [7, 3, 4.6]]) el('circle', {cx: x, cy: y, r, fill: '#fff', stroke: '#6b7f95', 'stroke-width': .8}, wolk);
}

export function tekenLandschap(svg, res, opties) {
  const {lagen, uitlegDoel = null, smal = false, woorden} = opties;
  const F = smal ? 2.3 : 1; // grotere letters op een smal scherm
  const tekst = (t, x, y, attrs = {}, ouder = svg) => {
    const a = {x, y, 'font-size': 15, fill: 'var(--ol-ink)', ...attrs};
    a['font-size'] = +a['font-size'] * F;
    const e = el('text', a, ouder); e.textContent = t; return e;
  };
  [...svg.querySelectorAll(':scope > :not(title):not(desc)')].forEach(n => n.remove());
  const H = res.invoer.berghoogte, s = res.samenvatting, aan = res.invoer.wind === 'aanlandig';
  const {sneeuwgrens} = sneeuwInfo(res);
  const prof = profiel(H, 0.25);
  const kam = X(DOORSNEDE.bergkam), kust = X(DOORSNEDE.kust);

  const defs = el('defs', {}, svg);
  defs.innerHTML = `
    <linearGradient id="wl-lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e7f7"/><stop offset="1" stop-color="#f4f8fc"/></linearGradient>
    <linearGradient id="wl-land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c48a"/><stop offset="1" stop-color="#d3e2b9"/></linearGradient>
    <linearGradient id="wl-zee" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb2df"/><stop offset="1" stop-color="#4f86bd"/></linearGradient>
    <marker id="wl-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1d4f9a"/></marker>
    <marker id="wl-pijl-inkt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#16233b"/></marker>`;

  // De illustratielagen volgen de modelcontour; ze veranderen geen modelwaarden.
  const contour = `M${kust} ${ZEE} ` + prof.filter(p => p.x >= DOORSNEDE.kust).map(p => `L${X(p.x).toFixed(1)} ${Y(p.h).toFixed(1)}`).join(' ') + ` L${BREEDTE} ${ZEE} Z`;
  el('path', {d: contour}, el('clipPath', {id: 'wl-reliefmasker'}, defs));
  const raster = (naam, x, y, width, height, ouder, extra = {}) => el('image', {
    href: `beeld/assets/${naam}.webp`, x, y, width, height, preserveAspectRatio: 'none',
    'pointer-events': 'none', ...extra
  }, ouder);

  const uitsnede = (naam, bron, x, y, width, height, ouder, extra = {}) => {
    const vak = el('svg', {x, y, width, height, viewBox: bron.join(' '),
      preserveAspectRatio: 'none', overflow: 'hidden', 'pointer-events': 'none', ...extra}, ouder);
    return raster(naam, 0, 0, naam === 'bodem' ? 1600 : 1672, naam === 'bodem' ? 900 : 941, vak);
  };

  // Laag 1 — decor (rekent niet mee)
  el('rect', {width: BREEDTE, height: HOOGTE, fill: 'url(#wl-lucht)'}, svg);
  el('path', {d: `M${kust} ${ZEE} Q420 ${ZEE - 46} 600 ${ZEE - 28} T1000 ${ZEE - 40} L1000 ${ZEE} Z`, fill: '#dfe8d6', opacity: .75}, svg);

  raster('lucht', 0, 0, BREEDTE, ZEE + 12, svg, {opacity: .44});
  el('path', {d: `M${kust} ${ZEE} Q420 ${ZEE - 38} 600 ${ZEE - 22} T1000 ${ZEE - 32} L1000 ${ZEE} Z`, fill: '#678582', opacity: .20}, svg);

  // Laag 2 — terrein en ondergrond
  el('rect', {y: ZEE, width: BREEDTE, height: HOOGTE - ZEE, fill: '#e9dcc2'}, svg);
  for (const d of [34, 70, 108]) el('path', {d: `M${kust} ${ZEE + d} Q600 ${ZEE + d - 10} 1000 ${ZEE + d + 5}`, stroke: '#cdbb95', 'stroke-width': 1.5, fill: 'none'}, svg);
  uitsnede('bodem', [0,650,1600,250], kust, ZEE, BREEDTE-kust, HOOGTE-ZEE, svg);
  el('rect', {x:kust, y:ZEE, width:BREEDTE-kust, height:HOOGTE-ZEE, fill:'#fff3df', opacity:.25}, svg);
  if (lagen.grond) {
    const g = el('g', {'data-onderdeel': 'grondwater', class: 'wl-klik', tabindex: 0, role: 'button', 'aria-label': 'Grondwater'}, svg);
    el('path', {d: `M${kust} ${ZEE + 44} Q600 ${ZEE + 36} 1000 ${ZEE + 50} L1000 ${HOOGTE} L${kust} ${HOOGTE} Z`, fill: '#8fb8dc', opacity: .38}, g);
    // De grondwaterspiegel, en een vergroting: het water zit tussen de korrels, niet in een ondergronds meer.
    el('path', {d: `M${kust} ${ZEE + 44} Q600 ${ZEE + 36} 1000 ${ZEE + 50}`, stroke: '#1d4f9a', 'stroke-width': 2.2, fill: 'none'}, g);
    const lx = 700, ly = ZEE + 88, lr = 44;
    el('circle', {cx: lx, cy: ly, r: lr}, el('clipPath', {id: 'wl-grondloep'}, defs));
    const loep = el('g', {'clip-path': 'url(#wl-grondloep)'}, g);
    el('rect', {x: lx - lr, y: ly - lr, width: 2 * lr, height: 2 * lr, fill: '#8cc3e6'}, loep);
    for (let rij = 0; rij < 6; rij++) for (let k = 0; k < 6; k++) el('circle', {cx: lx - lr + k * 18 + rij % 2 * 9, cy: ly - lr + 2 + rij * 17, r: 7.6 + (rij * 3 + k) % 3 * .5, fill: ['#c69a62', '#b58750', '#d3ad79'][(rij + k) % 3], stroke: '#7d5a33', 'stroke-width': .8}, loep);
    el('circle', {cx: lx, cy: ly, r: lr, fill: 'none', stroke: '#16233b', 'stroke-width': 2.5}, g);
    el('path', {d: `M640 ${ZEE + 92} L${kust + 30} ${ZEE + 92}`, stroke: '#1d4f9a', 'stroke-width': 2, 'stroke-dasharray': '4 6', fill: 'none', 'marker-end': 'url(#wl-pijl)', class: 'wl-stroom'}, g);
    tekst('grondwater', smal ? 990 : 756, ZEE + (smal ? 70 : 76), {'text-anchor': smal ? 'end' : 'start', 'font-size': 14, 'font-weight': 700}, g);
    if (!smal) tekst('zit tussen de korrels', 756, ZEE + 94, {'font-size': 13}, g);
    const nat = res.punten.filter(p => p.regen > 0.002);
    nat.filter((_, i) => i % 6 === 2).forEach(p => {
      const x = X(p.x), y = Y(terreinhoogte(p.x, H));
      el('path', {d: `M${x} ${y + 6} L${x} ${ZEE + 40}`, stroke: '#1d4f9a', 'stroke-width': 2, 'stroke-dasharray': '4 4', fill: 'none', 'marker-end': 'url(#wl-pijl)', class: 'wl-stroom'}, svg);
    });
    if (nat.length && !smal) tekst('water zakt in de grond', X(nat[Math.floor(nat.length / 2)].x) + 10, ZEE + 28, {'font-size': 13}, svg);
  }
  const berg = el('g', {'data-onderdeel': 'berg', class: 'wl-klik', tabindex: 0, role: 'button', 'aria-label': 'Berg'}, svg);
  el('path', {d: `M${kust} ${ZEE} ` + prof.filter(p => p.x >= DOORSNEDE.kust).map(p => `L${X(p.x).toFixed(1)} ${Y(p.h).toFixed(1)}`).join(' ') + ` L${BREEDTE} ${ZEE} Z`,
    fill: 'url(#wl-land)', stroke: '#5d6b52', 'stroke-width': 1.3}, berg);
  if (H > 0) {
    const relief = el('g', {'clip-path': 'url(#wl-reliefmasker)', 'pointer-events': 'none'}, berg);
    uitsnede('relief-gematigd', [960,475,700,340], kust, Y(H)-5, BREEDTE-kust, Math.max(230,ZEE-Y(H)+8), relief, {opacity:.88});
    el('path', {d: contour, fill: 'none', stroke: '#234538', 'stroke-width': 2.2}, relief);
  }
  if (sneeuwgrens !== null && H > sneeuwgrens + 20) {
    const top = prof.filter(p => p.h >= sneeuwgrens);
    el('path', {'data-sneeuw': 'ja', d: `M${X(top[0].x)} ${Y(sneeuwgrens)} ` + top.map(p => `L${X(p.x).toFixed(1)} ${Y(p.h).toFixed(1)}`).join(' ') + ` L${X(top.at(-1).x)} ${Y(sneeuwgrens)} Z`,
      fill: '#fff', stroke: '#8a97a8', 'stroke-width': 1}, berg);
  }
  const zee = el('g', {'data-onderdeel': 'zee', class: 'wl-klik', tabindex: 0, role: 'button', 'aria-label': 'Zee'}, svg);
  el('rect', {y: ZEE, width: kust + 2, height: HOOGTE - ZEE, fill: 'url(#wl-zee)'}, zee);
  for(let i=0;i<180;i++){
    const x=(i*117.31)%kust, y=ZEE+3+(i*19.79)%(HOOGTE-ZEE-6), l=Math.min(kust-x,3+(i%11)*1.8);
    el('path',{d:`M${x.toFixed(1)} ${y.toFixed(1)}q${(l*.5).toFixed(1)} -1 ${l.toFixed(1)} 0`,stroke:i%3===0?'#d8fbf2':'#174e75','stroke-width':.85,opacity:.32,fill:'none'},zee);
  }
  for (let i = 0; i < 4; i++) el('path', {d: `M${20 + i * 55} ${ZEE + 14 + i * 10} q12 -5 24 0 t24 0`, stroke: '#fff', 'stroke-width': 1.4, fill: 'none', opacity: .75}, zee);
  tekst('Zee', 22, ZEE + 70, {'font-weight': 700, 'font-size': 17}, zee);
  // rivier: van de helling naar zee
  const riv = el('g', {'data-onderdeel': 'rivier', class: 'wl-klik', tabindex: 0, role: 'button', 'aria-label': 'Rivier'}, svg);
  const rx = prof.filter(p => p.x >= DOORSNEDE.kust && p.x <= DOORSNEDE.kust + 5).reverse();
  el('path', {d: 'M' + rx.map(p => `${X(p.x).toFixed(1)} ${(Y(p.h) + 3).toFixed(1)}`).join(' L'), stroke: '#4f86bd', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round'}, riv);
  el('path', {d: 'M' + rx.map(p => `${X(p.x).toFixed(1)} ${(Y(p.h) + 3).toFixed(1)}`).join(' L'), stroke: '#fff', 'stroke-width': 1.5, 'stroke-dasharray': '3 9', fill: 'none', class: 'wl-stroom'}, riv);
  if (!smal) tekst('rivier', kust + 30, ZEE + 20, {'font-size': 13}, riv);
  // bos op de helling aan zeezijde en in het binnenland
  const bos = el('g', {'data-onderdeel': 'bos', class: 'wl-klik', tabindex: 0, role: 'button', 'aria-label': 'Bos'}, svg);
  for (let i = 0; i < 42; i++) {
    // Meerdere overlappende bosgroepjes; positie blijft exact op het modeloppervlak.
    const km = i < 18 ? 12.8 + i * .30 : 35.2 + (i - 18) * .55;
    const h = terreinhoogte(km, H);
    if (h > 1700 || h >= (sneeuwgrens ?? Infinity)) continue;
    const maat = 14 + (i * 13 % 15);
    const boom = el('svg', {x: X(km)-maat*.44, y: Y(h)-maat+2, width: maat*.88, height: maat,
      viewBox: `${(i%4)*25} 0 25 64`, preserveAspectRatio: 'none', overflow: 'hidden'}, bos);
    raster('begroeiing-atlas', 0, 0, 100, 100, boom);
    el('rect',{x:(i%4)*25,y:0,width:25,height:64,fill:'transparent'},boom);
  }

  // Laag 3 — processen
  if (lagen.stromen) {
    el('path', {'data-luchtstroom': '', d: 'M' + res.punten.map(p => `${X(p.x).toFixed(1)} ${(Y(p.z) - 30).toFixed(1)}`).join(' L'),
      stroke: '#16233b', 'stroke-width': 1.6, 'stroke-dasharray': '2 6', fill: 'none', opacity: .55, class: 'wl-stroom', 'marker-end': 'url(#wl-pijl-inkt)'}, svg);
    if (aan) {
      el('path', {'data-verdamping': '', d: `M60 ${ZEE - 6} C80 ${ZEE - 60} 140 ${ZEE - 80} 200 ${ZEE - 86}`, stroke: '#1d4f9a', 'stroke-width': 2.6, 'stroke-dasharray': '2 6', fill: 'none', 'marker-end': 'url(#wl-pijl)', class: 'wl-stroom'}, svg);
      tekst('verdamping', 22, ZEE - (smal ? 120 : 100), {'font-size': 14}, svg);
    }
  }
  if (lagen.wolken) {
    const wolk = res.punten.filter(p => p.rv >= 99.5 && (p.zone === 'loef' || p.c > 0) && p.z > 0);
    if (wolk.length) {
      const g = el('g', {'data-onderdeel': 'wolk', class: 'wl-klik', tabindex: 0, role: 'button', 'aria-label': 'Wolk'}, svg);
      wolk.forEach((p, i) => {
        if (i !== 0 && i !== wolk.length-1 && i % 4) return;
        const w = 65 + 12 * Math.sin(i * 1.7), h = w * .51;
        const x = X(p.x), y = Y(p.z);
        el('ellipse', {cx:x,cy:y-h*.32,rx:w*.34,ry:h*.23,fill:'#c0d0df',opacity:.72},g);
        raster('wolk',x-w/2,y-h*.78,w,h,g);
      });
    }
    const max = Math.max(0.02, ...res.punten.map(p => p.regen));
    const neerslag = el('g', {'data-neerslag': ''}, svg);
    res.punten.forEach((p, i) => {
      if (p.regen < 0.003 || i % 2) return;
      const x = X(p.x), yb = Y(p.z) - 6, ye = Y(terreinhoogte(p.x, H)) - 2, sterk = p.regen / max;
      if (p.T <= 0) {
        // Vlokken dwarrelen naar beneden: ronde stippen langs een lijn, wit met een blauwe rand.
        const vlok = {x1: x, y1: yb - 10, x2: x, y2: ye, 'stroke-linecap': 'round', 'stroke-dasharray': '0 16', class: 'wl-stroom'};
        el('line', {...vlok, stroke: '#1d4f9a', 'stroke-width': 7 + 3 * sterk}, neerslag);
        el('line', {...vlok, 'data-vlok': '', stroke: '#fff', 'stroke-width': 4.6 + 3 * sterk}, neerslag);
      } else el('line', {'data-druppel': '', x1: x + 4, y1: yb - 18, x2: x, y2: ye, stroke: '#1d4f9a', 'stroke-width': (1.4 + 2.2 * sterk).toFixed(1), 'stroke-dasharray': '9 7', opacity: (.45 + .55 * sterk).toFixed(2), class: 'wl-stroom wl-regen'}, neerslag);
    });
    if (wolk.length) {
      const m = wolk[Math.floor(wolk.length / 2)];
      tekst('regen', smal ? kam + (aan ? 40 : -200) : X(m.x) + (aan ? -110 : 50), smal ? Y(H) - 24 : Y(m.z) - 10, {'font-size': 15, 'font-weight': 700, fill: '#1d4f9a'}, svg);
    }
  }
  if (lagen.stromen) pakketje(res, svg, defs);
  if (lagen.temp && !smal) {
    const kaartje = (p, tekst1, dx, dy) => {
      const x = Math.min(BREEDTE - 110, Math.max(8, X(p.x) - 50 + dx)), y = Math.max(20, Y(p.z) - dy);
      const g = el('g', {'data-temp': ''}, svg);
      el('rect', {x, y: y - 16, width: 104, height: 40, rx: 6, fill: '#fff', stroke: '#c2410c', 'stroke-width': 1.5}, g);
      tekst(`${komma(p.T)} °C`, x + 8, y + 1, {'font-size': 13, 'font-weight': 700, fill: '#c2410c'}, g);
      tekst(tekst1, x + 8, y + 17, {'font-size': 12}, g);
    };
    const top = res.punten.reduce((a, b) => b.z > a.z ? b : a);
    kaartje(res.punten[0], woorden.vocht(res.punten[0].rv), 40, 70);
    if (top.z > 50) kaartje(top, woorden.vocht(top.rv), 0, 58);
    kaartje(res.punten.at(-1), woorden.vocht(res.punten.at(-1).rv), aan ? -40 : 40, 150); // boven het vak 'achter de berg'
  }
  // wind
  const wy = smal ? 58 : 34, wx = aan ? [24, 170] : [976, 830];
  const wind = el('g', {'data-wind': res.invoer.wind}, svg);
  el('path', {d: `M${wx[0]} ${wy} L${wx[1]} ${wy}`, stroke: '#16233b', 'stroke-width': 4, 'marker-end': 'url(#wl-pijl-inkt)'}, wind);
  tekst(smal ? 'wind' : aan ? 'wind van zee naar land' : 'wind van land naar zee', aan ? 24 : 976, smal ? 28 : 24, {'font-size': 14, 'text-anchor': aan ? 'start' : 'end'}, wind);
  // achter de berg (binnenland of kust)
  // De zichtbare tekst staat ook in de naam voor de schermlezer (WCAG 2.5.3).
  const achterTekst = [woorden.vocht(s.rvEind)];
  if (!smal) achterTekst.push(`en ${woorden.warmteZin(s.tempEind - res.invoer.temperatuur, res.invoer.wind)}`);
  const achter = el('g', {'data-onderdeel': 'achter', class: 'wl-klik', tabindex: 0, role: 'button', 'aria-label': `${aan ? 'Achter de berg' : 'Kust achter de berg'}: ${achterTekst.join(' ')}`}, svg);
  const ax = aan ? X(43) : X(8);
  el('rect', {x: ax - (smal ? 120 : 80), y: ZEE - (smal ? 120 : 78), width: smal ? 240 : 160, height: smal ? 80 : 46, rx: 8, fill: '#fff', opacity: .92, stroke: '#c9d4e5'}, achter);
  tekst(smal ? achterTekst[0] : achterTekst[0] + ' ', ax, ZEE - (smal ? 70 : 50), {'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle'}, achter);
  if (!smal) tekst(achterTekst[1], ax, ZEE - 34, {'font-size': 12, 'text-anchor': 'middle', fill: 'var(--ol-soft)'}, achter);
  if (!smal) {
    el('rect',{x:758,y:HOOGTE-22,width:237,height:19,rx:4,fill:'#fff',opacity:.93,'pointer-events':'none'},svg);
    tekst('hoogte sterk overdreven · doorsnede 50 km', BREEDTE - 9, HOOGTE - 8, {'font-size': 11, fill: 'var(--ol-soft)', 'text-anchor': 'end'});
  }

  // Laag 4 — markering bij de uitleg
  if (uitlegDoel) {
    const vlak = {
      zee: [X(5), ZEE + 50, 150, 90], wind: [aan ? 100 : 900, wy - 6, 110, 34], berg: [kam, Y(H / 2), 160, Math.max(40, H * SCHAAL / 2 + 30)],
      wolk: [(X(DOORSNEDE.kust) + kam) / 2 + 40, Y(Math.max(s.wolkenbasis ?? 400, 400)) - 30, 150, 70],
      regen: [(X(DOORSNEDE.kust) + kam) / 2 + 50, Y(H / 3), 150, 70], rivier: [kust + 60, ZEE + 10, 110, 50], achter: [ax, ZEE - 55, 130, 50]
    }[uitlegDoel];
    if (vlak) el('ellipse', {'data-markering': uitlegDoel, cx: vlak[0], cy: vlak[1], rx: vlak[2], ry: vlak[3], fill: 'none', stroke: '#2766ad', 'stroke-width': 4, 'stroke-dasharray': '10 6'}, svg);
  }
}

function komma(v, d = 1) {
  return v.toFixed(d).replace('.', ',').replace(/^-(?!0,0*$)/, '−').replace(/^-/, '');
}
