// Oefenen op het model: rekensjablonen per turbine (zie ../oefenen/LEESMIJ.md).
import {fmt} from '../oefenen/motor.js';

const rendement = (id, nuttig, toegevoerd, eenheid, extra = {}) => ({
  id, doel: extra.doel ?? 'Rendement', eenheid: '%', gegeven: [nuttig, toegevoerd], digits: 1, niveau: extra.niveau ?? 0,
  vraag: () => `Bereken het rendement: welk deel van ${toegevoerd.toLowerCase()} wordt ${nuttig.toLowerCase()}.`,
  formule: {juist: 'η = nuttig vermogen / toegevoerd vermogen × 100%', fout: [
    ['η = toegevoerd vermogen / nuttig vermogen × 100%', 'Dan kom je boven 100%. Er gaat altijd energie verloren als warmte.'],
    ['η = toegevoerd vermogen − nuttig vermogen', 'Dat is het verlies, niet het rendement.']]},
  bereken: g => 100 * g[nuttig] / g[toegevoerd],
  geldig: g => g[toegevoerd] > 0 && g[nuttig] > 0,
  invullen: g => `η = ${fmt(g[nuttig], 1)} ${eenheid} ÷ ${fmt(g[toegevoerd], 1)} ${eenheid} × 100%`,
  fouten: [[g => g[nuttig] / g[toegevoerd], 'Dit is een fractie. Vermenigvuldig met 100 voor een percentage.']],
  tol: 0.02
});
const brandstof = {
  id: 'brandstof', niveau: 1, doel: 'Brandstof', eenheid: 'kg/s', gegeven: ['Kernlucht', 'fuel'], digits: 2,
  vraag: () => 'Bereken hoeveel kilogram brandstof per seconde in de verbrandingskamer gaat.',
  formule: {juist: 'ṁ brandstof = ṁ kernlucht × (g/kg ÷ 1000)', fout: [
    ['ṁ brandstof = ṁ kernlucht ÷ (g/kg)', 'Meer brandstof per kilogram lucht moet meer brandstof geven, niet minder.'],
    ['ṁ brandstof = ṁ kernlucht + g/kg', 'Een massastroom en een verhouding kun je niet optellen.']]},
  bereken: g => g.Kernlucht * g.fuel / 1000,
  invullen: g => `ṁ = ${fmt(g.Kernlucht, 1)} kg/s × ${fmt(g.fuel / 1000, 3)} kg/kg`,
  fouten: [[g => g.Kernlucht * g.fuel, 'Je bent vergeten gram om te rekenen naar kilogram. Deel door 1000.']],
  tol: 0.04
};

export const oefenvragen = {
  stoomturbine: {
    waarom: {'flow:Asvermogen': 'Elke kilogram stoom geeft energie af aan de schoepen. Meer stoom per seconde geeft meer vermogen.'},
    reken: [{
      id: 'generator', doel: 'Elektrisch vermogen', eenheid: 'kW', gegeven: ['Asvermogen'], digits: 0,
      vraag: () => 'De generator heeft een rendement van 96%. Bereken het elektrisch vermogen.',
      formule: {juist: 'P elektrisch = η × P as', fout: [
        ['P elektrisch = P as ÷ η', 'Dan krijg je meer elektrisch vermogen dan de as levert. Dat kan niet.'],
        ['P elektrisch = P as − η', 'Een rendement is een fractie; je vermenigvuldigt ermee.']]},
      bereken: g => 0.96 * g.Asvermogen,
      geldig: g => g.Asvermogen > 0,
      invullen: g => `P = 0,96 × ${fmt(g.Asvermogen, 0)} kW`,
      fouten: [[g => 96 * g.Asvermogen, 'Je rekent met 96 in plaats van 0,96. Zet het percentage eerst om naar een fractie.']]
    }, {
      id: 'asvermogen', niveau: 1, doel: 'Asvermogen', eenheid: 'kW', gegeven: ['flow', 'temp', 'Temperatuur uitlaat'], digits: 0,
      vraag: () => 'Bereken het asvermogen. In dit model is de warmtecapaciteit van stoom c = 2,08 kJ/(kg·K).',
      formule: {juist: 'P = ṁ × c × ΔT', fout: [
        ['P = ṁ × c ÷ ΔT', 'Een grotere temperatuurdaling betekent dat de stoom meer energie afgeeft. Dus vermenigvuldig met ΔT.'],
        ['P = c × ΔT', 'Je mist de massastroom. Zonder stoom levert de turbine niets.']]},
      bereken: g => g.flow * 2.08 * (g.temp - g['Temperatuur uitlaat']),
      geldig: g => g.flow > 0,
      invullen: g => `P = ${fmt(g.flow, 0)} kg/s × 2,08 × (${fmt(g.temp, 0)} − ${fmt(g['Temperatuur uitlaat'], 1)}) K`,
      tol: 0.02
    }]
  },
  gasturbine: {
    reken: [{
      id: 'netto', doel: 'Netto asvermogen', eenheid: 'kW', gegeven: ['Turbinevermogen', 'Compressorvermogen'], digits: 0,
      vraag: () => 'De turbine drijft ook de compressor aan. Bereken het netto asvermogen dat overblijft.',
      formule: {juist: 'P netto = P turbine − P compressor', fout: [
        ['P netto = P turbine + P compressor', 'De compressor kost vermogen. Dat haal je eraf.'],
        ['P netto = P compressor − P turbine', 'Dan wordt het netto vermogen negatief. Begin met wat de turbine levert.']]},
      bereken: g => g.Turbinevermogen - g.Compressorvermogen,
      geldig: g => g.Turbinevermogen > 0,
      invullen: g => `P = ${fmt(g.Turbinevermogen, 0)} kW − ${fmt(g.Compressorvermogen, 0)} kW`,
      absTol: 2
    }, rendement('rendement', 'Netto asvermogen', 'Toegevoerde warmte', 'kW', {niveau: 1})]
  },
  straalmotor: {
    reken: [{
      id: 'kernlucht', doel: 'Kernlucht', eenheid: 'kg/s', gegeven: ['flow', 'bypass'], digits: 1,
      kies: (rng, p) => ({...p, type: 'Turbofan'}),
      vraag: () => 'Bij een turbofan gaat een deel van de lucht om de kern heen (bypass). Bereken de luchtstroom door de kern.',
      formule: {juist: 'ṁ kern = ṁ totaal ÷ (1 + bypassverhouding)', fout: [
        ['ṁ kern = ṁ totaal ÷ bypassverhouding', 'Je vergeet dat de kernlucht zelf ook meetelt: totaal = kern + bypass = kern × (1 + B).'],
        ['ṁ kern = ṁ totaal × bypassverhouding', 'Met meer bypass gaat er juist minder lucht door de kern.']]},
      bereken: g => g.flow / (1 + g.bypass),
      geldig: g => g.flow > 0,
      invullen: g => `ṁ = ${fmt(g.flow, 0)} kg/s ÷ (1 + ${fmt(g.bypass, 1)})`,
      fouten: [[g => g.flow / g.bypass, 'Je deelt alleen door de bypassverhouding. Tel er 1 bij op: de kern telt ook mee.']]
    }, brandstof]
  },
  turboprop: {reken: [brandstof]},
  waterturbines: {
    reken: [{
      id: 'hydraulisch', doel: 'Hydraulisch vermogen', eenheid: 'kW', gegeven: ['Doorstromend debiet', 'head'], digits: 0,
      kies: (rng, p) => ({...p, site: 'Eigen instellingen'}),
      vraag: () => 'Bereken het hydraulisch vermogen van het vallende water. Neem ρ = 1000 kg/m³ en g = 9,81 m/s².',
      formule: {juist: 'P = ρ × g × Q × H', fout: [
        ['P = ρ × g × H', 'Je mist het debiet. Zonder stromend water is er geen vermogen.'],
        ['P = ρ × Q × H', 'Je mist g. De zwaartekracht laat het water vallen.']]},
      bereken: g => 9.81 * g['Doorstromend debiet'] * g.head,
      geldig: g => g['Doorstromend debiet'] > 0,
      invullen: g => `P = 1000 × 9,81 × ${fmt(g['Doorstromend debiet'], 2)} × ${fmt(g.head, 0)} W`,
      fouten: [[g => 9810 * g['Doorstromend debiet'] * g.head, 'Dit is in watt. Deel door 1000 voor kilowatt.']]
    }, rendement('rendement', 'Mechanisch vermogen', 'Hydraulisch vermogen', 'kW', {doel: 'Rendement in dit model', niveau: 1})]
  },
  centrales: {
    reken: [{
      id: 'verlies', doel: 'Warmte en overige verliezen', eenheid: 'MW', gegeven: ['Ingangsvermogen', 'Elektriciteit'], digits: 1,
      vraag: () => 'Energie gaat niet verloren, ze wordt omgezet. Bereken hoeveel vermogen als warmte en verlies de centrale verlaat.',
      formule: {juist: 'P verlies = P in − P elektrisch', fout: [
        ['P verlies = P in + P elektrisch', 'Elektriciteit en verlies samen zijn het ingangsvermogen. Je telt dubbel.'],
        ['P verlies = P elektrisch ÷ P in', 'Dit is het rendement, niet het verlies.']]},
      bereken: g => g.Ingangsvermogen - g.Elektriciteit,
      geldig: g => g.Ingangsvermogen > 0,
      invullen: g => `P = ${fmt(g.Ingangsvermogen, 0)} MW − ${fmt(g.Elektriciteit, 1)} MW`,
      absTol: 0.15
    }, rendement('rendement', 'Elektriciteit', 'Ingangsvermogen', 'MW', {doel: 'Netto rendement'})]
  }
};
