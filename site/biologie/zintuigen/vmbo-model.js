/* Zintuigen en huid, vmbo – gegevens (geen DOM). */
import { OOG as O, OOR as R } from './model.js';
const kies = (L, x) => Object.fromEntries(Object.entries(x).map(([k, o]) => [k, { ...L[k], ...o }]));
/** Delen van het oog en het oor met de woorden van het vmbo. De plekken komen uit model.js. */
export const OOG = kies(O, {
  hoornvlies: { doet: 'Doorzichtig vlies aan de voorkant. Het breekt het licht.' }, iris: { doet: 'Het gekleurde deel. Spiertjes erin maken de pupil groter of kleiner.' }, pupil: { doet: 'Opening waar licht het oog in gaat.' }, lens: { doet: 'Wordt boller of platter, zodat je scherp ziet.' },
  glas: { doet: 'Heldere gelei. Houdt het oog bol.' }, netvlies: { doet: 'Hier liggen de zintuigcellen: staafjes en kegeltjes.' }, vaatvlies: { doet: 'Bloedvaten brengen voedingsstoffen en zuurstof naar het netvlies.' }, rok: { n: 'harde oogvlies', doet: 'Stevige witte buitenkant. De oogspieren zitten hieraan vast.' },
  gele: { doet: 'Plek met heel veel kegeltjes. Hier zie je het scherpst.' }, blinde: { doet: 'Hier gaat de oogzenuw het oog uit. Er liggen geen zintuigcellen.' }
});
export const OOR = kies(R, {
  schelp: {}, gang: { doet: 'Brengt trillende lucht naar het trommelvlies.' }, vlies: { doet: 'Dun vlies dat gaat meetrillen.' }, beentjes: { doet: 'Hamer, aambeeld en stijgbeugel geven de trilling door en maken die sterker.' },
  slak: { doet: 'Hier maken zintuigcellen impulsen van trillingen.' }, kanalen: { n: 'evenwichtsorgaan', doet: 'Merkt hoe je hoofd beweegt en staat.' }, zenuw: { doet: 'Brengt impulsen naar de hersenen.' }, buis: { doet: 'Gang naar je keel. Houdt de luchtdruk aan beide kanten van het trommelvlies gelijk.' }
});
/** Vijf zintuigen: prikkel, zintuig, plek van de zintuigcellen. */
export const ZINTUIG = {
  oog: { n: 'oog', prikkel: 'licht', cel: 'staafjes en kegeltjes', merk: 'je ziet iets', deel: 'oogzenuw' },
  oor: { n: 'oor', prikkel: 'geluid', cel: 'zintuigcellen in het slakkenhuis', merk: 'je hoort iets', deel: 'gehoorzenuw' },
  neus: { n: 'neus', prikkel: 'geurstoffen', cel: 'zintuigcellen in het neusslijmvlies', merk: 'je ruikt iets', deel: 'reukzenuw' },
  tong: { n: 'tong', prikkel: 'smaakstoffen', cel: 'zintuigcellen in de smaakknoppen', merk: 'je proeft iets', deel: 'smaakzenuw' },
  huid: { n: 'huid', prikkel: 'aanraking', cel: 'tastzintuigen in de lederhuid', merk: 'je voelt iets', deel: 'gevoelszenuw' }
};
export const DREMPEL = 4;
/** Impulsen per seconde bij prikkelsterkte s (0–10) na t seconden. Zonder gewenning blijft het aantal gelijk. */
export const impulsen = (s, t = 0, gewenning = true) => s < DREMPEL ? 0 : (1 + (s - DREMPEL) * .9) * (gewenning ? .12 + .88 * Math.exp(-t / 5) : 1);
/** Doorsnede van de pupil in mm bij licht 0 (donker) tot 10 (fel). */
export const pupilMm = l => 7 - .5 * l;
