/* Elektrische velden: Vrij proberen, Uitleg en Oefenen voor klas 3 (index.html) en vwo bovenbouw (vwo.html, met data-niveau="vwo"). */
import * as K from './kern.js';
import {startLab} from '../../gedeeld/stappenlab.js';
import {teken} from './beeld.js';
import {WALK} from './uitleg.js';
import {HULP} from './uitleghulp.js';
const {komma: k, macht} = K, schuif = (k, label, min, max, step, toon) => ({soort: 'schuif', k, label, min, max, step, toon}), knoppen = (k, label, opties) => ({soort: 'knoppen', k, label, opties});
const eh = e => x => `${k(x)} ${e}`, nC = x => x ? `${x < 0 ? '−' : '+'}${k(Math.abs(x))} nC` : 'neutraal', DING = {ballon: ['ballon', 'trui', -1], buis: ['pvc-buis', 'wollen doek', -1], glas: ['glazen staaf', 'zijden doek', 1]};
const TWEE = {een: [{x: 0, y: 0, q: 1}], min: [{x: 0, y: 0, q: -1}], dipool: [{x: -1, y: 0, q: 1}, {x: 1, y: 0, q: -1}], gelijk: [{x: -1, y: 0, q: 1}, {x: 1, y: 0, q: 1}]};
const VWO = document.body.dataset.niveau === 'vwo';
const [klas3, vwo] = K.NIVEAUS, NIVEAUS = VWO ? [{...klas3, pagina: 'index.html?niveau=klas3'}, {id: vwo.id, naam: vwo.naam}] : [klas3, {...vwo, pagina: 'vwo.html'}];
const eigen = lijst => lijst.filter(x => VWO === (x.min === 'vwo'));   // elke pagina heeft een eigen uitleg en eigen proeven
startLab({
  app: 'elektrische-velden', kern: {...K, NIVEAUS}, walk: eigen(WALK), hulp: HULP, teken, doorsturen: !VWO,
  vrij: {
    begin: {scene: 'wrijven', ding: 'ballon', q1: 120, q2: 120, staaf: -1, bol: -1, c1: 5, c2: -5, cm: 5, veld: 'dipool', px: 0, py: .7, proef: 1, U: 500, d: 5, wie: 'elektron', Uv: 2000, Ua: 300},
    scenes: eigen([
      {id: 'wrijven', n: 'Wrijven', t: 'Wrijf en volg de elektronen. Wie wordt negatief?'},
      {id: 'hang', n: 'Twee ballonnen', t: 'Geef de ballonnen lading. Wanneer gaan ze uit elkaar en wanneer naar elkaar toe?'},
      {id: 'influentie', n: 'Een neutraal voorwerp', t: 'Houd een geladen staaf boven een stukje papier.'},
      {id: 'aarden', n: 'Aarden', t: 'Verbind een geladen bol met de aarde.'},
      {id: 'coulomb', n: 'Wet van Coulomb', t: 'Verander de ladingen en de afstand. Volg de stip in de grafiek.', min: 'vwo'},
      {id: 'veld', n: 'Veldlijnen', t: 'Zet punt P ergens neer. Welke kant wijst het veld daar op?', min: 'vwo'},
      {id: 'platen', n: 'Versnellen tussen twee platen', t: 'Verander de spanning, de afstand en het deeltje.', min: 'vwo'},
      {id: 'buis', n: 'Een elektronenbundel', t: 'Versnel elektronen en buig ze daarna af.', min: 'vwo'}
    ]),
    bediening: (V, nv, s) => ({
      wrijven: [knoppen('ding', 'Voorwerp', [['ballon', 'ballon'], ['buis', 'pvc-buis'], ['glas', 'glazen staaf']])],
      hang: [schuif('q1', 'Lading links', -240, 240, 20, nC), schuif('q2', 'Lading rechts', -240, 240, 20, nC)],
      influentie: [knoppen('staaf', 'Lading van de staaf', [[-1, 'negatief'], [1, 'positief']])],
      aarden: [knoppen('bol', 'Lading van de bol', [[-1, 'negatief'], [1, 'positief']])],
      coulomb: [schuif('c1', 'Lading 1', -10, 10, 1, nC), schuif('c2', 'Lading 2', -10, 10, 1, nC), schuif('cm', 'Afstand', 2, 11, .5, eh('cm'))],
      veld: [knoppen('veld', 'Ladingen', [['een', 'één plus'], ['min', 'één min'], ['dipool', 'plus en min'], ['gelijk', 'twee plus']]), schuif('px', 'P opzij', -2, 2, .1, x => k(x).replace('-', '−')), schuif('py', 'P omhoog', -1.3, 1.3, .1, x => k(x).replace('-', '−')), knoppen('proef', 'Lading in P', [[1, 'positief'], [-1, 'negatief']])],
      platen: [knoppen('wie', 'Deeltje', [['elektron', 'elektron'], ['proton', 'proton'], ['alfadeeltje', 'alfadeeltje']]), schuif('U', 'Spanning', 100, 2500, 100, eh('V')), schuif('d', 'Afstand tussen de platen', 3, 10, 1, eh('cm'))],
      buis: [schuif('Uv', 'Versnelspanning', 500, 3000, 100, eh('V')), schuif('Ua', 'Afbuigspanning', -500, 500, 25, x => `${k(x).replace('-', '−')} V`)]
    })[s.id],
    toestand: (V, nv, s) => {
      if (s.id === 'wrijven') { const [a, b, t] = DING[V.ding], [van, naar] = t < 0 ? [b, a] : [a, b]; return {beeld: {scene: 'wrijven', a, b, teken: t}, titel: `De elektronen gaan naar de ${naar}`, tekst: `De ${naar} wordt negatief, de ${van} positief.`, uit: 'De protonen zitten vast in de atoomkernen. Alleen elektronen verhuizen. Tel ze maar na: samen blijven het er evenveel. In het echt gaan er miljarden over, maar dat is nog steeds een heel klein deel van alle elektronen.'}; }
      if (s.id === 'hang') { const h = K.hangend(V.q1 * 1e-9, V.q2 * 1e-9), p = V.q1 * V.q2, F = Math.abs(K.coulomb(V.q1 * 1e-9, V.q2 * 1e-9, h.r)) * 1000; return {beeld: {scene: 'hang', q1: V.q1, q2: V.q2}, rijen: [['afstand', `${k(h.r * 100)} cm`], ['kracht op elke ballon', `${k(F)} mN`]], titel: p > 0 ? 'Ze stoten elkaar af' : p < 0 ? 'Ze trekken elkaar aan' : 'Er is geen kracht', tekst: p ? 'De kracht is op allebei even groot.' : 'Eén van de ballonnen heeft geen lading.', uit: p ? 'Gelijke ladingen stoten elkaar af, ongelijke trekken elkaar aan. Meer lading geeft meer kracht. De ballonnen hangen stil als de elektrische kracht in evenwicht is met de zwaartekracht en de spankracht.' : 'Er zou nog een heel kleine aantrekking zijn, omdat de lading in de neutrale ballon iets verschuift. Dat laten we hier weg. Je ziet het wel bij Een neutraal voorwerp.'}; }
      if (s.id === 'influentie') return {beeld: {scene: 'influentie', teken: V.staaf}, titel: 'Een neutraal voorwerp wordt aangetrokken', tekst: `De elektronen schuiven ${V.staaf < 0 ? 'van de staaf af' : 'naar de staaf toe'}.`, uit: 'Het papier heeft nog steeds evenveel plus als min. Alleen zit de ongelijke lading nu dichter bij de staaf. Dichtbij is de kracht groter. Daarom wordt het papier bij een positieve én bij een negatieve staaf aangetrokken.'};
      if (s.id === 'aarden') return {beeld: {scene: 'aarden', teken: V.bol}, titel: V.bol < 0 ? 'Elektronen gaan naar de aarde' : 'Elektronen komen uit de aarde', tekst: 'Daarna is de bol neutraal.', uit: 'In een metalen draad kunnen alleen elektronen bewegen. Een positieve bol wordt dus niet neutraal doordat er plus wegstroomt, maar doordat er elektronen bij komen.'};
      if (s.id === 'coulomb') { const F = Math.abs(K.coulomb(V.c1 * 1e-9, V.c2 * 1e-9, V.cm / 100)) * 1e6, p = V.c1 * V.c2; return {beeld: {scene: 'coulomb', q1: V.c1 || .001, q2: V.c2 || .001, cm: V.cm}, titel: p ? `F = ${k(F)} µN, ${p > 0 ? 'afstoten' : 'aantrekken'}` : 'Geen kracht', tekst: 'De stip loopt over de grafiek als je de afstand verandert.', uit: p ? `F = k·q·Q/r² = 8,99·10⁹·${k(Math.abs(V.c1))}·10⁻⁹·${k(Math.abs(V.c2))}·10⁻⁹/${k(V.cm / 100)}² = ${macht(F * 1e-6)} N. Maak de afstand twee keer zo groot: de kracht wordt vier keer zo klein.` : 'Zonder lading is er geen elektrische kracht.'}; }
      if (s.id === 'veld') return {beeld: {scene: 'veld', L: TWEE[V.veld], P: [V.px + 1e-4, V.py + 1e-4], proef: V.proef}, titel: V.proef > 0 ? 'De kracht wijst met het veld mee' : 'De kracht wijst tegen het veld in', tekst: 'De zwarte pijl E is het veld in P. De groene pijl is de kracht.', uit: 'Het veld in P is de som van de velden van alle ladingen. Dicht bij een lading is het veld sterk en liggen de lijnen dicht bij elkaar. Zoek bij twee gelijke ladingen het punt waar de velden elkaar opheffen.'};
      if (s.id === 'platen') { const n = V.wie === 'alfadeeltje' ? 2 : 1, m = {elektron: K.ME, proton: K.MP, alfadeeltje: 6.645e-27}[V.wie], E = V.U / V.d * 100; return {beeld: {scene: 'platen', U: V.U, cm: V.d, wie: V.wie}, rijen: [['veldsterkte', `${macht(E)} V/m`], ['kracht', `${macht(n * K.QE * E)} N`], ['kinetische energie', `${n * V.U} eV`], ['eindsnelheid', `${macht(K.vNa(n * K.QE, V.U, m))} m/s`]], titel: `${n * V.U} eV aan het eind`, tekst: `Het ${V.wie} versnelt naar de ${V.wie === 'elektron' ? 'positieve' : 'negatieve'} plaat.`, uit: 'E = U/d en F = q·E. De kracht blijft gelijk, dus de versnelling ook. Verander de afstand: de kracht verandert, maar de eindsnelheid niet. Alleen de lading, de massa en de spanning tellen.'}; }
      const y = K.afbuiging(.04, V.Uv, V.Ua, .028) * 100, raak = Math.abs(y) >= 1.4; return {beeld: {scene: 'buis', U: V.Uv, Ua: V.Ua}, rijen: [['snelheid na versnellen', `${macht(K.vNa(K.QE, V.Uv, K.ME))} m/s`], ['afbuiging aan het eind van de platen', raak ? 'raakt een plaat' : `${k(Math.abs(y))} cm`]], titel: raak ? 'De bundel raakt een plaat' : V.Ua ? 'De bundel buigt naar de positieve plaat' : 'De bundel gaat rechtdoor', tekst: 'Tussen de platen is de baan een parabool, daarna een rechte lijn.', uit: 'Meer versnelspanning: de elektronen gaan sneller, zijn korter tussen de platen en buigen minder af. Meer afbuigspanning: een sterker veld en meer afbuiging.'};
    }
  },
  start: () => VWO ? {beeld: {scene: 'veld', L: TWEE.dipool}, titel: 'Een elektrisch veld', tekst: 'De lijnen lopen van plus naar min.'} : ({beeld: {scene: 'wrijven', teken: -1, a: 'ballon', b: 'trui'}, titel: 'Volg de elektronen', tekst: 'Alleen de minnen verhuizen.'})
});
