/* Animaties onder de hulpknoppen van Raaklijn en oppervlakte (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, f } from '../hulpbouw.js';
const { sin, cos, min, max, PI } = Math, rij = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
/* Heuvel met een fietser: de plank onder de wielen is de raaklijn. */
const HY = x => 100 - 70 / (1 + Math.exp(-(x - 150) / 34)), HS = x => (HY(x + 1) - HY(x - 1)) / 2;
const heuvel = r => { const x = 30 + (klok.s * 45) % 260, h = Math.atan(HS(x)) * 180 / PI, pt = Array.from({ length: 65 }, (_, i) => `${i * 5} ${f(HY(i * 5))}`); return `<path d="M0 130L${pt.join('L')}L320 130Z" fill="#cfe3c4"/><path d="M${pt.join('L')}" fill="none" stroke="${INKT}" stroke-width="3"/><g transform="translate(${f(x)} ${f(HY(x))}) rotate(${f(h)})">${r.plank ? `<path d="M-62 0H62" stroke="${BLAUW}" stroke-width="6"/>` : ''}<rect x="-22" y="-23" width="44" height="12" rx="5" fill="${VAK}" ${RAND}/><circle cx="-13" cy="-8" r="8" fill="${GRIJS}" ${RAND}/><circle cx="13" cy="-8" r="8" fill="${GRIJS}" ${RAND}/><path d="M12 -23v-12" stroke="${INKT}" stroke-width="3"/></g>`; };
/* Muur van tegels: per seconde komt er een kolom bij, zo hoog als de snelheid. */
const tegels = r => { const n = r.h.length, u = min(n, Math.floor(klok.s * 1.4) + 1); let tel = 0; return rij(u, i => { tel += r.h[i]; return rij(r.h[i], j => `<rect x="${i * 34}" y="${-(j + 1) * 24}" width="32" height="22" fill="${i === u - 1 ? VAK : '#f6cdb6'}" ${RAND}/>`); }) + `<path d="M-6 0H${n * 34 + 6}" stroke="${INKT}" stroke-width="3"/><text x="${n * 34 + 22}" y="-40" font-size="17" font-weight="700" fill="${INKT}">${tel} m</text>`; };
/* Kaart met een schaalbalk: een stok leg je naast de balk. */
const schaal = r => { const u = r.leg ? min(3, Math.floor(klok.s % 5)) : 0; return `<rect x="0" y="0" width="60" height="12" fill="#f6d77a" ${RAND}/><text x="30" y="32" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">1 m</text><path d="M0 -20H180" stroke="${INKT}" stroke-width="2"/><circle cx="0" cy="-34" r="11" fill="${VAK}" opacity=".45"/><circle cx="180" cy="-34" r="11" fill="${VAK}" ${RAND}/>${rij(u, i => `<rect x="${i * 60}" y="-20" width="60" height="12" fill="#f6d77a" ${RAND}/>`)}<text x="206" y="-8" font-size="17" font-weight="700" fill="${INKT}">${r.leg ? u + ' m' : '?'}</text>`; };
const S = { soorten: { heuvel, tegels, schaal } };
film('ro-heuvel', 'Een karretje rijdt een heuvel op. De plank eronder staat steeds zo schuin als de heuvel op die plek.', 150, {},
  ['Een karretje rijdt over een heuvel. Hoe steil is het? Dat verandert steeds.', { h: ['heuvel', 20, 10, {}] }],
  ['Leg een plank onder de wielen. Die staat precies zo schuin als de heuvel op die plek. Dat is de raaklijn.', { h: ['heuvel', 20, 10, { plank: 1 }] }], S);
film('ro-tegels', 'Een stapel tegels per seconde: alle tegels samen zijn de afstand.', 170, {},
  ['Je loopt 3 meter per seconde. Leg elke seconde 3 tegels neer. Elke tegel is 1 meter.', { h: ['tegels', 50, 140, { h: [3, 3, 3, 3, 3] }] }],
  ['Nu loop je steeds sneller. De kolommen worden hoger. Alle tegels samen zijn nog steeds de afstand.', { h: ['tegels', 50, 140, { h: [1, 2, 3, 4, 5] }] }], S);
film('ro-schaal', 'Een stok van 1 meter past drie keer in de afstand tussen twee ballen.', 140, {},
  ['Een bal rolt weg. Hoe ver is dat? De stok in beeld is 1 meter lang.', { h: ['schaal', 60, 80, {}] }],
  ['Leg de stok steeds een plek verder. Hij past er drie keer in. De bal rolde 3 meter.', { h: ['schaal', 60, 80, { leg: 1 }] }], S);
