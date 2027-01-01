/* Wet van Gauss – Vrij proberen en starten. De motor is ../../gedeeld/stappenlab.js. */
import * as K from './kern.js';
import {startLab} from '../../gedeeld/stappenlab.js';
import {min as k, schuif, knoppen, eh} from '../elektromagnetisme.js';
import {teken} from './beeld.js';
import {WALK} from './uitleg.js';
import {HULP} from './uitleghulp.js';
const nC = eh('nC'), cm = eh('cm');
startLab({
  app: 'wet-van-gauss', kern: K, walk: WALK, hulp: HULP, teken,
  vrij: {
    woord: ['situatie', 'situaties'],
    begin: {scene: 'flux', qa: 4, qb: -2, mx: 150, my: 165, R: 74, N: 6, L: 20, d: 8, vol: true, Rb: 5, Qb: 5, r: 3, la: 10, rl: 3, s1: 40, s2: -40, Qg: 2, qg: 3},
    scenes: [
      {id: 'flux', n: 'Ladingen in een gesloten oppervlak', t: 'Schuif het paarse oppervlak over de ladingen. Wanneer verandert de flux?'},
      {id: 'staaf', n: 'Een geladen staaf in stukjes', t: 'Knip de staaf in meer stukjes. Hoe goed wordt de som?'},
      {id: 'bol', n: 'Binnen en buiten een geladen bol', t: 'Verander de straal van het paarse oppervlak en volg de grafiek.'},
      {id: 'lijn', n: 'Een lange geladen draad', t: 'Maak de cilinder groter. Hoe snel neemt het veld af?'},
      {id: 'vlakken', n: 'Twee geladen platen', t: 'Kies per plaat de lading. Waar werken de velden samen?'},
      {id: 'geleider', n: 'Een holle geleider', t: 'Hang een lading in de holte. Waar gaat de lading in het metaal zitten?'}
    ],
    bediening: (V, nv, s) => ({
      flux: [schuif('qa', 'Linker lading', -5, 5, 1, nC), schuif('qb', 'Rechter lading', -5, 5, 1, nC), schuif('mx', 'Plaats van het oppervlak', 90, 390, 10, x => `${Math.round((x - 90) / 3)} %`), schuif('R', 'Straal van het oppervlak', 40, 140, 2, x => cm(x / 20))],
      staaf: [schuif('N', 'Aantal stukjes', 1, 30, 1, x => x), schuif('L', 'Lengte van de staaf', 4, 24, 2, cm), schuif('d', 'Afstand tot P', 4, 16, 1, cm)],
      bol: [knoppen('vol', 'Lading', [[true, 'in de hele bol'], [false, 'alleen op de rand']]), schuif('Rb', 'Straal van de bol', 3, 8, 1, cm), schuif('r', 'Straal van het oppervlak', .5, 14, .5, cm)],
      lijn: [schuif('la', 'Lading per meter', 2, 20, 2, eh('nC/m')), schuif('rl', 'Straal van de cilinder', 1, 10, .5, cm)],
      vlakken: [schuif('s1', 'Linker plaat', -80, 80, 10, eh('nC/m²')), schuif('s2', 'Rechter plaat', -80, 80, 10, eh('nC/m²'))],
      geleider: [schuif('Qg', 'Nettolading van de geleider', -5, 5, 1, nC), schuif('qg', 'Lading in de holte', -5, 5, 1, nC)]
    })[s.id],
    sleep: (naam, x, y, V) => { V.mx = Math.max(60, Math.min(420, x)); V.my = Math.max(60, Math.min(270, y + V.R)); },
    toestand: (V, nv, s) => {
      if (s.id === 'flux') { const B = {scene: 'flux', qa: V.qa, qb: V.qb, mx: V.mx, my: V.my, R: V.R, vrij: true}, in1 = Math.hypot(150 - V.mx, 165 - V.my) < V.R, in2 = Math.hypot(330 - V.mx, 165 - V.my) < V.R, Q = (in1 ? V.qa : 0) + (in2 ? V.qb : 0);
        return {beeld: B, rijen: [['omsloten lading', nC(Q)], ['nettoflux', `${k(K.flux(Q * 1e-9))} N·m²/C`]], titel: Q ? `Φ = ${k(K.flux(Q * 1e-9))} N·m²/C` : 'De nettoflux is nul', tekst: 'Groen gaat naar buiten, rood gaat naar binnen.', uit: 'Φ = Q_om/ε₀. Schuif je het oppervlak zonder dat er een lading in of uit gaat, dan veranderen alle pijlen. De nettoflux blijft toch gelijk. Het beeld is een doorsnede; het oppervlak is een bol.'.replace('Q_om', 'Q<sub>om</sub>')}; }
      if (s.id === 'staaf') { const a = K.staafN(5e-9, V.L / 100, V.d / 100, V.N), e = K.staaf(5e-9, V.L / 100, V.d / 100); return {beeld: {scene: 'staaf', N: V.N, L: V.L, d: V.d}, rijen: [[`som van ${V.N} ${V.N === 1 ? 'stukje' : 'stukjes'}`, `${k(a / 1000)} kN/C`], ['exact (integraal)', `${k(e / 1000)} kN/C`], ['verschil', `${k(Math.abs(a / e - 1) * 100 < .005 ? 0 : Math.abs(a / e - 1) * 100)} %`]], titel: `E = ${k(a / 1000)} kN/C`, tekst: 'De staaf heeft een lading van 5 nC. De lichte pijlen liggen kop aan staart.', uit: 'Met één stukje doe je alsof alle lading in het midden zit. Het veld is dan te groot. Ver van de staaf maakt dat weinig uit, dichtbij wel. Bij veel stukjes komt de som heel dicht bij de integraal.'}; }
      if (s.id === 'bol') { const E = K.bolveld(5e-9, V.Rb / 100, V.r / 100, V.vol), in_ = V.r < V.Rb, Q = in_ ? V.vol ? 5 * (V.r / V.Rb) ** 3 : 0 : 5; return {beeld: {scene: 'bol', vol: V.vol, R: V.Rb, Q: 5, r: V.r, vast: true}, rijen: [['omsloten lading', `${k(Q)} nC`], ['veld op het oppervlak', `${k(E / 1000)} kN/C`]], titel: in_ ? 'Binnen de bol' : 'Buiten de bol', tekst: 'De bol heeft een lading van 5 nC.', uit: V.vol ? 'Binnen de bol groeit de omsloten lading met r³ en het oppervlak met r². Het veld neemt dus toe met r. Buiten de bol komt er geen lading meer bij. Dan neemt het veld af met 1/r².' : 'Alle lading zit op de rand. Een oppervlak binnen de bol omsluit niets, dus het veld is daar nul. Op de rand springt het veld ineens omhoog.'}; }
      if (s.id === 'lijn') { const E = K.lijnveld(V.la * 1e-9, V.rl / 100); return {beeld: {scene: 'lijn', la: V.la, r: V.rl}, rijen: [['veld op het oppervlak', `${k(E / 1000)} kN/C`], ['veld op de dubbele afstand', `${k(E / 2000)} kN/C`]], titel: `E = ${k(E / 1000)} kN/C`, tekst: 'Het veld gaat alleen door de mantel van de cilinder.', uit: 'E = λ/(2π·ε₀·r). De schaal van de grafiek past zich aan de lading aan. De vorm blijft dus gelijk. Kijk naar de tabel voor de echte waarde.'}; }
      if (s.id === 'vlakken') { const [a, b] = K.tweeVlakken(V.s1 * 1e-9, V.s2 * 1e-9); return {beeld: {scene: 'vlakken', s1: V.s1, s2: V.s2}, rijen: [['veld tussen de platen', `${k(Math.abs(b) / 1000)} kN/C`], ['veld buiten de platen', `${k(Math.abs(a) / 1000)} kN/C`]], titel: V.s1 === -V.s2 && V.s1 ? 'Een condensator' : 'Twee velden opgeteld', tekst: 'Van een positieve plaat af, naar een negatieve plaat toe.', uit: 'Elke plaat geeft E = |σ|/(2ε₀), overal even sterk. Zijn de ladingen even groot en tegengesteld, dan is het veld buiten de platen nul. Tussen de platen is het dan σ/ε₀. Kies ook eens twee gelijke ladingen.'}; }
      const h = K.holte(V.Qg, V.qg); return {beeld: {scene: 'geleider', Q: V.Qg, q: V.qg}, rijen: [['lading op de binnenkant', nC(h.binnen)], ['lading op de buitenkant', nC(h.buiten)]], titel: 'In het metaal is E = 0', tekst: 'De lading gaat naar de randen van het metaal.', uit: 'Leg een oppervlak in het metaal. Daar is het veld nul, dus de omsloten lading ook. Op de binnenkant komt daarom precies de tegengestelde lading van wat er in de holte hangt. De rest zit op de buitenkant.'};
    }
  },
  start: () => ({beeld: {scene: 'flux', qa: 4, qb: -2, mx: 150, R: 74}, titel: 'Tel wat eruit gaat', tekst: 'Alleen de lading binnen het oppervlak bepaalt de nettoflux.'}),
  naslag: () => document.querySelector('#foto')?.innerHTML || ''
});
