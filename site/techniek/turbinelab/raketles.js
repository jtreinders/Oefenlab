import {les, metric as m, range as r, choice as k} from '../productietechniek/les.js';
import {keuzeStap} from '../oefenen/motor.js';
import {raket, STUWSTOF} from './raketmodel.js';
import {raketView} from './raketbeeld.js';

const STOF = Object.keys(STUWSTOF);
const oefenen = {
  reken: [
    {id: 'ra-impuls', niveau: 0, doel: 'Kracht door uitstroming', eenheid: 'kN', digits: 0, gegeven: ['Massastroom', 'Uitstroomsnelheid'], geldig: g => g.Massastroom > 0,
      vraag: () => 'Bereken de kracht die ontstaat doordat het gas naar achteren wordt gegooid.',
      formule: {juist: 'F = massastroom × uitstroomsnelheid', fout: [['F = uitstroomsnelheid : massastroom', 'Meer massa per seconde geeft juist meer kracht.'], ['F = ½ × massastroom × snelheid²', 'Dit is het vermogen in de straal. Het is geen kracht.']]},
      bereken: g => g.Massastroom * g.Uitstroomsnelheid / 1000},
    {id: 'ra-stuwkracht', niveau: 2, doel: 'Stuwkracht', eenheid: 'kN', digits: 0, gegeven: ['Kracht door uitstroming', 'Druk aan de uitgang', 'Luchtdruk buiten', 'eps'],
      vraag: () => 'De keel heeft een oppervlak van 0,0452 m². De uitgang is het aantal keer groter dat bij de instellingen staat. Bereken de hele stuwkracht.',
      formule: {juist: 'F = F(uitstroming) + (p(uit) − p(buiten)) × A(uitgang)', fout: [['F = F(uitstroming) + (p(uit) + p(buiten)) × A(uitgang)', 'De buitenlucht duwt van voren tegen de motor. Die druk trek je af.'], ['F = F(uitstroming) − p(uit) × A(uitgang)', 'De druk van het gas aan de uitgang helpt mee.']]},
      bereken: g => g['Kracht door uitstroming'] + (g['Druk aan de uitgang'] - g['Luchtdruk buiten']) * .045239 * g.eps}
  ],
  vragen: [{
    id: 'ra-storing', stap: 'voorspel', soort: 'eigen', niveau: 2,
    maak: (_r, {module, standaard}) => {
      const p = {...standaard, hoogte: 0, eps: 80, klep: 100}, goed = {...p, eps: 15}, teken = q => module.draw(q, module.model(q, .4), .4, {overlay: 'Doorsnede', flow: true, labels: false});
      return {tag: 'storing zoeken', vraag: 'Een motor voor de tweede trap wordt op de grond getest. De straalpijp trilt hevig. In de ruimte werkt hetzelfde type motor wel goed.',
        groot: 'Wat gaat er op de grond mis?', svg: teken(p), params: p, t: .4, na: {svg: teken(goed), tekst: 'Met een korte straalpijp blijft het gas ook op zeeniveau tegen de wand.'},
        stappen: [
          keuzeStap('Vergelijk de drukken.', 'Kijk naar de druk van het gas aan de uitgang en de luchtdruk buiten.', 'Het gas heeft een veel lagere druk dan de buitenlucht', [['Het gas heeft een veel hogere druk dan de buitenlucht', 'Dat geldt juist in de ruimte. Bij de lange straalpijp is het gas al heel ver uitgezet.'], ['De drukken zijn gelijk', 'Dan zou de straal netjes recht naar buiten gaan.']], {hint: 'Een lange straalpijp laat het gas ver uitzetten.'}),
          keuzeStap('Wat gebeurt er dan?', 'De buitenlucht dringt aan de rand de straalpijp binnen.', 'De straal laat los van de wand en gaat slingeren', [['De keel raakt verstopt', 'In de keel is de druk nog hoog. Daar verandert niets.'], ['De pompen slaan af', 'De pompen merken niets van de druk aan de uitgang.']], {hint: 'De kracht op de wand wordt ongelijk verdeeld.'})]};
    }
  }]
};
export const raketlessen = [les({
  id: 'raketmotor', title: 'Raketmotor',
  summary: 'Pompen persen brandstof en zuurstof in de verbrandingskamer. Het hete gas gaat door een nauwe keel en wordt sneller dan het geluid.',
  overlays: ['Doorsnede', 'Druk en snelheid', 'Stuwkracht en hoogte'], resetOnInput: false, speed: p => .25 + p.klep / 400,
  inputs: [k('stof', 'Stuwstof', STOF), r('pc', 'Druk in de verbrandingskamer', 'bar', 115, 40, 200, 5), r('klep', 'Gasklep', '%', 100, 40, 100, 5), r('eps', 'Uitgang : keel (oppervlak)', '', 20, 6, 100, 1), r('hoogte', 'Hoogte', 'km', 0, 0, 60, 1)],
  model: raket,
  metrics: s => [m('Stuwkracht', s.kracht / 1000, 'kN', 0), m('Massastroom', s.massa, 'kg/s', 0), m('Uitstroomsnelheid', s.uit.v, 'm/s', 0), m('Kracht door uitstroming', s.impuls / 1000, 'kN', 0),
    m('Druk aan de uitgang', s.pe / 1000, 'kPa', 1), m('Luchtdruk buiten', s.pa / 1000, 'kPa', 1), m('Straal buiten de motor', s.straal), m('Machgetal aan de uitgang', s.uit.M, '', 2)],
  draw: raketView, stapIds: ['ra-tanks', 'ra-pompen', 'ra-keel', 'ra-koeling', 'ra-hoogte', 'ra-stuwkracht'],
  steps: [
    ['Eigen zuurstof mee', 'In de ruimte is geen lucht. Een raket heeft daarom twee tanks: één met <strong>brandstof</strong> en één met <strong>vloeibare zuurstof</strong>. Een straalmotor haalt zijn zuurstof uit de lucht. Een raketmotor niet.', .2, 'Doorsnede'],
    ['Turbine en pompen', 'De pompen moeten tegen de hoge druk in de kamer in persen. Een kleine <strong>gasgenerator</strong> verbrandt een beetje brandstof. Dat hete gas drijft een <strong>turbine</strong> aan. De turbine en de twee pompen zitten hier op één as.', .5, 'Doorsnede'],
    ['Door de keel', 'De nauwste plek heet de <strong>keel</strong>. Daar stroomt het gas precies zo snel als het geluid. In de <strong>straalpijp</strong> erachter zet het gas uit. De druk en temperatuur dalen en de snelheid blijft stijgen.', .7, 'Druk en snelheid'],
    ['Koelen met brandstof', 'Het gas is ruim 3000 °C. Geen metaal kan daar zomaar tegen. Koude brandstof stroomt daarom eerst door <strong>koelkanalen</strong> in de wand. Daarna gaat hij door de <strong>injector</strong> de kamer in.', .9, 'Doorsnede'],
    ['Straalpijp en hoogte', 'Op zeeniveau drukt de buitenlucht hard tegen de straal. Een te lange straalpijp werkt daar slecht. In de ruimte is een lange straalpijp juist beter. Daarom heeft een bovenste rakettrap een veel grotere straalpijp.', 1.1, 'Stuwkracht en hoogte'],
    ['Actie en reactie', 'De motor gooit het gas met kracht naar achteren. Het gas duwt even hard terug tegen de motor. Daar is geen lucht voor nodig. In de ruimte is de stuwkracht zelfs groter.', 1.3, 'Doorsnede', {hoogte: 60}]
  ],
  oefenen,
  onderzoek: {vraag: 'Hoe verandert de stuwkracht als de raket stijgt?', invoer: 'hoogte', uitvoer: 'Stuwkracht', punten: [0, 5, 10, 20, 40], constant: 'Houd de druk in de kamer, de gasklep en de straalpijp gelijk.', tijd: .4}
}, `
Waarom neemt een raket zuurstof mee?|In de ruimte is geen lucht om mee te verbranden|Zuurstof is lichter dan brandstof|Dan is er geen brandstof nodig|Voor verbranding is zuurstof nodig. Die moet dus mee aan boord.
Hoe heet de nauwste plek in de raketmotor?|De keel|De injector|De turbine|In de keel stroomt het gas precies met de geluidssnelheid.
Wat koelt de wand van de straalpijp?|Koude brandstof die door kanalen in de wand stroomt|Lucht van buiten|Water uit een aparte tank|De brandstof neemt warmte op en gaat daarna naar de verbrandingskamer.
Een motor stoot 250 kg gas per seconde uit met 3000 m/s. Hoe groot is de kracht door de uitstroming in kN?|#750|kN|1|F = 250 × 3000 = 750 000 N = 750 kN.
Wat gebeurt er met het gas in het wijde deel na de keel?|Het wordt sneller, kouder en krijgt een lagere druk|Het wordt langzamer en heter|Er verandert niets|Sneller dan het geluid werkt een wijder wordend kanaal andersom: het gas versnelt.
Waarom neemt de stuwkracht toe tijdens het stijgen?|De buitenlucht duwt minder hard tegen|De raket verbrandt dan meer stuwstof|Het gas wordt heter|De massastroom blijft gelijk. Alleen de druk van buiten daalt.
Waarom is de straalpijp van de bovenste trap zo groot?|De luchtdruk is daar bijna nul, dus kan het gas verder uitzetten|De bovenste trap is zwaarder|De keel moet daar groter zijn|Verder uitzetten geeft een hogere uitstroomsnelheid.
Waarom geeft waterstof een hogere uitstroomsnelheid dan kerosine bij bijna dezelfde temperatuur?|De verbrandingsgassen zijn veel lichter|Waterstof heeft een hogere druk in de tank|Waterstof brandt langzamer|Lichte moleculen bewegen bij dezelfde temperatuur sneller.
`)];
