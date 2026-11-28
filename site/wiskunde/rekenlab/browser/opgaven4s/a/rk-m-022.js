// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, datumTekst, getal, keuze, tijd } from './opgave.js';
import { table } from '../../gegevens4q/gegevens.js';

const dagInMs = 86_400_000;
const iso = datum => datum.toISOString().slice(0, 10);
const weekdagen = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];
const weekdag = datum => (datum.getUTCDay() + 6) % 7;
const maandTitel = datum => new Intl.DateTimeFormat('nl-NL', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(datum);

function maandoverzicht(jaar, maand) {
  const eerste = new Date(Date.UTC(jaar, maand, 1));
  const laatste = new Date(Date.UTC(jaar, maand + 1, 0)).getUTCDate();
  const cellen = [...Array(weekdag(eerste)).fill(''), ...Array.from({ length: laatste }, (_, i) => i + 1)];
  const rijen = [];
  for (let i = 0; i < cellen.length; i += 7) {
    rijen.push(Array.from({ length: 7 }, (_, j) => String(cellen[i + j] ?? '')));
  }
  return table(maandTitel(eerste), weekdagen.map(naam => naam.slice(0, 2)), rijen);
}

function kalender(tier, trek) {
  const jaar = trek(2024, 2032);
  const maand = tier === 5 ? 1 : tier === 4 ? trek(0, 11) : trek(0, 10);
  const laatste = new Date(Date.UTC(jaar, maand + 1, 0)).getUTCDate();
  const dag = tier < 4 ? trek(3, 14) : laatste - trek(0, 2);
  const start = new Date(Date.UTC(jaar, maand, dag));
  const dagen = [0, trek(2, 5), 7, trek(3, 6), trek(8, 15)][tier - 1];
  const doel = new Date(start.getTime() + dagen * dagInMs);
  const dagnaam = weekdagen[weekdag(doel)];
  const tafels = [maandoverzicht(jaar, maand)];
  if (doel.getUTCMonth() !== maand) tafels.push(maandoverzicht(jaar, maand + 1));
  const datumVraag = tier > 1;
  return {
    prompt: datumVraag ? `Vandaag is het ${datumTekst(start)}. Welke datum en weekdag is het over ${dagen} dagen?`
      : `Welke weekdag is het op ${datumTekst(start)}?`,
    visual: { soort: 'tabellen', tafels, start: iso(start), dagen },
    velden: [
      ...(datumVraag ? [
        getal('dag', 'Dag van de maand', 'Tel vanaf morgen en ga na de laatste dag verder in de volgende maand.', { notation: 'integer' }),
        getal('maand', 'Maandnummer', 'Januari is maand 1. Controleer of je van maand wisselt.', { notation: 'integer' }),
        ...(tier >= 4 ? [getal('jaar', 'Jaar', 'Na december begint een nieuw jaar.', { notation: 'integer' })] : []),
      ] : []),
      keuze('weekdag', 'Weekdag', 'Lees de kolomkop boven de gevonden datum.', weekdagen),
    ],
    signalen: ['kalenderlezen'],
    oplossingen: {
      ...(datumVraag ? { dag: doel.getUTCDate(), maand: doel.getUTCMonth() + 1 } : {}),
      ...(tier >= 4 ? { jaar: doel.getUTCFullYear() } : {}),
      weekdag: dagnaam,
    },
    hints: [
      'Zoek de begindatum in de kalender.',
      datumVraag ? 'Vandaag telt als dag nul. De volgende cel telt als één dag, ook bij een nieuwe rij.' : 'Volg de kolom met die datum naar boven.',
      `Lees de kolom van dag ${doel.getUTCDate()} in ${maandTitel(doel)}.`,
    ],
    uitleg: `De gevraagde dag is ${dagnaam} ${datumTekst(doel)}.`,
  };
}

const moment = minuten => `${minuten < 1440 ? 'Vandaag' : 'Morgen'} ${tijd(minuten)}`;

function dienstregeling(tier, trek) {
  const basis = tier < 4 ? trek(8, 16) * 60 : 23 * 60 + 35;
  const tussen = tier === 1 ? 15 : trek(9, 15);
  const duur = tier === 1 ? 15 : trek(11, 29);
  const ritten = Array.from({ length: 4 }, (_, i) => {
    const vertrek = basis + i * tussen;
    return { rit: String.fromCharCode(65 + i), vertrek, aankomst: vertrek + duur + (i % 2) * 3 };
  });
  const scenario = tier < 3 ? tier - 1 : trek(0, 2);
  const gereed = scenario === 0 ? ritten[1].vertrek : scenario === 1 ? ritten[1].vertrek + 1 : ritten[3].vertrek + 1;
  const grens = tier === 5 ? ritten[ritten.length - 1].aankomst - trek(0, 4) : ritten[ritten.length - 1].aankomst;
  const rit = ritten.find(rij => rij.vertrek >= gereed && rij.aankomst <= grens);
  const extra = tier >= 2 && rit;
  return {
    prompt: `Je bent klaar voor vertrek: ${moment(gereed).toLowerCase()}. Je moet uiterlijk ${moment(grens).toLowerCase()} aankomen. Kies de eerste passende rit.`,
    visual: { soort: 'tabellen', gereed, grens, tafels: [table('Ritten naar het station', ['Rit', 'Vertrek', 'Aankomst'],
      ritten.map(rij => [rij.rit, moment(rij.vertrek), moment(rij.aankomst)]))] },
    velden: [
      keuze('rit', 'Kies een rit', 'Een rit mag precies op het vroegste tijdstip vertrekken. Controleer ook de aankomstgrens.',
        [...ritten.map(rij => rij.rit), 'Geen passende rit']),
      ...(tier >= 2 ? [getal('wachten', 'Wachttijd in minuten (leeg laten als er geen passende rit is)',
        'Trek het tijdstip waarop je klaar bent af van de vertrektijd.', { notation: 'integer', conditioneel: true })] : []),
    ],
    signalen: ['dienstregeling', ...(extra ? ['wachttijd'] : [])],
    oplossingen: { rit: rit?.rit ?? 'Geen passende rit', ...(tier >= 2 ? { wachten: rit ? rit.vertrek - gereed : '' } : {}) },
    hints: [
      'Kijk naar de vertrektijd én naar de aankomsttijd in dezelfde rij.',
      'Streep ritten die te vroeg vertrekken of te laat aankomen weg. Een tijd precies op de grens mag.',
      rit ? `Rit ${rit.rit} past. Reken de minuten uit van ${moment(gereed).toLowerCase()} tot ${moment(rit.vertrek).toLowerCase()}.`
        : 'Geen rij voldoet aan beide voorwaarden.',
    ],
    uitleg: rit ? `Rit ${rit.rit} vertrekt ${moment(rit.vertrek).toLowerCase()} en komt ${moment(rit.aankomst).toLowerCase()} aan. De wachttijd is ${rit.vertrek - gereed} minuten.`
      : 'Geen rit vertrekt op of na je vroegste vertrektijd én komt op tijd aan.',
  };
}

export const kalenderEnDienstregeling = kandidaat('rk.m.022', ['kalender', 'dienstregeling'],
  (tier, variant, trek) => variant === 'kalender' ? kalender(tier, trek) : dienstregeling(tier, trek));
