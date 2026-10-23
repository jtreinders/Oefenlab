// Wetenschappelijke tests van de Weerlab-rekenkern. Draaien met: node bronnen/weerlab/tests/model.mjs
// De referentiewaarden komen uit overdracht/weerlab/referentie-regenschaduw.md (23 oktober 2026).
import assert from 'node:assert/strict';
import {dampdrukVerzadigd, gradientNat, GRADIENT_DROOG, dauwpunt, mengverhoudingBijRV, relatieveVochtigheid} from '../kern/thermo.mjs';
import {terreinhoogte, zone, profiel, DOORSNEDE} from '../kern/landschap.mjs';
import {simuleer, regenWoord, normaliseer} from '../kern/pakketje.mjs';
import {VUISTREGEL} from '../kern/eenheden.mjs';

let controles = 0;
const dicht = (a, b, tol, wat) => { controles++; assert(Math.abs(a - b) <= tol, `${wat}: ${a} ≠ ${b} (marge ${tol})`); };
const waar = (v, wat) => { controles++; assert(v, wat); };

// 1. Thermodynamica tegen bekende waarden
// Verzadigingsdampdruk boven water (hPa), gangbare tabelwaarden.
for (const [T, e] of [[0, 6.11], [10, 12.28], [20, 23.39], [30, 42.46]]) dicht(dampdrukVerzadigd(T), e, e * 0.005, `dampdruk ${T} °C`);
dicht(GRADIENT_DROOG * 1000, 9.77, 0.05, 'droogadiabatisch °C/km');
// Natadiabatisch bij ± 1000 hPa: afgeronde, gangbare leerboekwaarden; marge 0,3 °C/km.
for (const [T, G] of [[0, 6.4], [10, 5.3], [20, 4.3], [30, 3.6]]) dicht(gradientNat(T, 110) * 1000, G, 0.3, `natadiabatisch ${T} °C`);
// Natadiabatisch is altijd kleiner dan droogadiabatisch.
for (let T = -10; T <= 35; T += 5) waar(gradientNat(T, 0) < GRADIENT_DROOG, `nat < droog bij ${T} °C`);
// Dauwpunt: 20 °C en 60 % geeft ± 12 °C; bij 100 % gelijk aan de temperatuur.
dicht(dauwpunt(20, 60), 12, 0.1, 'dauwpunt 20 °C 60 %');
dicht(dauwpunt(15, 100), 15, 1e-9, 'dauwpunt bij verzadiging');
dicht(relatieveVochtigheid(mengverhoudingBijRV(73, 12, 500), 12, 500), 73, 1e-9, 'RV heen en terug');

// 2. Landschap
dicht(terreinhoogte(5, 2000), 0, 0, 'zee is 0 m');
dicht(terreinhoogte(DOORSNEDE.bergkam, 2000), 2000, 1e-9, 'top op de bergkam');
dicht(terreinhoogte(DOORSNEDE.bergkam, 9999), DOORSNEDE.berghoogteMax, 1e-9, 'berghoogte begrensd');
dicht(terreinhoogte(DOORSNEDE.lengte, 3000), 0, 0, 'binnenland op zeeniveau');
dicht(terreinhoogte(DOORSNEDE.kust + 1e-6, 3000), 0, 0.01, 'geen klif bij de kust');
waar(zone(20, 'aanlandig') === 'loef' && zone(35, 'aanlandig') === 'lij', 'zones aanlandig');
waar(zone(20, 'aflandig') === 'lij' && zone(35, 'aflandig') === 'loef', 'zones aflandig');
waar(profiel(1500).length === 201, 'profiel om de 250 m');

// 3. Referentietabel A: 15 °C, 80 %, efficiëntie 1
const tabelA = [
  [0, null, 0, 15.0, 15.0, 80], [500, 420, 0.15, 10.5, 15.4, 77], [1000, 420, 1.07, 7.9, 17.6, 59],
  [1500, 420, 1.96, 5.2, 19.8, 45], [2000, 420, 2.81, 2.4, 21.9, 34], [3000, 420, 4.37, -3.6, 25.7, 20]
];
for (const [H, basis, regen, top, lij, rv] of tabelA) {
  const s = simuleer({berghoogte: H}).samenvatting;
  if (basis === null) waar(s.wolkenbasis === null, `geen wolk bij ${H} m`); else dicht(s.wolkenbasis, basis, 15, `wolkenbasis ${H} m`);
  dicht(s.regenLoef, regen, 0.05, `regen loef ${H} m`);
  dicht(s.tempTop, top, 0.2, `temperatuur top ${H} m`);
  dicht(s.tempEind, lij, 0.2, `temperatuur lijzijde ${H} m`);
  dicht(s.rvEind, rv, 1, `RV lijzijde ${H} m`);
  dicht(s.regenLij, 0, 1e-12, `geen regen lijzijde ${H} m`);
}
// Efficiëntie 0,5 bij 1500 m
{ const s = simuleer({berghoogte: 1500, efficientie: 0.5}).samenvatting;
  dicht(s.tempEind, 17.4, 0.2, 'lijzijde E=0,5'); dicht(s.rvEind, 60, 1, 'RV lijzijde E=0,5'); dicht(s.regenLoef, 0.98, 0.05, 'regen E=0,5'); }

// 4. Referentietabel B: berg 2000 m, 15 °C, wisselende RV
for (const [rv, basis, regen, lij, rvLij] of [[40, 1640, 0.51, 16.2, 33], [60, 950, 1.71, 19.2, 34], [80, 420, 2.81, 21.9, 34], [95, 100, 3.57, 23.8, 35]]) {
  const s = simuleer({berghoogte: 2000, rv}).samenvatting;
  dicht(s.wolkenbasis, basis, 15, `wolkenbasis RV ${rv}`); dicht(s.regenLoef, regen, 0.05, `regen RV ${rv}`);
  dicht(s.tempEind, lij, 0.2, `lijzijde RV ${rv}`); dicht(s.rvEind, rvLij, 1, `RV lijzijde bij RV ${rv}`);
}

// 5. Tabel C: vwo-opgave, en vergelijking met de schoolvuistregels
{ const rv = 100 * dampdrukVerzadigd(12) / dampdrukVerzadigd(20);
  const s = simuleer({temperatuur: 20, rv, berghoogte: 2000}).samenvatting;
  dicht(s.wolkenbasis, 990, 15, 'vwo wolkenbasis'); dicht(s.tempTop, 5.1, 0.2, 'vwo top'); dicht(s.tempEind, 24.6, 0.2, 'vwo lijzijde');
  const basisSchool = VUISTREGEL.wolkenbasis * (20 - 12);
  const topSchool = 20 - VUISTREGEL.droog * basisSchool / 100 - VUISTREGEL.nat * (2000 - basisSchool) / 100;
  dicht(basisSchool, 1000, 0, 'vuistregel wolkenbasis'); dicht(topSchool, 5, 1e-9, 'vuistregel top');
  dicht(topSchool + VUISTREGEL.droog * 20, 25, 1e-9, 'vuistregel lijzijde');
  waar(Math.abs(s.tempEind - 25) < 1, 'model en vuistregel binnen 1 °C bij deze opgave'); }

// 6. Behoud van water en fysische grenzen, over een raster van instellingen
let gevallen = 0;
for (const wind of ['aanlandig', 'aflandig'])
  for (const T of [0, 15, 30]) for (const rv of [30, 70, 100]) for (const H of [0, 700, 1800, 3000]) for (const efficientie of [0, 0.5, 1]) {
    const res = simuleer({temperatuur: T, rv, berghoogte: H, wind, efficientie, stapKm: 0.05});
    const s = res.samenvatting;
    dicht(s.waterbalans, 0, 1e-9, `waterbalans ${wind} ${T} ${rv} ${H} ${efficientie}`);
    waar(res.punten.every(p => p.rv <= 100 + 1e-6), `RV ≤ 100 % ${wind} ${T} ${rv} ${H}`);
    waar(res.punten.every(p => p.r >= 0 && p.c >= -1e-12 && Number.isFinite(p.T)), `geen negatieve of ongeldige waarden`);
    waar(s.regenTotaal >= 0 && s.regenZee === 0, 'geen regen boven zee (vlak terrein)');
    if (efficientie === 0) dicht(s.regenTotaal, 0, 1e-12, 'efficiëntie 0 geeft geen regen');
    gevallen++;
  }

// 7. Monotonie: hogere berg → nooit minder regen aan de loefzijde, nooit koeler aan de lijzijde
for (const rv of [50, 80, 95]) {
  let vorige = null;
  for (let H = 0; H <= 3000; H += 100) {
    const s = simuleer({berghoogte: H, rv, stapKm: 0.05}).samenvatting;
    if (vorige) { waar(s.regenLoef >= vorige.regenLoef - 1e-9, `meer regen bij hogere berg (${rv} %, ${H} m)`);
      waar(s.tempEind >= vorige.tempEind - 1e-9, `warmer aan lijzijde bij hogere berg (${rv} %, ${H} m)`); }
    vorige = s;
  }
}
// Vochtiger lucht → meer regen
{ let vorige = -1; for (let rv = 30; rv <= 100; rv += 5) { const s = simuleer({berghoogte: 2000, rv, stapKm: 0.05}).samenvatting; waar(s.regenLoef >= vorige - 1e-9, `meer regen bij RV ${rv}`); vorige = s.regenLoef; } }

// 8. Droge lucht die niet verzadigd raakt: geen regen, lijzijde even warm als het begin
{ const s = simuleer({rv: 30, berghoogte: 800}).samenvatting;
  waar(s.wolkenbasis === null, 'droge lucht: geen wolk'); dicht(s.regenTotaal, 0, 0, 'droge lucht: geen regen');
  dicht(s.tempEind, 15, 0.01, 'droge lucht: geen föhn'); dicht(s.rvEind, 30, 0.01, 'droge lucht: RV terug'); }

// 9. Windrichting
{ const aan = simuleer({berghoogte: 1500}), af = simuleer({berghoogte: 1500, wind: 'aflandig'});
  waar(af.punten[0].x === DOORSNEDE.lengte && af.punten.at(-1).x === 0, 'aflandig loopt van land naar zee');
  dicht(af.punten[0].rv, normaliseer().rvLand, 1e-9, 'aflandig start met landlucht');
  waar(af.samenvatting.regenTotaal < aan.samenvatting.regenTotaal, 'aflandig: minder regen dan aanlandig');
  const kustkantAf = af.punten.filter(p => p.x > DOORSNEDE.kust && p.x < DOORSNEDE.bergkam).reduce((t, p) => t + p.regen, 0);
  dicht(kustkantAf, 0, 1e-12, 'aflandig: geen regen tussen kust en bergkam');
  const kustkantAan = aan.punten.filter(p => p.x > DOORSNEDE.kust && p.x <= DOORSNEDE.bergkam).reduce((t, p) => t + p.regen, 0);
  dicht(kustkantAan, aan.samenvatting.regenLoef, 1e-9, 'aanlandig: regen valt tussen kust en bergkam');
  // Spiegelbeeld: met dezelfde startlucht geeft aflandig hetzelfde als aanlandig (symmetrische berg).
  const spiegel = simuleer({berghoogte: 1500, wind: 'aflandig', rvLand: 80}).samenvatting;
  dicht(spiegel.tempEind, aan.samenvatting.tempEind, 0.05, 'symmetrie aan/aflandig'); }

// 10. Gevoeligheid voor de rekenstap
for (const H of [1000, 3000]) {
  const fijn = simuleer({berghoogte: H, stapKm: 0.005, maxDz: 0.5}).samenvatting;
  const grof = simuleer({berghoogte: H, stapKm: 0.1, maxDz: 10}).samenvatting;
  dicht(grof.tempEind, fijn.tempEind, 0.1, `stapgrootte lijzijde ${H} m`);
  dicht(grof.regenLoef, fijn.regenLoef, 0.02, `stapgrootte regen ${H} m`);
}

// 11. Invoer begrenzen en regenwoorden
{ const i = normaliseer({temperatuur: 99, rv: -5, berghoogte: 5000, wind: 'x', efficientie: 3});
  waar(i.temperatuur === 35 && i.rv === 1 && i.berghoogte === 3000 && i.wind === 'aanlandig' && i.efficientie === 1, 'invoer begrensd'); }
waar(['geen', 'weinig', 'matig', 'veel'].join() === [0, 0.2, 1, 3].map(regenWoord).join(), 'regenwoorden');
waar(regenWoord(simuleer({berghoogte: 500}).samenvatting.regenLoef) === 'weinig', '500 m geeft weinig regen');

// 12. Snelheid: één simulatie moet ruim binnen een schuifbeweging passen
{ simuleer(); const t = performance.now(); for (let k = 0; k < 20; k++) simuleer({berghoogte: 100 * k}); const ms = (performance.now() - t) / 20;
  waar(ms < 25, `één simulatie duurt ${ms.toFixed(1)} ms`); }

console.log(JSON.stringify({resultaat: 'geslaagd', controles, rasterGevallen: gevallen}, null, 2));
