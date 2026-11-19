// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Brongegevens voor 4M. De antwoordcontrole blijft in de centrale corrector.
export const definitions = {
  'rk.g.010': ['Rijen, kolommen en vermenigvuldigen', ['van-ordening', 'naar-ordening'],
    ['Een rechthoek tellen', 'De richting van de rijen bepalen', 'Een deel van een rechthoek bepalen', 'Een rechthoek draaien of aanvullen', 'Een samengestelde ordening reconstrueren']],
  'rk.g.013': ['Verdelen en groepjes maken', ['verdelen', 'groeperen'],
    ['De gevraagde grootheid bepalen', 'De bekende en onbekende grootheid scheiden', 'Een gelijke verdeling uitvoeren na een wijziging', 'Twee verdelingen vergelijken', 'Een gewijzigde verdeling terugrekenen']],
  'rk.g.044': ['Negatieve getallen vergelijken', ['positie', 'volgorde'],
    ['Negatief, nul en positief onderscheiden', 'Negatieve posities vergelijken', 'Tegengestelden en afstand tot nul', 'Posities in een context vergelijken', 'Positie, verschil en afstand combineren']],
  'rk.g.045': ['Optellen en aftrekken met negatieve getallen', ['optellen', 'aftrekken'],
    ['Vanaf nul rekenen', 'Vanaf een negatief getal rekenen', 'Tegengestelde richtingen en nul passeren', 'Rekenen met een negatief tweede getal', 'Een ontbrekende verandering terugrekenen']],
  'rk.g.046': ['Vermenigvuldigen en delen met negatieve getallen', ['vermenigvuldigen', 'delen'],
    ['Eén negatief getal', 'Een negatief tweede getal', 'Twee negatieve getallen', 'Nul in een product of als deeltal', 'Een ontbrekend getal terugrekenen']]
};

const minus = value => String(value).replace('-', '−');
const operand = value => value < 0 ? '(' + minus(value) + ')' : String(value);

function ordering(tier, variant, pick) {
  const rows = pick(2, 7);
  const cols = pick(2, 9);
  const extra = pick(1, 3);
  const product = rows * cols;
  const commutative = variant === 'van-ordening' && tier === 3;
  const fields = commutative ? ['Eerste factor', 'Tweede factor', 'Product'] : ['Aantal rijen', 'Aantal per rij', 'Totaal'];
  const expected = [rows, cols, product];
  const hints = ['Een rij loopt horizontaal. Kijk eerst welke richting de opdracht bedoelt.',
    'Vermenigvuldig het aantal rijen met het aantal plaatsen per rij.',
    'Controleer eerst beide aantallen apart en bereken pas daarna het totaal.'];
  if (variant === 'van-ordening' && tier <= 3) {
    const visibleRows = tier === 3 ? rows + extra : rows;
    return {
      prompt: tier === 3 ? 'De donkere plaatsen vormen een rechthoek. Geef de twee factoren en het product. Je mag de factoren in beide volgordes invullen.'
        : tier === 2 ? 'Stel je voor dat de getoonde rechthoek een kwartslag draait. Vul de gegevens van de gedraaide rechthoek in.'
        : 'Bekijk de rechthoek. Vul de drie gegevens in.',
      fields, expected, hints, commutative, visual: {kind:'array', cells:tier === 2 ? Array.from({length:cols}, () => Array(rows).fill(true)) : Array.from({length:visibleRows}, (_, i) => Array(cols).fill(i < rows))},
      feedback:tier === 2 ? 'Na een kwartslag worden de oude kolommen de nieuwe rijen.' : 'Controleer welke plaatsen op één horizontale rij staan en welke rijen meetellen.'
    };
  }
  if (variant === 'van-ordening') {
    return tier === 4
      ? {prompt:`Op een foto zie je ${cols} rijen van ${rows} vakken. Draai de foto een kwartslag. Vul de gegevens van de gedraaide rechthoek in.`, fields, expected, hints,
        feedback:'Na een kwartslag worden de oude kolommen de nieuwe rijen.'}
      : {prompt:`Een zaal heeft ${rows} gelijke rijen. In elke rij liggen links 1 plaats en rechts ${cols - 1} plaatsen. Vul de gegevens van alle plaatsen samen in.`, fields, expected, hints,
        feedback:'Tel de plaatsen links en rechts binnen dezelfde rij eerst bij elkaar op.'};
  }
  const oldRows = rows - 1;
  const prompt = [
    `Maak de rechthoek bij ${rows} × ${cols}. De eerste factor is het aantal rijen.`,
    `Maak de rechthoek bij ${cols} × ${rows}. De eerste factor geeft het aantal plaatsen per rij.`,
    `Maak een rechthoek met ${product} plaatsen. Er zijn ${rows} rijen.`,
    `Na uitbreiding wil je ${product} plaatsen in ${rows} gelijke rijen. Nu zijn er per rij één plaats minder. Geef de gegevens van de uitgebreide rechthoek. Hoeveel plaatsen komen erbij?`,
    `Een oude rechthoek heeft ${oldRows * cols} plaatsen in ${oldRows} gelijke rijen. Voeg één rij toe met evenveel plaatsen. Vul de gegevens van de nieuwe rechthoek in.`
  ][tier - 1];
  if (tier === 4) {
    fields.push('Aantal toegevoegde plaatsen');
    expected.push(rows);
  }
  return {prompt, fields, expected, hints,
    feedback:'Controleer welke factor het aantal rijen geeft en gebruik die in de passende invoer.'};
}

function grouping(tier, variant, pick) {
  const groups = pick(2, 9);
  const size = pick(2, 12);
  const total = groups * size;
  const sharing = variant === 'verdelen';
  const given = sharing ? groups : size;
  const quotient = sharing ? size : groups;
  const contexts = [['fiches','zakjes'],['potloden','dozen'],['broodjes','manden']];
  const [objects, containers] = contexts[pick(0, contexts.length - 1)];
  const question = sharing ? `Hoeveel ${objects} komen in elk van de ${containers}?` : `Hoeveel ${containers} kun je vullen?`;
  const groupRule = sharing ? `Verdeel ze eerlijk over ${given} ${containers}.` : `Doe er precies ${given} in elk van de ${containers}.`;
  const start = `Je hebt ${total} ${objects}.`;
  const remainingRule = sharing ? `Verdeel de overgebleven ${objects} eerlijk over ${given} ${containers}.`
    : `Doe precies ${given} van de overgebleven ${objects} in elk van de ${containers}.`;
  const meaningFirst = pick(0, 1) === 0;
  const meanings = meaningFirst ? ['aantal groepjes','aantal per groepje'] : ['aantal per groepje','aantal groepjes'];
  const role = (sharing === meaningFirst) ? 2 : 1;
  const prompts = [
    `${start} ${groupRule} ${question}`,
    `${start} ${groupRule} ${question} De som is ${total} ÷ ${given}. Geef ook aan wat de deler voorstelt.`,
    `Je begint met ${total + given} ${objects}. Je legt er ${given} apart. ${remainingRule} ${question}`,
    `${start} ${groupRule} ${question} Wat wordt het antwoord als er ${given} ${objects} bijkomen en de regel gelijk blijft?`,
    `Na het toevoegen van ${given} ${objects} heb je er ${total + given}. ${groupRule} Vóór het toevoegen gold dezelfde regel. ${sharing ? `Hoeveel ${objects} kwamen toen in elk van de ${containers}?` : `Hoeveel ${containers} kon je toen vullen?`}`
  ];
  return {
    prompt:prompts[tier - 1],
    fields:[`Betekenis (1 = ${meanings[0]}, 2 = ${meanings[1]})`, 'Gevraagde aantal', ...(tier === 4 ? ['Gevraagde aantal na toevoegen'] : tier === 2 ? ['Betekenis van de deler (gebruik dezelfde codes)'] : [])],
    expected:[role, quotient, ...(tier === 4 ? [quotient + 1] : tier === 2 ? [3 - role] : [])],
    hints:['Bedenk eerst wat voor getal je zoekt.',
      'Is het aantal groepjes al gegeven, of weet je juist hoeveel er in elk groepje komen?',
      'Deel het aantal beschikbare voorwerpen door het gegeven aantal. Controleer wat jouw uitkomst voorstelt.'],
    feedback:'Controleer de betekenis van je uitkomst. Het gaat om het aantal groepjes óf om het aantal per groepje.'
  };
}

function comparison(tier, variant, pick) {
  const a = pick(2, 8);
  const b = a + pick(1, 4);
  const c = pick(1, 5);
  const distinctPositive = c === b ? c + 1 : c;
  const position = variant === 'positie';
  const list = values => values.map(minus).join(', ');
  const order = values => {
    const shown = [...values];
    for (let i = shown.length - 1; i > 0; i--) {
      const j = pick(0, i);
      [shown[i], shown[j]] = [shown[j], shown[i]];
    }
    return {prompt:`Zet deze getallen van klein naar groot: ${list(shown)}.`,
      fields:values.map((_, i) => `Getal ${i + 1}`), expected:[...values].sort((x,y) => x-y)};
  };
  let task;
  if (!position) {
    task = order([[-a,0,c],[-b,-a,-1],[-b,-a,0,a],[-b,-a,distinctPositive,b],[-b,-a,0,distinctPositive,b]][tier-1]);
  } else if (tier <= 2) {
    const target = tier === 1 ? (pick(0,1) ? -a : c) : -b;
    const anchor = tier === 1 ? 0 : -a;
    const min = -b - pick(1, 3);
    task = {prompt:'Welk getal staat bij de pijl? Tussen twee streepjes is de stap 1.',
      fields:['Getal bij de pijl'], expected:[target], visual:{kind:'line', intervals:c+1-min, labels:{[anchor-min]:anchor}, marker:target-min}};
  } else if (tier === 3) {
    const given = pick(0, 1) ? a : -a;
    task = {prompt:`Welk getal ligt tegenover ${minus(given)}, even ver van nul? Geef ook de afstand tot nul.`,
      fields:['Tegengestelde getal','Afstand tot nul'], expected:[-given,Math.abs(given)]};
  } else {
    const temperature = pick(0,1);
    const context = temperature ? 'Bij twee metingen is de temperatuur' : 'Op twee punten is de hoogte ten opzichte van zeeniveau';
    const unit = temperature ? '°C' : 'meter';
    task = {prompt:`${context} ${minus(-b)} ${unit} en ${minus(tier === 4 ? -a : c)} ${unit}. Geef de kleinste waarde en de afstand van die waarde tot nul.${tier === 5 ? ' Geef ook het verschil tussen de twee waarden.' : ''}`,
      fields:['Kleinste waarde','Afstand tot nul', ...(tier === 5 ? ['Verschil als positieve afstand'] : [])],
      expected:[-b,b,...(tier === 5 ? [b+c] : [])]};
  }
  return {...task, hints:['Zoek eerst nul of denk aan de plek van nul.',
    'Op de getallenlijn ligt een kleiner getal verder naar links.',
    'Voor afstand tel je stappen. De afstand heeft zelf geen minteken.'],
    feedback:'Controleer de positie ten opzichte van nul. Een getal verder links is kleiner, ook als de afstand tot nul groter is.'};
}

function signed(tier, variant, pick, product) {
  let a = pick(2, 9);
  let b = pick(2, 9);
  const first = variant === (product ? 'vermenigvuldigen' : 'optellen');
  let result;
  let feedback;
  let hints;
  if (product) {
    if (tier === 1 || tier === 3) a = -a;
    if (tier === 2 || tier === 3) b = -b;
    if (tier === 5) {
      if (pick(0,1)) a = -a;
      if (pick(0,1)) b = -b;
    }
    result = first ? a * b : a;
    if (!first) a *= b;
    feedback = 'Controleer het teken én de grootte van de uitkomst. Een nul als deeltal geeft nul.';
    hints = ['Bepaal eerst welke bewerking wordt gevraagd.',
      'Reken met de groottes en let daarna op de tekens. Gelijke tekens geven bij maal en delen een positieve uitkomst, behalve bij nul.',
      'Bij een leeg vak kun je je antwoord invullen en de volledige som narekenen.'];
  } else {
    if (tier === 1) {
      a = 0;
      if (first) b = -b;
    } else if (tier === 2) {
      a = -a;
    } else if (tier === 3) {
      if (pick(0,1)) a = -a;
      b = (Math.abs(a) + pick(1, 4)) * (first ? -Math.sign(a) : Math.sign(a));
    } else {
      if (pick(0,1)) a = -a;
      if (tier === 4 || pick(0,1)) b = -b;
    }
    result = first ? a + b : a - b;
    feedback = first
      ? 'Controleer het teken van het tweede getal. Een negatief getal optellen geeft een beweging naar links.'
      : 'Controleer het bewerkingsteken én het teken van het tweede getal. Een negatief getal aftrekken geeft een beweging naar rechts.';
    hints = ['Begin bij het eerste getal op een denkbeeldige getallenlijn.',
      'Optellen van een negatief getal gaat naar links. Een negatief getal aftrekken gaat naar rechts.',
      'Kijk of je nul passeert. Vul bij een leeg vak je antwoord in en reken de hele som na.'];
  }
  const op = product ? (first ? '×' : '÷') : (first ? '+' : '−');
  if (product && tier === 4) {
    const signA = pick(0,1) ? -a : a;
    const signB = pick(0,1) ? -b : b;
    const zero = first && pick(0,1) ? `${minus(signA)} × 0` : `0 ${op} ${operand(signB)}`;
    const other = first ? `${minus(signA)} × ${operand(signB)}` : `${minus(signA * signB)} ÷ ${operand(signB)}`;
    const nonzero = first ? signA * signB : signA;
    const zeroFirst = pick(0,1);
    const [left,right] = zeroFirst ? [zero,other] : [other,zero];
    return {
      prompt:`Bereken beide sommen. Som A is ${left}. Som B is ${right}.`,
      fields:['Uitkomst van som A','Uitkomst van som B'],expected:zeroFirst?[0,nonzero]:[nonzero,0],
      hints:[hints[0],hints[1],'Controleer welke rol nul in elke som heeft. Reken ook de andere som helemaal uit.'],
      feedback
    };
  }
  const missing = tier === 5;
  return {
    prompt:!product && tier === 2 && first ? `Het is ${minus(a)} °C. De temperatuur stijgt met ${b} °C. Wat is de nieuwe temperatuur?`
      : missing ? `Welk getal hoort in het lege vak? ${minus(a)} ${op} □ = ${minus(result)}.`
      : `Bereken ${minus(a)} ${op} ${operand(b)}.`,
    fields:[missing ? 'Ontbrekend getal' : 'Uitkomst'], expected:[missing ? b : result],
    hints, feedback
  };
}

export function generate({skillId, tier, variant, random}) {
  if (!definitions[skillId]?.[1].includes(variant) || !Number.isInteger(tier) || tier < 1 || tier > 5) {
    throw new Error('Ongeldige 4M-opgaveparameters');
  }
  const pick = random;
  switch (skillId) {
    case 'rk.g.010': return ordering(tier, variant, pick);
    case 'rk.g.013': return grouping(tier, variant, pick);
    case 'rk.g.044': return comparison(tier, variant, pick);
    case 'rk.g.045': return signed(tier, variant, pick, false);
    case 'rk.g.046': return signed(tier, variant, pick, true);
  }
}
