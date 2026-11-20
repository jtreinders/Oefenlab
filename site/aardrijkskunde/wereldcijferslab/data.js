const areas = ['NLD', 'EUU', 'WLD'];
const providers = ['wdi', 'eurostat', 'who', 'owid', 'manual', 'reference'];
const calculations = ['source', 'perThousand', 'perHundredThousand', 'percent', 'energyPer',
  'energyTotal', 'percentAboveThreshold', 'aboveThreshold', 'solar'];
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export function validateData(catalog, snapshot) {
  if (catalog?.schema !== 1 || snapshot?.schema !== 1 || !datePattern.test(snapshot.retrieved)
      || Object.keys(catalog.areas).join() !== areas.join()) {
    throw new Error('Onbekende dataset of gebiedsindeling.');
  }

  const codes = new Set();
  for (const indicator of catalog.indicators) {
    const {code, name, category, kind, definition, lesson, period, method, uncertainty, views} = indicator;
    if (!/^[a-z0-9-]+$/.test(code) || codes.has(code) || !name || !catalog.categories[category]
        || !kind || !definition || !lesson || !method || !uncertainty || !period || !views.absolute) {
      throw new Error('Onvolledige indicatormetadata.');
    }
    codes.add(code);
    for (const {series, unit, digits, calculation} of Object.values(views)) {
      if (!unit || !Number.isInteger(digits) || digits < 0 || digits > 3 || !calculations.includes(calculation)
          || !series.length || series.some(key => !catalog.sources[key])) {
        throw new Error(`Ongeldige eenheid of reeks voor ${code}.`);
      }
    }
  }

  for (const [key, source] of Object.entries(catalog.sources)) {
    const series = snapshot.series[key];
    const provenance = series?.provenance;
    if (!providers.includes(source.provider) || !source.organization || !source.code
        || !source.terms || !source.url.startsWith('https://') || !source.licenseUrl.startsWith('https://')
        || !provenance?.api.startsWith('https://') || !datePattern.test(provenance.retrieved)
        || !/^[a-f0-9]{64}$/.test(provenance.sha256)) {
      throw new Error(`Brongegevens ontbreken voor ${key}.`);
    }
    if (source.provider === 'reference') {
      const {irradianceWm2, radiusKm} = series.parameters;
      if (!(irradianceWm2 >= 1300 && irradianceWm2 <= 1450 && radiusKm >= 6300 && radiusKm <= 6450)) {
        throw new Error('Onbekende referentieparameters voor zonne-energie.');
      }
      continue;
    }
    const entries = Object.entries(series.observations);
    if (!entries.length || entries.some(([area, rows]) => !areas.includes(area) || !rows.length)) {
      throw new Error(`Gebiedsgegevens ontbreken voor ${key}.`);
    }
    for (const [, rows] of entries) {
      let lastYear = 1899;
      for (const [year, ...values] of rows) {
        if (!Number.isInteger(year) || year <= lastYear || year > Number(snapshot.retrieved.slice(0, 4))
            || values.length !== (source.provider === 'who' ? 3 : 1)
            || values.some(value => !Number.isFinite(value) || value < 0 || value > source.max)
            || (values.length === 3 && (values[1] > values[0] || values[0] > values[2]))) {
          throw new Error(`Ongeldige bronwaarde in ${key}.`);
        }
        lastYear = year;
      }
    }
  }
  const members = snapshot.series.population.provenance.euVerification?.members;
  if (members?.length !== 27 || new Set(members).size !== 27 || !members.includes('NLD')
      || members.includes('GBR')) {
    throw new Error('De samenstelling van EU-27 is niet gecontroleerd.');
  }
  return {catalog, snapshot};
}

async function readJson(name) {
  const response = await fetch(new URL(name, import.meta.url));
  if (!response.ok) throw new Error(`Ophalen van ${name} mislukt.`);
  return response.json();
}

export async function loadData() {
  const [catalog, snapshot] = await Promise.all(['indicatoren.json', 'momentopname.json'].map(readJson));
  return validateData(catalog, snapshot);
}

export function getIndicator(data, code) {
  return data.catalog.indicators.find(indicator => indicator.code === code);
}
