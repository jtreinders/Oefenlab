const maatfactor = { cm: 1, m: 100, km: 100000 };

function schaal(vraag) {
  const nummers = [...vraag.prompt.matchAll(/(\d+(?:,\d+)?) (cm|km|m)\b/g)]
    .map(([, getal, eenheid]) => {
      const [geheel, achter = ''] = getal.split(',');
      return [BigInt(geheel + achter) * BigInt(maatfactor[eenheid]), 10n ** BigInt(achter.length)];
    });
  const ratio = /1 : (\d+)/.exec(vraag.prompt);
  const factor = ratio ? BigInt(ratio[1]) : nummers[1][0] * nummers[0][1] / (nummers[0][0] * nummers[1][1]);
  const [gegeven, noemer] = nummers.at(-1);
  const naarKaart = vraag.variant === 'naar-kaart';
  const gevraagdeMaat = /in (cm|km|m)\?$/.exec(vraag.prompt)[1];
  const teller = gegeven * (naarKaart ? 1n : factor);
  const deler = noemer * BigInt(maatfactor[gevraagdeMaat]) * (naarKaart ? factor : 1n);
  return {
    afstand: Number(teller) / Number(deler),
    eenheid: gevraagdeMaat,
    ...(vraag.tier === 5 ? { oppervlaktefactor: 'Het kwadraat van het schaalgetal' } : {}),
  };
}

function volume(vraag) {
  const { maten, inhoud, inhoudEenheid, eenheid } = vraag.visual;
  const bekend = maten.filter(v => v !== null);
  if (bekend.length === 2) {
    const dm3 = inhoudEenheid === 'L' ? inhoud : inhoud / 1000;
    return { inhoud: dm3, eenheid: 'dm³', maat: dm3 / bekend[0] / bekend[1] };
  }
  const [l, b, h] = maten;
  let dozen = 0;
  for (let z = 0; z < h; z++) {
    for (let x = 0; x < l; x++) for (let y = 0; y < b; y++) dozen++;
  }
  return vraag.variant === 'blokjes' ? { lengte: l, breedte: b, hoogte: h, inhoud: dozen } : {
    inhoud: dozen, eenheid: eenheid + '³', ...(vraag.tier === 3 ? { omgezet: dozen } : {}),
  };
}

function eigenschappen(model) {
  if (model.straal) return { naam: 'bol', vlak: 0, gebogen: 1 };
  if (model.stralen) {
    const vlak = model.stralen.filter(r => r > 0).length;
    return { naam: vlak === 2 ? 'cilinder' : 'kegel', vlak, gebogen: 1 };
  }
  const { punten, vlakken } = model;
  const randen = new Set();
  for (const vlak of vlakken) {
    vlak.forEach((v, i) => randen.add([v, vlak[(i + 1) % vlak.length]].sort((a,b) => a - b).join(',')));
  }
  let naam;
  let categorieën;
  if (punten.length === 8) {
    const lengtes = Array.from(randen, rand => {
      const [a, b] = rand.split(',').map(i => punten[Number(i)]);
      return Math.hypot(...a.map((v, i) => v - b[i]));
    });
    naam = new Set(lengtes).size === 1 ? 'kubus' : 'balk';
    categorieën = naam === 'kubus' ? 'kubus, balk en prisma' : 'balk en prisma';
  } else if (vlakken.filter(v => v.length === 3).length === 2) {
    naam = 'driehoekig prisma';
    categorieën = 'prisma';
  } else {
    naam = 'vierkante piramide';
  }
  return { naam, categorieën, vlak: vlakken.length, gebogen: 0, ribben: randen.size, hoekpunten: punten.length };
}

function ruimtelijk(vraag) {
  const uit = eigenschappen(vraag.visual.model);
  return vraag.variant === 'herkennen' ? {
    vorm: uit.naam, ...(vraag.tier === 5 ? { categorieën: uit.categorieën } : {}),
  } : {
    vlak: uit.vlak, gebogen: uit.gebogen, ...(vraag.velden.some(v => v.id === 'ribben')
      ? { ribben: uit.ribben, hoekpunten: uit.hoekpunten } : {}),
  };
}

function kans(vraag) {
  const alle = vraag.visual.uitkomsten.length;
  const ster = vraag.visual.uitkomsten.filter(s => s === 'Ster').length;
  const ring = alle - ster;
  const breuk = `${ster}/${alle}`;
  let duiding = 'even waarschijnlijk als de andere uitkomst';
  if (!ster) duiding = 'onmogelijk';
  else if (!ring) duiding = 'zeker';
  else if (ster > ring) duiding = 'waarschijnlijker dan de andere uitkomst';
  else if (ster < ring) duiding = 'minder waarschijnlijk dan de andere uitkomst';
  if (vraag.variant === 'duiden') return { duiding, ...(vraag.tier >= 4 ? { breuk } : {}) };
  const procent = ster * 100 / alle;
  const komma = (ster / alle).toFixed(3).replace(/0+$/, '').replace(/\.$/, '.0').replace('.', ',');
  const antwoord = { breuk, ...(vraag.tier >= 2 ? { komma } : {}), ...(vraag.tier >= 3 ? { procent } : {}) };
  if (vraag.tier === 5) {
    const veld = vraag.velden.find(v => v.id === 'gelijk');
    const ander = Number(veld.label.match(/\d+(?:,\d+)?/)[0].replace(',', '.'));
    if (ander === ster / alle) throw Error('De referentiekans geeft het open antwoord prijs');
    const passende = veld.options.filter(percentage => Number(percentage.slice(0, -1)) / 100 === ander);
    if (passende.length !== 1) throw Error('Aantal equivalente keuzes: ' + passende.length);
    antwoord.gelijk = passende[0];
  }
  return antwoord;
}

export function orakel(vraag) {
  switch (vraag.id) {
    case 'rk.m.017': return volume(vraag);
    case 'rk.v.019': return schaal(vraag);
    case 'rk.m.030': return ruimtelijk(vraag);
    case 'rk.b.030': return kans(vraag);
    default: throw Error('Onbekende 4S-opgave');
  }
}
