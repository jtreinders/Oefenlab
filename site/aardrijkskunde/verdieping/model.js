import { advance, ageBands, emptyPopulation, initialPopulation, percent } from '../bevolkingslab/model.js';
import { dauwpunt } from '../weerlab/kern/thermo.js';

const sum = numbers => numbers.reduce((a, b) => a + b, 0);
const limit = (value, low, high) => Math.min(high, Math.max(low, value));
const ratio = (value, start, duration) => limit((value - start) / duration, 0, 1);

export function transitie({ jaar, sterfte, uitstel, kindertal }) {
  let population = initialPopulation('jong');
  const reeks = [];
  for (let t = 0; t <= 80; t++) {
    const total = sum(population.flat());
    const fertility = 4.8 + (kindertal - 4.8) * ratio(t, 12 + uitstel, 25);
    const mortality = 3 + (sterfte - 3) * ratio(t, 4, 24);
    const step = advance(population, { fertility, mortality, immigration: 0, emigration: 0 });
    const bands = ageBands(population);
    reeks.push({
      year: t, total, bands, trackedBands: ageBands(emptyPopulation()), fertility, mortality,
      birthRate: 1000 * step.flows.births / total,
      deathRate: 1000 * step.flows.deaths / total,
      young: percent(sum(bands.slice(0, 4).flat()), total),
      old: percent(sum(bands.slice(13).flat()), total)
    });
    population = step.population;
  }
  return { reeks, now: reeks[jaar] };
}

export function migratie({ jaar, push, banen, wonen, dichtheid }) {
  let dorp = 42000;
  let stad = 58000;
  let rand = 0;
  let heen = 0;
  let terug = 0;
  const reeks = [{ dorp, stad, rand }];
  for (let t = 1; t <= jaar; t++) {
    heen = Math.min(dorp, Math.round(dorp * (push + banen) / 2500));
    terug = Math.round((stad + rand) * .006);
    const randVertrek = Math.round(terug * rand / (stad + rand));
    dorp += terug - heen;
    rand -= randVertrek;
    stad -= terug - randVertrek;
    const inStad = Math.min(heen, Math.max(0, 58000 + t * wonen - stad));
    stad += inStad;
    rand += heen - inStad;
    reeks.push({ dorp, stad, rand });
  }
  return { dorp, stad, rand, heen, terug, reeks, urban: (stad + rand) / 1000,
    ruimte: rand / dichtheid, pendel: Math.round(.55 * rand) };
}

export function weer({ front, rv, druk, passage }) {
  const temp = 16;
  const dew = rv === 100 ? temp : dauwpunt(temp, rv);
  // Vuistregel: ≈ 125 m per graad verschil tussen temperatuur en dauwpunt.
  const cloudBase = 125 * (temp - dew);
  const low = front !== 'hoog';
  const position = (passage - 50) / 50;
  const airLift = front === 'koud' ? 2050 * Math.exp(-((position / .35) ** 2))
    : front === 'warm' ? 1650 * Math.exp(-(((position + .28) / .64) ** 2)) : 0;
  const cloud = Math.max(0, airLift - cloudBase);
  return { temp, dew, cloudBase, airLift, cloud, low, wind: druk / 24,
    rain: cloud > 250 ? (front === 'koud' ? 'Buiig' : 'Geleidelijk') : 'Geen neerslag in dit schema' };
}

// Wind nabij het oppervlak op het noordelijk halfrond, links van de drukkern.
export function windpad({ low, wind }, cx, cy) {
  if (wind === 0) return [];
  const dy = low ? 31 : -31;
  const dx = 31 + 16 * wind;
  return [[cx - dx, cy - dy], [cx - dx, cy], [cx - dx * (low ? .8 : 1.2), cy + dy]];
}

export function klimaat({ jaar, co2, reflectie, terugkoppeling }) {
  const lambda = 3.2 - terugkoppeling;
  let temp = 0;
  let thermal = 0;
  let ice = 0;
  const reeks = [{ year: 0, temp, thermal, ice, forcing: 0, imbalance: 0, absorbed: 238, outgoing: 238, co2: 280 }];
  for (let t = 1; t <= 100; t++) {
    const concentration = 280 + (co2 - 280) * ratio(t, 0, 50);
    const solar = -340 * reflectie / 100;
    const forcing = 5.35 * Math.log(concentration / 280) + solar * ratio(t, 0, 50);
    temp += (forcing - lambda * temp) / 28;
    // Volgtrajecten voor alleen het extra signaal ten opzichte van jaar 0.
    thermal += (90 * temp - thermal) / 65;
    ice += 1.6 * temp;
    const absorbed = 238 + solar * ratio(t, 0, 50);
    const imbalance = forcing - lambda * temp;
    reeks.push({ year: t, temp, thermal, ice, forcing, imbalance, absorbed,
      outgoing: absorbed - imbalance, co2: concentration });
  }
  return { lambda, reeks, now: reeks[jaar] };
}

export function rivier({ debiet, sediment, helling, zone }) {
  const kenmerken = {
    boven: { slope: .012, width: 35, name: 'Bovenloop' },
    midden: { slope: .0018, width: 110, name: 'Middenloop' },
    beneden: { slope: .00035, width: 240, name: 'Benedenloop en delta' }
  };
  const branch = kenmerken[zone];
  const slope = branch.slope * helling / 100;
  const power = 9810 * debiet * slope / branch.width;
  // Deze index vergelijkt capaciteit en aanvoer, los van korrelgrootte.
  const capacity = Math.min(100, 100 * power / (power + 25));
  const carried = Math.min(sediment, capacity);
  const deposited = sediment - carried;
  const erosion = (capacity - carried) * .6;
  return { ...branch, power, capacity, carried, deposited, erosion,
    flood: zone !== 'boven' && debiet >= (zone === 'midden' ? 700 : 980) };
}

export function kust({ golf, hoek, zand, bescherming }) {
  const angle = hoek * Math.PI / 180;
  const net = Math.round(240 * golf ** 2.5 * Math.sin(2 * angle));
  // Een strandhoofd houdt een deel van het langstransport tegen: aan de aanvoerzijde
  // hoopt dat zand zich op, aan de lijzijde komt minder aan en slaat het strand af.
  // Een suppletie voegt volume toe aan het strand.
  const strandhoofd = bescherming === 'strandhoofd';
  const transport = Math.round(net * (strandhoofd ? .35 : 1));
  const vast = strandhoofd ? net - transport : 0;
  const supply = bescherming === 'suppletie' ? zand : 0;
  const west = strandhoofd ? 22000 + vast : 22000 + supply - transport;
  const east = strandhoofd ? 22000 - vast : 22000 + transport;
  const dune = Math.round(.13 * Math.max(0, supply - Math.abs(transport) / 4));
  return { transport, west: west - dune, east, supply, dune };
}

export function gletsjer({ jaar, sneeuw, zomer, helling }) {
  let volume = 16;
  let length = 4.8;
  const reeks = [{ volume, length }];
  const acc = sneeuw * .75;
  const ablation = Math.max(0, zomer - .5) * .38;
  const balance = acc - ablation;
  const equilibrium = limit(2400 + 145 * (zomer - 3) - 260 * (sneeuw - 1.5), 1300, 4100);
  for (let t = 0; t < jaar; t++) {
    volume = Math.max(0, volume + balance / 6);
    length = volume ? length + (4.8 * (volume / 16) ** .65 - length) / 11 : 0;
    reeks.push({ volume, length });
  }
  return { acc, ablation, balance, volume, length, reeks, equilibrium,
    flow: Math.min(100, volume ** 1.25 * helling / 16),
    erosion: volume > 0 ? Math.min(100, volume * helling / 9) : 0 };
}

export function bodem({ regen, nat, grond, beheer }) {
  const soils = {
    zand: { snelheid: 38, berging: 24, mineralen: 38 },
    leem: { snelheid: 17, berging: 47, mineralen: 66 },
    klei: { snelheid: 8, berging: 61, mineralen: 77 }
  };
  const cover = { kaal: 0, bouwland: .4, gras: .9 }[beheer];
  const soil = soils[grond];
  const start = soil.berging * nat / 100;
  const infiltrated = Math.min(regen, soil.snelheid * (1 + cover * .3));
  const runoff = regen - infiltrated;
  const stored = Math.min(soil.berging - start, infiltrated);
  const drainage = infiltrated - stored;
  return { start, runoff, stored, drainage, infiltrated, final: start + stored,
    capacity: soil.berging, erosion: Math.min(100, runoff * (1 - cover) * 1.6),
    vruchtbaarheid: Math.round(soil.mineralen * .65 + cover * 33) };
}

export const KETENS = {
  koper: { title: 'Koper', mine: ['Chili', -69, -25], alt: ['Peru', -76, -12], refinery: ['China', 118, 32],
    market: ['Nederland', 5, 52], product: 'kabels en elektriciteitsnetten',
    sources: 'https://www.usgs.gov/centers/national-minerals-information-center/copper-statistics-and-information' },
  kobalt: { title: 'Kobalt', mine: ['DR Congo', 27, -10], alt: ['Indonesië', 121, -2], refinery: ['China', 118, 32],
    market: ['Nederland', 5, 52], product: 'sommige typen lithium-ionaccu’s',
    sources: 'https://www.usgs.gov/centers/national-minerals-information-center/cobalt-statistics-and-information' },
  lithium: { title: 'Lithium', mine: ['Australië', 121, -31], alt: ['Chili', -68, -23], refinery: ['China', 118, 32],
    market: ['Nederland', 5, 52], product: 'oplaadbare accu’s',
    sources: 'https://www.usgs.gov/centers/national-minerals-information-center/lithium-statistics-and-information' }
};

export function handel({ grondstof, concentratie, uitval, hergebruik, route }) {
  const chain = KETENS[grondstof];
  const secondary = hergebruik;
  const demand = 100 - secondary;
  const fromMine = demand * concentratie / 100;
  const delivered = fromMine * (1 - uitval / 100);
  const fromAlt = demand - fromMine;
  const shortage = demand - delivered - fromAlt;
  const arriving = delivered + fromAlt + secondary;
  // Voorbeeldafstanden voor zeevervoer van Oost-Azië naar Noordwest-Europa.
  const distance = route === 'suez' ? 19500 : 25500;
  return { chain, secondary, demand, delivered, fromAlt, shortage, arriving, distance,
    oceanUnits: (delivered + fromAlt) * distance };
}
