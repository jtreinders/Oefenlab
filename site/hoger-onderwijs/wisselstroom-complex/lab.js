/* Wisselstroom met complexe getallen – Vrij proberen en starten. De motor is ../../gedeeld/stappenlab.js. */
import * as K from './kern.js';
import {startLab} from '../../gedeeld/stappenlab.js';
import {min as k, schuif, knoppen, eh, VAK, GROEN, INKT} from '../elektromagnetisme.js';
import {teken} from './beeld.js';
import {WALK} from './uitleg.js';
import {HULP} from './uitleghulp.js';
const Hz = x => x >= 1000 ? `${k(x / 1000)} kHz` : `${k(x)} Hz`, log = x => 10 ** (x / 20), amp = I => I < 1 ? `${k(I * 1e3)} mA` : `${k(I)} A`, grad = x => `${k(Math.abs(x) < .05 ? 0 : x)}°`;
startLab({
  app: 'wisselstroom-complex', kern: K, walk: WALK, hulp: HULP, teken,
  vrij: {
    woord: ['situatie', 'situaties'],
    begin: {scene: 'fasoren', u1: 60, u2: 40, fi: 90, el: 'L', fe: 50, R: 40, L: 100, C: 50, Rr: 10, fs: 50, x: 100, soort: 'laag', Rf: 10, Cf: 10, ff: 64, P: 1000, cos: .7, Cc: 0},
    scenes: [
      {id: 'fasoren', n: 'Twee spanningen optellen', t: 'Verander de fasehoek. Wanneer is de som het grootst? En het kleinst?'},
      {id: 'element', n: 'Eén onderdeel', t: 'Kies een onderdeel en verander de frequentie. Wat doet de stroom?'},
      {id: 'serie', n: 'R, L en C in serie', t: 'Zoek een frequentie waarbij Z precies reëel is.'},
      {id: 'reson', n: 'Resonantie', t: 'Maak R kleiner. Wat gebeurt er met de piek?'},
      {id: 'filter', n: 'Een RC-filter', t: 'Schuif de frequentie langs de kantelfrequentie.'},
      {id: 'vermogen', n: 'De arbeidsfactor verbeteren', t: 'Zet een condensator parallel. Hoe klein kun je de stroom maken?'}
    ],
    bediening: (V, nv, s) => ({
      fasoren: [schuif('u1', 'Topwaarde van U₁', 10, 80, 5, eh('V')), schuif('u2', 'Topwaarde van U₂', 10, 80, 5, eh('V')), schuif('fi', 'Fasehoek van U₂ ten opzichte van U₁', -180, 180, 15, eh('°'))],
      element: [knoppen('el', 'Onderdeel', [['R', 'weerstand 100 Ω'], ['L', 'spoel 100 mH'], ['C', 'condensator 10 µF']]), schuif('fe', 'Frequentie', 10, 1000, 10, Hz)],
      serie: [schuif('R', 'Weerstand', 5, 100, 5, eh('Ω')), schuif('L', 'Zelfinductie', 0, 300, 10, eh('mH')), schuif('C', 'Capaciteit', 10, 200, 5, eh('µF')), schuif('fs', 'Frequentie', 20, 150, 1, Hz)],
      reson: [schuif('Rr', 'Weerstand', 2, 40, 1, eh('Ω')), schuif('x', 'Frequentie', 20, 200, 1, x => Hz(x / 100 * K.f0(.01, 1e-5)))],
      filter: [knoppen('soort', 'Uitgang over', [['laag', 'de condensator'], ['hoog', 'de weerstand']]), schuif('Rf', 'Weerstand', 1, 100, 1, eh('kΩ')), schuif('Cf', 'Capaciteit', 1, 100, 1, eh('nF')), schuif('ff', 'Frequentie', 20, 100, 1, x => Hz(log(x)))],
      vermogen: [schuif('P', 'Werkelijk vermogen', 200, 3000, 100, eh('W')), schuif('cos', 'Arbeidsfactor cos φ', .4, .95, .05, k), schuif('Cc', 'Condensator parallel', 0, 150, 1, eh('µF'))]
    })[s.id],
    toestand: (V, nv, s) => {
      if (s.id === 'fasoren') { const a = K.polair(V.u1, 0), b = K.polair(V.u2, V.fi), c = K.cplus(a, b), m = K.mod(c), M = Math.max(V.u1, V.u2, m, 1) / .97; return {beeld: {scene: 'draai', p: [['U_1', V.u1 / M, 0, VAK], ['U_2', V.u2 / M, V.fi, GROEN], ...(m > .5 ? [['som', m / M, K.hoek(c), INKT]] : [])]}, rijen: [['U₁ als complex getal', `${K.cz(a)} V`], ['U₂ als complex getal', `${K.cz(b.map(x => Math.abs(x) < 1e-9 ? 0 : x))} V`], ['de som', `${m < 1e-6 ? 0 : K.cz(c.map(x => Math.abs(x) < 1e-9 ? 0 : x))} V`], ['topwaarde van de som', `${k(m)} V`], ['gewoon opgeteld', `${V.u1 + V.u2} V`]], titel: `Samen ${k(m)} V`, tekst: 'Alleen bij 0° mag je de topwaarden gewoon optellen.', uit: 'Bij 180° trek je de topwaarden van elkaar af. Zijn ze dan even groot, dan blijft er niets over. Zo werkt ook een koptelefoon die geluid wegdrukt.'}; }
      if (s.id === 'element') { const w = K.omega(V.fe), Z = {R: K.ZR(100), L: K.ZL(w, .1), C: K.ZC(w, 1e-5)}[V.el], I = 10 / K.mod(Z); return {beeld: {scene: 'draai', el: V.el, p: [['U', .95, 0, VAK], ['I', Math.max(.12, Math.min(.95, .5 + .25 * Math.log10(I / .1))), -K.hoek(Z), '#1d4fd8']]}, rijen: [['impedantie', `${K.cz(Z)} Ω`], ['stroom bij 10 V effectief', amp(I)], ['hoek van de stroom', grad(-K.hoek(Z))]], titel: {R: 'Gelijk op', L: 'De stroom loopt achter', C: 'De stroom loopt voor'}[V.el], tekst: {R: 'De frequentie maakt niet uit.', L: 'Hogere frequentie: minder stroom.', C: 'Hogere frequentie: meer stroom.'}[V.el], uit: 'De pijlen draaien in het beeld altijd even snel, ook als jij de frequentie verandert. Anders zou je niets meer zien: bij 50 Hz draaien ze vijftig keer per seconde rond. De lengte van de blauwe pijl is logaritmisch.'}; }
      if (s.id === 'serie') { const w = K.omega(V.fs), xl = w * V.L / 1e3, xc = 1e6 / (w * V.C), Z = [V.R, xl - xc], m = K.mod(Z), I = 24 / m; return {beeld: {scene: 'serie', R: V.R, xl, xc}, rijen: [['ω·L', `${k(xl)} Ω`], ['1/(ω·C)', `${k(xc)} Ω`], ['Z', `${K.cz(Z)} Ω`], ['|Z| en hoek', `${k(m)} Ω, ${grad(K.hoek(Z))}`], ['stroom bij 24 V', amp(I)], ['spanning over R, L en C', `${k(I * V.R)}, ${k(I * xl)} en ${k(I * xc)} V`]], titel: Math.abs(Z[1]) < .05 * V.R ? 'Z is vrijwel reëel' : Z[1] > 0 ? 'De spoel overheerst' : 'De condensator overheerst', tekst: 'Tel de drie spanningen gewoon op: dat is meer dan 24 V.', uit: 'De spanningen over L en C zijn tegengesteld gericht. Daarom kan elk van beide groter zijn dan de bronspanning, terwijl de complexe som toch precies 24 V is.'}; }
      if (s.id === 'reson') { const f0 = K.f0(.01, 1e-5), q = K.kwaliteit(V.Rr, .01, 1e-5), x = V.x / 100, I = 10 / V.Rr / Math.hypot(1, q * (x - 1 / x)); return {beeld: {scene: 'reson', q, x}, rijen: [['resonantiefrequentie', Hz(f0)], ['kwaliteitsfactor Q', k(q)], ['bandbreedte f₀/Q', Hz(f0 / q)], ['stroom bij 10 V', amp(I)], ['spanning over de condensator', `${k(I / (K.omega(f0 * x) * 1e-5))} V`]], titel: Math.abs(x - 1) < .006 ? 'Resonantie' : x < 1 ? 'Onder de resonantiefrequentie' : 'Boven de resonantiefrequentie', tekst: 'Een kleine R geeft een hoge en smalle piek.', uit: 'De spoel is 10 mH, de condensator 10 µF. De grafiek is geschaald op de hoogste stroom. De bandbreedte is het gebied waar de stroom minstens 71 % van de piek is. Een radio kiest zo één zender.'}; }
      if (s.id === 'filter') { const fk = K.kantel(V.Rf * 1e3, V.Cf * 1e-9), f = log(V.ff), H = K.overdracht(V.soort, f / fk), h = K.mod(H); return {beeld: {scene: 'filter', soort: V.soort, x: f / fk}, rijen: [['kantelfrequentie', Hz(fk)], ['|H|', `${k(h)} (${k(K.dB(h))} dB)`], ['fasehoek van de uitgang', grad(K.hoek(H))], ['uitgang bij 1 V ingang', `${k(h)} V`]], titel: V.soort === 'laag' ? 'Laagdoorlaatfilter' : 'Hoogdoorlaatfilter', tekst: h > .95 ? 'Dit signaal gaat er vrijwel helemaal door.' : h > .7071 ? 'Dit signaal wordt iets kleiner.' : 'Dit signaal wordt tegengehouden.', uit: 'De grafiek loopt van 0,01 tot 100 keer de kantelfrequentie. Zo’n filter zit in een luidsprekerbox: lage tonen gaan naar de grote luidspreker, hoge tonen naar de kleine.'}; }
      const b = K.belasting(230, V.P, V.cos, V.Cc / 1e6), b0 = K.belasting(230, V.P, V.cos); return {beeld: {scene: 'vermogen', cos: V.cos, Qc: b.Qc / V.P}, rijen: [['blindvermogen van het apparaat', `${k(b.Q)} var`], ['geleverd door de condensator', `${k(b.Qc)} var`], ['stroom uit het net', `${k(b.I)} A (zonder condensator ${k(b0.I)} A)`], ['arbeidsfactor nu', k(b.cos)], ['verlies in de kabel', `${k(100 * (b.I / b0.I) ** 2)} % van eerst`]], titel: `cos φ = ${k(b.cos)}`, tekst: b.Qn > .03 * V.P ? 'Er gaat nog energie heen en weer door de kabel.' : b.Qn < -.03 * V.P ? 'De condensator is te groot: nu loopt de stroom voor.' : 'Het net levert bijna alleen nog werkelijk vermogen.', uit: 'Het apparaat merkt niets van de condensator. De spanning en het werkelijke vermogen blijven gelijk. Alleen de stroom in de kabel wordt kleiner. Het verlies in de kabel gaat met het kwadraat van die stroom.'};
    }
  },
  start: () => ({beeld: {scene: 'draai', el: 'L'}, titel: 'Sinussen worden pijlen', tekst: 'Pijlen worden complexe getallen. Dan reken je weer met de wet van Ohm.'})
});
