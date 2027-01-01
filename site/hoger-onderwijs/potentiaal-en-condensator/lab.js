/* Potentiaal en condensatoren – Vrij proberen en starten. De motor is ../../gedeeld/stappenlab.js. */
import * as K from './kern.js';
import {startLab} from '../../gedeeld/stappenlab.js';
import {min as k, schuif, knoppen, eh} from '../elektromagnetisme.js';
import {teken, Vpunt, Epunt} from './beeld.js';
import {WALK} from './uitleg.js';
import {HULP} from './uitleghulp.js';
const nC = eh('nC'), muF = eh('µF'), C0 = V => K.plaatC(V.A / 1e4, V.d / 1000, V.er);
startLab({
  app: 'potentiaal-en-condensator', kern: K, walk: WALK, hulp: HULP, teken,
  vrij: {
    woord: ['situatie', 'situaties'],
    begin: {scene: 'landschap', qa: 4, qb: -3, px: 240, py: 90, soort: 'platen', x: 4, A: 100, d: 2, er: 1, U: 12, accu: true, Q: 0, net: 'gemengd', c1: 6, c2: 2, c3: 1, Un: 12, a: 2, b: 8, cer: 2.3},
    scenes: [
      {id: 'landschap', n: 'Landschap van potentiaal', t: 'Versleep het meetpunt. Kijk hoe het veld op de lijnen staat.'},
      {id: 'helling', n: 'Potentiaal en helling', t: 'Schuif het punt langs de grafiek en vergelijk de helling met het veld.'},
      {id: 'plaat', n: 'Een plaatcondensator', t: 'Koppel de bron los en trek de platen uit elkaar. Wat verandert er?'},
      {id: 'netwerk', n: 'Condensatoren schakelen', t: 'Kies een schakeling. Welke condensator krijgt de grootste spanning?'},
      {id: 'coax', n: 'Een coaxkabel', t: 'Verander de kern en de mantel. Waar is het veld het sterkst?'}
    ],
    bediening: (V, nv, s) => ({
      landschap: [schuif('qa', 'Linker lading', -5, 5, 1, nC), schuif('qb', 'Rechter lading', -5, 5, 1, nC), schuif('px', 'Meetpunt: links–rechts', 20, 460, 5, x => `${k(x / 20)} cm`), schuif('py', 'Meetpunt: boven–onder', 20, 310, 5, x => `${k(x / 20)} cm`)],
      helling: [{soort: 'lijst', k: 'soort', label: 'Situatie', opties: Object.entries(K.PROFIEL).map(([id, p]) => [id, p.naam])}, schuif('x', 'Plaats x', .5, 9.5, .1, eh('cm'))],
      plaat: [{...knoppen('accu', 'Bron', [[true, 'aangesloten'], [false, 'los']]), na: W => { if (!W.accu) W.Q = C0(W) * W.U; }}, ...(V.accu ? [schuif('U', 'Spanning van de bron', 2, 24, 1, eh('V'))] : []), schuif('A', 'Oppervlakte van een plaat', 50, 220, 10, eh('cm²')), schuif('d', 'Afstand tussen de platen', 1, 5, .5, eh('mm')), schuif('er', 'Stof ertussen: εᵣ', 1, 8, .5, x => x === 1 ? '1 (lucht)' : k(x))],
      netwerk: [knoppen('net', 'Schakeling', [['serie', 'serie'], ['parallel', 'parallel'], ['gemengd', 'gemengd']]), schuif('c1', 'C₁', 1, 12, 1, muF), schuif('c2', 'C₂', 1, 12, 1, muF), schuif('c3', 'C₃', 1, 12, 1, muF), schuif('Un', 'Bronspanning', 2, 24, 2, eh('V'))],
      coax: [{...schuif('a', 'Straal van de kern a', .5, 6, .5, eh('mm')), na: W => { W.b = Math.max(W.b, W.a + 1); }}, {...schuif('b', 'Binnenstraal van de mantel b', 2, 9, .5, eh('mm')), na: W => { W.a = Math.min(W.a, W.b - 1); }}, schuif('cer', 'Stof ertussen: εᵣ', 1, 5, .1, k)]
    })[s.id],
    sleep: (naam, x, y, V) => { V.px = Math.max(20, Math.min(460, x)); V.py = Math.max(20, Math.min(310, y)); },
    toestand: (V, nv, s) => {
      if (s.id === 'landschap') { const L = [[150, 165, V.qa], [330, 165, V.qb]], v = Vpunt(L, V.px, V.py), E = Math.hypot(...Epunt(L, V.px, V.py)); return {beeld: {scene: 'landschap', qa: V.qa, qb: V.qb, px: V.px, py: V.py, vrij: true}, rijen: [['potentiaal in het punt', `${k(Math.round(v))} V`], ['veldsterkte in het punt', `${k(E / 1000)} kV/m`]], titel: `V = ${k(Math.round(v))} V`, tekst: 'Tussen twee buurlijnen is V steeds twee keer zo groot.', uit: 'De lijnen horen bij 150, 300, 600, 1200 en 2400 V, en bij dezelfde waarden met een minteken. De grijze lijn is 0 V. Het veld staat overal loodrecht op de lijnen en wijst naar lagere potentiaal.'}; }
      if (s.id === 'helling') { const p = K.PROFIEL[V.soort], E = p.E(V.x); return {beeld: {scene: 'helling', soort: V.soort, x: V.x}, rijen: [['potentiaal', `${k(p.V(V.x))} V`], ['veld E = −dV/dx', `${k(E || 0)} V/cm`]], titel: E > .01 ? 'Het veld wijst naar rechts' : E < -.01 ? 'Het veld wijst naar links' : 'Het veld is nul', tekst: 'Het veld wijst altijd naar de kant waar V daalt.', uit: {platen: 'In de metalen platen is V overal gelijk. Daartussen daalt V in een rechte lijn. Het veld is daar overal even sterk.', bol: 'In de metalen bol is V constant en E = 0. Buiten de bol daalt V met 1/r en E met 1/r².', heuvel: 'Op de top is de helling nul, dus ook het veld. Aan weerszijden wijst het veld van de top af.'}[V.soort]}; }
      if (s.id === 'plaat') { const C = C0(V), Q = V.accu ? C * V.U : V.Q, U = Q / C; return {beeld: {scene: 'plaat', A: V.A, d: V.d, er: V.er, U: V.U, accu: V.accu, ...(V.accu ? {} : {Q})}, rijen: [['capaciteit', `${k(C * 1e12)} pF`], ['spanning', `${k(U)} V`], ['lading', `${k(Q * 1e9)} nC`], ['veld', `${k(U / V.d)} kV/m`], ['energie', `${k(C * U * U / 2 * 1e9)} nJ`]], titel: V.accu ? 'De spanning ligt vast' : 'De lading ligt vast', tekst: V.accu ? 'De bron houdt U gelijk. Lading stroomt toe of weg.' : 'De lading kan niet weg. Nu verandert de spanning.', uit: V.accu ? 'Met de bron aangesloten is U vast. Wordt C groter, dan levert de bron extra lading en neemt de energie ½·C·U² toe.' : 'Met de bron los is Q vast. Trek je de platen uit elkaar, dan blijft het veld gelijk, maar stijgen U en de energie. Die energie lever jij: de platen trekken elkaar aan.'}; }
      if (s.id === 'netwerk') { const C = [V.c1, V.c2, V.c3], N = K.netwerk(V.net, C, V.Un); return {beeld: {scene: 'netwerk', soort: V.net, C, U: V.Un}, rijen: [['vervangingscapaciteit', muF(N.C)], ['lading uit de bron', `${k(N.C * V.Un)} µC`], ['energie', `${k(N.C * V.Un ** 2 / 2)} µJ`]], titel: `Samen ${k(N.C)} µF`, tekst: {serie: 'In serie is de lading overal gelijk.', parallel: 'Parallel is de spanning overal gelijk.', gemengd: 'C₂ en C₃ staan parallel. Samen staan ze in serie met C₁.'}[V.net], uit: 'Controleer jezelf: in serie is de uitkomst altijd kleiner dan de kleinste condensator. Parallel is hij groter dan de grootste. In serie krijgt de kleinste condensator de grootste spanning, want U = Q/C.'}; }
      const C = K.coaxC(V.a, V.b, V.cer); return {beeld: {scene: 'coax', a: V.a, b: V.b, er: V.cer}, rijen: [['verhouding b/a', k(V.b / V.a)], ['capaciteit per meter', `${k(C * 1e12)} pF/m`], ['veld bij de kern (10 V)', `${k(K.coaxE(10, V.a, V.b, V.a * 1.000001))} kV/m`], ['veld bij de mantel (10 V)', `${k(K.coaxE(10, V.a, V.b, V.b * .999999))} kV/m`]], titel: 'Alleen de verhouding telt', tekst: 'Verdubbel a en b allebei: de capaciteit blijft gelijk.', uit: 'C/ℓ = 2π·ε₀·εᵣ/ln(b/a). De lijnen van gelijke potentiaal horen bij gelijke stappen in spanning. Bij de kern liggen ze dichter op elkaar: daar is het veld het sterkst.'};
    }
  },
  start: () => ({beeld: {scene: 'landschap', qa: 4, qb: -3, px: 240, py: 90}, titel: 'Een landschap van spanning', tekst: 'Het veld wijst altijd naar de lagere kant.'})
});
