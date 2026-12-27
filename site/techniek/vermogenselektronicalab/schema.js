import {format} from './scope.js';
import {OUTPUT_FILTER} from './model.js';

const path = (points, cls = 'wire') => `<path class="${cls}" d="M${points}"/>`;
const text = (x, y, label, cls = '') => `<text class="${cls}" x="${x}" y="${y}">${label}</text>`;
const point = (x, y) => `<circle class="node" cx="${x}" cy="${y}" r="3.5"/>`;
const circle = (x, y, r, cls = 'symbol') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const rect = (x, y, width, height, cls = 'symbol', rx = 0) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}"/>`;
const rotate = (art, x, y, angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle})">${art}</g>`;
const component = (art, x, y, angle, label, dx = 0, dy = -27) =>
  rotate(art, x, y, angle) + (label ? text(x + dx, y + dy, label) : '');

// SVG adaptation of Schakelingenlab rectSym, diodeSym and Capacitor.sym
// (bronnen/schakelingenlab/e_modules.js), with terminal spacing for these layouts.
const resistor = (x, y, angle, label, dx, dy) => component(rect(-21, -7, 42, 14), x, y, angle, label, dx, dy);
const diode = (x, y, angle, label, dx, dy) => component(
  `<path class="symbol" d="M-12,-11 L10,0 L-12,11 Z"/>` + path('10,-12 V12'),
  x, y, angle, label, dx, dy);
const capacitor = (x, y, label, dx = 26) => component(path('-13,-6 H13 M-13,6 H13'),
  x, y, 0, label, dx, 2);
const coil = (x, y, angle, label, dx, dy) => component(
  `<path class="coil" d="M-28,0 q7,-22 14,0 q7,-22 14,0 q7,-22 14,0 q7,-22 14,0"/>`,
  x, y, angle, label, dx, dy);
const sw = (x, y, angle, closed, label, dx, dy) => component(
  point(-17, 0) + point(17, 0) + path(closed ? '-17,0 H17' : '-17,0 L12,-15'),
  x, y, angle, label, dx, dy);
const source = (x, y, ac) => circle(x, y, 19) + (ac
  ? `<path class="wire" d="M${x - 11} ${y} q5,-12 11,0 t11,0"/>`
  : text(x, y - 3, '+') + text(x, y + 13, '−'));
const motor = (x, y) => circle(x, y, 26) + text(x, y + 6, 'M');
const flow = (points, reverse = false, secondary = false) =>
  `<path class="flow${reverse ? ' reverse' : ''}${secondary ? ' secondary' : ''}" d="M${points}"/>`;

const half = (f, p) => {
  const conduct = f.phase === 'conduct';
  return (
    path('72,107 V52 H241 M261,52 H425 V105 M425,147 V198 H72 V145') +
    source(72, 126, true) + diode(251, 52, p.direction < 0 ? 180 : 0, 'D1') +
    resistor(425, 126, 90, 'R', 32, 6) + text(72, 166, 'AC') +
    (conduct ? flow('72,105 V52 H425 V198 H72 V147', p.direction < 0) : '')
  );
};

function bridge(f, p, front = false) {
  const phase = front ? f.front : f.phase;
  const charge = phase === 'positive' || phase === 'negative';
  const hasCap = p.capacitance > 0;
  const capCurrent = front ? f.rectified - f.busCurrent : f.capacitor;
  const loadCurrent = front ? f.busCurrent : f.load;
  return (
    path('62,107 V45 H111 V114 H137 M62,145 V232 H306 V114 H273') +
    source(62, 126, true) + text(62, 168, 'AC') +
    path('137,114 L205,46 L273,114 L205,183 Z M205,46 V24 H445 V93 M205,183 V210 H298 Q306,192 314,210 H445 V135') +
    diode(172, 79, -45, 'D1', -21, -1) + diode(239, 79, -135, 'D2', 23, -2) +
    diode(239, 148, -45, 'D3', 26, 19) + diode(171, 148, -135, 'D4', -22, 23) +
    [ [137,114], [273,114], [205,46], [205,183], [205,210] ].map(([x,y]) => point(x,y)).join('') +
    (hasCap ? path('355,24 V108 M355,120 V210') + capacitor(355, 114, 'C') + point(355,24) + point(355,210) : '') +
    (front ? rect(410, 93, 70, 42, 'symbol', 6) + text(445,120,'DC/AC') : resistor(445,114,90,'R',31,7)) +
    (charge ? (phase === 'positive'
      ? flow('62,105 V45 H111 V114 H137 L205,46 V24 H355') + flow('355,210 H314 Q306,192 298,210 H205 V183 L273,114 H306 V232 H62 V147')
      : flow('62,145 V232 H306 V114 H273 L205,46 V24 H355') + flow('355,210 H314 Q306,192 298,210 H205 V183 L137,114 H111 V45 H62 V105')) : '') +
    (hasCap && Math.abs(capCurrent) > 1e-6
      ? flow('355,24 V106 M355,122 V210', capCurrent < 0, true) : '') +
    (Math.abs(loadCurrent) > 1e-6 ? flow('355,24 H445 V210 H355', loadCurrent < 0) : '')
  );
}

// The NPN terminal shape and emitter arrow follow Transistor.symbol in f_step3.js.
function transistor(f, p) {
  const npn = p.device === 'npn';
  return (
    path('65,107 V39 H340 V52 M340,94 V117 M340,161 V200 H65 V145 M130,124 H265 M130,145 V200') +
    source(65,126,false) +
    circle(130,124,18) + path('119,129 H125 V119 H135 V129 H141') +
    (npn ? path('265,124 H285 M285,108 V140 M285,115 L322,101 H340 V117 M285,133 L322,161 H340') +
      `<path class="node" d="M320,160 l-16,-4 l7,-10 Z"/>` +
      rect(182,117,43,14) + text(203,105,'1 kΩ') + text(272,112,'B') + text(357,110,'C') + text(355,168,'E')
      : path('265,124 H288 M288,107 V140 M305,105 V143 M305,105 H319 V117 H340 M305,143 H319 V161 H340 M309,124 H322 V161') +
        text(274,112,'G') + text(357,110,'D') + text(355,168,'S')) +
    resistor(340,73,90,'R',31,6) + text(130,101,'Sturing') +
    (f.current > 1e-7 ? flow(npn ? '65,105 V39 H340 V101 H322 L285,115 V133 L322,161 H340 V200 H65 V147'
      : '65,105 V39 H340 V117 H319 V105 H305 V143 H319 V161 H340 V200 H65 V147') : '') +
    (f.base > 1e-7 ? flow('147,124 H285', false, true) : '')
  );
}

function pwm(f) {
  return (
    path('64,105 V43 H174 M208,43 H325 V98 M325,152 V199 H64 V145 M418,113 V43 H325 M418,135 V199 H325') +
    source(64,125,false) + sw(191,43,0,f.phase === 'on','S') + motor(325,125) +
    diode(418,124,-90,'D',25,5) + point(325,43) + point(325,199) +
    (f.phase === 'on' ? flow('64,104 V43 H325 V199 H64 V146') :
      f.phase === 'flyback' ? flow('325,43 V199 H418 V43 H325', false, true) : '')
  );
}

function fullBridge(f) {
  const on = {forward: [true,false,false,true], reverse: [false,true,true,false],
    brake: [false,false,true,true]}[f.phase] ?? [];
  const returnLeft = f.phase === 'return' && f.current < 0;
  const returnRight = f.phase === 'return' && f.current > 0;
  const bridgePaths = {
    forward: '58,106 V30 H169 V124 H403 V218 H58 V144',
    reverse: '58,106 V30 H403 V124 H169 V218 H58 V144',
    brake: '169,124 H403 V218 H169 Z',
    return: returnRight ? '58,144 V218 H120 V124 H452 V30 H58 V106'
      : '58,144 V218 H452 V124 H120 V30 H58 V106'
  };
  return (
    path('58,106 V30 H403 M58,144 V218 H403 M169,30 V52 M169,86 V154 M169,188 V218 M403,30 V52 M403,86 V154 M403,188 V218 M169,124 H260 M312,124 H403') +
    source(58,125,false) + motor(286,124) +
    [169,403].map((x,i) => sw(x,69,90,on[i], 'S' + (i + 1), 27, -6) +
      sw(x,171,90,on[i+2], 'S' + (i + 3), 27, 8)).join('') +
    [ [120,169], [452,403] ].map(([x, near]) => path(`${near},30 H${x} V56 M${x},78 V124 H${near} M${x},124 V160 M${x},182 V218 H${near}`) +
      diode(x,67,-90) + diode(x,171,-90)).join('') +
    [[169,30],[169,124],[169,218],[403,30],[403,124],[403,218],[120,124],[452,124]].map(([x,y]) => point(x,y)).join('') +
    text(237,114,'A') + text(335,114,'B') +
    (Math.abs(f.current) > 1e-8 ? flow(bridgePaths[f.phase],
      !returnLeft && !returnRight && (f.phase === 'reverse' ? f.current > 0 : f.current < 0), f.phase === 'return') : '')
  );
}

function rectifierVariant(f, p) {
  const three = p.topology === 'three';
  const lines = three ? [71, 121, 171] : [76, 174];
  const conducting = f.charging > 1e-8;
  const top = 27, bottom = 219;
  const legs = lines.map((y,i) => {
    const x = 181 + i * 57;
    const lead = `90,${y} H${x}`;
    const upper = `${x},${y} V${top}`;
    return path(lead) + point(x,y) + path(`${x},${y} V${(y+top)/2+11} M${x},${(y+top)/2-11} V${top}`) +
      diode(x,(y+top)/2,-90) + point(x,top) +
      (three ? path(`${x},${y} V${(y+bottom)/2-11} M${x},${(y+bottom)/2+11} V${bottom}`) +
        diode(x,(y+bottom)/2,-90) + point(x,bottom) : '') +
      (conducting && i === f.high ? flow(lead) + flow(upper) : '') +
      (three && conducting && i === f.low ? flow(`${x},${bottom} V${y} H90`,false,true) : '') +
      text(111,y-10,three ? ['L1','L2','L3'][i] : ['A','B'][i]);
  }).join('');
  const left = three
    ? path('38,71 V171') + point(38,121) + lines.map(y =>
      path(`38,${y} H45 M83,${y} H90`) + source(64,y,true)).join('') +
      (conducting ? flow(`90,${lines[f.low]} H38 V${lines[f.high]} H90`,false,true) : '')
    : path('90,76 H63 V81 M63,119 V131 M63,169 V174 H90 M63,125 H32 V219 H181') +
      source(63,100,true) + source(63,150,true) + point(63,125) + text(80,244,'Middenaftakking') +
      (conducting ? flow(`181,219 H32 V125 H63 V${lines[f.high]} H90`,false,true) : '');
  const capacitorLeg = '365,27 V118 M365,130 V219';
  return left + legs + path('181,27 H446 M181,219 H446 M446,27 V103 M446,145 V219') +
    resistor(446,124,90,'R',27,5) +
    (p.capacitance ? path(capacitorLeg) + capacitor(365,124,'C') +
      point(365,top) + point(365,bottom) +
      (Math.abs(f.capacitor) > 1e-8 ? flow(capacitorLeg,f.capacitor < 0,true) : '') : '') +
    (f.load > 1e-8 ? flow('446,27 V219') : '') +
    (conducting ? flow(`${181 + f.high * 57},27 H446`) +
      flow(`446,219 H${three ? 181 + f.low * 57 : 181}`,false,true) : '') +
    text(478,44,'+') + text(478,216,'−');
}

function buckBoost(f, p) {
  const invert = p.topology === 'inverting';
  const store = f.phase === 'store';
  const transfer = f.phase === 'transfer';
  if (invert) {
    return path('52,106 V48 H112 M146,48 H190 V95 M190,151 V191 H52 V144 M190,48 H240 M262,48 H438 V103 M438,145 V191 H190 M358,48 V118 M358,130 V191') +
      source(52,125,false) + sw(129,48,0,store,'S') + coil(190,123,90,'L',-28,0) +
      diode(251,48,180,'D') + capacitor(358,124,'C') + resistor(438,124,90,'R',26,5) +
      [[190,48],[190,191],[358,48],[358,191]].map(([x,y]) => point(x,y)).join('') +
      text(438,30,'− uitgang') + text(438,218,'+ gemeen') +
      (store ? flow('52,106 V48 H190 V191 H52 V144') :
        transfer ? flow('358,48 H190 V191 H358') : '') +
      (f.output < 0 ? flow('358,191 H438 V48 H358',false,true) : '') +
      (Math.abs(f.capacitor) > 1e-6 ? flow('358,191 V130 M358,118 V48',f.capacitor < 0,true) : '');
  }
  return path('52,105 V35 H144 V48 M144,82 V151 M144,185 V208 H52 V143 M144,208 H444 M144,114 H206 M262,114 H317 M317,114 V82 M317,48 V35 H444 V103 M317,114 V151 M317,185 V208 M444,145 V208 M381,35 V118 M381,130 V208') +
    source(52,124,false) + sw(144,65,90,store,'S1',-29,3) + sw(144,168,90,transfer,'S2',-29,3) +
    sw(317,65,90,transfer,'S3',-29,3) + sw(317,168,90,store,'S4',-29,3) +
    coil(234,114,0,'L') + capacitor(381,124,'C') + resistor(444,124,90,'R',25,5) +
    [[144,114],[317,114],[144,208],[317,208],[381,35],[381,208]].map(([x,y]) => point(x,y)).join('') +
    (store ? flow('52,105 V35 H144 V114 H317 V208 H52 V143') :
      transfer ? flow('144,208 V114 H317 V35 H381') : '') +
    (f.output > 0 ? flow('381,35 H444 V208 H381',false,true) : '') +
    (Math.abs(f.capacitor) > 1e-6 ? flow('381,35 V118 M381,130 V208',f.capacitor < 0,true) : '');
}

function converter(f, p) {
  if (p.topology === 'inverting' || p.topology === 'noninverting') return buckBoost(f,p);
  const boost = p.topology === 'boost';
  const store = f.phase === 'store';
  const transfer = f.phase === 'transfer';
  const top = boost ? path('59,106 V42 H122 M178,42 H292 M314,42 H442')
    : path('59,106 V42 H122 M156,42 H201 M257,42 H442');
  const middle = boost ? path('226,42 V111 M226,145 V199') : path('175,42 V113 M175,135 V199');
  const inputPath = boost ? '59,106 V42 H226 V199 H59 V144' : '59,106 V42 H442 V199 H59 V144';
  const transferPath = boost ? '59,106 V42 H442 V199 H59 V144' : '175,199 V42 H442 V199 H175';
  const c = 352;
  return (
    top + middle + path(`59,144 V199 H442 M${c},42 V118 M${c},130 V199 M442,42 V103 M442,145 V199`) +
    source(59,125,false) +
    (boost ? coil(150,42,0,'L') + sw(226,128,90,store,'S',-33,6) + diode(304,42,0,'D')
      : sw(139,42,0,store,'S') + diode(175,124,-90,'D',-26,3) + coil(229,42,0,'L')) +
    capacitor(c,124,'C') + resistor(442,124,90,'R',30,6) +
    point(boost ? 226 : 175,42) + point(boost ? 226 : 175,199) + point(c,42) + point(c,199) +
    (store ? flow(inputPath) : transfer ? flow(transferPath) : '') +
    (Math.abs(f.capacitor) > 1e-6 ? flow(`${c},42 V116 M${c},132 V199`, f.capacitor < 0, true) : '') +
    (store && boost || f.phase === 'idle' ? flow(`${c},42 H442 V199 H${c}`, false, true) : '')
  );
}

function inverter(f) {
  const leg = [155,253,351];
  const yOut = [163,182,201];
  return (
    path('62,84 V25 H351 M62,96 V141 H351') + capacitor(62,90,'C',-24) +
    text(94,24,'+') + text(92,152,'−') +
    leg.map((x, i) => {
      const high = f.upper[i] === 1;
      const polarity = [f.a, f.b, f.c][i];
      const y = yOut[i];
      return path(`${x},25 V41 M${x},75 V96 M${x},130 V141 M${x},86 H${x + 35} V${y} H${x + 42} M${x + 98},${y} H468`) +
        sw(x,58,90,high,'S' + (i * 2 + 1),23,-5) + sw(x,113,90,!high,'S' + (i * 2 + 2),23,7) +
        point(x,25) + point(x,141) + point(x,86) +
        coil(x + 70,y,0,['U','V','W'][i],0,-16) +
        (Math.abs(polarity) > 1e-6 ? flow(`${x},${high ? 25 : 141} V86 H${x + 35} V${y} H468`, polarity < 0, !high) : '');
    }).join('') +
    path('468,163 V201') + point(468,182)
  );
}

export function schematic(id, f, p, stage) {
  switch (id) {
    case 'diode': return half(f,p);
    case 'brug': return p.topology && p.topology !== 'bridge' ? rectifierVariant(f,p) : bridge(f,p);
    case 'schakelaar': return transistor(f,p);
    case 'pwm': return pwm(f);
    case 'h-brug': return fullBridge(f);
    case 'converters': return converter(f,p);
    case 'aanloop': return starter(f);
    case 'gatelading': return gateSchema(f,p);
    case 'frequentieregelaar': return stage === 'front' ? bridge(f,p,true)
      : stage === 'filter' ? uitgangsfilter(f) : inverter(f);
  }
  return '';
}

const layer = (x, y, w, h, style, label, yLabel) =>
  rect(x,y,w,h,style,4) + (label ? text(x + w / 2, yLabel ?? y + h / 2 + 5, label) : '');
const arrow = (x1,y1,x2,y2,style) =>
  `<path class="${style}" d="M${x1},${y1} L${x2},${y2}" marker-end="url(#section-arrow)"/>`;
const sectionDefs = `<defs>
  <linearGradient id="frame" x2="0" y2="1"><stop stop-color="#f8fbff"/><stop offset="1" stop-color="#dae5ee"/></linearGradient>
  <linearGradient id="copper" x2="0" y2="1"><stop stop-color="#fff0d4"/><stop offset="1" stop-color="#e8a56c"/></linearGradient>
  <marker id="section-arrow" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto" viewBox="0 0 8 8">
    <path d="M0 0 L8 4 L0 8 Z" fill="context-stroke"/>
  </marker>
</defs>`;

// De verarmingslaag wordt breder als de sperspanning stijgt (ongeveer met de wortel) en smal als de diode geleidt. Niet op schaal.
export function depletionWidth(f, max = 12) {
  if (f.phase === 'conduct') return 16;
  if (f.junction === undefined) return 45;
  return f.junction >= 0 ? 45 - 29 * Math.min(1, f.junction / 0.7) : 45 + 65 * Math.sqrt(Math.min(1, -f.junction / max));
}
// Vrije ladingdragers: gaten (open) in P, elektronen (gevuld) in N. In de verarmingslaag zitten ze niet.
const carriers = (kind, from, to, count, y = 100) => Array.from({length: count}, (_, i) => {
  const kolom = Math.floor(i / 2), n = Math.ceil(count / 2), x = from + 5 + (to - from - 10) * (kolom + (i % 2 ? .75 : .25)) / n;
  return `<circle class="${kind}" cx="${x}" cy="${y + (i % 2 ? 8 : 0)}" r="3.4"/>`;
}).join('');
const carrierKey = y => `<circle class="hole" cx="160" cy="${y - 5}" r="4"/><circle class="electron" cx="262" cy="${y - 5}" r="4"/>` + text(196,y,'gaten') + text(324,y,'elektronen');

function junction(f, p) {
  const size = depletionWidth(f, p.voltage);
  const parts = layer(77,70,346,104,'frame') +
    layer(100,91,150,62,'p-type','P · anode',60) + layer(250,91,150,62,'n-type','N · kathode',60) +
    layer(250 - size / 2,91,size,62,'depletion') + carriers('hole', 104, 246 - size / 2, 12) + carriers('electron', 254 + size / 2, 396, 12) + layer(63,108,38,27,'metal') + layer(400,108,38,27,'metal') +
    path('250,153 V190') + text(250,213,'Verarmingslaag');
  return (p.direction < 0 ? `<g transform="translate(500 0) scale(-1 1)">${parts.replace(/<text[^>]*>[^<]*<\/text>/g,'')}</g>` +
    text(175,60,'N · kathode') + text(325,60,'P · anode') + text(250,213,'Verarmingslaag') : parts) + carrierKey(236) +
    (f.phase === 'conduct' ? flow('65,142 H434', p.direction < 0) : '');
}

function plates(voltage, capacitorCurrent, maxVoltage) {
  const count = Math.min(7, Math.round(7 * Math.abs(voltage) / maxVoltage));
  const positiveTop = voltage >= 0;
  return layer(127,53,246,141,'frame') + layer(147,75,206,20,'copper') + layer(147,96,206,53,'insulator') +
    layer(147,150,206,20,'metal') + path('250,52 V75 M250,170 V193') + text(250,130,'Isolerende laag') +
    text(250,39,positiveTop ? 'Positieve plaat' : 'Negatieve plaat') +
    text(250,221,positiveTop ? 'Negatieve plaat' : 'Positieve plaat') +
    Array.from({length: count}, (_, i) => text(161 + 29 * i,90,positiveTop ? '+' : '−') +
      text(161 + 29 * i,165,positiveTop ? '−' : '+')).join('') +
    (Math.abs(capacitorCurrent) > 1e-6
      ? flow('250,49 V75 M250,171 V198', capacitorCurrent < 0) : '');
}

function silicon(f, p) {
  const frame = layer(87,58,326,141,'frame');
  const mos = p.device === 'mos';
  if (mos) {
    return frame + layer(108,105,284,70,'p-type','P-substraat',170) +
      layer(112,105,76,25,'n-type','N+') + layer(312,105,76,25,'n-type','N+') +
      layer(182,93,136,10,'insulator') + layer(192,75,116,17,'metal') +
      path('250,75 V52 M150,104 V72 M350,104 V72') + [[113,136],[164,187],[313,336],[364,387]].map(([a,b]) => carriers('electron',a,b,3,113)).join('') + carriers('hole',114,386,16,140) + carrierKey(245) +
      text(150,45,'Source') + text(250,45,'Gate') + text(350,45,'Drain') +
      (f.current ? layer(187,105,126,15,'channel') + flow('350,72 V114 H150 V72') : '') +
      text(250,224,'Geïsoleerde gate en N-kanaal');
  }
  return frame + layer(113,81,75,81,'n-type','N') + layer(188,81,65,81,'p-type','P') +
    layer(253,81,134,81,'n-type','N') + path('150,81 V55 M220,162 V183 M325,81 V55') + carriers('electron',115,186,8,92) + carriers('hole',190,251,6,92) + carriers('electron',255,385,12,92) + (f.current ? carriers('electron',190,251,4,146) : '') + carrierKey(245) +
    text(150,45,'Emitter') + text(220,222,'Basis') + text(325,45,'Collector') +
    (f.current ? flow('325,56 V132 H150 V56') + flow('220,183 V132 H150', false, true) : '');
}

// Gelijkstroommotor van voren. Boven een noordpool, onder een zuidpool: het veld wijst omlaag. De commutator houdt de stroom
// onder elke pool gelijk gericht. F = I × B: stroom naar je toe onder de noordpool geeft een kracht naar rechts.
function dcRotor(angle, speed, current) {
  const loopt = Math.abs(current) > 0.02, zin = Math.sign(current), L = loopt ? 14 + Math.min(34, 18 * Math.sqrt(Math.abs(current))) : 0;
  const draden = Array.from({length: 8}, (_, i) => {
    const a = angle + i * Math.PI / 4, x = 250 + 37 * Math.cos(a), y = 121 + 37 * Math.sin(a), boven = -Math.sin(a);
    const uit = loopt && Math.abs(boven) > .2 ? zin * Math.sign(boven) : 0;
    return `<circle cx="${x}" cy="${y}" r="8" fill="#fff4ea" stroke="#a7541e" stroke-width="2.5"/>` + (uit > 0 ? `<circle cx="${x}" cy="${y}" r="3" fill="#7c2d12"/>`
      : uit < 0 ? `<path d="M${x - 3.5} ${y - 3.5}l7 7m0 -7l-7 7" stroke="#7c2d12" stroke-width="2"/>` : '');
  }).join('');
  const kracht = (y, r) => loopt ? `<path d="M250 ${y}H${250 + r * L}m${-9 * r} -6l${9 * r} 6l${-9 * r} 6" fill="none" stroke="#1d4f9e" stroke-width="4"/>` : '';
  return circle(250,121,91,'frame') + circle(250,121,72,'rotor-gap') +
    '<path d="M199 70A72 72 0 0 1 301 70L286 85A51 51 0 0 0 214 85Z" fill="#c23b33"/><path d="M199 172A72 72 0 0 0 301 172L286 157A51 51 0 0 1 214 157Z" fill="#2e7d4f"/>' +
    '<text x="250" y="66" fill="#fff" style="fill:#fff">N</text><text x="250" y="187" fill="#fff" style="fill:#fff">Z</text>' +
    circle(250,121,48,'metal') + rotate(circle(0,0,17,'symbol') + path('0,0 V-15'),250,121,angle * 180 / Math.PI) + draden + kracht(108, zin) + kracht(134, -zin) +
    text(250,233, loopt ? '● stroom naar je toe · × van je af' : 'Geen stroom: geen kracht') +
    `<text x="352" y="70" style="text-anchor:start;fill:#1d4f9e">${loopt ? 'Kracht' : ''}</text>` +
    (loopt && speed && Math.sign(speed) !== zin ? `<text x="352" y="92" style="text-anchor:start">remt de rotor</text>` : '') +
    (speed ? `<path class="field-arrow" d="M${speed > 0 ? '346,100 Q362,125 340,160' : '340,160 Q362,125 346,100'}" marker-end="url(#section-arrow)"/>` : '');
}

function rotor(angle, rotating, fieldAngle, modelRotor = true) {
  const field = fieldAngle !== undefined;
  const a = angle * 180 / Math.PI;
  const stator = circle(250,121,91,'frame') + circle(250,121,65,'rotor-gap') +
    Array.from({length: field ? 6 : 2}, (_, i) => rotate(layer(-31,-83,62,20,i % 2 ? 'n-type' : 'p-type'),
      250,121,i * (field ? 60 : 180))).join('');
  const hub = rotate(circle(0,0,35,'metal') + rect(-31,-11,62,22,'copper',6) +
    path('-22,0 H22') + circle(0,0,8,'symbol'),250,121,a);
  const indicator = field ? rotate(arrow(-58,0,58,0,'field-arrow'),250,121,fieldAngle * 180 / Math.PI) : '';
  const label = modelRotor ? field ? 'Draaiveld (pijl) · rotor (koperstaven)' : 'Stator en rotor'
    : 'Draaiveld van de drie spoelen';
  return stator + (modelRotor ? hub : '') + indicator + text(250,233,label) +
    (rotating && !field ? `<path class="field-arrow" d="M${rotating > 0 ? '332,90 Q361,121 331,155' : '331,155 Q361,121 332,90'}" marker-end="url(#section-arrow)"/>` : '');
}

function winding(f) {
  const energyScale = Math.min(1, Math.sqrt(f.energy) / 3);
  return layer(104,40,292,158,'frame') + layer(129,72,242,94,'metal') + layer(151,91,198,54,'paper') +
    // De flux loopt door het ijzer rond; de wikkeling zit om het bovenste been.
    (f.current > 1e-8 ? `<path class="flux" style="opacity:${0.35 + energyScale * 0.65}" d="M250,155 H352 Q360,155 360,147 V89 Q360,81 352,81 H148 Q140,81 140,89 V147 Q140,155 148,155 H240" marker-end="url(#section-arrow)"/>` : '') +
    path('177,64 V48 M323,64 V48') +
    Array.from({length: 8}, (_, i) => rect(171 + i * 21,63,12,37,'copper',5)).join('') +
    text(250,224,'Kern · koperwikkeling · magnetisch veld');
}

export function crossSection(id, f, p, stage, visualAngle, converterPart) {
  const parts = {
    diode: () => junction(f,p),
    brug: () => p.capacitance ? plates(Math.abs(f.output), f.capacitor, p.voltage) :
      junction({phase: f.charging ? 'conduct' : 'threshold'}, {direction: 1, voltage: p.voltage}),
    schakelaar: () => silicon(f,p),
    pwm: () => dcRotor(visualAngle, f.speed, f.current),
    'h-brug': () => dcRotor(visualAngle, f.speed, f.current),
    converters: () => converterPart === 'spoel' ? winding(f)
      : plates(f.output, p.topology === 'inverting' ? -f.capacitor : f.capacitor, p.topology === 'buck' ? p.voltage : p.voltage / (1 - p.duty / 100)),
    frequentieregelaar: () => stage === 'front'
      ? plates(f.bus, f.rectified - f.busCurrent, p.voltage)
      : stage === 'filter' ? plates(f.filtered, f.filterCurrent, p.voltage)
        : rotor(-f.rotorAngle, f.speed, -f.angle, p.machine === 'motor'),
    aanloop: () => converterPart === 'aanloopmotor'
      ? rotor(f.angle, f.speed, f.phase === 'star' || f.phase === 'delta' ? f.t * Math.PI * 50 : undefined)
      : converterPart === 'stuurrelais' ? stuurrelais(f) : contactor(f),
    gatelading: () => gateDetail(f,p)
  };
  return sectionDefs + parts[id]();
}

function starter(f) {
  const terminals = [115,235,355];
  return terminals.map((cx,i) => {
    const starX = cx - 27;
    const deltaX = cx + 28;
    const next = terminals[(i + 1) % 3] + 17;
    const level = 190 + i * 13;
    const upper = `${cx},26 V48 M${cx},82 V109`;
    const starTop = `${cx},171 H${starX} V181`;
    const starBottom = `${starX},215 V229`;
    const deltaIn = `${cx},171 H${deltaX} V${level}`;
    const deltaOut = `${deltaX+34},${level} H${next} V100 H${terminals[(i+1)%3]}`;
    const forward = Math.sin(2 * Math.PI * 50 * f.t - 2 * Math.PI * i / 3) >= 0;
    return path(upper) + sw(cx,65,90,f.gesloten[0],'K1',23,4) +
      path(`${cx},109 V111 M${cx},167 V171`) + coil(cx,139,90,'') +
      text(cx,18,'L'+(i+1)) + text(cx-28,113,['U1','V1','W1'][i]) +
      text(cx-28,164,['U2','V2','W2'][i]) + point(cx,100) + point(cx,171) +
      path(starTop) + sw(starX,198,90,f.gesloten[1],'') + path(starBottom) + point(starX,229) +
      path(deltaIn) + sw(deltaX+17,level,0,f.gesloten[2],'') + path(deltaOut) +
      (f.phase === 'star' || f.phase === 'delta' ? flow(`${cx},26 V171`,!forward) : '') +
      (f.phase === 'star' ? flow(`${starTop} V229`,!forward) : '') +
      (f.phase === 'delta' ? flow(`${deltaIn} H${deltaX+34}`,!forward) + flow(deltaOut,!forward) : '');
  }).join('') + path('88,229 H328') + text(56,231,'K★') + text(445,216,'KΔ');
}

function stuurrelais(f) {
  const coilLoop = '56,100 V66 H186 V190 H56 V138';
  const pivot = [329,137];
  const tip = [379,168 - 59 * f.relayTravel];
  const on = f.stuur;
  const rest = f.relayTravel <= 0.04;
  const active = '379,109 H421 V131 M421,169 V190';
  return rect(19,28,193,204,'frame',9) + text(115,50,'Spoelkring') +
    path('56,100 V66 H186 V100 M186,156 V190 H56 V138') +
    source(56,119,false) + coil(186,128,90,'') +
    (f.relayCoil ? flow(coilLoop,false,true) : '') +
    rect(236,28,243,204,'frame',9) + text(357,51,'Gescheiden stuurkring') +
    path('421,190 V207 H265 V200 M265,144 V137 H329') +
    path(active) + coil(265,172,90,'K1',26,5) + source(421,150,false) +
    path('379,168 H438') + point(...pivot) + point(379,109) + point(379,168) +
    path(`${pivot.join(',')} L${tip.join(',')}`) +
    (on ? flow('421,169 V207 H265 V137 H329 L379,109 H421 V131',false,true) : '') +
    text(408,99,'NO → K1') + text(409,187,rest ? 'NC dicht' : 'NC open') +
    text(250,246,on ? 'Relais aangetrokken' : 'Relais niet aangetrokken');
}

function contactor(f) {
  return f.ankers.map((travel,i) => {
    const x = 12 + i * 161;
    const y = 116 + 19 * travel;
    const spring = Array.from({length: 7}, (_,j) => `L${x+84+(j % 2 ? 5 : -5)},${75 + (y-78) * j / 6}`).join(' ');
    const terminals = [31,76,121].map(offset => {
      const px = x + offset;
      return path(`${px-13},200 V137 H${px-7} M${px+13},200 V137 H${px+7}`) +
        circle(px-8,137,3,'node') + circle(px+8,137,3,'node') +
        rect(px-11,y-3,22,6,'copper',2) +
        (f.gesloten[i] && f.current ? flow(`${px-13},200 V137 H${px+13} V200`) : '');
    }).join('');
    const stuur = `${x+26},61 H${x+127}`;
    return rect(x,29,150,178,'frame',8) + rect(x+45,48,63,29,'metal',3) +
      rect(x+54,52,45,21,'copper',4) + path(stuur) + path(`${x+26},61 V43 H${x+60} M${x+94},43 H${x+127} V61`) +
      sw(x+77,43,0,f.spoelen[i],'') + (f.spoelen[i] ? flow(stuur,false,true) : '') +
      path(`${x+84},74 ${spring}`) + rect(x+13,y-12,125,7,'metal',2) + terminals +
      text(x+75,23,['K1 · lijn','K★ · ster','KΔ · driehoek'][i]) +
      text(x+75,227,f.gesloten[i] ? 'Contact dicht' : 'Contact open');
  }).join('');
}

function gateSchema(f,p) {
  const gatePath = '52,141 V103 H231';
  const diodeAmps = f.current < p.current;
  return path('52,141 V103 H155 M205,103 H231 M52,179 V205 H340 M283,205 V148 M283,106 V90 M283,34 V23 H389 V61 M389,83 V96 H283 M389,23 H450 V95 M450,133 V205 H340') + source(450,114,false) +
    source(52,160,false) + resistor(180,103,0,'Rg') + coil(283,62,90,'L',-26,1) +
    diode(389,72,-90,'D',25,6) + rect(231,104,104,44,'symbol',4) + text(283,132,'MOSFET') +
    point(283,96) + point(283,205) + text(342,19,'+ bus') +
    (f.phase !== 'on' ? flow(gatePath,['release','millerOff','off'].includes(f.phase),true) : '') +
    (f.current > 0 ? flow('450,95 V23 H283 V205 H450 V133') : '') +
    (diodeAmps ? flow('283,96 H389 V23 H283 V96',false,true) : '');
}

function gateDetail(f,p) {
  const gate = layer(91,48,102,19,'metal') + layer(91,67,102,8,'insulator') +
    layer(49,75,187,86,'p-type') + layer(56,76,37,29,'n-type') + layer(193,76,37,29,'n-type');
  const marks = Array.from({length:Math.round(f.charge / 4)}, (_,i) => text(99+i*9,63,'+')).join('');
  const progress = (f.t / (p.gateR * 18e-9)) % 1;
  const heat = f.rejected > 0 ? [320,380,440].map(x =>
    arrow(x,104,x,66,'heat-arrow') +
    `<circle class="warmtepunt" cx="${x}" cy="${104 - 31 * progress}" r="3"/>`).join('') : '';
  return gate + marks + (f.current > 0.05 ? layer(93,76,100,6,'channel') : '') +
    text(141,35,'Gate · oxide · kanaal') + text(72,127,'S') + text(213,127,'D') +
    text(141,187,`${format(f.temperature,1)} °C junctie`) +
    layer(296,121,168,25,'metal') +
    (p.cooling === 'sink' ? [305,335,365,395,425,453].map(x => rect(x,88,9,38,'metal')).join('') : '') +
    heat + text(380,168,`${format(f.sink,1)} °C behuizing`) + text(380,197,'Warmte naar lucht');
}

function uitgangsfilter(f) {
  const fullLoop = '74,105 V57 H302 V203 H74 V143';
  return path('74,105 V57 H172 M214,57 H302 V118 M302,130 V203 H74 V143 M302,57 H405 M302,203 H405') +
    source(74,124,true) + resistor(193,57,0,`R · ${format(OUTPUT_FILTER.resistance / 1000)} kΩ`) +
    capacitor(302,124,`C · ${format(OUTPUT_FILTER.capacitance * 1e6)} µF`) + point(302,57) + point(302,203) +
    circle(405,57,3,'symbol') + circle(405,203,3,'symbol') +
    text(89,234,'Ruwe lijnspanning U − V') + text(406,113,'Gefilterde') +
    text(406,133,'uitgang') + text(432,61,'+') + text(432,207,'−') +
    (Math.abs(f.filterCurrent) > 1e-6 ? flow(fullLoop, f.filterCurrent < 0) : '');
}
