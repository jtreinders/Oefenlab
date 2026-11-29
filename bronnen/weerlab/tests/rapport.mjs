// Maakt het fase-1-rapport: tabellen (JSON) en een grafiek langs de doorsnede (SVG).
// Draaien met: node bronnen/weerlab/tests/rapport.mjs  → schrijft naar overdracht/weerlab/fase1/
import {writeFileSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import {simuleer, regenWoord} from '../kern/pakketje.mjs';
import {DOORSNEDE, profiel} from '../kern/landschap.mjs';

const uit = join(dirname(fileURLToPath(import.meta.url)), '../../../overdracht/weerlab/fase1');
mkdirSync(uit, {recursive: true});
const komma = (v, d = 1) => v === null ? '—' : v.toFixed(d).replace('.', ',').replace(/^-(?=[1-9]|0,0*[1-9])/, '−').replace(/^-/, '');

// Tabellen
const rij = (label, invoer) => {
  const s = simuleer(invoer).samenvatting;
  return {label, invoer, wolkenbasis_m: s.wolkenbasis === null ? null : Math.round(s.wolkenbasis),
    regen_loef_g_per_kg: +s.regenLoef.toFixed(3), regen_woord: regenWoord(s.regenLoef),
    temp_top_C: +s.tempTop.toFixed(2), temp_lijzijde_C: +s.tempEind.toFixed(2), rv_lijzijde_pct: +s.rvEind.toFixed(1),
    waterbalans: s.waterbalans};
};
const tabellen = {
  berghoogte: [0, 500, 1000, 1500, 2000, 2500, 3000].map(H => rij(`berg ${H} m`, {berghoogte: H})),
  luchtvochtigheid: [30, 40, 60, 80, 95, 100].map(rv => rij(`RV ${rv} %`, {berghoogte: 2000, rv})),
  temperatuur: [0, 10, 20, 30].map(T => rij(`${T} °C`, {berghoogte: 2000, temperatuur: T})),
  windrichting: [rij('aanlandig', {berghoogte: 1500}), rij('aflandig (landlucht 50 %)', {berghoogte: 1500, wind: 'aflandig'})],
  efficientie: [1, 0.75, 0.5, 0.25, 0].map(e => rij(`efficiëntie ${String(e).replace('.', ',')}`, {berghoogte: 1500, efficientie: e}))
};
writeFileSync(join(uit, 'resultaten.json'), JSON.stringify({gemaakt: new Date().toISOString().slice(0, 10), standaard: '15 °C, 80 % RV, aanlandig, efficiëntie 1', tabellen}, null, 2) + '\n');

// Tabellen ook als Markdown, leesbaar op GitHub
const md = ['# Fase 1 — uitkomsten van de rekenkern', '', 'Automatisch gemaakt door `bronnen/weerlab/tests/rapport.mjs`. Standaard: 15 °C, 80 % RV, aanlandige wind, neerslagefficiëntie 1.', ''];
for (const [naam, rijen] of Object.entries(tabellen)) {
  md.push(`## ${{berghoogte: 'Berghoogte (RV 80 %)', luchtvochtigheid: 'Luchtvochtigheid (berg 2000 m)', temperatuur: 'Temperatuur (berg 2000 m, RV 80 %)', windrichting: 'Windrichting (berg 1500 m)', efficientie: 'Neerslagefficiëntie (berg 1500 m)'}[naam]}`, '', '| Situatie | Wolkenbasis | Regen loefzijde (g/kg) | In woorden | Top | Lijzijde | RV lijzijde |', '|---|---:|---:|---|---:|---:|---:|');
  for (const r of rijen) md.push(`| ${r.label} | ${r.wolkenbasis_m === null ? 'geen wolk' : r.wolkenbasis_m + ' m'} | ${komma(r.regen_loef_g_per_kg, 2)} | ${r.regen_woord} | ${komma(r.temp_top_C)} °C | ${komma(r.temp_lijzijde_C)} °C | ${komma(r.rv_lijzijde_pct, 0)} % |`);
  md.push('');
}
writeFileSync(join(uit, 'resultaten.md'), md.join('\n'));

// Grafiek: drie panelen langs de doorsnede, drie berghoogtes
const W = 900, L = 70, R = 20, PW = W - L - R;
const kleuren = {500: '#7a5a12', 1500: '#1d4f9a', 3000: '#b3261e'};
const runs = [500, 1500, 3000].map(H => ({H, res: simuleer({berghoogte: H})}));
const X = x => L + x / DOORSNEDE.lengte * PW;
const paneel = (top, hoogte, titel, eenheid, min, max, stap, f, extra = () => '') => {
  const Y = v => top + hoogte - (v - min) / (max - min) * hoogte;
  let o = `<text x="${L}" y="${top - 10}" font-size="15" font-weight="700" fill="#16233b">${titel}</text>`;
  o += `<rect x="${L}" y="${top}" width="${PW}" height="${hoogte}" fill="#fff" stroke="#c9d4e5"/>`;
  for (let v = min; v <= max + 1e-9; v += stap) o += `<line x1="${L}" x2="${L + PW}" y1="${Y(v)}" y2="${Y(v)}" stroke="#eef2f8"/><text x="${L - 8}" y="${Y(v) + 4}" font-size="12" text-anchor="end" fill="#55647e">${komma(v, 0)}</text>`;
  o += `<text x="16" y="${top + hoogte / 2}" font-size="12" fill="#55647e" transform="rotate(-90 16 ${top + hoogte / 2})" text-anchor="middle">${eenheid}</text>`;
  o += extra(Y);
  for (const {H, res} of runs) o += `<polyline fill="none" stroke="${kleuren[H]}" stroke-width="2.5" points="${f(res, H).map(([x, v]) => `${X(x).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}"/>`;
  return o;
};
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 860" font-family="Atkinson Hyperlegible, Verdana, sans-serif">`;
svg += `<title>Weer en klimaat fase 1: temperatuur, luchtvochtigheid en regen langs de doorsnede</title><rect width="${W}" height="860" fill="#f3f6fb"/>`;
svg += `<text x="${L}" y="30" font-size="19" font-weight="700" fill="#16233b">Rekenkern fase 1 — lucht van 15 °C en 80 % waait van zee over de berg</text>`;
svg += runs.map(({H}, k) => `<rect x="${L + k * 150}" y="44" width="18" height="6" fill="${kleuren[H]}"/><text x="${L + 24 + k * 150}" y="52" font-size="13" fill="#16233b">berg ${H} m</text>`).join('');
svg += `<text x="${L + 470}" y="52" font-size="13" fill="#55647e">wind →  ·  stippellijn = wolkenbasis</text>`;
svg += paneel(90, 170, 'Terrein en hoogte van het luchtpakketje', 'hoogte (m)', 0, 3000, 500,
  res => res.punten.map(p => [p.x, p.z]),
  Y => `<rect x="${L}" y="${Y(0) - 3}" width="${X(DOORSNEDE.kust) - L}" height="3" fill="#4f86bd"/><text x="${L + 8}" y="${Y(0) - 8}" font-size="12" fill="#16233b">zee</text><line x1="${L}" x2="${L + PW}" y1="${Y(422)}" y2="${Y(422)}" stroke="#16233b" stroke-dasharray="5 4"/>`);
svg += paneel(310, 170, 'Temperatuur van het pakketje', '°C', -5, 30, 5, res => res.punten.map(p => [p.x, p.T]));
svg += paneel(530, 150, 'Relatieve luchtvochtigheid', '%', 0, 100, 20, res => res.punten.map(p => [p.x, p.rv]));
// regen per km als staafjes
const regenTop = 730, regenH = 90;
svg += `<text x="${L}" y="${regenTop - 10}" font-size="15" font-weight="700" fill="#16233b">Regen per stuk van 250 m (g per kg lucht)</text><rect x="${L}" y="${regenTop}" width="${PW}" height="${regenH}" fill="#fff" stroke="#c9d4e5"/>`;
const maxRegen = Math.max(...runs.flatMap(r => r.res.punten.map(p => p.regen)));
runs.forEach(({H, res}, k) => res.punten.forEach(p => { if (p.regen > 0) { const h = p.regen / maxRegen * (regenH - 10); svg += `<rect x="${(X(p.x) - 4 + k * 2.6).toFixed(1)}" y="${(regenTop + regenH - h).toFixed(1)}" width="2.4" height="${h.toFixed(1)}" fill="${kleuren[H]}"/>`; } }));
for (let x = 0; x <= 50; x += 10) svg += `<text x="${X(x)}" y="${regenTop + regenH + 18}" font-size="12" text-anchor="middle" fill="#55647e">${x} km</text>`;
svg += `<text x="${L}" y="852" font-size="12" fill="#55647e">Alle lijnen berekend door de rekenkern. Hoogte en afstand zijn modelwaarden; regen per kg lucht, niet in millimeters.</text></svg>`;
writeFileSync(join(uit, 'profiel.svg'), svg);
console.log(`rapport geschreven naar ${uit}`);
