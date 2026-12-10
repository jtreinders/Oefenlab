import {flow, repeat, shaft, bolt, label} from '../machines/beeld.js';
export {repeat, shaft, bolt, label, chart, text, gear, motor} from '../machines/beeld.js';

export const ink = '#283e50';
export const materiaal = '#237e87';
export const warm = '#b54e24';
export const r = (x, y, w, h, fill = 'url(#staal)', radius = 4) =>
  `<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${radius}" fill="${fill}" stroke="${ink}" stroke-width="1.5"/>`;
export const pad = (d, fill, stroke = ink, breedte = 1.6) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${breedte}" stroke-linejoin="round"/>`;
export const lijn = (d, kleur = ink, breedte = 2) => pad(d, 'none', kleur, breedte);
export const c = (x,y,straal,fill='url(#gietwerk)',stroke=ink) =>
  `<circle cx="${x}" cy="${y}" r="${straal}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
export const groep = (x,y,inhoud) => `<g transform="translate(${x} ${y})">${inhoud}</g>`;
export const stroom = (v, d, t, kleur = materiaal) => v.flow ? flow(d,t,kleur) : '';
export const metLabels = regels => regels.map(args => label(...args)).join('');
export const werkvloer = () => `
  <defs>
    <pattern id="vloer" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#d7e4ed" stroke-width="1"/></pattern>
    <linearGradient id="frame" x2="0%" y2="100%"><stop stop-color="#597b92"/><stop offset="1" stop-color="#244255"/></linearGradient>
    <linearGradient id="stuk" x2="0%" y2="100%"><stop stop-color="#cff5f2"/><stop offset=".36" stop-color="#56afb0"/><stop offset=".63" stop-color="#237b86"/><stop offset="1" stop-color="#174f63"/></linearGradient>
    <linearGradient id="matrijs" x2="80%" y2="100%"><stop stop-color="#a4bdce"/><stop offset=".66" stop-color="#5a7488"/><stop offset="1" stop-color="#304a60"/></linearGradient>
  </defs>
  <rect x="0" y="0" width="640" height="362" fill="#eff5f9"/><rect width="640" height="362" fill="url(#vloer)" opacity=".72"/>
  <ellipse cx="320" cy="304" rx="271" ry="25" fill="#365166" opacity=".10"/>`;

export function bed(x, y, breedte, kleur='url(#frame)') {
  return r(x+12,y+23,24,40,kleur) + r(x+breedte-36,y+23,24,40,kleur) +
    pad(`M${x} ${y} l17 -11 h${breedte} l-17 11Z`,'url(#staal)') +
    r(x,y,breedte,30,kleur) + lijn(`M${x+5} ${y+7} h${breedte-10}`,'#9bb2c2') +
    bolt(x+16,y+18,4) + bolt(x+breedte-16,y+18,4);
}

export function rol(x,y,straal,hoek) {
  return groep(x,y,`<g transform="rotate(${hoek})">${c(0,0,straal,'url(#staal)')}${c(0,0,straal*.7)}
    ${repeat(3,i=>`<circle cx="0" cy="${straal*.48}" r="${Math.max(1.7,straal*.09)}" fill="#4a6074" transform="rotate(${120*i})"/>`)}
    ${c(0,0,straal*.24,'#354e63')}</g>`);
}

export function spoel(x,y,w,d,t) {
  return shaft(x,y,w,8) + `<svg x="${x}" y="${y-d/2}" width="${w}" height="${d}" overflow="hidden">
    ${repeat(Math.ceil(w/17)+2,i=>pad(`M${(t*22)%17-17+i*17} ${d} l13 -${d}`,'none','#426782',4))}</svg>`;
}

export function spanen(x,y,t,kleur = warm) {
  return repeat(8,i=>{
    const f = (t * 2 + i / 8) % 1;
    return pad(`M${x-f*(18+i*5)} ${y-f*56+f*f*22} q-7 -8 -12 0`,'none',kleur,1.8);
  });
}
