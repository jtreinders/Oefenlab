/* Animaties onder de hulpknoppen van Wolken en onweer (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, RAND, INKT, VAK, BLAUW, GRIJS, HUID, f } from '../hulpbouw.js';
const mod = (x, m) => (x % m + m) % m, rij = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
/* Emmer: b breed, h hoog, peil = hoogte van het water; over = 1: er loopt water over de rand. */
const emmer = r => `<path d="M${f(-r.b / 2)} ${f(-r.h)}L${f(-r.b / 2 + 8)} 0H${f(r.b / 2 - 8)}L${f(r.b / 2)} ${f(-r.h)}" fill="#fff" ${RAND} stroke-width="3"/><path d="M${f(-r.b / 2 + 9 - 8 * r.peil / r.h)} ${f(-r.peil)}H${f(r.b / 2 - 9 + 8 * r.peil / r.h)}L${f(r.b / 2 - 9)} -2H${f(-r.b / 2 + 9)}z" fill="${BLAUW}" fill-opacity=".75"/>${r.over ? rij(4, i => `<circle cx="${f((i % 2 ? 1 : -1) * (r.b / 2 + 7))}" cy="${f(-r.h + (r.h - 4) * mod(klok.s * .6 + i / 4, 1))}" r="4.5" fill="${BLAUW}" ${RAND}/>`) : ''}`;
/* Zaal met stoelen: n stoelen, v bezet. */
const zaal = r => rij(Math.round(r.n), i => { const x = -72 + 36 * (i % 5), y = -56 + 46 * Math.floor(i / 5), vol = i < Math.round(r.v); return `<rect x="${x - 12}" y="${y}" width="24" height="18" rx="4" fill="${GRIJS}" ${RAND}/>${vol ? `<path d="M${x - 9} ${y + 2}v-10q9 -8 18 0v10z" fill="${VAK}" ${RAND}/><circle cx="${x}" cy="${y - 17}" r="7.5" fill="${HUID}" ${RAND}/>` : ''}`; });
/* Glas met een koud drankje; nat = 0..1 druppels aan de buitenkant. */
const glas = r => `<path d="M-34 -84L-26 40H26L34 -84" fill="#fff" ${RAND} stroke-width="3"/><path d="M-31 -58L-25 38H25L31 -58z" fill="#f4b03c" fill-opacity=".7"/>${r.koud ? `<rect x="-20" y="-54" width="18" height="18" fill="#dcebf9" ${RAND}/><rect x="4" y="-46" width="17" height="17" fill="#dcebf9" ${RAND}/>` : ''}${r.nat ? rij(10, i => `<circle cx="${(i % 2 ? 1 : -1) * (33 - 1.1 * Math.floor(i / 2) * 1.4)}" cy="${f(-50 + 17 * Math.floor(i / 2) + (i % 3 ? 0 : 5 * mod(klok.s * .5, 1)))}" r="${f(1.5 + 3.6 * r.nat)}" fill="${BLAUW}" ${RAND}/>`) : ''}`;
/* Fietsband met ventiel; aan = 1: de lucht loopt eruit. */
const band = r => `<circle r="58" fill="none" stroke="${INKT}" stroke-width="20"/><circle r="58" fill="none" stroke="${GRIJS}" stroke-width="13"/><circle r="40" fill="none" ${RAND}/>${rij(8, i => { const a = i * Math.PI / 4 + .39; return `<path d="M${f(8 * Math.cos(a))} ${f(8 * Math.sin(a))}L${f(39 * Math.cos(a))} ${f(39 * Math.sin(a))}" stroke="${INKT}" stroke-width="1.8"/>`; })}<circle r="8" fill="#fff" ${RAND}/><rect x="14" y="-5" width="28" height="10" rx="3" fill="${VAK}" ${RAND}/>${rij(10, i => { const a = i * 2.4 + klok.s * .3; return `<circle cx="${f(58 * Math.cos(a))}" cy="${f(58 * Math.sin(a))}" r="3" fill="#fff"/>`; })}${r.aan ? rij(7, i => { const u = mod(klok.s * .7 + i / 7, 1); return `<circle cx="${f(12 - 4 * u)}" cy="${f((i % 2 ? 1 : -1) * 22 * u)}" r="${f(2.5 + 4 * u)}" fill="${BLAUW}" opacity="${f(1 - u * .8)}"/>`; }) : ''}`;
/* Ballon over haar: wr = 1 wrijft, los = 1 haren gaan omhoog. */
const haar = r => `<circle r="34" cy="30" fill="${HUID}" ${RAND}/>${rij(9, i => { const a = (-160 + 17.5 * i) * Math.PI / 180, x = 33 * Math.cos(a), y = 30 + 33 * Math.sin(a), l = r.los ? 26 : 12; return `<path d="M${f(x)} ${f(y)}L${f(r.los ? x * 1.02 + 2 * Math.sin(klok.s * 3 + i) : x * 1.25)} ${f(r.los ? y - l : y + 6)}" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/>`; })}<circle cx="-11" cy="30" r="3" fill="${INKT}"/><circle cx="11" cy="30" r="3" fill="${INKT}"/><path d="M-9 44q9 7 18 0" fill="none" ${RAND}/><g transform="translate(${f(r.los ? 0 : 16 * Math.sin(klok.s * 6))} ${r.los ? -62 : -36})"><ellipse rx="36" ry="28" fill="${VAK}" ${RAND}/>${r.los ? rij(4, i => `<path d="M${-22 + 14 * i} 10h8" stroke="#fff" stroke-width="3"/>`) : ''}</g>`;
/* Hand en deurklink met een vonk. */
const vonk = r => { const d = r.dicht ? 24 : 74, aan = r.dicht && mod(klok.s, 2) < .5; return `<rect x="70" y="-60" width="26" height="120" rx="6" fill="#fff" ${RAND}/><path d="M76 0H30" stroke="${GRIJS}" stroke-width="13" stroke-linecap="round"/><path d="M${f(30 - d - 92)} 8H${f(30 - d - 30)}" stroke="${BLAUW}" stroke-width="26" stroke-linecap="round"/><path d="M${f(30 - d - 30)} 6H${f(30 - d - 8)}" stroke="${INKT}" stroke-width="15" stroke-linecap="round"/><path d="M${f(30 - d - 30)} 6H${f(30 - d - 8)}" stroke="${HUID}" stroke-width="12" stroke-linecap="round"/>${aan ? `<path d="M${f(32 - d)} 4l6 -7 2 9 8 -8" fill="none" stroke="#c98500" stroke-width="4" stroke-linejoin="round"/>` : ''}`; };
/* Hardloper en wandelaar: licht en geluid. u = plek 0..1 */
const loop2 = r => { const q = mod(klok.s, 5); return `<path d="M0 0H270" stroke="${GRIJS}" stroke-width="3"/>${rij(4, i => `<path d="M${90 * i} -6V6" stroke="${INKT}" stroke-width="2.4"/>`)}<circle cx="${f(Math.min(270, 900 * q))}" cy="-16" r="9" fill="#fde68a" ${RAND}/><circle cx="${f(Math.min(270, 66 * q))}" cy="16" r="9" fill="${VAK}" ${RAND}/>`; };
/* Kooi van metaal met een mens erin; de lading loopt langs de tralies. */
const kooi = () => `<path d="M-50 50V-34Q0 -66 50 -34V50" fill="none" stroke="${GRIJS}" stroke-width="7" stroke-linejoin="round"/><path d="M-25 50V-48M25 50V-48M-54 50H54" stroke="${GRIJS}" stroke-width="5"/><path d="M0 24L-6 48M0 24L6 48" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><rect x="-7" y="0" width="14" height="26" rx="5" fill="${BLAUW}" ${RAND}/><circle cy="-9" r="8" fill="${HUID}" ${RAND}/>${rij(6, i => { const u = mod(klok.s * .6 + Math.floor(i / 2) / 3, 1), s = i % 2 ? 1 : -1, x = u < .35 ? 50 * u / .35 : 50, y = u < .35 ? -58 + 24 * (u / .35) ** 2 : -34 + 84 * (u - .35) / .65; return `<circle cx="${f(s * x)}" cy="${f(y)}" r="5" fill="#f4b03c" ${RAND}/>`; })}`;
/* Kom soep: blaas = 1: damp waait weg. */
const soep = r => `<path d="M-50 0H50Q46 40 0 42Q-46 40 -50 0z" fill="#fff" ${RAND}/><ellipse rx="50" ry="10" fill="#f4b03c" ${RAND}/>${rij(6, i => { const u = mod(klok.s * (r.blaas ? .9 : .3) + i / 6, 1), x = -34 + 14 * i; return `<path d="M${f(x + (r.blaas ? 110 * u : 0))} ${f(-8 - (r.blaas ? 16 : 52) * u)}q5 -7 0 -14" fill="none" stroke="${VAK}" stroke-width="3.5" stroke-linecap="round" opacity="${f(1 - u * .85)}"/>`; })}${r.blaas ? rij(3, i => `<path d="M${f(-130 + 50 * mod(klok.s * 1.3 + i / 3, 1))} ${-28 + 11 * i}h24" stroke="${BLAUW}" stroke-width="3.5" stroke-linecap="round"/>`) : ''}`;
/* Handdoek aan de lijn; droog = 0..1. */
const doek = r => `<path d="M-70 -50H70" ${RAND}/><path d="M-36 -50H36V34H-36z" fill="${r.nat ? '#9cc2ea' : '#fff'}" ${RAND}/>${r.nat ? rij(3, i => `<circle cx="${-22 + 22 * i}" cy="${f(38 + 22 * mod(klok.s * .7 + i / 3, 1))}" r="4" fill="${BLAUW}" ${RAND}/>`) : rij(4, i => `<path d="M${-27 + 18 * i} ${f(-58 - 22 * mod(klok.s * .6 + i / 4, 1))}v-9" stroke="${VAK}" stroke-width="3.5" stroke-linecap="round"/>`)}`;
const S = { soorten: { emmer, zaal, glas, band, haar, vonk, loop2, kooi, soep, doek } };
film('wo-emmer', 'Een grote en een kleine emmer met evenveel water.', 180, {},
  ['Warme lucht is als een grote emmer. Er past veel waterdamp in.', { e: ['emmer', 180, 150, { b: 130, h: 104, peil: 50 }], t: T(180, 26, 'warm', { a: 'middle' }) }],
  ['Koude lucht is als een kleine emmer. Er past veel minder in.', { e: ['emmer', 180, 150, { b: 84, h: 52, peil: 50 }], t: T(180, 26, 'koud', { a: 'middle' }) }], S);
film('wo-zaal', 'Een zaal met twintig stoelen. Er zitten tien mensen. Daarna zijn er nog tien stoelen.', 226, {},
  ['Er zijn 20 stoelen en 10 mensen. De zaal is voor 50 % bezet.', { z: ['zaal', 180, 96, { n: 20, v: 10 }] }],
  ['Er gaan 10 stoelen weg. Nog steeds 10 mensen. De zaal is nu voor 100 % bezet.', { z: ['zaal', 180, 96, { n: 10, v: 10 }] }], S);
film('wo-glas', 'Een glas met een koud drankje wordt aan de buitenkant nat.', 180, {},
  ['Je zet een ijskoud glas op tafel. De lucht in de kamer is warm.', { g: ['glas', 180, 120, { koud: 1, nat: 0 }] }],
  ['Het glas is kouder dan het dauwpunt. Waterdamp uit de lucht wordt druppels op het glas.', { g: ['glas', 180, 120, { koud: 1, nat: 1 }], t: T(238, 90, 'uit de lucht', { a: 'start' }) }], S);
film('wo-over', 'Een emmer krimpt en loopt over.', 180, {},
  ['De emmer is de lucht. Er zit 13 gram waterdamp in.', { e: ['emmer', 180, 150, { b: 124, h: 100, peil: 62 }], t: T(180, 26, '13 g', { a: 'middle' }) }],
  ['De lucht koelt af. De emmer krimpt. Nu past er nog 7 gram in. De rest loopt over: druppels.', { e: ['emmer', 180, 150, { b: 92, h: 54, peil: 53, over: 1 }], t: T(180, 26, '13 − 7 = 6 g druppels', { a: 'middle' }) }], S);
film('wo-band', 'Lucht loopt uit een fietsband.', 190, {},
  ['In een harde band zit de lucht dicht op elkaar.', { b: ['band', 120, 96, { aan: 0 }] }],
  ['Je draait het ventiel open. De lucht loopt eruit en zet uit. Je voelt dat hij koud is.', { b: ['band', 120, 96, { aan: 1 }], t: T(276, 100, 'uitzetten: kouder', { a: 'middle' }) }], S);
film('wo-haar', 'Een ballon wrijft over haar. Daarna gaan de haren omhoog.', 200, {},
  ['Je wrijft met een ballon over je haar. Er gaat lading over.', { h: ['haar', 180, 110, { los: 0 }] }],
  ['De ballon is nu negatief en je haar positief. Ze trekken elkaar aan.', { h: ['haar', 180, 110, { los: 1 }] }], S);
film('wo-vonk', 'Een hand komt bij een deurklink. Er springt een vonkje over.', 150, {},
  ['Je hebt over het tapijt gelopen en bent geladen. De klink is nog ver weg.', { v: ['vonk', 190, 76, { dicht: 0 }] }],
  ['Dichtbij springt de lading over: een vonkje. Bliksem is hetzelfde, maar veel groter.', { v: ['vonk', 190, 76, { dicht: 1 }] }], S);
film('wo-tellen', 'Licht en geluid leggen dezelfde weg af. Het licht is er meteen.', 130, { l: ['loop2', 46, 74, {}], a: T(46, 32, 'licht'), b: T(46, 118, 'geluid') },
  ['Flits en donder vertrekken tegelijk. Het licht is er meteen.', {}],
  ['Het geluid doet 3 seconden over elke kilometer. Drie vakken: 3 × 3 = 9 seconden.', { t: T(316, 32, '3 km', { a: 'end' }) }], S);
film('wo-kooi', 'Iemand staat in een metalen kooi. De lading loopt langs de buitenkant naar de grond.', 180, {},
  ['Het metaal om je heen geleidt goed. De lading volgt het metaal naar de grond.', { k: ['kooi', 180, 104, {}] }],
  ['Binnen merk je er bijna niets van. Zo werkt het ook bij een auto met een metalen dak.', { k: ['kooi', 180, 104, {}], o: ['oordeel', 280, 60, { ja: 1 }] }], S);
film('wo-soep', 'Een kom soep dampt. Dan blaast iemand de warme lucht weg.', 160, {},
  ['Boven de soep hangt warme lucht. De soep koelt langzaam af.', { s: ['soep', 180, 96, { blaas: 0 }] }],
  ['Je blaast de warme lucht weg. Er komt koelere lucht voor terug. De soep koelt sneller af.', { s: ['soep', 180, 96, { blaas: 1 }] }], S);
film('wo-doek', 'Een natte handdoek hangt aan de lijn op een droge en op een vochtige dag.', 170, {},
  ['Droge lucht: het water verdampt snel. De handdoek is zo droog.', { d: ['doek', 180, 96, { nat: 0 }], t: T(290, 60, 'droog', { a: 'middle' }) }],
  ['Vochtige lucht: er kan weinig waterdamp bij. De handdoek blijft nat. Zo gaat het ook met zweet.', { d: ['doek', 180, 96, { nat: 1 }], t: T(290, 60, 'vochtig', { a: 'middle' }) }], S);
