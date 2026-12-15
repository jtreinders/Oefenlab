// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten as modellen } from './a/index.js';
import { grafiekKandidaten, statistiekKandidaten } from './b/index.js';
import uitlegA from './a/uitleg.js';
import uitlegB from './b/uitleg.js';
import { maakVeldOpgave } from '../opgaven4z/runtime.js';

const makers = new Map([...modellen, ...grafiekKandidaten, ...statistiekKandidaten].map(maker => [maker.id, maker]));
export const dataUitleg = { ...uitlegA, ...uitlegB };
export const dataIds = [...makers.keys()];

const definities = [
  ['rk.b.014', 'Representaties van verbanden verbinden', ['rk.b.008'], ['Tabel en grafiek', 'Formule en situatie', 'Mogelijke invoerwaarden', 'Domein met vervoersgrens', 'Alleen volle dozen binnen de vervoersgrens']],
  ['rk.b.015', 'Twee verbanden vergelijken', ['rk.b.011'], ['Snijpunt en kosten', 'Vóór en na het snijpunt', 'Grotere tijdsintervallen', 'Tijd en prijs bij het snijpunt', 'Tarief en prijsverschil bij dezelfde tijd']],
  ['rk.b.016', 'Exponentiële groei en afname', ['rk.b.008'], ['Halveren of vergroten', 'Groeifactor per stap', 'Ook een factor van 1,5', 'Meer tijdstappen', 'Grotere beginwaarden']],
  ['rk.b.017', 'Machts- en wortelverbanden', ['rk.g.048'], ['Gegeven formule invullen', 'Hogere waarden', 'Ook tabel en grafiek', 'Van grafiek naar verband', 'Meer variatie in factoren']],
  ['rk.b.018', 'Omgekeerd evenredige verbanden', ['rk.v.001'], ['Constant product', 'Ontbrekende tabelwaarde', 'Grotere waarden', 'Gebroken aantallen uitsluiten', 'Negatieve aantallen uitsluiten']],
  ['rk.b.019', 'Periodieke verbanden', ['rk.b.011'], ['Een herhaling lezen', 'Verder in dezelfde cyclus', 'Grotere perioden', 'Middellijn en amplitude berekenen', 'Verder dan één periode voorspellen']],
  ['rk.b.022', 'Lijndiagrammen met meetgegevens', ['rk.b.006'], ['Meetpunten aflezen', 'Verandering met teken', 'Langere tijdseenheden', 'Tussenwaarden beoordelen', 'Ruimer waardenbereik']],
  ['rk.b.023', 'Cirkeldiagrammen interpreteren', ['rk.v.010'], ['Hoek en aandeel', 'Aantal uit aandeel', 'Grotere totalen', 'Ontbrekend aandeel uit het geheel', 'Ontbrekend aandeel met grotere totalen']],
  ['rk.b.024', 'Passende gegevensweergave kiezen', ['rk.b.001'], ['Gegevens weergeven', 'Doel van weergave', 'Meer situaties', 'Kies apart voor twee doelen bij dezelfde gegevens', 'Vergelijk leesdoelen bij dezelfde gegevens']],
  ['rk.b.025', 'Misleidende datavoorstellingen', ['rk.b.021'], ['Staaflengte en asbegin', 'Groepsgrootte en aandeel', 'Hogere aantallen', 'Vergelijk percentages en aantallen', 'Conclusie en oorzaak']],
  ['rk.b.027', 'Gewogen gemiddelde', ['rk.b.026'], ['Twee frequenties', 'Ongelijke groepen', 'Meer waarnemingen', 'Drie gewichten combineren', 'Drie gewichten en afronding']],
  ['rk.b.029', 'Spreidingsbreedte en samenvatting', ['rk.b.028'], ['Kleinste en grootste waarde', 'Mediaan vergelijken', 'Grotere uitschieters', 'Gegevenssamenvatting beoordelen', 'Ruimer waardenbereik']],
];

export const dataRows = definities.map(([id, label, prerequisites, tiers]) => ({
  id, module: 'C', label, prerequisites, tiers, variants: makers.get(id).vormen,
}));
export const dataPolicies = Object.fromEntries(dataRows.map(({ id, variants }) => [
  id, { minContents: 4, minStructures: 2, allowedStructures: variants },
]));

export function makeDataQuestion(id, tier, variant, trek, herzien) {
  const vraag = maakVeldOpgave(makers.get(id), tier, variant, trek, 1, herzien);
  const { meetbeeld, ...data } = vraag.data;
  return { ...vraag, data: meetbeeld ? { ...data, verbandbeeld: meetbeeld } : data };
}
