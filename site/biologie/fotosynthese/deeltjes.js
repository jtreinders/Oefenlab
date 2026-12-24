// Bewegende deeltjes langs een route in de tekeningen van blad en bladgroenkorrel.
import { fotosynthese } from './model.js';

const bol = (x, y, r, kleur) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${kleur}" stroke="#16233b" stroke-width=".7"/>`;
const deeltje = {
  co2: bol(-5, 0, 3, '#d8483a') + bol(5, 0, 3, '#d8483a') + bol(0, 0, 3.6, '#4a5568'),
  o2: bol(-2.8, 0, 3.5, '#d8483a') + bol(2.8, 0, 3.5, '#d8483a'),
  water: bol(-3, 2.4, 2.1, '#ffffff') + bol(3, 2.4, 2.1, '#ffffff') + bol(0, 0, 3.4, '#3f8fd0'),
  licht: '<path d="M-9 0q2.2-6 4.5 0t4.5 0t4.5 0t4.5 0" fill="none" stroke="#b87a00" stroke-width="2.6"/>',
  energie: '<path d="M1.5-7L-4 1H0L-1.5 7L4-1H0Z" fill="#ffd43b" stroke="#7a5200" stroke-width=".9"/>',
  glucose: '<path d="M-8 0L-4-7H4L8 0L4 7H-4Z" fill="#fff" stroke="#8a4b00" stroke-width="2.4"/>'
};
// aantal deeltjes verdeeld over de routes; duur = seconden per ronde.
export function stroom(soort, routes, aantal, duur, verschuif = 0) {
  return Array.from({ length: aantal }, (_, i) => {
    const deel = ((i + verschuif) / aantal) % 1;
    return `<g class="foto-deel" data-deel="${soort}" style="offset-path:path('${routes[i % routes.length]}');--duur:${duur.toFixed(1)}s;--fase:${(-deel * duur).toFixed(2)}s;--rust:${(12 + deel * 76).toFixed(0)}%">${deeltje[soort]}</g>`;
  }).join('');
}
export const symbool = (soort, x, y) => `<g transform="translate(${x} ${y})">${deeltje[soort]}</g>`;

let stil = false;
const knoptekst = () => stil ? 'Deeltjes laten bewegen' : 'Deeltjes stilzetten';
export const pauzeknop = () => `<p class="foto-pauzeregel"><button type="button" class="btn sec" data-foto-pauze>${knoptekst()}</button></p>`;
globalThis.document?.addEventListener('click', e => {
  const k = e.target.closest?.('[data-foto-pauze]');
  if (!k) return;
  stil = !stil;
  document.documentElement.classList.toggle('foto-stil', stil);
  k.textContent = knoptekst();
});

// Van buiten door het huidmondje en de luchtruimten naar drie palissadecellen, en terug.
const naarBinnen = ['M122 330L168 284Q180 272 180 256V236Q178 200 178 178Q176 166 154 150', 'M122 330L168 284Q180 272 180 256V236Q150 212 126 200Q120 184 102 150', 'M122 330L168 284Q180 272 180 256V236Q176 196 184 180Q190 170 204 150'];
const naarBuiten = ['M150 142Q178 168 180 184Q174 214 181 240V256Q182 274 196 288L236 330', 'M206 140Q184 176 181 196V256Q182 274 196 288L236 330', 'M98 140Q118 178 124 202Q168 216 181 240V256Q182 274 196 288L236 330'];
const uitNerf = ['M256 178Q250 168 246 140', 'M249 184Q228 178 208 158V128', 'M268 184Q286 176 296 156V126'];
export function bladDeeltjes(open, dag) {
  // Dicht: de deeltjes komen tot het huidmondje en keren om.
  if (!open) return stroom(dag ? 'co2' : 'o2', ['M112 332L160 292Q166 284 158 294L112 326', 'M250 332L202 292Q196 284 204 294L256 326'], 4, 7);
  return stroom(dag ? 'co2' : 'o2', naarBinnen, 6, 7) + stroom(dag ? 'o2' : 'co2', naarBuiten, 6, 7, 0)
    + (dag ? stroom('water', uitNerf, 6, 5) : '');
}

// Zes CO₂ en zes water geven één glucose en zes zuurstof. Het tempo volgt de bruto fotosynthese uit het model.
export function korrelDeeltjes(s) {
  const { bruto } = fotosynthese(s), duur = Math.min(40, 98 / Math.max(.1, bruto));
  const namen = '<g font-size="18" font-weight="700"><text x="12" y="126">Water</text><text x="268" y="24">O₂</text><text x="72" y="312">CO₂</text><text x="222" y="318">Glucose</text></g>';
  if (bruto < .05) return namen;
  return namen + stroom('licht', ['M54 52L112 104Q160 118 190 112', 'M54 52L112 104Q150 150 170 172', 'M54 52L112 104Q220 96 330 104'], 6, Math.max(2, 5200 / (s.licht + 400)))
    + stroom('water', ['M20 136Q90 134 130 142T184 172', 'M20 136Q90 134 130 142T206 118'], 6, duur)
    + stroom('o2', ['M206 112Q226 78 256 10', 'M184 170Q214 96 256 10'], 6, duur, .5)
    + stroom('energie', ['M204 140Q214 176 240 206', 'M276 176Q268 198 250 208', 'M304 200Q276 200 252 210'], 6, duur, .3)
    + stroom('co2', ['M112 302Q160 262 190 236T240 210'], 6, duur)
    + stroom('glucose', ['M246 210Q276 232 268 262T252 298'], 1, duur);
}
