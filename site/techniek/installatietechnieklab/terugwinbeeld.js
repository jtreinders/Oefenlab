import {blue, orange, chart, flow, label, pipe, repeat, text, warmtekleur} from '../machines/beeld.js';

const INK = '#22354a', n = x => Math.round(x * 10) / 10, komma = x => x.toLocaleString('nl-NL', {minimumFractionDigits: 1, maximumFractionDigits: 1});
const kleur = T => warmtekleur(T, 10, 110), WARM = 'M14 112H626', KOUD = 'M626 248H14';

/** Een tegenstroomwisselaar. De kleur van elke strook is de berekende temperatuur op die plek. */
export function terugwinView(p, r, t, v) {
  if (v.overlay === 'Temperatuurlijnen') return chart('Overgedragen warmte (kW)', 'Temperatuur (°C)', [{name: 'Warme stroom', color: orange, points: [[0, 100], [r.q || .01, 100 - r.q]]}, {name: 'Koude stroom', color: blue, points: [[0, 20 + r.q], [r.q || .01, 20]]}], null, {x: 60, y: 100})
    + text(`overal ${komma(r.verschil)} °C verschil`, 330, 72);
  const s = t * 3, strook = (x, y, T) => `<rect x="${n(x)}" y="${y}" width="16.4" height="44" fill="${kleur(T)}"/>`;
  const pijlen = Math.round(r.q / 6);
  return `${pipe('M14 112H172', 24, kleur(100))}${pipe('M468 112H626', 24, kleur(r.warmUit))}${pipe('M468 248H626', 24, kleur(20))}${pipe('M14 248H172', 24, kleur(r.koudUit))}
    ${repeat(20, i => strook(160 + 16 * i, 90, 100 - r.q * (i + .5) / 20) + strook(160 + 16 * i, 226, 20 + r.q * (1 - (i + .5) / 20)))}
    <rect x="156" y="86" width="328" height="188" fill="none" stroke="${INK}" stroke-width="6" rx="5"/><rect x="159" y="134" width="322" height="92" fill="url(#staal)" stroke="${INK}" stroke-width="2"/>
    <rect x="153" y="101" width="9" height="22" fill="${kleur(100)}"/><rect x="478" y="101" width="9" height="22" fill="${kleur(r.warmUit)}"/><rect x="153" y="237" width="9" height="22" fill="${kleur(r.koudUit)}"/><rect x="478" y="237" width="9" height="22" fill="${kleur(20)}"/>
    ${repeat(pijlen, i => { const x = 320 + (i - (pijlen - 1) / 2) * 30, y = 142 + 22 * ((t * 6 + i * .37) % 1); return `<path d="M${n(x)} ${n(y)}v40m-8 -10l8 10l8 -10" fill="none" stroke="#7b2cbf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; })}
    ${v.flow ? flow(WARM, s, INK, 3) + flow(KOUD, s, INK, 3) : ''}
    ${r.rest > .05 ? `<g><rect x="548" y="82" width="40" height="60" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M556 112h24M568 98v28M558 102l20 20M578 102l-20 20" stroke="#3d86b8" stroke-width="2.5"/><rect x="52" y="218" width="40" height="60" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M72 266C56 262 60 248 68 238C68 248 74 246 74 232C88 246 90 262 72 266Z" fill="#ed722c" stroke="#9b3a12"/></g>` : ''}
    ${label('Warme stroom', 176, 66, 200, 100)}${label('Scheidingswand', 254, 40, 300, 136)}${label('Koude stroom', 380, 306, 400, 262)}${r.rest > .05 ? label('Nakoeler', 520, 50, 566, 82) + label('Bijverwarmer', 90, 312, 74, 278) : ''}
    ${text('100 °C', 14, 88, 'start')}${text(`${komma(r.warmUit)} °C`, 492, 164, 'start')}${text('20 °C', 626, 224, 'end')}${text(`${komma(r.koudUit)} °C`, 148, 206, 'end')}
    ${text(`${komma(r.q)} kW warmte door de wand`, 320, 342).replace('<text', '<text style="font-weight:700"')}${text(r.rest > .05 ? 'doel 40 °C' : 'doel 40 °C gehaald', 626, 186, 'end')}${text(r.rest > .05 ? 'doel 80 °C' : 'doel 80 °C gehaald', 14, 186, 'start')}`;
}
