import {formatNumber, history, populationBalance} from './berekeningen.js';
import {getIndicator} from './data.js';
import {element, sourceLink} from './interface.js';
import {annualBaseline, annualReading, currentPopulationReading, estimateDescription, utcYear} from './tellers.js';

export const bevolkingslabHref = '../bevolkingslab/index.html';

export function mountPopulationModel() {
  const form = document.querySelector('#model-form');
  const output = document.querySelector('#model-result');
  function calculate() {
    const fields = new FormData(form);
    const values = ['start', 'births', 'deaths', 'immigration', 'emigration'].map(name => Number(fields.get(name)));
    const balance = populationBalance(...values);
    output.textContent = balance
      ? `Eindstand ${formatNumber(balance.end)} inwoners. Natuurlijke groei ${formatNumber(balance.natural)}. Migratiesaldo ${formatNumber(balance.migration)}.`
      : 'De eindstand wordt negatief. Verlaag de uitstroom of verhoog de beginstand.';
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    calculate();
  });
  calculate();
}

const monitorRows = [
  ['population', 'Gepubliceerde bevolkingsstand'],
  ['current', 'Geschatte huidige bevolking'],
  ['births', 'Geschatte geboorten dit jaar'],
  ['deaths', 'Geschatte sterfgevallen dit jaar'],
  ['immigration', 'Geschatte immigratie dit jaar'],
  ['emigration', 'Geschatte emigratie dit jaar'],
  ['natural', 'Geschatte natuurlijke groei dit jaar'],
  ['migration', 'Geschat migratiesaldo dit jaar'],
];

export function populationMonitor(container, data, area) {
  const input = Object.fromEntries(['population', 'births', 'deaths', 'immigration', 'emigration'].map(code => [
    code, history(data, getIndicator(data, code), area),
  ]));
  const period = element('p', {class: 'ol-muted', id: 'monitor-period'});
  const list = element('dl', {class: 'monitor-grid'});
  const nodes = new Map();
  for (const [code, label] of monitorRows) {
    const value = element('strong', {class: 'monitor-value'});
    const meta = element('span', {class: 'monitor-source'});
    const rate = element('span', {class: 'monitor-rate'});
    nodes.set(code, {value, meta, rate});
    list.append(element('div', {'data-reading': code}, element('dt', {}, label), element('dd', {}, value, meta, rate)));
  }
  const stockSource = data.catalog.sources.population;
  const immigrationSource = data.catalog.sources.immigration;
  const emigrationSource = data.catalog.sources.emigration;
  const sources = [
    sourceLink(stockSource.url, 'Wereldbank en VN · bevolking'), ' · ',
    sourceLink(data.catalog.sources['birth-rate'].url, 'Wereldbank · geboorten'), ' · ',
    sourceLink(data.catalog.sources['death-rate'].url, 'Wereldbank · sterfte'),
  ];
  if (area === 'NLD') sources.push(' · ', sourceLink(immigrationSource.url, 'Eurostat immigratie'),
    ' · ', sourceLink(emigrationSource.url, 'Eurostat emigratie'));
  const method = element('details', {},
    element('summary', {}, 'Hoe rekenen we?'),
    element('p', {}, 'De jaarstand begint op 1 januari, 00.00 uur UTC. Elke seconde telt hetzelfde deel van een recent bronjaartotaal mee. Natuurlijke groei en migratiesaldo zijn verschillen tussen stromen uit hetzelfde bronjaar.'),
    element('p', {}, 'Voor de huidige bevolking trekken we de verandering tussen twee opeenvolgende medio-jaarstanden door, tot maximaal anderhalf jaar na de laatste stand. Het model neemt 1 juli als peildatum. Dit is een aparte schatting op basis van de totale groei.'),
    element('p', {}, 'De tellers lopen mee met de klok van je apparaat. Het modeltempo geeft aan hoeveel het cijfer per seconde, minuut of uur verandert. Het is een gemiddelde, geen meting.'),
    element('p', {}, 'Bronnen · ', ...sources));
  container.replaceChildren(
    element('h3', {id: 'monitor-title'}, `Bevolkingsmonitor · ${data.catalog.areas[area]}`),
    element('p', {}, 'De gepubliceerde stand blijft gelijk. De overige cijfers zijn modeluitkomsten met een gelijkmatig tempo.'),
    period, list, method,
    element('p', {class: 'ol-muted'}, 'Wereld in cijfers gebruikt officiële bronnen en gemarkeerde schattingen. In Bevolking kies je zelf de instellingen van een fictief scenario.'),
    element('a', {class: 'action-link', href: bevolkingslabHref}, 'Onderzoek bevolkingsverandering in Bevolking'));

  function setText(node, text) {
    if (node.textContent !== text) node.textContent = text;
  }

  function show(code, reading, source, missing) {
    const {value, meta, rate} = nodes.get(code);
    setText(value, reading ? (reading.perHour === undefined ? reading.value : `≈ ${reading.value}`) : 'Geen schatting');
    setText(meta, reading ? source : missing);
    setText(rate, reading?.perHour === undefined ? '' : estimateDescription(reading));
  }

  function showBalance(code, first, second, year, missing) {
    if (!first || !second || first.year !== second.year) {
      show(code, null, '', missing);
      return;
    }
    const reading = annualReading(area, {year: first.year, value: first.value - second.value}, year);
    show(code, reading, `Bronjaar ${reading.base}`, missing);
  }

  const latest = input.population.at(-1);
  if (latest) show('population', {value: formatNumber(latest.value)}, `Inwoners · medio ${latest.year} · Wereldbank`);
  else show('population', {value: 'Geen bronstand'}, 'Geen gepubliceerde stand beschikbaar.');
  const migrationMissing = {
    NLD: 'Geen recente broncijfers.',
    EUU: 'Geen bruikbare cijfers over de EU-buitengrens.',
    WLD: 'De wereld heeft geen buitengrens.',
  }[area];
  return timestamp => {
    const year = utcYear(timestamp);
    setText(period, `Jaartellers sinds 1 januari ${year.year} (UTC)`);
    const current = currentPopulationReading(input.population, timestamp);
    show('current', current, current ? `Inwoners · modelbasis medio ${current.previous} en ${current.base}` : '',
      'Geen twee opeenvolgende, voldoende recente bevolkingsstanden.');
    const missing = 'Geen recente broncijfers uit hetzelfde jaar.';
    const flow = {};
    for (const code of ['births', 'deaths', 'immigration', 'emigration']) {
      const baseline = annualBaseline(input[code], year);
      flow[code] = baseline;
      const reading = baseline ? annualReading(area, baseline, year) : null;
      show(code, reading, reading ? `Bronjaar ${reading.base}` : '',
        code.endsWith('migration') ? migrationMissing : 'Geen recente broncijfers.');
    }
    showBalance('natural', flow.births, flow.deaths, year, missing);
    showBalance('migration', flow.immigration, flow.emigration, year, area === 'NLD' ? missing : migrationMissing);
  };
}
