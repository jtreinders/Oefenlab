// Oefenvragen bij Waterslag met demping (zie ../oefenen/LEESMIJ.md).
// De uitkomsten van de eigen vragen komen uit dezelfde berekening als de proef.
import {fmt, keuzeStap, kies} from '../oefenen/motor.js';
import {rhoWater, waveSpeed} from './stromingsmodel.js';
import {hammerExperiment} from './waterslag-demping.js';

const basis = {lengte: 160, sluit: .1, snelheid: .3, begindruk: 850, demping: 2, meet: 4};
const EINDE = 60; // Modeltijd ruim na afloop: het beeld toont dan de laatste stand.
const kPa = x => fmt(x / 1000, 0);
const stoot = p => rhoWater * waveSpeed * p.snelheid;

// Hoogste absolute druk bij de schuif, en de uitslag na vier keer heen en terug.
export function piekdruk(p) {
  const r = hammerExperiment(p);
  return Math.max(...Array.from({length: 601}, (_, i) => r.at(r.duration * i / 600, 1).absolute));
}
export function lateUitslag(p) {
  const r = hammerExperiment(p), heenEnTerug = 2 * p.lengte / waveSpeed;
  const van = p.sluit + 4 * heenEnTerug;
  const druk = Array.from({length: 401}, (_, i) => r.at(van + 2 * heenEnTerug * i / 400, 1).absolute);
  return Math.max(...druk) - Math.min(...druk);
}

function vergelijk({id, niveau, veld, eenheid, waarden, meet, groot, naam, hint, waarom}) {
  return {
    id, niveau, stap: 'voorspel', soort: 'voorspel',
    maak: rng => {
      const lengte = kies(rng, [120, 160, 200]);
      const [a, b] = rng() < .5 ? waarden : [...waarden].reverse();
      const voor = {...basis, lengte, [veld.id]: a}, na = {...basis, lengte, [veld.id]: b};
      const ya = meet(voor), yb = meet(na), omhoog = yb > ya;
      return {
        tag: 'voorspel en test', groot, params: voor, t: 0,
        vraag: `Je doet de proef twee keer in een leiding van ${lengte} m. De ${veld.naam} verandert van <b>${fmt(a, 2)} ${eenheid}</b> naar <b>${fmt(b, 2)} ${eenheid}</b>. De rest blijft gelijk.`,
        na: {params: na, t: EINDE, tekst: `Getest met het model: ${naam} ging van ${kPa(ya)} naar ${kPa(yb)} kPa.`},
        stappen: [keuzeStap('Voorspel', `Wat doet ${naam}?`, omhoog ? 'Neemt toe' : 'Neemt af', [
          [omhoog ? 'Neemt af' : 'Neemt toe', `Het is andersom. ${waarom}`],
          ['Blijft gelijk', `De ${veld.naam} heeft hier wel invloed. ${waarom}`]
        ], {hint, goedTekst: `Je voorspelling klopt. ${waarom}`})]
      };
    }
  };
}

const dampdruk = {
  id: 'dampdruk', niveau: 0, stap: 'voorspel', soort: 'voorspel',
  maak: rng => {
    const p = {...basis, demping: 1, snelheid: kies(rng, [.3, .35, .4]), begindruk: kies(rng, [180, 220, 260, 700, 760, 820])};
    const bereikt = Boolean(hammerExperiment(p).limit);
    const wel = 'De druk bereikt de dampdruk', niet = 'De leiding blijft vol water';
    const uitleg = bereikt
      ? 'De drukdaling is groter dan de druk die er was. Het water kan verdampen en de waterkolom kan breken.'
      : 'De druk daalt wel, maar er blijft genoeg druk over. Het water verdampt niet.';
    return {
      tag: 'voorspel en test', groot: 'Wat gebeurt er in de leiding?', params: p, t: 0,
      vraag: `De reservoirdruk is <b>${p.begindruk} kPa absoluut</b>. Je sluit de schuif snel. De drukstoot is ongeveer <b>${kPa(stoot(p))} kPa</b>: eerst omhoog, na de terugkaatsing omlaag.`,
      na: {params: p, t: EINDE, tekst: `Getest met het model: ${bereikt ? 'de druk bereikt de dampdruk van 2,34 kPa. De berekening stopt daar.' : 'de druk blijft overal boven de dampdruk van 2,34 kPa.'}`, markeer: 'Toestand'},
      stappen: [keuzeStap('Voorspel', 'Kies wat er gebeurt.', bereikt ? wel : niet, [[bereikt ? niet : wel,
        bereikt ? 'Trek de drukstoot af van de reservoirdruk. Dan kom je onder de dampdruk uit.' : 'Trek de drukstoot af van de reservoirdruk. Er blijft dan nog veel druk over.']],
      {hint: 'Trek de drukstoot af van de reservoirdruk. Vergelijk de uitkomst met de dampdruk: ongeveer 2 kPa.', goedTekst: uitleg})]
    };
  }
};

export const dempingOefenen = {
  tijd: 0,
  metingen: ['Drukval vóór sluiten', 'Looptijd heen en terug'],
  // Bij veel wrijving én een hoge snelheid ligt de druk al vóór het sluiten onder de dampdruk.
  // Daarom staan deze schuiven vast en komt de beginsnelheid alleen in de eigen vragen voor.
  vast: ['demping', 'snelheid', 'begindruk'],
  uitsluiten: ['snelheid', 'meet'],
  waarom: {
    'demping:Drukval vóór sluiten': 'Meer wrijving kost onderweg meer druk.',
    'lengte:Drukval vóór sluiten': 'Het water wrijft over een langere afstand langs de wand.',
    'lengte:Looptijd heen en terug': 'De golf legt een langere weg af met dezelfde snelheid.',
    'demping:Looptijd heen en terug': 'Wrijving maakt de golf zwakker, maar in dit model niet langzamer.'
  },
  reken: [
    {
      id: 'druk-voor-sluiten', niveau: 0, doel: 'Gemeten absolute druk', eenheid: 'kPa', digits: 1, gegeven: ['begindruk', 'Drukval vóór sluiten'],
      vraag: () => 'De schuif is nog open. Bereken de absolute druk bij het gekozen meetpunt.',
      formule: {juist: 'p = p reservoir − drukval', fout: [
        ['p = p reservoir + drukval', 'Wrijving kost druk. Bij het meetpunt is de druk dus lager dan bij het reservoir.'],
        ['p = drukval − p reservoir', 'Dan krijg je een negatieve druk. Begin met de druk bij het reservoir.']]},
      bereken: g => g.begindruk - g['Drukval vóór sluiten'],
      invullen: g => `p = ${fmt(g.begindruk, 0)} kPa − ${fmt(g['Drukval vóór sluiten'], 1)} kPa`,
      fouten: [[g => g.begindruk + g['Drukval vóór sluiten'], 'Je hebt opgeteld. Door wrijving gaat er juist druk verloren.']]
    },
    {
      id: 'heen-en-terug', niveau: 0, doel: 'Looptijd heen en terug', eenheid: 's', digits: 3, gegeven: ['lengte'],
      vraag: () => 'De drukgolf gaat met 1000 m/s. Bereken hoe lang hij doet over de weg van de schuif naar het reservoir en terug.',
      formule: {juist: 't = 2 × L / a', fout: [
        ['t = L / a', 'Dit is alleen de heenweg. De golf komt ook weer terug.'],
        ['t = 2 × a / L', 'Een langere leiding geeft dan een kortere tijd. Dat kan niet.']]},
      bereken: g => 2 * g.lengte / waveSpeed,
      invullen: g => `t = 2 × ${fmt(g.lengte, 0)} m ÷ 1000 m/s`,
      fouten: [[g => g.lengte / waveSpeed, 'Je hebt alleen de heenweg berekend. Vermenigvuldig met 2.']]
    },
    {
      id: 'drukval', niveau: 1, doel: 'Drukval vóór sluiten', eenheid: 'kPa', digits: 1, gegeven: ['demping', 'snelheid', 'lengte', 'meet'],
      vraag: () => 'Bereken de drukval door wrijving tussen het reservoir en het meetpunt. De schuif is nog open. Gebruik ρ = 998 kg/m³. De afstand x is de leidinglengte × meetpunt ÷ 4.',
      formule: {juist: 'Δp = ρ × k × v × x', fout: [
        ['Δp = ρ × k × v / x', 'Over een grotere afstand gaat juist meer druk verloren.'],
        ['Δp = ρ × v × x / k', 'Meer wrijving moet een grotere drukval geven.']]},
      bereken: g => rhoWater * g.demping * g.snelheid * g.lengte * g.meet / 4 / 1000,
      invullen: g => `Δp = 998 × ${fmt(g.demping, 2)} × ${fmt(g.snelheid, 2)} × ${fmt(g.lengte * g.meet / 4, 2)} ÷ 1000`,
      fouten: [[g => rhoWater * g.demping * g.snelheid * g.lengte * g.meet / 4, 'Dit is in pascal. Deel door 1000 voor kPa.'],
        [g => rhoWater * g.demping * g.snelheid * g.lengte / 1000, 'Je gebruikt de hele leiding. Reken alleen tot het meetpunt.']]
    }
  ],
  vragen: [
    dampdruk,
    vergelijk({id: 'demping-uitslag', niveau: 0, veld: {id: 'demping', naam: 'wrijving'}, eenheid: '1/s', waarden: [.5, 4], meet: lateUitslag,
      groot: 'Hoe groot zijn de drukschommelingen na een paar terugkaatsingen?', naam: 'het verschil tussen de hoogste en laagste druk',
      hint: 'Wrijving haalt energie uit de golf. Wat merk je daarvan na een paar keer heen en weer?',
      waarom: 'Hoe meer wrijving, hoe sneller de drukgolf uitdooft.'}),
    vergelijk({id: 'sluittijd-piek', niveau: 0, veld: {id: 'sluit', naam: 'sluitingstijd'}, eenheid: 's', waarden: [.1, 1.2], meet: piekdruk,
      groot: 'Hoe hoog wordt de druk bij de schuif?', naam: 'de hoogste druk bij de schuif',
      hint: 'Bij langzaam sluiten is de teruggekaatste golf al terug terwijl de schuif nog beweegt. Die golf verlaagt de druk.',
      waarom: 'Hoe langzamer de schuif sluit, hoe kleiner de drukstoot.'}),
    vergelijk({id: 'snelheid-piek', niveau: 0, veld: {id: 'snelheid', naam: 'beginsnelheid'}, eenheid: 'm/s', waarden: [.15, .4], meet: piekdruk,
      groot: 'Hoe hoog wordt de druk bij de schuif?', naam: 'de hoogste druk bij de schuif',
      hint: 'De schuif stopt het water. Bij welke snelheid moet er meer beweging worden afgeremd?',
      waarom: 'Hoe sneller het water stroomt, hoe groter de drukstoot bij het stoppen.'})
  ]
};
