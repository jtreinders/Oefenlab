#!/usr/bin/env python3
"""Valideer, exporteer en bevestig het ontwikkellogboek van Oefenlab."""
import argparse
from datetime import date, datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
BRON = Path('overdracht/logboek.json')
PUBLIEK = Path('wat-is-er-nieuw/berichten.json')
TYPEN = {'nieuw', 'verbeterd', 'opgelost'}
HOSTS = ('https://jtreinders.nl', 'https://www.jtreinders.nl')
# De hosting geeft soms een wachtpagina met HTTP 200 in plaats van het bestand (#1704).
# Een andere User-Agent helpt daar niet tegen; even wachten en opnieuw ophalen wel.
USER_AGENT = 'Mozilla/5.0 (compatible; Oefenlab-logboek/1.0; +https://jtreinders.nl/)'
WACHTPAGINA = re.compile(rb'<title>\s*One moment, please', re.I)
PAUZES = (3, 6, 12, 20)
VELDEN = {
    'id', 'publicatiedatum', 'titel', 'omschrijving', 'vak', 'lab', 'onderdeel',
    'url', 'type', 'prs', 'status', 'publicatiebewijs', 'bewijsbestanden',
}


def vandaag():
    return datetime.now(ZoneInfo('Europe/Amsterdam')).date()


def tekst(waarde):
    return isinstance(waarde, str) and bool(waarde.strip()) and waarde.strip() == waarde


def bestand(url):
    """Geef het fysieke bestand voor een relatief sitepad, met optionele deeplink."""
    if not tekst(url):
        raise ValueError('URL ontbreekt of is ongeldig')
    pad = urlsplit(url)
    if (pad.netloc or pad.scheme or
            not re.fullmatch(r'[a-zA-Z0-9_./-]+', pad.path) or
            any(deel in ('', '.', '..') for deel in pad.path.rstrip('/').split('/'))):
        raise ValueError(f'onveilig sitepad: {url}')
    return pad.path + 'index.html' if pad.path.endswith('/') else pad.path


def dag(waarde):
    if not isinstance(waarde, str) or not re.fullmatch(r'\d{4}-\d{2}-\d{2}', waarde):
        raise ValueError('gebruik een geldige datum in JJJJ-MM-DD')
    return date.fromisoformat(waarde)


def laad_catalogus(site):
    script = 'global.window={};require(process.argv[1]);console.log(JSON.stringify({v:window.VAKKEN,o:window.ONDERDELEN}))'
    return json.loads(subprocess.check_output(['node', '-e', script, str(site / 'onderdelen.js')]))


def projecteer(berichten, site, catalogus):
    """Valideer de redactiebron en bouw uitsluitend het openbare gegevensbestand."""
    if not isinstance(berichten, list):
        raise ValueError('verwacht een lijst met berichten')
    vakken = {vak['id'] for vak in catalogus['v']}
    # Een lab kan bij meer vakken een tegel hebben: per bestand de tegel van elk vak (#1855).
    labs = {}
    for tegel in catalogus['o']:
        if tegel.get('bestand'):
            labs.setdefault(tegel['bestand'], {}).setdefault(tegel['vak'], tegel)
    ids, groepen, publiek = set(), set(), []

    for bericht in berichten:
        if not isinstance(bericht, dict) or bericht.keys() != VELDEN:
            raise ValueError(f'verkeerde velden voor {bericht.get("id", "?") if isinstance(bericht, dict) else "bericht"}')
        id_ = bericht['id']
        if not isinstance(id_, str) or not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', id_) or id_ in ids:
            raise ValueError(f'ongeldige of dubbele ID: {id_}')
        ids.add(id_)
        try:
            vak, lab = bericht['vak'], bericht['lab']
            url, onderdeel = bericht['url'], bericht['onderdeel']
            if not all(tekst(bericht[k]) for k in ('titel', 'omschrijving')):
                raise ValueError('titel en omschrijving zijn verplicht')
            if vak is not None and vak not in vakken:
                raise ValueError(f'onbekend vak: {vak}')
            if lab is not None:
                if vak not in labs.get(lab, {}):
                    raise ValueError(f'onbekend lab voor dit vak: {lab}')
                if onderdeel is not None:
                    raise ValueError('gebruik de onderdeelnaam uit de catalogus')
                onderdeel = labs[lab][vak]['titel']
                if url is not None and bestand(url) != bestand(lab):
                    raise ValueError('lab-URL mag alleen een deeplink binnen het lab zijn')
                url = lab if url is None else url
            elif not tekst(onderdeel):
                raise ValueError('zonder lab is de naam van het onderdeel verplicht')
            if url is not None and not (site / bestand(url)).is_file():
                raise ValueError(f'URL bestaat niet: {url}')
            if bericht['type'] not in TYPEN:
                raise ValueError('onbekend wijzigingstype')
            prs = bericht['prs']
            if (not isinstance(prs, list) or not prs or
                    any(type(pr) is not int or pr < 1 for pr in prs) or len(set(prs)) != len(prs)):
                raise ValueError('geef unieke, positieve PR-nummers op')
            bewijs = bericht['bewijsbestanden']
            if not isinstance(bewijs, list) or any(
                bestand(pad) != pad or not (site / pad).is_file() for pad in bewijs
            ) or len(set(bewijs)) != len(bewijs):
                raise ValueError('bewijsbestanden moeten unieke, bestaande sitepaden zijn')

            datum = bericht['publicatiedatum']
            bron = bericht['publicatiebewijs']
            if bericht['status'] == 'concept':
                if datum is not None or bron is not None or not bewijs:
                    raise ValueError('een concept heeft bewijsbestanden en lege publicatievelden')
                continue
            if bericht['status'] != 'gepubliceerd':
                raise ValueError('onbekende publicatiestatus')
            if dag(datum) > vandaag() or not tekst(bron):
                raise ValueError('gebruik een geslaagde publicatie met bewijs en een datum tot en met vandaag')
            # Eén bericht per lab per dag, ook als het lab bij meer vakken staat.
            groep = (datum, lab) if lab else (datum, vak, onderdeel)
            if groep in groepen:
                raise ValueError('voeg berichten over hetzelfde onderdeel op dezelfde datum samen')
            groepen.add(groep)
            publiek.append({k: bericht[k] for k in ('id', 'publicatiedatum', 'vak', 'type', 'titel', 'omschrijving')}
                          | {'onderdeel': onderdeel, 'url': url})
        except (TypeError, ValueError) as exc:
            raise ValueError(f'{id_}: {exc}') from exc

    # Latere vermeldingen in de redactiebron komen bij dezelfde datum eerst.
    return sorted(reversed(publiek), key=lambda bericht: bericht['publicatiedatum'], reverse=True)


def jsontekst(gegevens):
    return json.dumps(gegevens, ensure_ascii=False, indent=2) + '\n'


def controleer(site, catalogus):
    bron = json.loads((site.parent / BRON).read_text(encoding='utf-8'))
    verwacht = jsontekst(projecteer(bron, site, catalogus))
    if (site / PUBLIEK).read_text(encoding='utf-8') != verwacht:
        raise ValueError('openbaar bestand is verouderd. Draai python3 tools/logboek.py export')


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, stdout=subprocess.PIPE, check=True).stdout


class GeenRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def haal_op(host, pad, opener=None, slaap=time.sleep):
    """Haal een bestand live op en probeer het opnieuw als de hosting een wachtpagina geeft."""
    for pauze in (*PAUZES, None):
        inhoud = haal_een_keer_op(host, pad, opener)
        if not WACHTPAGINA.search(inhoud[:20000]):
            return inhoud
        if pauze is not None:
            slaap(pauze)
    raise ValueError(f'{host}/{pad}: de hosting blijft een wachtpagina geven; probeer het later opnieuw')


def haal_een_keer_op(host, pad, opener=None):
    if host not in HOSTS or bestand(pad) != pad:
        raise ValueError(f'onveilig bewijsadres: {host}/{pad}')
    opener = opener or build_opener(GeenRedirect())
    headers = {'Cache-Control': 'no-cache', 'User-Agent': USER_AGENT}
    url = f'{host}/{pad}'
    try:
        antwoord = opener.open(Request(url, headers=headers), timeout=20)
    except HTTPError as exc:
        doel = f'{HOSTS[0]}/{pad}'
        if host != HOSTS[1] or exc.code != 301 or exc.headers.get_all('Location') != [doel]:
            exc.close()
            raise
        exc.close()
        # Dezelfde opener weigert elke eventuele tweede omleiding.
        url = doel
        antwoord = opener.open(Request(url, headers=headers), timeout=20)
    with antwoord:
        if antwoord.url != url or antwoord.status != 200:
            raise ValueError(f'{host}/{pad} geeft geen directe HTTP 200 voor het bewijsbestand')
        return antwoord.read()


def digest(inhoud):
    return hashlib.sha256(inhoud).hexdigest()


def bevestig(berichten, uitgeleverd, commit, datum, ids, lees_live, lees_git):
    """Geef alleen expliciet gekozen, ongewijzigde concepten vrij."""
    if not ids or len(ids) != len(set(ids)):
        raise ValueError('kies één of meer unieke bericht-ID’s')
    lokaal = {bericht['id']: bericht for bericht in berichten}
    live_ids = {bericht['id']: bericht for bericht in uitgeleverd}
    kandidaten = []
    for id_ in ids:
        bericht = lokaal.get(id_)
        if bericht is None:
            raise ValueError(f'onbekend bericht-ID: {id_}')
        if bericht['status'] == 'gepubliceerd':
            continue  # Herhalen verandert bestaande publicatiedatums nooit.
        if live_ids.get(id_) != bericht or not bericht['bewijsbestanden']:
            raise ValueError(f'{id_}: geen identiek uitgeleverd concept met bewijsbestanden')
        kandidaten.append(bericht)
    if not kandidaten:
        return berichten

    paden = {'index.html', PUBLIEK.as_posix()} | {pad for bericht in kandidaten for pad in bericht['bewijsbestanden']}
    verwacht = {pad: digest(lees_git(pad)) for pad in sorted(paden)}
    begin = {host: lees_live(host, 'versie.json') for host in HOSTS}
    manifests = {host: json.loads(raw) for host, raw in begin.items()}
    for host, manifest in manifests.items():
        sftp = set(manifest) == {'commit', 'sha256'} if isinstance(manifest, dict) else False
        if (not isinstance(manifest, dict) or manifest.get('commit') != commit or
                not isinstance(manifest.get('sha256'), dict) or
                not (sftp or manifest.get('werkmap_gewijzigd') is False)):
            raise ValueError(f'{host} draait niet de opgegeven schone Git-versie')
    if manifests[HOSTS[0]] != manifests[HOSTS[1]]:
        raise ValueError('de twee hostnamen geven verschillende manifesten')
    for host, manifest in manifests.items():
        for pad, hash_ in verwacht.items():
            if manifest['sha256'].get(pad) != hash_ or digest(lees_live(host, pad)) != hash_:
                raise ValueError(f'{host}/{pad} komt niet overeen met Git')
    einde = {host: lees_live(host, 'versie.json') for host in HOSTS}
    if einde != begin:
        raise ValueError('de live site is tijdens de controle van versie gewisseld')

    ids = {bericht['id'] for bericht in kandidaten}
    return [
        bericht | {
            'status': 'gepubliceerd',
            'publicatiedatum': datum.isoformat(),
            'publicatiebewijs': f'Git-versie {commit}, live manifest en bestandsinhoud op beide adressen gecontroleerd.',
            'bewijsbestanden': [],
        } if bericht['id'] in ids else bericht
        for bericht in berichten
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    opdrachten = parser.add_subparsers(dest='opdracht', required=True)
    opdrachten.add_parser('export', help='Werk de openbare JSON bij vanuit de redactiebron')
    bevestiging = opdrachten.add_parser('bevestig', help='Bevestig berichten uit een gecontroleerde live versie')
    bevestiging.add_argument('commit', help='Volledige SHA van de huidige live commit')
    bevestiging.add_argument('--datum', required=True, help='Werkelijke publicatiedag (Nederlandse tijd, JJJJ-MM-DD)')
    bevestiging.add_argument('--id', dest='ids', action='append', required=True,
                              help='Bericht-ID (herhaal voor elk concept met dezelfde publicatiedag)')
    bevestiging.add_argument('--alleen-controleren', action='store_true',
                              help='Controleer het bewijs zonder bestanden te wijzigen')
    args = parser.parse_args()
    site = ROOT / 'site'
    bron = ROOT / BRON
    try:
        berichten = json.loads(bron.read_text(encoding='utf-8'))
        catalogus = laad_catalogus(site)
        projecteer(berichten, site, catalogus)
        if args.opdracht == 'bevestig':
            datum = dag(args.datum)
            if not re.fullmatch(r'[a-f0-9]{40}', args.commit) or datum > vandaag():
                raise ValueError('gebruik een volledige commit-SHA en een datum tot en met vandaag')
            try:
                git('merge-base', '--is-ancestor', args.commit, 'origin/main')
            except subprocess.CalledProcessError as exc:
                raise ValueError('pakketcommit staat niet op origin/main; haal eerst actuele main op') from exc
            vroegste = datetime.fromisoformat(git('show', '-s', '--format=%cI', args.commit).decode().strip())
            if datum < vroegste.astimezone(ZoneInfo('Europe/Amsterdam')).date():
                raise ValueError('publicatiedatum valt vóór de pakketcommit')
            uitgeleverd = json.loads(git('show', f'{args.commit}:{BRON.as_posix()}'))
            bijgewerkt = bevestig(berichten, uitgeleverd, args.commit, datum, args.ids, haal_op,
                                  lambda pad: git('show', f'{args.commit}:site/{pad}'))
            publiek = projecteer(bijgewerkt, site, catalogus)
            if bijgewerkt == berichten:
                print('Geen nieuwe berichten bevestigd.')
                return
            gewijzigd = [na['id'] for voor, na in zip(berichten, bijgewerkt) if voor != na]
            if args.alleen_controleren:
                print(f'Live bewijs gecontroleerd ({datum}): {", ".join(gewijzigd)}. Niets geschreven.')
                return
            bron.write_text(jsontekst(bijgewerkt), encoding='utf-8')
        else:
            publiek = projecteer(berichten, site, catalogus)
        (site / PUBLIEK).write_text(jsontekst(publiek), encoding='utf-8')
        print(f'{len(publiek)} openbare logboekberichten')
    except (OSError, URLError, AttributeError, KeyError, TypeError, ValueError, subprocess.CalledProcessError) as exc:
        parser.exit(1, f'Logboek: {exc}\n')


if __name__ == '__main__':
    main()
