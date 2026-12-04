// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../opgaven4s/a/opgave.js';

const toon = n => String(n).replace('.', ',');
const stappen = [[1, 2, 5], [2, 5, 10], [0.2, 0.5, 2], [0.1, 0.2, 0.5], [0.25, 0.5, 2.5]];
const exact = n => Number(n.toFixed(3));

const schaal = kandidaat('rk.m.008', ['aflezen', 'schaalstap', 'startwaarde'], (tier, variant, trek) => {
  const reeks = stappen[tier - 1];
  const stap = reeks[trek(0, reeks.length - 1)];
  const count = 2 * trek(3, 5);
  const vak = trek(1, count - 2);
  const mark = vak >= count / 2 ? vak + 1 : vak;
  const start = tier === 1 && variant !== 'startwaarde' && trek(0, 1) === 0 ? 0 : exact(stap * trek(2, 10 + tier));
  const end = exact(start + stap * count);
  const eenheid = ['cm', 'g', 'mL'][trek(0, 2)];
  const wijzer = exact(start + stap * mark);
  const gegeven = variant === 'startwaarde';
  const visual = {
    soort: 'meetschaal',
    schaal: {
      end: toon(end), count, mark, ...(gegeven ? { stap: toon(stap) } : { start: toon(start) }),
      labelEvery: count / 2, orientation: tier > 1 && trek(0, 1) ? 'vertical' : 'horizontal',
    },
    eenheid, verbergStart: gegeven,
  };
  const hints = {
    aflezen: 'Bereken eerst de waarde van één interval. Tel daarna vanaf een getallabel naar de pijl.',
    schaalstap: 'Trek twee opeenvolgende getallabels van elkaar af. Deel dat verschil door het aantal intervallen ertussen.',
    startwaarde: 'Tel vanaf de pijl terug naar het eerste streepje. Trek per interval één schaalstap af.',
  };
  const hint = hints[variant];
  const [prompt, label, waarde, uitleg] = {
    aflezen: ['Welke waarde wijst de pijl aan?', 'Aflezing', wijzer,
      `${toon(start)} + ${mark} × ${toon(stap)} = ${toon(wijzer)} ${eenheid}.`],
    schaalstap: ['Hoeveel stelt één interval tussen twee aangrenzende streepjes voor?', 'Schaalstap', stap,
      `(${toon(end)} − ${toon(start)}) ÷ ${count} = ${toon(stap)} ${eenheid}.`],
    startwaarde: [`De pijl wijst ${toon(wijzer)} ${eenheid} aan. Elk interval is ${toon(stap)} ${eenheid}. Welke waarde staat bij het eerste streepje?`,
      'Eerste streepje', start, `${toon(wijzer)} − ${mark} × ${toon(stap)} = ${toon(start)} ${eenheid}.`],
  }[variant];
  return { prompt, velden: [getal('waarde', label + ' in ' + eenheid, hint)], oplossingen: { waarde },
    visual, signalen: [variant], hints: [hint], uitleg };
});

export const kandidaten = [schaal];
