import {blue, cyan, orange, green, bolt, label, repeat, chart, text} from '../machines/beeld.js';

const ns = 60;
const phases = ['Isotherm uitzetten', 'Adiabaat uitzetten', 'Isotherm samenpersen', 'Adiabaat samenpersen'];
const modulo = (x, length) => ((x % length) + length) % length;
const triangle = x => 1 - Math.abs(1 - modulo(x, 2));

export function gasChart(solve, current, vertical, horizontal) {
  const x = horizontal === 'entropy' ? 'Entropieverschil (J/K)' : 'Volume (L)';
  const axis = vertical === 't' ? 'Temperatuur (K)' : 'Druk (kPa)';
  const values = Array.from({length:ns+1}, (_, i)=>solve(i/ns));
  // Carnot gebruikt s-s₁ ≥ 0; overige processen gebruiken volume als horizontale as.
  return chart(x, axis, [{name:'Procespad', color:blue,
    points:values.map(v=>[Math.max(0, v[horizontal]), v[vertical]])}], [current[horizontal], current[vertical]]);
}

export function cylinder(state, time, view, solve, progress, end, phase) {
  const warm = state.t > solve(0).t + .1;
  const cold = state.t < solve(0).t - .1;
  const next = solve(Math.min(1, progress + .001));
  const previous = progress === 1 ? solve(progress - .001) : state;
  const delta = (progress === 1 ? state.v : next.v) - previous.v;
  const heat = (progress === 1 ? state.heat : next.heat) - previous.heat;
  const gap = 82 + 280 * state.v / end;
  const piston = 103 + gap;
  const gasColor = warm ? '#f6cbb2' : cold ? '#c1e6f4' : '#dbebf3';
  const step = phase === undefined ? '' : phases[phase];
  const arrow = (x1, y1, x2, y2, color) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" stroke-width="3" marker-end="url(#pijl)"/>`;
  return `<path d="M83 94 H526 V109 H108 V228 H526 V243 H83Z" fill="url(#snede)" stroke="#30495d" stroke-width="3"/>
    <path d="M109 109 H${piston} V228 H109Z" fill="${gasColor}"/>
    <path d="M${piston} 164 H567 V177 H${piston}Z" fill="url(#staal)" stroke="#30495d" stroke-width="3"/>
    <path d="M${piston} 110 h21 v117 h-21Z" fill="url(#staal)" stroke="#30495d" stroke-width="3"/>
    <path d="M${piston+3} 110 V228" stroke="#30495d" stroke-width="3"/>
    ${bolt(piston+15,171,4)}
    ${repeat(29, i => {
      const dt = view.flow ? time * Math.sqrt(state.t / 300) : 0;
      const x = 113 + (gap - 15) * triangle(i * .417 + dt * (.55 + (i % 7) * .06));
      const y = 116 + 104 * triangle(i * .673 + dt * (.65 + (i % 4) * .08));
      return `<circle class="gasdeeltje" cx="${x}" cy="${y}" r="3" fill="${blue}"/>`;
    })}
    ${phase !== undefined && phase % 2 === 0 ? `<path d="M94 248 H230 V269 H94Z" fill="${phase === 0 ? 'url(#heet)' : 'url(#water)'}" stroke="#30495d"/>` : ''}
    ${Math.abs(heat) > 1e-8 ? arrow(129, heat > 0 ? 283 : 245, 129, heat > 0 ? 245 : 284, heat > 0 ? orange : cyan) : ''}
    ${Math.abs(delta) > 1e-8 ? arrow(delta > 0 ? 473 : 550, 196, delta > 0 ? 550 : 473, 196, green) : ''}
    ${label('Gesloten gaskamer', 82, 61, 110, 142)}
    ${label('Zuiger', 532, 64, piston + 10, 112,'end')}
    ${text(step || state.name, 320, 319)}
    ${text('Warmte langs de wand · arbeid aan de zuigerstang', 320, 345)}`;
}
