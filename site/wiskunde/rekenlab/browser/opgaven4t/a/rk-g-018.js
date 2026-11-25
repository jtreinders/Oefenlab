// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const regels = {
  wissel: 'Verwissel de termen of factoren',
  groep: 'Groepeer de termen anders',
  verdeel: 'Verdeel het product over een som of verschil',
  verschil: 'De volgorde verandert het verschil',
  quotient: 'Na verwisselen deel je door een ander getal',
  gelijk: 'De uitkomst blijft bij verwisselen gelijk',
};

function herschrijven(tier, a, b, c) {
  if (tier === 1) return { links: `${a} + ${b}`, rechts: `${b} + □`, regel: regels.wissel, getal: a };
  if (tier === 2) return { links: `${a} × ${b}`, rechts: `${b} × □`, regel: regels.wissel, getal: a };
  if (tier === 3) return { links: `(${a} + ${b}) + ${c}`, rechts: `□ + (${b} + ${c})`, regel: regels.groep, getal: a };
  if (tier === 4) return { links: `${a} × (${b} + ${c})`, rechts: `${a} × ${b} + ${a} × □`, regel: regels.verdeel, getal: c };
  return { links: `${a} × ${10 * b - c}`, rechts: `${a} × ${10 * b} − ${a} × □`, regel: regels.verdeel, getal: c };
}

export const eigenschappen = kandidaat('rk.g.018', ['herschrijven', 'verwisseling-toetsen'], (tier, variant, trek) => {
  const a = trek(3, tier * 4 + 5);
  const b = a + trek(2, tier * 3 + 3);
  const c = trek(1, 8);
  const her = variant === 'herschrijven';
  const min = tier <= 2;
  const mag = !her && (tier === 2 || tier === 4 || tier === 5 && trek(0, 1) === 1);
  const [links, rechts, regel] = her ? [] : min
    ? [`${b} ${mag ? '+' : '−'} ${a}`, `${a} ${mag ? '+' : '−'} ${b}`, mag ? regels.gelijk : regels.verschil]
    : [`${a * b} ${mag ? '×' : ':'} ${a}`, `${a} ${mag ? '×' : ':'} ${a * b}`, mag ? regels.gelijk : regels.quotient];
  const vorm = her ? herschrijven(tier, a, b, c) : { links, rechts, regel };
  const redenen = her ? [regels.wissel, regels.groep, regels.verdeel] : [regels.verschil, regels.quotient, regels.gelijk];
  return {
    prompt: her ? 'Vul het lege vak in zodat de uitdrukkingen gelijkwaardig zijn. Kies de rekenregel die de stap verklaart.'
      : 'Blijft de waarde gelijk als je de twee getallen verwisselt? Kies een reden.',
    visual: { soort: 'uitdrukkingen', links: vorm.links, rechts: vorm.rechts },
    velden: [
      ...(her ? [getal('vak', 'Getal in het lege vak', 'Dezelfde termen of factoren moeten aan beide kanten meetellen.', {notation: 'integer'})]
        : [keuze('gelijk', 'Blijft gelijk?', 'Kijk naar het bewerkingsteken, ook als de getallen hetzelfde blijven.', ['Ja', 'Nee'])]),
      keuze('reden', 'Rekenregel of reden', 'Kijk wat er precies verandert tussen de twee uitdrukkingen.', shuffle(redenen, trek)),
    ],
    signalen: [her ? `herschrijven-${tier <= 2 ? 'wisselen' : tier === 3 ? 'groeperen' : 'verdelen'}` : 'verwisselen-beoordelen'],
    oplossingen: her ? { vak: vorm.getal, reden: vorm.regel } : { gelijk: mag ? 'Ja' : 'Nee', reden: vorm.regel },
    hints: [
      'Kijk eerst naar de bewerkingstekens en de haakjes.',
      her ? 'Vergelijk wat er is omgewisseld, anders gegroepeerd of in delen gesplitst.'
        : 'Je mag termen in een optelsom of factoren in een product verwisselen.',
      her ? `${vorm.regel}. Het getal in het vak is ${vorm.getal}.` : `${vorm.regel}.`,
    ],
    uitleg: her ? `${vorm.regel}. Met ${vorm.getal} in het vak blijven de waarden gelijk.` : `${vorm.regel}.`,
  };
});
