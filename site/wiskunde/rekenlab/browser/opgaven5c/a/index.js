// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const teken = n => n < 0 ? ' − ' + -n : ' + ' + n;
const lineair = (a, b) => `${a === 1 ? '' : a}x${b ? teken(b) : ''}`;
const antwoord = (variant, prompt, velden, oplossingen, hint, uitleg, visual) => ({
  prompt, velden, oplossingen, signalen: [variant], hints: [hint], uitleg, ...(visual ? { visual } : {}),
});
const veld = (label, hint) => getal('waarde', label, hint);
const opties = (label, keuzes, hint) => keuze('waarde', label, hint, keuzes);

const patronen = kandidaat('rk.b.033', ['getalrij', 'figuur', 'meerdere-regels'], (tier, variant, trek) => {
  const basis = trek(2, 6 + tier * 4);
  const stap = trek(2, 4 + tier);
  if (variant === 'getalrij') {
    const rij = [basis, basis + stap, basis + 2 * stap, basis + 3 * stap];
    const hint = 'Bereken het verschil tussen twee buren. Kijk of het verschil steeds hetzelfde is.';
    return antwoord(variant, `De rij heeft steeds dezelfde toename: ${rij.join(', ')}. Welk getal volgt?`,
      [veld('Volgende getal', hint)], { waarde: rij[3] + stap }, hint, `De toename is ${stap}. ${rij[3]} + ${stap} = ${rij[3] + stap}.`);
  }
  if (variant === 'figuur') {
    const nummer = trek(4, tier + 6);
    const hint = 'Tel hoeveel stippen er bij iedere figuur bijkomen. Gebruik het aantal overgangen vanaf figuur 1.';
    const aantal = basis + (nummer - 1) * stap;
    return antwoord(variant, `Elke volgende figuur krijgt hetzelfde aantal stippen erbij. Hoeveel stippen heeft figuur ${nummer}?`,
      [veld('Aantal stippen', hint)], { waarde: aantal }, hint, `${basis} + (${nummer} − 1) × ${stap} = ${aantal}.`,
      { soort: 'stippenpatroon', basis, stap });
  }
  const hint = 'Controleer of verschillende regels dezelfde eerste stap kunnen maken. De volgende stap kan dan toch verschillen.';
  const tweede = 2 * stap + trek(0, 1);
  const rij = [stap, tweede];
  return antwoord(variant, `De rij begint met ${rij.join(' en ')}. Kim telt steeds ${stap} op. Ilias verdubbelt steeds. Kan dit begin bij beide regels horen?`,
    [opties('Kunnen beide?', ['Ja', 'Nee'], hint)], { waarde: tweede === 2 * stap ? 'Ja' : 'Nee' }, hint,
    tweede !== 2 * stap ? `Beide regels zouden ${2 * stap} geven als tweede getal.` : `Beide regels geven ${2 * stap} na ${stap}. Daarna geeft optellen ${3 * stap} en verdubbelen ${4 * stap}.`);
});

const algoritme = kandidaat('rk.b.034', ['doorlopen', 'stopvoorwaarde', 'resultaat'], (tier, variant, trek, herzien) => {
  const start = trek(2, 8 + tier);
  const stap = trek(2, 5 + tier);
  const n = trek(2, tier + 4);
  if (herzien && tier >= 4) {
    const bijEven = 2 * stap + 1;
    const bijOneven = tier === 4 ? 1 : 2 * trek(1, 4) + 1;
    const grens = start + n * stap;
    const waarden = [start];
    while (waarden.at(-1) < grens) {
      const waarde = waarden.at(-1);
      waarden.push(waarde + (waarde % 2 === 0 ? bijEven : bijOneven));
    }
    const eind = waarden.at(-1);
    const opdracht = `Start met ${start}. Zolang de waarde kleiner is dan ${grens}, doe je dit: tel ${bijEven} op bij een even waarde en tel ${bijOneven} op bij een oneven waarde.`;
    const hint = 'Kijk bij elke nieuwe waarde opnieuw of die even of oneven is. Controleer vóór elke optelling of je al moet stoppen.';
    const uitleg = `Je krijgt ${waarden.join(' → ')}. Na ${waarden.length - 1} optellingen bereik of passeer je de grens.`;
    if (variant === 'doorlopen') return antwoord(variant, `${opdracht} Welke waarde geeft het stappenplan aan het eind?`,
      [veld('Eindwaarde', hint)], { waarde: eind }, hint, uitleg);
    if (variant === 'stopvoorwaarde') return antwoord(variant, `${opdracht} Hoe vaak wordt er opgeteld?`,
      [veld('Aantal optellingen', hint)], { waarde: waarden.length - 1 }, hint, uitleg);
    const uitkomst = trek(0, 1) ? eind : waarden.at(-2);
    return antwoord(variant, `${opdracht} Een leerling zegt dat de uitkomst ${uitkomst} is. Klopt dat?`,
      [opties('Klopt de uitkomst?', ['Ja', 'Nee'], hint)], { waarde: uitkomst === eind ? 'Ja' : 'Nee' }, hint, uitleg);
  }
  const grens = start + n * stap - trek(0, stap - 1);
  const eind = start + n * stap;
  const opdracht = `Start met ${start}. Zolang de waarde kleiner is dan ${grens}, tel je er ${stap} bij.`;
  const hint = 'Controleer de voorwaarde vóór iedere optelling. Stop zodra de waarde de grens bereikt of voorbijgaat.';
  if (variant === 'doorlopen') return antwoord(variant, `${opdracht} Welke waarde geeft het stappenplan aan het eind?`,
    [veld('Eindwaarde', hint)], { waarde: eind }, hint, `Je telt ${n} keer ${stap} op. De eerste waarde vanaf ${grens} is ${eind}.`);
  if (variant === 'stopvoorwaarde') return antwoord(variant, `${opdracht} Hoe vaak wordt er opgeteld?`,
    [veld('Aantal optellingen', hint)], { waarde: n }, hint, `Na ${n - 1} keer is de waarde ${eind - stap}, nog onder ${grens}. Na ${n} keer stopt het plan.`);
  const uitkomst = eind + (trek(0, 1) ? 0 : stap);
  return antwoord(variant, `${opdracht} Een leerling zegt dat de uitkomst ${uitkomst} is. Klopt dat?`,
    [opties('Klopt de uitkomst?', ['Ja', 'Nee'], hint)], { waarde: uitkomst === eind ? 'Ja' : 'Nee' }, hint,
    `De eerste waarde die minstens ${grens} is, is ${eind}. Daarna telt het plan niets meer op.`);
});

const vergelijkingen = kandidaat('rk.b.035', ['oplossen', 'balans', 'controleren'], (tier, variant, trek) => {
  const a = trek(2, tier + 5);
  const c = tier > 2 ? trek(1, a - 1) : 0;
  const x = trek(tier > 2 ? -tier - 2 : 1, 5 + tier);
  const b = trek(tier > 1 ? -5 : 2, tier + 9) || 1;
  const d = (a - c) * x + b;
  const vergelijking = `${lineair(a, b)} = ${c ? lineair(c, d) : d}`;
  if (variant === 'controleren') {
    const voorstel = x + (trek(0, 1) ? trek(1, 3) : 0);
    const hint = 'Vul de voorgestelde waarde in aan beide kanten. Vergelijk de twee uitkomsten.';
    return antwoord(variant, `Is x = ${voorstel} een oplossing van ${vergelijking}?`,
      [opties('Is dit de oplossing?', ['Ja', 'Nee'], hint)], { waarde: x === voorstel ? 'Ja' : 'Nee' }, hint,
      `Links krijg je ${a * voorstel + b}, rechts ${c * voorstel + d}.`);
  }
  if (variant === 'balans') {
    const eerste = b > 0 ? `Trek aan beide kanten ${b} af.` : `Tel aan beide kanten ${-b} op.`;
    const hint = 'Kies de bewerking die de losse term links opheft. Doe daar rechts exact hetzelfde mee.';
    return antwoord(variant, `Welke stap haalt de losse term links weg bij ${vergelijking} en houdt de vergelijking gelijkwaardig?`,
      [opties('Balansstap', shuffle([eerste, b > 0 ? `Tel aan beide kanten ${b} op.` : `Trek aan beide kanten ${-b} af.`,
        `Verander alleen links met ${Math.abs(b)}.`], trek), hint)], { waarde: eerste }, hint,
      `Na die stap blijft links ${a}x over. Rechts blijft ${c ? lineair(c, d - b) : d - b} over.`);
  }
  const hint = 'Breng de x-termen aan één kant en de losse getallen aan de andere kant. Deel door de coëfficiënt van x.';
  return antwoord(variant, `Los op: ${vergelijking}.`, [veld('Waarde van x', hint)], { waarde: x }, hint,
    `${a - c}x = ${d - b}. Delen door ${a - c} geeft x = ${x}.`);
});

const opstellen = kandidaat('rk.b.036', ['onbekende', 'vergelijking', 'opstellen'], (tier, variant, trek, herzien) => {
  const vast = trek(3, 10 + tier * 4);
  const per = trek(2, tier + 8);
  const aantal = trek(2, 5 + tier);
  const totaal = vast + per * aantal;
  const [context, eenheid] = [
    ['Een atelier rekent reserveringskosten en een bedrag per uur', 'uren'],
    ['Een verhuurder rekent startkosten en een bedrag per dag', 'dagen'],
    ['Een taxibus rekent een starttarief en een bedrag per kilometer', 'kilometers'],
  ][trek(0, 2)];
  const aantalBoekingen = herzien && tier >= 4 ? trek(2, 4) : 1;
  const extra = herzien && tier === 5 ? trek(2, 9) : 0;
  const vasteKosten = aantalBoekingen * vast + extra;
  const betaald = totaal + vasteKosten - vast;
  const boekingen = aantalBoekingen === 1 ? `De vaste kosten zijn € ${vast}`
    : `Er zijn ${aantalBoekingen} boekingen. De vaste kosten zijn € ${vast} per boeking`;
  const toeslag = extra ? ` Er is één extra toeslag van € ${extra} voor het totaal.` : '';
  const basis = `${context}. ${boekingen}, de variabele kosten € ${per} per eenheid.${toeslag} De klant betaalt € ${betaald}.`;
  const x = `Het aantal ${eenheid}${aantalBoekingen > 1 ? ' in totaal' : ''}`;
  const betekenissen = [x, 'Het bedrag per eenheid', 'Het vaste bedrag'];
  const hint = 'Kies voor x wat nog onbekend is. De totale prijs bestaat uit vaste kosten plus de kosten per eenheid keer x.';
  if (variant === 'onbekende') return antwoord(variant, `${basis} Wat stelt x in ${lineair(per, vasteKosten)} = ${betaald} voor?`,
    [opties('Betekenis van x', herzien ? shuffle(betekenissen, trek) : betekenissen, hint)],
    { waarde: x }, hint, `De bedragen zijn gegeven. Het aantal ${eenheid} zoek je nog.`);
  if (variant === 'opstellen') {
    return antwoord(variant, `${basis} Neem x als het aantal ${eenheid}${aantalBoekingen > 1 ? ' in totaal' : ''}. Vul jouw vergelijking in: … × x + … = … .`,
      [
        getal('factor', 'Getal vóór x', 'Gebruik het bedrag per eenheid.'),
        getal('vast', 'Getal na het plusteken', aantalBoekingen > 1 ? 'Tel de vaste kosten van alle boekingen en de eventuele toeslag bij elkaar.' : 'Gebruik het bedrag dat je altijd kwijt bent.'),
        getal('totaal', 'Getal na het gelijkteken', 'Gebruik alles wat de klant betaalt.'),
      ], { factor: per, vast: vasteKosten, totaal: betaald }, hint, `De vergelijking is ${lineair(per, vasteKosten)} = ${betaald}.`);
  }
  const juist = `${lineair(per, vasteKosten)} = ${betaald}`;
  const verwisseld = per === vasteKosten ? vasteKosten + 1 : vasteKosten;
  return antwoord(variant, `${basis} Neem x als het aantal ${eenheid}${aantalBoekingen > 1 ? ' in totaal' : ''}. Welke vergelijking past?`,
    [opties('Vergelijking', shuffle([juist, `${lineair(verwisseld, per)} = ${betaald}`, `${lineair(per, vasteKosten)} = ${betaald + vasteKosten}`], trek), hint)],
    { waarde: juist }, hint, `De variabele kosten zijn ${per}x. Tel ${vasteKosten} op en stel de som gelijk aan ${betaald}.`);
});

export const kandidaten = [patronen, algoritme, vergelijkingen, opstellen];
