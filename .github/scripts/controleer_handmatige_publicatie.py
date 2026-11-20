#!/usr/bin/env python3
"""Vergelijk een oorspronkelijk Actions-pakket met beide publieke Oefenlab-hosts."""
import hashlib
import http.client
import io
import json
import os
import re
import time
import zipfile
import zlib
from datetime import datetime, timezone
from html import escape
from pathlib import Path, PurePosixPath
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlsplit
from urllib.request import Request, build_opener

from http_inhoud import MAX_BYTES, valideer
from rooktest_publicatie import GeenRedirect

HOSTS = ('https://jtreinders.nl', 'https://www.jtreinders.nl')
PAKKETWORKFLOW = '.github/workflows/controle-en-zip.yml'
ZIPNAAM = 'oefenlab-site.zip'
MAX_ZIP = 256 * 1024 * 1024
TIMEOUT = 10
INHOUDSVERSCHIL = 'inhoudsverschil'
NETWERKPROBLEEM = 'tijdelijk netwerkprobleem'
ONUITVOERBAAR = 'niet-uitvoerbare controle'
BASISPADEN = ('index.html', 'versie.json', 'robots.txt', 'sitemap.xml')
ASSET_TYPES = {
    '.css': {'text/css'},
    '.js': {'application/javascript', 'text/javascript'},
    '.json': {'application/json'},
}
BEREIK_FOUTEN = (URLError, OSError, http.client.HTTPException)


class Controlefout(ValueError):
    pass


class TijdelijkeGitHubFout(Controlefout):
    pass


def github_http_fout(bericht, status):
    fouttype = TijdelijkeGitHubFout if status == 429 or 500 <= status <= 599 else Controlefout
    return fouttype(f'{bericht}: HTTP {status}')


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def uniek_json(data):
    def object_zonder_dubbelen(items):
        resultaat = dict(items)
        if len(resultaat) != len(items):
            raise Controlefout('JSON bevat dubbele sleutels')
        return resultaat

    return json.loads(data, object_pairs_hook=object_zonder_dubbelen)


class GitHubPakket:
    """De API-headers blijven bij GitHub. De download-URL is tijdelijk ondertekend."""

    def __init__(self, repo, token):
        self.basis = f'https://api.github.com/repos/{repo}/actions'
        self.headers = {'Accept': 'application/vnd.github+json',
                        'X-GitHub-Api-Version': '2022-11-28',
                        'Authorization': f'Bearer {token}'}
        self.open = build_opener(GeenRedirect()).open

    def metadata(self, pad):
        try:
            with self.open(Request(self.basis + pad, headers=self.headers), timeout=TIMEOUT) as antwoord:
                data = antwoord.read(MAX_BYTES + 1)
                if len(data) > MAX_BYTES:
                    raise Controlefout('GitHub-metadata overschrijdt de limiet')
                resultaat = uniek_json(data)
                if not isinstance(resultaat, dict):
                    raise Controlefout('GitHub-metadata bevat geen JSON-object')
                return resultaat
        except HTTPError as fout:
            fout.close()
            raise github_http_fout(f'GitHub API {pad}', fout.code) from None

    def download(self, artifact_id):
        try:
            with self.open(Request(f'{self.basis}/artifacts/{artifact_id}/zip', headers=self.headers),
                           timeout=TIMEOUT):
                raise Controlefout('GitHub gaf geen tijdelijke download-URL voor het artifact')
        except HTTPError as fout:
            with fout:
                locatie = fout.headers.get('Location', '')
                url = urlsplit(locatie)
                if fout.code != 302:
                    raise github_http_fout('Artifactdownload via GitHub', fout.code) from None
                if url.scheme != 'https' or not url.hostname or url.username is not None:
                    raise Controlefout('GitHub gaf een ongeldige HTTPS-download-URL') from None
        try:
            with self.open(Request(locatie), timeout=30) as antwoord:
                return antwoord.read(MAX_ZIP + 1)
        except HTTPError as fout:
            fout.close()
            raise github_http_fout('Artifactdownload', fout.code) from None


def haal_pakket_op(github, run_id, commit, rapport):
    run = github.metadata(f'/runs/{run_id}')
    if (run.get('id') != run_id or run.get('path') != PAKKETWORKFLOW
            or run.get('event') != 'workflow_dispatch' or run.get('conclusion') != 'success'):
        raise Controlefout('Gebruik de run-ID van een geslaagde, handmatig gestarte Basiscontrole en downloadpakket')
    repo_id = run['repository']['id']
    if run['head_repository']['id'] != repo_id or run.get('head_branch') != 'main':
        raise Controlefout('De pakketrun moet op main in deze repository zijn gestart')
    if run.get('head_sha') != commit:
        raise Controlefout(f'Pakketrun heeft commit {run.get("head_sha")}, anders dan de ingevoerde commit')
    naam = f'oefenlab-site-{commit}'
    lijst = github.metadata(f'/runs/{run_id}/artifacts?name={naam}&per_page=100')
    treffers = [item for item in lijst['artifacts'] if item['name'] == naam]
    if len(treffers) != 1 or lijst['total_count'] != 1 or treffers[0]['expired']:
        raise Controlefout(f'Artifact {naam} ontbreekt, is verlopen of is niet uniek')
    artifact = treffers[0]
    bron = artifact.get('workflow_run') or {}
    if (bron.get('id') != run_id or bron.get('head_sha') != commit or
            bron.get('repository_id') != repo_id or bron.get('head_repository_id') != repo_id):
        raise Controlefout('Artifactmetadata hoort niet bij deze run, repository en commit')
    artifact_id, digest = artifact['id'], artifact.get('digest')
    if type(artifact_id) is not int or not isinstance(digest, str) or not re.fullmatch('sha256:[0-9a-f]{64}', digest):
        raise Controlefout('GitHub-artifact mist een geldige ID of SHA256')
    rapport['bronartifact'] = {'id': artifact_id, 'naam': naam, 'digest': digest}
    data = github.download(artifact_id)
    if len(data) > MAX_ZIP or digest != 'sha256:' + sha256(data):
        raise Controlefout('Artifact te groot of SHA256 van gedownloade artifact wijkt af')
    with zipfile.ZipFile(io.BytesIO(data)) as buitenste:
        if buitenste.namelist() != [ZIPNAAM] or buitenste.getinfo(ZIPNAAM).file_size > MAX_ZIP:
            raise Controlefout(f'Artifact moet alleen de binnenste {ZIPNAAM} bevatten')
        return buitenste.read(ZIPNAAM)


def controleer_zip(data, commit):
    with zipfile.ZipFile(io.BytesIO(data)) as archief:
        bestanden = set()
        for info in archief.infolist():
            pad = info.orig_filename
            delen = pad.split('/')
            if (pad != info.filename or delen[0] == 'site' or '\\' in pad or ':' in pad
                    or any(ord(c) < 32 or ord(c) == 127 for c in pad)
                    or any(deel in ('', '.', '..') for deel in delen)):
                raise Controlefout(f'Onveilig of onjuist ZIP-pad: {pad!r}')
            if pad in bestanden:
                raise Controlefout(f'Dubbel ZIP-pad: {pad}')
            if info.create_system != 3 or info.external_attr >> 16 != 0o100644:
                raise Controlefout(f'{pad} moet een gewoon ZIP-bestand met Unix-rechten 0644 zijn')
            bestanden.add(pad)
        if sum(info.file_size for info in archief.infolist()) > 2 * MAX_ZIP:
            raise Controlefout('Uitgepakte ZIP is te groot')
        ontbrekend = set(BASISPADEN) - bestanden
        if ontbrekend:
            raise Controlefout(f'ZIP mist verplichte bestanden: {", ".join(sorted(ontbrekend))}')
        for pad in bestanden:
            if any(str(ouder) in bestanden for ouder in PurePosixPath(pad).parents):
                raise Controlefout(f'ZIP-pad gebruikt een bestand als map: {pad}')

        if archief.getinfo('versie.json').file_size > MAX_BYTES:
            raise Controlefout('versie.json overschrijdt de limiet')
        manifestbytes = archief.read('versie.json')
        manifest = uniek_json(manifestbytes)
        resultaat = valideer('/versie.json', 'application/json', manifestbytes)
        if resultaat['ok'] is not True:
            raise Controlefout(f'Ongeldig versie.json: {resultaat["reden"]}')
        if manifest['commit'] != commit:
            raise Controlefout(f'ZIP-manifest heeft commit {manifest["commit"]}, anders dan de pakketrun')
        if manifest.get('werkmap_gewijzigd') is not False:
            raise Controlefout('versie.json moet werkmap_gewijzigd: false bevatten')
        hashes = manifest['sha256']
        if hashes.keys() != bestanden - {'versie.json'}:
            raise Controlefout('Bestandslijst in versie.json komt niet overeen met de ZIP')
        # ZipFile controleert tegelijk de CRC van elke gelezen entry.
        for pad, digest in hashes.items():
            with archief.open(pad) as bestand:
                berekend = hashlib.file_digest(bestand, 'sha256').hexdigest()
            if berekend != digest:
                raise Controlefout(f'SHA256 in versie.json wijkt af voor {pad}')
        return {**hashes, 'versie.json': sha256(manifestbytes)}


def selecteer_paden(bestanden):
    def kies(label, kandidaten):
        # Eerst spreiden over hoofdmappen, dan eventueel aanvullen uit dezelfde map.
        per_map = {}
        for pad in sorted(kandidaten):
            per_map.setdefault(pad.split('/')[0] if '/' in pad else '', pad)
        selectie = list(dict.fromkeys([*per_map.values(), *sorted(kandidaten)]))[:2]
        if len(selectie) != 2:
            raise Controlefout(f'ZIP bevat minder dan twee bestanden voor {label}')
        return [f'/{pad}' for pad in selectie]

    catalogs = [pad for pad in bestanden if pad.endswith('.json') and
                'catalog' in pad.casefold()]
    labs = [pad for pad in bestanden if '/' in pad and pad.endswith('.html') and
            any('lab' in deel.casefold() for deel in pad.split('/')[1:])]
    return ['/', *(f'/{pad}' for pad in BASISPADEN),
            *kies('CSS', [pad for pad in bestanden if pad.endswith('.css')]),
            *kies('JavaScript', [pad for pad in bestanden if pad.endswith('.js')]),
            *kies('JSON-catalogi', catalogs), *kies('labpagina’s', labs)]


def https_get(url, opener):
    req = Request(url, headers={'Cache-Control': 'no-cache', 'Accept-Encoding': 'identity',
                                'User-Agent': 'Oefenlab-plesk-verificatie/1.0'})
    try:
        antwoord = opener.open(req, timeout=TIMEOUT)
    except HTTPError as fout:
        antwoord = fout
    with antwoord:
        data = antwoord.read(MAX_BYTES + 1)
        return antwoord.code, antwoord.headers.get('Content-Type'), data


def afwijking(rapport, soort, melding):
    rapport['afwijkingen'].append({'soort': soort, 'melding': melding})


def controleer_http(host, pad, verwacht, get, rapport, wacht):
    url = host + quote(pad, safe='/')
    rij = {'domein': host, 'pad': pad, 'http_status': None, 'inhoudstype': None,
           'sha256_verwacht': verwacht, 'sha256_ontvangen': None, 'pogingen': 1}
    rapport['bestanden'].append(rij)
    for poging in (1, 2):
        rij['pogingen'] = poging
        try:
            status, inhoudstype, data = get(url)
            break
        except BEREIK_FOUTEN as fout:
            if poging == 2:
                afwijking(rapport, NETWERKPROBLEEM, f'{url} — {type(fout).__name__}')
                return rij
            wacht(1)

    rij.update(http_status=status, inhoudstype=inhoudstype)
    if len(data) <= MAX_BYTES:
        rij['sha256_ontvangen'] = sha256(data)
    if status != 200:
        soort = NETWERKPROBLEEM if status == 429 or 500 <= status <= 599 else ONUITVOERBAAR
        uitleg = ' (onverwachte redirect)' if 300 <= status <= 399 else ''
        afwijking(rapport, soort, f'{url} — HTTP {status}{uitleg}')
    elif len(data) > MAX_BYTES:
        afwijking(rapport, ONUITVOERBAAR, f'{url} — antwoord overschrijdt de limiet van {MAX_BYTES} bytes')
    else:
        extensie = PurePosixPath(pad).suffix
        mime = (inhoudstype or '').split(';')[0].strip().lower()
        if extensie in ASSET_TYPES and mime not in ASSET_TYPES[extensie]:
            afwijking(rapport, INHOUDSVERSCHIL, f'{url} — onverwacht Content-Type {inhoudstype!r}')
        resultaat = valideer(pad, inhoudstype, data)
        if resultaat['ok'] is not True:
            afwijking(rapport, INHOUDSVERSCHIL, f'{url} — {resultaat["reden"]}')
        if extensie == '.json' and pad != '/versie.json':
            try:
                uniek_json(data)
            except ValueError:
                afwijking(rapport, INHOUDSVERSCHIL, f'{url} — geen geldige JSON-catalogus')
        if rij['sha256_ontvangen'] != verwacht:
            afwijking(rapport, INHOUDSVERSCHIL, f'{url} — SHA256 wijkt af van de pakketbytes')
    return rij


def verifieer(github, bronrun, commit, get, wacht=time.sleep):
    rapport = {'verificatiemoment_utc': datetime.now(timezone.utc).isoformat(timespec='seconds'),
               'bronrun_id': bronrun, 'pakketcommit': None, 'verwachte_commit': commit,
               'bronartifact': None, 'domeinen': list(HOSTS), 'bestanden': [],
               'afwijkingen': [], 'eindstatus': 'MISLUKT'}
    try:
        if not re.fullmatch(r'[1-9][0-9]{0,19}', bronrun):
            raise Controlefout('Run-ID moet het getal aan het eind van de pakket-runlink zijn')
        if not re.fullmatch(r'[0-9a-f]{40}', commit):
            raise Controlefout('Verwachte commit moet een volledige Git-SHA van 40 kleine hex-tekens zijn')
        rapport['bronrun_id'] = int(bronrun)
        data = haal_pakket_op(github, int(bronrun), commit, rapport)
        hashes = controleer_zip(data, commit)
        rapport['pakketcommit'] = commit
        paden = selecteer_paden(hashes)
    except TijdelijkeGitHubFout as fout:
        afwijking(rapport, NETWERKPROBLEEM, str(fout))
        return rapport
    except BEREIK_FOUTEN as fout:
        afwijking(rapport, NETWERKPROBLEEM, f'Artifact ophalen via GitHub mislukt: {type(fout).__name__}')
        return rapport
    except (ValueError, KeyError, TypeError, zipfile.BadZipFile, RuntimeError,
            EOFError, zlib.error) as fout:
        afwijking(rapport, ONUITVOERBAAR, f'Pakketcontrole mislukt: {fout}')
        return rapport

    for pad in paden:
        verwacht = hashes[pad.lstrip('/') or 'index.html']
        hoofd, www = [controleer_http(host, pad, verwacht, get, rapport, wacht) for host in HOSTS]
        if (hoofd['http_status'] == www['http_status'] == 200 and
                hoofd['sha256_ontvangen'] and www['sha256_ontvangen'] and
                hoofd['sha256_ontvangen'] != www['sha256_ontvangen']):
            afwijking(rapport, INHOUDSVERSCHIL, f'{pad} — de twee domeinen geven verschillende bytes terug')
    if not rapport['afwijkingen']:
        rapport['eindstatus'] = 'GESLAAGD'
    return rapport


def schrijf_rapport(rapport, mapnaam, samenvatting=None):
    mapnaam.mkdir(parents=True, exist_ok=True)
    (mapnaam / 'publicatiecontrole.json').write_text(
        json.dumps(rapport, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

    def cel(waarde):
        return escape(str(waarde if waarde is not None else '—')).replace(
            '|', '&#124;').replace('`', '&#96;').replace('\n', ' ').replace('\r', ' ')

    regels = [f'## Publicatiecontrole · {rapport["eindstatus"]}', '',
              'Een geslaagde controle bewijst dat de geselecteerde bestanden op het '
              'controlemoment overeenkomen op beide domeinen. Overige serverbestanden vallen buiten de steekproef.',
              '', f'- Verificatiemoment (UTC): {rapport["verificatiemoment_utc"]}',
              f'- Bronrun-ID: {cel(rapport["bronrun_id"])}',
              f'- Verwachte commit: {cel(rapport["verwachte_commit"])}',
              f'- Bevestigde pakketcommit: {cel(rapport["pakketcommit"])}',
              f'- Domeinen: {", ".join(rapport["domeinen"])}',
              f'- Bestandscontroles: {len(rapport["bestanden"])}', '']
    if rapport['bronartifact']:
        artifact = rapport['bronartifact']
        regels.extend([f'- Bronartifact: {cel(artifact["naam"])} (ID {artifact["id"]}, {artifact["digest"]})', ''])
    regels.extend(f'- **{item["soort"]}** — {cel(item["melding"])}' for item in rapport['afwijkingen'])
    if samenvatting:
        with open(samenvatting, 'a', encoding='utf-8') as bestand:
            bestand.write('\n'.join(regels) + '\n')
    if rapport['bestanden']:
        regels.extend(['', '| Domein | Pad | HTTP | Inhoudstype | Verwachte SHA256 | Ontvangen SHA256 |',
                       '|---|---|---|---|---|---|'])
        sleutels = ('domein', 'pad', 'http_status', 'inhoudstype', 'sha256_verwacht', 'sha256_ontvangen')
        regels.extend('| ' + ' | '.join(cel(rij[sleutel]) for sleutel in sleutels) + ' |'
                      for rij in rapport['bestanden'])
    (mapnaam / 'publicatiecontrole.md').write_text('\n'.join(regels) + '\n', encoding='utf-8')


def main():
    github = GitHubPakket(os.environ['GITHUB_REPOSITORY'], os.environ['GH_TOKEN'])
    opener = build_opener(GeenRedirect())
    rapport = verifieer(github, os.environ['PAKKET_RUN_ID'], os.environ['PAKKET_COMMIT'],
                        lambda url: https_get(url, opener))
    schrijf_rapport(rapport, Path('publicatiebewijs'), os.environ.get('GITHUB_STEP_SUMMARY'))
    print(f'Publicatiecontrole: {rapport["eindstatus"]}. Zie de samenvatting en het artifact publicatiebewijs.')
    return 0 if rapport['eindstatus'] == 'GESLAAGD' else 1


if __name__ == '__main__':
    raise SystemExit(main())
