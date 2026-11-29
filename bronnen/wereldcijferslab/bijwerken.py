#!/usr/bin/env python3
"""Haal publieke bronreeksen op en vervang de momentopname pas na validatie."""
import argparse
import csv
import hashlib
import io
import json
import math
import os
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import UTC, date, datetime
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / 'site/aardrijkskunde/wereldcijferslab'
CATALOG = json.loads((LAB / 'indicatoren.json').read_text())
MANUAL_FILE = Path(__file__).with_name('handmatige-bronnen.json')
EU_MEMBERS = 'AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE'.split()
AREAS = tuple(CATALOG['areas'])
TODAY = datetime.now(UTC).date()
TARGET = LAB / 'momentopname.json'


def download(url):
    request = Request(url, headers={'User-Agent': 'Oefenlab Wereld in cijfers data updater'})
    for attempt in range(3):
        try:
            with urlopen(request, timeout=25) as response:
                content = response.read(4_000_001)
            if len(content) > 4_000_000:
                raise ValueError(f'Te grote bronrespons: {url}')
            return content
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def provenance(url, content, publication):
    return dict(api=url, retrieved=TODAY.isoformat(), publication=publication,
                sha256=hashlib.sha256(content).hexdigest())


def world_bank(code, areas=AREAS, date_filter=None):
    query = dict(source=2, format='json', per_page=300)
    if date_filter:
        query['date'] = date_filter
    url = f'https://api.worldbank.org/v2/country/{";".join(areas)}/indicator/{code}?{urlencode(query)}'
    content = download(url)
    header, records = json.loads(content)
    if header['pages'] != 1 or header['sourceid'] != '2' or header['total'] != len(records):
        raise ValueError(f'Onvolledige WDI-respons: {code}')
    seen = set()
    observations = {area: [] for area in areas}
    for record in records:
        area, year, value = record['countryiso3code'], int(record['date']), record['value']
        if (record['indicator']['id'] != code or area not in observations
                or (area, year) in seen or (area == 'EUU' and record['country']['value'] != 'European Union')):
            raise ValueError(f'Onverwachte WDI-selectie: {code}, {area}, {year}')
        seen.add((area, year))
        if value is not None:
            observations[area].append([year, value])
    return observations, provenance(url, content, header['lastupdated'])


def verify_eu_population(observations):
    year, value = max(observations['EUU'])
    members, meta = world_bank('SP.POP.TOTL', EU_MEMBERS, str(year))
    if any(len(rows) != 1 or rows[0][0] != year for rows in members.values()):
        raise ValueError('Onvolledige EU-27-ledenreeks')
    if abs(sum(rows[0][1] for rows in members.values()) - value) > 1:
        raise ValueError('WDI EUU wijkt af van de optelsom van de 27 EU-lidstaten')
    return dict(meta, year=year, members=EU_MEMBERS)


def eurostat(code):
    selection = dict(freq='A', geo='NL', age='TOTAL', sex='T', unit='NR', agedef='COMPLET')
    url = f'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{code}?{urlencode(selection)}'
    content = download(url)
    data = json.loads(content)
    if set(data['id']) != {*selection, 'time'} or data['source'] != 'ESTAT':
        raise ValueError(f'Onbekende Eurostat-dimensies: {code}')
    for dimension, expected in selection.items():
        index = data['dimension'][dimension]['category']['index']
        if index != {expected: 0}:
            raise ValueError(f'Onverwachte Eurostat-selectie: {dimension}: {index}')
    rows = [[int(year), data['value'][str(index)]]
            for year, index in data['dimension']['time']['category']['index'].items()
            if str(index) in data['value']]
    meta = dict(provenance(url, content, data['updated'][:10]),
                flags={year: data['status'][str(index)]
                       for year, index in data['dimension']['time']['category']['index'].items()
                       if str(index) in data.get('status', {})})
    return {'NLD': rows}, meta


def who(code):
    query = {'$filter': "Dim1 eq 'SEX_BTSX' and (SpatialDim eq 'NLD' or SpatialDim eq 'GLOBAL')"}
    url = f'https://ghoapi.azureedge.net/api/{code}?{urlencode(query)}'
    content = download(url)
    data = json.loads(content)
    if '@odata.nextLink' in data:
        raise ValueError('Onvolledige WHO-respons')
    rows = {'NLD': [], 'WLD': []}
    updates = []
    for record in data['value']:
        if (record['IndicatorCode'] != code or record['Dim1'] != 'SEX_BTSX'
                or record['Dim2'] != 'AGEGROUP_YEARS18-PLUS' or record['TimeDimType'] != 'YEAR'
                or record['SpatialDim'] not in ('NLD', 'GLOBAL')):
            raise ValueError('Onverwachte WHO-dimensie of selectie')
        area = 'NLD' if record['SpatialDim'] == 'NLD' else 'WLD'
        if record['NumericValue'] is not None:
            rows[area].append([record['TimeDim'], record['NumericValue'], record['Low'], record['High']])
            updates.append(record['Date'][:10])
    return rows, provenance(url, content, max(updates))


def forest(code):
    base = f'https://ourworldindata.org/grapher/{code}'
    url = f'{base}.csv?tab=chart'
    content = download(url)
    meta_url = f'{base}.metadata.json'
    metadata = json.loads(download(meta_url))
    column, = metadata['columns'].values()
    if (column['shortName'] != 'tree_cover_loss_ha__category_total'
            or column['unit'] != 'hectares' or 'Global Forest Watch' not in column['citationShort']):
        raise ValueError('De bosreeks heeft een nieuwe definitie')
    reader = csv.DictReader(io.StringIO(content.decode('utf-8')))
    if reader.fieldnames != ['Entity', 'Code', 'Year', 'Total']:
        raise ValueError('Onbekende indeling CSV bosreeks')
    buckets = {area: {} for area in [*EU_MEMBERS, 'OWID_WRL']}
    for row in reader:
        area = row['Code']
        if area in buckets:
            year = int(row['Year'])
            if year in buckets[area]:
                raise ValueError('Dubbel meetjaar in bosreeks')
            value = float(row['Total'])
            if not math.isfinite(value) or value < 0:
                raise ValueError('Ongeldige bronwaarde in bosreeks')
            buckets[area][year] = value
    common = set.intersection(*(set(buckets[area]) for area in EU_MEMBERS))
    return {
        'NLD': sorted(buckets['NLD'].items()),
        'WLD': sorted(buckets['OWID_WRL'].items()),
        'EUU': [[year, sum(buckets[area][year] for area in EU_MEMBERS)] for year in sorted(common)]
    }, dict(provenance(url, content, column['lastUpdated']), metadata=meta_url)


def validate_rows(source, rows):
    """Maak elke reeks oplopend en verwerp onder meer duplicaten en ongeldige marges."""
    if not set(rows) <= set(AREAS) or not any(rows.values()):
        raise ValueError(f'Ongeldige dekking: {source["code"]}')
    output = {}
    for area in AREAS:
        clean = []
        seen = set()
        for row in rows.get(area, []):
            year, *values = row
            expected_length = 3 if source['provider'] == 'who' else 1
            if (type(year) is not int or not 1900 <= year <= TODAY.year or year in seen
                    or len(values) != expected_length
                    or not all(type(value) in (float, int) and math.isfinite(value)
                               and 0 <= value <= source['max'] for value in values)
                    or (len(values) == 3 and not values[1] <= values[0] <= values[2])):
                raise ValueError(f'Ongeldige bronwaarde: {source["code"]}, {area}, {row}')
            seen.add(year)
            clean.append(list(row))
        if clean:
            output[area] = sorted(clean)
    return output


def check_changes(key, old, new):
    """Zet onverwachte herzieningen en gaten in de bestaande gegevens stil voor review."""
    for area, rows in old.items():
        by_year = {year: value for year, value, *_ in new.get(area, [])}
        for year, value, *_ in rows:
            if year not in by_year:
                raise ValueError(f'{key} {area} {year}: eerder meetpunt ontbreekt')
            changed = abs(by_year[year] - value)
            if changed > max(0.35 * value, 0.25):
                raise ValueError(f'{key} {area} {year}: grote herziening ({value} → {by_year[year]})')
        old_year, old_value, *_ = rows[-1]
        for year, value in sorted(by_year.items()):
            if year > old_year:
                if abs(value - old_value) > max(0.6 * old_value, 0.5):
                    raise ValueError(f'{key} {area} {year}: sprong in nieuwe waarde ({old_value} → {value})')
                old_year, old_value = year, value


def build_snapshot(old, allow_revisions=False):
    manual_content = MANUAL_FILE.read_bytes()
    manual = json.loads(manual_content)
    readers = dict(wdi=world_bank, eurostat=eurostat, who=who, owid=forest)
    sources = CATALOG['sources']

    def import_source(item):
        key, source = item
        if key in manual:
            ref = manual[key]
            meta = dict(provenance(source['url'], manual_content, ref['publication']), retrieved=ref['retrieved'])
            if source['provider'] == 'reference':
                parameters = ref['parameters']
                if (set(parameters) != {'irradianceWm2', 'radiusKm'}
                        or not 1300 <= parameters['irradianceWm2'] <= 1450
                        or not 6300 <= parameters['radiusKm'] <= 6450):
                    raise ValueError('Ongeldige NASA-modelparameters')
                return key, dict(parameters=parameters, provenance=meta)
            rows = ref['observations']
        else:
            rows, meta = readers[source['provider']](source['code'])
        rows = validate_rows(source, rows)
        previous = old.get('series', {}).get(key, {})
        if not allow_revisions:
            check_changes(key, previous.get('observations', {}), rows)
        if key == 'population':
            meta['euVerification'] = verify_eu_population(rows)
        if previous.get('observations') == rows:
            return key, previous
        return key, dict(observations=rows, provenance=meta)

    with ThreadPoolExecutor(max_workers=6) as pool:
        series = dict(pool.map(import_source, sources.items()))
    if old.get('series') == series:
        return old
    return dict(schema=1, retrieved=TODAY.isoformat(), series=series)


def write_snapshot(target, snapshot):
    with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', dir=target.parent, delete=False) as temp:
        path = Path(temp.name)
        try:
            json.dump(snapshot, temp, ensure_ascii=False, indent=2, allow_nan=False)
            temp.write('\n')
            temp.close()
            os.replace(path, target)
        finally:
            path.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Meld wijzigingen zonder bestand te vervangen')
    parser.add_argument('--allow-reviewed-revisions', action='store_true',
                        help='Alleen lokaal gebruiken na handmatige controle van grote herzieningen')
    args = parser.parse_args()
    old = json.loads(TARGET.read_text()) if TARGET.exists() else {}
    candidate = build_snapshot(old, args.allow_reviewed_revisions)
    if old == candidate:
        print('Geen wijzigingen in bronwaarden.')
    else:
        changed = [key for key, value in candidate['series'].items() if old.get('series', {}).get(key) != value]
        print('Gewijzigde reeksen:', ', '.join(changed))
        if not args.check:
            write_snapshot(TARGET, candidate)


if __name__ == '__main__':
    main()
