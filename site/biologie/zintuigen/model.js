/* Zintuigen – modellen (geen DOM). */
/** Plaats op het basilair membraan (0 = top, 1 = bij het ovale venster) en frequentie in Hz (Greenwood, 1990, mens). */
export const freqVan = x => 165.4 * (10 ** (2.1 * x) - .88);
export const plaatsVan = f => Math.log10(f / 165.4 + .88) / 2.1;
/** Uitslag van het membraan op plaats x bij een toon: loopt langzaam op vanaf het venster en stopt snel voorbij de top van de golf. */
export function uitslag(x, f, sterkte = 1) { const p = plaatsVan(f), d = x - p; return sterkte * Math.exp(-((d / (d > 0 ? .2 : .055)) ** 2)); }
/** Hoeveel keer zo veel geluidsenergie bij een verschil in dB. */
export const keerEnergie = dB => 10 ** (dB / 10);
/** Hoort iemand de toon? schade = 0 tot 1: haarcellen vanaf het ovale venster zijn kapot tot plaats 1 - schade. */
export const hoort = (f, schade = 0) => plaatsVan(f) <= 1 - schade;

/** Gevoeligheid van de drie typen kegeltjes (vereenvoudigd als klokvorm). */
export const KEGEL = { blauw: { top: 420, b: 32, kl: '#2f62c9' }, groen: { top: 535, b: 46, kl: '#2e8b46' }, rood: { top: 565, b: 50, kl: '#c23b2e' } };
export const gevoelig = (soort, nm) => Math.exp(-(((nm - KEGEL[soort].top) / KEGEL[soort].b) ** 2) / 1.4);
/** Reactie van de kegeltjes op licht van één golflengte. mist = type dat ontbreekt. */
export const reactie = (nm, mist = '') => Object.fromEntries(Object.keys(KEGEL).map(k => [k, k === mist ? 0 : gevoelig(k, nm)]));
/** Benadering van de kleur van licht met één golflengte op een scherm. */
export function kleurVan(nm) {
  let r = 0, g = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
  const s = nm < 420 ? .35 + .65 * (nm - 380) / 40 : nm > 660 ? Math.max(.35, 1 - (nm - 660) / 60) : 1; return `rgb(${[r, g, b].map(v => Math.round(255 * Math.max(0, Math.min(1, v * s)) ** .8)).join(',')})`;
}
export const kleurNaam = nm => nm < 430 ? 'violet' : nm < 485 ? 'blauw' : nm < 505 ? 'blauwgroen' : nm < 560 ? 'groen' : nm < 590 ? 'geel' : nm < 620 ? 'oranje' : 'rood';
/** Kleur die je ziet als de kegeltjes R, G en B wel (1) of niet (0) sterk worden geprikkeld. */
export const MENG = { '000': 'zwart', '111': 'wit', '100': 'rood', '010': 'groen', '001': 'blauw', '110': 'geel', '101': 'magenta', '011': 'cyaan' };

/** Welk deel van het gezichtsveld valt uit? Kolommen: oog; rijen: linker- of rechterhelft van het gezichtsveld. */
export const KNIPBAAN = {
  '': { n: 'niets', uit: [], zin: 'Beide ogen zien het hele gezichtsveld.' },
  zenuwL: { n: 'linkeroogzenuw', uit: ['L-links', 'L-rechts'], zin: 'Het linkeroog is blind. Het rechteroog ziet beide helften nog.' },
  kruising: { n: 'midden van de kruising', uit: ['L-links', 'R-rechts'], zin: 'Alleen de kruisende banen zijn weg. Beide ogen missen de buitenkant: kokerzicht.' },
  baanL: { n: 'baan naar links achterin', uit: ['L-rechts', 'R-rechts'], zin: 'Beide ogen missen de rechterhelft van het gezichtsveld.' },
  baanR: { n: 'baan naar rechts achterin', uit: ['L-links', 'R-links'], zin: 'Beide ogen missen de linkerhelft van het gezichtsveld.' }
};
/** Hoek tussen de kijkrichtingen van beide ogen, in graden, bij afstand d (cm). */
export const kijkhoek = (d, tussen = 6.3) => 2 * Math.atan(tussen / 2 / d) * 180 / Math.PI;
/** Onderdelen: x en y als deel van de breedte en hoogte van de tekening. */
export const OOG = {
  hoornvlies: { n: 'hoornvlies', p: [.022, .5], doet: 'Breekt het licht het sterkst.' }, iris: { n: 'iris', p: [.098, .37], doet: 'Regelt met twee spieren hoe groot de pupil is.' }, pupil: { n: 'pupil', p: [.112, .5], doet: 'Opening in de iris waar licht door gaat.' }, lens: { n: 'lens', p: [.178, .5], doet: 'Wordt boller of platter om scherp te stellen.' },
  bandjes: { n: 'lensbandjes', p: [.178, .32], doet: 'Verbinden de lens met het straalvormig lichaam.' }, straal: { n: 'straalvormig lichaam', p: [.158, .245], doet: 'Bevat een kringspier. Trekt die samen, dan wordt de lens boller.' }, glas: { n: 'glasachtig lichaam', p: [.48, .5], doet: 'Heldere gelei die het oog zijn vorm geeft.' },
  netvlies: { n: 'netvlies', p: [.728, .27], doet: 'Bevat staafjes, kegeltjes en zenuwcellen.' }, vaatvlies: { n: 'vaatvlies', p: [.66, .125], doet: 'Bevat bloedvaten die het netvlies voeden.' }, rok: { n: 'harde oogrok', p: [.79, .24], doet: 'Stevige buitenkant. De oogspieren zitten eraan vast.' }, gele: { n: 'gele vlek', p: [.781, .405], doet: 'Alleen kegeltjes, dicht op elkaar. Hier zie je het scherpst.' }, blinde: { n: 'blinde vlek', p: [.8, .535], doet: 'Hier gaat de oogzenuw het oog uit. Er zijn geen zintuigcellen.' }
};
export const OOR = {
  schelp: { n: 'oorschelp', p: [.06, .4], doet: 'Vangt geluid op.' }, gang: { n: 'gehoorgang', p: [.29, .53], doet: 'Leidt trillende lucht naar het trommelvlies.' }, vlies: { n: 'trommelvlies', p: [.5, .537], doet: 'Trilt mee met de lucht.' }, beentjes: { n: 'gehoorbeentjes', p: [.523, .445], doet: 'Hamer, aambeeld en stijgbeugel versterken de trilling.' },
  venster: { n: 'ovale venster', p: [.588, .462], doet: 'Geeft de trilling door aan vloeistof in het slakkenhuis.' }, slak: { n: 'slakkenhuis', p: [.755, .41], doet: 'Bevat haarcellen die op trillingen reageren.' }, kanalen: { n: 'halfcirkelvormige kanalen', p: [.545, .29], doet: 'Drie kanalen die draaiingen van je hoofd meten.' }, zenuw: { n: 'gehoorzenuw', p: [.86, .28], doet: 'Brengt impulsen naar de hersenen.' }, buis: { n: 'buis van Eustachius', p: [.7, .76], doet: 'Maakt de luchtdruk aan beide kanten van het trommelvlies gelijk.' }
};
