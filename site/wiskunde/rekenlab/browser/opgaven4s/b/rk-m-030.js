// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, keuze, getal } from '../a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';
import { geometrie } from "./lichamen.js";

const groepen = ['kubus', 'balk', 'driehoekig prisma', 'cilinder', 'kegel', 'vierkante piramide', 'bol'];
const lichamen = [
  { vlak: 6, gebogen: 0, ribben: 12, hoekpunten: 8, classificatie: 'kubus, balk en prisma',
    tekst: 'Zes gelijke vierkanten. Elk vlak staat haaks op zijn buurvlakken.' },
  { vlak: 6, gebogen: 0, ribben: 12, hoekpunten: 8, classificatie: 'balk en prisma',
    tekst: 'Zes rechthoekige vlakken. De vlakken staan haaks op hun buren. Niet alle ribben zijn even lang.' },
  { vlak: 5, gebogen: 0, ribben: 9, hoekpunten: 6, classificatie: 'prisma',
    tekst: 'Twee gelijke evenwijdige driehoeken. Drie rechthoeken verbinden ze.' },
  { vlak: 2, gebogen: 1, ribben: 0, hoekpunten: 0, tekst: 'Twee gelijke, evenwijdige vlakke cirkels zijn verbonden door een gebogen oppervlak.' },
  { vlak: 1, gebogen: 1, ribben: 0, hoekpunten: 1, tekst: 'Eén vlakke cirkel. Het gebogen oppervlak loopt van die cirkel naar één punt.' },
  { vlak: 5, gebogen: 0, ribben: 8, hoekpunten: 5, tekst: 'Eén vierkant. Vier driehoeken lopen van de zijden van het vierkant naar één top.' },
  { vlak: 0, gebogen: 1, ribben: 0, hoekpunten: 0, tekst: 'Eén doorlopend gebogen oppervlak. Alle punten op het oppervlak liggen even ver van het middelpunt.' },
];

const bakken = [[0, 1, 3, 6], [2, 3, 4, 5], [0, 1, 2, 5], [2, 3, 4, 5, 6], [0, 1, 2]];

export const ruimtelijkeVormen = kandidaat('rk.m.030', ['herkennen', 'eigenschappen'], (tier, variant, trek) => {
  const pool = bakken[tier - 1];
  const index = pool[trek(0, pool.length - 1)];
  const bewijs = lichamen[index];
  const naam = groepen[index];
  const herkennen = variant === 'herkennen';
  const rangschik = tier === 5 && herkennen;
  const keuzes = tier <= 2 ? shuffle(pool.map(i => groepen[i]), trek) : shuffle(groepen, trek);
  const bewijsVeld = (id, label, feedback) => getal(id, label, feedback, { notation: 'integer' });
  return {
    prompt: rangschik
      ? 'Geef de meest precieze naam. Kies ook alle categorieën waarin het lichaam valt. Een kubus is een balk. Een balk is een prisma.'
      : herkennen ? 'Welke naam past het preciesst bij dit lichaam? Draai het zo nodig.'
        : `Onderzoek het lichaam. Tel de vlakke en gebogen oppervlakken.${tier >= 3 && bewijs.gebogen === 0 ? ' Tel ook de rechte ribben en hoekpunten.' : ''}`,
    visual: { soort: 'lichaam', model: geometrie[index], draai: trek(-35, 45), kantel: trek(14, 40) },
    alternatief: bewijs.tekst,
    velden: herkennen ? [
      keuze('vorm', 'Meest precieze naam', 'Bekijk de vorm van de vlakken, hun aansluiting en hun onderlinge stand.', keuzes),
      ...(rangschik ? [keuze('categorieën', 'Welke categorieën passen samen?', 'Een kubus voldoet ook aan de eigenschappen van een balk en prisma.',
        shuffle(['kubus, balk en prisma', 'balk en prisma', 'prisma', 'alleen balk'], trek))] : []),
    ] : [
      bewijsVeld('vlak', 'Aantal vlakke oppervlakken', 'Tel alleen vlakke oppervlakken. Kijk ook aan de achterkant.'),
      bewijsVeld('gebogen', 'Aantal gebogen oppervlakken', 'Een doorlopende gebogen mantel telt als één oppervlak.'),
      ...(tier >= 3 && bewijs.gebogen === 0 ? [
        bewijsVeld('ribben', 'Aantal rechte ribben', 'Een rechte ribbe ligt tussen twee vlakke oppervlakken. Tel elke ribbe één keer.'),
        bewijsVeld('hoekpunten', 'Aantal hoekpunten', 'Tel de punten waar drie of meer rechte ribben samenkomen.'),
      ] : []),
    ],
    signalen: herkennen ? ['lichaam-herkennen', ...(rangschik ? ['inclusief-classificeren'] : [])]
      : ['lichaam-eigenschappen'],
    oplossingen: herkennen ? { vorm: naam, ...(rangschik ? {categorieën: bewijs.classificatie} : {}) }
      : { vlak: bewijs.vlak, gebogen: bewijs.gebogen,
        ...(tier >= 3 && bewijs.gebogen === 0 ? { ribben: bewijs.ribben, hoekpunten: bewijs.hoekpunten } : {}) },
    hints: [
      'Draai om ook de zijkanten te zien.',
      'Kijk naar vlakke en gebogen delen. Zoek naar twee gelijke, evenwijdige vlakken.',
      bewijs.tekst,
    ],
    uitleg: `Dit is een ${naam}. ${bewijs.tekst}`,
  };
});
