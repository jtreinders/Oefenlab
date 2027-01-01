/* Maxwell en elektromagnetische golven – Vrij proberen en starten. De motor is ../../gedeeld/stappenlab.js. */
import * as K from './kern.js';
import {startLab} from '../../gedeeld/stappenlab.js';
import {min as k, C0, EPS0, schuif, knoppen, eh} from '../elektromagnetisme.js';
import {teken} from './beeld.js';
import {WALK} from './uitleg.js';
import {HULP} from './uitleghulp.js';
const cm = eh('cm'), hz = f => f >= 1e9 ? `${k(f / 1e9)} GHz` : f >= 1e6 ? `${k(f / 1e6)} MHz` : `${k(f / 1e3)} kHz`, len = l => l >= 1 ? `${k(l)} m` : l >= .01 ? `${k(l * 100)} cm` : `${k(l * 1000)} mm`;
const STOF = {lucht: ['lucht', 1.0003], water: ['water', 1.33], glas: ['glas', 1.52], diamant: ['diamant', 2.42]};
startLab({
  app: 'maxwell-en-golven', kern: K, walk: WALK, hulp: HULP, teken,
  vrij: {
    woord: ['situatie', 'situaties'],
    begin: {scene: 'golf', Ic: 2, R: 5, r: 3, wet: 'am', A: 60, lf: 80, pol: 0, g: 40, w: 1, zA: 86, af: 1, stof: 'glas'},
    scenes: [
      {id: 'golf', n: 'Een lopende golf', t: 'Verander de frequentie en de polarisatie. Wat blijft altijd loodrecht?'},
      {id: 'cond', n: 'Een condensator die laadt', t: 'Schuif de kring van binnen naar buiten de platen.'},
      {id: 'vier', n: 'De vier wetten', t: 'Kies een wet. Wat veroorzaakt wat?'},
      {id: 'malus', n: 'Een polarisatiefilter', t: 'Draai het filter. Bij welke hoek komt de helft door?'},
      {id: 'zeil', n: 'Een zonnezeil', t: 'Hoe groot moet een zeil zijn voor een kracht van 1 mN?'},
      {id: 'medium', n: 'Een golf in een stof', t: 'Kies een stof. Wat verandert er, en wat niet?'}
    ],
    bediening: (V, nv, s) => ({
      golf: [schuif('A', 'Top van het elektrische veld', 10, 100, 5, eh('V/m')), schuif('lf', 'Frequentie', 54, 100, 1, x => hz(10 ** (x / 10))), schuif('pol', 'Polarisatie: hoek met verticaal', 0, 90, 5, eh('°'))],
      cond: [schuif('Ic', 'Stroom in de draad', .5, 10, .5, eh('A')), schuif('R', 'Straal van de platen', 2, 8, .5, cm), schuif('r', 'Straal van de kring', .5, 12, .5, cm)],
      vier: [{soort: 'lijst', k: 'wet', label: 'Wet', opties: Object.entries(K.WET).map(([id, w]) => [id, w.naam])}],
      malus: [schuif('g', 'Hoek θ van het filter', 0, 180, 5, eh('°'))],
      zeil: [knoppen('w', 'Oppervlak', [[1, 'spiegel'], [0, 'zwart']]), schuif('zA', 'Oppervlakte van het zeil', 10, 400, 2, eh('m²')), schuif('af', 'Afstand tot de zon (aarde = 1)', .3, 3, .1, k)],
      medium: [{soort: 'lijst', k: 'stof', label: 'Stof', opties: Object.entries(STOF).map(([id, [n, i]]) => [id, `${n} (n = ${k(i)})`])}]
    })[s.id],
    toestand: (V, nv, s) => {
      if (s.id === 'golf') { const f = 10 ** (V.lf / 10), I = K.intens(V.A); return {beeld: {scene: 'golf', A: 30 + V.A * .75, la: 340 - (V.lf - 54) * 5.4, pol: V.pol}, rijen: [['golflengte c/f', len(C0 / f)], ['top van B = E/c', `${k(K.topB(V.A) * 1e9)} nT`], ['intensiteit', `${k(I)} W/m²`]], titel: hz(f), tekst: V.pol ? `E trilt ${V.pol}° scheef. B draait mee.` : 'E trilt verticaal, B horizontaal.', uit: 'E, B en de richting van de golf staan altijd loodrecht op elkaar. De golflengte in het beeld is niet op schaal: die loopt in het echt van ruim een kilometer tot drie centimeter. De snelheid is bij elke frequentie gelijk.'}; }
      if (s.id === 'cond') { const B = K.laadB(V.Ic, V.R / 100, V.r / 100), q = V.r <= V.R ? (V.r / V.R) ** 2 : 1; return {beeld: {scene: 'cond', R: V.R, r: V.r}, rijen: [['dE/dt tussen de platen', `${k(K.dEdt(V.Ic, V.R / 100) / 1e12)}·10¹² V/(m·s)`], ['verplaatsingsstroom door de kring', `${k(V.Ic * q)} A`], ['veld B op de kring', `${k(B * 1e6)} µT`]], titel: V.r <= V.R ? 'De kring ligt tussen de platen' : 'De kring is groter dan de platen', tekst: V.r <= V.R ? 'Een deel van de verplaatsingsstroom gaat erdoor.' : 'B is gelijk aan het veld naast de draad.', uit: 'De grafiek van B lijkt precies op die van een dikke draad. Het veld hangt af van hoe snel E verandert, niet van E zelf. Is de condensator vol, dan stopt de stroom en verdwijnt B.'}; }
      if (s.id === 'vier') { const w = K.WET[V.wet]; return {beeld: {scene: 'vier', kies: V.wet}, rijen: [['formule', w.f]], titel: w.naam, tekst: w.zin, uit: {ge: 'De flux door een gesloten vlak hangt alleen af van de lading erbinnen. Je rekent ermee bij bollen, draden en platen.', gb: 'Er is nooit een losse noord- of zuidpool gevonden. Breek je een magneet, dan heeft elk stuk weer twee polen.', fa: 'Hier werken generatoren, transformatoren en inductiekookplaten mee. Het elektrische veld loopt in kringen.', am: 'De tweede term is de toevoeging van Maxwell. Zonder die term zouden er geen elektromagnetische golven bestaan.'}[V.wet]}; }
      if (s.id === 'malus') { const q = K.malus(V.g); return {beeld: {scene: 'malus', g: V.g}, rijen: [['veld na het filter', `${k(Math.abs(Math.cos(V.g * Math.PI / 180)) < 1e-9 ? 0 : Math.abs(Math.cos(V.g * Math.PI / 180)) * 100)} %`], ['doorgelaten intensiteit', `${k(q < 1e-9 ? 0 : q * 100)} %`], ['bij ongepolariseerd licht', '50 %']], titel: `${k(q < 1e-9 ? 0 : q * 100)} % komt door`, tekst: 'Na het filter trilt het licht langs de as van het filter.', uit: 'Zet je tussen twee gekruiste filters een derde filter onder 45°, dan komt er weer licht door: een kwart van wat er op dat derde filter valt. Elk filter draait de trillingsrichting.'}; }
      if (s.id === 'zeil') { const I = K.ZON / V.af ** 2, p = K.druk(I, V.w), F = p * V.zA; return {beeld: {scene: 'zeil', w: V.w, q: Math.min(6, F / 7.8e-4 / (1 + V.w) * 2)}, rijen: [['intensiteit van het zonlicht', `${k(I)} W/m²`], ['stralingsdruk', `${k(p * 1e6)} µPa`], ['kracht', `${k(F * 1e3)} mN`], ['snelheid erbij per dag (20 kg)', `${k(F / 20 * 86400)} m/s`]], titel: `${k(F * 1e3)} mN`, tekst: V.w ? 'Terugkaatsen geeft twee keer zoveel druk.' : 'Opnemen geeft de helft van de druk van een spiegel.', uit: 'De kracht is klein, maar werkt altijd door en kost geen brandstof. De aantrekkingskracht van de zon is hier niet meegerekend. Twee keer zo ver van de zon is de druk vier keer zo klein.'}; }
      const [naam, n] = STOF[V.stof]; return {beeld: {scene: 'medium', n}, rijen: [['brekingsindex n', k(n)], ['snelheid', `${k(C0 / n / 1e8)}·10⁸ m/s`], ['golflengte van 600 nm wordt', `${k(600 / n)} nm`], ['εᵣ bij zichtbaar licht', k(n * n)]], titel: naam.replace(/^./, c => c.toUpperCase()), tekst: 'De frequentie blijft gelijk.', uit: 'Komt de golf schuin aan, dan moet hij door de lagere snelheid van richting veranderen: breking. De kleur die je ziet hangt af van de frequentie. Onder water ziet een rood voorwerp er daarom niet blauw uit, al is de golflengte korter.'};
    }
  },
  start: () => ({beeld: {scene: 'golf'}, titel: 'Licht is een elektromagnetische golf', tekst: 'E en B staan loodrecht op elkaar en maken elkaar steeds opnieuw.'}),
  naslag: () => document.querySelector('#foto')?.innerHTML || ''
});
