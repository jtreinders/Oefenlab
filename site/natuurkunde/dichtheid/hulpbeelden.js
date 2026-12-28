/* Animaties onder de hulpknoppen van Dichtheid (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, naast, INKT, VAK, BLAUW, WIT, GEEL, f } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy) => ['pijl', x, y, { dx, dy }], LOOD = '#6b7587', R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round"`;
/* Weegschaal: links en rechts een ding op de balk. scheef in graden, rechts omlaag is positief. */
const weeg = (scheef, l, r) => { const h = scheef * Math.PI / 180, zak = 110 * Math.sin(h); return { w: ['wip', 180, 168, { l: 140, scheef }], l: [l[0], 70, 164 - zak - (l[2] || 0), l[1]], r: [r[0], 290, 164 + zak - (r[2] || 0), r[1]] }; };
const kub = (id, n, x, y, k = VAK, d = 26, per = 3) => rij(n, i => [id + i, ['blok', x + (i % per) * d, y - Math.floor(i / per) * d, { b: d - 2, h: d - 2, k, rond: 2 }]]);
const zak = r => `<path d="M${-r.b / 2} 0q-6 ${f(-r.h / 2)} 4 ${-r.h}l${r.b - 8} 0q10 ${f(r.h / 2)} 4 ${r.h}z" fill="${r.k}" ${R}/><path d="M${4 - r.b / 2} ${-r.h}l-3 -8h${r.b - 2}l-3 8" fill="${r.k}" ${R}/><text y="${f(-r.h / 2 + 5)}" text-anchor="middle" font-size="${r.m || 16}" font-weight="700" fill="${INKT}">${r.t}</text>`;
const emmer = r => `<path d="M-28 -48L-20 0H20L28 -48z" fill="${r.k}" ${R}/><path d="M-28 -48Q0 -84 28 -48" fill="none" ${R}/><text y="-18" text-anchor="middle" font-size="15" font-weight="700" fill="${r.tk || INKT}">${r.t}</text>`;
const S = { soorten: { zak, emmer } };

film('di-winkel', 'Een grote zak chips en een klein pak suiker op een weegschaal. De kleine kant is zwaarder.', 210, {},
  ['Links een grote zak chips. Rechts een klein pak suiker. Kijk eerst alleen naar de grootte: de chips wint.', weeg(0, ['zak', { b: 88, h: 110, k: GEEL, t: 'chips' }], ['zak', { b: 44, h: 48, k: WIT, t: 'suiker', m: 14 }])],
  ['Laat de weegschaal los. De kant met suiker zakt. Suiker is zwaarder, ook al is het pak kleiner.', weeg(9, ['zak', { b: 88, h: 110, k: GEEL, t: 'chips' }], ['zak', { b: 44, h: 48, k: WIT, t: 'suiker', m: 14 }])], S);
film('di-emmer', 'Eerst een kilo veren en een kilo lood: even zwaar. Daarna twee even grote emmers: de emmer lood zakt.', 230, {},
  ['Een kilo veren is een enorme zak. Een kilo lood is een klein blokje. De weegschaal blijft recht: allebei een kilo.', weeg(0, ['zak', { b: 120, h: 120, k: WIT, t: '1 kg veren' }], ['blok', { b: 28, h: 22, k: LOOD }, 11])],
  ['Nu eerlijk vergelijken: neem van allebei evenveel ruimte. Twee dezelfde emmers.', weeg(0, ['emmer', { k: WIT, t: 'veren' }], ['emmer', { k: LOOD, tk: '#fff', t: 'lood' }])],
  ['De emmer lood is veel zwaarder. Dát bedoelen we met: lood is een zware stof.', weeg(11, ['emmer', { k: WIT, t: 'veren' }], ['emmer', { k: LOOD, tk: '#fff', t: 'lood' }])], S);
film('di-stuk', 'Een pak van zes en een pak van twee. Per stuk vergelijken, net als één kubusje wegen.', 200, {},
  ['Welk pak is duurder? Dat kun je zo niet eerlijk zeggen: het ene pak is groter.', { ...kub('a', 6, 60, 120, VAK), ...kub('b', 2, 240, 120, BLAUW), ta: T(86, 160, '6 stuks'), tb: T(253, 160, '2 stuks') }],
  ['Pak daarom van allebei één stuk. Nu vergelijk je gelijk met gelijk.', { ...kub('a', 6, 60, 120, WIT), ...kub('b', 2, 240, 120, WIT), a6: ['blok', 146, 60, { b: 24, h: 24, k: VAK, rond: 2 }], b6: ['blok', 206, 60, { b: 24, h: 24, k: BLAUW, rond: 2 }], ta: T(86, 160, '6 stuks'), tb: T(253, 160, '2 stuks') }],
  ['Zo werkt dichtheid ook: weeg van elke stof één kubusje van 1 cm³.', { w: ['wip', 176, 120, { l: 70, scheef: 8 }], a6: ['blok', 126, 97, { b: 24, h: 24, k: VAK, rond: 2 }], b6: ['blok', 226, 110, { b: 24, h: 24, k: BLAUW, rond: 2 }], t: T(176, 180, '1 cm³ tegen 1 cm³') }]);
const bak = ['pad', 0, 0, { d: 'M-65 -100V0H65V-100', b: 2.6 }];
const bollen = (id, x, n, per, r, k) => rij(n, i => [id + i, ['bol', x - (per - 1) * r + (i % per) * 2 * r, 150 - r - Math.floor(i / per) * 2 * r, { r: r - .8, k }]]);
film('di-doos', 'Twee gelijke dozen. In de ene passen zes pingpongballen, in de andere veel knikkers.', 210, { a: ['pad', 95, 150, bak[3]], b: ['pad', 265, 150, bak[3]] },
  ['Twee dezelfde dozen. Links gaan pingpongballen in. Er passen er maar een paar in.', { ...bollen('p', 95, 6, 3, 20, WIT), ta: T(95, 178, 'pingpong') }],
  ['Rechts gaan knikkers in. Die zijn klein, dus er passen er veel meer in.', { ...bollen('p', 95, 6, 3, 20, WIT), ...bollen('k', 265, 48, 8, 7.8, VAK), ta: T(95, 178, 'pingpong'), tb: T(265, 178, 'knikkers') }],
  ['En elke knikker is van glas, dus zwaarder dan een holle bal. De rechterdoos is veel zwaarder, terwijl de dozen even groot zijn.', { ...bollen('p', 95, 6, 3, 20, WIT), ...bollen('k', 265, 48, 8, 7.8, VAK), ta: T(95, 178, 'licht'), tb: T(265, 178, 'zwaar') }]);
const goud = (id, x, n, d, k, r) => rij(n * n, i => [id + i, ['bol', x + (i % n - (n - 1) / 2) * d, 90 + (Math.floor(i / n) - (n - 1) / 2) * d, { r, k }]]);
film('di-goud', 'Even grote kubusjes lood en goud. In het goud zitten de deeltjes dichter op elkaar.', 212, { a: ['blok', 95, 90, { b: 120, h: 120, k: WIT }], b: ['blok', 265, 90, { b: 120, h: 120, k: WIT }], ta: T(95, 176, 'lood'), tb: T(265, 176, 'goud') },
  ['Twee even grote kubusjes. In lood zitten de deeltjes vrij ruim. Hier teken je er 9.', { ...goud('l', 95, 3, 38, LOOD, 15) }],
  ['In goud zitten ze dichter op elkaar. In dezelfde ruimte passen er hier 16.', { ...goud('l', 95, 3, 38, LOOD, 15), ...goud('g', 265, 4, 29, GEEL, 13.5) }],
  ['Eén gouddeeltje is iets lichter dan één looddeeltje. Maar 16 is veel meer dan 9. Goud wint dus.', { ...goud('l', 95, 3, 38, LOOD, 15), ...goud('g', 265, 4, 29, GEEL, 13.5), ka: T(180, 200, '16 is meer dan 9', { m: 17 }) }]);
const brood = r => `<path d="M-17 8q-6 -20 17 -20t17 20z" fill="#d8b98a" ${R}/><path d="M-7 -6l5 6M3 -8l5 6" stroke="${INKT}" stroke-width="1.4"/>`;
film('di-broodjes', 'Zes broodjes kosten samen 12 euro. Je deelt eerlijk en vindt de prijs van één broodje. Daarna zeven kubusjes van samen 35 gram.', 200, {},
  ['Zes broodjes kosten samen 12 euro.', { ...naast('b', 6, 55, 50, 70, () => ['brood', {}]), t: T(180, 130, '12 euro', { m: 20 }) }],
  ['Verdeel de euro’s over de broodjes. Elk broodje krijgt er 2. Want 12 : 6 = 2.', { ...naast('b', 6, 55, 50, 70, () => ['brood', {}]), ...naast('e', 6, 46, 50, 108, () => ['bol', { r: 8, k: GEEL }]), ...naast('g', 6, 64, 50, 108, () => ['bol', { r: 8, k: GEEL }]), t: T(180, 154, '12 : 6 = 2 euro', { m: 20 }) }],
  ['Met kubusjes doe je hetzelfde. Zeven kubusjes wegen samen 35 gram. Eén kubusje: 35 : 7 = 5 gram.', { ...naast('k', 7, 48, 44, 74, () => ['blok', { b: 34, h: 34, k: VAK, t: '5' }]), t: T(180, 140, '35 : 7 = 5 gram', { m: 20 }) }], { soorten: { brood } });
const BAK = { w: ['bak', 180, 190, { b: 320, h: 150, peil: 115 }] };
film('di-stam', 'Een boomstam drijft, een muntje zinkt. Daarna wordt de stam vergeleken met evenveel water.', 220, BAK,
  ['Een boomstam van honderden kilo’s. Hij drijft. Een muntje van een paar gram. Dat zinkt.', { s: ['blok', 120, 76, { b: 170, h: 40, k: '#a57a4c', rond: 18 }], m: ['bol', 280, 183, { r: 6, k: GEEL }] }],
  ['Pak evenveel ruimte water als de stam: een “stam van water”.', { s: ['blok', 120, 76, { b: 170, h: 40, k: '#a57a4c', rond: 18 }], v: ['blok', 120, 140, { b: 170, h: 40, k: '#dbeafe', rond: 18, streep: 1, t: 'evenveel water' }], m: ['bol', 280, 183, { r: 6, k: GEEL }] }],
  ['De stam is lichter dan dat water. Daarom drijft hij. Het muntje is zwaarder dan een muntje van water. Daarom zinkt het.', { s: ['blok', 120, 76, { b: 170, h: 40, k: '#a57a4c', rond: 18, t: 'lichter' }], v: ['blok', 120, 140, { b: 170, h: 40, k: '#dbeafe', rond: 18, streep: 1, t: 'zwaarder' }], m: ['bol', 280, 183, { r: 6, k: GEEL }], p: P(280, 130, 0, 36) }]);
const schip = r => `<path d="M-80 -34L-62 26H62L80 -34" fill="${r.vol > .02 ? 'none' : WIT}" ${R}/>${r.vol > .02 ? `<path d="M${f(-62 - 18 * r.vol)} ${f(26 - 60 * r.vol)}L-62 26H62L${f(62 + 18 * r.vol)} ${f(26 - 60 * r.vol)}z" fill="${BLAUW}"/>` : ''}<path d="M-80 -34L-62 26H62L80 -34" fill="none" stroke="${LOOD}" stroke-width="7" stroke-linejoin="round"/><text y="2" text-anchor="middle" font-size="15" font-weight="700" fill="${INKT}">${r.t}</text>`;
film('di-schip', 'Een blok staal zinkt. Hetzelfde staal als schip drijft, tot het vol water loopt.', 230, { w: ['bak', 180, 210, { b: 330, h: 170, peil: 130 }] },
  ['Een blok staal zinkt meteen naar de bodem.', { a: ['blok', 180, 186, { b: 60, h: 40, k: LOOD }] }],
  ['Maak van hetzelfde staal een schip. Er zit nu vooral lucht in. Staal en lucht samen zijn lichter dan evenveel water: het drijft.', { b: ['schip', 180, 84, { vol: 0, t: 'lucht' }] }],
  ['Loopt het vol water, dan is de lucht weg. Het schip zinkt.', { b: ['schip', 180, 178, { vol: 1, t: 'water' }] }], { soorten: { schip } });
const laag = (y, t, k) => ['blok', 260, y, { b: 90, h: 38, k, t, rond: 0 }], fles = (x, y, t, k) => ['blok', x, y, { b: 66, h: 34, k, t }];
film('di-rij', 'Drie vloeistoffen A, B en C. Je zet ze op volgorde van licht naar zwaar en schenkt ze in een glas.', 210, { g: ['pad', 260, 170, { d: 'M-46 -140V0H46V-140', b: 3 }] },
  ['Drie vloeistoffen: A, B en C. Kijk naar het gewicht van één kubusje.', { a: fles(90, 50, 'A 0,7', GEEL), b: fles(90, 100, 'B 1,2', VAK), c: fles(90, 150, 'C 1,0', BLAUW) }],
  ['Zet ze op volgorde. De lichtste gaat naar boven, de zwaarste naar beneden.', { a: fles(90, 50, 'A 0,7', GEEL), c: fles(90, 100, 'C 1,0', BLAUW), b: fles(90, 150, 'B 1,2', VAK) }],
  ['Zo liggen ze ook in het glas: A, dan C, dan B.', { a: laag(74, 'A 0,7', GEEL), c: laag(112, 'C 1,0', BLAUW), b: laag(150, 'B 1,2', VAK) }]);
film('di-letters', 'Een blok van 30 gram bestaat uit 6 kubusjes. De letters m, V en rho komen op hun plek.', 200, {},
  ['Het hele blok weegt 30 gram. Dat is m.', { ...kub('k', 6, 70, 100, VAK, 34), m: T(104, 150, 'm = 30 g', { m: 18 }) }],
  ['Tel de kubusjes: het zijn er 6. Dat is V.', { ...kub('k', 6, 70, 100, VAK, 42), m: T(104, 150, 'm = 30 g', { m: 18 }), v: T(260, 70, 'V = 6 cm³', { m: 18 }) }],
  ['Verdeel de 30 gram over 6 kubusjes. Elk kubusje: 30 : 6 = 5 gram. Dat is ρ.', { ...rij(6, i => ['k' + i, ['blok', 62 + (i % 3) * 42, 100 - Math.floor(i / 3) * 42, { b: 36, h: 36, k: VAK, t: '5' }]]), m: T(104, 150, 'm = 30 g', { m: 18 }), v: T(260, 70, 'V = 6 cm³', { m: 18 }), r: T(260, 110, 'ρ = 30 : 6 = 5', { m: 18 }) }]);
