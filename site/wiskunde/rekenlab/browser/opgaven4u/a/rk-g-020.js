// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

function modellen(a,b) {
  const product = a*b;
  return [
    {code: 'optellen', expressie: `${a} + ${b}`, uitkomst: a+b, antwoord: 'kaartjes',
      context: `In een bak liggen ${a} rode kaartjes en ${b} groene kaartjes. Hoeveel kaartjes liggen er in de bak?`},
    {code: 'aftrekken', expressie: `${a} − ${b}`, uitkomst: a-b, antwoord: 'kaartjes',
      context: `Een doos bevat ${a} kaartjes. De docent pakt er ${b} uit. Hoeveel kaartjes blijven in de doos?`},
    {code: 'vermenigvuldigen', expressie: `${a} × ${b}`, uitkomst: product, antwoord: 'kaartjes',
      context: `Er zijn ${a} doosjes met elk ${b} kaartjes. Hoeveel kaartjes zitten in alle doosjes samen?`},
    {code: 'delen-verdelen', expressie: `${product} : ${b}`, uitkomst: a, antwoord: 'kaartjes per doos',
      context: `Verdeel ${product} kaartjes gelijk over ${b} dozen. Hoeveel kaartjes komen in elke doos?`},
    {code: 'delen-groeperen', expressie: `${product} : ${a}`, uitkomst: b, antwoord: 'dozen',
      context: `Er zijn ${product} kaartjes. In een doos passen ${a} kaartjes. Hoeveel volle dozen kun je maken?`},
  ];
}

export const bewerkingBijSituatie = kandidaat('rk.g.020', ['situatie-naar-bewerking', 'bewerking-naar-situatie'], (tier, variant, trek) => {
  const b = trek(2, 4+tier*2);
  const a = b + trek(1, 4+tier*2);
  const alle = modellen(a,b);
  const toegelaten = [[0,1], [1,2], [2,3], [3,4], [0,1,2,3,4]][tier-1];
  const doel = alle[toegelaten[trek(0,toegelaten.length-1)]];
  const vanuitSituatie = variant === 'situatie-naar-bewerking';
  const vergelijk = vanuitSituatie ? [...alle.slice(0,3), doel.code === 'delen-groeperen' ? alle[4] : alle[3]]
    : alle.filter(m => m.code !== doel.code).slice(0,3).concat(doel);
  const opties = shuffle(vergelijk, trek).map(m => vanuitSituatie ? m.expressie : m.context);
  return {
    prompt: vanuitSituatie ? doel.context : `Welk verhaal past bij ${doel.expressie}?`,
    visual: {soort: 'contextsom', expressie: vanuitSituatie ? null : doel.expressie},
    velden: [
      keuze('model', vanuitSituatie ? 'Kies de passende berekening' : 'Kies de passende situatie',
        'Let op wat er wordt gevraagd: een totaal, een verschil, een hoeveelheid per doos of een aantal dozen.', opties),
      getal('waarde', 'Antwoord als getal', 'Reken pas uit nadat je de berekening bij het verhaal hebt gekozen.', {notation:'integer'}),
      keuze('eenheid', 'Eenheid van het antwoord', 'Lees in de vraag wat je telt.', ['kaartjes','kaartjes per doos','dozen']),
    ],
    oplossingen: {model: vanuitSituatie ? doel.expressie : doel.context, waarde: doel.uitkomst, eenheid: doel.antwoord},
    signalen: [variant, doel.code],
    hints: [
      'Kijk eerst naar wat je moet vinden.',
      'Zijn er groepen met hetzelfde aantal? Vraag jezelf af of je het totaal, de grootte van één groep of het aantal groepen zoekt.',
      `De berekening is ${doel.expressie}. De eenheid is ${doel.antwoord}.`,
    ],
    uitleg: `Bij deze situatie past ${doel.expressie} = ${doel.uitkomst}. De eenheid is ${doel.antwoord}.`,
  };
});
