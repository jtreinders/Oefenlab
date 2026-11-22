// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {field, shuffle, sum} from './gegevens.js';

export const meta = {
  id: 'rk.b.020',
  label: 'Een beelddiagram lezen',
  variants: ['omrekenen', 'vergelijken'],
  tiers: [
    'Hele symbolen tellen met een eenvoudige legenda',
    'Lege rijen en een andere symboolwaarde lezen',
    'Hele en halve symbolen combineren',
    'Rijen samenvoegen of een verschil berekenen',
    'Verschillende legenda’s toepassen op twee diagrammen',
  ],
};

export function make(tier, variant, random) {
  const compare = variant === 'vergelijken';
  const scale = [2, 5, 4, 10, 20][tier - 1];
  const labels = shuffle(['Ma', 'Di', 'Wo', 'Do'], random).slice(0, tier >= 3 ? 4 : 3);
  const rows = labels.map(label => ({label, halves: 2 * random(1, tier >= 4 ? 5 : 4)}));
  if (tier === 2) rows[2].halves = 0;
  if (tier >= 3) rows[0].halves++;
  const visual = (caption, unit, rows) => ({kind: 'picture', caption, unit, showHalf: tier >= 3, rows});
  const visuals = [visual(tier === 5 ? 'Winkel A' : 'Verkochte broodjes', scale, rows)];
  const [first, second] = rows;
  const actual = (row, unit = scale) => row.halves * unit / 2;
  const place = tier === 5 ? ' in winkel A' : '';
  const fields = [];
  const number = (id, label, value, feedback) => fields.push(field(id, label, value, feedback));
  const legendFeedback = 'Vermenigvuldig het aantal hele symbolen met de waarde uit deze legenda. Tel de waarde van een eventueel half symbool erbij.';
  let prompt = `Bekijk de verkoop op ${first.label}${place}.`;
  let explanation = `Op ${first.label}${place} zijn het ${Math.floor(first.halves / 2)} hele symbolen${first.halves % 2 ? ' en één half symbool' : ''}. Met de legenda geeft dat ${actual(first)} broodjes.`;
  if (!compare) {
    if (tier <= 3) {
      number('hele', 'Aantal hele symbolen', Math.floor(first.halves / 2), 'Tel de hele symbolen in de gevraagde rij.');
      if (tier === 3) number('halve', 'Aantal halve symbolen', first.halves % 2, 'Tel de losse halve symbolen in dezelfde rij.');
    }
    number('werkelijk', `Broodjes op ${first.label}${place}`, actual(first), legendFeedback);
  }
  let otherScale = null;
  let otherRows = null;
  if (tier === 5) {
    otherScale = random(0, 1) ? 8 : 12;
    otherRows = rows.map(({label}) => ({label, halves: random(2, 11)}));
    visuals.push(visual('Winkel B', otherScale, otherRows));
    const other = actual(otherRows[0], otherScale);
    if (compare) number('a', 'Broodjes in winkel A', actual(first), legendFeedback);
    number('b', 'Broodjes in winkel B', other, legendFeedback);
    prompt = `Gebruik in beide winkels de rij ${first.label}. ${compare ? 'Bereken het verschil in verkochte broodjes.' : 'Bereken de verkoop per winkel.'}`;
    if (compare) number('verschil', 'Verschil in broodjes', Math.abs(actual(first) - other), 'Trek het kleinste werkelijke aantal af van het grootste.');
    explanation += ` In winkel B zijn het ${other} broodjes.${compare ? ` Het verschil is ${Math.abs(actual(first) - other)} broodjes.` : ''}`;
  } else if (compare || tier === 4) {
    const a = actual(first), b = actual(second);
    prompt = `Gebruik de rijen ${first.label} en ${second.label}. ${compare ? 'Hoeveel broodjes is het verschil?' : 'Hoeveel broodjes zijn het samen?'}`;
    if (compare) number('werkelijk', `Broodjes op ${first.label}`, a, legendFeedback);
    number('tweede', `Broodjes op ${second.label}`, b, legendFeedback);
    number('uitkomst', compare ? 'Verschil in broodjes' : 'Broodjes samen', compare ? Math.abs(a - b) : sum([a, b]),
      compare ? 'Trek het kleinste werkelijke aantal af van het grootste.' : 'Tel de twee werkelijke aantallen broodjes op.');
    explanation = `De legenda geeft ${a} broodjes voor ${first.label} en ${b} voor ${second.label}. ${compare ? `Het verschil is ${Math.abs(a - b)}.` : `Samen zijn dat ${a + b} broodjes.`}`;
  }
  if (tier === 2 && !compare) {
    prompt += ` Lees ook de rij ${rows[2].label}.`;
    number('lege-rij', `Broodjes op ${rows[2].label}`, 0, 'Een rij zonder symbolen stelt nul broodjes voor.');
    explanation += ` Bij ${rows[2].label} staan geen symbolen. Dat zijn 0 broodjes.`;
  }
  return {
    prompt, instruction: 'Vul de gevraagde hele getallen in.',
    visuals, fields, content: [scale, rows.map(row => row.halves), otherScale, otherRows?.map(row => row.halves)],
    signals: [compare ? 'vergelijken' : 'legenda', ...(tier >= 3 ? ['halve-symbolen'] : [])],
    hints: [
      'Zoek de gevraagde rij. Lees de legenda van het diagram bij die rij.',
      tier >= 3 ? 'Reken hele symbolen om met de legenda. Eén half symbool is de helft van de waarde van één heel symbool.'
        : 'Tel de symbolen en vermenigvuldig met de waarde van één symbool. Een lege rij heeft nul symbolen.',
      compare ? 'Reken beide rijen om naar broodjes. Trek het kleinste aantal af van het grootste.'
        : tier === 5 ? 'Reken elk aantal om met de legenda van de eigen winkel.'
          : tier === 4 ? 'Tel de werkelijke aantallen broodjes van de twee rijen bij elkaar op.'
          : 'Vul het aantal broodjes in waar dat wordt gevraagd. Het aantal symbolen hoort alleen in een telvak.',
    ],
    explanation,
  };
}
