// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const reeks = n => Array.from({length: n}, (_, i) => i + 1);
const tel = (uitkomsten, voorwaarde) => uitkomsten.filter(voorwaarde).length;

function dobbelstenen(tier, trek) {
  const zijden = tier === 5 ? 8 : 6;
  const aantal = tier >= 4 ? 2 : 1;
  const waarden = reeks(zijden);
  const uitkomsten = aantal === 1 ? waarden.map(n => [n]) : waarden.flatMap(n => waarden.map(m => [n,m]));
  const grens = aantal === 1 ? trek(2, zijden - 1) : trek(6, 2 * zijden - 3);
  const pariteit = tier === 1 ? trek(0, 1) : 0;
  const event = tier === 1 ? { tekst: pariteit ? 'oneven is' : 'even is', regel: ([n]) => n % 2 === pariteit }
    : tier <= 3 ? { tekst: `groter is dan ${grens}`, regel: ([n]) => n > grens }
      : { tekst: `precies ${grens} is`, regel: ([n,m]) => n + m === grens };
  return {
    prompt: `Gooi met ${aantal === 1 ? 'één eerlijke dobbelsteen' : 'twee onafhankelijke eerlijke dobbelstenen'} met ogen 1 tot en met ${zijden}. Hoe groot is de kans dat ${aantal === 1 ? 'het aantal ogen' : 'de som'} ${event.tekst}?`,
    uitkomsten, event,
    visual: { soort: 'uitkomsten', uitkomsten, raster: aantal === 2 ? [zijden, zijden] : null },
  };
}

function kaartjes(tier, trek, herzien) {
  const n = [6, 8, 10, 16, 20][tier - 1];
  const stap = herzien && tier === 3 ? trek(2, 4) : 3;
  const uitkomsten = reeks(n).map(getal => [getal, getal % stap ? 'blauw' : 'groen']);
  const grens = trek(2, n - 2);
  const doelkleur = herzien && tier === 3 && trek(0, 1) ? 'blauw' : 'groen';
  const event = tier < 3 ? { tekst: `een nummer boven ${grens}`, regel: ([v]) => v > grens }
    : tier === 3 ? { tekst: `een ${doelkleur} kaartje`, regel: ([,kleur]) => kleur === doelkleur }
      : { tekst: `een blauw kaartje met nummer boven ${grens}`, regel: ([v,kleur]) => kleur === 'blauw' && v > grens };
  return {
    prompt: `Trek blind één kaartje. Elk kaartje heeft evenveel kans. Hoe groot is de kans op ${event.tekst}?`,
    uitkomsten, event, visual: { soort: 'uitkomsten', uitkomsten, raster: null },
  };
}

export const eenvoudigeKansen = kandidaat('rk.b.031', ['dobbelsteen', 'kaartjes'], (tier, variant, trek, herzien) => {
  const bron = variant === 'dobbelsteen' ? dobbelstenen(tier, trek) : kaartjes(tier, trek, herzien);
  const doel = tel(bron.uitkomsten, bron.event.regel);
  const totaal = bron.uitkomsten.length;
  const aanname = variant === 'dobbelsteen' ? 'De dobbelsteen is eerlijk. Bij twee dobbelstenen zijn de worpen onafhankelijk.'
    : 'Elk kaartje heeft bij blind trekken evenveel kans.';
  const geheel = { notation: 'integer' };
  return {
    prompt: bron.prompt, visual: bron.visual,
    velden: [
      getal('gunstig', 'Aantal gunstige uitkomsten', 'Tel alle uitkomsten die aan de voorwaarde voldoen.', geheel),
      getal('totaal', 'Aantal mogelijke uitkomsten', 'Tel alle even waarschijnlijke uitkomsten.', geheel),
      getal('kans', 'Kans als breuk', 'Zet het gunstige aantal boven en het totale aantal onder.', { notation: 'fraction' }),
      ...(tier >= 3 ? [keuze('gelijkkansig', 'Waarom mag je de uitkomsten op deze manier tellen?',
        'Controleer welke aanname over de uitkomsten in de vraag staat.', shuffle([aanname,
          'Elke mogelijke som heeft evenveel kans.', 'Een kleur is altijd even waarschijnlijk als een andere kleur.'], trek))] : []),
    ],
    signalen: [variant, ...(tier >= 3 ? ['gelijkkansigheid-verantwoorden'] : [])],
    oplossingen: { gunstig: doel, totaal, kans: `${doel}/${totaal}`, ...(tier >= 3 ? {gelijkkansig: aanname} : {}) },
    hints: [
      'Ga na wat één uitkomst is. Bij twee dobbelstenen is dat een combinatie met een eerste en een tweede worp.',
      'Markeer in gedachten de rijen of kaartjes die aan de voorwaarde voldoen. Tel ook het totaal.',
      `Er zijn ${doel} gunstige uitkomsten op ${totaal} mogelijkheden.`,
    ],
    uitleg: `Er zijn ${doel} gunstige uitkomsten op ${totaal} even waarschijnlijke mogelijkheden. De kans is ${doel}/${totaal}.`,
  };
});
