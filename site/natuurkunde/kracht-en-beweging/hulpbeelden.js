/* Animaties onder de hulpknoppen van Kracht, beweging en energie (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in hulpbouw.js. */
import { film, rij, T, P, L, VAK, BLAUW, WIT } from '../hulpbouw.js';
const kar = n => ({ g: L(10, 130, 340, 0), a: ['auto', 95 + [0, 15, 60, 135][n], 122, { g: 1 }], f: P(95 + [0, 15, 60, 135][n] - 78, 104, 40, 0, { k: '#2b6cb0' }), ...(n ? { v: P(95 + [0, 15, 60, 135][n] + 34, 104, n * 24, 0) } : {}), t: T(180, 40, `${n} s: ${n * 2} m/s`, { m: 22 }) });
film('kb-erbij', 'Een kracht duwt tegen een wagen van 300 kilogram. Elke seconde komt er 2 meter per seconde bij.', 160, {},
  ['Op een wagen van 300 kg werkt 600 N (blauw). De versnelling is 600 : 300 = 2 m/s².', kar(0)], ['Na 1 s: 2 m/s.', kar(1)], ['Na 2 s: er is weer 2 m/s bij gekomen.', kar(2)], ['Na 3 s: 6 m/s. Zolang de kracht blijft, komt er elke seconde 2 m/s bij.', kar(3)]);
const hok = (n, k, x = 60) => rij(n, i => ['h' + i, ['blok', x + (i % 3) * 30, 60 + Math.floor((i % 9) / 3) * 30, { b: 28, h: 28, k, rond: 1 }]]);
film('kb-kwadraat', 'Drie in het kwadraat is een vierkant van 3 bij 3: negen hokjes. Dat twee keer is 18, en de helft is 9.', 205, {},
  ['Stel: 2 kg en 3 m/s. Doe eerst het kwadraat. 3 × 3 = 9: een vierkant van 3 bij 3.', { ...hok(9, VAK), t: T(180, 180, '3² = 9', { m: 21 }) }],
  ['Keer de massa: 2 × 9 = 18. Twee van die vierkanten.', { ...hok(9, VAK), ...rij(9, i => ['q' + i, ['blok', 210 + (i % 3) * 30, 60 + Math.floor(i / 3) * 30, { b: 28, h: 28, k: VAK, rond: 1 }]]), t: T(180, 180, '9 × 2 = 18', { m: 21 }) }],
  ['Neem de helft: 9 J.', { ...hok(9, VAK), ...rij(9, i => ['q' + i, ['blok', 210 + (i % 3) * 30, 60 + Math.floor(i / 3) * 30, { b: 28, h: 28, k: WIT, rond: 1, streep: 1 }]]), t: T(180, 180, 'de helft van 18 = 9 J', { m: 21 }) }]);
const V = [9, 15, 18, 19], E = [9, 6, 3, 1];
const val = n => ({ g: L(30, 180, 300, 0), ...rij(n, i => ['a' + i, ['blok', 70 + i * 72, 180 - (V[i] - E[i]) * 7 / 2, { b: 44, h: (V[i] - E[i]) * 7, k: BLAUW, rond: 0 }]]), ...rij(n, i => ['e' + i, ['blok', 70 + i * 72, 180 - (V[i] - E[i]) * 7 - E[i] * 3.5, { b: 44, h: E[i] * 7, k: VAK, rond: 0 }]]), ...rij(n, i => ['w' + i, T(70 + i * 72, 172 - V[i] * 7, V[i] + ' m/s', { m: 16 })]), ...rij(n, i => ['s' + i, T(70 + i * 72, 200, i + 1 + ' s', { m: 16 })]) });
film('kb-steedsminder', 'Vier balken voor de snelheid: 9, 15, 18 en 19. Het oranje stuk dat erbij komt, wordt steeds kleiner.', 210, {},
  ['Na 1 s val je met 9 m/s.', val(1)], ['In de tweede seconde komt er 6 m/s bij (oranje).', val(2)], ['Daarna nog maar 3 m/s. Je valt wel nog steeds sneller!', val(3)], ['Daarna nog maar 1 m/s. De versnelling wordt kleiner, de snelheid niet.', val(4)]);
