// Twee stilstaande situaties; uitsluitend de plaats van de verdedigster verandert.
import {ARM, paalVan, verdedigd} from './regels.js';

const paal = paalVan('A');
const schutter = {x: 29.5, y: paal.y};
const schaal = 44;
const X = x => 100 + (x-schutter.x)*schaal;
const Y = y => 88 + (y-schutter.y)*schaal;

export function verdedigVoorbeeld(voor) {
  const actors = {A1:schutter, B1:{x:schutter.x+(voor ? .85 : -.85), y:schutter.y}};
  const resultaat = verdedigd(actors,'A1','B1',{actief:true,kijkt:true});
  const ax=X(actors.A1.x), ay=Y(actors.A1.y), vx=X(actors.B1.x), vy=Y(actors.B1.y), px=X(paal.x);
  const richting = voor ? -1 : 1;
  return {actors, ...resultaat, svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 176" role="img" aria-label="Bovenaanzicht. Blauwe schutter en korf op dezelfde plek. Oranje staat op 0,85 meter ${voor?'aan de kant van de korf':'aan de andere kant van de schutter'}, kijkt haar aan en probeert het schot te blokkeren." style="width:100%;height:auto;display:block">
    <rect width="300" height="176" rx="8" fill="#e2ece4"/>
    <path d="M12 14H288V162H12Z" stroke="#fff" stroke-width="2" fill="none"/>
    <circle data-armcirkel="true" cx="${ax}" cy="${ay}" r="${ARM*schaal}" fill="#f3f8f2" stroke="#4e685b" stroke-width="2" stroke-dasharray="4 4"/>
    <path d="M${ax} ${ay}H${px}" stroke="#597265" stroke-width="1.5" stroke-dasharray="5 5" fill="none"/>
    <g data-korf="true"><circle cx="${px}" cy="${ay}" r="12" fill="#ecc34a" stroke="#6b5420" stroke-width="3"/><circle cx="${px}" cy="${ay}" r="4" fill="#fff" stroke="#6b5420"/><text x="${px}" y="${ay+31}" text-anchor="middle" font-size="12" fill="#263f33" font-weight="700">Korf</text></g>
    <g data-schutter="true"><circle cx="${ax}" cy="${ay}" r="12" fill="#2169ae" stroke="#fff" stroke-width="2"/><text x="${ax}" y="${ay+4}" text-anchor="middle" font-size="11" fill="white" font-weight="700">A</text><circle cx="${ax}" cy="${ay-19}" r="5" fill="#f7ad43" stroke="#805214"/></g>
    <g data-verdediger="${actors.B1.x}"><path d="M${vx} ${vy-10} L${vx+richting*12} ${vy-22} L${vx+richting*23} ${vy-19}" fill="none" stroke="#b65c19" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${vx}" cy="${vy}" r="12" fill="#c15f1a" stroke="#fff" stroke-width="2"/><text x="${vx}" y="${vy+4}" text-anchor="middle" font-size="11" fill="white" font-weight="700">V</text><path d="M${vx+richting*11} ${vy-4}L${vx+richting*17} ${vy}L${vx+richting*11} ${vy+4}" fill="#74390e"/></g>
    <text x="12" y="12" dy="12" font-size="12" fill="#263f33" font-weight="700">Bovenaanzicht</text>
    <text x="100" y="150" text-anchor="middle" font-size="12" fill="#263f33">Armlengte: 1 m</text>
    <text x="150" y="169" text-anchor="middle" font-size="11" fill="#263f33">A = schutter · V = verdedigster</text>
  </svg>`};
}

const checklist = [
  ['zelfde','Beiden zijn dames'],
  ['actief','Probeert het schot te blokkeren'],
  ['arm','Binnen armlengte'],
  ['dichter','Romp dichter bij de paal'],
  ['kijkt','Kijkt de schutter aan']
];

export function verdedigVergelijking(){
  const a=verdedigVoorbeeld(true), b=verdedigVoorbeeld(false);
  return `<p><strong>Verander één ding.</strong> In beide situaties staan twee dames stil. Oranje kijkt blauw aan en probeert echt het schot te blokkeren. Alleen haar plaats verandert. In welke situatie mag blauw schieten?</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:10px">
    <figure style="margin:0;min-width:0">${a.svg}<figcaption><strong>Situatie A</strong> · Oranje staat aan de kant van de korf.</figcaption></figure>
    <figure style="margin:0;min-width:0">${b.svg}<figcaption><strong>Situatie B</strong> · Oranje staat aan de andere kant.</figcaption></figure>
  </div>
  <details><summary>Controleer alle voorwaarden</summary>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:10px">
    ${[a,b].map((r,i)=>`<div><strong>Situatie ${i?'B':'A'} · ${r.verdedigd?'niet schieten':'schieten mag'}</strong><ul>${checklist.map(([k,t])=>`<li>${r.voorwaarden[k]?'✓ Ja':'✗ Nee'}: ${t}</li>`).join('')}</ul></div>`).join('')}
  </div><p>Alleen in situatie B is de romp van de verdedigster verder van de paal. Ook als haar arm dichter bij de paal komt, telt die arm niet als haar positie. Het bord gebruikt 1 meter als armlengte. Dit zijn gewone stilstaande situaties, niet de bijzondere gevallen waarbij de scheidsrechter rekening houdt met beweging, lengteverschil of spelers vlak bij de paal.</p></details>
  <p class="small">Bron: <a href="https://korfball.sport/rules">IKF, spelregels 6.3 en 6.6 (2026)</a>. In schoolvarianten kunnen andere afspraken gelden.</p>`;
}
