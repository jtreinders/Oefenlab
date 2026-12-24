import {blue, cyan, green, orange, bolt, label, pipe, flow, repeat, chart, text} from '../machines/beeld.js';
import {moistAir} from './klimaatmodel.js';

const number = (value, digits = 1) => value.toLocaleString('nl-NL', {maximumFractionDigits: digits});
const samples = (count, f) => Array.from({length: count + 1}, (_, i) => f(i / count));
const points = pairs => pairs.map(([x, y]) => `${x},${y}`).join(' ');

export function psychroView(p, r, t, view) {
  if (view.overlay === 'Procesdoorsnede') return airEquipment(p, r, t, view);
  const mixing = p.proces === 'Mengen';
  const extent = Math.max(32, Math.ceil(Math.max(r.start.t, r.end.t, mixing ? r.other.t : 0) / 5) * 5 + 2);
  const min = Math.min(0, Math.floor(r.end.t / 5) * 5);
  const maximumW = Math.max(.028, Math.max(r.start.w, r.end.w, mixing ? r.other.w : 0) * 1.18);
  const x = t => 79 + 481 * (t - min) / (extent - min);
  const y = w => 287 - 226 * w / maximumW;
  const point = s => [x(s.t), y(s.w)];
  const current = r.at((t / 4) % 1).air;
  const ticks = Array.from({length: Math.floor((extent - min) / 5) + 1}, (_, i) => min + i * 5);
  const markers = [['1', r.start, blue], ['2', r.end, orange], ...(mixing ? [['B', r.other, green]] : [])];
  return `<g class="chart">
    <defs><clipPath id="psychro-zone"><rect x="79" y="61" width="481" height="226"/></clipPath></defs>
    ${ticks.map(u => `<path d="M${x(u)} 61 V287" stroke="#d7e2eb"/>${text(u, x(u), 309)}`).join('')}
    ${repeat(6, i => {
      const w = i * maximumW / 5;
      return `<path d="M79 ${y(w)} H560" stroke="#d7e2eb"/>${text(number(w * 1000), 70, y(w) + 4, 'end')}`;
    })}
    <g clip-path="url(#psychro-zone)">
      ${[20, 40, 60, 80, 100].map(rh => {
        const curve = samples(72, f => moistAir(min + f * (extent - min), rh));
        const first = curve.findLast(s => s.w < maximumW * .92);
        return `<polyline points="${points(curve.map(point))}" fill="none" stroke="${rh === 100 ? blue : '#72899e'}" stroke-width="${rh === 100 ? 2 : 1}"/>
          ${first ? text(rh + '%', x(first.t) - 8, y(first.w) - 9, 'end') : ''}`;
      }).join('')}
      ${mixing ? `<polyline points="${points([r.start, r.other].map(point))}" fill="none" stroke="${green}" stroke-dasharray="6 6" stroke-width="2"/>` : ''}
      <polyline points="${points(samples(96, f => point(r.at(f).air)))}" fill="none" stroke="${orange}" stroke-width="4"/>
      <circle cx="${x(current.t)}" cy="${y(current.w)}" r="4" fill="white" stroke="${orange}" stroke-width="2"/>
    </g>
    <path d="M79 61 V287 H560" fill="none" stroke="#22354a" stroke-width="2"/>
    ${markers.map(([name, s, color]) => `<circle cx="${x(s.t)}" cy="${y(s.w)}" r="5" fill="${color}" stroke="#fff"/>${text(name, x(s.t)+8, y(s.w)+17, 'start')}`).join('')}
    ${text('Vochtgehalte (g/kg droge lucht)', 79, 40, 'start')}
    ${text('Drogeboltemperatuur (°C)', 560, 336, 'end')}
    ${text('1: in · 2: uit' + (mixing ? ' · B: tweede inlaat' : ''), 79, 336, 'start')}
  </g>`;
}

function airEquipment(p, r, t, view) {
  const mixing = p.proces === 'Mengen';
  const wet = r.condensate > 1e-8;
  const branchA = 'M53 114 H169 Q212 114 242 173';
  const branchB = 'M53 232 H169 Q212 232 242 173';
  const duct = 'M53 173 H582';
  const route = 'M53 173 H582';
  const outlet = 'M242 173 H582';
  const drain = 'M350 203 V236 Q350 252 369 252 H454';
  const hot = p.proces === 'Verwarmen';
  const humid = p.proces === 'Bevochtigen';
  const coil = 'M285 235 V192 Q285 185 292 185 H307 V157 H323 V185 H339 V157 H355 V185 H371 V157 H388 V103';
  return `${wet ? pipe(drain, 11) : ''}
    <defs><mask id="air-around-coil" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="362"><rect width="640" height="362" fill="white"/><path d="${coil}" fill="none" stroke="black" stroke-width="12"/></mask></defs>
    ${mixing ? pipe([branchA, branchB, outlet].join(' '), 38) : pipe(duct, 59)}
    ${!mixing && !humid ? `<path d="${coil}" fill="none" stroke="#30495d" stroke-width="9"/>
      <path d="${coil}" fill="none" stroke="${hot ? '#c66a38' : '#4288a8'}" stroke-width="5"/>`
      : ''}
    ${humid ? `<path d="M289 203 H363 V195 H289Z" fill="url(#water)" stroke="#30495d"/>
      ${repeat(6, i => `<circle cx="${295 + i * 12}" cy="${194 - ((t * 13 + 8 * i) % 32)}" r="2" fill="${cyan}"/>`)}` : ''}
    ${view.flow ? mixing
      ? (p.fractie < 100 ? flow(branchA, t * (1 - p.fractie / 100), blue) : '') +
        (p.fractie > 0 ? flow(branchB, t * p.fractie / 100, green) : '') + flow(outlet, t, cyan)
      : `<g ${humid ? '' : 'mask="url(#air-around-coil)"'}>${flow(route, t, blue)}</g>` : ''}
    ${wet && view.flow ? flow(drain, t * Math.min(2, 1000 * r.condensate), blue, 2) : ''}
    ${label(mixing ? 'Hoofdinlaat' : 'Inlaatlucht', 57, 73, 92, mixing ? 114 : 173)}
    ${mixing ? label('Tweede luchtstroom', 57, 284, 110, 231) + label('Mengkamer', 257, 114, 245, 173) :
      label(humid ? 'Water verdampt' : hot ? 'Warme leiding' : 'Koude leiding', 356, 65, humid ? 323 : 387, humid ? 198 : 120, 'middle')}
    ${label('Uitlaatlucht', 579, 107, 552, 173, 'end')}
    ${wet ? label('Condensafvoer', 462, 286, 451, 252, 'middle') : ''}
    ${text('Luchtroute in doorsnede · temperatuur en vocht in het diagram', 320, 325)}`;
}

export function condensView(p, r, t, view) {
  const pipeExample = p.voorbeeld === 'Koude leiding';
  const fog = r.margin < 0;
  const glass = p.voorbeeld === 'Raam' || p.voorbeeld === 'Badkamer';
  const bridge = p.voorbeeld === 'Koudebrug';
  const drops = (x, y) => repeat(9, i => {
    const dy = (i * 13 + (view.flow ? t * 13 : 0)) % 108;
    return `<path d="M${x} ${y + dy - 4} q-7 8 0 9 q7 -1 0 -9Z" fill="#4297b8" stroke="#105b83"/>`;
  });
  const panels = glass ? `<path d="M315 68 V251 M335 68 V251" stroke="#7ea7bd" stroke-width="5"/><path d="M307 69 H344 M307 251 H344" stroke="#445a70" stroke-width="11"/>`
    : `<path d="M316 67 V251 H365 V67Z" fill="url(#snede)" stroke="#30495d" stroke-width="3"/>${bridge ? '<path d="M316 141 H463 V176 H316Z" fill="#9ba8b1" stroke="#56697a" stroke-width="2"/>' : repeat(8, i => `<path d="M315 ${81 + i*22} H302" stroke="#627b8c" stroke-width="4"/>`)}`;
  return `<rect x="58" y="65" width="524" height="188" rx="8" fill="#edf6fa"/>
    ${pipeExample ? `<ellipse cx="327" cy="164" rx="87" ry="78" fill="url(#snede)" stroke="#30495d" stroke-width="5"/>
      <ellipse cx="327" cy="164" rx="76" ry="67" fill="url(#water)" stroke="#45677b" stroke-width="2"/>
      ${fog ? repeat(6, i => {
        const u = Math.PI * (.17 + .13 * i);
        const x = 327 + 88 * Math.cos(u);
        const y = 164 + 79 * Math.sin(u);
        return `<path d="M${x} ${y} q-10 12 0 14 q10 -2 0 -14Z" fill="#4297b8" stroke="#105b83"/>`;
      }) : ''}` : panels + (fog ? drops(glass ? 307 : 294, 101) : '')}
    ${view.flow ? repeat(7, i => {
      const x = 68 + (i * 29 + t * 26) % 157;
      return `<circle cx="${x}" cy="${100 + i * 18}" r="3.2" fill="#537d97"/>`;
    }) : ''}
    ${label('Vochtige lucht', 75, 43, 150, 100)}
    ${label('Koud oppervlak', 519, 43, pipeExample ? 399 : 333, 119, 'end')}
    ${text(fog ? 'Oppervlak onder dauwpunt · vloeibaar condens' : 'Oppervlak op of boven dauwpunt', 320, 297)}
    ${text(`Oppervlak ${p.oppervlak} °C · dauwpunt ${number(r.indoor.dew)} °C`, 320, 325)}`;
}

function blades(x, y, angle, radius = 62) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    ${repeat(6, i => `<path d="M12 -5 Q${radius * .55} -15 ${radius - 6} -32 L${radius} -19 Q${radius * .56} 13 12 8Z" transform="rotate(${i * 60})"
      fill="url(#staal)" stroke="#2d485d" stroke-width="2"/>`)}
    <circle r="16" fill="url(#gietwerk)" stroke="#2d485d" stroke-width="2"/>${bolt(0, 0, 7)}
  </g>`;
}

export function fanView(p, r, t, view) {
  if (view.overlay === 'Karakteristieken') {
    const max = Math.max(.7, p.toeren / 1500 * Math.sqrt(420 / r.curvature));
    return chart('Volumestroom (m³/s)', 'Drukstijging (Pa)', [
      {name:'Ventilator', color:blue, points:samples(32, f => [f * max, Math.max(0, r.shutoff - r.curvature * (max * f) ** 2)])},
      {name:p.klep ? 'Kanaal' : 'Klep dicht', color:orange, points:samples(36, f => {
        const q = Math.sqrt((r.shutoff + 30) * f / r.resistance);
        return [p.klep ? q : 0, (r.shutoff + 30) * f];
      })}
    ], [r.q, r.pressure]);
  }
  if (view.overlay === 'Rotorfront') return `<circle cx="320" cy="173" r="101" fill="url(#gietwerk)" stroke="#30495d" stroke-width="3"/>
    <circle cx="320" cy="173" r="86" fill="url(#water)" stroke="#30495d" stroke-width="3"/>
    ${blades(320,173,t * p.toeren / 1500 * 200,75)}
    ${label('Naaf en as', 74, 128, 306, 173)}${label('Gebogen schoep', 445, 83, 355, 139)}
    ${text('Kijk vanaf de inlaat · lucht stroomt het beeld in', 320, 326)}`;
  const route = 'M48 211 H352 Q396 211 396 167 V151 Q396 111 436 111 H591';
  const filter = 'M149 184 l9 54 9 -54 9 54 9 -54 9 54';
  const rot = (100 - p.klep) * .9;
  return `${pipe(route, 56)}
    ${view.flow && r.q > 0 ? flow(route, t * r.q, cyan, 3) : ''}
    <path d="${filter}" fill="none" stroke="#5b7687" stroke-width="4"/>
    ${repeat(Math.round(p.filter / 4), i => `<circle cx="${139 + i % 4 * 3}" cy="${187 + (17 * i) % 48}" r="2" fill="#7d5133"/>`)}
    ${view.flow && r.q > 0 && p.filter > 0 ? repeat(6, i => `<circle cx="${54 + ((t * r.q * 115 + i * 17) % 85)}" cy="${190 + i * 8}" r="2" fill="#7d5133"/>`) : ''}
    <path d="M247 175 H322 V247 H247 Q231 212 247 175" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <ellipse cx="280" cy="211" rx="39" ry="34" fill="url(#water)" stroke="#30495d" stroke-width="2"/>
    ${blades(280, 211, t * p.toeren / 1500 * 200, 30)}
    <path d="M505 111 H561" stroke="#3b556a" stroke-width="6" stroke-linecap="round" transform="rotate(${rot} 533 111)"/>
    ${bolt(533,111,4)}
    ${repeat(4, i => `<path d="M590 ${88 + i * 14} h16" stroke="#3b556a" stroke-width="3"/>`)}
    ${label('Inlaat', 51, 166, 56, 211)}${label('Vuil blijft in filter', 138, 279, 154, 222, 'middle')}
    ${label('Axiale rotor', 275, 136, 280, 176, 'middle')}
    ${label('Bocht', 416, 261, 390, 196)}${label('Regelklep', 505, 55, 532, 106, 'middle')}
    ${label('Uitblaas', 600, 165, 592, 121, 'end')}
    ${text(p.klep === 0 ? 'Klep dicht · debiet nul' : 'Lucht door filter, rotor en regelklep', 320, 328)}`;
}

export function convectionView(p, r, t, view) {
  const cooled = r.power < 0;
  const surface = r.dT === 0 ? 'url(#staal)' : cooled ? 'url(#water)' : 'url(#koper)';
  const applications = {
    Radiator: [10, 4], Koellichaam: [13, 3], Reservoir: [0, 0], Ventilator: [8, 4], Luchtkoeler: [12, 3]
  };
  const [fins, width] = applications[p.object];
  const shift = 112;
  const moving = r.forced || r.dT !== 0;
  const arrows = moving && view.flow ? repeat(r.forced ? 3 : 4, i => {
    const x = 225 + i * 57;
    const route = r.forced ? `M147 ${103+i*15} Q283 ${98+i*14} 425 ${105+i*14} T561 ${100+i*14}`
      : cooled ? (i < 2 ? `M${135-i*22} 120 Q${153-i*13} 171 ${151-i*23} 237`
        : `M${485+i*12} 120 Q${499+i*13} 171 ${495+i*17} 237`)
      : `M${x} 149 Q${x-17} 104 ${x-26} 70`;
    const rate = r.forced ? .4 + p.wind / 3 : .6;
    return flow(route, t * rate, cyan, 2);
  }) : '';
  return `${r.forced ? `<circle cx="${shift - 6}" cy="116" r="46" fill="url(#water)" stroke="#30495d" stroke-width="3"/>
      ${blades(shift - 6, 116, t * p.wind * 52, 33)}` : ''}
    ${arrows}
    <path d="M191 219 Q178 219 178 203 V177 Q178 167 192 167 H464 Q478 167 478 177 V203 Q478 219 464 219Z" fill="${surface}" stroke="#30495d" stroke-width="3"/>
    ${repeat(fins, i => `<path d="M${194 + i * 267 / fins} 179 v-24 q0 -6 6 -6 h10 v30" fill="${surface}" stroke="#334d5f" stroke-width="${width}"/>`)}
    ${r.power ? repeat(5, i => {
      const x = 222 + 51*i;
      return `<path d="M${x} ${cooled ? 140 : 166} v${cooled ? 25 : -25}" stroke="${cooled ? blue : '#a24f21'}" stroke-width="2" marker-end="url(#pijl)"/>`;
    }) : ''}
    ${label(p.object, 217, 267, 229, 213)}
    ${label(r.forced ? 'Gedwongen stroming' : 'Natuurlijke convectie', 569, 68, 386, 91, 'end')}
    ${text('Gestreept: lucht · korte pijlen: warmte', 320, 297)}
    ${text(r.power === 0 ? 'Geen temperatuurverschil · netto warmtestroom nul' :
      cooled ? 'Warmte van lucht naar oppervlak' : 'Warmte van oppervlak naar lucht', 320, 324)}`;
}

function bands(y, input, branches, max) {
  const width = value => Math.max(0, value * 57 / max);
  let edge = y - width(input) / 2;
  return `<path d="M83 ${y} H266" stroke="#527c97" stroke-width="${width(input)}"/>
    ${branches.filter(branch => branch.value > 1e-9).map(({value, color, name, endY}) => {
      const w = width(value);
      const start = edge + w / 2;
      edge += w;
      return `<path d="M266 ${start} C370 ${start} 405 ${endY} 542 ${endY}" stroke="${color}" stroke-width="${w}" fill="none"/>
        ${text(`${name} ${number(value, 2)} kW`, 550, endY - w / 2 - 7, 'end')}`;
    }).join('')}`;
}

export function exergyView(p, r) {
  const max = Math.max(r.energyIn, r.exergyIn);
  return `${text('Energie · behouden', 82, 42, 'start')}
    ${bands(108, r.energyIn, [
      {value:r.energyUseful, name:r.labelUseful, color:green, endY:93},
      {value:r.energyRest, name:r.labelRest, color:'#729bb0', endY:159}
    ], max)}
    ${text(r.labelIn, 82, 158, 'start')}
    <path d="M78 187 H568" stroke="#dbe4ee"/>
    ${text('Exergie · gemeten ten opzichte van de omgeving', 82, 219, 'start')}
    ${bands(265, r.exergyIn, [
      {value:r.exergyUseful, name:'Nuttig', color:green, endY:244},
      {value:r.exergyRest, name:'Afgevoerd', color:'#729bb0', endY:287},
      {value:r.destroyed, name:'Vernietigd', color:orange, endY:330}
    ], max)}`;
}
