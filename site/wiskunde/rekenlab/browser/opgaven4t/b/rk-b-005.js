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

const metingen = [
  {
    situatie: 'Je zet de kraan open. Je kiest meetmomenten in seconden (s). Je meet de hoeveelheid water in milliliter (mL).',
    horizontaal: ['tijd','s'], verticaal: ['hoeveelheid water','mL'], stappen: [20,40,50,80,100],
  },
  {
    situatie: 'Je laat een fietser afstanden in meters (m) afleggen. Je meet bij elke gekozen afstand de tijd in seconden (s).',
    horizontaal: ['afstand','m'], verticaal: ['tijd','s'], stappen: [2,4,6,8,10],
  },
  {
    situatie: 'Je kiest meetmomenten in minuten (min). Je meet hoe warm het water is in graden Celsius (°C).',
    horizontaal: ['tijd','min'], verticaal: ['temperatuur','°C'], stappen: [2,4,6,8,10],
  },
];
const effect = 'P staat lager in het rooster. De gemeten waarde blijft gelijk.';
const veranderdeWaarde = 'P staat lager in het rooster. De gemeten waarde is kleiner.';

export const meetassen = kandidaat('rk.b.005', ['as-lezen'], (tier, variant, trek) => {
  const {situatie,horizontaal,verticaal,stappen} = metingen[trek(0,metingen.length-1)];
  const [xgrootheid,xEenheid] = horizontaal;
  const [ygrootheid,yEenheid] = verticaal;
  const xstap = [1,2,4,5,10][tier-1];
  const ystap = stappen[tier-1];
  const xmin = tier>=4 ? xstap*trek(1,2) : 0;
  const ymin = tier>=4 ? ystap*trek(1,2) : 0;
  const lengte = 6;
  const x = waarden(xmin,xstap,lengte);
  const y = waarden(ymin,ystap,lengte);
  const yRuim = waarden(ymin,2*ystap,lengte);
  const punten = x.slice(0,-1).map((_,i)=>[i,i+.5]);
  const markering = trek(1,punten.length-1);
  const punt = punten[markering];
  const ypunt = ymin+punt[1]*ystap;
  const eenheden = [xEenheid,yEenheid,'kg'];
  const grootheden = [xgrootheid,ygrootheid,'massa'];
  const asEenheid = (id,label,verwisseld) => ({
    ...keuze(id,`Eenheid op de ${label} as`,'Kijk welke grootheid bij deze as hoort. Zoek daarna de bijbehorende eenheid.',shuffle(eenheden,trek)),
    fouten:{[verwisseld]:'Je gebruikt de eenheid van de andere as. Kijk nog eens welke grootheid op deze as staat.'},
  });
  const yAsFout = 'Je telt de roosterstappen als losse eenheden. Vermenigvuldig de afstand in stappen met de stapgrootte.';
  return {
    prompt: `${situatie} Grafiek A en B tonen dezelfde meetpunten. Zet op de horizontale as wat je kiest en op de verticale as wat je meet.`,
    visual:{soort:'assen',x,y,punt,punten,lengte,meetgrafiek:{yRuim}},
    velden:[
      keuze('xgrootheid','Grootheid op de horizontale as','Wat kies je vóór je gaat meten?',shuffle(grootheden,trek)),
      asEenheid('xeenheid','horizontale',yEenheid),
      keuze('ygrootheid','Grootheid op de verticale as','Wat lees je tijdens het meten af?',shuffle(grootheden,trek)),
      asEenheid('yeenheid','verticale',xEenheid),
      getal('xstap','Stapgrootte op de horizontale as','Neem het verschil tussen twee labels naast elkaar.'),
      getal('ystap','Stapgrootte op de verticale as in A','Bekijk de labels op de verticale as van grafiek A.'),
      ...(tier>=4 ? [getal('xmin','Kleinste horizontale waarde','Lees het eerste label links.')] : []),
      {
        ...getal('ypunt','Verticale meetwaarde van P in A','P staat halverwege twee streepjes. Neem het onderste label plus een halve stap.'),
        fouten:{[punt[1]]:yAsFout},
      },
      getal('ypuntB','Verticale meetwaarde van P in B','Lees P af met de stapgrootte van grafiek B. Gebruik de labels van B.'),
      {
        ...keuze('effect','Wat verandert door de grotere stap op de verticale as?', 'Vergelijk de plaats in het rooster en de waarde die je afleest.',shuffle([
          effect,veranderdeWaarde,'P staat hoger in het rooster. De gemeten waarde blijft gelijk.',
        ],trek)),
        fouten:{[veranderdeWaarde]:'De grotere stap verandert de hoogte op het papier. Beide grafieken tonen dezelfde meting.'},
      },
    ],
    oplossingen:{xgrootheid,xeenheid:xEenheid,ygrootheid,yeenheid:yEenheid,xstap,ystap,ypunt,ypuntB:ypunt,effect,...(tier>=4?{xmin}:{})},
    signalen:['stappen-aflezen','onafhankelijke-asschalen','asgrootheden-en-eenheden',...(tier>=4?['bereik-aflezen']:[])],
    hints:[
      'Bepaal eerst wat je kiest en wat je meet. Zoek bij elke grootheid de eigen eenheid.',
      'Tel de vakken tussen twee bekende waarden. Een halve stap is de helft van de stapgrootte.',
      'Een grotere verticale stap maakt dezelfde meetwaarde lager in het rooster als het beginlabel gelijk blijft.',
    ],
    uitleg:`Horizontaal lees je ${xgrootheid} in ${xEenheid}, met stap ${xstap}. Verticaal lees je ${ygrootheid} in ${yEenheid}. In A is de stap ${ystap}. P staat tussen ${ypunt-ystap/2} en ${ypunt+ystap/2}. De meetwaarde is ${ypunt} ${yEenheid}, ook in B.`,
  };
});
