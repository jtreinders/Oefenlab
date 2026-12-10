// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table, shuffle } from '../../gegevens4q/gegevens.js';

const toon = n => String(n).replace('.', ',');
const euro = n => '€ ' + toon((n / 100).toFixed(2));
const antwoord = (variant, prompt, veld, waarde, hint, uitleg, visual) => ({
  prompt, velden: [veld], oplossingen: { [veld.id]: waarde },
  signalen: [variant], hints: [hint], uitleg, ...(visual ? { visual } : {}),
});

const temperatuur = kandidaat('rk.m.009', ['aflezen', 'verschil', 'eindstand'], (tier, variant, trek) => {
  const stap = [1, 1, 2, 2, 5][tier - 1];
  const onder = tier === 1 ? 0 : -5 * stap;
  const streep = trek(1, 9);
  const stand = onder + streep * stap;
  if (variant === 'aflezen') {
    const hint = 'Bepaal eerst hoeveel graden één streepje voorstelt. Tel vanaf een streep met een getal.';
    return antwoord(variant, 'Lees de temperatuur af bij de bovenkant van de blauwe vloeistof.',
      getal('waarde', 'Temperatuur in °C', 'Tel de stapjes vanaf het onderste getal en let op het teken.'),
      stand, hint, `${onder} + ${streep} × ${stap} = ${stand} °C.`,
      { soort: 'thermometer', onder, stap, streep });
  }

  const begin = tier === 1 ? trek(5, 15) : stand;
  const richting = trek(0, 1) ? 1 : -1;
  const verschil = trek(2, 4 + 3 * tier);
  const eind = tier === 1 && richting < 0 ? Math.max(0, begin - verschil) : begin + richting * verschil;
  const werkelijkeVerandering = Math.abs(eind - begin);
  const stijgt = eind > begin;
  const context = ['in de kas', 'bij de ijsbaan', 'op het sportveld', 'in de koelruimte'][trek(0, 3)];
  if (variant === 'verschil') {
    return antwoord(variant, `De temperatuur ${context} gaat van ${begin} °C naar ${eind} °C. Hoe groot is het temperatuurverschil?`,
      getal('waarde', 'Verschil in °C', 'Een verschil is een afstand. Trek de laagste temperatuur af van de hoogste.'),
      werkelijkeVerandering, 'Denk aan de afstand tussen beide temperaturen op een getallenlijn.',
      `${Math.max(begin, eind)} − (${Math.min(begin, eind)}) = ${werkelijkeVerandering} °C.`);
  }
  return antwoord(variant, `Het is ${begin} °C ${context}. Daarna ${stijgt ? 'stijgt' : 'daalt'} de temperatuur met ${werkelijkeVerandering} °C. Hoe warm is het dan?`,
    getal('waarde', 'Eindtemperatuur in °C', stijgt ? 'Een stijging tel je bij de beginstand op.' : 'Een daling trek je van de beginstand af.'),
    eind, 'Start bij de gegeven temperatuur. Beweeg bij een stijging omhoog en bij een daling omlaag.',
    `${begin} ${stijgt ? '+' : '−'} ${werkelijkeVerandering} = ${eind} °C.`);
});

const afmetingen = kandidaat('rk.m.015', ['omtrek', 'oppervlakte', 'haalbaarheid'], (tier, variant, trek) => {
  const schaal = tier >= 4 ? 2 : 1;
  const bekend = trek(2, tier + 6) / schaal;
  const ontbreekt = trek(3, 2 * tier + 5) / schaal;
  const isOmtrek = variant === 'omtrek' || (variant === 'haalbaarheid' && trek(0, 1) === 0);
  const maat = isOmtrek ? 'omtrek' : 'oppervlakte';
  const eenheid = isOmtrek ? 'cm' : 'cm²';
  const totaal = isOmtrek ? 2 * (bekend + ontbreekt) : bekend * ontbreekt;
  const hint = isOmtrek ? 'De halve omtrek is één lengte plus één breedte.'
    : 'De oppervlakte is lengte maal breedte. Reken terug met een deling.';
  const rekensom = isOmtrek ? `${toon(totaal)} ÷ 2 − ${toon(bekend)}` : `${toon(totaal)} ÷ ${toon(bekend)}`;
  const gegevens = `Een rechthoek is ${toon(bekend)} cm breed en heeft een ${maat} van ${toon(totaal)} ${eenheid}.`;
  if (variant === 'haalbaarheid') {
    const klopt = trek(0, 1) === 1;
    const voorstel = ontbreekt + (klopt ? 0 : trek(1, 3) / schaal);
    return antwoord(variant, `${gegevens} Kan de rechthoek ${toon(voorstel)} cm lang zijn?`,
      keuze('waarde', 'Kan de lengte kloppen?', 'Vul de lengte en breedte in de formule in en vergelijk met de gegeven maat.', ['Ja', 'Nee']),
      klopt ? 'Ja' : 'Nee', hint, `De lengte moet ${rekensom} = ${toon(ontbreekt)} cm zijn.`);
  }
  return antwoord(variant, `${gegevens} Hoe lang is de rechthoek?`,
    getal('waarde', 'Lengte in cm', hint), ontbreekt, hint, `${rekensom} = ${toon(ontbreekt)} cm.`);
});

const vergelijken = kandidaat('rk.m.016', ['gelijke-omtrek', 'gelijke-oppervlakte', 'tegenvoorbeeld'], (tier, variant, trek, herzien) => {
  const gelijkOppervlak = variant === 'gelijke-oppervlakte' || (variant === 'tegenvoorbeeld' && trek(0, 1) === 1);
  const a = trek(2, tier + 4);
  const b = gelijkOppervlak ? 2 * (a + trek(1, tier + 2)) : a + 2 + trek(1, tier + 2);
  const [c, d] = gelijkOppervlak ? [2 * a, b / 2] : [a + 1, b - 1];
  const paren = shuffle([[a, b], [c, d]], trek);
  const omschrijf = ([breedte, lengte]) => `${breedte} cm bij ${lengte} cm`;
  const resultaat = ([w, l]) => gelijkOppervlak ? 2 * (w + l) : w * l;
  const [eerste, tweede] = paren.map(resultaat);
  const maat = gelijkOppervlak ? 'omtrek' : 'oppervlakte';
  const gelijk = gelijkOppervlak ? 'oppervlakte' : 'omtrek';
  const eenheid = gelijkOppervlak ? 'cm' : 'cm²';
  const gegevens = `Rechthoek A is ${omschrijf(paren[0])}. Rechthoek B is ${omschrijf(paren[1])}.`;
  const hint = gelijkOppervlak ? 'Tel per rechthoek alle vier de zijden op.' : 'Vermenigvuldig per rechthoek de lengte met de breedte.';
  const uitleg = `De ${maat} van A is ${eerste} ${eenheid} en die van B is ${tweede} ${eenheid}.`;
  if (variant === 'tegenvoorbeeld') {
    const opties = [`Hun ${maat} is gelijk.`, `Hun ${maat} verschilt.`, `Hun ${maat} is alleen bij A te berekenen.`];
    return antwoord(variant, `${gegevens} Ze hebben dezelfde ${gelijk}. Welke conclusie klopt?`,
      keuze('waarde', 'Conclusie', hint, herzien ? shuffle(opties, trek) : opties), opties[1], hint, uitleg);
  }
  return antwoord(variant, `${gegevens} Ze hebben dezelfde ${gelijk}. Welke heeft de grootste ${maat}?`,
    keuze('waarde', 'Rechthoek', hint, ['A', 'B', 'Beide zijn gelijk']), eerste > tweede ? 'A' : 'B', hint, uitleg);
});

const buitenoppervlak = kandidaat('rk.m.019', ['uitslag', 'contactvlak'], (tier, variant, trek) => {
  const b = trek(2, 4 + tier);
  const l = b + trek(tier === 1 ? 0 : 1, tier === 1 ? 2 : 4);
  const h = tier < 3 ? b : trek(2, 4 + tier);
  const basis = 2 * (l * b + l * h + b * h);
  if (variant === 'uitslag') {
    const hint = 'Vermenigvuldig per vlak de twee zijden. Tel de zes oppervlakten op.';
    return antwoord(variant, `Bekijk de uitslag van een gesloten balk van ${l} cm bij ${b} cm bij ${h} cm. Bereken het buitenoppervlak.`,
      getal('waarde', 'Buitenoppervlak in cm²', 'Van elk paar afmetingen zijn er twee vlakken.', {
        fouten: { [l * b * h]: 'Lengte × breedte × hoogte geeft inhoud. Tel hier de oppervlakten van de wanden op.' },
      }), basis, hint, `2 × (${l} × ${b} + ${l} × ${h} + ${b} × ${h}) = ${basis} cm².`,
      { soort: 'balkuitslag', l, b, h });
  }

  const bovenBreedte = tier < 3 ? b : trek(1, b - 1);
  const bovenLengte = tier < 3 ? l : trek(1, l - 1);
  const bovenHoogte = trek(2, tier + 3);
  const boven = 2 * (bovenBreedte * bovenLengte + bovenBreedte * bovenHoogte + bovenLengte * bovenHoogte);
  const contact = bovenBreedte * bovenLengte;
  const hint = 'Bereken het buitenoppervlak van elke balk apart. Trek daarna het contactvlak twee keer af.';
  return antwoord(variant, `Een balk van ${bovenLengte} × ${bovenBreedte} × ${bovenHoogte} cm is op een balk van ${l} × ${b} × ${h} cm gelijmd. De hele bodem van de bovenste balk raakt de onderste balk. Hoeveel cm² blijft aan de buitenkant, inclusief de onderkant?`,
    getal('waarde', 'Buitenoppervlak in cm²', hint, {
      fouten: {
        [basis + boven]: 'De twee contactvlakken zitten tussen de balken. Haal ze allebei uit de som.',
        [basis + boven - contact]: 'Bij het plakken verdwijnt één vlak van elke balk. Trek de contactoppervlakte twee keer af.',
      },
    }), basis + boven - 2 * contact, hint,
    `${basis} + ${boven} − 2 × ${contact} = ${basis + boven - 2 * contact} cm².`);
});

const budget = kandidaat('rk.m.024', ['saldo', 'begroting'], (tier, variant, trek) => {
  const bedrag = (min, max) => 100 * trek(min, max) + (tier >= 3 ? 5 * trek(0, 19) : 0);
  const start = bedrag(10, 10 + tier * 20);
  const inkomsten = bedrag(8, 15 + tier * 10);
  const kosten = bedrag(6, 12 + tier * 10);
  const extra = bedrag(4, 9 + tier * 8);
  const saldo = start + inkomsten - kosten - extra;
  const namen = [
    ['Kleedjesmarkt', 'Verkoop', 'Huur kraam', 'Prijskaartjes', 'Een extra tafel'],
    ['Buurtfeest', 'Bijdragen', 'Huur zaal', 'Versiering', 'Een geluidsbox'],
    ['Schoolkrant', 'Abonnementen', 'Drukwerk', 'Enveloppen', 'Een proefdruk'],
  ][trek(0, 2)];
  const [titel, opbrengst, eersteUitgave, tweedeUitgave, extraUitgave] = namen;
  const visual = { soort: 'tabellen', tafels: [table(titel, ['Post', 'Soort', 'Bedrag'], [
    ['Beginsaldo', 'Beschikbaar', euro(start)],
    [opbrengst, 'Inkomsten', euro(inkomsten)],
    [eersteUitgave, 'Uitgaven', euro(kosten)],
    [tweedeUitgave, 'Uitgaven', euro(extra)],
  ])] };
  const hint = 'Tel de inkomsten op bij het beginsaldo. Trek de uitgaven af.';
  const berekening = `${euro(start)} + ${euro(inkomsten)} − ${euro(kosten)} − ${euro(extra)} = ${euro(saldo)}.`;
  if (variant === 'saldo') {
    return antwoord(variant, 'Bereken het eindsaldo. Schrijf een minteken bij een tekort.',
      getal('waarde', 'Eindsaldo in euro', hint), saldo / 100, hint, berekening, visual);
  }
  const prijs = saldo > 500 && trek(0, 1) === 1 ? saldo - trek(1, 5) * 100 : Math.max(100, saldo + trek(1, 9) * 100);
  return antwoord(variant, `${extraUitgave} kost ${euro(prijs)}. Is daar na alle inkomsten en uitgaven genoeg geld voor?`,
    keuze('waarde', 'Past de extra uitgave?', 'Vergelijk het eindsaldo met de prijs van de extra uitgave.', ['Ja', 'Nee']),
    saldo >= prijs ? 'Ja' : 'Nee', hint, `${berekening} De extra uitgave kost ${euro(prijs)}.`, visual);
});

export const kandidaten = [temperatuur, afmetingen, vergelijken, buitenoppervlak, budget];
