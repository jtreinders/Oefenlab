// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table, shuffle } from '../../gegevens4q/gegevens.js';

const toon = n => String(n).replace('.', ',');
const grafiek = (xLabel, yLabel, reeksen) => ({
  soort: 'reeksgrafiek', xLabel, yLabel,
  reeksen: reeksen.map(([naam, rijen]) => ({ naam, punten: rijen.map(([x, y]) => ({ x, y })) })),
});
const tabellen = (...tafels) => ({ soort: 'tabellen', tafels });
const punten = (f, n = 6, start = 0) => Array.from({ length: n }, (_, i) => [start + i, f(start + i)]);
const keuzeVeld = (label, opties, hint) => keuze('waarde', label, hint, opties);
const getalVeld = (label, hint) => getal('waarde', label, hint);
const antwoord = (variant, prompt, veld, waarde, hint, uitleg, visual) => ({
  prompt, velden: [veld], oplossingen: { waarde }, signalen: [variant],
  hints: [hint], uitleg, ...(visual ? { visual } : {}),
});

const representaties = kandidaat('rk.b.014', ['tabel-grafiek', 'formule-tekst', 'domein'], (tier, variant, trek, herzien) => {
  const start = trek(2, 4 + tier * 4);
  const stap = trek(2, 4 + tier);
  if (variant === 'tabel-grafiek') {
    const goed = punten(x => start + stap * x);
    const opties = shuffle([goed, punten(x => start + (stap + 1) * x), punten(x => start + 1 + stap * x)], trek);
    const namen = ['A', 'B', 'C'];
    const hint = 'Zoek bij twee x-waarden de y-waarde in de grafiek. Vergelijk met de tabellen.';
    return antwoord(variant, 'Welke tabel past bij de grafiek? Controleer meer dan één rij.',
      keuzeVeld('Tabel', namen, hint), namen[opties.indexOf(goed)], hint,
      `Bij x = 0 lees je y = ${start}. Een stap verder stijgt y met ${stap}.`,
      { ...grafiek('x', 'y', [['', goed]]), tafels: opties.map((rijen, i) => table('Tabel ' + namen[i], ['x', 'y'], rijen)) });
  }
  if (variant === 'formule-tekst') {
    const juist = `K = ${start} + ${stap} × t`;
    const opties = shuffle([juist, `K = ${stap} + ${start + 1} × t`, `K = ${stap} × t`], trek);
    const hint = 'Vul t = 0 in. Het startbedrag moet overblijven. Kijk daarna wat één extra uur kost.';
    return antwoord(variant, `Een atelier kost € ${start} om te reserveren en € ${stap} per uur. K is de totale prijs in euro en t is het aantal uren. Welke formule hoort erbij?`,
      keuzeVeld('Formule', opties, hint), juist, hint, `Je betaalt altijd € ${start} en voegt € ${stap} toe per uur.`);
  }
  const dozen = trek(3, 10 + tier);
  const stuk = trek(2, 7 + tier);
  const maxDozenVervoer = herzien && tier >= 4 ? trek(2, dozen - 1) : dozen;
  const maxGlazen = maxDozenVervoer * stuk + (herzien && tier === 5 ? trek(1, stuk - 1) : 0);
  const beperkt = maxDozenVervoer < dozen;
  const juist = `Hele aantallen van 0 tot en met ${maxDozenVervoer}`;
  const hint = beperkt ? 'Deel de capaciteit door het aantal glazen per doos. Tel alleen volle dozen die helemaal passen.'
    : 'Een aantal volle dozen is een geheel getal. Er zijn maar zoveel dozen beschikbaar.';
  const opties = [juist, 'Elk getal vanaf 0', `Hele aantallen van 0 tot en met ${beperkt ? dozen : dozen * stuk}`];
  const grens = beperkt ? ` Er kunnen per rit maximaal ${maxGlazen} glazen mee.` : '';
  return antwoord(variant, `Een magazijn heeft ${dozen} volle dozen met elk ${stuk} glazen.${grens} Voor d meegenomen dozen geeft G = ${stuk} × d het aantal glazen. Welke waarden voor d passen bij ${beperkt ? 'één rit' : 'het magazijn'}?`,
    keuzeVeld('Mogelijke waarden', herzien ? shuffle(opties, trek) : opties, hint), juist, hint,
    beperkt ? `${maxDozenVervoer} volle dozen passen in één rit. Een extra doos past niet, ook als er nog ruimte blijft voor enkele glazen.`
      : `d telt dozen. Het mag van 0 tot en met ${dozen} lopen, in hele stappen.`);
});

const vergelijken = kandidaat('rk.b.015', ['snijpunt', 'voor-en-na'], (tier, variant, trek, herzien) => {
  const snijpunt = trek(2, tier + 4);
  const start = trek(2, tier * 4 + 8);
  const stap = trek(1, tier + 3);
  const verschil = trek(1, tier + 2);
  const a = punten(x => start + (stap + verschil) * x, snijpunt + 3);
  const b = punten(x => start + verschil * snijpunt + stap * x, snijpunt + 3);
  const visual = grafiek('Tijd (uur)', 'Kosten (euro)', [['A', a], ['B', b]]);
  const hint = 'De lijnen snijden waar de kosten gelijk zijn. Vergelijk links en rechts van dat punt de hoogtes van de lijnen.';
  if (variant === 'snijpunt') {
    if (herzien && tier >= 4) {
      const prijs = a[snijpunt][1];
      const aanwijzing = 'Lees bij het snijpunt eerst de tijd op de horizontale as. Lees daarna de prijs op de verticale as.';
      return {
        prompt: 'Na hoeveel uur kosten de twee tarieven evenveel? Hoeveel betaal je dan bij elk tarief?',
        velden: [getal('tijd', 'Tijd in uren', aanwijzing), getal('kosten', 'Prijs in euro', aanwijzing)],
        oplossingen: {tijd: snijpunt, kosten: prijs}, hints: [aanwijzing], signalen: [variant],
        uitleg: `Het snijpunt ligt bij ${snijpunt} uur en € ${prijs}.`, visual,
      };
    }
    return antwoord(variant, 'Na hoeveel uur kosten de twee tarieven evenveel?',
      getalVeld('Tijd in uren', hint), snijpunt, hint, `Bij ${snijpunt} uur kruisen de lijnen.`, visual);
  }
  const eerder = trek(0, 1) === 1;
  if (herzien && tier === 5) {
    const tijd = eerder ? trek(0, snijpunt - 1) : trek(snijpunt + 1, snijpunt + 2);
    const [prijsA, prijsB] = [a[tijd][1], b[tijd][1]];
    const aanwijzing = 'Lees bij dezelfde tijd beide prijzen af. Trek de laagste prijs van de hoogste af.';
    return {
      prompt: `Welk tarief is bij ${tijd} uur het goedkoopst? Hoeveel euro scheelt dat?`,
      velden: [keuze('tarief', 'Laagste prijs', aanwijzing, ['A', 'B']), getal('verschil', 'Prijsverschil in euro', aanwijzing)],
      oplossingen: {tarief: prijsA < prijsB ? 'A' : 'B', verschil: Math.abs(prijsA - prijsB)},
      hints: [aanwijzing], signalen: [variant],
      uitleg: `Tarief A kost € ${prijsA} en tarief B kost € ${prijsB}. Het verschil is € ${Math.abs(prijsA - prijsB)}.`,
      visual,
    };
  }
  return antwoord(variant, `Welk tarief is goedkoper ${eerder ? 'vóór' : 'na'} het snijpunt, binnen het getoonde interval?`,
    keuzeVeld('Goedkoper tarief', ['A', 'B', 'Even duur'], hint), eerder ? 'A' : 'B', hint,
    `De lijn van ${eerder ? 'A' : 'B'} ligt daar lager.`, visual);
});

const exponentieel = kandidaat('rk.b.016', ['factor', 'beginwaarde', 'herhaalde-factor'], (tier, variant, trek) => {
  const factor = [0.5, 2, 3, 1.5][trek(0, tier > 2 ? 3 : 2)];
  const n = trek(2, tier < 3 ? 3 : 4);
  const start = 16 * trek(2, tier + 6);
  const richting = factor < 1 ? 'neemt af' : 'groeit';
  const eenheid = factor === 3 ? 'kiemplantjes' : 'milligram kleurstof';
  const hint = 'Bij elke stap vermenigvuldig je met dezelfde factor. Bij terugrekenen deel je door die factor.';
  if (variant === 'factor') {
    const visual = tabellen(table('Metingen', ['Dag', 'Hoeveelheid (' + eenheid + ')'],
      punten(t => toon(start * factor ** t), n + 1)));
    return antwoord(variant, `De hoeveelheid ${richting} met een vaste factor per dag. Wat is de factor?`,
      getalVeld('Groeifactor per dag', 'Deel een waarde door de waarde van de dag ervoor.'), factor, hint,
      `${toon(start * factor)} ÷ ${start} = ${toon(factor)}.`, visual);
  }
  if (variant === 'beginwaarde') {
    return antwoord(variant, `De hoeveelheid ${richting} per dag met factor ${toon(factor)}. Na ${n} dagen is er ${toon(start * factor ** n)} ${eenheid}. Hoeveel was er bij de start?`,
      getalVeld('Hoeveelheid bij de start (' + eenheid + ')', hint), start, hint,
      `Deel ${toon(start * factor ** n)} precies ${n} keer door ${toon(factor)}. Je komt uit op ${start}.`);
  }
  const waarde = start * factor ** n;
  return antwoord(variant, `Er is eerst ${start} ${eenheid}. De hoeveelheid ${richting} per dag met factor ${toon(factor)}. Hoeveel is er na ${n} dagen?`,
    getalVeld('Hoeveelheid (' + eenheid + ')', hint), waarde, hint, `${start} × ${toon(factor)}^${n} = ${toon(waarde)}.`);
});

const machtWortel = kandidaat('rk.b.017', ['kwadraat', 'derde-macht', 'wortel'], (tier, variant, trek) => {
  const factor = trek(1, tier + 3);
  const wortel = variant === 'wortel';
  const macht = variant === 'derde-macht' ? 3 : 2;
  const formule = wortel ? `y = ${factor} × √x` : `y = ${factor} × x${macht === 2 ? '²' : '³'}`;
  const k = trek(2, tier + 5);
  const x = wortel ? k ** 2 : k;
  const y = factor * (wortel ? k : k ** macht);
  const hint = wortel ? 'Neem eerst de vierkantswortel van x. Vermenigvuldig pas daarna met de factor.'
    : `Bereken eerst de ${macht === 2 ? 'tweede' : 'derde'} macht van x. Vermenigvuldig daarna met de factor.`;
  if (tier > 2 && trek(0, 1) === 1) {
    const rijen = punten(i => factor * i ** macht, 5).map(([i, y]) => wortel ? [i ** 2, factor * i] : [i, y]);
    const juist = wortel ? 'Wortelverband' : macht === 2 ? 'Kwadratisch verband' : 'Derde-machtsverband';
    return antwoord(variant, 'Welk type verband past bij de getoonde tabel en de bijbehorende grafiek?',
      keuzeVeld('Verband', ['Kwadratisch verband', 'Derde-machtsverband', 'Wortelverband', 'Lineair verband'], 'Vergelijk de punten bij x = 1 en x = 4.'), juist,
      'Wat gebeurt er met y als je x verviervoudigt vanaf 1?',
      `De waarden volgen ${formule}.`, { ...grafiek('x', 'y', [['', rijen]]), tafels: [table('Waarden', ['x', 'y'], rijen)] });
  }
  return antwoord(variant, `Gebruik ${formule}. Welke y hoort bij x = ${x}?`,
    getalVeld('y-waarde', hint), y, hint, `Na invullen krijg je y = ${y}.`);
});

const omgekeerd = kandidaat('rk.b.018', ['product', 'ontbrekende-waarde', 'domein'], (tier, variant, trek, herzien) => {
  const schaal = trek(2, 6 + tier * 3);
  const x = [1, 2, 3, 4, 6, 8, 12][trek(0, tier + 1)];
  const vast = 24 * schaal;
  const hint = 'Bij een omgekeerd evenredig verband blijft het product van x en y gelijk.';
  if (variant === 'domein') {
    const keuzes = ['Delen door nul kan niet.', 'De uitkomst is dan nul meter.', 'De teller moet dan negatief zijn.'];
    if (herzien && tier >= 4) {
      const waarde = tier === 5 ? '-2' : '2,5';
      const reden = tier === 5 ? 'Een aantal mensen kan niet negatief zijn.' : 'Een aantal mensen moet een geheel getal zijn.';
      return antwoord(variant, `Een ploeg verdeelt ${vast} meter werk gelijk over x mensen. Elke persoon doet ${vast} ÷ x meter. Waarom past x = ${waarde} niet bij deze situatie, ook al kan de rekenmachine de deling uitvoeren?`,
        keuzeVeld('Reden', shuffle([reden, ...keuzes.slice(0, 2)], trek), 'Bedenk wat x in deze situatie telt.'),
        reden, 'x telt het aantal mensen in de ploeg.', reden);
    }
    return antwoord(variant, `Een ploeg verdeelt ${vast} meter werk gelijk over x mensen. Elke persoon doet ${vast} ÷ x meter. Waarom past x = 0 niet in dit verband?`,
      keuzeVeld('Reden', herzien ? shuffle(keuzes, trek) : keuzes, 'Denk aan wat x in de breuk voorstelt.'),
      'Delen door nul kan niet.', hint, 'Er is niemand om het werk onder te verdelen. In de formule zou je door nul delen.');
  }
  const visual = tabellen(table('Omgekeerd evenredig', ['x', 'y'], [
    [2, vast / 2], [4, vast / 4], ...(variant === 'ontbrekende-waarde' && ![2, 4].includes(x) ? [[x, '?']] : []),
  ]));
  const product = variant === 'product';
  const gevraagd = [2, 4].includes(x) ? 6 : x;
  return antwoord(variant, product ? 'Welk product van x en y blijft gelijk?' : `Bereken y bij x = ${gevraagd}.`,
    getalVeld(product ? 'Vast product' : 'y-waarde', hint), product ? vast : vast / gevraagd,
    hint, product ? `2 × ${vast / 2} = ${vast}.` : `${vast} ÷ ${gevraagd} = ${vast / gevraagd}.`,
    product || ![2, 4].includes(x) ? visual : tabellen(table('Omgekeerd evenredig', ['x', 'y'], [[2, vast / 2], [4, vast / 4], [6, '?']])));
});

const periodiek = kandidaat('rk.b.019', ['periode', 'voorspellen', 'amplitude'], (tier, variant, trek, herzien) => {
  const stap = trek(1, tier + 2);
  const middellijn = trek(5, 8 + tier * 3);
  const amplitude = trek(2, Math.min(middellijn, tier + 5));
  const patroon = [middellijn - amplitude, middellijn, middellijn + amplitude, middellijn];
  const rijen = punten(i => patroon[i % 4], 9).map(([x, y]) => [x * stap, y]);
  const visual = grafiek('Tijd (s)', 'Hoogte (dm)', [['', rijen]]);
  const volgende = trek(1, 4);
  if (herzien && tier >= 4 && variant === 'amplitude') {
    const hoog = Math.max(...patroon), laag = Math.min(...patroon);
    const hint = 'Zoek de hoogste en de laagste waarde. Het midden ligt er precies tussen. De amplitude is de afstand van het midden tot de top.';
    return {
      prompt: 'Bereken eerst de hoogte van de middellijn en daarna de amplitude.',
      velden: [getal('midden', 'Hoogte van de middellijn in dm', hint), getal('amplitude', 'Amplitude in dm', hint)],
      oplossingen: {midden: middellijn, amplitude}, hints: [hint], signalen: [variant],
      uitleg: `(${hoog} + ${laag}) ÷ 2 = ${middellijn} dm. De amplitude is ${hoog} − ${middellijn} = ${amplitude} dm.`,
      visual,
    };
  }
  const sprong = herzien && tier >= 4 ? 4 * (tier - 2) : 0;
  const voorspeltijd = (8 + volgende + sprong) * stap;
  const opgaven = {
    periode: ['Hoeveel seconden duurt één volledige herhaling?', 'Periode in seconden', 4 * stap, 'Vergelijk twee opeenvolgende toppen of twee opeenvolgende dalen.'],
    voorspellen: [`De beweging gaat op dezelfde manier verder. Welke hoogte hoort bij t = ${voorspeltijd} seconden?`, 'Hoogte in dm', patroon[volgende % 4], sprong ? 'Trek hele perioden van de gegeven tijd af tot je bij een tijd in de grafiek uitkomt.' : 'Ga één periode terug om een getoond tijdstip met dezelfde hoogte te vinden.'],
    amplitude: ['Hoe groot is de uitslag van de middellijn tot een top? Dat heet de amplitude.', 'Amplitude in dm', amplitude, 'Neem de helft van het verschil tussen de hoogste en de laagste waarde.'],
  };
  const [prompt, label, waarde, hint] = opgaven[variant];
  return antwoord(variant, prompt, getalVeld(label, hint), waarde, hint,
    variant === 'periode' ? `De top bij ${2 * stap} s herhaalt zich bij ${6 * stap} s. Dat is ${4 * stap} s later.`
      : variant === 'amplitude' ? `(${middellijn + amplitude} − ${middellijn - amplitude}) ÷ 2 = ${amplitude} dm.`
        : `De hoogte herhaalt zich elke ${4 * stap} s. Op hetzelfde punt van de vorige herhaling lees je ${waarde} dm af.`, visual);
});

export const kandidaten = [representaties, vergelijken, exponentieel, machtWortel, omgekeerd, periodiek];
