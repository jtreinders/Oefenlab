// Oefenen op het model: rekensjablonen en uitleg per pomp (zie ../oefenen/LEESMIJ.md).
import {fmt} from '../oefenen/motor.js';

const G = 9.81;
const vermogen = {
  id: 'hydraulisch-vermogen', doel: 'Hydraulisch vermogen', eenheid: 'W', gegeven: ['Drukverschil', 'Debiet'], digits: 0,
  vraag: () => 'Bereken het hydraulisch vermogen: de energie per seconde die de pomp aan het water geeft.',
  formule: {juist: 'P = Δp × Q', fout: [
    ['P = Δp / Q', 'Delen klopt niet. Meer debiet bij dezelfde druk geeft juist meer vermogen.'],
    ['P = Δp + Q', 'Druk en debiet kun je niet optellen. Het zijn verschillende grootheden.']]},
  bereken: g => g.Drukverschil * 1000 * g.Debiet / 3600,
  invullen: g => `P = ${fmt(g.Drukverschil * 1000, 0)} Pa × (${fmt(g.Debiet, 1)} ÷ 3600) m³/s`,
  fouten: [[g => g.Drukverschil * g.Debiet, 'Je vermenigvuldigt kPa met m³/h. Reken eerst om: kPa × 1000 = Pa en m³/h ÷ 3600 = m³/s.']]
};

export const oefenvragen = {
  centrifugaalpomp: {
    waarom: {'n:Debiet': 'Een snellere waaier geeft het water meer energie, dus de pomp haalt een groter debiet door dezelfde leiding.',
      'k:Debiet': 'Een grotere leidingweerstand remt het water af. Het werkpunt schuift naar een kleiner debiet.'},
    reken: [vermogen, {
      id: 'opvoerhoogte', niveau: 1, doel: 'Opvoerhoogte', eenheid: 'm', gegeven: ['Drukverschil', 'rho'], digits: 1,
      vraag: () => 'Bereken de opvoerhoogte: hoe hoog de pomp deze vloeistof zou kunnen oppompen.',
      formule: {juist: 'H = Δp / (ρ × g)', fout: [
        ['H = Δp × ρ × g', 'Dan wordt H groter bij een zwaardere vloeistof. Een zware vloeistof kun je met dezelfde druk juist minder hoog pompen.'],
        ['H = ρ × g / Δp', 'Dan wordt H kleiner als de pomp meer druk maakt. Dat kan niet.']]},
      bereken: g => g.Drukverschil * 1000 / (g.rho * G),
      invullen: g => `H = ${fmt(g.Drukverschil * 1000, 0)} Pa ÷ (${fmt(g.rho, 0)} kg/m³ × 9,81 m/s²)`,
      fouten: [[g => g.Drukverschil / (g.rho * G), 'Je bent vergeten kPa om te rekenen naar Pa. Vermenigvuldig eerst met 1000.']]
    }]
  },
  tandwielpomp: {
    reken: [{
      id: 'theoretisch-debiet', doel: 'Theoretisch debiet', eenheid: 'L/min', gegeven: ['n', 'v'], digits: 2,
      vraag: () => 'Bereken het theoretische debiet: hoeveel vloeistof de tandwielen per minuut verplaatsen zonder lekkage.',
      formule: {juist: 'Q = n × V', fout: [
        ['Q = n / V', 'Een grotere verdringing per omwenteling geeft meer vloeistof, niet minder.'],
        ['Q = V / n', 'Als de pomp sneller draait, verplaatst hij meer vloeistof per minuut.']]},
      bereken: g => g.n * g.v / 1000,
      invullen: g => `Q = ${fmt(g.n, 0)} omw/min × ${fmt(g.v, 0)} cm³/omw = ${fmt(g.n * g.v, 0)} cm³/min`,
      fouten: [[g => g.n * g.v, 'Dit is in cm³/min. Deel door 1000 voor liters per minuut.']]
    }, {
      id: 'volumetrisch-rendement', niveau: 1, doel: 'Volumetrisch rendement', eenheid: '%', gegeven: ['Netto debiet', 'Theoretisch debiet'], digits: 1,
      vraag: () => 'Bereken het volumetrisch rendement: welk deel van de verplaatste vloeistof echt de pomp uit gaat.',
      formule: {juist: 'η = Q netto / Q theoretisch × 100%', fout: [
        ['η = Q theoretisch / Q netto × 100%', 'Dan kom je boven 100%. Een pomp kan nooit meer leveren dan hij verplaatst.'],
        ['η = (Q theoretisch − Q netto) × 100%', 'Dit is de lekstroom, niet het rendement.']]},
      bereken: g => 100 * g['Netto debiet'] / g['Theoretisch debiet'],
      geldig: g => g['Theoretisch debiet'] > 0,
      invullen: g => `η = ${fmt(g['Netto debiet'], 2)} ÷ ${fmt(g['Theoretisch debiet'], 2)} × 100%`,
      fouten: [[g => g['Netto debiet'] / g['Theoretisch debiet'], 'Dit is een fractie. Vermenigvuldig met 100 voor een percentage.']]
    }]
  },
  zuigerpomp: {reken: [slagdebiet('Slagvolume')]},
  membraanpomp: {reken: [slagdebiet('Slagvolume')]},
  cavitatie: {
    reken: [{
      id: 'npsh-marge', doel: 'NPSH-marge', eenheid: 'm', gegeven: ['NPSH beschikbaar', 'NPSH-drempel in dit model'], digits: 2, absTol: 0.02,
      vraag: () => 'Bereken de NPSH-marge. Een positieve marge betekent: geen dampbellen bij het waaieroog.',
      formule: {juist: 'marge = NPSH beschikbaar − NPSH vereist', fout: [
        ['marge = NPSH vereist − NPSH beschikbaar', 'Dan krijg je een positieve marge als de pomp juist caviteert. Begin met wat er beschikbaar is.'],
        ['marge = NPSH beschikbaar + NPSH vereist', 'Een marge is een verschil, geen som.']]},
      bereken: g => g['NPSH beschikbaar'] - g['NPSH-drempel in dit model'],
      invullen: g => `marge = ${fmt(g['NPSH beschikbaar'], 2)} m − ${fmt(g['NPSH-drempel in dit model'], 2)} m`
    }]
  },
  pompkarakteristieken: {
    waarom: {'k:Debiet': 'De systeemkromme wordt steiler. Het snijpunt met de pompkromme schuift naar links.'},
    reken: [{
      id: 'systeemkromme', doel: 'Opvoerhoogte', eenheid: 'm', gegeven: ['k', 'Debiet'], digits: 1,
      vraag: () => 'Bereken de opvoerhoogte die de leiding vraagt bij dit debiet (de systeemkromme).',
      formule: {juist: 'H = k × Q²', fout: [
        ['H = k × Q', 'De weerstand groeit sneller dan het debiet: met het kwadraat.'],
        ['H = Q / k', 'Een grotere weerstand moet een grotere opvoerhoogte vragen, niet een kleinere.']]},
      bereken: g => g.k * g.Debiet ** 2,
      invullen: g => `H = ${fmt(g.k, 3)} × ${fmt(g.Debiet, 1)}²`,
      fouten: [[g => g.k * g.Debiet, 'Je bent het kwadraat vergeten: Q × Q.']]
    }, {
      id: 'rendement', niveau: 1, doel: 'Rendement', eenheid: '%', gegeven: ['Hydraulisch vermogen', 'Asvermogen'], digits: 1,
      vraag: () => 'Bereken het rendement van de pomp: welk deel van het asvermogen in het water terechtkomt.',
      formule: {juist: 'η = P hydraulisch / P as × 100%', fout: [
        ['η = P as / P hydraulisch × 100%', 'Dan kom je boven 100%. Er gaat altijd energie verloren.'],
        ['η = P as − P hydraulisch', 'Dit is het verlies in watt, niet het rendement.']]},
      bereken: g => 100 * g['Hydraulisch vermogen'] / g.Asvermogen,
      geldig: g => g.Asvermogen > 0,
      invullen: g => `η = ${fmt(g['Hydraulisch vermogen'], 0)} W ÷ ${fmt(g.Asvermogen, 0)} W × 100%`,
      tol: 0.04
    }, {...vermogen, id: 'vermogen-karakteristiek', niveau: 1}]
  }
};

function slagdebiet(naam) {
  return {
    id: 'gemiddeld-debiet', doel: 'Gemiddeld debiet', eenheid: 'L/min', gegeven: [naam, 'n'], digits: 2,
    vraag: () => 'Bereken het gemiddelde debiet uit het slagvolume en de slagfrequentie.',
    formule: {juist: 'Q = slagvolume × slagfrequentie', fout: [
      ['Q = slagvolume / slagfrequentie', 'Meer slagen per minuut geven meer vloeistof, niet minder.'],
      ['Q = slagvolume + slagfrequentie', 'Een volume en een frequentie kun je niet optellen.']]},
    bereken: g => g[naam] * g.n / 1000,
    invullen: g => `Q = ${fmt(g[naam], 1)} mL × ${fmt(g.n, 0)} slagen/min = ${fmt(g[naam] * g.n, 0)} mL/min`,
    fouten: [[g => g[naam] * g.n, 'Dit is in mL/min. Deel door 1000 voor liters per minuut.']]
  };
}
