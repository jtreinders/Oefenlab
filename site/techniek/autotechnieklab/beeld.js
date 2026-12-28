import { auto, clamp } from './model.js';

const ink = '#243347';
const blue = '#165983';
const orange = '#b13b12';
const green = '#166c52';
const slate = '#dce6ee';
const steel = '#9eb6c7';
const cream = '#fff0d6';
const red = '#aa251e';
// Matte werkplaatstekening: materiaalvlakken en arcering, zonder glanslagen.
const surface = { metal:'#c7ced1', cast:'#7f898d', silver:'#e0e5e5', pad:'#795e46',
  rubber:'#42494a', paint:'#bc745a', blue:'#789ca7', ground:'#afb1a7' };
const material = name => surface[name];
const drawingDefs = '<defs><pattern id="auto-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V6" stroke="#483830" opacity=".46" stroke-width="1"/></pattern><pattern id="auto-pad" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#795e46"/><circle cx="1" cy="1" r=".65" fill="#c6a592"/><circle cx="4" cy="3" r=".5" fill="#352b24"/></pattern></defs>';
const f = n => Number(n.toFixed(2));
const line = (x1, y1, x2, y2, color = ink, width = 3, extra = '') =>
  `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const poly = (d, fill = 'none', stroke = ink, width = 2.5) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const circle = (x, y, r, fill = slate, color = ink, width = 2.5) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="${width}"/>`;
const box = (x, y, w, h, fill = slate, r = 4) =>
  `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${ink}" stroke-width="2.3"/>`;
const label = (x, y, value, color = ink, anchor = 'start', size = 17) =>
  `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-size="${size}">${value}</text>`;
// In Oefenen (Wijs aan) worden de bijschriften onzichtbare labels in de vorm van label() uit machines/beeld.js.
// De oefenmotor maakt er genummerde punten van; zo verklapt de tekening het antwoord niet.
let alsPunten = false;
let zonderStatus = false; // in Oefenen: het beeld verklapt niet welk wiel blokkeert
const verborgen = (text, x, y) => `<g class="machine-label"><path d="M${f(x)} ${f(y)} L${f(x)} ${f(y)}" stroke="none"/><circle r="0"/><text visibility="hidden">${text}</text></g>`;
// Een punt dat alleen in Oefenen bestaat (geen zichtbaar bijschrift in Vrij proberen).
const punt = (text, x, y) => alsPunten ? verborgen(text, x, y) : '';
function callout(x, y, text, toX, toY, color = ink) {
  if (alsPunten) return verborgen(text, toX, toY);
  const edge = clamp(toX, x, x + text.length * 7.5);
  const fromY = toY < y - 10 ? y - 18 : y + 5;
  return line(edge, fromY, toX, toY, color, 1.4) + circle(toX, toY, 2.5, color, color, 0) + label(x, y, text, color);
}
const rotate = (angle, x, y, parts) => `<g transform="rotate(${f(angle)} ${f(x)} ${f(y)})">${parts}</g>`;
const arrow = (x, y, dx, dy, color, dashed = false) => {
  const endX = x + dx;
  const endY = y + dy;
  const a = Math.atan2(dy, dx);
  const kop = Math.min(10, Math.hypot(dx, dy) * 0.7);
  return line(x, y, endX, endY, color, 3, dashed ? 'stroke-dasharray="6 4"' : '') +
    poly(`M ${f(endX - kop * Math.cos(a - 0.55))} ${f(endY - kop * Math.sin(a - 0.55))} L ${f(endX)} ${f(endY)} L ${f(endX - kop * Math.cos(a + 0.55))} ${f(endY - kop * Math.sin(a + 0.55))}`, 'none', color, 3);
};
// Krachtenschaal zoals in Druk: een vast lijntje van 1, 2 of 5 × 10^n newton. Bij Oefenen niet op schaal,
// want de lengte mag het antwoord niet verraden.
let opSchaal = true;
function krachtenschaal(kracht, ruimte) {
  const max = Math.abs(kracht), ruw = max / 2 || 1, m = 10 ** Math.floor(Math.log10(ruw)), lijn = ruimte / 2;
  const per = [1, 2, 5, 10].map(k => k * m).find(v => v >= ruw * (1 - 1e-9));
  const waarde = opSchaal ? `${per.toLocaleString('nl-NL')} N` : 'Krachtpijlen niet op schaal';
  return {
    lengte: v => opSchaal ? Math.abs(v) / per * lijn : v ? ruimte * 0.6 : 0,
    lijntje: (x, y) => !max ? '' : `<g class="krachtenschaal">${opSchaal ? poly(`M${x} ${y - 6}V${y + 6}M${x} ${y}H${x + lijn}M${x + lijn} ${y - 6}V${y + 6}`, 'none', ink, 3) : ''}${label(opSchaal ? x + lijn + 8 : x < 300 ? 170 : 345, y + 5, waarde, ink, 'start', 15)}</g>`,
  };
}

function coil(x, y, end, size = 10) {
  const length = end - y;
  const turns = 8;
  const path = Array.from({ length: 65 }, (_, i) => {
    const t = i / 64;
    const dx = Math.sin(t * turns * Math.PI * 2) * size * Math.min(1, t * 9, (1 - t) * 9);
    return (i ? 'L' : 'M') + f(x + dx) + ' ' + f(y + t * length);
  }).join(' ');
  return poly(path, 'none', '#18392e', 6) + poly(path, 'none', '#48a98a', 3.2);
}

// Fasteners, rubber bellows and stamped components follow the same model anchors.
const fastener = (x,y,r=5) => circle(x,y,r,'#bcc4c4',ink,1.3) +
  poly(`M${x-2} ${y-1}l2 -1.5l2 1.5v2l-2 1.5l-2 -1.5Z`,'#647177',ink,.65);
const bellows = (x,y,toX,toY) => {
  const d=Math.hypot(toX-x,toY-y), a=Math.atan2(toY-y,toX-x)*180/Math.PI;
  const path = Array.from({length:13},(_,i)=>`L${i*d/12} ${i%2?-8:-4}`).join('') +
    Array.from({length:13},(_,i)=>`L${(12-i)*d/12} ${i%2?8:4}`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${a})">`+poly('M0 4'+path+'Z','#62696a',ink,1.2)+'</g>';
};
const tread = (x,y,r) => Array.from({length:24},(_,i) =>
  rotate(i*15,x,y,poly(`M${x-2} ${y-r+1}l4 4l-2 2`,'none','#a0a5a1',1.1))).join('');
function rotor(x, y, r, angle, drum = false) {
  const bolt = (xx, yy) => poly(Array.from({ length: 6 }, (_, j) => {
    const a = j * Math.PI / 3;
    return (j ? 'L' : 'M') + f(xx + 4.7 * Math.cos(a)) + ' ' + f(yy + 4.7 * Math.sin(a));
  }).join(' ') + ' Z', material('metal'), ink, 1.4);
  return circle(x, y, r, drum ? material('cast') : material('metal'), ink, drum ? 5 : 2) +
    circle(x, y, r - 6, drum ? material('silver') : 'none', '#eef3f6', 1.5) +
    (drum ? circle(x, y, r - 13, material('cast'), '#52687a', 1.4) :
      [0.50, 0.67, 0.74, 0.81, 0.93].map(k => circle(x, y, r * k, 'none', '#627684', 0.7)).join('')) +
    rotate(angle * 180 / Math.PI, x, y, [
      ...Array.from({ length: 12 }, (_, i) => {
        const a = i * Math.PI / 6;
        return drum
          ? rotate(i * 30, x, y, box(x - 2.4, y - r + 2.5, 4.8, 8, material('silver'), 1))
          : rotate(i * 30, x, y, poly(`M${x-3} ${y-r+1}h6v4h-6Z`, '#606e71', '#b4bdbe', .8));
      }),
      circle(x, y, r * 0.36, material('cast')),
      circle(x, y, r * 0.32, material('silver')),
      ...Array.from({ length: 5 }, (_, i) => bolt(x + r * 0.233 * Math.cos(i * Math.PI * 2 / 5), y + r * 0.233 * Math.sin(i * Math.PI * 2 / 5))),
      circle(x, y, r * 0.115, material('cast'), ink, 1.5),
    ].join(''));
}

function disc(s) {
  const gap = s.bar > 0 ? 1 : 8;
  const outerPad = 345 - gap - 10;
  const innerPad = 366 + gap;
  const fluid = s.bar > 0 ? blue : steel;
  const schaal = krachtenschaal(s.bar > 0 ? s.pistonForce : 0, 40);
  const forceLength = schaal.lengte(s.pistonForce);
  return label(160, 30, 'Vooraanzicht', ink, 'middle', 19) +
    label(360, 30, 'Doorsnede klauw', ink, 'middle', 19) +
    rotor(146, 145, 83, s.angle) +
    poly('M197 67 Q231 64 241 88 L242 132 Q228 141 215 136 L210 96 Z', material('paint')) + poly('M205 78 Q219 74 226 81 L236 106', 'none', '#704935', 1.6) + fastener(222,92) + fastener(230,125) + line(215,101,224,116,'#704935',2) +
    box(220, 121, 13, 30, material('pad')) +
    box(345,83,21,154,material('metal'),1) + box(350,85,11,150,'#53636b',0) +
    Array.from({length:15},(_,i)=>line(351,87+i*10,360,91+i*10,'#c7cecb',2)).join('') +
    box(282, 176, 63, 23, steel) +
    poly(`M${outerPad - 15} 139 V65 H452 Q470 65 470 85 V158 H422 V98 H${outerPad - 4} V139 Z`, material('paint')) + poly(`M${outerPad - 15} 139 V65 H452 Q470 65 470 85 V158 H422 V98 H${outerPad - 4} V139 Z`, 'url(#auto-hatch)', 'none') + fastener(446,85) +
    box(405, 102, 52, 48, fluid) + box(innerPad + 10, 106, 428 - (innerPad + 10), 40, material('metal')) +
    box(outerPad, 99, 10, 55, 'url(#auto-pad)', 1) + box(innerPad, 99, 10, 55, 'url(#auto-pad)', 1) +
    line(outerPad+2,101,outerPad+2,152,'#c2cac8',2) + line(innerPad+8,101,innerPad+8,152,'#c2cac8',2) +
    box(405,105,4,43,'#394746',0) +
    poly('M457 119 H502 V73 H524', 'none', fluid, 7) +
    (s.bar > 0 ? arrow(outerPad - 5 - forceLength, 165, forceLength, 0, orange) +
      arrow(innerPad + 16 + forceLength, 165, -forceLength, 0, orange) + schaal.lijntje(230, 266) : '') +
    (s.omega > 0.1 ? arrow(85, 67, 25, -14, blue) : '') +
    callout(22, 256, 'Remschijf', 108, 217) +
    callout(245, 58, 'Remklauw', 326, 77) +
    (alsPunten ? verborgen('Remleiding', 512, 73) : label(535, 61, 'Remleiding', blue, 'end', 16)) +
    callout(391, 231, 'Zuiger', 400, 139) +
    callout(388, 267, 'Remblokken', innerPad + 5, 151, orange);
}

function drum(s) {
  const spread = s.bar > 0 ? 6 : 0;
  const schaal = krachtenschaal(s.bar > 0 ? s.pistonForce : 0, 44);
  const lang = schaal.lengte(s.pistonForce);
  return rotor(278, 144, 105, s.angle, true) +
    rotate(-spread, 228, 223, poly('M227 223 C180 198 174 124 220 77 L230 86 C192 127 194 188 232 211 Z', material('metal')) +
      poly('M217 85 C178 120 175 184 213 213', 'none', material('pad'), 10)) +
    rotate(spread, 328, 223, poly('M329 223 C376 198 382 124 336 77 L326 86 C364 127 362 188 324 211 Z', material('metal')) +
      poly('M339 85 C378 120 381 184 343 213', 'none', material('pad'), 10)) +
    box(242 - spread, 77, 72 + 2 * spread, 27, s.bar > 0 ? blue : material('cast')) +
    box(229 - spread, 81, 25, 19, steel) + box(302 + spread, 81, 25, 19, steel) +
    bellows(229-spread,90,246-spread,90) + bellows(310+spread,90,327+spread,90) +
    circle(277,90,7,'#63737a',ink,1.4) + fastener(277,90,4) +
    rotate(-90, 275, 119, coil(275, 68 - spread, 169 + spread, 7)) +
    fastener(228,223,8) + fastener(328,223,8) + fastener(202,145) + fastener(354,145) +
    (s.bar > 0 ? arrow(222, 90, -lang, 0, orange) + arrow(334, 90, lang, 0, orange) + schaal.lijntje(440, 24) : '') +
    (s.omega > 0.1 ? arrow(266, 24, 43, 3, blue) : '') +
    callout(12, 72, 'Trommel', 201, 74) + callout(370, 59, 'Wielcilinder', 284, 87) +
    callout(10, 239, 'Aflopende schoen', 195, 175) +
    callout(393, 239, 'Oplopende schoen', 360, 175) +
    callout(394, 137, 'Terugtrekveer', 315, 119, green) + label(278, 268, 'Vaste steunpunten', ink, 'middle');
}

/** Wat er in het remcircuit met ABS gebeurt bij elke ventielstand. Inlaat staat zonder stroom open, uitlaat staat zonder stroom dicht. */
export function absCircuit(on) {
  const afbouwen = on.valve === 'Afbouwen', vast = on.valve === 'Vasthouden';
  return { inlaatOpen: !afbouwen && !vast, uitlaatOpen: afbouwen, pomp: afbouwen,
    naarRem: on.valve === 'Opbouwen' && on.bar < on.vraag - 0.5, vanRem: afbouwen && on.bar > 0.5 };
}
const mengrood = u => { const a = [231, 238, 244], b = [226, 98, 84]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * clamp(u, 0, 1))).join(' ')})`; };
function remcircuit(on) {
  const c = absCircuit(on), hoog = mengrood(on.vraag / 110), rem = mengrood(on.bar / 110), laag = '#d9e8f3', t = on.t;
  const leiding = (d, kleur) => poly(d, 'none', ink, 12) + poly(d, 'none', kleur, 8);
  const stroom = (d, aan, kleur) => aan ? `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="3.4" stroke-dasharray="7 9" stroke-dashoffset="${f(-(t * 190) % 16)}" stroke-linecap="round"/>` : '';
  // Ventiel in doorsnede: een magneetspoel beweegt de stift. Stift omlaag = kanaal dicht.
  const ventiel = (x, y, open, stroomAan, links, rechts) => {
    const d = open ? -13 : 0;
    return box(x - 27, y - 17, 54, 34, material('cast'), 3) + box(x - 21, y - 46, 42, 29, 'white', 3) +
      [x - 19, x + 9].map(q => box(q, y - 43, 10, 22, stroomAan ? '#f5b942' : '#d5dbe0', 2) + [0, 1, 2].map(k => line(q, y - 38 + k * 7, q + 10, y - 38 + k * 7, stroomAan ? '#8a4b0b' : '#8c979f', 1.4)).join('')).join('') +
      `<rect x="${x - 28}" y="${y - 5}" width="28" height="10" fill="${links}"/><rect x="${x}" y="${y - 5}" width="28" height="10" fill="${rechts}"/>` +
      box(x - 4, y - 41 + d * 0.4, 8, 38 + d * 0.6, steel, 2) + poly(`M${x - 6} ${f(y - 5 + d)} H${x + 6} V${f(y + 1 + d)} L${x} ${f(y + 7 + d)} L${x - 6} ${f(y + 1 + d)} Z`, open ? steel : '#5f7380', ink, 1.6);
  };
  const druk = clamp(on.bar / 110, 0, 1), gat = on.bar > 0.5 ? 0 : 3, kracht = 10 + 26 * druk;
  const klauw = // remschijf van opzij, met de remklauw eromheen: de zuiger duwt het ene blok, de klauw trekt het andere aan
    box(80, 208, 14, 124, material('silver'), 1) + [220, 236, 252, 268, 284, 300, 316].map(y => line(83, y, 91, y, '#9aa7ad', 1.2)).join('') +
    poly('M36 222 H152 V292 H108 V240 H66 V292 H36 Z', material('paint'), ink, 2.2) +
    `<rect x="124" y="248" width="26" height="28" fill="${rem}" stroke="${ink}" stroke-width="1.6"/>` + box(108 - gat * 0.5, 250, 22, 24, steel, 2) +
    box(94 + gat, 244, 10, 38, 'url(#auto-pad)', 1) + box(70 - gat, 244, 10, 38, 'url(#auto-pad)', 1) +
    (on.bar > 0.5 ? arrow(100 + kracht, 304, -kracht, 0, orange) + arrow(74 - kracht, 304, kracht, 0, orange) : '');
  const a = t * 42, pompx = 355, ex = c.pomp ? Math.cos(a) * 5 : 0;
  const pomp = circle(pompx, 314, 20, 'white') + box(pompx - 19, 309, 38, 10, c.pomp ? laag : '#e7ecf0', 0) + box(pompx - 12 + ex, 307, 12, 14, steel, 2) +
    circle(pompx + 7 + ex * 0.6, 314 + (c.pomp ? Math.sin(a) * 4 : 0), 7, c.pomp ? '#f5b942' : '#d5dbe0', ink, 1.6);
  const tekst = c.uitlaatOpen ? 'inlaat dicht · uitlaat open · pomp draait' : c.inlaatOpen ? 'inlaat open · uitlaat dicht' : 'inlaat dicht · uitlaat dicht';
  const naam = (x, y, w, anker = 'middle') => alsPunten ? '' : label(x, y, w, ink, anker, 15);
  return `<rect x="6" y="182" width="548" height="222" rx="8" fill="#f8fafc" stroke="#b9c7d3" stroke-width="1.5"/>` +
    label(18, 206, `Ventielen: ${on.valve.toLowerCase()}`, orange, 'start', 18) + (alsPunten ? '' : label(542, 206, tekst, ink, 'end', 15)) + '<g transform="translate(0 44)">' +
    leiding('M436 218 H300', hoog) + leiding('M250 218 H208 M208 218 H176 V262 H150', rem) + leiding('M208 218 V314 H250', rem) + leiding('M304 314 H336', laag) + leiding('M374 314 H408 V218', c.pomp ? hoog : laag) + `<path d="M400 218 H416" stroke="${hoog}" stroke-width="8"/>` +
    // hoofdremcilinder met pedaal
    box(436, 202, 70, 32, material('cast'), 3) + `<rect x="441" y="207" width="60" height="22" fill="${hoog}"/>` + box(474, 206, 12, 24, steel, 2) + box(486, 214, 34, 8, steel, 2) + poly('M524 186 L518 252 L506 262', 'none', ink, 7) + circle(524, 186, 4, steel, ink, 1.6) + arrow(545, 254, -22, 0, orange) +
    ventiel(277, 218, c.inlaatOpen, !c.inlaatOpen, rem, hoog) + ventiel(277, 314, c.uitlaatOpen, c.uitlaatOpen, rem, laag) + pomp + klauw +
    stroom('M436 218 H300 M250 218 H208 H176 V262 H150', c.naarRem, '#8f1d16') + stroom('M150 262 H176 V218 H208 V314 H250 M304 314 H336', c.vanRem, '#8f1d16') + stroom('M374 314 H408 V218 H432', c.vanRem, blue) +
    naam(277, 252, 'Inlaatklep') + naam(277, 350, 'Uitlaatklep') + naam(355, 350, 'Pomp') + naam(470, 252, 'Remcilinder') + naam(94, 350, 'Remklauw') + '</g>';
}

function abs(s, scale) {
  const on = s.on;
  // Band met profiel, velg met spaken en het getande sensorwiel (tone wheel) dat met het wiel meedraait.
  const wheel = (x, angle, locked, sensor) => circle(x, 100, 52, material('rubber'), ink, 2) + circle(x, 100, 44, 'none', '#7b8b94', 1) +
    rotate(angle * 180 / Math.PI, x, 100, Array.from({ length: 24 }, (_, i) =>
      rotate(i * 15, x, 100, line(x, 50, x, 56, '#6b7785', 3))).join('')) +
    circle(x, 100, 37, material('silver'), ink, 2.5) +
    rotate(angle * 180 / Math.PI, x, 100, [0, 72, 144, 216, 288].map(a =>
      rotate(a, x, 100, poly(`M${x - 5} 96 L${x - 4} 66 L${x + 4} 66 L${x + 5} 96 Z`, steel, ink, 1.5))).join('') +
      Array.from({ length: 18 }, (_, i) => rotate(i * 20, x, 100, box(x - 2.5, 74, 5, 6, ink, 0))).join('') +
      circle(x, 100, 21, 'none', ink, 2) + circle(x, 100, 9, steel)) +
    (sensor ? box(x + 15, 69, 12, 15, cream) + poly(`M${x + 27} 74 Q${x + 40} 62 ${x + 56} 65`, 'none', blue, 2) : '') +
    (locked && !zonderStatus ? label(x, 173, 'Wiel geblokkeerd', red, 'middle') : '');
  const rail = (y, state, name, color) => {
    const x = 132 + state.x * 385 / scale;
    return label(12, y + 4, name, color) + line(132, y, 517, y, steel, 2) +
      line(132, y - 5, 132, y + 6, ink, 1) + line(517, y - 5, 517, y + 6, ink, 1) +
      box(x - 12, y - 11, 24, 12, color, 4) + circle(x - 6, y + 3, 3, ink) + circle(x + 6, y + 3, 3, ink);
  };
  return label(103, 26, 'Met ABS', blue, 'middle', 20) + label(459, 26, 'Zonder ABS', orange, 'middle', 20) +
    wheel(103, on.angle, on.slip >= 0.995, true) + wheel(459, s.off.angle, s.off.slip >= 0.995, false) +
    poly('M159 65 H236', 'none', blue, 2) +
    box(236, 45, 134, 44, 'white') +
    label(303, 73, 'ABS-regelaar', ink, 'middle', 19) +
    // stuurdraden van de regelaar naar de twee kleppen
    line(277, 89, 277, 182, blue, 2, 'stroke-dasharray="5 4"') + (alsPunten ? '' : label(287, 134, 'stuurt de kleppen', blue, 'start', 15)) +
    remcircuit(on) +
    (alsPunten ? verborgen('Wielsensor', 124, 76) + verborgen('Sensorwiel met tanden', 103, 77) + verborgen('Band', 103, 151) +
      verborgen('Velg', 140, 100) + verborgen('ABS-regelaar', 303, 55) + verborgen('Inlaatklep', 277, 262) + verborgen('Uitlaatklep', 277, 358) +
      verborgen('Pomp', 355, 358) + verborgen('Remcilinder', 455, 262) + verborgen('Remklauw', 50, 280) :
      callout(150, 48, 'Wielsensor', 126, 70, blue)) +
    rail(430, on, 'Met ABS', blue) + rail(470, s.off, 'Zonder ABS', orange) +
    label(132, 498, '0 m', ink, 'start', 15) + label(517, 498, `${scale} m`, ink, 'middle', 15);
}

function car(px, py, s, color, withArrows) {
  const heading = -s.heading * 180 / Math.PI;
  const wheels = [['linksvoor', 11, -9], ['rechtsvoor', 11, 9], ['linksachter', -12, -9], ['rechtsachter', -12, 9]];
  return rotate(heading, px, py, box(px - 21, py - 8, 41, 16, color, 5) +
    box(px - 7, py - 6, 14, 12, slate, 4) + wheels.map(([id, dx, dy]) =>
      rotate(id.endsWith('voor') ? -s.angle * 180 / Math.PI : 0, px + dx, py + dy,
        box(px + dx - 4, py + dy - 2.5, 8, 5, s.wheel === id ? red : ink, 1))).join('') +
    (s.wheel ? circle(px + (s.wheel.endsWith('voor') ? 11 : -12), py + (s.wheel.startsWith('links') ? -9 : 9), 6, 'none', red, 2.5) : '')) +
    (withArrows ? arrow(px, py, 48 * Math.cos(s.heading + s.angle), -48 * Math.sin(s.heading + s.angle), blue, true) +
      arrow(px, py, 35 * Math.cos(s.actualDirection), -35 * Math.sin(s.actualDirection), green) : '');
}

function esp(s, view) {
  const mapX = x => 49 + (x - view.minX) * view.scale;
  const mapY = y => 46 + (view.maxY - y) * view.scale;
  const trail = (frames, x, y, color, width, dashed = false) =>
    `<polyline points="${frames.filter((_, i) => i % 4 === 0 || i === frames.length - 1).map(p =>
      `${f(mapX(x(p)))},${f(mapY(y(p)))}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''}/>`;
  return box(4, 4, 552, 244, '#f3f6fb', 8) +
    trail(view.frames, p => p.on.refX, p => p.on.refY, blue, 2, true) +
    trail(view.frames.slice(0, view.index + 1), p => p.off.x, p => p.off.y, orange, 2) +
    trail(view.frames.slice(0, view.index + 1), p => p.on.x, p => p.on.y, green, 3) +
    car(mapX(s.off.x), mapY(s.off.y), s.off, cream, false) +
    car(mapX(s.on.x), mapY(s.on.y), s.on, steel, true) +
    label(12, 271, '— Werkelijk (met ESP)', green) + label(207, 271, '— Zonder ESP', orange) +
    label(345, 271, '– – Gewenst spoor', blue);
}

// Stuurhoek van een wiel bij een verschoven tandheugel: de spoorstang houdt zijn lengte.
export function wielhoek(shift, kant) {
  const cx = kant * 218.5, inner = kant * 130 + shift, rust = Math.hypot(218.5 - 130, 4);
  const afstand = h => {
    const [ax, ay] = [0, -36], x = cx + ax * Math.cos(h) - ay * Math.sin(h), y = 40 + ax * Math.sin(h) + ay * Math.cos(h);
    return { x, y, fout: Math.hypot(x - inner, y) - rust };
  };
  let laag = -0.9, hoog = 0.9;
  const teken = Math.sign(afstand(hoog).fout);
  for (let i = 0; i < 40; i++) { const m = (laag + hoog) / 2; if (Math.sign(afstand(m).fout) === teken) hoog = m; else laag = m; }
  return { hoek: (laag + hoog) / 2, ...afstand((laag + hoog) / 2) };
}
function steering(s) {
  // Bovenaanzicht, voorkant van de auto boven. Het rondsel rolt aan de onderkant af op de tandheugel.
  const shift = s.position * 18, R = 17;
  const draai = shift / R * 180 / Math.PI;
  const x = 290 + shift;
  const press = s.help > 0 && s.type === 'hydraulisch';
  const power = s.help > 0 && s.type === 'elektrisch';
  // De klep zet druk op één kant van de zuiger; de andere kant loopt terug naar het voorraadvat.
  const hoog = press ? '#c65d21' : steel, laag = press ? blue : steel, [links, rechts] = s.position >= 0 ? [hoog, laag] : [laag, hoog];
  const schaal = krachtenschaal(s.help, 70);
  const wiel = kant => {
    const w = wielhoek(shift, kant), cx = 280.5 + kant * 218.5, graden = w.hoek * 180 / Math.PI;
    const top = [280.5 + w.x, 162 + w.y];
    return line(280.5 + kant * 130 + shift, 162, ...top, '#505d63', 5) +
      rotate(graden, cx, 202, line(cx, 202, cx, 166, slate, 8) + box(cx - 14, 167, 28, 70, material('rubber'))) +
      fastener(...top) + bellows(280.5 + kant * 118 + shift * .6, 162, 280.5 + kant * 134 + shift, 162);
  };
  return rotate(draai, 125, 68, circle(125, 68, 37, 'none', material('rubber'), 9) + circle(125, 68, 34, 'none', '#a8bbc6', 1.3) +
    line(94, 68, 156, 68, ink, 7) + line(125, 68, 125, 102, ink, 7) + circle(125, 68, 10, steel)) +
    poly('M148 95 L194 176', 'none', material('metal'), 8) + circle(170, 134, 6, material('cast')) +
    box(152 + shift, 152, 257, 17, material('metal')) +
    Array.from({ length: 25 }, (_, i) => box(156 + shift + i * 10, 168, 5, 5, material('silver'), 1)).join('') +
    wiel(-1) + wiel(1) +
    rotate(draai, 202, 190, circle(202, 190, 14, material('cast')) + Array.from({ length: 11 }, (_, i) => rotate(i * 360 / 11, 202, 190, box(200, 172, 4, 6, material('silver'), 1))).join('') + line(193, 186, 211, 194, ink, 4)) +
    (s.type === 'hydraulisch' ?
      box(224, 183, 142, 41, material('cast')) + box(225, 184, x - 225, 39, links) + box(x, 184, 365 - x, 39, rechts) +
      box(x - 4, 183, 8, 41, steel) + line(x, 201, 394 + shift, 201, ink, 6) + line(394 + shift, 203, 394 + shift, 166, ink, 6) +
      poly('M249 225 V255 H397 V238', 'none', links, 4) + poly('M343 225 V246 H384 V238', 'none', rechts, 4) +
      box(378, 212, 72, 26, cream) + label(414, 231, 'Klep', ink, 'middle') +
      poly('M450 230 H470 V240', 'none', hoog, 4) + poly('M450 218 H520 V234', 'none', laag, 4) + poly('M481 251 H498', 'none', laag, 4) +
      box(498, 232, 44, 34, '#fff') + `<rect x="500" y="246" width="40" height="18" fill="${blue}" opacity=".55"/>` + label(520, 262, 'vat', ink, 'middle', 14) +
      circle(470, 251, 11, slate) + poly('M464 256 L470 245 L476 256 Z', blue) +
      label(511, 276, 'Pomp', blue, 'end', 16) + label(250, 278, 'Hydraulische cilinder', ink, 'middle') :
      s.type === 'elektrisch' ? box(257, 194, 106, 43, power ? cream : slate) +
        label(310, 219, 'Hulpmotor', ink, 'middle') +
        rotate(shift / 13 * 180 / Math.PI, 296, 181, circle(296, 181, 13, steel) + line(288, 185, 304, 177, ink, 3)) +
        box(139, 112, 48, 21, cream) + poly('M187 122 H369 M424 149 V214 H364', 'none', power ? blue : steel, 3) +
        label(196, 114, 'Koppelsensor', blue) + box(369, 122, 79, 27, power ? cream : slate) + label(408, 141, 'Regelaar', blue, 'middle') :
        label(300, 240, 'Handkracht via stuurkolom', ink, 'middle')) +
    (s.help > 0 ? arrow(292, 133, Math.sign(s.position) * schaal.lengte(s.help), 0, orange) + schaal.lijntje(430, 24) : '') +
    callout(21, 27, 'Stuurwiel', 106, 38) + callout(281, 50, 'Tandheugel', 346 + shift, 157) +
    punt('Rondsel', 202, 190) + punt('Spoorstang', 114 + shift, 164) + punt('Wiel', 62, 230);
}

/** Vergrote doorsnede van de schokdemper: de zuiger duwt olie door kleine openingen. Sneller bewegen kost meer kracht. */
function demperDoorsnede(s) {
  const rel = clamp((s.wheel - s.body) * 620, -26, 26), v = (s.wheelV ?? 0) - (s.bodyV ?? 0), y = 82 + rel * -1;
  // Beweegt het wiel naar de carrosserie toe, dan gaat de zuiger in de cilinder omlaag en stroomt de olie omhoog.
  const omhoog = v > 0, snel = clamp(Math.abs(v) * 26, 0, 22);
  const olie = [446, 466].map(x => [0, 1, 2].map(i => circle(x + 4, y + 16 - ((rel * -1.6 + i * 15 + 90) % 45), 2.3, '#8a5a12', '#8a5a12', .5)).join('')).join('');
  return box(402, 12, 150, 132, '#fbfaf5', 6) + label(477, 28, 'Schokdemper van binnen', ink, 'middle', 12.5) +
    box(434, 40, 46, 98, '#e8b84f', 4) + line(457, 34, 457, y, material('metal'), 8) +
    box(435, y - 6, 44, 12, material('cast'), 1) + box(446, y - 7, 7, 14, '#e8b84f', 0) + box(462, y - 7, 7, 14, '#e8b84f', 0) + olie +
    (snel > 2 ? [449.5, 465.5].map(x => arrow(x, y, 0, (omhoog ? -1 : 1) * (10 + snel), red)).join('') : '') +
    label(488, 72, 'zuiger met', ink, 'start', 12) + label(488, 86, 'openingen', ink, 'start', 12) + label(488, 122, 'olie', ink, 'start', 12);
}

function suspension(s) {
  const bodyY = 76 - clamp(s.body * 510, -70, 50);
  const wheelY = Math.max(bodyY + 68, 207 - clamp(s.wheel * 510, -39, 68));
  const groundY = 241 - clamp(s.road * 510, -43, 50);
  const shaftEnd = wheelY - 23;
  return poly(`M55 246 H101 Q150 246 252 ${groundY} Q297 ${groundY} 328 243 H510 V263 H55 Z`, material('ground')) +
    circle(256,wheelY,36,material('rubber')) + tread(256,wheelY,36) + circle(256, wheelY, 31, 'none', '#758592', 1.4) + circle(256, wheelY, 24, material('silver')) + circle(256, wheelY, 13, material('cast')) +
    poly(`M219 ${wheelY-3} L324 ${wheelY-3} L316 ${wheelY+8} H228 Z`,'#a4aeaf',ink,1.8) +
    fastener(220,wheelY) + fastener(321,wheelY) + fastener(256,wheelY,7) +
    box(168, bodyY - 26, 194, 45, material('silver')) + poly(`M173 ${bodyY-22}H357V${bodyY-13}H173Z`,'url(#auto-hatch)','none') +
    fastener(188,bodyY+9) + fastener(341,bodyY+9) +
    box(202,bodyY+15,37,8,'#929c9d',2) + box(308,bodyY+15,27,8,'#929c9d',2) + label(265, bodyY + 3, 'Carrosserie', ink, 'middle') +
    coil(220, bodyY + 19, wheelY, 13) +
    line(321, bodyY + 19, 321, wheelY, material('metal'), 7) +
    box(312, shaftEnd - 12, 18, 8, material('cast'), 2) +
    box(309, shaftEnd - 6, 24, wheelY - shaftEnd + 6, material('blue'), 4) +
    box(314,shaftEnd-4,9,wheelY-shaftEnd+2,'#d7e3de',1) +
    line(314,shaftEnd+12,323,shaftEnd+12,'#273b3b',2) + fastener(321,wheelY-2,4) +
    callout(33, 155, 'Veer', 210, (wheelY + bodyY + 19) / 2, green) +
    callout(381, 159, 'Schokdemper', 322, shaftEnd) +
    callout(394, 230, 'Wegprofiel', 321, 240) +
    punt('Carrosserie', 190, bodyY) + punt('Wiel met band', 256, wheelY + 30) +
    label(49, 281, 'Uitwijking schematisch uitvergroot', ink, 'start', 15) + demperDoorsnede(s);
}

function axle(s) {
  const cx = 280;
  const cy = 178 - s.body * 228;
  const px = v => cx + v * 228;
  const py = v => cy - v * 228;
  const side = (arm, sign) => {
    const { upper, lower, topPivot, lowPivot, camber } = arm;
    const ax = px(sign * (lower.x + 0.065));
    const ay = py(lower.z + 0.083);
    return line(cx + sign * 94, py(topPivot.z), px(sign * topPivot.x), py(topPivot.z), ink, 5) +
      line(px(sign * topPivot.x), py(topPivot.z), px(sign * upper.x), py(upper.z), blue, 7) +
      line(px(sign * lowPivot.x), py(lowPivot.z), px(sign * lower.x), py(lower.z), green, 7) +
      line(px(sign * upper.x), py(upper.z), px(sign * lower.x), py(lower.z), ink, 6) +
      rotate(sign * camber * 180 / Math.PI, ax, ay, box(ax - 14, ay - 38, 28, 76, material('rubber'), 9) + box(ax - 7, ay - 25, 14, 50, material('silver'), 3) + circle(ax, ay, 4, steel, ink, 1.5)) +
      [upper, lower, topPivot, lowPivot].map(p => fastener(px(sign * p.x), py(p.z),5)).join('');
  };
  const road = (height, x) => box(x, 200 - height * 228, 95, 10, slate, 1);
  return line(25, 205, 535, 205, ink, 3) + road(s.leftRoad, 44) + road(s.rightRoad, 420) +
    rotate(-s.roll * 180 / Math.PI, cx, cy,
      box(168, cy - 83, 224, 23, material('silver')) + box(173, cy - 63, 24, 66, material('cast')) + box(363, cy - 63, 24, 66, material('cast')) +
      side(s.left, -1) + side(s.right, 1) +
      label(280, cy - 65, 'Carrosserie', ink, 'middle') +
      punt('Bovenste draagarm', (px(s.right.topPivot.x) + px(s.right.upper.x)) / 2, (py(s.right.topPivot.z) + py(s.right.upper.z)) / 2) +
      punt('Onderste draagarm', (px(-s.left.lowPivot.x) + px(-s.left.lower.x)) / 2, (py(s.left.lowPivot.z) + py(s.left.lower.z)) / 2) +
      punt('Fusee', (px(s.right.upper.x) + px(s.right.lower.x)) / 2, (py(s.right.upper.z) + py(s.right.lower.z)) / 2) +
      punt('Wiel', px(-(s.left.lower.x + 0.065)), py(s.left.lower.z + 0.083) + 30)) +
    (alsPunten ? '' : label(27, 249, '— Bovenste draagarm', blue) + label(281, 249, '— Onderste draagarm', green) +
    label(27, 276, 'Fusee tussen beide kogelgewrichten', ink));
}

// De auto van opzij (remmen, optrekken) of van achteren (bocht), met de krachten van de weg op de banden.
function gewicht(s) {
  const bocht = s.manoeuvre === 'bocht', weg = 172, k = krachtenschaal(s.mass * 9.81, 150), kn = v => `${(v / 1000).toLocaleString('nl-NL', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} kN`;
  const toon = opSchaal, band = (x, r, b) => bocht ? box(x - b / 2, weg - 2 * r, b, 2 * r, material('rubber'), 6)
    : circle(x, weg - r, r, material('rubber')) + rotate(s.x / 0.3 * 180 / Math.PI, x, weg - r, circle(x, weg - r, r * .62, material('silver'), ink, 1.6) + [0, 72, 144, 216, 288].map(a => rotate(a, x, weg - r, line(x, weg - r, x, weg - r * 1.55, '#6b7785', 3))).join(''));
  // Last omhoog naast het wiel, kracht van de weg langs het wegdek. Eén schaal voor alles.
  const last = (x, F, kant) => arrow(x, weg + 2, 0, -k.lengte(F), blue) + (toon ? label(x + kant * 7, weg - k.lengte(F) - 5, kn(F), blue, 'middle', 15) : '');
  const kracht = s.mass * (s.ax || s.ay);
  let beeld, punten;
  if (bocht) {
    const m = 92, cx = 200, l = cx - 0.77 * m, r = cx + 0.77 * m, zy = weg - s.height / 100 * m, kantel = s.tipping ? 5 : 0;
    const helling = s.lean * .42 * s.height / 55;
    beeld = rotate(kantel, r, weg, band(l, 27, 22) + band(r, 27, 22) + line(l, weg - 27, r, weg - 27, material('cast'), 7) +
      rotate(helling, cx, weg - 27, poly(`M${l - 14} ${weg - 24} V${weg - 78} Q${l - 10} ${weg - 88} ${l + 6} ${weg - 90} L${l + 24} ${weg - 134} H${r - 24} L${r - 6} ${weg - 90} Q${r + 10} ${weg - 88} ${r + 14} ${weg - 78} V${weg - 24} Z`, material('paint')) +
        poly(`M${l + 14} ${weg - 92} L${l + 30} ${weg - 126} H${r - 30} L${r - 14} ${weg - 92} Z`, '#dbe9f0', ink, 1.8) + box(l - 8, weg - 76, 22, 14, red, 3) + box(r - 14, weg - 76, 22, 14, red, 3) + box(cx - 24, weg - 60, 48, 15, '#f5d76b', 2) +
        circle(cx, zy, 7, '#fff') + poly(`M${cx} ${zy - 7}A7 7 0 0 1 ${cx + 7} ${zy}H${cx - 7}A7 7 0 0 0 ${cx} ${zy + 7}Z`, ink, ink, 1))) +
      last(l - 44, s.left, 0) + last(r + 44, s.right, 0) +
      (s.busy ? [[l, s.left], [r, s.right]].filter(([, F]) => F > 1).map(([x, F]) => arrow(x + 12, weg + 10, -k.lengte(kracht * F / (s.left + s.right)), 0, orange)).join('') : '');
    punten = [['Buitenste wiel', r, weg - 12], ['Binnenste wiel', l, weg - 12], ['Zwaartepunt', cx, zy]];
  } else {
    const m = 60, ax = 132, vx = ax + auto.wielbasis * m, zx = vx - auto.voor * m, zy = weg - s.height / 100 * m, duik = -Math.sign(s.manoeuvre === 'remmen' ? -1 : 1) * s.lean * .38 * s.height / 55;
    const rem = s.manoeuvre === 'remmen';
    beeld = band(ax, 20) + band(vx, 20) + rotate(duik, zx, weg - 20,
      poly(`M${ax - 48} ${weg - 18} V${weg - 54} Q${ax - 46} ${weg - 62} ${ax - 34} ${weg - 63} L${ax - 8} ${weg - 88} H${ax + 74} L${ax + 112} ${weg - 62} L${vx + 32} ${weg - 54} Q${vx + 46} ${weg - 50} ${vx + 46} ${weg - 36} V${weg - 18} H${vx + 25} A25 25 0 0 0 ${vx - 25} ${weg - 18} H${ax + 25} A25 25 0 0 0 ${ax - 25} ${weg - 18} Z`, material('paint')) +
      poly(`M${ax - 20} ${weg - 64} L${ax - 3} ${weg - 82} H${ax + 28} V${weg - 64} Z M${ax + 35} ${weg - 64} V${weg - 82} H${ax + 70} L${ax + 94} ${weg - 64} Z`, '#dbe9f0', ink, 1.8) +
      box(ax - 48, weg - 52, 8, 12, rem && s.busy ? '#ff5a4a' : '#8f2a22', 2) + box(vx + 36, weg - 48, 9, 10, '#f8e7a0', 2) +
      circle(zx, zy, 7, '#fff') + poly(`M${zx} ${zy - 7}A7 7 0 0 1 ${zx + 7} ${zy}H${zx - 7}A7 7 0 0 0 ${zx} ${zy + 7}Z`, ink, ink, 1)) +
      last(ax - 78, s.rear, 0) + last(vx + 68, s.front, 0) +
      (!s.busy ? '' : rem ? [[ax, s.rear], [vx, s.front]].map(([x, F]) => arrow(x, weg + 10, -k.lengte(kracht * F / (s.front + s.rear)), 0, orange)).join('') : arrow(vx, weg + 10, k.lengte(kracht), 0, orange));
    punten = [['Voorwiel', vx, weg - 20], ['Achterwiel', ax, weg - 20], ['Zwaartepunt', zx, zy]];
  }
  // Gripcirkel: de rand is de grens, de pijl is wat de banden nu leveren.
  const gx = 478, gy = 96, R = 50, deel = s.used / 100, vol = deel > .995;
  const cirkel = label(gx, 26, 'Gripcirkel', ink, 'middle') + circle(gx, gy, R, vol ? '#fbe4dc' : '#eef4f8', vol ? red : blue, 3) + line(gx - R, gy, gx + R, gy, steel, 1) + line(gx, gy - R, gx, gy + R, steel, 1) +
    label(gx, gy - R + 14, 'voor', ink, 'middle', 12) + label(gx, gy + R - 5, 'achter', ink, 'middle', 12) +
    (deel ? toon ? arrow(gx, gy, -Math.sign(s.ay) * R * deel, -Math.sign(s.ax) * R * deel, orange) : '' : circle(gx, gy, 3, ink)) + label(gx, gy + R + 20, vol ? (s.tipping ? 'wiel komt los' : 'alle grip op') : 'grip over', vol ? red : green, 'middle', 15);
  // Onder: de afstand vanaf het moment dat je het gevaar ziet.
  const totaal = s.reactionDistance + s.brakeDistance, stap = [5, 10, 20, 50, 100, 200, 500].find(n => totaal / n <= 5) ?? 1000, eind = Math.ceil(totaal / stap) * stap, px = v => 30 + v / eind * 500;
  const baan = s.manoeuvre !== 'remmen' || !toon ? '' : box(px(0), 222, px(s.reactionDistance) - px(0), 15, '#a9c9dc', 0) + box(px(s.reactionDistance), 222, px(totaal) - px(s.reactionDistance), 15, '#e9b48f', 0) +
    Array.from({ length: Math.round(eind / stap) + 1 }, (_, i) => line(px(i * stap), 238, px(i * stap), 244, ink, 1.5) + label(px(i * stap), 259, `${i * stap}${i * stap === eind ? ' m' : ''}`, ink, 'middle', 13)).join('') +
    poly(`M${f(px(s.x))} 221 l-7 -11 h14 Z`, ink) + box(30, 266, 12, 12, '#a9c9dc', 0) + label(48, 277, 'Reactieafstand', ink, 'start', 15) + box(176, 266, 12, 12, '#e9b48f', 0) + label(194, 277, 'Remweg', ink, 'start', 15);
  if (s.manoeuvre === 'remmen' && toon) punten.push(['Reactieafstand', px(s.reactionDistance / 2), 229], ['Remweg', px(s.reactionDistance + s.brakeDistance / 2), 229]);
  return line(12, weg + 2, 396, weg + 2, ink, 3) + beeld + (alsPunten ? '' : cirkel) + baan + k.lijntje(s.manoeuvre === 'remmen' ? 300 : 30, s.manoeuvre === 'remmen' ? 272 : 262) + punten.map(p => punt(...p)).join('');
}

/** Uitsnede van het beeld; ABS is hoger omdat het remcircuit eronder staat. */
export const viewBox = id => `0 0 560 ${id === 'abs' ? 506 : 286}`;

export function draw(id, frame, context) {
  alsPunten = Boolean(context?.punten);
  zonderStatus = Boolean(context?.zonderStatus);
  opSchaal = !context?.oefenen;
  try { return drawingDefs + tekening(id, frame, context); } finally { alsPunten = zonderStatus = false; }
}

function tekening(id, frame, context) {
  switch (id) {
    case 'schijfrem': return disc(frame);
    case 'trommelrem': return drum(frame);
    case 'abs': return abs(frame, context.distanceScale);
    case 'esp': return esp(frame, context);
    case 'sturen': return steering(frame);
    case 'vering': return suspension(frame);
    case 'ophanging': return axle(frame);
    case 'gewicht': return gewicht(frame);
  }
}

/** Aanklikbare onderdelen met hun plek in het beeld van dit moment: [{ naam, x, y }]. */
export function onderdelenOp(id, frame, context) {
  const lijst = [...draw(id, frame, { ...context, punten: true }).matchAll(/<g class="machine-label"><path d="M([-\d.]+) ([-\d.]+) .*?hidden">([^<]*)</g)]
    .map(([, x, y, naam]) => ({ naam, x: Number(x), y: Number(y) }));
  if (id !== 'esp') return lijst;
  const plek = s => ({ x: 49 + (s.x - context.minX) * context.scale, y: 46 + (context.maxY - s.y) * context.scale });
  return [{ naam: 'Auto met ESP', ...plek(frame.on) }, { naam: 'Auto zonder ESP', ...plek(frame.off) },
    { naam: 'Gewenst spoor', ...plek({ x: frame.on.refX, y: frame.on.refY }) }];
}
