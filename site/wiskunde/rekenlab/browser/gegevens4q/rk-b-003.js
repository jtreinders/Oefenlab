// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {cell, field, list, shuffle, sum, table} from './gegevens.js';

export const meta = {
  id: 'rk.b.003',
  label: 'Gegevens ordenen en tabelleren',
  variants: ['ordenen', 'controleren'],
  tiers: [
    'Kleine telling turven en controleren',
    'Vier groepen turven, ook met een nul',
    'Een frequentietabel maken en een verkeerd totaal ontdekken',
    'Zelf categorieën vinden en fouten per groep opsporen',
    'Een selectie tellen en verschoven aantallen corrigeren',
  ],
};

const surveys = [
  {question: 'Hoe kwam je naar school?', labels: ['Bus', 'Fiets', 'Lopen', 'Trein', 'Auto']},
  {question: 'Welke sport kies je?', labels: ['Dans', 'Hockey', 'Tennis', 'Turnen', 'Voetbal']},
  {question: 'Welk fruit kies je?', labels: ['Appel', 'Banaan', 'Druif', 'Kiwi', 'Peer']},
];

export function make(tier, variant, random) {
  const repair = variant === 'controleren';
  const discover = tier >= 4 && !repair;
  const survey = surveys[random(0, surveys.length - 1)];
  const categories = shuffle(survey.labels, random).slice(0, Math.min(tier + 2, 5)).sort();
  const counts = categories.map(() => random(1, tier + 2));
  if (tier === 2) counts[random(0, categories.length - 1)] = 0;
  const observations = shuffle(categories.flatMap((label, i) => Array(counts[i]).fill(label)), random);
  const total = sum(counts);
  const tally = !repair && tier <= 2;
  const incorrect = [...counts];
  if (repair) {
    const index = random(0, counts.length - 1);
    incorrect[index]++;
    if (tier >= 4) {
      const other = (index + random(1, counts.length - 1)) % counts.length;
      incorrect[other]--;
    }
  }
  // In tier 3 klopt de optelling van de gepubliceerde rijen, maar de telling zelf niet.
  const reportedTotal = tier === 3 ? sum(incorrect) : total;
  const fields = [];
  const rows = categories.map((label, i) => {
    const rowLabel = discover ? `Rij ${i + 1}` : label;
    const name = discover ? cell(`groep${i}`) : label;
    if (discover) fields.push(field(`groep${i}`, `Categorie in ${rowLabel.toLowerCase()}`, label.toLowerCase(),
      'Zoek de verschillende antwoorden uit de juiste lijst en zet ze op alfabetische volgorde.', 'category'));
    const row = [name];
    if (repair) row.push(incorrect[i]);
    if (tally) {
      fields.push(field(`turf${i}`, `Turven bij ${label}`, counts[i],
        'Zet één streep per antwoord. Gebruik 0 als de categorie ontbreekt.', 'tally'));
      row.push(cell(`turf${i}`));
    }
    fields.push(field(`aantal${i}`, `Aantal bij ${rowLabel}`, counts[i],
      'Tel hoe vaak dit antwoord in de gevraagde lijst staat.'));
    row.push(cell(`aantal${i}`));
    return row;
  });
  fields.push(field('totaal', 'Totaal aantal antwoorden', total,
    'Tel de juiste aantallen in de rijen op. Vergelijk met de lengte van de lijst.'));
  rows.push(['Totaal', ...(repair ? [reportedTotal] : []), ...(tally ? [''] : []), cell('totaal')]);

  const visuals = [list(tier === 5 ? 'Dinsdag' : 'Antwoorden', observations)];
  if (tier === 5) {
    visuals.unshift(list('Maandag', shuffle(survey.labels, random).slice(0, 3)));
  }
  visuals.push(table('Frequentietabel', [
    'Categorie', ...(repair ? ['Oude telling'] : []), ...(tally ? ['Turven'] : []),
    repair ? 'Juiste telling' : 'Aantal',
  ], rows));
  const task = repair
    ? 'Herstel de tabel. Vul bij elke categorie het juiste aantal in. Controleer ook het totaal.'
    : 'Vul de tabel in. Tel per categorie en vul ook het totaal in.';
  return {
    prompt: `Aan leerlingen is gevraagd: ‘${survey.question}’ ${tier === 5 ? 'Verwerk alleen de antwoorden van dinsdag. ' : ''}${task}${discover ? ' Schrijf de categorieën op alfabetische volgorde.' : ''}`,
    instruction: tally ? 'Turf met één | per antwoord. Vul 0 in als een categorie leeg is. Schrijf de aantallen in cijfers.'
      : 'Schrijf de aantallen als hele getallen.',
    visuals, fields,
    content: [categories.map((label, i) => [label, counts[i]]), repair ? incorrect : null],
    signals: [repair ? 'herstellen' : 'tabelleren', ...(tally ? ['turven'] : [])],
    hints: [
      tier === 5 ? 'Kies eerst de lijst van dinsdag.' : 'Begin met één categorie en volg de lijst van links naar rechts.',
      repair ? 'Vergelijk je eigen telling per categorie met de oude tabel. Controleer alle rijen.'
        : discover ? 'Schrijf elk verschillend antwoord één keer op. Zet de woorden daarna op alfabetische volgorde.'
          : tally ? 'Schrijf voor elk antwoord in die categorie één streep. Gebruik de strepen om het aantal te vinden.'
            : 'Schrijf bij elke categorie op hoe vaak die voorkomt.',
      'Tel de aantallen in je tabel bij elkaar op. Elke waarneming uit de gevraagde lijst telt precies één keer mee.',
    ],
    explanation: `${categories.map((label, i) => `${label} ${counts[i]}`).join(', ')}. Samen zijn dat ${total} antwoorden.`,
  };
}
