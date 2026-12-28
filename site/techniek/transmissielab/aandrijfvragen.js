import {keuzeStap, getalStap} from '../oefenen/motor.js';
import {planeetbeeld} from './tandwielbeeld.js';
import {STANDEN} from './aandrijfmodel.js';

const planeet = [
  {id: 'pl-verhouding', niveau: 0, doel: 'Overbrengingsverhouding', eenheid: '', digits: 2, gegeven: ['zon'], kies: (_, p) => ({...p, stand: STANDEN[0]}),
    vraag: g => `Het ringwiel (72 tanden) staat vast. Het zonnewiel heeft ${g.zon} tanden en drijft aan. De drager gaat naar de uitgang. Bereken de overbrengingsverhouding.`,
    formule: {juist: 'i = 1 + z(ring) : z(zon)', fout: [['i = z(ring) : z(zon)', 'Dit geldt als de drager stilstaat. Hier loopt de drager mee. Dat scheelt precies één omwenteling.'], ['i = 1 + z(zon) : z(ring)', 'Deze hoort bij een vast zonnewiel en een aandrijvend ringwiel.']]},
    bereken: g => 1 + 72 / Number(g.zon), fouten: [[g => 72 / Number(g.zon), 'Je vergeet de 1. De drager loopt zelf ook rond.']]},
  {id: 'pl-koppel', niveau: 1, doel: 'Uitgaand koppel', eenheid: 'Nm', digits: 0, gegeven: ['zon', 'koppel'], kies: (_, p) => ({...p, stand: STANDEN[1]}),
    vraag: () => 'Het zonnewiel staat vast. Het ringwiel (72 tanden) drijft aan. De drager gaat naar de uitgang. Bereken het uitgaande koppel zonder verlies.',
    formule: {juist: 'M(uit) = M(in) × (1 + z(zon) : z(ring))', fout: [['M(uit) = M(in) × (1 + z(ring) : z(zon))', 'Deze verhouding hoort bij een vast ringwiel.'], ['M(uit) = M(in) : (1 + z(zon) : z(ring))', 'De drager draait langzamer dan de ingang. Dan wordt het koppel groter.']]},
    bereken: g => g.koppel * (1 + Number(g.zon) / 72), fouten: [[g => g.koppel / (1 + Number(g.zon) / 72), 'Je hebt gedeeld. Langzamer draaien geeft juist meer koppel.']]}
];
const omvormer = [
  {id: 'ko-koppel', niveau: 0, doel: 'Koppel naar de bak', eenheid: 'Nm', digits: 0, gegeven: ['Koppel van de motor', 'Koppelversterking'], kies: (_, p) => ({...p, brug: 'Open'}),
    vraag: () => 'Bereken het koppel dat de turbine aan de versnellingsbak geeft.',
    formule: {juist: 'M(uit) = M(motor) × koppelversterking', fout: [['M(uit) = M(motor) : koppelversterking', 'Het koppel wordt groter, niet kleiner.'], ['M(uit) = M(motor) + koppelversterking', 'De versterking is een factor. Je vermenigvuldigt ermee.']]},
    bereken: g => g['Koppel van de motor'] * g.Koppelversterking},
  {id: 'ko-rendement', niveau: 1, doel: 'Rendement', eenheid: '%', digits: 0, gegeven: ['Koppelversterking', 'verhouding'], kies: (_, p) => ({...p, brug: 'Open'}), geldig: g => g.verhouding >= 10,
    vraag: () => 'Bereken het rendement van de koppelomvormer in deze stand.',
    formule: {juist: 'η = koppelversterking × snelheid turbine : pomp', fout: [['η = koppelversterking : snelheid turbine : pomp', 'Vermogen is koppel maal toerental. Je vermenigvuldigt beide verhoudingen.'], ['η = 1 : koppelversterking', 'Je mist het toerental van de turbine.']]},
    bereken: g => g.Koppelversterking * g.verhouding}
];
const automaat = [
  {id: 'au-ingaand', niveau: 1, doel: 'Toerental ingaande as', eenheid: 'omw/min', digits: 0, gegeven: ['Overbrengingsverhouding', 'Toerental uitgaande as'], kies: (_, p) => ({...p, hendel: 'D'}), geldig: g => g['Toerental uitgaande as'] > 200,
    vraag: () => 'Bereken het toerental van de ingaande as.',
    formule: {juist: 'n(in) = i × n(uit)', fout: [['n(in) = n(uit) : i', 'Bij i groter dan 1 draait de ingaande as sneller dan de uitgaande as.'], ['n(in) = n(uit) + i', 'De overbrenging is een verhouding. Je vermenigvuldigt ermee.']]},
    bereken: g => g.Overbrengingsverhouding * g['Toerental uitgaande as']}
];
const storing = {
  id: 'au-storing', stap: 'voorspel', soort: 'eigen', niveau: 1,
  maak: (_r, {module, standaard}) => {
    const p = {...standaard, hendel: 'D', snelheid: 40, gas: 30}, teken = q => module.draw(q, module.model(q, 1), 1, {overlay: 'Doorsnede', flow: true, labels: false});
    return {tag: 'storing zoeken', vraag: 'Een automaat rijdt goed weg in de eerste versnelling. Achteruit werkt ook. Bij het schakelen naar de tweede versnelling loopt het toerental op en krijgt de auto geen trekkracht.',
      groot: 'Welk onderdeel pakt niet?', svg: teken({...p, snelheid: 12}), params: p, t: 1, na: {svg: teken(p), tekst: 'Zo hoort de tweede versnelling te werken: K1 en B1 zijn dicht.'},
      stappen: [
        keuzeStap('Wat werkt in elk geval?', 'De eerste versnelling gebruikt K1 en B2. Achteruit gebruikt K2 en B2.', 'K1, K2 en B2', [['Alleen B2', 'Zowel de eerste versnelling als achteruit werkt. Dan pakken ook de koppelingen van die standen.'], ['K1 en B1', 'B1 is in de eerste versnelling niet nodig. Je weet er dus nog niets over.']], {hint: 'Schrijf op welke delen dicht zijn in de standen die goed werken.'}),
        keuzeStap('Zoek het defect', 'De tweede versnelling gebruikt K1 en één ander onderdeel.', 'B1, de rem op het zonnewiel', [['K1, de koppeling vooruit', 'K1 werkt ook in de eerste versnelling en die is goed.'], ['B2, de rem op de achterste drager', 'B2 is in de tweede versnelling juist open.']], {hint: 'Welk onderdeel is alleen in de tweede versnelling nodig?'})]};
  }
};
const cvt = [
  {id: 'cvt-toeren', niveau: 0, doel: 'Uitgaand toerental', eenheid: 'omw/min', digits: 0, gegeven: ['rpm', 'i'],
    vraag: () => 'Bereken het toerental van de uitgaande as.',
    formule: {juist: 'n(uit) = n(motor) : i', fout: [['n(uit) = n(motor) × i', 'Bij i groter dan 1 draait de uitgaande as langzamer. Je moet delen.'], ['n(uit) = i : n(motor)', 'Je hebt de getallen omgedraaid.']]}, bereken: g => g.rpm / g.i},
  {id: 'cvt-straal', niveau: 1, doel: 'Straal op de wielpoelie', eenheid: 'mm', digits: 1, gegeven: ['Straal op de motorpoelie', 'i'],
    vraag: () => 'De band loopt op beide poelies even snel. Bereken de straal op de wielpoelie.',
    formule: {juist: 'r(wiel) = i × r(motor)', fout: [['r(wiel) = r(motor) : i', 'Bij een vertraging is de gedreven straal juist de grootste.'], ['r(wiel) = r(motor) + i', 'De verhouding is een factor.']]}, bereken: g => g.i * g['Straal op de motorpoelie']}
];
const riem = [
  {id: 'ri-kracht', niveau: 1, doel: 'Kracht op de omtrek', eenheid: 'N', digits: 0, gegeven: ['koppel', 'd1'],
    vraag: () => 'Bereken de kracht op de omtrek van het aandrijvende wiel.',
    formule: {juist: 'F = M : r', fout: [['F = M × r', 'Koppel is kracht maal straal. Voor de kracht moet je delen.'], ['F = M : d', 'Gebruik de straal, de helft van de diameter.']]}, bereken: g => 2000 * g.koppel / g.d1,
    fouten: [[g => 1000 * g.koppel / g.d1, 'Je hebt de diameter gebruikt in plaats van de straal.']]},
  {id: 'ri-slap', niveau: 1, doel: 'Kracht in het slappe part', eenheid: 'N', digits: 0, gegeven: ['Kracht in het trekkende part', 'Kracht op de omtrek'], kies: (_, p) => ({...p, type: 'V-riem', span: 800, koppel: Math.min(p.koppel, 30), d1: 120}),
    vraag: () => 'Het verschil tussen de twee delen van de riem drijft het wiel aan. Bereken de kracht in het slappe part.',
    formule: {juist: 'F(slap) = F(trek) − F(omtrek)', fout: [['F(slap) = F(trek) + F(omtrek)', 'Het slappe part heeft juist de kleinste kracht.'], ['F(slap) = F(omtrek) − F(trek)', 'Dan krijg je een negatieve kracht. Een riem kan niet duwen.']]}, bereken: g => g['Kracht in het trekkende part'] - g['Kracht op de omtrek']}
];
const lager = [
  {id: 'gl-warmte', niveau: 2, doel: 'Warmte door wrijving', eenheid: 'W', digits: 0, gegeven: ['Wrijvingsgetal', 'kracht', 'rpm'], kies: (_, p) => ({...p, rpm: Math.max(p.rpm, 900)}), geldig: g => g.Wrijvingsgetal > .002, tol: .05,
    vraag: () => 'De as heeft een straal van 25 mm. Bereken eerst de glijsnelheid en daarna de warmte door wrijving.',
    formule: {juist: 'P = μ × F × 2π × r × n : 60', fout: [['P = μ × F × n', 'Je hebt de glijsnelheid in m/s nodig, niet het toerental.'], ['P = F × 2π × r × n : 60', 'Je mist het wrijvingsgetal.']]}, bereken: g => g.Wrijvingsgetal * g.kracht * 2 * Math.PI * .025 * g.rpm / 60}
];
export const oefenvragen = {
  planeet: {tijd: .6, uitsluiten: ['Draairichting uitgang'], reken: planeet, vragen: [{
    id: 'pl-kijk', stap: 'kijk', soort: 'eigen', niveau: 0,
    maak: rng => { const zon = rng() < .5; return {tag: 'kijk goed', vraag: 'Blauw drijft aan. Grijs wordt vastgehouden. Oranje gaat naar de uitgang.', groot: 'Hoe draait de drager?', svg: planeetbeeld(320, 181, 138, 36, 72, .4, .13, zon ? {zon: '#8fc3e0', ring: '#c3ccd4', drager: '#f3bd7c'} : {zon: '#c3ccd4', ring: '#8fc3e0', drager: '#f3bd7c'}),
      stappen: [keuzeStap('Kies', 'Volg de planeetwielen: rollen ze mee met het blauwe wiel?', 'Zelfde kant op, maar langzamer', [['Andere kant op', 'Dat gebeurt alleen als de drager zelf vaststaat.'], ['Zelfde kant op en sneller', 'De planeetwielen rollen langs het stilstaande wiel. De drager blijft daardoor achter bij het blauwe wiel.']], {hint: 'Stel je een blikje voor dat onder een plank rolt. De plank gaat sneller dan het blikje.'})]}; }
  }]},
  omvormer: {tijd: 1, reken: omvormer},
  automaat: {tijd: 1, reken: automaat, vragen: [storing]},
  cvt: {tijd: .5, reken: cvt},
  riem: {tijd: .5, reken: riem},
  glijlager: {tijd: .8, reken: lager}
};
