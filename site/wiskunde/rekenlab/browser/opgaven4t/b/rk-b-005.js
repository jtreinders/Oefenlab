// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const waarden = (start, stap, aantal) => Array.from({length: aantal}, (_, i) => start + i * stap);

export const asschalen = kandidaat('rk.b.005', ['as-lezen', 'as-kiezen'], (tier, variant, trek) => {
  const lengte = tier >= 4 ? 7 : 6;
  const xStap = [1, 2, 4, 5, 10][tier - 1];
  const yStap = [1, 5, 10, 20, 25][tier - 1];
  const xMin = tier >= 4 ? -xStap * trek(1, 2) : 0;
  const yMin = tier === 5 ? yStap * trek(1, 3) : 0;
  const x = waarden(xMin, xStap, lengte);
  const y = waarden(yMin, yStap, lengte);
  const lezen = variant === 'as-lezen';
  const leeg = tier >= 3 ? trek(1, lengte - 2) : -1;
  const punt = [trek(2, lengte - 2), trek(2, lengte - 2)];
  const vereist = trek(lengte - 2, lengte - 1);
  const minimum = yMin + vereist * yStap;
  const mogelijkeStappen = shuffle([yStap / 2, yStap, yStap * 2], trek);
  const xVelden = [
    getal('xstap', 'Stap op de horizontale as', 'Deel het verschil tussen twee labels door het aantal intervallen.'),
    ...(tier >= 3 ? [getal('xlabel', 'Waarde bij het vraagteken op de horizontale as', 'Tel langs de gelijke horizontale intervallen.')] : []),
  ];
  return {
    prompt: lezen ? 'Lees de stapgrootte van beide assen. Vul ook de gevraagde plaats of aslabels in.'
      : `Stel een verticale schaal in. De as begint bij ${yMin}. Het hoogste gegeven is ${minimum}. Kies de kleinste stap waarmee alle waarden passen.`,
    visual: { soort: 'assen', x: lezen ? x.map((n,i) => i === leeg ? null : n) : x, y: lezen ? y : null,
      basis: yMin, punt: lezen ? punt : null, lengte, leeg, minimum },
    velden: lezen ? [
      ...xVelden, getal('ystap', 'Stap op de verticale as', 'Lees de verticale stap apart. Die mag van de horizontale verschillen.'),
      getal('xpunt', 'Horizontale waarde van P', 'Lees de waarde recht onder P.'),
      getal('ypunt', 'Verticale waarde van P', 'Lees de waarde op dezelfde hoogte als P.'),
      ...(tier >= 4 ? [getal('xmin', 'Kleinste horizontale waarde', 'Lees de eerste streep links. Die hoeft niet 0 te zijn.')] : []),
    ] : [
      keuze('ystap', 'Stap voor de verticale as', 'De eindwaarde moet groot genoeg zijn. Kies de kleinste passende stap.',
        mogelijkeStappen.map(n => String(n).replace('.', ','))),
      getal('ymax', 'Hoogste label bij die stap', 'Tel de stappen vanaf het beginlabel op.'),
      getal('xstap', 'Stap die de getoonde horizontale as al gebruikt', 'Lees de horizontale stap los van de verticale schaal.'),
    ],
    signalen: lezen ? ['stappen-aflezen', 'onafhankelijke-asschalen', ...(tier >= 4 ? ['bereik-aflezen'] : [])]
      : ['schaal-kiezen', 'onafhankelijke-asschalen'],
    oplossingen: lezen ? { xstap: xStap, ystap: yStap, xpunt: x[punt[0]], ypunt: y[punt[1]],
      ...(tier >= 3 ? {xlabel: x[leeg]} : {}), ...(tier >= 4 ? {xmin: x[0]} : {}) }
      : { ystap: String(yStap), ymax: y.at(-1), xstap: xStap },
    hints: [
      'Tel intervallen tussen de streepjes. Elke as kan een andere stap hebben.',
      lezen ? 'Neem apart op elke as het verschil tussen twee bekende labels.' : 'Vermenigvuldig een mogelijke stap met het aantal intervallen.',
      lezen ? `Horizontaal is de stap ${xStap} en verticaal ${yStap}.` : `Een stap van ${yStap} loopt van ${yMin} tot ${y.at(-1)}.`,
    ],
    uitleg: `Horizontaal is de stap ${xStap}. Verticaal is de stap ${yStap} en loopt de as van ${yMin} tot ${y.at(-1)}.`,
  };
});
