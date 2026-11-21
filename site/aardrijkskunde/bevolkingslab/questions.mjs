import { START, SCENARIOS, initialPopulation, simulate, LABELS, percent } from './model.mjs';

export const TOPICS = [
  ['Piramide aflezen', 'Lees een balk of combineer twee balken.', 'Tel voor één leeftijdsgroep mannen en vrouwen op.'],
  ['Geboorte en sterfte', 'Bereken het geboorte- of sterfteoverschot.', '120 geboren en 100 overleden geeft 20 erbij.'],
  ['Migratiesaldo', 'Bereken het verschil tussen aankomst en vertrek.', '50 aankomsten en 60 vertrekken geeft −10.'],
  ['Totale bevolkingsgroei', 'Gebruik alle vier de bevolkingsstromen.', 'Een natuurlijke groei van 20 en een migratiesaldo van −10 geeft 10 erbij.'],
  ['Vergrijzing en ontgroening', 'Vergelijk aantallen en aandelen.', 'Als 20 van de 100 inwoners 65+ zijn, is hun aandeel 20%.'],
  ['Cohorten volgen', 'Volg dezelfde inwoners terwijl ze ouder worden.', 'Wie nu 10–14 is, is 5 jaar later 15–19.'],
  ['Grafieken interpreteren', 'Vergelijk jaren in een tijdgrafiek.', 'Van 100 naar 105 inwoners is een stijging van 5 inwoners.'],
  ['Veranderingen voorspellen', 'Voorspel welk deel van de piramide verandert.', 'Meer geboorten maken eerst de balk voor 0–4 jaar langer.']
];

const baseSeries = SCENARIOS.map(s => simulate(initialPopulation(s.shape), s.settings));
const fmt = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 });
export const number = value => fmt.format(value);
const round = value => Math.round(value * 10) / 10;
const plus = (a, b) => `${number(a)} + ${number(b)}`;
const minus = (a, b) => `${number(a)} − (${number(b)})`;
const integer = (prompt, answer, hint, reason, unit = 'inwoners') => ({ prompt, answer, hint, reason, unit });
const pct = (prompt, numerator, total, hint) => integer(
  prompt, round(percent(numerator, total)), hint,
  `${number(numerator)} ÷ ${number(total)} × 100 = ${number(round(percent(numerator, total)))}%.`, '%');
const choice = (prompt, options, answer, hint, reason) => ({ prompt, options, answer, hint, reason });
const growthChoices = ['De bevolking groeit', 'De bevolking krimpt', 'De bevolking blijft even groot'];
const ageChoices = ['Het aandeel stijgt', 'Het aandeel daalt', 'Het aandeel blijft gelijk'];

function context(seed, level) {
  // A deterministic per-instance PRNG, independent of the simulator.
  let state = seed >>> 0;
  const pick = limit => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor(state / 4294967296 * limit);
  };
  const advanced = level === 'havo';
  const upper = advanced ? 450 : 125;
  const births = 40 + pick(upper);
  const deaths = 40 + pick(upper);
  const immigration = 15 + pick(upper);
  const emigration = 15 + pick(upper);
  const start = advanced ? 4000 + pick(8000) : 500 + pick(1000);
  const series = baseSeries[pick(baseSeries.length)];
  const index = 1 + pick(17);
  const later = index + (advanced ? 5 : 2) + pick(6);
  const band = pick(17);
  const a = series[index];
  const b = series[later];
  const [men, women] = a.bands[band];
  return { advanced, births, deaths, immigration, emigration, start, end: start + births - deaths + immigration - emigration,
    series, index, later, band, a, b, men, women, age: LABELS[band], natural: births - deaths, migration: immigration - emigration,
    draw: 1 + pick(130), decade: advanced ? 10 : 5 };
}

const birthText = c => `Er zijn ${number(c.births)} geboorten en ${number(c.deaths)} sterfgevallen.`;
const moveText = c => `Er komen ${number(c.immigration)} inwoners bij en ${number(c.emigration)} inwoners vertrekken.`;
const allText = c => `${birthText(c)} ${moveText(c)}`;
const ageStatement = c => `In ${c.a.year} wonen er ${number(c.a.total)} mensen. Daarvan zijn ${number(c.a.ages[0])} mensen 0–19 jaar en ${number(c.a.ages[2])} mensen 65 jaar of ouder.`;
const types = [
  [
    c => integer(`Hoeveel mannen zijn ${c.age} jaar?`, c.men, 'Lees de balk links van deze leeftijd.', 'Links staan de mannen.'),
    c => integer(`Hoeveel vrouwen zijn ${c.age} jaar?`, c.women, 'Lees de balk rechts van deze leeftijd.', 'Rechts staan de vrouwen.'),
    c => integer(`Hoeveel inwoners zijn samen ${c.age} jaar?`, c.men + c.women, 'Tel links en rechts bij elkaar op.', `${plus(c.men, c.women)} = ${number(c.men + c.women)}.`),
    c => integer(`Hoeveel verschillen de aantallen mannen en vrouwen van ${c.age} jaar?`, Math.abs(c.men - c.women),
      'Trek het kleinste aantal af van het grootste.', `${minus(Math.max(c.men, c.women), Math.min(c.men, c.women))} = ${number(Math.abs(c.men - c.women))}.`),
    c => c.advanced
      ? pct(`Welk percentage van alle inwoners is ${c.age} jaar? Rond af op één decimaal.`, c.men + c.women, c.a.total, 'Tel beide balken op. Deel door het totaal onder de piramide.')
      : choice(`Wie zijn er meer in de groep ${c.age} jaar?`, ['Mannen', 'Vrouwen', 'Evenveel'], c.men > c.women ? 0 : c.men < c.women ? 1 : 2,
        'Vergelijk de twee balken met dezelfde schaal.', `Er zijn ${number(c.men)} mannen en ${number(c.women)} vrouwen in die groep.`)
  ],
  [
    c => integer(`${birthText(c)} Hoe groot is de natuurlijke groei? Gebruik een minteken bij afname.`, c.natural,
      'Trek de sterfte af van de geboorte.', `${minus(c.births, c.deaths)} = ${number(c.natural)}.`),
    c => integer(`Er overlijden ${number(c.deaths)} mensen. Er worden ${c.draw} meer mensen geboren dan er overlijden. Hoeveel geboorten zijn er?`,
      c.deaths + c.draw, 'Tel het geboorteoverschot op bij de sterfte.', `${plus(c.deaths, c.draw)} = ${number(c.deaths + c.draw)}.`),
    c => integer(`Er zijn ${number(c.births)} geboorten. De bevolking neemt door geboorte en sterfte met ${c.draw} af. Hoeveel mensen overlijden?`,
      c.births + c.draw, 'Bij een sterfteoverschot is de sterfte groter dan de geboorte.', `${plus(c.births, c.draw)} = ${number(c.births + c.draw)}.`),
    c => choice(`${birthText(c)} Welk overschot heeft deze plaats?`, ['Geboorteoverschot', 'Sterfteoverschot', 'Geen overschot'],
      c.natural > 0 ? 0 : c.natural < 0 ? 1 : 2, 'Vergelijk geboorte en sterfte.', 'De grootste stroom bepaalt het soort overschot. Bij gelijke stromen is er geen overschot.'),
    c => c.advanced
      ? pct(`Er zijn ${number(c.start)} inwoners. ${birthText(c)} Hoe groot is de natuurlijke groei als percentage van de beginbevolking? Rond af op één decimaal.`,
        c.natural, c.start, 'Bereken eerst geboorte min sterfte.')
      : integer(`Er zijn ${number(c.start)} inwoners. ${birthText(c)} Hoeveel inwoners zijn er na geboorte en sterfte?`,
        c.start + c.natural, 'Tel de natuurlijke groei op bij het begin.', `${plus(c.start, c.natural)} = ${number(c.start + c.natural)}.`)
  ],
  [
    c => integer(`${moveText(c)} Wat is het migratiesaldo? Gebruik een minteken bij afname.`, c.migration,
      'Neem het aantal aankomsten min het aantal vertrekken.', `${minus(c.immigration, c.emigration)} = ${number(c.migration)}.`),
    c => integer(`Er vertrekken ${number(c.emigration)} mensen. Het migratiesaldo is +${c.draw}. Hoeveel immigranten zijn er?`,
      c.emigration + c.draw, 'Tel het saldo en het vertrek op.', `${plus(c.emigration, c.draw)} = ${number(c.emigration + c.draw)}.`),
    c => integer(`Er komen ${number(c.immigration)} mensen aan. Het migratiesaldo is −${c.draw}. Hoeveel emigranten zijn er?`,
      c.immigration + c.draw, 'Bij een negatief saldo vertrekken er meer mensen.', `${plus(c.immigration, c.draw)} = ${number(c.immigration + c.draw)}.`),
    c => choice(`${moveText(c)} Wat doet migratie in dit jaar met het totaal?`, growthChoices,
      c.migration > 0 ? 0 : c.migration < 0 ? 1 : 2, 'Kijk welke stroom groter is.', 'Immigratie telt op. Emigratie trek je af.'),
    c => c.advanced
      ? pct(`Er zijn ${number(c.start)} inwoners. ${moveText(c)} Wat is het migratiesaldo als percentage van de beginbevolking? Rond af op één decimaal.`,
        c.migration, c.start, 'Bereken het migratiesaldo vóór je deelt door het totaal.')
      : integer(`Er wonen ${number(c.start)} mensen. ${moveText(c)} Hoeveel inwoners zijn er na migratie?`,
        c.start + c.migration, 'Bereken het saldo en tel dat op bij het begin.', `${plus(c.start, c.migration)} = ${number(c.start + c.migration)}.`)
  ],
  [
    c => integer(`${allText(c)} Met hoeveel inwoners verandert het totaal? Gebruik een minteken bij afname.`,
      c.natural + c.migration, 'Tel natuurlijke groei en migratiesaldo op.', `${plus(c.natural, c.migration)} = ${number(c.natural + c.migration)}.`),
    c => integer(`Er wonen aan het begin ${number(c.start)} mensen. ${allText(c)} Wat is de eindstand?`,
      c.end, 'Begin + geboorte − sterfte + immigratie − emigratie.', `${number(c.start)} + (${number(c.natural)}) + (${number(c.migration)}) = ${number(c.end)}.`),
    c => integer(`De eindstand is ${number(c.end)}. ${allText(c)} Wat was de beginstand?`,
      c.start, 'Bereken de verandering. Trek die af van de eindstand.', `${number(c.end)} − (${number(c.natural + c.migration)}) = ${number(c.start)}.`),
    c => integer(`Het totaal verandert van ${number(c.start)} naar ${number(c.end)}. ${birthText(c)} Wat is het migratiesaldo?`,
      c.migration, 'Trek de natuurlijke groei af van de totale verandering.', `${minus(c.end - c.start, c.natural)} = ${number(c.migration)}.`),
    c => c.advanced
      ? pct(`Het totaal verandert van ${number(c.start)} naar ${number(c.end)}. Hoeveel procent groeit de bevolking? Gebruik een minteken bij krimp. Rond af op één decimaal.`,
        c.end - c.start, c.start, 'Deel de verandering door de beginstand.')
      : choice(`De natuurlijke groei is ${c.draw} en het migratiesaldo is −${c.draw}. Wat gebeurt er met de omvang?`,
        growthChoices, 2, 'Tel de twee veranderingen op.', 'De natuurlijke groei en het migratieverlies zijn even groot.')
  ],
  [
    c => pct(`${ageStatement(c)} Wat is het aandeel 65-plussers? Rond af op één decimaal.`, c.a.ages[2], c.a.total, 'Deel het aantal 65-plussers door alle inwoners.'),
    c => pct(`${ageStatement(c)} Welk percentage is jonger dan 20 jaar? Rond af op één decimaal.`, c.a.ages[0], c.a.total, 'Deel de groep 0–19 door alle inwoners.'),
    c => choice(`Het aandeel ouderen groeit van ${12 + c.draw % 18}% naar ${21 + c.draw % 18}%. Welk begrip past daarbij?`,
      ['Vergrijzing', 'Ontgroening', 'Emigratie'], 0, 'Kijk naar de verandering van het aandeel ouderen.', 'Vergrijzing is een stijgend aandeel ouderen.'),
    c => choice(`Het aandeel jongeren daalt van ${22 + c.draw % 17}% naar ${15 + c.draw % 17}%. Welk begrip past daarbij?`,
      ['Vergrijzing', 'Ontgroening', 'Immigratie'], 1, 'Kijk naar de verandering van het aandeel jongeren.', 'Ontgroening is een dalend aandeel jongeren.'),
    c => c.advanced
      ? choice(`Een plaats groeit van ${number(c.start)} naar ${number(c.start * 2)} inwoners. Het aantal jongeren stijgt van ${c.draw} naar ${c.draw + Math.floor(c.draw / 2)}. Wat gebeurt er met hun aandeel?`,
        ageChoices, 1, 'Deel voor beide jaren het aantal jongeren door het totaal.', 'Het totaal verdubbelt. Het aantal jongeren groeit minder snel en hun aandeel daalt.')
      : choice('Er komen meer ouderen bij. Kan tegelijk het aantal jongeren stijgen?', ['Ja', 'Nee'], 0,
        'Denk aan een plaats die groeit.', 'Beide aantallen kunnen stijgen. Vergrijzing gaat over het aandeel ouderen.')
  ],
  [
    c => integer(`Een inwoner is ${c.band * 5 + 2} jaar. Hoe oud is deze persoon ${c.decade} jaar later?`,
      c.band * 5 + 2 + c.decade, 'Tel de verstreken jaren bij de leeftijd op.', 'Ieder modeljaar wordt de inwoner één jaar ouder.', 'jaar'),
    c => {
      const group = Math.min(c.band + c.decade / 5, 20);
      return choice(`Volg de groep ${c.age} jaar. In welk leeftijdsvak hoort dit cohort ${c.decade} jaar later?`,
        [c.age, LABELS[group], LABELS[group + 1]], 1, 'Tel de jaren op bij beide grenzen.', `Dezelfde bewoners vallen nu in ${LABELS[group]} jaar.`);
    },
    c => integer(`Een cohort telt ${c.draw + 150} inwoners. Er overlijden ${c.draw} van hen. Hoeveel blijven er over als niemand vertrekt?`,
      150, 'Trek de sterfgevallen af van de beginstand.', `${minus(c.draw + 150, c.draw)} = 150.`),
    c => integer(`Een gevolgd cohort telt ${c.births + c.deaths + c.emigration} personen. Er overlijden ${number(c.deaths)} en er vertrekken ${number(c.emigration)} personen uit deze groep. Hoeveel blijven er?`,
      c.births, 'Trek sterfte en vertrek allebei af.', 'Overlijden en vertrek verkleinen het gevolgde cohort.'),
    c => c.advanced
      ? choice(`In ${c.a.year} volg je de groep 95–99 jaar. Wat kun je vijf jaar later nog aflezen?`,
        ['De precieze leeftijden', 'De overgebleven gevolgde inwoners in 100+', 'De sterfte aan de hand van alleen de totale balk 100+'], 1,
        'De oudste balk voegt leeftijden samen.', 'De markering blijft herkenbaar, maar de open categorie bevat geen losse leeftijden vanaf 100.')
      : choice('Kan een gevolgd cohort kleiner worden terwijl de inwoners ouder worden?', ['Ja', 'Nee'], 0,
        'Denk aan wat er tijdens het ouder worden kan gebeuren.', 'Sterfte en emigratie kunnen het gevolgde cohort kleiner maken.')
  ],
  [
    c => integer(`Hoeveel inwoners telt het scenario in ${c.a.year}?`, c.a.total, 'Lees de waarde bij de eerste peildatum.', 'Op de verticale as staat het aantal inwoners.'),
    c => integer(`Met hoeveel inwoners verandert de totale bevolking van ${c.a.year} tot ${c.b.year}? Gebruik een minteken bij krimp.`,
      c.b.total - c.a.total, 'Trek de eerste stand af van de laatste stand.', `${minus(c.b.total, c.a.total)} = ${number(c.b.total - c.a.total)}.`),
    c => choice(`Wat gebeurt er per saldo van ${c.a.year} naar ${c.b.year}?`, growthChoices,
      c.b.total > c.a.total ? 0 : c.b.total < c.a.total ? 1 : 2, 'Vergelijk de begin- en eindstand.', 'Een hogere eindwaarde betekent groei. Een lagere betekent krimp.'),
    c => c.advanced
      ? pct(`Hoeveel procent verandert het totaal van ${c.a.year} naar ${c.b.year}? Rond af op één decimaal.`,
        c.b.total - c.a.total, c.a.total, 'Deel het verschil door de eerste waarde en vermenigvuldig met 100.')
      : integer(`Hoeveel jaar zitten er tussen de twee peildata?`, c.b.year - c.a.year, 'Trek het eerste jaar af van het tweede.', 'De horizontale as toont modeljaren.', 'jaar'),
    c => choice(`Kun je uit alleen deze lijn bij ${c.a.year} precies aflezen hoeveel immigranten er dat jaar kwamen?`,
      ['Ja', 'Nee'], 1, 'Kijk wat de verticale as meet.', 'De grafiek toont de stand. Voor immigratie heb je de jaarstromen nodig.')
  ],
  [
    c => choice('Je verhoogt de vruchtbaarheid. Welke groep is na één jaar het eerst groter?', ['0–4 jaar', '20–24 jaar', '65–69 jaar'], 0,
      'Waar worden nieuwe geboorten geboekt?', 'Geboorten worden op leeftijd 0 geboekt. Die zit in de balk 0–4.'),
    c => choice('De immigratie neemt toe. Welk deel krijgt in dit model het sterkst extra instroom?', ['Midden rond 20–35 jaar', 'Boven 90 jaar', 'Precies evenveel op elke leeftijd'],
      0, 'Denk aan de leeftijd waarop veel mensen verhuizen.', 'Het immigratieprofiel heeft zijn hoogste waarden bij jongvolwassenen.'),
    c => choice('De kans op sterfte daalt. Welk direct effect kan dit geven?', ['Meer mensen overleven', 'Minder mensen overleven', 'Alleen het migratiesaldo stijgt'],
      0, 'Pas de lagere kans toe op een bestaande leeftijdsgroep.', 'Bij lagere leeftijdsspecifieke sterftekansen blijven meer inwoners over.'),
    c => choice(c.advanced ? 'Er worden meer kinderen geboren. Wat gebeurt er na één jaar met het aandeel 20–64, als de andere stromen gelijk blijven?'
      : 'Er worden meer kinderen geboren. Neemt daardoor na één jaar het aantal 20–64-jarigen toe?',
      c.advanced ? ageChoices : ['Ja', 'Nee'], 1, 'Komen de baby’s al in de groep 20–64?',
      c.advanced ? 'Het aantal 20–64-jarigen krijgt er geen baby’s bij. Het totaal stijgt en hun aandeel daalt daardoor.'
        : 'Baby’s komen eerst in de jongste leeftijdsgroep.'),
    c => choice(c.advanced ? 'Een scenario met immigratie laat nog steeds vergrijzing zien. Hoe kan dat?'
      : 'De piramide heeft een brede basis. Weet je daarmee zeker dat de totale bevolking groeit?',
      c.advanced ? ['Oudere cohorten kunnen sneller groeien dan het totaal', 'Immigratie maakt iedere groep exact even groot', 'Migratie stopt cohortveroudering']
        : ['Ja', 'Nee'], c.advanced ? 0 : 1,
      c.advanced ? 'Vergrijzing gaat over het aandeel ouderen.' : 'Welke stromen ken je nog als je alleen de piramide bekijkt?',
      c.advanced ? 'Jonge instroom kan het aandeel ouderen drukken, terwijl veroudering of lage sterfte het tegelijk verhoogt.'
        : 'Je ziet de samenstelling op één datum. Groei hangt af van geboorte, sterfte, immigratie en emigratie.')
  ]
];

export function makeQuestion(topic, type, seed, level) {
  const c = context(seed, level);
  const question = types[topic][type](c);
  return { ...question, topic, type, context: c,
    visual: topic === 0 ? 'pyramid' : topic === 6 ? 'trend' : topic === 7 ? 'prediction' : null };
}

export function checkAnswer(question, raw) {
  if (question.options) {
    const valid = /^\d+$/.test(raw) && Number(raw) < question.options.length;
    return { valid, correct: valid && Number(raw) === question.answer };
  }
  const normalized = raw.trim().replace(/[−–]/g, '-');
  const grouped = /^[+-]?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(normalized);
  const value = (grouped ? normalized.replaceAll('.', '') : normalized).replace(',', '.');
  const valid = /^[+-]?\d+(?:\.\d+)?$/.test(value);
  return { valid, correct: valid && Math.abs(Number(value) - question.answer) < 1e-9 };
}

export function evaluate(question, raw, attempts = 0) {
  const result = checkAnswer(question, raw);
  const { valid, correct } = result;
  return { ...result, attempts: attempts + Number(valid), firstTime: valid && correct && !attempts,
    message: correct ? question.reason : valid ? `${question.hint} Verbeter je antwoord.` : 'Vul eerst een geldig antwoord in.' };
}

export function roundSchedule(start) {
  return Array.from({ length: 10 }, (_, index) => (start + index) % 5);
}

export function saveResult(progress, key, results) {
  const best = Math.max(progress[key]?.best || 0, results.filter(entry => entry.firstTime).length);
  return { ...progress, [key]: { best, mastered: best >= 8 } };
}
