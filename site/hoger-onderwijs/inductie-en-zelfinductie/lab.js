/* Inductie en zelfinductie – Vrij proberen en starten. De motor is ../../gedeeld/stappenlab.js. */
import * as K from './kern.js';
import {startLab} from '../../gedeeld/stappenlab.js';
import {min as k, schuif, knoppen, eh} from '../elektromagnetisme.js';
import {teken} from './beeld.js';
import {WALK} from './uitleg.js';
import {HULP} from './uitleghulp.js';
const top = V => Math.max(...Array.from({length: 161}, (_, i) => Math.abs(K.VORM[V].fn(i / 20)[1])));
startLab({
  app: 'inductie-en-zelfinductie', kern: K, walk: WALK, hulp: HULP, teken,
  vrij: {
    woord: ['situatie', 'situaties'],
    begin: {scene: 'rails', B: .8, l: 30, v: 4, R: .5, vorm: 'trap', Bm: .5, N: 50, Rw: 4, rw: 6, dB: .6, aan: true, U: 12, Rr: 6, Lr: 60, N2: 5, M: 20, Lc: 10, Cc: 10, Rc: 2},
    scenes: [
      {id: 'rails', n: 'Een staaf op rails', t: 'Verander de weerstand. Waarom wordt trekken dan zwaarder of lichter?'},
      {id: 'flux', n: 'Een veld dat verandert', t: 'Kies een verloop van B. Voorspel eerst de grafiek van U.'},
      {id: 'wervel', n: 'Het elektrische wervelveld', t: 'Maak de kring groter. Waar is het elektrische veld het sterkst?'},
      {id: 'rl', n: 'Een spoel inschakelen', t: 'Verander R en L. Welke twee dingen verandert R?'},
      {id: 'koppel', n: 'Twee spoelen op een kern', t: 'Verander het aantal windingen van spoel 2.'},
      {id: 'lc', n: 'Spoel en condensator', t: 'Maak L of C groter. Wat gebeurt er met de frequentie?'}
    ],
    bediening: (V, nv, s) => ({
      rails: [schuif('B', 'Veld', .1, 1.2, .1, eh('T')), schuif('l', 'Afstand tussen de rails', 12, 48, 2, eh('cm')), schuif('v', 'Snelheid', 0, 8, .5, eh('m/s')), schuif('R', 'Weerstand van de kring', .1, 2, .1, eh('Ω'))],
      flux: [{soort: 'lijst', k: 'vorm', label: 'Verloop van het veld', opties: Object.entries(K.VORM).map(([id, v]) => [id, v.naam])}, schuif('Bm', 'Grootste veld', .1, 1, .1, eh('T')), schuif('N', 'Aantal windingen', 1, 200, 1, x => `${x}`)],
      wervel: [schuif('Rw', 'Straal R van het gebied met veld', 1, 7, .5, eh('cm')), schuif('rw', 'Straal r van de kring', .5, 9.5, .5, eh('cm')), schuif('dB', 'Hoe snel verandert B?', .2, 1, .1, eh('T/s'))],
      rl: [knoppen('aan', 'Schakelen', [[true, 'inschakelen'], [false, 'uitschakelen']]), schuif('U', 'Spanning van de bron', 2, 24, 1, eh('V')), schuif('Rr', 'Weerstand', 1, 24, 1, eh('Ω')), schuif('Lr', 'Zelfinductie', 10, 400, 10, eh('mH'))],
      koppel: [schuif('N2', 'Windingen getekend in spoel 2', 1, 10, 1, x => `${x}`), schuif('M', 'Snelheid waarmee I₁ verandert', 5, 100, 5, eh('A/s'))],
      lc: [schuif('Lc', 'Zelfinductie L', 1, 50, 1, eh('mH')), schuif('Cc', 'Capaciteit C', 1, 50, 1, eh('µF')), schuif('Rc', 'Weerstand van de draad', 0, 20, 1, eh('Ω'))]
    })[s.id],
    toestand: (V, nv, s) => {
      if (s.id === 'rails') { const q = K.rails(V.B, V.l / 100, V.v, V.R); return {beeld: {scene: 'rails', B: V.B, l: V.l, v: V.v, R: V.R}, rijen: [['spanning U = B·ℓ·v', `${k(q.U)} V`], ['stroom I = U/R', `${k(q.I)} A`], ['remkracht F = B·I·ℓ', `${k(q.F)} N`], ['jouw vermogen F·v', `${k(q.F * V.v)} W`], ['warmte in R: U·I', `${k(q.P)} W`]], titel: V.v ? 'Trekken kost arbeid' : 'De staaf staat stil', tekst: V.v ? 'Alle arbeid wordt warmte in de weerstand.' : 'Zonder beweging verandert de flux niet.', uit: 'Een kleinere weerstand geeft meer stroom en dus een grotere remkracht. Trek je steeds met dezelfde kracht, dan wordt de staaf niet eindeloos sneller. Hij krijgt een eindsnelheid v = F·R/(B·ℓ)². Zo werkt ook een magneetrem.'}; }
      if (s.id === 'flux') { const d = top(V.vorm) * V.Bm; return {beeld: {scene: 'flux', vorm: V.vorm}, rijen: [['grootste dB/dt', `${k(d)} T/s`], ['grootste spanning (ring van 20 cm²)', `${k(d * V.N * .002 * 1000)} mV`]], titel: K.VORM[V.vorm].naam.replace(/^./, c => c.toUpperCase()), tekst: 'U is min de helling van B, maal N en A.', uit: {trap: 'Tijdens het stijgen en het dalen is de helling vast. De spanning is dan ook vast. Op het vlakke stuk is de spanning nul.', klap: 'Het veld komt snel op en zakt langzaam weg. De spanning heeft één hoge piek en daarna een lage, lange staart met het andere teken. De oppervlakten van beide stukken zijn even groot.', sinus: 'De spanning is ook een sinus, maar een kwart periode verschoven. Waar B door nul gaat, is de spanning het grootst.', om: 'Het veld gaat van “van je af” naar “naar je toe”. Bij nul is er geen veld, maar de helling loopt gewoon door. De spanning merkt daar niets van.'}[V.vorm]}; }
      if (s.id === 'wervel') { const E = K.wervelE(V.dB, V.Rw / 100, V.rw / 100), o = 2 * Math.PI * V.rw / 100; return {beeld: {scene: 'wervel', R: V.Rw, r: V.rw, dB: V.dB}, rijen: [['veld E op de kring', `${k(E * 1e3)} mV/m`], ['rondom: E · 2π·r', `${k(E * o * 1e3)} mV`], ['flux door de kring verandert met', `${k(E * o * 1e3)} mWb/s`]], titel: V.rw <= V.Rw ? 'Binnen het gebied' : 'Buiten het gebied', tekst: V.rw <= V.Rw ? 'Een grotere kring vangt meer flux.' : 'De flux blijft gelijk, maar de kring wordt langer.', uit: 'Het elektrische veld is het sterkst aan de rand van het gebied. Leg je op de kring een draad met een voltmeter, dan meet je de spanning uit de tweede rij. Ook buiten het gebied, waar B nul is.'}; }
      if (s.id === 'rl') { const t = V.Lr / V.Rr, I = V.U / V.Rr; return {beeld: {scene: 'rl', aan: V.aan, R: V.Rr, L: V.Lr, U: V.U}, rijen: [['tijdconstante τ = L/R', `${k(t)} ms`], [V.aan ? 'eindwaarde U/R' : 'beginwaarde U/R', `${k(I)} A`], ['energie in de spoel bij die stroom', `${k(K.spoelE(V.Lr, I))} mJ`], ['bijna klaar na 5·τ', `${k(5 * t)} ms`]], titel: V.aan ? 'De stroom stijgt' : 'De stroom zakt weg', tekst: V.aan ? 'Na één τ is 63 % bereikt.' : 'Na één τ is nog 37 % over.', uit: 'Een grotere R maakt de eindstroom kleiner én de tijdconstante korter. Een grotere L verandert alleen de tijd. De tijdas in het beeld loopt altijd van 0 tot 5·τ en is sterk vertraagd.'}; }
      if (s.id === 'koppel') { const M = V.N2 * 2; return {beeld: {scene: 'koppel', N2: V.N2}, rijen: [['wederzijdse inductie M', `${k(M)} mH`], ['helling van I₁', `${k(V.M)} A/s`], ['spanning U₂', `${k(M * V.M)} mV`]], titel: 'De helling bepaalt de spanning', tekst: 'Meer windingen vangen de flux vaker op.', uit: 'Op het hoogste punt van I₁ wisselt de helling van teken. Daar springt U₂ om. Bij een gelijkstroom is de helling nul en is er geen spanning. Daarom werkt een transformator alleen op wisselspanning.'}; }
      const f = K.lcF(V.Lc / 1e3, V.Cc / 1e6), Q = Math.sqrt(V.Lc / 1e3 / (V.Cc / 1e6)) / (V.Rc || 1e-9); return {beeld: {scene: 'lc', R: V.Rc}, rijen: [['eigenfrequentie 1/(2π·√(L·C))', `${k(f)} Hz`], ['trillingstijd', `${k(1000 / f)} ms`], ['kwaliteitsfactor √(L/C)/R', V.Rc ? k(Q) : 'oneindig']], titel: `${k(f)} Hz`, tekst: V.Rc ? 'De weerstand maakt van de energie warmte.' : 'Zonder weerstand trilt de kring eeuwig door.', uit: 'Vier keer zo veel L of C geeft een twee keer zo lage frequentie. Het beeld is vertraagd en laat altijd twee trillingen zien. Ook de demping is daar niet op schaal. Vul je de energie steeds aan, dan heb je een oscillator, zoals in een radio.'};
    }
  },
  start: () => ({beeld: {scene: 'rails', B: .8, l: 30, v: 4, R: .5}, titel: 'Verandering geeft spanning', tekst: 'De stroom werkt zijn oorzaak altijd tegen.'})
});
