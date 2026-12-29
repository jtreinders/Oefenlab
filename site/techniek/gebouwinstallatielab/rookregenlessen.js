import {les, metric as m, range as r} from '../productietechniek/les.js';
import {keuzeStap, getalStap} from '../oefenen/motor.js';
import {EINDE, SPEED, stapNu} from '../machines/tijdstap.js';
import {balans} from './verspreiding.js';
import {regenView, rookView} from './rookregenbeeld.js';

export function rook(p, t = EINDE) {
  const stap = stapNu(t, p.tijd), {a, b} = balans(p.deur / 100, 0, 0, stap), v = balans(p.deur / 100, 0, 0, Math.max(0, stap - 1));
  return {stap, a, b, samen: a + b, verschilVoor: v.a - v.b, wissel: b - v.b};
}
export function regen(p, t = EINDE) {
  const stap = stapNu(t, p.tijd), q = balans(0, p.regen, p.grond, stap), v = balans(0, p.regen, p.grond, Math.max(0, stap - 1)), L = x => 1000 * x;
  const straatNu = L(q.straat - v.straat), vatNu = L(q.vat - v.vat);
  return {stap, vat: L(q.vat), put: L(q.put), bodem: L(q.bodem), straat: L(q.straat), perMinuut: p.regen / .6, gevallen: p.regen * stap / .6,
    rioolNu: L(q.put - v.put), bodemNu: L(q.bodem - v.bodem), vatNu, straatNu,
    toestand: q.vat < 1e-9 ? 'De buffer is leeg' : straatNu > .01 ? 'De buffer loopt over' : 'De buffer loopt vol'};
}
const teken = (module, p) => module.draw(p, module.model(p, EINDE), EINDE, {overlay: module.overlays[0], flow: true, labels: false});

const rookOefenen = {
  tijd: EINDE,
  waarom: {
    'deur:Rook in B': 'Een grotere opening laat per minuut een groter deel van het verschil door.',
    'deur:Rook samen': 'De deur maakt geen rook en haalt ook geen rook weg. Hij verdeelt de rook alleen.',
    'deur:Rook in A': 'Wat er door de deur naar B gaat, verdwijnt uit A.'
  },
  hints: {deur: 'De bron staat in kamer A. Wat verandert er aan de weg naar kamer B?', tijd: 'De bron brandt tien minuten. Daarna gaat het mengen door.'},
  voorbeelden: {kijk: 'Waar komt de rook vandaan?', voorspel: 'De deur gaat dicht. Wat doet de rook in B?', stel: 'Zet de deur zo ver open dat er een bepaalde hoeveelheid rook in B komt.', reken: 'Hoeveel rook gaat er in één minuut door de deur?'},
  reken: [
    {id: 'rk-samen', niveau: 0, doel: 'Rook samen', eenheid: 'eenheden', digits: 2, gegeven: ['Rook in A', 'Rook in B'], absTol: .02,
      vraag: () => 'Bereken hoeveel rook er in de twee kamers samen zit.',
      formule: {juist: 'samen = A + B', fout: [['samen = A − B', 'Dat is het verschil tussen de kamers.'], ['samen = A × B', 'Je telt twee hoeveelheden op. Vermenigvuldigen hoort hier niet.']]},
      bereken: g => g['Rook in A'] + g['Rook in B']},
    {id: 'rk-deur', niveau: 1, doel: 'Door de deur deze minuut', eenheid: 'eenheden', digits: 2, gegeven: ['Verschil een minuut eerder', 'deur'], absTol: .012, geldig: (_g, _p, a) => a > .05,
      vraag: () => 'Staat de deur helemaal open, dan gaat er per minuut 0,12 deel van het verschil door. Een kleinere opening laat naar verhouding minder door. Bereken wat er deze minuut naar B ging.',
      formule: {juist: 'door de deur = 0,12 × opening : 100 × verschil', fout: [['door de deur = 0,12 × verschil : opening', 'Een grotere opening laat meer door. Je deelt er dus niet door.'], ['door de deur = verschil − 0,12', '0,12 is een deel van het verschil. Dan vermenigvuldig je.']]},
      invullen: g => `0,12 × ${g.deur} : 100 × ${g['Verschil een minuut eerder'].toLocaleString('nl-NL')}`,
      bereken: g => .12 * g.deur / 100 * g['Verschil een minuut eerder']}
  ],
  vragen: [
    {id: 'rk-stop', stap: 'voorspel', soort: 'eigen', niveau: 0,
      maak: (_r, {module, standaard}) => {
        const van = {...standaard, deur: 100, tijd: 10}, p = {...van, tijd: 20};
        return {tag: 'voorspel en test', vraag: 'De deur staat open. Na tien minuten is het vuur uit. Er komt geen nieuwe rook meer bij.', groot: 'Wat doet de rook in kamer B daarna?', params: van, t: EINDE, svg: teken(module, van), na: {svg: teken(module, p), tekst: 'Na twintig minuten zit er in B bijna evenveel rook als in A.'},
          stappen: [keuzeStap('Voorspel', 'Vergelijk eerst hoeveel rook er in A en in B zit.', 'Die neemt nog toe', [['Die blijft gelijk', 'Het vuur is uit, maar in A zit nog meer rook dan in B. Het mengen gaat door.'], ['Die neemt meteen af', 'Rook verdwijnt in dit model niet. Er gaat juist nog rook van A naar B.']], {hint: 'Waar zit op dit moment de meeste rook?', goedTekst: 'A bevat meer rook dan B. Zolang dat zo is, gaat er rook naar B.'})]};
      }}
  ]
};
const regenOefenen = {
  tijd: EINDE,
  waarom: {
    'regen:Water in de buffer': 'Er valt meer water dan het riool en de bodem samen kunnen verwerken.',
    'grond:Water in de buffer': 'De bodem neemt per minuut meer op. Er blijft minder over voor de buffer.'
  },
  hints: {regen: 'Het riool verwerkt hoogstens 30 L per minuut. Waar gaat het extra water heen?', grond: 'De bodem krijgt water vóór de buffer. Wat blijft er dan over?', tijd: 'Kijk of er per minuut meer bij komt dan er weg kan.'},
  voorbeelden: {kijk: 'Welk onderdeel laat het waterpeil zien?', voorspel: 'De bodem neemt meer water op. Wat doet de buffer?', stel: 'Kies de regen die bij een volle buffer hoort.', reken: 'Hoeveel liter valt er per minuut op het dak?'},
  reken: [
    {id: 'rg-minuut', niveau: 0, doel: 'Regen per minuut', eenheid: 'L/min', digits: 1, gegeven: ['regen'], geldig: g => g.regen >= 10,
      vraag: () => 'Het dak is 100 m². 1 mm regen op 1 m² is 1 L water. Bereken hoeveel liter er per minuut valt.',
      formule: {juist: 'liter per minuut = regen × 100 : 60', fout: [['liter per minuut = regen × 100', 'Dit is de hoeveelheid per uur. Een uur heeft 60 minuten.'], ['liter per minuut = regen : 60', 'Je vergeet dat het dak 100 m² groot is.']]},
      invullen: g => `${g.regen} × 100 : 60`, bereken: g => g.regen * 100 / 60},
    {id: 'rg-balans', niveau: 1, doel: 'Water in de buffer', eenheid: 'L', digits: 0, gegeven: ['Gevallen regen', 'Naar het riool', 'In de bodem', 'Naar de straat'], absTol: 3, geldig: (_g, _p, a) => a > 40,
      vraag: () => 'Al het water dat valt, komt ergens terecht. Bereken hoeveel water er in de buffer zit.',
      formule: {juist: 'buffer = gevallen − riool − bodem − straat', fout: [['buffer = gevallen − riool', 'Er gaat ook water naar de bodem en soms naar de straat.'], ['buffer = riool + bodem + straat', 'Dat water zit juist niet in de buffer.']]},
      invullen: g => `${g['Gevallen regen']} − ${g['Naar het riool']} − ${g['In de bodem']} − ${g['Naar de straat']}`,
      bereken: g => g['Gevallen regen'] - g['Naar het riool'] - g['In de bodem'] - g['Naar de straat']}
  ],
  vragen: [
    {id: 'rg-vol', stap: 'reken', soort: 'eigen', niveau: 2,
      maak: (_r, {module, standaard}) => {
        const p = {...standaard, regen: 60, grond: 20, tijd: 1}, na = {...p, tijd: 21};
        return {tag: 'reken in stappen', vraag: 'Het regent 60 mm per uur. De bodem neemt 20 L per minuut op en het riool 30 L per minuut. In de buffer past 1000 L.', groot: 'Na hoeveel minuten is de buffer vol?', svg: teken(module, p), params: p, t: EINDE, na: {svg: teken(module, na), tekst: 'Na 20 minuten is de buffer vol. Vanaf minuut 21 loopt er 50 L per minuut naar de straat.'},
          stappen: [
            getalStap('Hoeveel water valt er per minuut?', 'Het dak is 100 m². Geef je antwoord in L/min.', 100, 'L/min', {hint: '60 mm per uur is 1 mm per minuut.', fouten: [{waarde: 6000, tekst: 'Dit is de hoeveelheid per uur. Deel door 60.'}, {waarde: 60, tekst: 'Je vergeet de oppervlakte van het dak.'}], goedTekst: '1 mm op 100 m² is 100 L.'}),
            getalStap('Hoeveel gaat er per minuut naar de buffer?', 'Trek af wat het riool en de bodem opnemen. Geef je antwoord in L/min.', 50, 'L/min', {hint: 'Riool en bodem nemen samen 30 + 20 L per minuut op.', fouten: [{waarde: 70, tekst: 'Je vergeet de bodem.'}, {waarde: 80, tekst: 'Je vergeet het riool.'}], goedTekst: '100 − 30 − 20 = 50 L per minuut.'}),
            getalStap('Wanneer is de buffer vol?', 'Geef je antwoord in minuten.', 20, 'min', {hint: 'Hoe vaak past het water van één minuut in de hele buffer?', goedTekst: '1000 : 50 = 20 minuten.'})]};
      }},
    {id: 'rg-kleinebui', stap: 'voorspel', soort: 'eigen', niveau: 1,
      maak: (_r, {module, standaard}) => {
        const van = {...standaard, regen: 10, grond: 0, tijd: 30}, p = {...van, grond: 60};
        return {tag: 'voorspel en test', vraag: 'Het regent maar 10 mm per uur. Je maakt de bodem veel beter doorlatend.', groot: 'Hoeveel water gaat er nu extra de bodem in?', svg: teken(module, van), params: van, t: EINDE, na: {svg: teken(module, p), tekst: 'Er gaat niets naar de bodem. Het riool verwerkt al het water.'},
          stappen: [keuzeStap('Voorspel', 'Er valt 16,7 L per minuut. Het riool kan 30 L per minuut aan.', 'Niets: het riool neemt alles al op', [['Al het water', 'In dit model gaat het water eerst naar het riool. Pas wat overblijft gaat naar de bodem.'], ['De helft', 'De verdeler deelt niet eerlijk. Eerst krijgt het riool water, daarna de bodem.']], {hint: 'Naar welke van de drie stuurt de verdeler het water het eerst?'})]};
      }}
  ]
};

export const lessen = [les({
  id: 'rook', title: 'Rook en een deur',
  summary: 'In kamer A brandt tien minuten een klein vuur. De stand van de deur bepaalt hoeveel rook in kamer B komt.',
  overlays: ['Plattegrond', 'Verloop'], speed: () => SPEED,
  inputs: [r('deur', 'Deuropening', '%', 100, 0, 100, 10), r('tijd', 'Duur van de proef', 'minuten', 15, 0, 40, 1)],
  model: rook,
  metrics: s => [m('Rook in A', s.a, 'eenheden', 2), m('Rook in B', s.b, 'eenheden', 2), m('Rook samen', s.samen, 'eenheden', 2), m('Verschil een minuut eerder', s.verschilVoor, 'eenheden', 2), m('Door de deur deze minuut', s.wissel, 'eenheden', 2)],
  draw: rookView, stapIds: ['rk-bron', 'rk-dicht', 'rk-open', 'rk-kier', 'rk-na'],
  steps: [
    ['Rook uit één kamer', 'Je kijkt van boven op twee kamers. In kamer A brandt een klein vuur. Elke minuut komt er één eenheid rook bij. Na tien minuten is het vuur uit.', EINDE, 'Plattegrond', {deur: 0, tijd: 6}],
    ['De deur is dicht', 'Een <strong>rookwerende deur</strong> houdt de rook tegen. In dit model is hij perfect: er komt niets in kamer B. Een echte deur laat altijd een klein beetje door.', EINDE, 'Plattegrond', {deur: 0, tijd: 15}],
    ['De deur is open', 'De rook mengt met de lucht in kamer B. Per minuut gaat 0,12 deel van het <strong>verschil</strong> naar de andere kamer. Hoe groter het verschil, hoe sneller het gaat.', EINDE, 'Plattegrond', {deur: 100, tijd: 8}],
    ['Ook een kier telt', 'Staat de deur op een kier, dan gaat het langzamer. Het stopt niet. Na een half uur zit er toch veel rook in kamer B. Daarom horen deuren in een rookscheiding vanzelf dicht te vallen.', EINDE, 'Verloop', {deur: 20, tijd: 30}],
    ['Het vuur is uit', 'Na minuut tien komt er geen rook meer bij. Toch stijgt de rook in B nog, want in A zit meer. De lijnen komen naar elkaar toe. De rook samen blijft gelijk: mengen laat rook niet verdwijnen.', EINDE, 'Verloop', {deur: 100, tijd: 30}]
  ],
  oefenen: rookOefenen,
  onderzoek: {vraag: 'Hoeveel rook komt er in kamer B als je de deur verder openzet?', invoer: 'deur', uitvoer: 'Rook in B', punten: [0, 20, 40, 60, 80, 100], constant: 'Kijk steeds na 15 minuten.', tijd: EINDE}
}, `
Wat gebeurt er in kamer B bij een dichte deur?|Er komt geen rook in|Er komt evenveel rook in als in A|Er komt de helft van de rook in|De dichte deur sluit in dit model de kamers helemaal van elkaar af.
Wat gebeurt er met de rook die kamer A door de deur verlaat?|Die komt in kamer B|Die verdwijnt|Die gaat terug naar het vuur|Mengen verplaatst de rook. De hoeveelheid samen blijft gelijk.
Wanneer gaat er per minuut de meeste rook door de deur?|Als het verschil tussen A en B het grootst is|Als beide kamers evenveel rook hebben|Als het vuur net uit is en B vol is|Elke minuut gaat een vast deel van het verschil door de deur.
In A zit 1 eenheid rook en in B nog niets. De deur staat helemaal open. Hoeveel gaat er deze minuut naar B?|#0.12|eenheden|0.005|0,12 × (1 − 0) = 0,12 eenheid.
Waarom komt er na tien minuten nog rook bij in kamer B?|In A zit nog meer rook dan in B|Het vuur brandt stiekem door|De deur maakt rook|Het mengen gaat door zolang er verschil is.
Waarom wordt kamer B in deze proef nooit voller dan kamer A?|Het verschil wordt steeds kleiner, maar keert niet om|B is groter dan A|De deur sluit op tijd|Alleen A krijgt nieuwe rook. Uitwisselen maakt het verschil elke minuut kleiner.
Het verschil is 5 eenheden. De deur staat half open. Hoeveel rook gaat er deze minuut door?|#0.3|eenheden|0.01|0,12 × 0,5 × 5 = 0,3 eenheid.
Wat laat dit model niet zien?|Warme rook hangt eerst onder het plafond|Een kier laat ook rook door|Rook gaat van veel naar weinig|Het model doet alsof elke kamer meteen helemaal gemengd is. Echte rook vormt eerst een laag boven.
`), les({
  id: 'regen', title: 'Regenwater rond het huis',
  summary: 'Regen van het dak gaat eerst naar het riool, dan naar de bodem en dan naar een buffer. Wat niet past, loopt de straat op.',
  overlays: ['Schema', 'Verloop'], speed: () => SPEED,
  inputs: [r('regen', 'Regen', 'mm/h', 60, 0, 100, 10), r('grond', 'De bodem neemt op', 'L/min', 20, 0, 60, 5), r('tijd', 'Duur van de proef', 'minuten', 15, 0, 40, 1)],
  model: regen,
  metrics: s => [m('Water in de buffer', s.vat, 'L', 0), m('Toestand', s.toestand), m('Regen per minuut', s.perMinuut, 'L/min', 1), m('Gevallen regen', s.gevallen, 'L', 0), m('Naar het riool', s.put, 'L', 0), m('In de bodem', s.bodem, 'L', 0), m('Naar de straat', s.straat, 'L', 0)],
  draw: regenView, stapIds: ['rg-dak', 'rg-riool', 'rg-bodem', 'rg-buffer', 'rg-over', 'rg-balans'],
  steps: [
    ['Van millimeter naar liter', 'Regen meet je in millimeter. 1 mm regen op 1 m² is precies 1 L water. Dit dak is 100 m². Bij 60 mm per uur valt er dus 100 L per minuut op.', EINDE, 'Schema', {regen: 60, grond: 20, tijd: 5}],
    ['Eerst het riool', 'De <strong>verdeler</strong> stuurt het water eerst naar het riool. Dat kan hier 30 L per minuut aan. Bij een kleine bui is dat genoeg. De buffer blijft dan leeg.', EINDE, 'Schema', {regen: 10, grond: 20, tijd: 15}],
    ['Dan de bodem', 'Wat het riool niet aankan, gaat de grond in. Dat heet <strong>infiltreren</strong>. Zand neemt water snel op, klei veel langzamer. Bij 30 mm per uur en 20 L per minuut blijft de buffer nog net leeg.', EINDE, 'Schema', {regen: 30, grond: 20, tijd: 15}],
    ['De rest in de buffer', 'Is de bui te zwaar, dan vult de rest de <strong>buffer</strong>. De oranje vlotter laat het peil zien. De buffer geeft het riool en de bodem tijd.', EINDE, 'Schema', {regen: 60, grond: 20, tijd: 12}],
    ['De buffer loopt over', 'Na twintig minuten is de buffer vol. Er past 1000 L in. Al het extra water gaat via de overloop naar de straat. In de grafiek blijft de lijn van de buffer vlak en gaat de lijn van de straat omhoog.', EINDE, 'Verloop', {regen: 60, grond: 20, tijd: 35}],
    ['Water raakt niet weg', 'Tel alles op: riool, bodem, buffer en straat. Samen is dat precies de regen die gevallen is. Dit heet een <strong>waterbalans</strong>. In dit model loopt de buffer na de bui niet vanzelf leeg.', EINDE, 'Schema', {regen: 60, grond: 20, tijd: 35}]
  ],
  oefenen: regenOefenen,
  onderzoek: {vraag: 'Hoeveel water gaat er naar de straat als het harder regent?', invoer: 'regen', uitvoer: 'Naar de straat', punten: [20, 40, 60, 80, 100], constant: 'Kijk steeds na 30 minuten. De bodem neemt 20 L per minuut op.', vast: {tijd: 30, grond: 20}, tijd: EINDE}
}, `
Waar gaat het regenwater in dit model het eerst heen?|Naar het riool|Naar de buffer|Naar de straat|De verdeler stuurt het water eerst naar het riool, dan naar de bodem en dan naar de buffer.
Wat betekent infiltreren?|Water zakt in de bodem|Water verdampt van het dak|Water stroomt over de straat|De bodem neemt het water op.
Er valt 1 mm regen op 100 m². Hoeveel liter is dat?|#100|L|0.5|1 mm op 1 m² is 1 L. Op 100 m² is dat 100 L.
Het regent 60 mm per uur en de bodem neemt niets op. Hoeveel water gaat er in tien minuten naar de buffer?|#700|L|5|Er valt 100 L per minuut. Het riool neemt 30 L op. Er blijft 70 L per minuut over: 10 × 70 = 700 L.
Waarom helpt een betere bodem niet bij een kleine bui van 10 mm per uur?|Het riool verwerkt al het water al|De bodem is dan te droog|De buffer zit in de weg|Er valt 16,7 L per minuut. Het riool kan 30 L per minuut aan.
Bij 30 mm per uur valt er 50 L per minuut. Hoeveel moet de bodem per minuut opnemen om de buffer leeg te houden?|#20|L/min|0.2|50 − 30 = 20 L per minuut.
De buffer is vol. Er komt 50 L per minuut te veel water. Hoeveel ligt er na zes minuten op straat?|#300|L|3|6 × 50 = 300 L.
Kun je met dit model bekijken hoe de buffer na de bui leegloopt?|Nee, de buffer heeft in dit model geen eigen afvoer|Ja, zet de regen op nul|Ja, zet de bodem op 60 L per minuut|Bij een nieuwe instelling rekent het model opnieuw vanaf een lege buffer. Een echte buffer heeft wel een langzame afvoer.
`)];
