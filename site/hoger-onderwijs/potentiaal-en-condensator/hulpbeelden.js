/* Animaties onder de hulpknoppen van Potentiaal en condensatoren (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, GROEN, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI, max, min} = Math, rij = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
/* Berg van opzij: hoogte in px op plek x (0..300). */
const H = x => 120 * Math.exp(-((x - 150) ** 2) / 4200), berg = r => `<path d="M0 0L${Array.from({length: 61}, (_, i) => `${i * 5} ${f(-H(i * 5))}`).join('L')}L300 0z" fill="${GROEN}" ${RAND}/>`;
const wandel = r => { const x = r.van + (r.tot - r.van) * min(1, klok.s % 5 / 3.6), y = -H(x); return `<g transform="translate(${f(x)} ${f(y)})"><path d="M0 -14V-2M-5 6L0 -2L5 6" stroke="${INKT}" stroke-width="4" stroke-linecap="round" fill="none"/><circle cy="-20" r="7" fill="#f3d3b3" ${RAND}/></g>`; };
/* Hoogtelijnen van boven: ringen. */
const kaart = r => rij(5, i => `<ellipse rx="${f((i + 1) * (r.steil ? 9 + i * 1.5 : 20))}" ry="${f((i + 1) * (r.steil ? 7 + i : 14))}" fill="none" stroke="#8a5a00" stroke-width="2.2"/>`);
/* Emmers water: breedte b = capaciteit, peil = spanning. */
const emmer = r => { const p = r.h * min(1, (klok.s % 5) / 2.6); return `<rect x="${f(-r.b / 2)}" y="${f(-p)}" width="${f(r.b)}" height="${f(p)}" fill="${BLAUW}"/><path d="M${f(-r.b / 2)} -104V0H${f(r.b / 2)}V-104" fill="none" stroke="${INKT}" stroke-width="4"/>`; };
/* Stapel stenen optillen. */
const stapel = r => rij(r.n, i => `<rect x="-26" y="${-18 * (i + 1)}" width="52" height="16" rx="2" fill="${VAK}" ${RAND}/>`);
const til = r => { const u = min(1, klok.s % 4 / 2.4); return `<rect x="-26" y="${f(-18 - r.h * u)}" width="52" height="16" rx="2" fill="${BLAUW}" ${RAND}/>`; };
const S = {soorten: {berg, wandel, kaart, emmer, stapel, til}};
film('pc-berg', 'Een berg: links en rechts kom je op dezelfde top uit. Steil betekent een sterk veld.', 190, {b: ['berg', 30, 165, {}]},
  ['Potentiaal lijkt op hoogte. Klim je van links naar de top, dan win je hoogte.', {w: ['wandel', 30, 165, {van: 20, tot: 150}]}],
  ['Van rechts kom je op dezelfde hoogte uit. Alleen het begin en het eind tellen.', {w: ['wandel', 30, 165, {van: 280, tot: 150}]}],
  ['Waar de helling steil is, wil een bal het hardst naar beneden. Daar is het veld sterk.', {w: ['wandel', 30, 165, {van: 150, tot: 195}], p: P(260, 75, 52, 40, {k: VAK})}], S);
film('pc-kaart', 'Hoogtelijnen op een kaart: dicht bij elkaar is steil, ver uit elkaar is vlak.', 200, {},
  ['Dit is een kaart van een flauwe heuvel. Op elke lijn is de hoogte overal gelijk.', {k: ['kaart', 180, 100, {}]}],
  ['Bij een steile heuvel liggen de lijnen dicht op elkaar. Zo is het ook met een sterk veld.', {k: ['kaart', 180, 100, {steil: 1}]}],
  ['De steilste weg naar beneden kruist elke lijn loodrecht. Die weg volgt het veld.', {k: ['kaart', 180, 100, {}], p: P(200, 100, 130, 0, {k: VAK})}], S);
film('pc-emmer', 'Een brede en een smalle emmer: met dezelfde hoeveelheid water staat de smalle hoger.', 180, {},
  ['Een brede emmer is een grote capaciteit. Er gaat veel water in voordat het hoog staat.', {a: ['emmer', 110, 150, {b: 110, h: 36}], t: T(110, 172, 'veel lading, lage spanning', {m: 14})}],
  ['In een smalle emmer staat dezelfde hoeveelheid water veel hoger.', {a: ['emmer', 110, 150, {b: 110, h: 36}], b: ['emmer', 275, 150, {b: 44, h: 90}], t: T(110, 172, 'grote C', {m: 14}), u: T(275, 172, 'kleine C', {m: 14})}],
  ['Zet je emmers naast elkaar en verbind je ze, dan werken ze als één brede emmer. Dat is parallel.', {a: ['emmer', 120, 150, {b: 90, h: 60}], b: ['emmer', 212, 150, {b: 90, h: 60}], t: T(166, 172, 'parallel: C = C₁ + C₂', {m: 14})}], S);
film('pc-stapel', 'Stenen stapelen: elke volgende steen moet hoger worden getild.', 190, {g: ['pad', 180, 165, {d: 'M-150 0H150', b: 3}]},
  ['Je stapelt stenen. De eerste steen hoef je bijna niet op te tillen.', {t: ['til', 180, 165, {h: 0}]}],
  ['Steen vier moet al drie stenen hoog. Dat kost meer arbeid.', {s: ['stapel', 180, 165, {n: 3}], t: ['til', 250, 165, {h: 54}]}],
  ['De laatste steen moet het hoogst. Gemiddeld til je elke steen over de halve hoogte. Daar komt ½ vandaan.', {s: ['stapel', 180, 165, {n: 6}], t: ['til', 250, 165, {h: 108}]}], S);
