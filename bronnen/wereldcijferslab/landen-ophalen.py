#!/usr/bin/env python3
"""Haalt de landcijfers voor 'Vergelijk twee landen' op bij de Wereldbank (WDI, CC BY 4.0).

Schrijft site/aardrijkskunde/wereldcijferslab/landen.json met per waarde het peiljaar.
Per land en indicator: de nieuwste waarde die er is. Ontbreekt een waarde, dan blijft die leeg.
Gebruik: python3 bronnen/wereldcijferslab/landen-ophalen.py
"""
import datetime, json, pathlib, re, time, urllib.request

LANDEN = {
    'NLD': 'Nederland', 'BEL': 'België', 'DEU': 'Duitsland', 'FRA': 'Frankrijk', 'GBR': 'Verenigd Koninkrijk', 'ESP': 'Spanje',
    'ITA': 'Italië', 'GRC': 'Griekenland', 'POL': 'Polen', 'ROU': 'Roemenië', 'NOR': 'Noorwegen', 'SWE': 'Zweden', 'ISL': 'IJsland',
    'CHE': 'Zwitserland', 'UKR': 'Oekraïne', 'RUS': 'Rusland', 'TUR': 'Turkije', 'MAR': 'Marokko', 'TUN': 'Tunesië', 'EGY': 'Egypte',
    'SDN': 'Soedan', 'ETH': 'Ethiopië', 'KEN': 'Kenia', 'NGA': 'Nigeria', 'GHA': 'Ghana', 'NER': 'Niger', 'COD': 'Congo-Kinshasa', 'ZAF': 'Zuid-Afrika',
    'SAU': 'Saudi-Arabië', 'KAZ': 'Kazachstan', 'UZB': 'Oezbekistan', 'IND': 'India', 'BGD': 'Bangladesh', 'NPL': 'Nepal', 'CHN': 'China',
    'JPN': 'Japan', 'IDN': 'Indonesië', 'VNM': 'Vietnam', 'AUS': 'Australië', 'USA': 'Verenigde Staten', 'CAN': 'Canada', 'MEX': 'Mexico',
    'COL': 'Colombia', 'BRA': 'Brazilië', 'PER': 'Peru', 'CHL': 'Chili', 'ARG': 'Argentinië', 'SUR': 'Suriname',
}
# naam in landen.json: (WDI-code, aantal decimalen)
REEKSEN = {
    'inwoners': ('SP.POP.TOTL', 0), 'oppervlakte': ('AG.LND.TOTL.K2', 0), 'dichtheid': ('EN.POP.DNST', 1), 'stedelijk': ('SP.URB.TOTL.IN.ZS', 1),
    'geboorte': ('SP.DYN.CBRT.IN', 1), 'sterfte': ('SP.DYN.CDRT.IN', 1), 'levensverwachting': ('SP.DYN.LE00.IN', 1),
    'bbp': ('NY.GDP.PCAP.PP.CD', 0), 'neerslag': ('AG.LND.PRCP.MM', 0), 'zoetwater': ('ER.H2O.INTR.PC', 0), 'co2': ('EN.GHG.CO2.PC.CE.AR5', 2),
    'bbptotaal': ('NY.GDP.MKTP.PP.CD', 0), 'zoetwatertotaal': ('ER.H2O.INTR.K3', 1), 'co2totaal': ('EN.GHG.CO2.MT.CE.AR5', 1),
}
DOEL = pathlib.Path(__file__).resolve().parents[2] / 'site/aardrijkskunde/wereldcijferslab/landen.json'


def haal(url):
    for poging in range(5):
        try:
            return json.load(urllib.request.urlopen(url, timeout=60))
        except Exception as fout:
            laatste = fout
            time.sleep(3 * (poging + 1))
    raise SystemExit(f'Mislukt: {url}: {laatste}')


def main():
    waarden = {land: {} for land in LANDEN}
    bronnen = {}
    for naam, (code, decimalen) in REEKSEN.items():
        kop, rijen = haal(f'https://api.worldbank.org/v2/country/{";".join(LANDEN)}/indicator/{code}?format=json&mrnev=1&per_page=200&source=2')
        if kop['pages'] != 1 or kop['total'] != len(rijen):
            raise SystemExit(f'Onvolledig antwoord: {code}')
        meta = haal(f'https://api.worldbank.org/v2/indicator/{code}?format=json&source=2')[1][0]
        bronnen[naam] = {'code': code, 'naam': meta['name'], 'oorsprong': meta['sourceOrganization'].split(', uri')[0].split(', publisher')[0][:200], 'bijgewerkt': kop['lastupdated']}
        for rij in rijen:
            waarde = round(rij['value'], decimalen)
            waarden[rij['countryiso3code']][naam] = [int(waarde) if decimalen == 0 else waarde, int(rij['date'])]
        print(naam, code, len(rijen), 'van', len(LANDEN), 'jaren', sorted({r['date'] for r in rijen}))
    uit = {'bron': 'Wereldbank, World Development Indicators', 'licentie': 'CC BY 4.0', 'opgehaald': datetime.date.today().isoformat(), 'reeksen': bronnen,
           'landen': {land: {'naam': LANDEN[land], **waarden[land]} for land in LANDEN}}
    regels = json.dumps(uit, ensure_ascii=False, indent=1)
    regels = re.sub(r'\[\s+([-\d.]+),\s+(\d{4})\s+\]', r'[\1, \2]', regels)
    DOEL.write_text(regels + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
