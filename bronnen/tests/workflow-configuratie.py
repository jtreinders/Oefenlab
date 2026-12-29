#!/usr/bin/env python3
"""Controleer workflowaanroepen, publicatiepad en selectie zonder Actions/hosting."""
import fnmatch
import importlib.util
import os
import shlex
import subprocess
import sys
import tempfile
from pathlib import Path
import unittest
import yaml

ROOT = Path(__file__).resolve().parents[2]
MAP = ROOT / '.github/workflows'
# BaseLoader houdt onder meer de sleutel 'on' en Actions-booleans intact.
WORKFLOWS = {p.name: yaml.load(p.read_text(), Loader=yaml.BaseLoader) for p in MAP.glob('*.yml')}
spec = importlib.util.spec_from_file_location('selectie', ROOT / '.github/scripts/selecteer_publicatiecontroles.py')
selectie = importlib.util.module_from_spec(spec)
spec.loader.exec_module(selectie)


class Configuratie(unittest.TestCase):
    def test_indexnow_alleen_na_upload_en_rooktest_en_nooit_blokkerend(self):
        steps = WORKFLOWS['publiceer-automatisch.yml']['jobs']['publiceren']['steps']
        upload = next(i for i, s in enumerate(steps) if s.get('env', {}).get('PUBLICATIE_MODUS') == 'publiceren')
        rooktest = next(i for i, s in enumerate(steps) if 'rooktest_publicatie.py' in s.get('run', ''))
        melding = next(i for i, s in enumerate(steps) if 'vindbaarheid.py indexnow' in s.get('run', ''))
        key = next(i for i, s in enumerate(steps) if s.get('id') == 'indexnow_sleutel')
        self.assertLess(key, upload)
        self.assertLess(upload, rooktest)
        self.assertLess(rooktest, melding)
        self.assertIn('success()', steps[melding]['if'])
        self.assertIn("steps.indexnow_sleutel.outcome == 'success'", steps[melding]['if'])
        for i in (key, melding):
            self.assertEqual(steps[i]['continue-on-error'], 'true')
            self.assertEqual(steps[i]['env']['INDEXNOW_KEY'], '${{ secrets.INDEXNOW_KEY || vars.INDEXNOW_KEY }}')
        self.assertEqual(steps[0]['with']['fetch-depth'], '0')

    def test_alle_lokale_aanroepen_bestaan_en_hebben_juiste_inputs(self):
        graph = {}
        for naam, workflow in WORKFLOWS.items():
            graph[naam] = []
            for job in workflow['jobs'].values():
                ref = job.get('uses', '')
                if not ref.startswith('./.github/workflows/'):
                    continue
                doel = ref.rsplit('/', 1)[1]
                self.assertIn(doel, WORKFLOWS)
                aanroep = WORKFLOWS[doel]['on']['workflow_call'] or {}
                self.assertLessEqual(set(job.get('with', {})), set(aanroep.get('inputs', {})))
                graph[naam].append(doel)
        def bezoek(naam, stack):
            self.assertNotIn(naam, stack, 'Cyclische workflowaanroep')
            for doel in graph[naam]:
                bezoek(doel, stack + [naam])
        for naam in graph:
            bezoek(naam, [])

    def test_kaartpublicatiecli_parseert_de_werkelijke_workflowaanroepen(self):
        # Voer de argparse-definities zelf uit met de argumenten uit de YAML.
        # Stop meteen na parse_args: geen netwerk/SFTP of publicatiecode.
        # --help alleen volstaat niet, want argparse kan daarmee foute keuzes overslaan.
        parser_proef = """
import argparse, runpy, sys
from pathlib import Path
pad, *argumenten = sys.argv[1:]
sys.path.insert(0, str(Path(pad).parent))
sys.argv = [pad, *argumenten]
origineel = argparse.ArgumentParser.parse_args
def alleen_parse(self, *a, **k):
    origineel(self, *a, **k)
    raise SystemExit(0)
argparse.ArgumentParser.parse_args = alleen_parse
runpy.run_path(pad, run_name='__main__')
raise SystemExit('CLI-parser niet aangeroepen')
"""
        waarden = {
            '$KAART': 'zuidhorn', '$MANIFEST_SHA': '1' * 64,
            '$PATCH_SHA': '2' * 64, '$RUNTIME_SHA': '3' * 64,
            '$COMMIT': '4' * 40, '$BRONCOMMIT': '4' * 40,
            '$RUNNER_TEMP/kaartpakket': '/tmp/kaartpakket',
            '$RUNNER_TEMP/stadspatch': '/tmp/stadspatch',
        }
        for workflow, mapnaam, script, leesactie, schrijfacties in (
                ('kaart-publicatie.yml', 'publicatie', 'publiceer.py', 'controleer', ('publiceren',)),
                ('kaart-stadspatch.yml', 'stadspatch', 'publiceer_stad.py', 'controleren', ('publiceren', 'herstellen'))):
            pad = ROOT / 'bronnen/voorrang-in-de-stad' / mapnaam / script
            for jobnaam, verwacht in (
                    ('controleren', [leesactie]), ('publiceren', [leesactie, '$ACTIE' if len(schrijfacties) > 1 else schrijfacties[0]])):
                regels = [shlex.split(regel) for stap in WORKFLOWS[workflow]['jobs'][jobnaam]['steps']
                          for regel in stap.get('run', '').splitlines()
                          if regel.strip().startswith(f'python "$SCRIPT/{script}" ')]
                self.assertEqual(len(regels), len(verwacht), (workflow, jobnaam))
                for regel, werkwoord in zip(regels, verwacht):
                    for actie in schrijfacties if regel[2] == '$ACTIE' else (regel[2],):
                        args = [actie if token == '$ACTIE' else waarden.get(token, token) for token in regel[2:]]
                        self.assertFalse(any('$' in token for token in args), args)
                        resultaat = subprocess.run([sys.executable, '-c', parser_proef, str(pad), *args],
                                                   capture_output=True, text=True, timeout=10)
                        self.assertEqual(resultaat.returncode, 0, (workflow, jobnaam, args, resultaat.stderr))
                    # De leescontrole mag niet per ongeluk een schrijvende actie worden.
                    self.assertEqual(regel[2], werkwoord, (workflow, jobnaam, regel))

    def test_gewone_sitepush_slaat_alleen_zuivere_kaartmetadata_over(self):
        gewone = WORKFLOWS['publiceer-automatisch.yml']
        push = gewone['on']['push']
        self.assertEqual(push['branches'], ['main'])
        self.assertEqual(set(push), {'branches','paths-ignore'})
        verwacht = {
            'bronnen/voorrang-in-de-stad/publicatie/verzoek.json',
            'bronnen/voorrang-in-de-stad/stadspatch/verzoek.json',
            'bronnen/voorrang-in-de-stad/publicatie/bouwbatch.json',
            'bronnen/voorrang-in-de-stad/scenerypatch/verzoek.json',
        }
        self.assertEqual(set(push['paths-ignore']), verwacht)
        self.assertEqual(set(gewone['on']), {'push','schedule','workflow_dispatch'})
        self.assertEqual(gewone['on']['schedule'], [{'cron':'0 21 * * *'},{'cron':'0 22 * * *'}])
        # GitHub paths-ignore slaat alleen over wanneer *alle* gewijzigde paden
        # worden genegeerd; exact geen globpatronen in deze allowlist.
        def gewone_push(paden):
            return any(not any(fnmatch.fnmatchcase(p, patroon) for patroon in push['paths-ignore']) for p in paden)
        for metapad in verwacht:
            self.assertFalse(gewone_push([metapad]), metapad)
            for ander in ('site/index.html','.github/workflows/kaart-publicatie.yml',
                           'bronnen/voorrang-in-de-stad/publicatie/verzoek.py','README.md',metapad+'.bak'):
                self.assertTrue(gewone_push([metapad,ander]), (metapad,ander))
        self.assertFalse(gewone_push(list(verwacht)))  # kaartgates weigeren gemengde metadata
        self.assertTrue(gewone_push(['site/index.html']))
        self.assertTrue(gewone_push(['bronnen/voorrang-in-de-stad/test.py']))
        self.assertNotIn('paths', push)

    def test_scenery_scoped_workflow_en_guardregressies(self):
        map_ = ROOT / 'bronnen/voorrang-in-de-stad/scenerypatch'
        for naam in ('test_workflow.py','test_scenery.py'):
            resultaat = subprocess.run([sys.executable,str(map_/naam)], capture_output=True,text=True,timeout=120)
            self.assertEqual(resultaat.returncode,0,(naam,resultaat.stdout,resultaat.stderr))

    def test_kaartbouwmatrix_is_readonly_en_begrensd(self):
        kaart = WORKFLOWS['kaart-publicatie.yml']
        verzoek = kaart['jobs']['verzoek']
        bouw = kaart['jobs']['bouwen']
        self.assertEqual(verzoek['outputs']['kaarten'], '${{ steps.valideer.outputs.kaarten }}')
        self.assertEqual(bouw['strategy'], {'fail-fast':'false','max-parallel':'2',
                                           'matrix':{'kaart':'${{ fromJSON(needs.verzoek.outputs.kaarten) }}'}})
        self.assertEqual(bouw['env']['KAART'], '${{ matrix.kaart }}')
        self.assertIn("needs.verzoek.outputs.actie == 'bouwen'", bouw['if'])
        self.assertIn("needs.verzoek.result == 'success'", bouw['if'])
        self.assertNotIn('concurrency', bouw)
        self.assertNotIn('secrets.', str(bouw))
        self.assertNotIn('PUBLICATIE_MODUS', str(bouw))
        self.assertNotIn('SSH_PRIVATE_KEY', str(bouw))
        artifact = next(s for s in bouw['steps'] if s.get('uses','').startswith('actions/upload-artifact@'))
        self.assertEqual(artifact['with']['name'], 'kaart-${{ matrix.kaart }}-${{ github.run_id }}')
        # Publicatie blijft een enkele expliciet gekozen slug, niet de bouwlijst.
        pub = kaart['jobs']['publiceren']
        self.assertNotIn('strategy',pub)
        self.assertEqual(pub['env']['KAART'], '${{ needs.verzoek.outputs.kaart }}')
        self.assertIn("needs.verzoek.outputs.actie == 'publiceren'", pub['if'])
        self.assertIn("needs.verzoek.outputs.bevestig == 'PUBLICEREN_KAART'", pub['if'])

    def test_een_publicatiejob_en_gedeelde_groep(self):
        writers = []
        for naam, workflow in WORKFLOWS.items():
            for jobnaam, job in workflow['jobs'].items():
                for step in job.get('steps', []):
                    if step.get('env', {}).get('PUBLICATIE_MODUS') == 'publiceren':
                        writers.append((naam, jobnaam))
        # De tweede poging (zelfde stappen via YAML-anker) draait alleen na een onbereikbare server.
        # Voorstel extra kaartrelease-job: uitsluitend na expliciete toestemming JT.
        # De reguliere site-writer en hervatting blijven exact dezelfde.
        self.assertEqual(sorted(writers), [
            ('kaart-publicatie.yml', 'publiceren'),
            ('kaart-scenery.yml', 'publiceren'),
            ('kaart-stadspatch.yml', 'publiceren'),
            ('publiceer-automatisch.yml', 'publiceren'),
            ('publiceer-automatisch.yml', 'publiceren_opnieuw')])
        kaart = WORKFLOWS['kaart-publicatie.yml']
        self.assertEqual(set(kaart['on']), {'workflow_dispatch','push'})
        self.assertEqual(kaart['on']['push'], {'branches':['main'],'paths':['bronnen/voorrang-in-de-stad/publicatie/verzoek.json','bronnen/voorrang-in-de-stad/publicatie/bouwbatch.json']})
        self.assertIn('verzoek.py',str(kaart['jobs']['verzoek']))
        self.assertNotIn('secrets.',str(kaart['jobs']['verzoek']))
        self.assertEqual(kaart['jobs']['publiceren']['needs'],'verzoek')
        self.assertEqual(kaart['permissions'], {'contents':'read', 'actions':'read'})
        kjob = kaart['jobs']['publiceren']
        self.assertEqual(kjob['concurrency'], WORKFLOWS['publiceer-automatisch.yml']['concurrency'])
        for voorwaarde in ("github.ref == 'refs/heads/main'", "github.repository == 'jtreinders/Oefenlab'",
                           "needs.verzoek.outputs.actie == 'publiceren'", "needs.verzoek.outputs.bevestig == 'PUBLICEREN_KAART'",
                           "needs.verzoek.result == 'success'",
                           "vars.SFTP_PUBLICATIE_ACTIEF == 'true'"):
            self.assertIn(voorwaarde, kjob['if'])
        for jobnaam in ('bouwen','controleren'):
            self.assertNotIn('secrets.', str(kaart['jobs'][jobnaam]))
        stappen_kaart = kjob['steps']
        verificatie = next(i for i,s in enumerate(stappen_kaart) if 'artifact.py' in s.get('run',''))
        key = next(i for i,s in enumerate(stappen_kaart) if 'SSH_PRIVATE_KEY' in s.get('env',{}))
        upload_kaart = next(i for i,s in enumerate(stappen_kaart) if s.get('env',{}).get('PUBLICATIE_MODUS')=='publiceren')
        self.assertLess(verificatie,key)
        self.assertLess(key,upload_kaart)
        self.assertIn('publiceer.py" publiceren', stappen_kaart[upload_kaart]['run'])
        self.assertEqual(stappen_kaart[-1]['if'],'always()')
        stad = WORKFLOWS['kaart-stadspatch.yml']
        self.assertEqual(set(stad['on']), {'workflow_dispatch','push'})
        self.assertEqual(stad['on']['push'], {'branches':['main'],'paths':['bronnen/voorrang-in-de-stad/stadspatch/verzoek.json']})
        self.assertIn('verzoek.py',str(stad['jobs']['verzoek']))
        self.assertNotIn('secrets.',str(stad['jobs']['verzoek']))
        self.assertEqual(stad['jobs']['publiceren']['needs'],'verzoek')
        self.assertEqual(stad['permissions'], {'contents':'read','actions':'read'})
        self.assertEqual(stad['jobs']['publiceren']['concurrency'], WORKFLOWS['publiceer-automatisch.yml']['concurrency'])
        for voorwaarde in ("github.ref == 'refs/heads/main'", "github.repository == 'jtreinders/Oefenlab'",
                            "needs.verzoek.outputs.stad == 'groningen'", "needs.verzoek.outputs.actie == 'publiceren'",
                            "needs.verzoek.outputs.bevestig == 'PUBLICEREN_STADSPATCH'", "needs.verzoek.outputs.actie == 'herstellen'",
                            "needs.verzoek.outputs.bevestig == 'HERSTEL_STADSPATCH'", "needs.verzoek.result == 'success'", "vars.SFTP_PUBLICATIE_ACTIEF == 'true'"):
            self.assertIn(voorwaarde,stad['jobs']['publiceren']['if'])
        for jobnaam in ('bouwen','controleren'):
            self.assertNotIn('secrets.',str(stad['jobs'][jobnaam]))
        stappen_stad=stad['jobs']['publiceren']['steps']
        verificatie=next(i for i,s in enumerate(stappen_stad) if 'artifact.py' in s.get('run',''))
        key=next(i for i,s in enumerate(stappen_stad) if 'SSH_PRIVATE_KEY' in s.get('env',{}))
        upload=next(i for i,s in enumerate(stappen_stad) if s.get('env',{}).get('PUBLICATIE_MODUS')=='publiceren')
        self.assertLess(verificatie,key)
        self.assertLess(key,upload)
        self.assertEqual(stappen_stad[-1]['if'],'always()')
        scenery = WORKFLOWS['kaart-scenery.yml']
        self.assertEqual(set(scenery['on']), {'workflow_dispatch','push'})
        self.assertEqual(scenery['on']['push'], {'branches':['main'],'paths':['bronnen/voorrang-in-de-stad/scenerypatch/verzoek.json']})
        self.assertEqual(scenery['permissions'], {'contents':'read','actions':'read'})
        for jobnaam in ('bouwen','controleren','publiceren'):
            self.assertEqual(scenery['jobs'][jobnaam]['concurrency'], WORKFLOWS['publiceer-automatisch.yml']['concurrency'])
        for jobnaam in ('verzoek','bouwen','controleren'):
            self.assertNotIn('secrets.',str(scenery['jobs'][jobnaam]))
        opnieuw = WORKFLOWS['publiceer-automatisch.yml']['jobs']['publiceren_opnieuw']
        self.assertEqual(opnieuw['needs'], ['publiceren'])
        self.assertIn("needs.publiceren.result == 'success'", opnieuw['if'])
        # zonder always() wordt de job overgeslagen als een eerdere appcontrole is overgeslagen (run 49006130894)
        self.assertTrue(opnieuw['if'].startswith('always() &&'))
        stappen = WORKFLOWS['publiceer-automatisch.yml']['jobs']['publiceren']['steps']
        upload = next(s for s in stappen if s.get('id') == 'upload')
        self.assertEqual(upload['continue-on-error'], 'true')
        oordeel = next(s for s in stappen if s.get('name') == 'Uploadresultaat')
        self.assertIn('JOB" = publiceren', oordeel['run'])
        for s in stappen:
            if 'rooktest_publicatie.py' in s.get('run', '') or 'indexnow' in s.get('run', ''):
                self.assertIn("steps.upload.outcome == 'success'", s['if'])
        self.assertIn("needs.publiceren.outputs.onbereikbaar == 'true'", opnieuw['if'])
        self.assertEqual(opnieuw['steps'], WORKFLOWS['publiceer-automatisch.yml']['jobs']['publiceren']['steps'])
        w = WORKFLOWS['publiceer-automatisch.yml']
        # Besluit JT 06-12-2026: na elke merge en elke nacht om 23:00,
        # alleen als de repositoryvariabele het toestaat.
        self.assertEqual(w['on']['push']['branches'], ['main'])
        self.assertEqual({c['cron'] for c in w['on']['schedule']}, {'0 21 * * *', '0 22 * * *'})
        self.assertIn('workflow_dispatch', w['on'])
        self.assertIn("vars.SFTP_PUBLICATIE_ACTIEF == 'true'", w['jobs']['wijzigingen']['if'])
        self.assertNotIn('pull_request', w['on'])
        self.assertEqual(w['concurrency']['cancel-in-progress'], 'false')
        self.assertEqual(w['concurrency']['group'], WORKFLOWS['publiceer.yml']['concurrency']['group'])
        job = w['jobs']['publiceren']
        self.assertIn('basiscontrole', job['needs'])
        self.assertIn("needs.basiscontrole.result == 'success'", job['if'])
        self.assertIn("contains(needs.*.result, 'failure')", job['if'])
        self.assertIn("contains(needs.*.result, 'cancelled')", job['if'])
        self.assertIn('publiceren', w['jobs']['resultaat']['needs'])
        self.assertIn('always()', w['jobs']['resultaat']['if'])

    def test_selectiestap_na_geslaagde_mislukte_en_onbekende_vorige_publicatie(self):
        script = next(s['run'] for s in WORKFLOWS['publiceer-automatisch.yml']['jobs']['wijzigingen']['steps']
                      if s.get('id') == 'selectie')
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            helper = root / '.github/scripts/selecteer_publicatiecontroles.py'
            helper.parent.mkdir(parents=True)
            helper.write_bytes((ROOT / '.github/scripts/selecteer_publicatiecontroles.py').read_bytes())
            binmap = root / 'bin'
            binmap.mkdir()
            # De meest recente groene run kan het verkeerde nacht-schema zijn (overgeslagen).
            # De tweede heeft een eerdere echte upload, ondanks mislukte tussenliggende pushes.
            (binmap / 'gh').write_text('#!/bin/bash\n[ "$METADATA" = error ] && exit 1\nif [[ "$*" == *"/101/jobs"* ]]; then echo false; elif [[ "$*" == *"/102/jobs"* ]]; then echo "$METADATA"; else printf "101\\t%s\\n102\\t%s\\n" "' + 'a' * 40 + '" "' + 'b' * 40 + '"; fi\n')
            (binmap / 'git').write_text('#!/bin/bash\nif [ "$1" = fetch ] && [ "$FETCH" = error ]; then exit 1; fi\nif [ "$1" = diff ]; then echo site/wiskunde/rekenhuis/app.js; fi\n')
            for tool in binmap.iterdir():
                tool.chmod(0o755)
            for metadata, fetch, event, attempt in (('true', 'ok', 'push', '1'), ('false','ok','push','1'),
                      ('error','ok','push','1'), ('true','error','push','1'), ('true','ok','schedule','1'),
                      ('true','ok','workflow_dispatch','1'), ('true','ok','push','2')):
                output = root / 'outputs'
                output.write_text('')
                env = dict(os.environ, GITHUB_EVENT_NAME=event, GITHUB_RUN_ATTEMPT=attempt,
                           GITHUB_REPOSITORY='jtreinders/Oefenlab', GITHUB_OUTPUT=str(output),
                           GITHUB_STEP_SUMMARY=str(root / 'summary'), FETCH=fetch,
                           METADATA=metadata, PATH=str(binmap) + os.pathsep + os.environ['PATH'])
                result = subprocess.run(['bash', '-e', '-o', 'pipefail', '-c', script],
                                        cwd=root, env=env, capture_output=True, text=True)
                self.assertEqual(result.returncode, 0, result.stderr)
                flags = dict(line.split('=') for line in output.read_text().splitlines())
                if (metadata, fetch, event, attempt) == ('true','ok','push','1'):
                    self.assertEqual(flags.pop('browserbasis'), 'b' * 40)
                    self.assertEqual({k for k, v in flags.items() if v == 'true'}, {'basisbrowser','rekenhuis'})
                else:
                    self.assertNotIn('browserbasis', flags)
                    self.assertTrue(all(v == 'true' for v in flags.values()))

    def test_browserbasis_is_een_workflow_input_en_nacht_blijft_volledig(self):
        w = WORKFLOWS['publiceer-automatisch.yml']
        self.assertIn('basisregressies', w['jobs']['basiscontrole']['with'])
        self.assertEqual(w['jobs']['basiscontrole']['with']['browserbasis'], '${{ needs.wijzigingen.outputs.browserbasis }}')
        basis = WORKFLOWS['controle-en-zip.yml']
        self.assertEqual(basis['on']['workflow_call']['inputs']['browserbasis']['default'], '')
        stap = next(s for s in basis['jobs']['browser']['steps'] if 'BROWSER_BASIS' in s.get('env', {}))
        self.assertIn('git diff --no-renames --name-only', stap['run'])
        self.assertIn('python3 tools/browsertest.py --deel "$DEEL" --gewijzigd', stap['run'])
        # besluit JT 15-12-2026: de algemene browsercontrole draait in drie parallelle delen
        browser = basis['jobs']['browser']
        self.assertEqual(browser['strategy']['matrix']['deel'], ['1', '2', '3'])
        self.assertEqual(stap['env']['DEEL'], '${{ matrix.deel }}/3')
        regressies = next(s for s in browser['steps'] if s.get('name') == 'Bedienings- en auditregressies en homepage')
        self.assertTrue(regressies['if'].startswith('matrix.deel == 1'))
        w2 = WORKFLOWS['publiceer-automatisch.yml']['jobs']
        self.assertEqual(w2['publiceren']['timeout-minutes'], '60')
        self.assertEqual(w2['publiceren_opnieuw']['timeout-minutes'], '60')
        self.assertIn('else\n  python3 tools/browsertest.py', stap['run'])

    def test_pr_detectie_met_meerdere_commits_en_vooruitgelopen_doelbranch(self):
        stappen = WORKFLOWS['controle-en-zip.yml']['jobs']['controle']['steps']
        self.assertEqual(stappen[0]['with']['fetch-depth'], '0')
        stap = next(s for s in stappen if s.get('id') == 'wijzigingen')
        self.assertEqual(stap['env']['PR_BASE_SHA'], '${{ github.event.pull_request.base.sha }}')
        self.assertEqual(stap['env']['PR_HEAD_SHA'], '${{ github.event.pull_request.head.sha }}')
        for eerder, verwacht in (('.github/scripts/sftp_publiceer_site.py', True),
                                 ('site/favicon.ico', True),
                                 ('bronnen/tests/sftp-publicatie.py', True),
                                 ('README.md', False)):
            with self.subTest(eerder=eerder), tempfile.TemporaryDirectory() as tmp:
                root = Path(tmp)
                def git(*args):
                    return subprocess.check_output(['git', *args], cwd=root, text=True).strip()
                def commit(pad):
                    p = root / pad
                    p.parent.mkdir(parents=True, exist_ok=True)
                    p.write_text(pad)
                    git('add', '.')
                    git('commit', '-qm', pad)
                git('init', '-q', '-b', 'main')
                git('config', 'user.email', 'test@example.invalid')
                git('config', 'user.name', 'Regressietest')
                commit('basis.txt')
                git('checkout', '-qb', 'pr')
                commit(eerder)
                commit('laatste-documentatie.md')
                head = git('rev-parse', 'HEAD')
                git('checkout', '-q', 'main')
                # Publicatiebestand alleen op main mag geen PR-selectie veroorzaken.
                commit('.github/workflows/alleen-main.yml')
                base = git('rev-parse', 'HEAD')
                git('merge', '--no-ff', '-qm', 'Synthetische PR-merge', 'pr')
                merge = git('rev-parse', 'HEAD')
                # Zowel een checkout van de echte PR-head als GitHubs merge-ref.
                for checkout in (head, merge):
                    git('checkout', '-q', '--detach', checkout)
                    output = root / 'outputs'
                    output.write_text('')
                    env = dict(os.environ, PR_BASE_SHA=base, PR_HEAD_SHA=head,
                               GITHUB_OUTPUT=str(output))
                    result = subprocess.run(['bash', '-e', '-o', 'pipefail', '-c', stap['run']],
                                            cwd=root, env=env, capture_output=True, text=True)
                    self.assertEqual(result.returncode, 0, result.stderr)
                    self.assertEqual(output.read_text(), 'publicatie=true\n' if verwacht else '')
                    self.assertEqual(set((root / 'gewijzigd.txt').read_text().splitlines()),
                                     {eerder, 'laatste-documentatie.md'})

    def test_nachtrun_alleen_om_23_uur_nederlandse_tijd(self):
        w = WORKFLOWS['publiceer-automatisch.yml']
        script = w['jobs']['wijzigingen']['steps'][0]['run']
        # (event, schema, tijdzone-offset die 'date +%z' teruggeeft, verwacht)
        gevallen = [('push', '', '+0200', 'true'),
                    ('schedule', '0 22 * * *', '+0100', 'true'),
                    ('schedule', '0 21 * * *', '+0100', 'false'),
                    ('schedule', '0 21 * * *', '+0200', 'true'),
                    ('schedule', '0 22 * * *', '+0200', 'false')]
        for event, schema, offset, verwacht in gevallen:
            with self.subTest(event=event, schema=schema, offset=offset), tempfile.TemporaryDirectory() as tmp:
                tmp = Path(tmp)
                nep = tmp / 'bin'
                nep.mkdir()
                (nep / 'date').write_text(f'#!/bin/sh\necho "{offset}"\n')
                (nep / 'date').chmod(0o755)
                uit = tmp / 'out'
                env = dict(os.environ, GITHUB_EVENT_NAME=event, SCHEMA=schema, GITHUB_OUTPUT=str(uit),
                           GITHUB_STEP_SUMMARY=str(tmp / 'sum'), PATH=f'{nep}:{os.environ["PATH"]}')
                r = subprocess.run(['bash', '-e', '-c', script], env=env, capture_output=True, text=True)
                self.assertEqual(r.returncode, 0, r.stderr)
                self.assertEqual(uit.read_text(), f'doorgaan={verwacht}\n')
        stap = next(s for s in w['jobs']['publiceren']['steps'] if 'VERGELIJKING' in s.get('env', {}))
        self.assertIn("github.event_name == 'schedule' && 'grondig'", stap['env']['VERGELIJKING'])
        for job in ('basiscontrole', 'rekenlab', 'rekenhuis', 'nask', 'leerinhoud', 'publiceren', 'resultaat'):
            self.assertIn('doorgaan', w['jobs'][job]['if'])

    def test_resultaatmelding_bij_succes_en_mislukking(self):
        script = WORKFLOWS['publiceer-automatisch.yml']['jobs']['resultaat']['steps'][0]['run']
        for resultaat in ('success', 'failure', 'cancelled', 'skipped'):
            with self.subTest(resultaat=resultaat), tempfile.TemporaryDirectory() as tmp:
                summary = Path(tmp) / 'summary.md'
                env = dict(os.environ, RESULTAAT=resultaat, RESULTATEN='{}',
                           GITHUB_SHA='a' * 40, GITHUB_REPOSITORY='jtreinders/Oefenlab',
                           GITHUB_SERVER_URL='https://github.com', GITHUB_RUN_ID='123',
                           GITHUB_STEP_SUMMARY=str(summary))
                result = subprocess.run(['bash', '-e', '-o', 'pipefail', '-c', script],
                                        env=env, capture_output=True, text=True)
                self.assertEqual(result.returncode == 0, resultaat == 'success')
                if resultaat != 'success':
                    self.assertIn('Re-run all jobs', summary.read_text())
                    self.assertIn('gedeeltelijk bijgewerkt', summary.read_text())
                    self.assertIn('::error::', result.stdout)

    def test_appworkflows_blijven_beschikbaar_en_browserkeuze_is_expliciet(self):
        for naam in ('rekenlab.yml', 'rekenhuis.yml', 'nask-startlab.yml', 'kwaliteitscontrole.yml'):
            w = WORKFLOWS[naam]
            self.assertIn('pull_request', w['on'])
            self.assertIn('workflow_dispatch', w['on'])
            self.assertEqual(w['on']['workflow_call']['inputs']['browsertests']['default'], 'false')
            for job in w['jobs'].values():
                self.assertIn('draft', job['if'])
                for step in job.get('steps', []):
                    if step.get('uses') == './.github/actions/browser':
                        self.assertIn("github.event_name != 'pull_request'", step['if'])
                        self.assertIn('inputs.browsertests', step['if'])
            self.assertTrue(any(p.startswith('site/') for p in w['on']['pull_request']['paths']))
        self.assertIn('workflow_call', WORKFLOWS['diagnose-publicatie.yml']['on'])

    def test_stilgevallen_verbinding_breekt_af_in_alle_publicatiecontroles(self):
        # Nachtrun 27-12-2026: checkout bleef 30 minuten hangen en de publicatie verviel.
        for naam in ('publiceer-automatisch.yml', 'controle-en-zip.yml', 'rekenlab.yml', 'rekenhuis.yml',
                     'nask-startlab.yml', 'kwaliteitscontrole.yml'):
            self.assertEqual(WORKFLOWS[naam]['env'], {'GIT_HTTP_LOW_SPEED_LIMIT': '1', 'GIT_HTTP_LOW_SPEED_TIME': '120'})

    def test_geen_dubbele_snellere_bouwchecks_in_main_aanroepen(self):
        commands = []
        for naam in ('controle-en-zip.yml', 'rekenlab.yml', 'rekenhuis.yml', 'nask-startlab.yml', 'kwaliteitscontrole.yml'):
            for job in WORKFLOWS[naam]['jobs'].values():
                for step in job.get('steps', []):
                    for line in step.get('run', '').splitlines():
                        if line.strip().startswith('python3 ') and ('--check' in line or 'tools/controleer.py' in line):
                            commands.append(line.strip().split(' --rapport')[0])
        self.assertEqual(len(commands), len(set(commands)))
        self.assertFalse((ROOT / '.github/scripts/controleer-publicatie.sh').exists())

    def test_pr_filters_behouden_voor_iedere_app(self):
        cases = {
            'rekenlab.yml': 'site/wiskunde/rekenlab/index.html',
            'rekenhuis.yml': 'bronnen/rekenhuis/model.mjs',
            'nask-startlab.yml': 'site/natuurkunde/nask-startlab/index.html',
            'kwaliteitscontrole.yml': 'site/scheikunde/stoffenlab.html',
        }
        for naam, pad in cases.items():
            filters = WORKFLOWS[naam]['on']['pull_request']['paths']
            self.assertTrue(any(fnmatch.fnmatchcase(pad, f) for f in filters))
            self.assertFalse(any(fnmatch.fnmatchcase('README.md', f) for f in filters))

    def test_selectie_documentatie_en_uploader_geen_onverwante_browsers(self):
        for paden in (['README.md', 'AGENTS.md'], ['.github/scripts/sftp_publiceer_site.py']):
            self.assertFalse(any(selectie.selecteer(paden).values()))

    def test_selectie_rekenlab_koppeling_en_nask_zonder_algemene_browser(self):
        r = selectie.selecteer(['site/wiskunde/rekenlab/app.js'])
        self.assertEqual({k for k, v in r.items() if v}, {'basisbrowser', 'rekenlab', 'rekenhuis'})
        n = selectie.selecteer(['bronnen/nask-startlab/build.py'])
        self.assertEqual({k for k, v in n.items() if v}, {'nask', 'leerinhoud'})
        n = selectie.selecteer(['site/natuurkunde/nask-startlab/index.html'])
        self.assertTrue(n['basisbrowser'])
        self.assertFalse(n['basisregressies'])

    def test_selectie_gedeeld_en_herstel_en_meerdere_commits(self):
        for pad in ('site/gedeeld/lab.css', 'site/terug.js', '.github/workflows/publiceer-automatisch.yml'):
            self.assertTrue(all(selectie.selecteer([pad]).values()))
        self.assertTrue(all(selectie.selecteer().values()))
        r = selectie.selecteer(['README.md', 'site/wiskunde/rekenhuis/app.js', 'site/img/voorbeeld.webp'])
        self.assertTrue(r['rekenhuis'] and r['leerinhoud'])
        self.assertFalse(r['rekenlab'] or r['nask'])
        self.assertTrue(selectie.selecteer(['site/wiskunde/geodriehoek.html'])['basisbrowser'])
        self.assertTrue(selectie.selecteer(['site/wiskunde/geodriehoek.html'])['basisregressies'])


if __name__ == '__main__':
    unittest.main()
