/* Animaties onder de hulpknoppen van Kinetische gastheorie (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../../natuurkunde/hulpbouw.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, f, rij} from '../../natuurkunde/hulpbouw.js';
const reeks = (n, g) => Array.from({length: n}, (_, i) => g(i)).join(''), stuk = x => x - Math.floor(x);
/* Hagel op een dak: per seconde n korrels die snel vallen. */
const hagel = r => reeks(r.n, i => { const u = stuk(klok.s * r.v + i * .37), x = -75 + (i * 47) % 150; return `<circle cx="${f(x + (u > .8 ? (u - .8) * 40 : 0))}" cy="${f(u < .8 ? -110 + 110 * u / .8 : -60 * (u - .8))}" r="5" fill="${r.k || BLAUW}" ${RAND}/>`; }) + `<path d="M-90 6H90" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/>`;
/* Lichte en zware bal met dezelfde energie. */
const ballen = () => [[0, 9, 150, BLAUW], [70, 20, 62, VAK]].map(([y, q, v, c]) => `<circle cx="${f(260 * stuk(klok.s * v / 260))}" cy="${y}" r="${q}" fill="${c}" ${RAND}/>`).join('');
/* Hardlopers: veel in het midden, een paar heel snel. */
const lopers = () => reeks(9, i => { const v = [22, 30, 34, 36, 38, 42, 48, 60, 84][i], x = Math.min(270, 8 + v * (klok.s % 4)); return `<circle cx="${f(x)}" cy="${i * 14}" r="5.5" fill="${v > 50 ? VAK : BLAUW}" ${RAND}/>`; }) + `<path d="M0 -12V124" stroke="${INKT}" stroke-width="3"/>`;
/* Water verdelen over f emmers. */
const emmers = r => reeks(r.f, i => { const h = Math.min(1, (klok.s % 5) / 3) * 150 / r.f; return `<g transform="translate(${i * 54} 0)"><path d="M3 ${f(-h)}H41V0H3z" fill="${i < 3 ? VAK : BLAUW}"/><path d="M0 -60L3 0H41L44 -60" fill="none" stroke="${INKT}" stroke-width="3"/></g>`; });
/* Zuiger die wel of niet omhoog kan. */
const zuiger = r => { const u = Math.min(1, (klok.s % 5) / 3), h = 60 + (r.los ? 34 * u : 0); return `<rect x="0" y="${f(-h)}" width="76" height="${f(h)}" fill="${VAK}" fill-opacity="${f(.25 + .6 * u)}"/><path d="M0 -118V0H76V-118" fill="none" stroke="${INKT}" stroke-width="4"/><rect x="3" y="${f(-h - 10)}" width="70" height="10" fill="${GRIJS}" ${RAND}/>${r.los ? '' : `<path d="M-6 -76H82" stroke="${INKT}" stroke-width="5"/>`}`; };
/* Iemand in een drukke zaal loopt zigzag. */
const zaal = r => { const p = r.vol ? [[0, 40], [30, 12], [44, 60], [84, 44], [70, 8], [116, 20], [124, 66]] : [[0, 40], [130, 14], [260, 52]], u = (klok.s * .55 % 1) * (p.length - 1), i = Math.floor(u), w = u - i, q = p[i].map((a, j) => a + (p[i + 1][j] - a) * w); return (r.vol ? [[36, 0], [50, 72], [96, 50], [64, -4], [126, 12], [130, 78], [170, 30], [200, 64], [214, 8], [250, 40]] : [[144, 4]]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${GRIJS}" ${RAND}/>`).join('') + `<path d="M${p.slice(0, i + 1).concat([q]).map(a => a.map(f).join(' ')).join('L')}" fill="none" stroke="${INKT}" stroke-width="2"/><circle cx="${f(q[0])}" cy="${f(q[1])}" r="9" fill="${VAK}" ${RAND}/>`; };
const S = {soorten: {hagel, ballen, lopers, emmers, zuiger, zaal}};
film('kg-hagel', 'Hagel valt op een dak. Snellere hagel geeft hardere en meer klappen.', 170, {},
  ['Hagelstenen vallen op een dak. Elke klap is kort, maar samen voel je een gelijkmatige druk.', {h: ['hagel', 180, 140, {n: 9, v: .6}]}],
  ['Vallen ze sneller, dan is elke klap harder. Er komen ook meer klappen per seconde.', {h: ['hagel', 180, 140, {n: 9, v: 1.3, k: VAK}]}], S);
film('kg-ballen', 'Een lichte en een zware bal hebben evenveel bewegingsenergie. De lichte is sneller.', 170, {},
  ['Een kleine en een grote bal hebben evenveel bewegingsenergie.', {b: ['ballen', 50, 50, {}], a: T(8, 20, 'licht', {a: 'start'}), c: T(8, 160, 'zwaar', {a: 'start'})}],
  ['De lichte bal moet daarvoor veel sneller gaan. Zo is het ook met lichte en zware moleculen.', {b: ['ballen', 50, 50, {}], a: T(8, 20, 'licht: snel', {a: 'start'}), c: T(8, 160, 'zwaar: langzaam', {a: 'start'})}], S);
film('kg-lopers', 'Negen hardlopers starten tegelijk. De meeste lopen ongeveer even hard, twee zijn veel sneller.', 180, {},
  ['Negen hardlopers starten tegelijk. De meeste zitten dicht bij elkaar.', {l: ['lopers', 46, 34, {}]}],
  ['Twee lopers zijn veel sneller. Zij trekken het gemiddelde omhoog, tot boven de snelheid van de grote groep.', {l: ['lopers', 46, 34, {}]}], S);
film('kg-emmers', 'Dezelfde hoeveelheid water wordt verdeeld over drie of over vijf emmers.', 170, {},
  ['Verdeel een hoeveelheid water over drie emmers. Het water staat vrij hoog.', {e: ['emmers', 104, 130, {f: 3}]}],
  ['Verdeel dezelfde hoeveelheid over vijf emmers. Het water staat nu lager. Voor hetzelfde peil heb je meer water nodig.', {e: ['emmers', 46, 130, {f: 5}]}], S);
film('kg-zuiger', 'Twee cilinders krijgen warmte. Links zit de zuiger vast, rechts gaat hij omhoog.', 180, {a: T(98, 172, 'zuiger vast'), b: T(258, 172, 'zuiger los')},
  ['Twee cilinders met hetzelfde gas krijgen warmte. Links zit de zuiger vast. Alle warmte maakt het gas warmer.', {l: ['zuiger', 60, 145, {}], r: ['zuiger', 220, 145, {los: 1}]}],
  ['Rechts tilt het gas ook de zuiger op. Dat kost extra energie. Voor dezelfde temperatuur is rechts dus meer warmte nodig.', {l: ['zuiger', 60, 145, {}], r: ['zuiger', 220, 145, {los: 1}]}], S);
film('kg-zaal', 'Iemand loopt door een volle zaal en botst steeds. In een lege zaal gaat het rechtdoor.', 150, {},
  ['In een volle zaal bots je om de paar passen tegen iemand op. Je loopt zigzag en komt niet ver.', {z: ['zaal', 50, 40, {vol: 1}]}],
  ['In een bijna lege zaal loop je lange stukken rechtdoor. Zo is het ook in een gas met een lage druk.', {z: ['zaal', 50, 40, {}]}], S);
