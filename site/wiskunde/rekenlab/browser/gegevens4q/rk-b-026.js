// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational, text} from '../rational.js';
import {field, list, shuffle, sum, table} from './gegevens.js';

export const meta = {
  id: 'rk.b.026',
  label: 'Rekenkundig gemiddelde berekenen en interpreteren',
  variants: ['berekenen', 'redeneren'],
  tiers: [
    'Een kleine rij verwerken en een gemiddelde duiden',
    'Met nulwaarden rekenen of één ontbrekende waarde terugvinden',
    'Een frequentietabel wegen en de invloed van een uitschieter bepalen',
    'Relevante metingen kiezen of een dag uit een groepstotaal afleiden',
    'Een selectie wegen of een gemiddelde bij groepen van verschillende omvang beoordelen',
  ],
};

const mean = (total, count) => text(rational(total, count));

export function make(tier, variant, random) {
  const reason = variant === 'redeneren';
  const base = random(2, 12);
  const fields = [];
  const visuals = [];
  const signals = [reason ? 'redeneren' : 'berekenen'];
  const number = (id, label, value, feedback, format) => fields.push(field(id, label, value, feedback, format));
  const sumFeedback = 'Tel alleen de waarden op die voor deze vraag meetellen.';
  const countFeedback = 'Tel elke meting die meetelt. Een gemeten 0 telt mee.';
  const meanFeedback = 'Deel de som van de waarden door het aantal waarden.';
  const stats = (total, count) => {
    number('som', 'Som van de waarden', total, sumFeedback);
    number('aantal', 'Aantal waarden', count, countFeedback);
    number('gemiddelde', 'Gemiddelde', mean(total, count), meanFeedback, 'exact');
    signals.push('som-aantal-gemiddelde');
  };
  let prompt;
  let content;
  let explanation;
  let hints = [
    'Bepaal eerst welke waarden bij de vraag horen.',
    'Tel de gekozen waarden op en tel hoeveel waarden je hebt.',
    'Deel de som door het aantal. Een gemeten 0 blijft een meting.',
  ];
  if (!reason && tier <= 2) {
    const values = tier === 1 ? [base, base + 2, base + 7] : [0, base, base + 1, base + 4];
    const total = sum(values);
    visuals.push(list('Minuten lezen per leerling', shuffle(values, random)));
    prompt = 'Bereken de gemiddelde leestijd van deze leerlingen in minuten.';
    stats(total, values.length);
    explanation = `De som is ${total} minuten voor ${values.length} leerlingen. Het gemiddelde is ${mean(total, values.length)} minuten per leerling.`;
    content = values;
  } else if (tier === 1) {
    const values = [base, base + 1, base + 2, base + 3];
    const average = mean(sum(values), values.length);
    visuals.push(list('Doelpunten per wedstrijd', shuffle(values, random)));
    prompt = 'Bereken het gemiddelde aantal doelpunten per wedstrijd. Kies wat jouw antwoord betekent.';
    number('gemiddelde', 'Gemiddeld aantal doelpunten', average, meanFeedback, 'exact');
    fields.push(field('uitleg', 'Betekenis van het gemiddelde', 'verdeeld',
      'Het gemiddelde is het aantal per wedstrijd als alle doelpunten gelijk over de wedstrijden verdeeld zouden zijn.', 'choice', [
        ['gemeten', 'In minstens één wedstrijd is precies dit aantal doelpunten gescoord.'],
        ['verdeeld', 'Dit is het aantal per wedstrijd als je alle doelpunten gelijk verdeelt.'],
      ]));
    signals.push('interpreteren');
    hints[2] = 'Denk aan een gelijke verdeling over alle wedstrijden. Vergelijk met de werkelijk gemeten aantallen.';
    explanation = `Het gemiddelde is ${base},5 doelpunten per wedstrijd. In de lijst komt die waarde niet voor.`;
    content = values;
  } else if (reason && (tier === 2 || tier === 4)) {
    const known = tier === 2 ? [0, base, base + 4] : [base - 1, base + 2, base + 3, base + 5];
    const count = known.length + 1;
    const average = Math.ceil((sum(known) + base) / count) + random(0, 3);
    const needed = average * count;
    const missing = needed - sum(known);
    const report = shuffle([...known, '?'], random);
    visuals.push(table('Verkochte appels per dag', ['Dag', 'Week 1', ...(tier === 4 ? ['Week 2'] : [])],
      report.map((value, i) => [i + 1, value, ...(tier === 4 ? [base + random(0, 7)] : [])])));
    prompt = `In week 1 zijn gemiddeld ${average} appels per dag verkocht op de dagen in de tabel. Eén dag ontbreekt in de telling. Hoeveel appels zijn op die dag verkocht?`;
    number('som', 'Benodigde som voor week 1', needed, 'Vermenigvuldig het gemiddelde met het aantal dagen in week 1, inclusief de lege dag.');
    number('ontbreekt', 'Ontbrekend aantal appels', missing, 'Trek de som van de bekende dagen in week 1 af van het benodigde totaal.');
    signals.push('ontbrekende-waarde');
    hints = [
      'Tel alle dagen in week 1, ook de dag met het vraagteken.',
      'Vermenigvuldig het aantal dagen met het gegeven gemiddelde. Zo vind je het benodigde totaal.',
      'Trek de som van de bekende aantallen in week 1 af van het benodigde totaal.',
    ];
    explanation = `Voor ${count} dagen moet de som ${average} × ${count} = ${needed} zijn. Al bekend is ${sum(known)}. Er ontbreken ${missing} appels.`;
    content = [known, average];
  } else if (!reason && (tier === 3 || tier === 5)) {
    const scores = [0, base, base + 3, base + 5];
    const f = [random(1, 3), random(4, 7), tier === 5 ? 0 : random(1, 2), random(2, 4)];
    visuals.push(table('Gelezen bladzijden per leerling', ['Bladzijden', tier === 5 ? 'Na school' : 'Leerlingen', ...(tier === 5 ? ['Onder schooltijd'] : [])],
      scores.map((score, i) => [score, f[i], ...(tier === 5 ? [random(1, 7)] : [])])));
    prompt = `Bereken hoeveel bladzijden een leerling gemiddeld heeft gelezen${tier === 5 ? ' na school' : ''}. De tabel geeft voor elk aantal bladzijden aan hoeveel leerlingen dat aantal lazen.`;
    const total = sum(scores.map((score, i) => score * f[i]));
    const count = sum(f);
    stats(total, count);
    signals.push('wegen');
    hints = [
      tier === 5 ? 'Gebruik de aantallen leerlingen in de kolom Na school.' : 'Lees per rij het aantal bladzijden en het aantal leerlingen.',
      'Vermenigvuldig per rij het aantal bladzijden met het aantal leerlingen. Tel die producten op.',
      'Tel de aantallen leerlingen op. Deel de som van de bladzijden door die telling.',
    ];
    explanation = `Samen lazen ${count} leerlingen ${total} bladzijden. Dat is gemiddeld ${mean(total, count)} bladzijden per leerling.`;
    content = [scores, f];
  } else if (tier === 3) {
    const values = [base + 20, base + 23, base + 26];
    const outlier = random(0, 1) ? base + random(0, 9) : base + random(39, 51);
    const before = sum(values);
    const after = before + outlier;
    visuals.push(list('Wachttijden in minuten', shuffle(values, random)));
    prompt = `Er komt één wachttijd van ${outlier} minuten bij. Bereken het oude en het nieuwe gemiddelde. Geef aan wat er verandert.`;
    number('oud', 'Gemiddelde zonder de extra wachttijd', mean(before, values.length), meanFeedback, 'exact');
    number('nieuw', 'Gemiddelde met de extra wachttijd', mean(after, values.length + 1), 'Tel de extra wachttijd bij de som op. Tel ook één meting bij het aantal op.', 'exact');
    const rises = outlier * values.length > before;
    const direction = rises ? 'stijgt' : 'daalt';
    fields.push(field('richting', 'Het gemiddelde', direction, 'Vergelijk de nieuwe wachttijd met het oude gemiddelde.', 'choice',
      [['stijgt', 'Stijgt'], ['daalt', 'Daalt'], ['gelijk', 'Blijft gelijk']]));
    signals.push('uitschieter');
    hints[2] = 'Bereken het gemiddelde twee keer. De tweede keer verandert zowel de som als het aantal.';
    explanation = `Het gemiddelde ${direction} van ${mean(before, values.length)} naar ${mean(after, values.length + 1)} minuten. De extra wachttijd ligt ${rises ? 'boven' : 'onder'} het oude gemiddelde.`;
    content = [values, outlier];
  } else if (!reason) {
    const values = [base, base + 3, 0, base + 4];
    const report = shuffle(values.map(value => ['Geldig', value]).concat([['App stopte', base * 11], ['App stopte', base * 15]]), random);
    visuals.push(table('Tijdmetingen bij een proef', ['Meting', 'Seconden'], report));
    prompt = 'Bereken de gemiddelde tijd van de geldige metingen. Een meting waarbij de app stopte, is ongeldig.';
    const total = sum(values);
    stats(total, values.length);
    signals.push('selecteren');
    hints[0] = 'Bekijk per rij of de meting geldig is.';
    explanation = `Er zijn ${values.length} geldige metingen. Samen duren ze ${total} seconden. Het gemiddelde is ${mean(total, values.length)} seconden.`;
    content = values;
  } else {
    const left = random(2, 5), right = left + random(2, 5);
    const higher = base + random(3, 8);
    const [leftMean, rightMean] = random(0, 1) ? [base, higher] : [higher, base];
    const groups = shuffle([[left, leftMean], [right, rightMean]], random);
    visuals.push(table('Opruimactie', ['Groep', 'Leerlingen', 'Gemiddeld aantal zakken per leerling', 'Aantal begeleiders'],
      groups.map(([count, average], i) => [i === 0 ? 'A' : 'B', count, average, random(1, 3)])));
    prompt = 'Beide groepen ruimen samen op. Bereken het gemiddelde aantal zakken per leerling over beide groepen. Geef aan waarom één groep zwaarder meetelt. Wat kun je zeggen over de aantallen per leerling?';
    const total = left * leftMean + right * rightMean;
    stats(total, left + right);
    fields.push(field('uitleg', 'Waarom telt één groep zwaarder mee?', 'groter',
      'Iedere leerling telt eenmaal mee. De groep met meer leerlingen levert daardoor meer waarden aan het gemiddelde.', 'choice',
      [['groter', 'Die groep heeft meer leerlingen.'], ['hoger', 'Een hoger groepsgemiddelde krijgt altijd meer gewicht.'],
        ['gelijk', 'Beide groepen tellen altijd even zwaar mee.']]));
    fields.push(field('conclusie', 'Aantallen per leerling', 'onbekend',
      'Een gemiddelde laat zien hoeveel ieder zou hebben bij een gelijke verdeling. De werkelijke aantallen per leerling kunnen verschillen.', 'choice',
      shuffle([['gelijk', 'Iedere leerling haalde precies het gemiddelde van de eigen groep.'],
        ['onbekend', 'De groepsgemiddelden geven de afzonderlijke aantallen per leerling niet.']], random)));
    signals.push('interpreteren', 'wegen', 'selecteren');
    hints = [
      'Gebruik het aantal leerlingen per groep en hun gemiddelde. Laat de begeleiders buiten de berekening.',
      'Bereken voor elke groep het totale aantal zakken. Vermenigvuldig het aantal leerlingen met het groepsgemiddelde.',
      'Tel de zakken en de leerlingen uit beide groepen op. Deel het totale aantal zakken door het totale aantal leerlingen.',
    ];
    explanation = `Samen zijn er ${left + right} leerlingen en ${total} zakken. Het gemiddelde is ${mean(total, left + right)}. De grootste groep telt zwaarder mee omdat daar meer leerlingen zijn. De afzonderlijke aantallen per leerling zijn onbekend.`;
    content = [left, leftMean, right, rightMean];
  }
  return {
    prompt, visuals, fields, content, hints, explanation, signals,
    instruction: 'Gebruik hele getallen voor aantallen. Schrijf gemiddelden exact als getal of breuk.',
  };
}
