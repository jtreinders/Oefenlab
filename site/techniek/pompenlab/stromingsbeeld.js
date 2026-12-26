import {blue, cyan, orange, green, bolt, label, pipe, valveCheck, flow, repeat, chart, text} from '../machines/beeld.js';
import {g, rhoWater, venturiGeometry, profile, waterHammer, waveSpeed} from './stromingsmodel.js';

const samples = (count, f) => Array.from({length: count + 1}, (_, i) => f(i / count));
const path = points => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
const mod = (x, period) => ((x % period) + period) % period;

export function venturiView(p, r, t, view) {
  if (view.overlay === 'Energie langs de buis') {
    return chart('Positie in de buis (%)', 'Energietermen (kPa)', [
      ['Statisch', blue, 'pressure'], ['Dynamisch', orange, 'dynamic'], ['Hoogte', green, 'elevation']
    ].map(([name, color, key]) => ({name, color, points: samples(40, x => [100 * x, r.at(x)[key] / 1000])})),
    [100 * [0.07, 0.5, 0.93][p.meet], r.at([0.07, 0.5, 0.93][p.meet]).pressure / 1000]);
  }
  if (view.overlay === 'Totale druk en verlies') {
    const probe = [0.07, 0.5, 0.93][p.meet];
    return chart('Positie in de buis (%)', 'Energietermen (kPa)', [
      {name:'Totale energie', color:blue, points:samples(32, x => [100*x, r.at(x).total / 1000])},
      {name:'Cumulatief verlies', color:orange, points:samples(32, x => [100*x, r.at(x).loss / 1000])}
    ], [100 * probe, r.at(probe).total / 1000]);
  }
  const span = 496;
  const xStart = 72;
  function point(x, offset) {
    const {diameter, z} = venturiGeometry(x, p.ratio, p.hoogte);
    return [xStart + span * x, 248 - 53 * z + offset * 37 * diameter / 0.1];
  }
  const top = samples(64, x => point(x, -1));
  const bottom = samples(64, x => point(1 - x, 1));
  const outline = path(top) + path(bottom).replace('M', 'L') + 'Z';
  // Equal increments in volume give dx/dt = Q/A, even in the converging section.
  const stations = 128;
  const volumes = [0];
  for (let i = 0; i < stations; i++) volumes.push(volumes[i] + r.at((i + 0.5) / stations).a * 4 / stations);
  const volume = volumes[stations];
  function position(v) {
    const next = volumes.findIndex(x => x > v);
    return (next - 1 + (v - volumes[next - 1]) / (volumes[next] - volumes[next - 1])) / stations;
  }
  const ports = [0.07, 0.5, 0.93];
  const gauge = (x, pitot = false) => {
    const [px, roof] = point(x, -1);
    const [, center] = point(x, 0);
    const local = r.at(x);
    const level = Math.min(roof, center - 53 * (local.pressure + (pitot ? local.dynamic : 0)) / (rhoWater * g));
    const top = 59;
    const tube = pitot ? `M${px - 14} ${center} H${px - 7} Q${px} ${center} ${px} ${center - 7} V${top}`
      : `M${px} ${roof} V${top}`;
    return `<path d="${tube}" fill="none" stroke="#64788b" stroke-width="12"/>
      <path d="${tube}" fill="none" stroke="#f8fcff" stroke-width="8"/>
      <path d="M${px} ${pitot ? center - 7 : roof} V${level}" stroke="${pitot ? orange : cyan}" stroke-width="8"/>`;
  };
  return `<path d="${outline}" fill="url(#water)"/>
    <path d="${path(top)} ${path(bottom)}" fill="none" stroke="#30495d" stroke-width="10"/>
    <path d="${path(top)} ${path(bottom)}" fill="none" stroke="url(#staal)" stroke-width="6"/>
    ${repeat(5, i => {
      const offset = (i - 2) * 0.34;
      return `<path d="${path(samples(64, x => point(x, offset)))}" fill="none" stroke="#92bbce" stroke-width="1"/>
        ${view.flow && r.q > 0 ? repeat(9, j => {
          const [x, y] = point(position(mod(volume * (j / 9 + i / 47) + r.q * t, volume)), offset);
          return `<circle class="stroomdeeltje" cx="${x}" cy="${y}" r="3" fill="${blue}"/>`;
        }) : ''}`;
    })}
    ${ports.map((x, i) => {
      const [px, py] = point(x, 1);
      return gauge(x) + `<circle cx="${px}" cy="${py - 7}" r="5" fill="${i === p.meet ? orange : blue}"/>` +
        label(['A · Inlaat', 'B · Keel', 'C · Uitlaat'][i], px, 325, px, py, 'middle');
    }).join('')}
    ${p.meter === 'Pitot + statisch' ? gauge(0.55, true) + label('Totale druk', 407, 86, 345, 78) : ''}
    ${text('Open drukbuizen · blauw: statische druk' + (p.meter === 'Pitot + statisch' ? ' · oranje: pitot' : ''), 320, 32)}`;
}

export function reynoldsView(p, r, t, view) {
  const duct = 'M65 170 H573';
  if (view.overlay === 'Snelheidsprofiel') {
    return chart('Straalfractie vanaf de as (−)', 'Axiale snelheid (m/s)',
      [{name: r.regime, color: blue, points: samples(48, x => [x, p.snelheid * profile(x, r.blend)])}], null);
  }
  const w = 132;
  const uniform = (x, y) => [65 + 508 * x, 170 + w / 2 * y];
  const endLayer = 3 + 15 * r.blend;
  return `${pipe(duct, w)}<path d="M65 106 H573 M65 234 H573" stroke="#dbeaf2" stroke-width="${endLayer}" opacity=".72"/>
    ${repeat(7, i => {
      const radius = (i - 3) / 4;
      const speed = profile(radius, r.blend) * p.snelheid;
      const strand = x => uniform(x, radius + 0.12 * r.blend * Math.sin(x * 30 + i * .6 - t * p.snelheid * 3));
      return `<path d="${path(samples(60, strand))}" fill="none" stroke="#5d9bb5" opacity=".65"/>
        ${p.snelheid && view.flow ? repeat(8, j => {
          const [x, y] = strand(mod(j / 8 + i / 40 + t * speed / 1.6, 1));
          return `<circle class="stroomdeeltje" cx="${x}" cy="${y}" r="3" fill="${i < 3 ? blue : green}"/>`;
        }) : ''}`;
    })}
    ${r.blend && view.flow ? repeat(4, i => {
      const x = 101 + mod(i * 125 + t * p.snelheid * 90, 430);
      const y = 170 + (i % 2 ? 19 : -19);
      const angle = t * p.snelheid * 145 * (i % 2 ? -1 : 1);
      return `<path d="M${x - 18} ${y + 3} a19 17 0 1 1 12 13 q-8 -3 -5 -11 q5 -11 14 -4" fill="none" stroke="${orange}" stroke-width="2.5"
        opacity="${r.blend}" transform="rotate(${angle} ${x} ${y})"/>`;
    }) : ''}
    ${label('Ontwikkeld profiel', 78, 64, 130, 170)}
    ${label('Wandlaag', 542, 275, 483, 229, 'end')}
    ${text(r.regime + ' · schematische buisdoorsnede', 320, 326)}`;
}

export function gate(x, y, opening) {
  const depth = 22 * (1 - opening);
  return `<g transform="translate(${x} ${y})">
    <path d="M-19 -13 H19 L15 -56 Q0 -64 -15 -56 Z" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <path d="M0 -63 V${-18 + depth}" stroke="#30495d" stroke-width="5"/>
    <path d="M-15 -63 H15" stroke="#30495d" stroke-width="5" stroke-linecap="round"/>
    <path d="M-8 ${-38 + depth} H8 V${-11 + depth} H-8 Z" fill="url(#koper)" stroke="#75432e"/>
    ${bolt(-17, -17, 3)}${bolt(17, -17, 3)}</g>`;
}

export function lossView(p, r, t, view) {
  const reading = r.taps[p.meet];
  if (view.overlay === 'Drukverliesprofiel') {
    return chart('Leidinglengte (%)', 'Cumulatief drukverlies (kPa)', [
      {name: 'Verlies', color: blue, points: r.taps.map(tap => [tap.x * 100, tap.loss / 1000])}
    ], [reading.x * 100, reading.loss / 1000]);
  }
  if (view.overlay === 'Statisch drukprofiel') {
    return chart('Leidinglengte (%)', 'Statische druk (kPa overdruk)', [
      {name: 'Statische druk', color: blue, points: r.taps.map(tap => [tap.x * 100, tap.pressure / 1000])}
    ], [reading.x * 100, reading.pressure / 1000]);
  }
  const routeA = 'M45 234 H129 Q166 234 166 197 V166 Q166 127 203 127 H264';
  const narrow = 'M264 127 H390';
  const routeB = 'M390 127 H595';
  const fitting = (x) => `<path d="M${x-4} 111 V143 H${x+4} V111Z" fill="url(#staal)" stroke="#30495d" stroke-width="1"/>`;
  return `${pipe(routeA, 22)}${pipe(routeB, 22)}
    ${fitting(264)}${fitting(390)}${pipe(narrow, 22 * p.vernauwing)}
    ${r.v > 0 && view.flow ? flow(routeA, t * r.v) + flow(narrow, t * r.narrowV) + flow(routeB, t * r.v) : ''}
    ${gate(445, 127, 1 / (1 + p.klep / 8))}
    ${label('Inlaat', 45, 277, 59, 234)}
    ${label('Bochtgroep', 217, 281, 164, 196)}
    ${label('Vernauwing', 228, 187, 264, 127)}
    ${label('Verwijding', 337, 211, 389, 127)}
    ${label('Schuifafsluiter', 460, 45, 442, 73)}
    ${label('Uitlaat', 595, 169, 580, 127, 'end')}
    ${text('Wrijving langs de wand · extra verlies bij hulpstukken', 320, 323)}`;
}

export function reservoir(x, y, surface, side) {
  return `<g transform="translate(${x} ${y}) scale(${side} 1)">
    <path d="M-38 ${surface} H38 V32 H-38Z" fill="url(#water)"/>
    <path d="M-40 -76 V34 H40 V12 M40 -12 V-76" fill="none" stroke="#30495d" stroke-width="5"/>
    <path d="M-38 ${surface} H38" stroke="${cyan}" stroke-width="3"/>
    <path d="M-42 -76 H-35 M36 -76 H44" stroke="#30495d" stroke-width="4"/>
  </g>`;
}

export function networkView(p, r, t, view) {
  const series = p.schakeling === 'Serie';
  const supply = 'M103 182 H180';
  const a = series ? 'M180 182 H360' : 'M180 182 C203 182 192 113 235 113 H426 C470 113 456 182 482 182';
  const b = series ? 'M360 182 H482' : 'M180 182 C203 182 192 268 235 268 H426 C470 268 456 182 482 182';
  const outlet = 'M482 182 H537';
  const rpm = p.toeren / 1500;
  const branch = (route, q) => q && view.flow ? flow(route, t * q / 15) : '';
  return `${reservoir(65, 182, -52, 1)}${reservoir(575, 182, -52 - p.hoogte * 1.15, -1)}
    ${pipe([supply, a, b, outlet].join(' '), 18)}
    ${valveCheck(514, 182, r.open)}
    ${branch(supply, r.q)}${branch(a, r.qa)}${branch(b, r.qb)}${branch(outlet, r.q)}
    <circle cx="142" cy="182" r="31" fill="url(#gietwerk)" stroke="#30495d" stroke-width="3"/>
    <circle cx="142" cy="182" r="24" fill="url(#water)" stroke="#405c74"/>
    <g transform="translate(142 182) rotate(${t * 270 * rpm})">
      ${repeat(6, i => `<path d="M2 -5 Q16 -5 19 -16 Q13 -20 10 -16 Q7 -11 1 -11Z" fill="url(#staal)" stroke="#405c74" transform="rotate(${60*i})"/>`)}
      <circle r="6" fill="url(#staal)" stroke="#405c74"/>
    </g>
    ${branch('M117 182 H137', r.q)}${branch('M161 182 H171', r.q)}
    ${series ? '' : gate(358, 268, Number(p.klep === 'Open'))}
    ${!series ? [180, 482].map(x => `<circle cx="${x}" cy="182" r="4" fill="${blue}"/>`).join('') : ''}
    ${label('Pompdoorsnede in Pompenlab', 135, 47, 142, 152)}
    ${label('Leiding A', 278, series ? 112 : 80, 275, series ? 182 : 113)}
    ${label('Leiding B', 400, series ? 112 : 320, 405, series ? 182 : 268)}
    ${label('Terugslagklep', 580, 83, 515, 181, 'end')}
    ${label('Bronvat', 54, 253, 65, 199, 'middle')}${label('Hoog reservoir', 575, 253, 575, 199, 'middle')}`;
}

export function signedPlot(points, duration, scale, current) {
  const tx = s => 82 + 500 * s / duration;
  const ty = kpa => 181 - 103 * kpa / scale;
  return `<g class="chart">
    ${repeat(5, i => {
      const value = scale * (i - 2) / 2;
      return `<path d="M82 ${ty(value)} H582" stroke="${i === 2 ? '#8296a8' : '#d7e2eb'}"/>${text(Math.round(value), 72, ty(value) + 5, 'end')}`;
    })}
    ${repeat(5, i => `<path d="M${tx(i * duration / 4)} 78 V284" stroke="#d7e2eb"/>${text((i * duration / 4).toFixed(2).replace('.', ','), tx(i * duration / 4), 310)}`)}
    <path d="M82 78 V284 H582" fill="none" stroke="#22354a" stroke-width="2"/>
    <path d="${path(points.map(([s, kpa]) => [tx(s), ty(kpa)]))}" fill="none" stroke="${blue}" stroke-width="3"/>
    <circle cx="${tx(current[0])}" cy="${ty(current[1])}" r="6" fill="#fff" stroke="${orange}" stroke-width="3"/>
    ${text('Drukverandering (kPa)', 82, 57, 'start')}${text('Tijd na starten sluiting (s)', 582, 341, 'end')}
  </g>`;
}

export function hammerView(p, r, t, view) {
  const at = r.at ?? ((seconds, x) => waterHammer(p, seconds, x * p.lengte));
  if (view.overlay === 'Grafiek bij meetpunt') {
    if (r.duration === 0) return text('Begindruk ligt al op of onder de dampdruk',320,180);
    return signedPlot(samples(144, x => [x * r.duration, at(x * r.duration, p.meet / 4).dp / 1000]),
      r.duration, Math.max(100, rhoWater * waveSpeed * p.snelheid / 1000), [r.seconds, r.dp / 1000]);
  }
  const xStart = 107;
  const length = 448;
  const y = 177;
  const colors = r.dp === 0 && p.snelheid === 0 ? '' : repeat(104, i => {
    const pressure = at(r.seconds, (i + 0.5) / 104).dp;
    const strength = pressure / (rhoWater * waveSpeed * Math.max(.01, p.snelheid));
    return `<rect x="${xStart + length * i / 104}" y="${y - 11}" width="${length / 104 + .2}" height="22"
      fill="${pressure < 0 ? cyan : orange}" opacity="${0.75 * Math.abs(strength)}"/>`;
  });
  return `${reservoir(69, y, -51, 1)}${pipe(`M${xStart} ${y} H597`, 22)}${colors}
    ${view.flow ? repeat(12, i => {
      const x = (i + 0.5) / 12;
      const v = at(r.seconds, x).v;
      const dx = Math.min(13, Math.abs(v) * 7);
      const sx = xStart + x * length;
      return dx > .2 ? `<path d="M${sx - Math.sign(v) * dx} ${y} H${sx + Math.sign(v) * dx}" stroke="#105b83" stroke-width="2" marker-end="url(#pijl)"/>` : '';
    }) : ''}
    ${gate(555, y, r.opening)}
    ${[1, 2, 3, 4].map(i => {
      const x = xStart + length * i / 4;
      return `<circle cx="${x}" cy="${y + 10}" r="5" fill="${p.meet === i ? orange : '#22354a'}"/>` +
        label('ABCD'[i - 1], x, 227, x, y + 10, 'middle');
    }).join('')}
    ${label('Reservoir', 52, 70, 67, 117)}
    ${label('Schuif', 554, 70, 554, 114, 'middle')}
    ${text('Oranje: druk stijgt · cyaan: druk daalt', 320, 283)}
    ${text('Blauwe pijlen: richting en grootte van lokale vloeistofsnelheid', 320, 310)}
    ${r.seconds === r.duration ? text(r.limit ? 'Dampdruk bereikt · berekening stopt' : 'Einde meetvenster · gebruik Reset voor een nieuwe meting', 320, 338) : ''}
    ${r.limit && r.seconds === r.duration ? `<circle cx="${xStart+length*r.limit.fraction}" cy="${y}" r="11" fill="none" stroke="#b3261e" stroke-width="3"/>` : ''}`;
}

export function dischargeView(p, r, t, view) {
  const surface = 180;
  const scale = 12;
  const outletY = surface + p.valhoogte * scale;
  const crestY = surface - scale * p.kruin;
  const wall = r.siphon ? 'M56 126 V291 H259 V126' : `M56 126 V291 H259 V${outletY + 10} M259 ${outletY - 10} V126`;
  const route = r.siphon
    ? `M168 239 V${crestY + 14} Q168 ${crestY} 182 ${crestY} H392 Q406 ${crestY} 406 ${crestY + 14} V${outletY - 13} Q406 ${outletY} 419 ${outletY} H503`
    : `M259 ${outletY} H503`;
  return `<path d="M56 ${surface} H259 V291 H56Z" fill="url(#water)"/>
    <path d="${wall}" fill="none" stroke="#30495d" stroke-width="5"/>
    <path d="M56 ${surface} H259" stroke="${cyan}" stroke-width="2"/>
    ${pipe(route, 15, r.speed > 0 || !r.siphon ? '#bce6f3' : '#fbfdff')}
    ${r.speed > 0 && view.flow ? flow(route, t * r.speed / 1.8) : ''}
    ${r.speed > 0 ? `<path d="M503 ${outletY} Q565 ${outletY} 596 ${outletY+62}" fill="none" stroke="#73b9d4" stroke-width="11"/>` : ''}
    ${r.siphon ? label('Kruin', 303, 35, 285, crestY, 'middle') + label('Open zuigmond', 122, 318, 168, 239, 'middle') : label('Wanddoorvoer', 238, 318, 259, outletY, 'middle')}
    ${label('Vrije uitlaat', 506, 145, 503, outletY, 'middle')}
    ${label('Vrij wateroppervlak', 65, 103, 113, 180)}
    ${text(r.siphon && r.breaks ? 'Berekende kruindruk onder dampdruk · hevel breekt' :
      r.siphon && !r.primed ? 'Lucht onderbreekt de hevel' : 'Van vrije waterspiegel naar vrije uitlaat', 320, 342)}`;
}
