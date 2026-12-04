// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table, shuffle } from '../../gegevens4q/gegevens.js';

const teken = n => n < 0 ? ' − ' + -n : ' + ' + n;
const antwoord = (variant, prompt, veld, waarde, hint, uitleg, visual) => ({
  prompt, velden: [veld], oplossingen: { waarde }, signalen: [variant],
  hints: [hint], uitleg, ...(visual ? { visual } : {}),
});
const veld = (label, hint) => getal('waarde', label, hint);
const opties = (label, keuzes, hint) => keuze('waarde', label, hint, keuzes);

const modellen = kandidaat('rk.b.037', ['aanname', 'eenheid', 'conclusie'], (tier, variant, trek) => {
  const invoer = trek(3, 5 + tier * 4);
  const factor = trek(2, 5 + tier);
  if (variant === 'eenheid') {
    const virtueel = invoer * factor;
    const hint = 'In de formule staat de tijd in minuten. Reken uren eerst om naar minuten.';
    return antwoord(variant, `Een pomp geeft ${factor} liter per minuut. Een leerling berekent de hoeveelheid in ${invoer} uur als ${invoer} × ${factor} = ${virtueel} liter. Hoeveel liter geeft de pomp in die tijd volgens het model?`,
      veld('Aantal liter', hint), 60 * virtueel, hint, `${invoer} uur = ${60 * invoer} minuten. ${60 * invoer} × ${factor} = ${60 * virtueel} liter.`);
  }
  if (variant === 'aanname') {
    const juist = 'De situatie verandert met dezelfde hoeveelheid per tijdstap.';
    const hint = 'Kijk wat de formule voorspelt als de tijd steeds één stap toeneemt.';
    return antwoord(variant, `Een model van een tank is H = ${invoer} + ${factor} × t. H is de hoogte in cm en t is de tijd in minuten. Welke aanname hoort bij dit model?`,
      opties('Aanname', shuffle([juist, 'Er is bij elke volgende minuut minder verandering.', 'De stof verdubbelt iedere minuut.'], trek), hint),
      juist, hint, `Het model telt bij elke extra minuut precies ${factor} cm op.`);
  }
  const cap = invoer * factor;
  const n = invoer + trek(1, tier + 3);
  const goed = 'De uitkomst valt buiten het bereik van het model.';
  const hint = 'Vergelijk de voorspelde hoeveelheid met de maximale inhoud.';
  return antwoord(variant, `Een bak kan maximaal ${cap} liter bevatten. Per minuut loopt er ${factor} liter bij. Het model V = ${factor} × t geeft ${n * factor} liter na ${n} minuten. Welke conclusie klopt voor de inhoud van de bak?`,
    opties('Conclusie', shuffle([goed, 'De berekende hoeveelheid past precies in de bak.', 'De bak moet na die tijd leeg zijn.'], trek), hint),
    goed, hint, `${n * factor} is meer dan ${cap}. Het model beschrijft de inhoud alleen tot de bak vol is.`);
});

const formules = kandidaat('rk.b.038', ['vergelijking', 'herleiding'], (tier, variant, trek) => {
  const a = trek(2, 4 + tier);
  const b = trek(1, tier + 6) * (tier > 2 && trek(0, 1) ? -1 : 1);
  const c = tier > 2 ? trek(1, 5 + tier) : 0;
  const bron = `y = ${a}(x${teken(b)})${c ? teken(c) : ''}`;
  const goed = `y = ${a}x${a * b + c ? teken(a * b + c) : ''}`;
  const fout = `y = ${a}x${teken(a * b + c + (a > 2 ? 1 : 2))}`;
  const hint = 'Vermenigvuldig het getal vóór de haakjes met elke term tussen de haakjes.';
  if (variant === 'herleiding') {
    return antwoord(variant, `Welke formule krijg je als je de haakjes correct wegwerkt in ${bron}?`,
      opties('Herleide formule', shuffle([goed, fout, `y = ${a + 1}x${a * b + c ? teken(a * b + c) : ''}`], trek), hint),
      goed, hint, `De x-term wordt ${a}x en het losse getal wordt ${a * b + c}. De formule is ${goed}.`);
  }
  const equivalent = trek(0, 1) === 1;
  return antwoord(variant, `Geven ${bron} en ${equivalent ? goed : fout} voor elke x dezelfde waarde?`,
    opties('Gelijkwaardig?', ['Ja', 'Nee'], hint), equivalent ? 'Ja' : 'Nee', hint,
    equivalent ? `Na haakjes wegwerken krijg je ${goed} uit de eerste formule.` : `De formules geven al verschillende uitkomsten bij x = 0.`);
});

const netwerken = kandidaat('rk.b.040', ['verbinding', 'routegewicht', 'kortste-route'], (tier, variant, trek) => {
  const ac = trek(3, 8 + tier);
  const cd = trek(2, 10 + tier);
  const ab = trek(2, 10 + tier);
  const bd = ab + (trek(0, 1) ? 1 : 0);
  const bc = trek(2, 4 + tier);
  const kanten = [['A', 'B', ab], ['B', 'D', bd], ['A', 'C', ac], ['C', 'D', cd], ...(tier >= 3 ? [['B', 'C', bc]] : [])];
  const routes = [
    ['A–B–D', ab + bd], ['A–C–D', ac + cd],
    ...(tier >= 3 ? [['A–B–C–D', ab + bc + cd], ['A–C–B–D', ac + bc + bd]] : []),
  ];
  const visual = {
    soort: 'netwerk', kanten,
    tafels: [table('Rechtstreekse verbindingen', ['Van', 'Naar', 'Afstand (km)'], kanten)],
  };
  if (variant === 'verbinding') {
    const eerste = trek(0, 1) === 1 ? 'A' : 'D';
    const tweede = trek(0, 1) === 1 ? 'B' : 'C';
    const nietDirect = tier > 1 && trek(0, 1) === 1;
    const eind = nietDirect ? (eerste === 'A' ? 'D' : 'A') : tweede;
    const hint = 'Een rechtstreekse verbinding is één lijnstuk zonder tweede knoop onderweg.';
    return antwoord(variant, `Kun je van ${eerste} rechtstreeks naar ${eind}?`,
      opties('Rechtstreeks?', ['Ja', 'Nee'], hint), nietDirect ? 'Nee' : 'Ja', hint,
      nietDirect ? 'Er is geen lijn tussen die twee knopen.' : 'De twee knopen zijn direct met elkaar verbonden.', visual);
  }
  const route = routes[trek(0, routes.length - 1)];
  const hint = 'Tel de afstanden langs de verbindingen van de route op. Neem alleen de lijnen die bij die route horen.';
  if (variant === 'routegewicht') return antwoord(variant, `Hoe lang is route ${route[0]}?`,
    veld('Afstand in km', hint), route[1], hint, `De gewichten langs ${route[0]} tellen op tot ${route[1]} km.`, visual);
  const kleinste = Math.min(...routes.map(([, afstand]) => afstand));
  return antwoord(variant, 'Je mag geen knoop twee keer bezoeken. Hoe lang is de kortste route van A naar D?',
    veld('Kortste afstand in km', hint), kleinste, hint, routes.map(([naam, afstand]) => `${naam}: ${afstand} km`).join('. ') + '.', visual);
});

export const kandidaten = [modellen, formules, netwerken];
