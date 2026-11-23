// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {field, list, shuffle, table} from './gegevens.js';

export const meta = {
  id: 'rk.b.021',
  label: 'Een staafdiagram lezen en maken',
  variants: ['lezen', 'maken'],
  tiers: [
    'Een hoogte aflezen of één staaf aanvullen',
    'Staven vergelijken of twee staven instellen, ook bij nul',
    'Een schaal kiezen of alle staven vanuit een tabel instellen',
    'De nulbasis beoordelen of gegevens uit één tabelkolom overbrengen',
    'Een schaallabel herstellen of ongesorteerde gegevens als staven weergeven',
  ],
};

export function make(tier, variant, random) {
  const makeBars = variant === 'maken';
  const labels = shuffle(['Rood', 'Groen', 'Blauw', 'Geel'], random).slice(0, tier >= 3 ? 4 : 3);
  const step = [1, 2, 5, 10, 25][tier - 1];
  const levels = tier === 5 ? [2, 3, 4, 5] : tier === 4 ? [2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6];
  const heights = shuffle(levels, random).slice(0, labels.length).map(value => value * step);
  if (tier === 2) heights[makeBars ? 1 : 2] = 0;
  // De eerste staaf toont bij aanvullen ook de bovengrens, zonder invoer voor te vullen.
  if (tier === 1 && makeBars) heights[0] = step * 6;
  const max = 6 * step;
  const ticks = Array.from({length: 7}, (_, i) => i * step);
  const bars = labels.map((label, i) => ({label, value: heights[i]}));
  const chart = (caption, displayedBars, min = 0, axisLabels = ticks) => ({
    kind: 'bars', caption, categoryLabel: 'Kleur', valueLabel: 'Aantal',
    min, max, step, ticks: axisLabels, bars: displayedBars,
  });
  const fields = [];
  const visuals = [];
  const num = (id, label, value, feedback) => fields.push(field(id, label, value, feedback));
  let prompt;
  let explanation;
  let nextCount = null;
  const signals = [makeBars ? (tier >= 3 ? 'construeren' : 'aanvullen') : 'aflezen'];
  const [a, b, c] = labels;
  const rounding = 'Volg de bovenkant van de staaf naar de getallen op de verticale as.';
  const hints = makeBars ? [
    'Lees welke gegevens bij deze opdracht horen.',
    'Zoek per kleur het aantal. Kijk hoeveel één stap langs de verticale as waard is.',
    'Stel elke gevraagde staaf in. Vul ook 0 in als bij een kleur geen waarnemingen staan.',
  ] : [
    'Lees de kleur bij de gevraagde staaf.',
    'Kijk wat de afstand tussen twee roosterlijnen betekent.',
    'Volg de bovenkant van de staaf naar de as. Controleer ook wat de onderste lijn voorstelt.',
  ];
  if (makeBars) {
    const start = tier === 1 ? 1 : tier === 2 ? 1 : 0;
    const end = tier === 1 ? 2 : labels.length;
    const editableBars = bars.map((bar, i) => {
      if (i < start || i >= end) return bar;
      const id = `staaf${i}`;
      fields.push(field(id, `Hoogte van ${bar.label}`, bar.value,
        'Gebruik het aantal voor deze kleur. Lees de verticale as vanaf nul.', 'bar'));
      return {label: bar.label, field: id};
    });
    if (tier === 5) {
      visuals.push(list('Verkochte petten', shuffle(labels.flatMap((label, i) => Array(heights[i] / step).fill(label)), random)));
      prompt = `Elke kleur in de lijst staat voor een doos van ${step} petten. Maak het staafdiagram van het aantal petten per kleur.`;
    } else {
      visuals.push(table('Getelde kleuren', ['Kleur', ...(tier === 4 ? ['Ochtend'] : []), tier === 4 ? 'Middag' : 'Aantal'],
        labels.map((label, i) => [label, ...(tier === 4 ? [heights[i] + random(1, step)] : []), heights[i]])));
      prompt = tier === 4 ? 'Maak het staafdiagram van de middagtelling.'
        : tier === 1 ? `Vul het staafdiagram aan. Stel de hoogte van ${b} in.`
          : 'Vul het staafdiagram aan. Stel alle ontbrekende staven in.';
    }
    visuals.push(chart('Aantal per kleur', editableBars));
    explanation = `De gevraagde staven zijn ${bars.slice(start, end).map(bar => `${bar.label} ${bar.value}`).join(', ')}.`;
  } else if (tier === 4) {
    const min = step;
    const zeroFirst = random(0, 1) === 1;
    const correct = zeroFirst ? 'A' : 'B';
    const cut = zeroFirst ? 'B' : 'A';
    const correctChart = chart(`Diagram ${correct}`, bars);
    const cutChart = chart(`Diagram ${cut}`, bars, min, ticks.slice(1));
    visuals.push(...(zeroFirst ? [correctChart, cutChart] : [cutChart, correctChart]));
    prompt = `Beide diagrammen tonen dezelfde telling. Lees ${a} af in diagram A. Kies welk diagram de verhouding tussen de aantallen met staaflengtes weergeeft.`;
    num('hoogte', `Aantal bij ${a} in diagram A`, heights[0], rounding);
    fields.push(field('basis', 'Geschikt diagram', correct.toLowerCase(),
      'Een staaf moet bij 0 beginnen. Als de onderkant hoger ligt, lijkt de verhouding tussen de lengtes anders.', 'choice',
      [['a', 'Diagram A'], ['b', 'Diagram B']]));
    signals.push('nulbasis');
    hints[2] = 'Vergelijk de onderste roosterlijnen. Een staaflengte vanaf nul werkt als maat voor het hele aantal.';
    explanation = `${a} staat op ${heights[0]}. Diagram ${correct} begint bij 0. Diagram ${cut} laat het onderste deel weg, waardoor de verhouding tussen de lengtes verandert.`;
  } else if (tier === 5) {
    const incorrect = [...ticks];
    const index = heights[0] / step;
    incorrect[index] += random(1, step - 1);
    visuals.push(chart('Aantal per kleur', bars, 0, incorrect));
    prompt = `Eén getal op de verticale as klopt niet. Het foute getal staat bij de bovenkant van ${a}. Vul de juiste waarde op die plek in. Lees daarna ${b} af.`;
    num('correctie', `Juiste aswaarde bij ${a}`, heights[0], 'Gebruik de gelijke stappen vanaf nul. Eén getal past niet bij de andere getallen.');
    num('hoogte', `Aantal bij ${b}`, heights[1], rounding);
    signals.push('schaalfout');
    hints[2] = 'Tel vanaf nul tot de bovenkant van de gevraagde staaf. Gebruik de stap die op de rest van de as terugkomt.';
    explanation = `De schaal gaat met stappen van ${step}. Bij ${a} hoort ${heights[0]} en bij ${b} hoort ${heights[1]}.`;
  } else {
    visuals.push(chart('Aantal per kleur', bars));
    prompt = `Lees het aantal bij ${a} af.`;
    num('hoogte', `Aantal bij ${a}`, heights[0], rounding);
    explanation = `De staaf van ${a} eindigt bij ${heights[0]}.`;
    if (tier === 2) {
      prompt += ` Hoe groot is het verschil tussen ${a} en ${b}? Lees ook ${c} af.`;
      num('verschil', 'Verschil in aantal', Math.abs(heights[0] - heights[1]), 'Lees beide staven en trek het kleinste aantal af van het grootste.');
      num('nulstaaf', `Aantal bij ${c}`, heights[2], 'Een staaf op de nulbasis geeft aantal 0.');
      explanation += ` Bij ${b} hoort ${heights[1]}. Het verschil is ${Math.abs(heights[0] - heights[1])}. Bij ${c} hoort 0.`;
    }
    if (tier === 3) {
      nextCount = heights.map(height => height + step * random(2, 3));
      const largest = Math.max(...nextCount);
      const ceiling = largest + step;
      visuals.push(table('Nieuwe telling', ['Kleur', 'Aantal'], labels.map((label, i) => [label, nextCount[i]])));
      const choices = shuffle([
        ['nul', `Van 0 tot ${ceiling}, stappen van ${step}`],
        ['kort', `Van 0 tot ${largest - step}, stappen van ${step}`],
        ['hoog', `Van ${step} tot ${ceiling}, stappen van ${step}`],
      ], random);
      prompt += ' Kies ook een schaal voor een staafdiagram van de nieuwe telling in de tabel.';
      fields.push(field('schaal', 'Passende schaal', 'nul', 'Begin bij nul en zorg dat de hoogste staaf past.', 'choice', choices));
      signals.push('schaalkeuze');
      hints[2] = 'Gebruik voor de nieuwe schaal de grootste waarde uit de tabel. Let ook op het begin van de as.';
      explanation += ` De grootste nieuwe telling is ${largest}. Op een schaal van 0 tot ${ceiling} passen alle aantallen.`;
    }
  }
  return {
    prompt, visuals, fields, hints, explanation, signals,
    instruction: makeBars
      ? 'Tik op een roosterlijn of vul de hoogte in bij de juiste kleur. Met de pijltjestoetsen kun je een ingevulde hoogte aanpassen.'
      : 'Vul de gevraagde hele getallen in en kies waar nodig een optie.',
    content: [step, labels.map((label, i) => [label, heights[i]]).sort(), tier === 5 && !makeBars ? visuals[0].ticks : tier === 4 && !makeBars ? visuals[0].min : null, nextCount],
  };
}
