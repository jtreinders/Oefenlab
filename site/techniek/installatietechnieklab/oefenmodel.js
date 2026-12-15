// Koppeling tussen dit lab en de techniekmotor "Oefenen op het model" (../oefenen/LEESMIJ.md).
// De motor verwacht modules met inputs, model(params, t) en metrics(); dit bestand vertaalt de
// lessen van Installaties in huis naar die vorm. De motor zelf blijft ongewijzigd.
import { range, choice, metric } from '../machines/gegevens.js';
import { keuzeStap } from '../oefenen/motor.js';
import { initial, models } from './model.js';
import { modules as lessen, questions as lesvragen } from './lessen.js';

const CP = 4.18;
const tekst = v => String(v).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const getal = (x, d = 1) => Number(x).toLocaleString('nl-NL', { maximumFractionDigits: d, useGrouping: false });

// Instellingen van het lab → velden van de motor. Een %-schuif staat in het lab als fractie (0–1).
function velden(les) {
  return les.controls.map(c => {
    if (c.options) return choice(c.key, c.label, c.options.map(([, naam]) => naam), c.options.find(([w]) => w === les.defaults[c.key])[1]);
    const s = c.unit === '%' ? 100 : 1;
    return range(c.key, c.label, c.unit, les.defaults[c.key] * s, c.min * s, c.max * s, c.step * s);
  });
}
export function naarLab(les, params) {
  const p = { ...les.defaults };
  for (const c of les.controls) {
    if (!(c.key in params)) continue;
    if (c.options) p[c.key] = (c.options.find(([, naam]) => naam === params[c.key]) ?? c.options[0])[0];
    else p[c.key] = c.unit === '%' ? params[c.key] / 100 : params[c.key];
  }
  return p;
}
export function vanLab(les, p) {
  return Object.fromEntries(les.controls.map(c => [c.key, c.options
    ? (c.options.find(([w]) => w === p[c.key]) ?? c.options[0])[1]
    : c.unit === '%' ? Math.round(p[c.key] * 100) : p[c.key]]));
}
// De stand van de installatie op het startmoment (zoals Oefenen hem toont).
export function stand(id, params, storing = false) {
  const les = lessen[id];
  const p = naarLab(les, params);
  return models[id](p, initial(id, p), 0, storing ? les.fault.id : '');
}
const metingen = (les, r) => les.meters.map(m => metric(m.label, r[m.key], m.unit, m.digits));

// Labels in de doorsnede (coördinaten in viewBox 560 × 310). Ze worden genummerde punten bij Wijs aan.
const LABELS = {
  cv: [['Cv-ketel', 100, 150], ['Thermostaat', 480, 91], ['Radiator', 462, 165], ['Pomp', 249, 259], ['Condensafvoer', 125, 230], ['Driewegklep', 346, 85]],
  wisselaar: [['Scheidingswand', 280, 171], ['Warme leiding', 280, 130], ['Koude leiding', 280, 212], ['Verdeelkamer', 89, 200]],
  warmtenet: [['Warmtebron', 75, 140], ['Netpomp', 173, 168], ['Afleverset', 439, 200], ['Aanvoerleiding', 300, 168], ['Retourleiding', 300, 229], ['Woningen', 466, 75]],
  zonneboiler: [['Collector', 115, 118], ['Voorraadvat', 443, 128], ['Spiraal', 423, 185], ['Pomp', 262, 248], ['Tapkraan', 529, 182]],
  airco: [['Verdamper', 112, 161], ['Compressor', 440, 141], ['Condensor', 453, 202], ['Expansieventiel', 227, 237], ['Ventilator buiten', 362, 191]],
};
const labelSvg = lijst => lijst.map(([naam, x, y]) =>
  `<g class="machine-label"><path d="M${x} ${y} L${x} ${y - 20}" stroke="#526982"/><circle cx="${x}" cy="${y}" r="2.6"/><text x="${x}" y="${y - 24}">${naam}</text></g>`).join('');

// Storing zoeken: vergelijk normaal en storing bij dezelfde instellingen (PIE-eindterm 17).
function storingVragen(id) {
  const les = lessen[id];
  const tabel = (normaal, fout) => {
    const rijen = les.meters.filter(m => getal(normaal[m.key], m.digits) !== getal(fout[m.key], m.digits));
    return { rijen, html: `<table class="oef-tabel"><caption>Metingen bij dezelfde instellingen</caption><thead><tr><th scope="col">Meetpunt</th><th scope="col">Normaal</th><th scope="col">Nu</th></tr></thead><tbody>${
      rijen.map(m => `<tr><th scope="row">${tekst(m.label)}</th><td>${getal(normaal[m.key], m.digits)} ${tekst(m.unit)}</td><td>${getal(fout[m.key], m.digits)} ${tekst(m.unit)}</td></tr>`).join('')}</tbody></table>` };
  };
  const situatie = (rng, ctx) => {
    for (let poging = 0; poging < 20; poging++) {
      const params = { ...ctx.standaard };
      for (const veld of ctx.module.inputs) {
        if (veld.values || rng() < 0.5) continue;
        params[veld.id] = Math.round((veld.value + (rng() * 2 - 1) * (veld.max - veld.min) * 0.2 - veld.min) / veld.step) * veld.step + veld.min;
        params[veld.id] = Math.min(veld.max, Math.max(veld.min, Number(params[veld.id].toFixed(6))));
      }
      const normaal = stand(id, params), fout = stand(id, params, true);
      const t = tabel(normaal, fout);
      if (t.rijen.length >= 2) return { params, normaal, fout, t };
    }
    return null;
  };
  return [{
    id: 'storing-oorzaak', stap: 'kijk', soort: 'storing', niveau: 0,
    maak: (rng, ctx) => {
      const s = situatie(rng, ctx);
      if (!s) return null;
      const f = les.fault;
      return {
        tag: 'zoek de storing',
        vraag: `${tekst(f.prompt)}${s.t.html}`, groot: 'Wat is de oorzaak?',
        params: s.params, t: 0, dek: [],
        na: { params: { ...s.params, _storing: true }, tekst: `Getest met het model: met deze storing krijg je precies de metingen uit de tabel. ${f.why}` },
        stappen: [keuzeStap('Kies de oorzaak', 'Vergelijk de twee kolommen. Welke oorzaak past bij alle afwijkingen?', f.good,
          f.wrong.map(w => [w, `Dat past niet: bij "${w.toLowerCase()}" verandert een instelling. De instellingen zijn juist gelijk gebleven. Zoek een onderdeel dat slechter werkt.`]),
          { hint: f.hint, goedTekst: f.why })]
      };
    }
  }, {
    id: 'storing-meting', stap: 'kijk', soort: 'storing', niveau: 0,
    maak: (rng, ctx) => {
      const s = situatie(rng, ctx);
      if (!s) return null;
      // Welke meetwaarde wijkt het sterkst af?
      const afwijking = m => Math.abs(s.fout[m.key] - s.normaal[m.key]) / Math.max(Math.abs(s.normaal[m.key]), 1);
      const gesorteerd = [...s.t.rijen].sort((a, b) => afwijking(b) - afwijking(a));
      const sterk = gesorteerd[0];
      const gelijk = les.meters.filter(m => !s.t.rijen.includes(m) && m.key !== 'room').slice(0, 2);
      if (gelijk.length < 1 || afwijking(sterk) < 0.1) return null;
      const opties = [...gelijk.map(m => [m.label, `${m.label} is bij de storing gelijk gebleven. Een storing zie je aan een meting die afwijkt.`])];
      if (gesorteerd[1] && afwijking(gesorteerd[1]) < afwijking(sterk) * 0.6) opties.push([gesorteerd[1].label, `${gesorteerd[1].label} wijkt ook af, maar minder sterk. Vergelijk de verschillen naar verhouding.`]);
      return {
        tag: 'zoek de storing',
        vraag: `Een monteur meet de installatie bij normale instellingen. Daarna meet ze nog een keer. Er is nu een storing. Bekijk eerst de meetwaarden onder de tekening.`,
        groot: 'Welke meting wijkt naar verhouding het meest af?',
        params: { ...s.params, _storing: true }, t: 0, dek: [],
        na: { params: { ...s.params, _storing: true }, tekst: `${sterk.label}: normaal ${getal(s.normaal[sterk.key], sterk.digits)} ${sterk.unit}, nu ${getal(s.fout[sterk.key], sterk.digits)} ${sterk.unit}.` },
        stappen: [keuzeStap('Kies de meting', `Normaal is: ${les.meters.filter(m => !/room/.test(m.key)).map(m => `${m.label} ${getal(s.normaal[m.key], m.digits)} ${m.unit}`.trim()).join(' · ')}.`, sterk.label, opties,
          { hint: 'Zet de normale waarde naast de waarde onder de tekening. Reken uit hoeveel keer zo groot of zo klein de meting is geworden.', goedTekst: `Deze meting wijkt het sterkst af. Daar begin je met zoeken.` })]
      };
    }
  }];
}

// Rekensjablonen per module. Het antwoord is altijd een meetwaarde uit het model.
const REKEN = {
  cv: [{
    id: 'radiatorwarmte', niveau: 1, doel: 'Radiatorwarmte', eenheid: 'kW', digits: 1,
    gegeven: ['Werkelijk debiet', 'Aanvoerwater', 'Retourwater'],
    vraag: () => 'Bereken hoeveel warmte de radiator afgeeft. Water heeft c = 4,18 kJ/(kg·K).',
    formule: { juist: 'P = ṁ × c × (T aanvoer − T retour)', fout: [
      ['P = ṁ × c × T aanvoer', 'Denkfout: de radiator geeft alleen het verschil tussen aanvoer en retour af. Gebruik ΔT.'],
      ['P = ṁ × (T aanvoer − T retour)', 'Denkfout: je mist de soortelijke warmte c. Zonder c krijg je geen kW.']] },
    bereken: g => g['Werkelijk debiet'] * CP * (g.Aanvoerwater - g.Retourwater),
    invullen: g => `P = ${getal(g['Werkelijk debiet'], 2)} × 4,18 × (${getal(g.Aanvoerwater)} − ${getal(g.Retourwater)})`,
    fouten: [[g => g['Werkelijk debiet'] * (g.Aanvoerwater - g.Retourwater), 'Je bent c = 4,18 vergeten. Vermenigvuldig ook met de soortelijke warmte.'],
      [g => g['Werkelijk debiet'] * CP * g.Aanvoerwater, 'Je gebruikt alleen de aanvoertemperatuur. Neem het verschil tussen aanvoer en retour.']],
    geldig: (g, p, a) => a > 0.5, tol: 0.03
  }, {
    id: 'rendement', niveau: 1, doel: 'Rendement', eenheid: '%', digits: 0,
    gegeven: ['Radiatorwarmte', 'Gasvermogen'],
    vraag: () => 'Bereken het rendement van de ketel.',
    formule: { juist: 'η = P nuttig / P in × 100%', fout: [
      ['η = P in / P nuttig × 100%', 'Denkfout: dan krijg je meer dan 100%. Deel de nuttige warmte door wat erin gaat.'],
      ['η = P in − P nuttig', 'Denkfout: dat is het verlies in kW, geen rendement.']] },
    bereken: g => 100 * g.Radiatorwarmte / g.Gasvermogen,
    invullen: g => `η = ${getal(g.Radiatorwarmte)} / ${getal(g.Gasvermogen)} × 100%`,
    fouten: [[g => 100 * g.Gasvermogen / g.Radiatorwarmte, 'Je deelt andersom. De nuttige warmte (radiator) staat boven de deelstreep.'],
      [g => g.Radiatorwarmte / g.Gasvermogen, 'Dit is een deel van 1. Vermenigvuldig met 100 voor procenten.']],
    geldig: (g, p, a) => g.Gasvermogen > 0.5, tol: 0.02, absTol: 1
  }],
  wisselaar: [{
    id: 'overdracht', niveau: 1, doel: 'Overgedragen warmte', eenheid: 'kW', digits: 1,
    gegeven: ['coldFlow', 'cold', 'Koude uitgang'],
    vraag: () => 'Bereken hoeveel warmte het koude water opneemt. Water heeft c = 4,18 kJ/(kg·K).',
    formule: { juist: 'P = ṁ × c × (T uit − T in)', fout: [
      ['P = ṁ × c × T uit', 'Denkfout: het water neemt alleen warmte op voor de temperatuurstijging. Gebruik ΔT.'],
      ['P = c × (T uit − T in)', 'Denkfout: je vergeet het debiet. Meer water per seconde neemt meer warmte op.']] },
    bereken: g => g.coldFlow * CP * (g['Koude uitgang'] - g.cold),
    invullen: g => `P = ${getal(g.coldFlow, 2)} × 4,18 × (${getal(g['Koude uitgang'])} − ${getal(g.cold)})`,
    fouten: [[g => g.coldFlow * (g['Koude uitgang'] - g.cold), 'Je bent c = 4,18 vergeten.'],
      [g => g.coldFlow * CP * g['Koude uitgang'], 'Je gebruikt de uitgang zonder de ingang af te trekken. Neem de temperatuurstijging.']],
    geldig: (g, p, a) => a > 0.5, tol: 0.03
  }],
  warmtenet: [{
    id: 'leidingverlies', niveau: 0, doel: 'Leidingverlies samen', eenheid: 'kW', digits: 1,
    gegeven: ['Vermogen bron', 'Geleverd aan woningen'],
    vraag: () => 'Bereken hoeveel warmte de leidingen samen verliezen.',
    formule: { juist: 'P verlies = P bron − P geleverd', fout: [
      ['P verlies = P bron + P geleverd', 'Denkfout: wat de woningen krijgen, is geen verlies. Trek het af.'],
      ['P verlies = P geleverd / P bron', 'Denkfout: dat is een verhouding, geen vermogen in kW.']] },
    bereken: g => g['Vermogen bron'] - g['Geleverd aan woningen'],
    invullen: g => `P verlies = ${getal(g['Vermogen bron'])} − ${getal(g['Geleverd aan woningen'])}`,
    fouten: [[g => g['Vermogen bron'] + g['Geleverd aan woningen'], 'Je telt op. Het verlies is het verschil tussen bron en woningen.']],
    geldig: (g, p, a) => a > 0.5, tol: 0.03, absTol: 0.15
  }, {
    id: 'nuttig', niveau: 1, doel: 'Aandeel nuttig geleverd', eenheid: '%', digits: 0,
    gegeven: ['Geleverd aan woningen', 'Vermogen bron'],
    vraag: () => 'Welk deel van het vermogen van de bron komt nuttig bij de woningen aan?',
    formule: { juist: 'η = P geleverd / P bron × 100%', fout: [
      ['η = P bron / P geleverd × 100%', 'Denkfout: dan kom je boven 100%. De nuttige warmte staat boven de deelstreep.'],
      ['η = P bron − P geleverd', 'Denkfout: dat is het verlies in kW, geen percentage.']] },
    bereken: g => 100 * g['Geleverd aan woningen'] / g['Vermogen bron'],
    invullen: g => `η = ${getal(g['Geleverd aan woningen'])} / ${getal(g['Vermogen bron'])} × 100%`,
    fouten: [[g => 100 * g['Vermogen bron'] / g['Geleverd aan woningen'], 'Je deelt andersom. Geleverd staat boven de deelstreep.'],
      [g => g['Geleverd aan woningen'] / g['Vermogen bron'], 'Dit is een deel van 1. Vermenigvuldig met 100.']],
    geldig: (g, p, a) => g['Vermogen bron'] > 1, tol: 0.02, absTol: 1
  }],
  zonneboiler: [{
    id: 'opslag', niveau: 0, doel: 'Netto opslag', eenheid: 'kW', digits: 1,
    gegeven: ['Warmte naar vat', 'Warmteafname', 'Vatverlies'],
    vraag: () => 'Bereken hoeveel warmte er netto in het vat blijft.',
    formule: { juist: 'P opslag = P in − P afname − P verlies', fout: [
      ['P opslag = P in + P afname + P verlies', 'Denkfout: afname en verlies gaan het vat uit. Die trek je af.'],
      ['P opslag = P in − P afname', 'Denkfout: het vat verliest ook warmte aan de omgeving.']] },
    bereken: g => g['Warmte naar vat'] - g.Warmteafname - g.Vatverlies,
    invullen: g => `P opslag = ${getal(g['Warmte naar vat'])} − ${getal(g.Warmteafname)} − ${getal(g.Vatverlies, 2)}`,
    fouten: [[g => g['Warmte naar vat'] - g.Warmteafname, 'Je vergeet het vatverlies. Trek dat ook af.'],
      [g => g['Warmte naar vat'] + g.Warmteafname + g.Vatverlies, 'Je telt alles op. Afname en verlies gaan eraf.']],
    geldig: (g, p, a) => g['Warmte naar vat'] > 0.3 && Math.abs(a) > 0.2, tol: 0.05, absTol: 0.06
  }, {
    id: 'zonvermogen', niveau: 1, doel: 'Opgenomen zonvermogen', eenheid: 'kW', digits: 1,
    gegeven: ['sun', 'area'],
    vraag: () => 'De collector neemt 72% van het zonlicht op. Bereken het opgenomen zonvermogen.',
    formule: { juist: 'P = G × A × 0,72', fout: [
      ['P = G / A × 0,72', 'Denkfout: een groter oppervlak vangt meer licht. Vermenigvuldig met A.'],
      ['P = G × A', 'Denkfout: de collector neemt maar 72% op.']] },
    bereken: g => g.sun * g.area * 0.72 / 1000,
    invullen: g => `P = ${getal(g.sun, 0)} × ${getal(g.area)} × 0,72 = … W → deel door 1000 voor kW`,
    fouten: [[g => g.sun * g.area / 1000, 'Je vergeet de factor 0,72.']],
    geldig: (g, p, a) => a > 0.3, tol: 0.03
  }],
  airco: [{
    id: 'buiten', niveau: 0, doel: 'Warmteafgifte buiten', eenheid: 'kW', digits: 2,
    gegeven: ['Koelvermogen kamer', 'Elektrisch vermogen'],
    vraag: () => 'Bereken hoeveel warmte de buitenunit afgeeft.',
    formule: { juist: 'P buiten = P koeling + P elektrisch', fout: [
      ['P buiten = P koeling − P elektrisch', 'Denkfout: de stroom van de compressor wordt ook warmte. Die komt erbij.'],
      ['P buiten = P koeling', 'Denkfout: de compressor voegt energie toe. Die komt buiten ook vrij.']] },
    bereken: g => g['Koelvermogen kamer'] + g['Elektrisch vermogen'],
    invullen: g => `P buiten = ${getal(g['Koelvermogen kamer'], 2)} + ${getal(g['Elektrisch vermogen'], 2)}`,
    fouten: [[g => g['Koelvermogen kamer'] - g['Elektrisch vermogen'], 'Je trekt de stroom af. Die komt er juist bij.']],
    geldig: (g, p, a) => g['Elektrisch vermogen'] > 0.1, tol: 0.03, absTol: 0.06
  }, {
    id: 'cop', niveau: 1, doel: 'Koel-COP (compressor aan)', eenheid: '', digits: 2,
    gegeven: ['Koelvermogen kamer', 'Elektrisch vermogen'],
    vraag: () => 'Bereken de COP voor koelen.',
    formule: { juist: 'COP = P koeling / P elektrisch', fout: [
      ['COP = P elektrisch / P koeling', 'Denkfout: de COP zegt hoeveel koeling je per kW stroom krijgt. Koeling staat boven.'],
      ['COP = P koeling − P elektrisch', 'Denkfout: de COP is een verhouding, geen verschil.']] },
    bereken: g => g['Koelvermogen kamer'] / g['Elektrisch vermogen'],
    invullen: g => `COP = ${getal(g['Koelvermogen kamer'], 2)} / ${getal(g['Elektrisch vermogen'], 2)}`,
    fouten: [[g => g['Elektrisch vermogen'] / g['Koelvermogen kamer'], 'Je deelt andersom. Koeling staat boven de deelstreep.']],
    geldig: (g, p, a) => g['Elektrisch vermogen'] > 0.1 && a > 0.5, tol: 0.04, absTol: 0.05
  }],
};

const WAAROM = {
  cv: { 'supply:Retourwater': 'Heter aanvoerwater geeft meer warmte af, maar komt ook warmer terug.',
    'flow:Retourwater': 'Sneller stromend water heeft minder tijd om af te koelen in de radiator.' },
  airco: { 'outside:Koel-COP (compressor aan)': 'De condensor moet warmer zijn dan buiten. Een grotere temperatuursprong kost meer stroom per kW koeling.' },
};

function begrip(les) {
  // De handgeschreven vragen van het lab (begripvragen; tellen niet als modelvraag).
  const uit = [];
  for (const n of [1, 3]) {
    for (const [i, q] of les.questions(n).entries()) {
      if (q.wrong) { if (n === 1) uit.push({ prompt: q.prompt, correct: q.good, options: [q.good, ...q.wrong], feedback: q.why, level: i < 3 ? 0 : 1 }); }
      else uit.push({ prompt: q.prompt, answer: q.good, unit: q.unit, tolerance: 0.051, feedback: q.why, level: 0 });
    }
  }
  return uit;
}

export const oefenmodules = Object.fromEntries(Object.entries(lessen).map(([id, les]) => {
  const module = {
    id, title: les.title,
    inputs: velden(les),
    model: (params) => stand(id, params, params._storing),
    metrics: r => metingen(les, r),
    draw: () => labelSvg(LABELS[id] ?? []),
    questions: begrip(les),
    oefenen: {
      tijd: 0,
      uitsluiten: ['Kamer', 'Begintemperatuur vat'],
      waarom: WAAROM[id],
      reken: REKEN[id] ?? [],
      vragen: storingVragen(id),
    },
  };
  return [id, module];
}));
export { lesvragen };
