#!/usr/bin/env python3
"""Test pakketverificatie en HTTP-rapportage zonder netwerk of hosting."""
import io
import json
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / '.github/scripts'))
import controleer_handmatige_publicatie as v

COMMIT = 'a' * 40
RUN = 123
HTML = b'<html><title>Oefenlab</title>homepage.js onderdelen.js</html>'
BESTANDEN = {
    'index.html': ('text/html', HTML),
    'robots.txt': ('text/plain', b'User-agent: *\nAllow: /'),
    'sitemap.xml': ('application/xml', b'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
                    b'<url><loc>https://jtreinders.nl/</loc></url></urlset>'),
    'nieuwe/vormgeving.css': ('text/css', b'body { color: black; }'),
    'andere/stijl.css': ('text/css', b'p { color: gray; }'),
    'nieuwe/interactie.js': ('text/javascript', b'const a = 1;'),
    'andere/logica.js': ('application/javascript', b'const b = 2;'),
    'nieuwe/catalogus/overzicht.json': ('application/json', b'[]'),
    'andere/catalogus.json': ('application/json', b'{}'),
    'vak-a/oefenlab.html': ('text/html', HTML),
    'vak-b/rekenlab/index.html': ('text/html', HTML),
}


def maak_zip(bestanden, rechten=0o100644):
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, 'w') as archief:
        for pad, data in bestanden.items():
            info = zipfile.ZipInfo(pad)
            info.create_system = 3
            info.external_attr = rechten << 16
            archief.writestr(info, data)
    return buffer.getvalue()


class GitHubFixture:
    def __init__(self, pakket):
        self.data = maak_zip({v.ZIPNAAM: pakket})
        self.run = {'id': RUN, 'path': v.PAKKETWORKFLOW, 'event': 'workflow_dispatch',
                    'conclusion': 'success', 'head_branch': 'main', 'head_sha': COMMIT,
                    'repository': {'id': 1}, 'head_repository': {'id': 1}}
        self.artifacts = [{'id': 321, 'name': f'oefenlab-site-{COMMIT}', 'expired': False,
                           'digest': 'sha256:' + v.sha256(self.data),
                           'workflow_run': {'id': RUN, 'head_sha': COMMIT,
                                            'repository_id': 1, 'head_repository_id': 1}}]
        self.downloads = []

    def metadata(self, pad):
        if pad == f'/runs/{RUN}':
            return self.run
        if pad == f'/runs/{RUN}/artifacts?name=oefenlab-site-{COMMIT}&per_page=100':
            return {'artifacts': self.artifacts, 'total_count': len(self.artifacts)}
        raise v.Controlefout(f'GitHub API {pad}: HTTP 404')

    def download(self, artifact_id):
        self.downloads.append(artifact_id)
        return self.data


class Verificatie(unittest.TestCase):
    def setUp(self):
        self.bestanden = dict(BESTANDEN)
        self.manifest = {'commit': COMMIT, 'werkmap_gewijzigd': False,
                         'sha256': {pad: v.sha256(data) for pad, (_, data) in BESTANDEN.items()}}
        self.vernieuw_manifest()
        self.github = GitHubFixture(self.pakket())
        self.gets = []
        self.wachttijden = []

    def vernieuw_manifest(self):
        self.bestanden['versie.json'] = ('application/json', json.dumps(self.manifest).encode())

    def pakket(self, rechten=0o100644):
        return maak_zip({pad: data for pad, (_, data) in self.bestanden.items()}, rechten)

    def live(self, url):
        self.gets.append(url)
        pad = urlsplit(url).path.lstrip('/') or 'index.html'
        return (200, *self.bestanden[pad])

    def verifieer(self, get=None, run=str(RUN), commit=COMMIT):
        return v.verifieer(self.github, run, commit, get or self.live, self.wachttijden.append)

    def mislukt(self, rapport, soort, tekst):
        self.assertEqual(rapport['eindstatus'], 'MISLUKT')
        self.assertTrue(any(a['soort'] == soort and tekst in a['melding']
                            for a in rapport['afwijkingen']), rapport['afwijkingen'])

    def test_correcte_zip_en_live_bestanden_met_rapporten(self):
        rapport = self.verifieer()
        self.assertEqual(rapport['eindstatus'], 'GESLAAGD', rapport['afwijkingen'])
        self.assertEqual(rapport['bronrun_id'], RUN)
        self.assertEqual(rapport['pakketcommit'], COMMIT)
        self.assertEqual(self.github.downloads, [321])
        self.assertEqual(len(rapport['bestanden']), 26)
        for host in v.HOSTS:
            self.assertEqual({rij['pad'] for rij in rapport['bestanden'] if rij['domein'] == host},
                             {'/', *('/' + pad for pad in self.bestanden)})
        for rij in rapport['bestanden']:
            self.assertEqual(rij['sha256_verwacht'], rij['sha256_ontvangen'])
            self.assertEqual(rij['http_status'], 200)
        with tempfile.TemporaryDirectory() as tmp:
            mapnaam = Path(tmp)
            samenvatting = mapnaam / 'summary.md'
            v.schrijf_rapport(rapport, mapnaam, samenvatting)
            self.assertEqual(json.loads((mapnaam / 'publicatiecontrole.json').read_text()), rapport)
            self.assertIn('GESLAAGD', samenvatting.read_text())
            self.assertIn('Verwachte SHA256', (mapnaam / 'publicatiecontrole.md').read_text())

    def test_afwijkende_commit(self):
        self.mislukt(self.verifieer(commit='b' * 40), v.ONUITVOERBAAR, 'Pakketrun heeft commit')
        self.manifest['commit'] = 'b' * 40
        self.vernieuw_manifest()
        self.github = GitHubFixture(self.pakket())
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'ZIP-manifest heeft commit')
        self.assertEqual(self.gets, [])

    def test_ontbrekend_of_ongeldig_manifest(self):
        del self.bestanden['versie.json']
        self.github = GitHubFixture(self.pakket())
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'mist verplichte bestanden: versie.json')
        for waarde in (True, 0, None):
            with self.subTest(waarde=waarde):
                self.manifest['werkmap_gewijzigd'] = waarde
                self.vernieuw_manifest()
                self.github = GitHubFixture(self.pakket())
                self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'werkmap_gewijzigd')

    def test_verkeerde_bestandsrechten(self):
        self.github = GitHubFixture(self.pakket(rechten=0o100600))
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, '0644')

    def test_beschadigde_zip(self):
        pakket = bytearray(self.pakket())
        begin = pakket.index(HTML)
        pakket[begin] ^= 1
        self.github = GitHubFixture(pakket)
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'CRC')
        self.github = GitHubFixture(b'dit is geen ZIP')
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'zip file')

    def test_verkeerde_sha256_of_extra_bestand(self):
        self.bestanden['index.html'] = ('text/html', HTML + b' ')
        self.github = GitHubFixture(self.pakket())
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'SHA256')
        self.bestanden['extra.html'] = ('text/html', HTML)
        self.github = GitHubFixture(self.pakket())
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'Bestandslijst')

    def test_onveilige_paden_en_extra_bovenmap(self):
        for pad in ('../index.html', 'a/../index.html', '/index.html', 'site/index.html',
                    'a\\index.html', 'C:/index.html'):
            with self.subTest(pad=pad):
                self.bestanden[pad] = ('text/html', HTML)
                self.github = GitHubFixture(self.pakket())
                self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'ZIP-pad')
                del self.bestanden[pad]

    def test_http_fout_of_redirect_bij_versie_json(self):
        for status in (302, 403, 404, 429, 500):
            with self.subTest(status=status):
                def live(url):
                    if url.endswith('/versie.json'):
                        return status, 'text/html', b'Fout'
                    return self.live(url)

                rapport = self.verifieer(live)
                soort = v.NETWERKPROBLEEM if status in (429, 500) else v.ONUITVOERBAAR
                self.mislukt(rapport, soort, f'HTTP {status}')
                manifests = [rij for rij in rapport['bestanden'] if rij['pad'] == '/versie.json']
                self.assertEqual([rij['http_status'] for rij in manifests], [status, status])

    def test_200_met_html_foutpagina(self):
        for inhoudstype in ('application/json', 'text/html'):
            with self.subTest(inhoudstype=inhoudstype):
                def live(url):
                    if url.endswith('/versie.json'):
                        return 200, inhoudstype, b'<html><title>Fout</title></html>'
                    return self.live(url)

                self.mislukt(self.verifieer(live), v.INHOUDSVERSCHIL, 'SHA256')

    def test_afwijking_tussen_domeinen_en_manifestbytegelijkheid(self):
        def live(url):
            status, mime, data = self.live(url)
            if url == v.HOSTS[1] + '/versie.json':
                data += b'\n'
            return status, mime, data

        rapport = self.verifieer(live)
        self.mislukt(rapport, v.INHOUDSVERSCHIL, 'verschillende bytes terug')
        self.mislukt(rapport, v.INHOUDSVERSCHIL, 'SHA256')

    def test_verkeerd_run_id_ontbrekend_verlopen_of_verkeerd_artifact(self):
        self.mislukt(self.verifieer(run='124'), v.ONUITVOERBAAR, 'HTTP 404')
        self.mislukt(self.verifieer(run='124/'), v.ONUITVOERBAAR, 'Run-ID')
        artifact = self.github.artifacts.pop()
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'ontbreekt')
        self.github.artifacts.append(artifact)
        artifact['expired'] = True
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'verlopen')
        artifact['expired'] = False
        artifact['workflow_run']['id'] += 1
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'Artifactmetadata')
        self.assertEqual(self.github.downloads, [])

    def test_foutrapport_ook_zonder_http_resultaten(self):
        rapport = self.verifieer(run='124')
        self.assertEqual(rapport['bestanden'], [])
        with tempfile.TemporaryDirectory() as tmp:
            mapnaam = Path(tmp)
            samenvatting = mapnaam / 'summary.md'
            v.schrijf_rapport(rapport, mapnaam, samenvatting)
            for bestand in (samenvatting, mapnaam / 'publicatiecontrole.md'):
                self.assertIn('MISLUKT', bestand.read_text())
                self.assertIn('HTTP 404', bestand.read_text())
            self.assertEqual(json.loads((mapnaam / 'publicatiecontrole.json').read_text()), rapport)

    def test_verkeerde_workflow_of_branch_wordt_geweigerd(self):
        for sleutel, waarde in (('path', 'andere.yml'), ('event', 'pull_request'),
                                ('conclusion', 'failure'), ('head_branch', 'codex/test')):
            with self.subTest(sleutel=sleutel):
                self.github = GitHubFixture(self.pakket())
                self.github.run[sleutel] = waarde
                self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'Pakketcontrole')
                self.assertEqual(self.github.downloads, [])
        self.assertEqual(self.gets, [])

    def test_afwijkende_artifactsha(self):
        self.github.data += b'anders'
        self.mislukt(self.verifieer(), v.ONUITVOERBAAR, 'SHA256 van gedownloade artifact')

    def test_tijdelijk_netwerkprobleem(self):
        url_met_fout = v.HOSTS[0] + '/robots.txt'
        pogingen = 0

        def live(url):
            nonlocal pogingen
            if url == url_met_fout:
                pogingen += 1
                raise URLError('tijdelijk niet bereikbaar')
            return self.live(url)

        rapport = self.verifieer(live)
        self.mislukt(rapport, v.NETWERKPROBLEEM, '/robots.txt')
        self.assertEqual(pogingen, 2)
        self.assertEqual(self.wachttijden, [1])

    def test_herhaalde_verificatie(self):
        eerste, tweede = self.verifieer(), self.verifieer()
        self.assertEqual([eerste['eindstatus'], tweede['eindstatus']], ['GESLAAGD'] * 2)
        self.assertEqual(eerste['bestanden'], tweede['bestanden'])
        self.assertEqual(self.github.downloads, [321, 321])
        self.assertEqual(len(self.gets), 52)

    def test_download_stuurt_geen_token_naar_artifactopslag(self):
        github = v.GitHubPakket('eigenaar/repo', 'test-token')
        verzoeken = []

        def open_request(verzoek, timeout):
            verzoeken.append(verzoek)
            if len(verzoeken) == 1:
                raise HTTPError(verzoek.full_url, 302, 'Found',
                                {'Location': 'https://opslag.example/signed'}, io.BytesIO())
            return io.BytesIO(b'artifact')

        github.open = open_request
        self.assertEqual(github.download(321), b'artifact')
        self.assertEqual(verzoeken[0].get_header('Authorization'), 'Bearer test-token')
        self.assertIsNone(verzoeken[1].get_header('Authorization'))


if __name__ == '__main__':
    unittest.main()
