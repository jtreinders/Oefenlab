// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const reeks = n => Array.from({length: n}, (_, i) => i);
const hoogtes = matrix => matrix[0].map((_, i) => Math.max(...matrix.map(rij => rij[i])));

function aanzichtopties(profiel, maximum, trek) {
  const mogelijkheden = [profiel];
  const gezien = new Set([JSON.stringify(profiel)]);
  function voegToe(alternatief) {
    const sleutel = JSON.stringify(alternatief);
    if (gezien.has(sleutel)) return;
    gezien.add(sleutel);
    mogelijkheden.push(alternatief);
  }
  for (let i = 0; i < 12 && mogelijkheden.length < 3; i++) {
    voegToe(profiel.map(rij => rij.map(hoogte => trek(0, 1) ? hoogte : trek(0, maximum))));
  }
  for (let vak = 0; vak < 2 && mogelijkheden.length < 3; vak++) {
    voegToe(profiel.map((rij, i) => rij.map((hoogte, j) =>
      i === 0 && j === vak ? (hoogte + 1) % (maximum + 1) : hoogte)));
  }
  return shuffle(mogelijkheden, trek).map((matrix, i) => ({ id: String.fromCharCode(65 + i), matrix }));
}

export const aanzichten = kandidaat('rk.m.031', ['aanzicht', 'kijklijn'], (tier, variant, trek) => {
  const n = [2,3,3,4,4][tier - 1];
  const hoogte = tier <= 2 ? 2 : tier === 3 ? 3 : 4;
  const stapels = reeks(n).map(() => reeks(n).map(() => trek(0, hoogte)));
  const aanzicht = variant === 'aanzicht';
  const kant = tier === 1 ? 'voor' : tier === 2 ? 'links' : ['voor','links','boven'][trek(0, 2)];
  const profiel = kant === 'boven' ? stapels.map(rij => rij.map(h => Number(h > 0)))
    : [kant === 'links' ? stapels.map(rij => Math.max(...rij)) : hoogtes(stapels)];
  const zichtHoogte = trek(1, hoogte);
  const kolom = trek(0, n - 1);
  const vanAchter = tier >= 4 && trek(0, 1) === 1;
  const volgorde = reeks(n);
  if (vanAchter) volgorde.reverse();
  const bezet = volgorde.filter(rij => stapels[rij][kolom] >= zichtHoogte);
  const eerst = bezet.length ? String(bezet[0] + 1) : 'Geen';
  const opties = aanzicht ? aanzichtopties(profiel, kant === 'boven' ? 1 : hoogte, trek) : [];
  const juist = opties.find(keuze => keuze.matrix === profiel);
  return {
    prompt: aanzicht
      ? `Gebruik het bouwplan. Kies het aanzicht van ${kant === 'boven' ? 'bovenaf' : kant === 'links' ? 'links' : 'voren'}. Elke waarde is de hoogte van een stapel blokjes.${kant === 'links' ? ' De linkerkant van het aanzicht begint bij rij 1.' : ''}`
      : `Kijk vanaf ${vanAchter ? 'de achterkant' : 'de voorkant'} door kolom ${kolom + 1} op hoogte ${zichtHoogte}. Welke rij zie je als eerste op die lijn?`,
    visual: { soort: 'aanzichten', stapels, kant, kolom, zichtHoogte, vanAchter, opties },
    velden: aanzicht ? [
      keuze('aanzicht', 'Aanzicht', 'Volg de kijkrichting. Bij een zijaanzicht is per rij of kolom alleen de hoogste stapel bepalend.',
        opties.map(({id}) => id)),
    ] : [
      keuze('rij', 'Eerste zichtbare rij', 'Zoek vanaf de aangegeven zijde. Een stapel moet hoog genoeg zijn om je kijklijn te raken.',
        [...reeks(n).map(i => String(i+1)), 'Geen']),
      getal('verborgen', 'Aantal blokjes op die lijn achter het eerste blokje',
        'Tel ook blokjes op dezelfde lijn die door het eerste blokje worden afgedekt.', { notation: 'integer' }),
    ],
    signalen: aanzicht ? [`aanzicht-${kant}`] : ['kijklijn', 'verborgen-blokjes'],
    oplossingen: aanzicht ? { aanzicht: juist.id } : {rij: eerst, verborgen: Math.max(0, bezet.length - 1)},
    hints: [
      'Zoek eerst de pijl voor jouw kijkrichting.',
      aanzicht ? 'Van boven zie je bezette plekken. Van voren of opzij zie je per lijn tot aan de hoogste stapel.'
        : 'Volg precies één kolom van dichtbij naar veraf. Een te lage stapel blokkeert het zicht niet.',
      aanzicht ? `Het juiste aanzicht is ${juist.id}.` : `Op de opgegeven hoogte zie je als eerste: ${eerst}.`,
    ],
    uitleg: aanzicht ? `Aanzicht ${juist.id} past bij de aangegeven kijkrichting.` : bezet.length ? `Eerst zichtbaar: rij ${eerst}. Daarachter liggen nog ${bezet.length - 1} blokjes op deze lijn.` : 'Op deze kijklijn ligt geen enkel blokje.',
  };
});
