// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, tijd } from './opgave.js';

const minutenPerTier = [[0], [0, 30], [15, 45], [5, 10, 20, 35, 40, 50, 55], null];

function dagdeel(uur) {
  if (uur < 6) return 'in de nacht';
  if (uur < 12) return 'in de ochtend';
  if (uur < 18) return 'in de middag';
  return 'in de avond';
}

export const kloktijd = kandidaat('rk.m.020', ['aflezen', 'instellen'], (tier, variant, trek) => {
  const band = minutenPerTier[tier - 1];
  const minuut = band ? band[trek(0, band.length - 1)] : trek(0, 59);
  const uur = tier <= 2 ? trek(7, 11) : trek(0, 23);
  const totaal = uur * 60 + minuut;
  const stand = totaal % 720;
  const aflezen = variant === 'aflezen';
  const fouten = {};
  if (aflezen) {
    fouten[tijd(totaal + 720)] = 'De wijzers staan hetzelfde twaalf uur eerder of later. Gebruik ook het dagdeel.';
    if (minuut > 0) fouten[tijd((uur + 1) * 60 + minuut)] = 'De korte wijzer is nog onderweg naar het volgende uur.';
  }
  return {
    prompt: aflezen ? `De klok geeft een tijd ${dagdeel(uur)} aan. Noteer de digitale tijd in 24-uursnotatie.`
      : `Zet de wijzers op ${tijd(totaal)}.`,
    visual: { soort: 'klok', ...(aflezen ? { stand } : { digitaal: tijd(totaal), stap: tier < 2 ? 60 : tier < 4 ? 15 : tier === 4 ? 5 : 1 }) },
    velden: aflezen ? [{
      id: 'tijd', label: 'Tijd (uu:mm)', kind: 'choice',
      feedback: 'Schrijf twee cijfers voor het uur, een dubbele punt en twee cijfers voor de minuten.', fouten,
    }] : [{
      id: 'stand', label: 'Wijzerstand', kind: 'number', notation: 'integer',
      feedback: 'Controleer beide wijzers. De korte wijzer beweegt mee als je minuten toevoegt.',
    }],
    signalen: [variant],
    oplossingen: aflezen ? { tijd: tijd(totaal) } : { stand },
    hints: aflezen ? [
      'De lange wijzer wijst de minuten aan. Begin bij 12.',
      'Elk cijfer verder is vijf minuten. Lees het uur dat de korte wijzer al voorbij is.',
      `De lange wijzer geeft ${minuut} minuten aan. Het uur is ${uur} in 24-uursnotatie.`,
    ] : [
      'Dezelfde stand komt twee keer per dag voor, met twaalf uur verschil.',
      'Stel eerst het hele uur in. Tel daarna de minuten erbij.',
      `Zet het uur op ${uur % 12 || 12}. Voeg daarna ${minuut} minuten toe. Kijk hoe de korte wijzer meebeweegt.`,
    ],
    uitleg: `${tijd(totaal)} betekent ${uur} uur en ${minuut} minuten in 24-uursnotatie. De korte wijzer gaat in één uur van cijfer naar cijfer.`,
  };
});
