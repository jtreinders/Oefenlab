// Het luchtpakketje: 1 kg lucht dat met de wind over de doorsnede schuift.
// Zie overdracht/weerlab/03-simulatiemodel.md §3.2–3.3.
//
// Aannames (ook zichtbaar in de app):
// - lucht gaat óver de berg, niet eromheen; het pakketje volgt het terrein;
// - geen menging met de omgeving, geen zon, geen dag en nacht;
// - neerslagefficiëntie is een gekozen getal, geen natuurwet;
// - geen ijsfase (geen smelt- of stolwarmte);
// - uitkomst per kg lucht, niet in millimeters.
import {GRADIENT_DROOG, gradientNat, mengverhoudingVerzadigd, mengverhoudingBijRV, relatieveVochtigheid} from './thermo.mjs';
import {DOORSNEDE, terreinhoogte, zone, begrensBerghoogte} from './landschap.mjs';

export const STANDAARD = Object.freeze({
  temperatuur: 15,   // °C, lucht aan het begin (boven zee bij aanlandige wind)
  rv: 80,            // %, relatieve luchtvochtigheid boven zee
  rvLand: 50,        // %, landlucht bij aflandige wind (schematisch gekozen)
  berghoogte: 1500,  // m
  wind: 'aanlandig', // 'aanlandig' | 'aflandig'
  efficientie: 1,    // neerslagefficiëntie 0–1
  stapKm: 0.01,      // rekenstap langs de doorsnede
  maxDz: 1,          // m, grootste hoogtestap binnen één rekenstap
  uitvoerKm: 0.25    // afstand tussen bewaarde punten
});

const begrens = (v, min, max) => Math.min(max, Math.max(min, v));

export function normaliseer(invoer = {}) {
  const i = {...STANDAARD, ...invoer};
  return {
    ...i,
    temperatuur: begrens(Number(i.temperatuur), -10, 35),
    rv: begrens(Number(i.rv), 1, 100),
    rvLand: begrens(Number(i.rvLand), 1, 100),
    berghoogte: begrensBerghoogte(i.berghoogte),
    wind: i.wind === 'aflandig' ? 'aflandig' : 'aanlandig',
    efficientie: begrens(Number(i.efficientie), 0, 1)
  };
}

/** Eén hoogtestap dz (m, positief = stijgen). Past de toestand s ter plekke aan. */
export function hoogtestap(s, dz, efficientie) {
  if (dz > 0) {
    const verzadigd = s.r >= mengverhoudingVerzadigd(s.T, s.z) - 1e-12;
    s.T -= (verzadigd ? gradientNat(s.T, s.z) : GRADIENT_DROOG) * dz;
    s.z += dz;
    const over = s.r - mengverhoudingVerzadigd(s.T, s.z);
    if (over > 0) {
      s.r -= over;
      s.regen += efficientie * over;
      s.c += (1 - efficientie) * over;
      if (s.wolkenbasis === null) s.wolkenbasis = s.z;
      return efficientie * over;
    }
  } else if (dz < 0) {
    const d = -dz;
    s.z -= d;
    if (s.c > 0) {
      s.T += gradientNat(s.T, s.z) * d;
      const tekort = mengverhoudingVerzadigd(s.T, s.z) - s.r;
      const verdampt = Math.min(s.c, Math.max(tekort, 0));
      s.c -= verdampt;
      s.r += verdampt;
    } else {
      s.T += GRADIENT_DROOG * d;
    }
  }
  return 0;
}

/** Laat het pakketje over de hele doorsnede gaan. */
export function simuleer(invoer = {}) {
  const i = normaliseer(invoer);
  const {lengte} = DOORSNEDE;
  const aanlandig = i.wind === 'aanlandig';
  const start = aanlandig ? 0 : lengte;
  const richting = aanlandig ? 1 : -1;
  const z0 = terreinhoogte(start, i.berghoogte);
  const rvStart = aanlandig ? i.rv : i.rvLand;
  const r0 = mengverhoudingBijRV(rvStart, i.temperatuur, z0);
  const s = {T: i.temperatuur, z: z0, r: r0, c: 0, regen: 0, wolkenbasis: null};

  const regenPerZone = {zee: 0, loef: 0, lij: 0};
  let tempTop = s.T, zTop = s.z, wolkenbasisX = null;
  const punten = [];
  let regenSindsPunt = 0;
  const bewaar = x => {
    punten.push({x: +x.toFixed(4), z: s.z, T: s.T, r: s.r, c: s.c,
      rv: relatieveVochtigheid(s.r, s.T, s.z), regen: regenSindsPunt, zone: zone(x, i.wind)});
    regenSindsPunt = 0;
  };
  bewaar(start);

  const stappen = Math.round(lengte / i.stapKm);
  const perPunt = Math.max(1, Math.round(i.uitvoerKm / i.stapKm));
  for (let k = 1; k <= stappen; k++) {
    const x = start + richting * k * i.stapKm;
    const dzTotaal = terreinhoogte(x, i.berghoogte) - s.z;
    const n = Math.max(1, Math.ceil(Math.abs(dzTotaal) / i.maxDz));
    const basisVoor = s.wolkenbasis;
    let regenStap = 0;
    for (let j = 0; j < n; j++) regenStap += hoogtestap(s, dzTotaal / n, i.efficientie);
    if (basisVoor === null && s.wolkenbasis !== null) wolkenbasisX = x;
    regenPerZone[zone(x - richting * i.stapKm / 2, i.wind)] += regenStap; // midden van de stap
    regenSindsPunt += regenStap;
    if (s.z > zTop) { zTop = s.z; tempTop = s.T; }
    if (k % perPunt === 0 || k === stappen) bewaar(x);
  }

  const eind = punten[punten.length - 1];
  return {
    invoer: i,
    punten,
    samenvatting: {
      wolkenbasis: s.wolkenbasis,           // m, of null als er geen wolk ontstaat
      wolkenbasisX,                         // km langs de doorsnede
      regenLoef: regenPerZone.loef,         // g per kg lucht
      regenLij: regenPerZone.lij,
      regenZee: regenPerZone.zee,
      regenTotaal: s.regen,
      tempTop,                              // °C op het hoogste punt
      tempEind: eind.T,                     // °C aan het einde (lijzijde, zeeniveau)
      rvEind: eind.rv,                      // %
      rStart: r0,                           // g/kg waterdamp aan het begin
      rEind: s.r,
      wolkwaterEind: s.c,
      waterbalans: s.r + s.c + s.regen - r0 // moet 0 zijn
    }
  };
}

/** Woorden voor de hoeveelheid regen (Basis en Gevorderd). Schematische indeling, geen meetschaal. */
export const REGENKLASSEN = Object.freeze([
  {tot: 0.05, woord: 'geen'},
  {tot: 0.5, woord: 'weinig'},
  {tot: 2, woord: 'matig'},
  {tot: Infinity, woord: 'veel'}
]);

export function regenWoord(gPerKg) {
  return REGENKLASSEN.find(k => gPerKg < k.tot).woord;
}
