/* Animaties bij de hulpknoppen van Pompen: een blok water door een keel, en een rij wagons die tegen de dichte klep botst (waterslag). */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, f1, klem, komma, tekst, lijn, vlak, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { volumeblok } from '../hydraulieklab/volumeblok.js';

/** 1200 cm³ per seconde: de lengte van het blok is de weg in één seconde, dus de snelheid. */
export const waterblok = volumeblok({ a1: 6, l1: 200, a2: 2, perCm2: 13, perCm: .3, kleur: WATER,
  eenheid: l => `${komma(l / 100)} m`, naam: 'Hetzelfde blok water gaat door een nauwe keel. Het wordt langer en moet dus sneller.',
  teksten: [
    'Elke seconde komt er 1200 cm³ water langs. In de wijde buis van 6 cm² is dat een blok van 2 m lang. De snelheid is dus 2 m/s.',
    'Datzelfde blok moet door de keel van 2 cm². Het wordt smaller en dus langer.',
    'In de keel is het blok 6 m lang. Het moet in dezelfde seconde voorbij zijn. De snelheid is daar dus 6 m/s.'
  ] });

/** Rij wagons: u = aantal wagons dat al stilstaat en is ingedrukt (0 tot AANTAL). De rest rijdt met één vaste snelheid door. */
export const TREIN = { aantal: 8, lang: 34, kort: 28, klep: 322, begin: .5, eind: 2.45 };
export function trein(p) {
  const { aantal, lang, kort, klep, begin, eind } = TREIN, tempo = aantal / (eind - begin), u = klem((p - begin) * tempo, 0, aantal);
  const vooraf = Math.max(0, begin - p) * tempo * (lang - kort);   // vóór de botsing: dezelfde snelheid
  const wagons = []; let x = klep - vooraf;
  for (let i = 0; i < aantal; i++) { const in_ = klem(u - i), l = lang - (lang - kort) * in_; x -= l; wagons.push({ x, l, in: in_ }); }
  return { u, wagons, front: klep - vooraf - wagons.reduce((s, w) => s + w.in * w.l, 0) };
}
export const wagons = maak({
  duur: 20000, hoogte: 186, naam: 'Een rij wagons rijdt tegen een dichte klep. De voorste stopt eerst; de grens tussen stilstaan en rijden loopt terug door de rij.',
  teksten: [
    'Denk aan het water in de buis als een rij wagons. Alles rijdt naar rechts, naar de klep.',
    'De klep gaat dicht. De voorste wagon staat stil en wordt ingedrukt. De wagons erachter rijden nog.',
    'Wagon na wagon botst erop en stopt. De grens tussen stilstaan en rijden loopt terug naar links. Dat is de drukgolf.',
    'Alles staat stil en alles is ingedrukt. De golf ging door de hele rij, terwijl elke wagon zelf maar een klein stukje reed.'
  ],
  teken(p, k) {
    const { wagons: W, front, u } = trein(p), y = 84, h = 34, dicht = p >= .5;
    let s = lijn(6, y - 5, 352, y - 5, INKT, 3) + lijn(6, y + h + 5, 352, y + h + 5, INKT, 3);
    W.forEach(w => { s += `<g data-in="${f1(w.in)}">${vlak(w.x + 1.5, y, w.l - 3, h, w.in > .5 ? TWEE : WATER, 4)}</g>`; });
    s += dicht ? vlak(324, y - 14, 9, h + 28, VAK, 2) : vlak(324, y - 44, 9, 34, VAK, 2);
    s += tekst(338, y - 20, dicht ? 'dicht' : 'open', { b: 1, a: 'middle' }).replace(`y="${f1(y - 20)}"`, `y="${y - 52}"`);
    if (u > 0 && u < TREIN.aantal) s += lijn(front, y - 16, front, y + h + 16, DONKER, 3, ' stroke-dasharray="5 4"') + tekst(Math.max(52, front), y - 22, '← drukgolf', { b: 1, k: DONKER });
    s += `<rect x="12" y="152" width="22" height="13" rx="3" fill="${WATER}" stroke="${INKT}" stroke-width="1.5"/>` + tekst(42, 164, 'rijdt nog', { a: 'start' }) + `<rect x="140" y="152" width="22" height="13" rx="3" fill="${TWEE}" stroke="${INKT}" stroke-width="1.5"/>`;
    return s + tekst(170, 164, 'staat stil, ingedrukt', { a: 'start' });
  }
});
registreer({ 'pomp-waterblok': waterblok, 'pomp-wagons': wagons });
