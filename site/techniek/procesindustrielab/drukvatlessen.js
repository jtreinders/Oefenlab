import {les, metric as m, range as r, choice as k} from '../productietechniek/les.js';
import {keuzeStap} from '../oefenen/motor.js';
import {EINDE, SPEED, stapNu} from '../machines/tijdstap.js';
import {vat} from './veiligheid.js';
import {drukvatView} from './drukvatbeeld.js';

const STORING = ['Geen', 'Afvoer dicht', 'Meting te laag'], E = 'eenheden';
export function drukvat(p, t = EINDE) {
  const stap = stapNu(t, p.tijd), storing = STORING.indexOf(p.storing), q = vat(storing, p.doel, stap), voor = vat(storing, p.doel, Math.max(0, stap - 1));
  const afwijking = storing === 2 ? 2 : 0, dp = q.p - voor.p;
  return {...q, stap, storing, afwijking, meting: q.p - afwijking, toe: .5 * stap, uitNu: q.uit - voor.uit,
    toestand: q.lift > 0 ? 'Veiligheidsklep is open' : Math.abs(dp) < .02 ? 'Druk blijft gelijk' : dp > 0 ? 'Druk stijgt' : 'Druk daalt'};
}
const teken = (module, p) => module.draw(p, module.model(p, EINDE), EINDE, {overlay: 'Installatie', flow: true, labels: false});

const oefenen = {
  tijd: EINDE,
  waarom: {
    'doel:Druk in het vat': 'De regelklep gaat minder ver open. Er blijft meer gas in het vat.',
    'storing:Druk in het vat': 'De storing verandert hoeveel gas er via de regelklep weg kan.'
  },
  hints: {
    doel: 'De regelaar laat meer druk toe als het doel hoger is. Wat doet hij dan met de regelklep?',
    storing: 'Vraag je af: gaat er door deze storing meer of minder gas door de regelklep?',
    tijd: 'Bij elke tijdstap komt er gas bij. Kijk ook hoeveel er weggaat.'
  },
  voorbeelden: {kijk: 'Welk onderdeel meet de druk?', voorspel: 'De afvoer gaat dicht. Wat doet de druk in het vat?', stel: 'Kies de doeldruk die bij een druk hoort.', reken: 'Wat blijft er over van alles wat erin ging?'},
  reken: [
    {id: 'dv-toevoer', niveau: 0, doel: 'Toegevoerd gas', eenheid: E, digits: 1, gegeven: ['tijd'], geldig: g => g.tijd > 1,
      vraag: () => 'Elke tijdstap stroomt er 0,5 eenheid gas het vat in. Bereken hoeveel gas er in totaal bij kwam.',
      formule: {juist: 'gas erbij = 0,5 × aantal tijdstappen', fout: [['gas erbij = aantal tijdstappen : 0,5', 'Per stap komt er maar een halve eenheid bij. Delen door 0,5 maakt het getal juist groter.'], ['gas erbij = 0,5 + aantal tijdstappen', 'De toevoer herhaalt zich elke stap. Dat is vermenigvuldigen.']]},
      bereken: g => .5 * g.tijd},
    {id: 'dv-balans', niveau: 1, doel: 'Druk in het vat', eenheid: E, digits: 2, gegeven: ['Toegevoerd gas', 'Weg via regelklep', 'Weg via veiligheidsklep'], absTol: .03,
      vraag: () => 'Het vat begint met druk 3. In dit model is 1 eenheid gas precies 1 eenheid druk. Bereken de druk nu.',
      formule: {juist: 'druk = 3 + erbij − weg via regelklep − weg via veiligheidsklep', fout: [['druk = 3 + erbij', 'Je vergeet het gas dat weer weggaat.'], ['druk = erbij − weg via regelklep − weg via veiligheidsklep', 'Het vat was niet leeg. Het begon met druk 3.']]},
      invullen: g => `3 + ${g['Toegevoerd gas'].toLocaleString('nl-NL')} − ${g['Weg via regelklep'].toLocaleString('nl-NL')} − ${g['Weg via veiligheidsklep'].toLocaleString('nl-NL')}`,
      bereken: g => 3 + g['Toegevoerd gas'] - g['Weg via regelklep'] - g['Weg via veiligheidsklep']},
    {id: 'dv-verschil', niveau: 0, doel: 'Drukverschil met buiten', eenheid: E, digits: 2, gegeven: ['Druk in het vat'], dek: [],
      vraag: () => 'Buiten het vat is de druk 1. Bereken het drukverschil over de wand.',
      formule: {juist: 'drukverschil = druk binnen − druk buiten', fout: [['drukverschil = druk binnen + druk buiten', 'De twee drukken werken tegen elkaar in. Je trekt ze af.'], ['drukverschil = druk binnen × druk buiten', 'Een verschil bereken je met aftrekken.']]},
      bereken: g => g['Druk in het vat'] - 1}
  ],
  vragen: [
    {id: 'dv-scenario', stap: 'voorspel', soort: 'eigen', niveau: 0,
      maak: (_r, {module, standaard}) => {
        const goed = {...standaard, doel: 3, tijd: 4, storing: STORING[0]}, p = {...goed, storing: STORING[1], tijd: 8};
        return {tag: 'storing voorspellen', vraag: 'De regelklep klemt dicht. De toevoer loopt door.', groot: 'Welke klep beschermt het vat nu?', svg: teken(module, goed), params: p, t: EINDE,
          na: {svg: teken(module, p), tekst: 'Na zes tijdstappen gaat de veiligheidsklep open. De druk blijft daarna 5,50.'},
          stappen: [
            keuzeStap('Wat doet de druk eerst?', 'Er komt gas bij en er kan niets weg.', 'De druk stijgt bij elke tijdstap', [['De druk blijft gelijk', 'Dat kan alleen als er evenveel gas weggaat als erbij komt.'], ['De druk daalt', 'Er gaat geen gas weg. De druk kan niet dalen.']], {hint: 'Vergelijk wat erin gaat met wat eruit gaat.'}),
            keuzeStap('Wat gebeurt er boven druk 5?', 'Kijk naar de veer boven op het vat.', 'Het gas duwt de klepschijf omhoog tegen de veer in', [['De regelaar stuurt de veiligheidsklep open', 'De veiligheidsklep heeft geen regelaar. Hij werkt zonder signaal.'], ['De toevoer stopt vanzelf', 'In dit model loopt de toevoer altijd door.']], {hint: 'Welke kracht houdt de schijf dicht en welke kracht duwt ertegen?'})]};
      }},
    {id: 'dv-meting', stap: 'voorspel', soort: 'eigen', niveau: 1,
      maak: (_r, {module, standaard}) => {
        const p = {...standaard, doel: 4, tijd: 20, storing: STORING[2]};
        return {tag: 'storing zoeken', vraag: 'Het doel is 4. De meter geeft 3,22 aan, dus onder het doel. Toch staat de veiligheidsklep open.', groot: 'Waar zoek je de oorzaak?', svg: teken(module, {...p, storing: STORING[0]}), params: p, t: EINDE,
          na: {svg: teken(module, p), tekst: 'De drukmeter geeft 2 eenheden te weinig aan. De echte druk is 5,22.'},
          stappen: [
            keuzeStap('Welke informatie vertrouw je?', 'De veiligheidsklep voelt de druk zelf. De regelaar krijgt een meetsignaal.', 'De veiligheidsklep: die reageert op de echte druk', [['De regelaar: die is elektronisch', 'De regelaar weet alleen wat de meter doorgeeft. Als de meter fout zit, zit de regelaar ook fout.'], ['Geen van beide', 'De klep opent alleen als het gas hard genoeg duwt. Dat zegt iets over de echte druk.']], {hint: 'Welke van de twee heeft geen meter nodig?'}),
            keuzeStap('Wat controleer je als eerste?', 'De regelklep staat maar een klein stukje open.', 'De drukmeter', [['De veer van de veiligheidsklep', 'De veer doet zijn werk. Hij houdt de druk nu juist binnen de grens.'], ['De toevoerleiding', 'De toevoer is niet veranderd. Het probleem zit in wat de regelaar denkt te zien.']], {hint: 'Waar krijgt de regelaar zijn getal vandaan?'})]};
      }}
  ]
};

export const lessen = [les({
  id: 'drukvat', title: 'Drukvat met veiligheidsklep',
  summary: 'Een regelaar houdt de druk in het vat op het doel. Gaat dat mis, dan opent een klep met een veer.',
  overlays: ['Installatie', 'Drukverloop'], speed: () => SPEED,
  inputs: [k('storing', 'Storing', STORING), r('doel', 'Doeldruk', E, 3, 2, 5, .5), r('tijd', 'Duur van de proef', 'tijdstappen', 12, 0, 24, 1)],
  model: drukvat,
  metrics: s => [m('Druk in het vat', s.p, E, 2), m('Gemeten druk', s.meting, E, 2), m('Toestand', s.toestand), m('Regelklep open', s.regel * 100, '%', 0), m('Veiligheidsklep open', s.lift * 100, '%', 0),
    m('Drukverschil met buiten', s.p - 1, E, 2), m('Toegevoerd gas', s.toe, E, 1), m('Weg via regelklep', s.uit, E, 2), m('Weg via veiligheidsklep', s.veilig, E, 2)],
  draw: drukvatView, stapIds: ['dv-balans', 'dv-kring', 'dv-veer', 'dv-dicht', 'dv-meter', 'dv-lagen'],
  steps: [
    ['Erin en eruit', 'Links stroomt elke tijdstap evenveel gas het vat in. Rechts gaat gas eruit. Gaat er evenveel in als uit, dan blijft de <strong>druk</strong> gelijk. Dat is hier zo bij doeldruk 3.', EINDE, 'Installatie', {storing: STORING[0], doel: 3, tijd: 10}],
    ['Meten en bijsturen', 'De <strong>drukmeter (PT)</strong> stuurt een signaal naar de <strong>regelaar (PC)</strong>. De regelaar vergelijkt de meting met het doel. Is de druk te hoog, dan gaat de <strong>regelklep</strong> verder open. De stippellijn is dit signaal. Er stroomt geen gas door.', EINDE, 'Installatie', {storing: STORING[0], doel: 2, tijd: 10}],
    ['Een klep met een veer', 'Boven op het vat zit de <strong>veiligheidsklep</strong>. Een veer drukt de rode schijf dicht. Het gas duwt van onderen. Boven druk 5 wint het gas. De schijf komt omhoog en gas stroomt weg via de noodafvoer.', EINDE, 'Installatie', {storing: STORING[1], doel: 3, tijd: 12}],
    ['De afvoer zit dicht', 'De regelklep klemt. Er komt gas bij, maar er gaat niets uit. De druk stijgt elke tijdstap. In stap 6 begint de veiligheidsklep te openen. Daarna blijft de druk op 5,50.', EINDE, 'Drukverloop', {storing: STORING[1], doel: 3, tijd: 12}],
    ['De meter zit ernaast', 'De meter geeft 2 eenheden te weinig aan. De regelaar denkt dat de druk laag is en knijpt de regelklep dicht. De echte druk stijgt tot boven 5. De veiligheidsklep heeft geen meter nodig en gaat een stukje open.', EINDE, 'Drukverloop', {storing: STORING[2], doel: 4, tijd: 24}],
    ['Twee lagen bescherming', 'De regelaar houdt de druk op het doel. De veiligheidsklep grijpt pas in als dat mislukt. Ze werken los van elkaar. In de industrie zoeken mensen vooraf naar zulke afwijkingen: geen afvoer, te veel toevoer of een foute meting. Zo’n onderzoek heet een <strong>HAZOP</strong>.', EINDE, 'Installatie', {storing: STORING[2], doel: 4, tijd: 24}]
  ],
  oefenen,
  onderzoek: {vraag: 'Hoe verandert de druk als de afvoer dicht zit en je langer wacht?', invoer: 'tijd', uitvoer: 'Druk in het vat', punten: [0, 2, 4, 6, 10], constant: 'Laat de storing op Afvoer dicht en de doeldruk op 3 staan.', vast: {storing: STORING[1], doel: 3}, tijd: EINDE}
}, `
Wat gaat er door de stippellijn tussen PT en PC?|Een meetsignaal|Gas uit het vat|Koelwater|De drukmeter stuurt alleen informatie. Het gas blijft in de buizen.
Waardoor blijft de druk bij doel 3 gelijk?|Er gaat evenveel gas uit als erin|Er stroomt geen gas|De veiligheidsklep staat open|De regelklep laat precies de toevoer van 0,5 per stap door.
Wat houdt de veiligheidsklep dicht?|Een veer|De regelaar|De drukmeter|De veer drukt de schijf op de opening. Er is geen signaal nodig.
De druk begint op 3. Elke stap komt er 0,5 bij en er gaat niets uit. Na hoeveel stappen is de druk 5?|#4|stappen|0.1|Er moet 2 eenheden bij: 2 : 0,5 = 4 stappen.
Waarom werkt de veiligheidsklep ook als de drukmeter kapot is?|Het gas duwt rechtstreeks tegen de schijf|De regelaar opent hem met de hand|De drukmeter stuurt een alarm naar de veer|De klep voelt de echte druk. De meter speelt geen rol.
De meter geeft te weinig druk aan. Wat doet de regelaar?|Hij zet de regelklep verder dicht|Hij zet de regelklep verder open|Hij opent de veiligheidsklep|De regelaar denkt dat de druk laag is. Hij houdt gas vast terwijl de echte druk al hoog is.
De toevoer is 0,5 per stap. De veiligheidsklep laat per stap (druk − 5) door. Bij welke druk blijft het gelijk als de afvoer dicht zit?|#5.5|eenheden|0.02|Er moet 0,5 per stap weg: druk − 5 = 0,5. De druk is dan 5,5.
Waarom vervangt een veiligheidsklep de regelaar niet?|Hij grijpt pas in bij gevaar en laat dan gas ontsnappen|Hij kan maar één keer open|Hij verlaagt de toevoer niet genoeg voor een klein vat|De regelaar houdt de druk op het doel. De veiligheidsklep is de laatste bescherming.
`)];
