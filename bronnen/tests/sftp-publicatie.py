#!/usr/bin/env python3
"""Publicatieregressies op tijdelijk filesystem en echt lokaal SFTP-protocol."""
import errno
import importlib.util
import json
import os
from pathlib import Path
import socket
import stat
import tempfile
import threading
import unittest
from types import SimpleNamespace
from unittest.mock import Mock, patch
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.request import Request
from urllib.error import HTTPError
from email.message import Message
from io import BytesIO
import functools
import io
import paramiko

ROOT = Path(__file__).resolve().parents[2]
def laad(naam):
    spec = importlib.util.spec_from_file_location(naam, ROOT / '.github/scripts' / (naam + '.py'))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module
p = laad('sftp_publiceer_site')
h = laad('rooktest_publicatie')
SHA = 'a' * 40


class Disk:
    def __init__(self, root):
        self.root = root
        self.fail = None
    def path(self, path):
        return self.root / path.lstrip('/')
    def lstat(self, path):
        return self.path(path).lstat()
    def listdir_attr(self, path):
        uit = []
        for kind in sorted(self.path(path).iterdir()):
            st = kind.lstat()
            uit.append(SimpleNamespace(filename=kind.name, st_mode=st.st_mode, st_size=st.st_size))
        return uit
    def open(self, path, mode):
        if self.fail == 'write' and 'w' in mode:
            # Laat een werkelijk gedeeltelijk tijdelijk bestand achter.
            self.path(path).write_bytes(b'partial')
            raise ConnectionResetError('onderbroken')
        return self.path(path).open('xb' if mode == 'wx' else mode)
    def mkdir(self, path, mode):
        self.path(path).mkdir(mode=mode)
    def chmod(self, path, mode):
        self.path(path).chmod(mode)
    def posix_rename(self, src, dst):
        os.replace(self.path(src), self.path(dst))
        if self.fail == 'rename':
            self.fail = None
            raise EOFError('antwoord verloren')


class Tests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.local = self.root / 'site'
        self.local.mkdir()
        (self.local / 'index.html').write_bytes(b'new')
        (self.local / 'lab').mkdir()
        (self.local / 'lab/a.js').write_bytes(b'asset')
        (self.root / 'httpdocs').mkdir()
        self.disk = Disk(self.root)
        self.patch = patch.object(p, 'LOCAL', self.local)
        self.patch.start()
        self.addCleanup(self.patch.stop)
    def publish(self):
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA)
    def test_repeat_repairs_modes_and_preserves_unknown_files(self):
        unknown = self.root / 'httpdocs/.provider'
        unknown.write_bytes(b'keep')
        self.publish()
        (self.root / 'httpdocs/index.html').chmod(0o600)
        (self.root / 'httpdocs/lab').chmod(0o700)
        self.publish()
        self.assertEqual(unknown.read_bytes(), b'keep')
        for name in ('index.html', 'lab/a.js', 'versie.json'):
            self.assertEqual(stat.S_IMODE((self.root / 'httpdocs' / name).stat().st_mode), 0o644)
        self.assertEqual(stat.S_IMODE((self.root / 'httpdocs/lab').stat().st_mode), 0o755)
        self.assertEqual(json.loads((self.root / 'httpdocs/versie.json').read_text())['commit'], SHA)
    def test_interrupted_write_keeps_live_file_and_rerun_recovers(self):
        live = self.root / 'httpdocs/index.html'
        live.write_bytes(b'old')
        self.disk.fail = 'write'
        with self.assertRaises(ConnectionResetError):
            self.publish()
        self.assertEqual(live.read_bytes(), b'old')
        self.assertFalse((self.root / 'httpdocs/versie.json').exists())
        self.assertTrue(list((self.root / 'httpdocs').glob('.oefenlab-*.upload')))
        self.disk.fail = None
        self.publish()
        self.assertEqual(live.read_bytes(), b'new')
    def test_republishing_earlier_site_restores_its_bytes(self):
        self.publish()
        (self.local / 'index.html').write_bytes(b'old')
        with patch.object(p, 'schrijf_veilig', wraps=p.schrijf_veilig) as write:
            self.publish()
        self.assertEqual((self.root / 'httpdocs/index.html').read_bytes(), b'old')
        self.assertEqual(write.call_count, 2)  # Gewijzigde homepage plus manifest.
    def test_lost_rename_answer_recovers(self):
        self.disk.fail = 'rename'
        with self.assertRaises(EOFError):
            self.publish()
        self.publish()
        self.assertEqual((self.root / 'httpdocs/index.html').read_bytes(), b'new')
    def test_corrupt_temp_does_not_replace_live(self):
        live = self.root / 'httpdocs/index.html'
        live.write_bytes(b'old')
        with patch.object(p, 'remote_hash', return_value='bad'):
            with self.assertRaises(ValueError):
                self.publish()
        self.assertEqual(live.read_bytes(), b'old')
    def test_written_files_collected_across_interrupted_attempt(self):
        verzameld = set()
        self.disk.fail = 'rename'
        with self.assertRaises(EOFError):
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld)
        self.disk.fail = None
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld)
        self.assertEqual(verzameld, {'index.html', 'lab/a.js'})
        nogmaals = set()
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, nogmaals)
        self.assertEqual(nogmaals, set())  # Ongewijzigd: niets te melden.
    def test_snel_uploadt_alleen_afwijkingen_volgens_online_manifest(self):
        self.publish()
        (self.local / 'index.html').write_bytes(b'nieuwer')
        (self.local / 'lab/b.js').write_bytes(b'extra')
        verzameld = set()
        with patch.object(p, 'remote_hash', wraps=p.remote_hash) as gelezen:
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld, 'snel')
        self.assertEqual(verzameld, {'index.html', 'lab/b.js'})
        # Alleen de controles direct na het schrijven: geen terugleesronde van de site.
        self.assertEqual(gelezen.call_count, 3)
        self.assertEqual((self.root / 'httpdocs/lab/b.js').read_bytes(), b'extra')
        manifest = json.loads((self.root / 'httpdocs/versie.json').read_text())
        self.assertEqual(set(manifest['sha256']), {'index.html', 'lab/a.js', 'lab/b.js'})
    def test_snel_hervat_exacte_bestanden_bij_oud_manifest(self):
        self.publish()
        live = self.root / 'httpdocs/lab'
        (self.local / 'lab/a.js').write_bytes(b'nieuw')
        (self.local / 'lab/b.js').write_bytes(b'extra')
        (self.local / 'lab/c.js').write_bytes(b'juist')
        # Oud manifest, deels geslaagde vorige upload: alleen exacte bytes overslaan.
        (live / 'a.js').write_bytes(b'nieuw')
        (live / 'a.js').chmod(0o600)
        (live / 'b.js').write_bytes(b'EXTRA')  # zelfde grootte, onjuiste bytes
        old_manifest = (self.root / 'httpdocs/versie.json').read_bytes()
        with patch.object(p, 'schrijf_veilig', wraps=p.schrijf_veilig) as write:
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, set(), 'snel', [Disk(self.root)])
        self.assertEqual({q.args[1] for q in write.call_args_list},
                         {'/httpdocs/lab/b.js', '/httpdocs/lab/c.js', '/httpdocs/versie.json'})
        self.assertEqual(stat.S_IMODE((live / 'a.js').stat().st_mode), 0o644)
        self.assertEqual((live / 'b.js').read_bytes(), b'extra')
        self.assertNotEqual((self.root / 'httpdocs/versie.json').read_bytes(), old_manifest)

    def test_snel_parallel_fout_blokkeert_manifest_en_kan_hervatten(self):
        self.publish()
        live = self.root / 'httpdocs'
        previous = (live / 'versie.json').read_bytes()
        (self.local / 'lab/asset-a.mp3').write_bytes(b'one')
        (self.local / 'lab/asset-b.mp3').write_bytes(b'two')
        (self.local / 'lab/asset-c.mp3').write_bytes(b'three')
        (self.local / 'index.html').write_bytes(b'new page')
        hint = Disk(self.root)
        oorspronkelijke = p.schrijf_veilig
        def fail_one(client, path, data):
            if path.endswith('asset-b.mp3'):
                raise ValueError('hash fout')
            oorspronkelijke(client, path, data)
        with patch.object(p, 'schrijf_veilig', side_effect=fail_one):
            with self.assertRaises(ValueError):
                p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, None, 'snel', [hint])
        self.assertEqual((live / 'versie.json').read_bytes(), previous)
        self.assertEqual((live / 'index.html').read_bytes(), b'new')
        # De geldige (eventueel) reeds geplaatste assets worden in de herstart geverifieerd.
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, None, 'snel', [hint])
        self.assertEqual((live / 'lab/asset-b.mp3').read_bytes(), b'two')
        self.assertEqual((live / 'index.html').read_bytes(), b'new page')

    def test_snel_grote_audiobatch_mapgerichte_verzoeken_en_parallel(self):
        self.publish()
        n = 6500
        for i in range(n):
            folder = self.local / 'lab' / f'audio-{i % 25:02d}'
            folder.mkdir(exist_ok=True)
            (folder / f'{i:05d}.mp3').write_bytes(str(i).encode())
        clients = [self.disk] + [Disk(self.root) for _ in range(5)]
        reads, writes = [], []
        lock = threading.Lock()
        original = p.schrijf_veilig
        def track(client, path, data):
            with lock:
                writes.append((id(client), path))
            original(client, path, data)
        original_lstat = Disk.lstat
        def stat_one(client, path):
            with lock:
                reads.append(path)
            return original_lstat(client, path)
        with patch.object(p, 'schrijf_veilig', side_effect=track), patch.object(Disk, 'lstat', stat_one):
            p.publiceer(clients[0], '/httpdocs', 'publiceren', SHA, None, 'snel', clients[1:])
        self.assertEqual(sum(path.endswith('.mp3') for _, path in writes), n)
        self.assertGreaterEqual(len({client for client, path in writes if path.endswith('.mp3')}), 2)
        self.assertFalse(any(path.endswith('.mp3') for path in reads))
        self.assertLess(len(reads), 100)  # geen lstat-per-audiobestand
        self.assertEqual(writes[-1][1], '/httpdocs/versie.json')
        # Hervat volledig onder een oud manifest: nul herschrijvingen, alle bytes gecontroleerd.
        manifest = self.root / 'httpdocs/versie.json'
        old = json.loads(manifest.read_text())
        old['sha256'] = {k: v for k, v in old['sha256'].items() if not k.endswith('.mp3')}
        manifest.write_text(json.dumps(old))
        with patch.object(p, 'schrijf_veilig', wraps=p.schrijf_veilig) as write:
            p.publiceer(clients[0], '/httpdocs', 'publiceren', SHA, None, 'snel', clients[1:])
        self.assertEqual([x.args[1] for x in write.call_args_list], ['/httpdocs/versie.json'])
        self.assertEqual(len(json.loads(manifest.read_text())['sha256']), n+2)

    def test_snel_tijdbudget_verhindert_manifest_en_vraagt_hervatten(self):
        self.publish()
        live = self.root / 'httpdocs'
        previous = (live / 'versie.json').read_bytes()
        (self.local / 'lab/new.mp3').write_bytes(b'new')
        with self.assertRaises(p.HervatBudgetVerstreken):
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, None, 'snel', [Disk(self.root)], deadline=0)
        self.assertEqual((live / 'versie.json').read_bytes(), previous)
        self.assertFalse((live / 'lab/new.mp3').exists())
        env = {'PUBLICATIE_MODUS': 'publiceren', 'DEPLOY_CONFIRM': 'PUBLICEREN', 'DEPLOY_PATH': '/httpdocs', 'GITHUB_OUTPUT': str(self.root / 'output')}
        with patch.dict(os.environ, env), patch.object(p, 'verbind_en_publiceer', side_effect=p.HervatBudgetVerstreken) as connect:
            with self.assertRaises(SystemExit):
                p.main()
        self.assertEqual(connect.call_count, 1)
        self.assertEqual((self.root / 'output').read_text(), 'onbereikbaar=true\n')

    def test_snel_symlink_bestand_en_ouder_afgewezen(self):
        self.publish()
        live = self.root / 'httpdocs'
        (self.local / 'lab/a.js').write_bytes(b'newer')
        (live / 'lab/a.js').unlink()
        (live / 'lab/a.js').symlink_to(self.local / 'index.html')
        with self.assertRaises(ValueError):
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, None, 'snel', [Disk(self.root)])
        self.assertEqual((self.local / 'index.html').read_bytes(), b'new')
        (live / 'lab/a.js').unlink()
        (live / 'lab').rmdir()
        (live / 'lab').symlink_to(self.local / 'lab', target_is_directory=True)
        with self.assertRaises(ValueError):
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, None, 'snel', [Disk(self.root)])

    def test_snel_ziet_handmatige_wijziging_niet_maar_grondig_wel(self):
        self.publish()
        (self.root / 'httpdocs/lab/a.js').write_bytes(b'kapot')
        snel = set()
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, snel, 'snel')
        self.assertEqual(snel, set())
        grondig = set()
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, grondig, 'grondig')
        self.assertEqual(grondig, {'lab/a.js'})
        self.assertEqual((self.root / 'httpdocs/lab/a.js').read_bytes(), b'asset')
    def test_snel_valt_terug_op_grondig_zonder_bruikbaar_manifest(self):
        (self.root / 'httpdocs/index.html').write_bytes(b'new')
        for inhoud in (None, b'{kapot', b'{"sha256": {"index.html": "geen-hash"}}', b'[]'):
            with self.subTest(inhoud=inhoud):
                manifest = self.root / 'httpdocs/versie.json'
                if inhoud is None:
                    manifest.unlink(missing_ok=True)
                else:
                    manifest.write_bytes(inhoud)
                verzameld = set()
                with patch('builtins.print') as uit:
                    p.publiceer(self.disk, '/httpdocs', 'proefrun', SHA, verzameld, 'snel')
                tekst = ' '.join(str(c.args[0]) for c in uit.call_args_list)
                self.assertIn('grondige vergelijking', tekst)
                self.assertIn('Ongewijzigd: 1; nieuw: 1', tekst)
    def test_snel_werkt_met_manifest_uit_de_plesk_zip(self):
        # De ZIP zet extra sleutels in versie.json; de vingerafdrukken tellen.
        import hashlib
        live = self.root / 'httpdocs'
        (live / 'lab').mkdir()
        (live / 'index.html').write_bytes(b'new')
        (live / 'lab/a.js').write_bytes(b'oud')
        (live / 'versie.json').write_text(json.dumps({
            'commit': 'c' * 40, 'werkmap_gewijzigd': False, 'instructie': 'uitpakken',
            'sha256': {'index.html': hashlib.sha256(b'new').hexdigest(),
                       'lab/a.js': hashlib.sha256(b'oud').hexdigest()}}))
        verzameld = set()
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld, 'snel')
        self.assertEqual(verzameld, {'lab/a.js'})
    def test_snel_proefrun_schrijft_niets(self):
        self.publish()
        (self.local / 'nieuw').mkdir()
        (self.local / 'nieuw/x.html').write_bytes(b'x')
        voor = sorted(q.relative_to(self.root) for q in (self.root / 'httpdocs').rglob('*'))
        nieuw, gewijzigd = p.publiceer(self.disk, '/httpdocs', 'proefrun', SHA, None, 'snel')
        self.assertEqual((nieuw, gewijzigd), (['nieuw/x.html'], []))
        self.assertEqual(sorted(q.relative_to(self.root) for q in (self.root / 'httpdocs').rglob('*')), voor)
    def test_grondig_verdeelt_werk_over_hulpkanalen(self):
        self.publish()
        (self.root / 'httpdocs/index.html').write_bytes(b'xyz')
        hulp = [Disk(self.root), Disk(self.root)]
        verzameld = set()
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld, 'grondig', hulp)
        self.assertEqual(verzameld, {'index.html'})
        self.assertEqual((self.root / 'httpdocs/index.html').read_bytes(), b'new')
    def test_grondig_vergelijkt_grootte_van_alles_en_bytes_binnen_budget(self):
        self.publish()
        (self.root / 'httpdocs/lab/a.js').write_bytes(b'groter!')   # andere grootte
        (self.root / 'httpdocs/index.html').write_bytes(b'NEW')       # zelfde grootte
        # Budget 0: geen bytes lezen, wel alle groottes; afwijkende grootte wordt hersteld.
        verzameld = set()
        with patch('builtins.print') as uit:
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld, 'grondig', (), 0)
        self.assertEqual(verzameld, {'lab/a.js'})
        self.assertIn('Bytes gecontroleerd: 0 van', ' '.join(str(c.args[0]) for c in uit.call_args_list))
        # Zonder budgetgrens wordt ook de gelijke grootte op bytes gevonden.
        verzameld = set()
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld, 'grondig')
        self.assertEqual(verzameld, {'index.html'})
    def test_grondig_gebruikt_ook_afwijking_in_online_manifest(self):
        self.publish()
        manifest = self.root / 'httpdocs/versie.json'
        data = json.loads(manifest.read_text())
        data['sha256']['lab/a.js'] = '0' * 64
        manifest.write_text(json.dumps(data))
        verzameld = set()
        p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, verzameld, 'grondig', (), 0)
        self.assertEqual(verzameld, {'lab/a.js'})
    def test_onbekende_vergelijking_geweigerd(self):
        with self.assertRaises(SystemExit):
            p.publiceer(self.disk, '/httpdocs', 'publiceren', SHA, None, 'half')
    def test_stale_site_files_are_retained(self):
        self.publish()
        (self.local / 'lab/a.js').unlink()
        self.publish()
        self.assertEqual((self.root / 'httpdocs/lab/a.js').read_bytes(), b'asset')
    def test_symlink_parent_and_target_rejected(self):
        for target in ('lab', 'index.html'):
            with self.subTest(target=target):
                path = self.root / 'httpdocs' / target
                if path.exists():
                    path.unlink()
                path.symlink_to(self.local / target)
                with self.assertRaises(ValueError):
                    self.publish()
                path.unlink()
    def test_dry_run_has_no_writes(self):
        p.publiceer(self.disk, '/httpdocs', 'proefrun')
        self.assertEqual(list((self.root / 'httpdocs').iterdir()), [])
    def test_unsafe_destination_rejected_before_network(self):
        from unittest.mock import Mock
        remote = Mock()
        with self.assertRaises(SystemExit):
            p.publiceer(remote, '/', 'publiceren', SHA)
        self.assertEqual(remote.mock_calls, [])
    def test_retry_is_bounded_and_reconnects(self):
        env = {'PUBLICATIE_MODUS': 'publiceren', 'DEPLOY_CONFIRM': 'PUBLICEREN', 'DEPLOY_PATH': '/httpdocs'}
        with patch.dict(os.environ, env), patch.object(p, 'verbind_en_publiceer', side_effect=EOFError) as connect, patch.object(p.time, 'sleep') as sleep:
            with self.assertRaises(SystemExit):
                p.main()
        self.assertEqual(connect.call_count, len(p.PAUZES) + 1)
        self.assertEqual(sleep.call_count, len(p.PAUZES))
        # samen hooguit enkele minuten wachten, binnen de 30 minuten van de job
        self.assertLessEqual(sum(p.PAUZES), 10 * 60)
    def test_onbereikbaar_gemeld_voor_nieuwe_computer(self):
        env = {'PUBLICATIE_MODUS': 'publiceren', 'DEPLOY_CONFIRM': 'PUBLICEREN', 'DEPLOY_PATH': '/httpdocs'}
        with tempfile.TemporaryDirectory() as tmp:
            uit = Path(tmp) / 'output'
            with patch.dict(os.environ, {**env, 'GITHUB_OUTPUT': str(uit)}), patch.object(p, 'verbind_en_publiceer', side_effect=EOFError), patch.object(p.time, 'sleep'):
                with self.assertRaises(SystemExit):
                    p.main()
            self.assertEqual(uit.read_text(), 'onbereikbaar=true\n')
            uit.unlink()
            # een inlogfout is geen reden voor een nieuwe computer
            with patch.dict(os.environ, {**env, 'GITHUB_OUTPUT': str(uit)}), patch.object(p, 'verbind_en_publiceer', side_effect=paramiko.AuthenticationException()), patch.object(p.time, 'sleep'):
                with self.assertRaises(SystemExit):
                    p.main()
            self.assertFalse(uit.exists())
        with patch.dict(os.environ, env), patch.object(p, 'verbind_en_publiceer', side_effect=[EOFError(), None]) as connect, patch.object(p.time, 'sleep'):
            p.main()
            self.assertEqual(connect.call_count, 2)
    def test_retry_stops_before_job_timeout(self):
        env = {'PUBLICATIE_MODUS': 'publiceren', 'DEPLOY_CONFIRM': 'PUBLICEREN', 'DEPLOY_PATH': '/httpdocs'}
        klok = iter([0, 0, p.MAX_DUUR, p.MAX_DUUR])
        with patch.dict(os.environ, env), patch.object(p, 'verbind_en_publiceer', side_effect=EOFError) as connect, \
                patch.object(p.time, 'sleep'), patch.object(p.time, 'monotonic', side_effect=lambda: next(klok)):
            with self.assertRaises(SystemExit):
                p.main()
        self.assertEqual(connect.call_count, 1)
    def test_permission_and_hostkey_errors_not_retried(self):
        error = paramiko.ssh_exception.NoValidConnectionsError({('local', 22): ConnectionRefusedError(errno.ECONNREFUSED, 'refused')})
        self.assertTrue(p.tijdelijk_netwerkprobleem(error, paramiko))
        for exc in (PermissionError(errno.EACCES, 'denied'), paramiko.AuthenticationException(),
                    paramiko.BadHostKeyException('host', paramiko.RSAKey.generate(1024), paramiko.RSAKey.generate(1024))):
            self.assertFalse(p.tijdelijk_netwerkprobleem(exc, paramiko))
    def test_real_sftp_protocol(self):
        disk = self.disk
        class Interface(paramiko.SFTPServerInterface):
            def list_folder(self, path):
                try:
                    uit = []
                    for kind in sorted(disk.path(path).iterdir()):
                        a = paramiko.SFTPAttributes.from_stat(kind.lstat())
                        a.filename = kind.name
                        uit.append(a)
                    return uit
                except OSError as e:
                    return paramiko.SFTPServer.convert_errno(e.errno)
            def lstat(self, path):
                try:
                    return paramiko.SFTPAttributes.from_stat(disk.lstat(path))
                except OSError as e:
                    return paramiko.SFTPServer.convert_errno(e.errno)
            stat = lstat
            def mkdir(self, path, attr):
                disk.mkdir(path, attr.st_mode)
                return paramiko.SFTP_OK
            def chattr(self, path, attr):
                disk.chmod(path, attr.st_mode)
                return paramiko.SFTP_OK
            def open(self, path, flags, attr):
                try:
                    fd = os.open(disk.path(path), flags, 0o600)
                    f = os.fdopen(fd, 'wb' if flags & os.O_WRONLY else 'rb')
                    handle = paramiko.SFTPHandle(flags)
                    handle.readfile = handle.writefile = f
                    return handle
                except OSError as e:
                    return paramiko.SFTPServer.convert_errno(e.errno)
            def posix_rename(self, src, dst):
                disk.posix_rename(src, dst)
                return paramiko.SFTP_OK
        class Auth(paramiko.ServerInterface):
            def check_auth_none(self, username):
                return paramiko.AUTH_SUCCESSFUL
            def check_channel_request(self, kind, chanid):
                return paramiko.OPEN_SUCCEEDED
        a, b = socket.socketpair()
        server = paramiko.Transport(a)
        client = paramiko.Transport(b)
        server.add_server_key(paramiko.RSAKey.generate(1024))
        server.set_subsystem_handler('sftp', paramiko.SFTPServer, Interface)
        try:
            server.start_server(event=threading.Event(), server=Auth())
            client.start_client(timeout=5)
            client.auth_none('local-test')
            with paramiko.SFTPClient.from_transport(client) as sftp, \
                    paramiko.SFTPClient.from_transport(client) as hulp:
                p.publiceer(sftp, '/httpdocs', 'publiceren', SHA)
                p.publiceer(sftp, '/httpdocs', 'publiceren', SHA, None, 'grondig', [hulp])
                # Werkelijke gelijktijdige writes over twee SFTP-kanalen.
                for i in range(32):
                    (self.local / 'lab' / f'audio-{i:02d}.mp3').write_bytes(bytes([i]) * (64000+i))
                clients_gebruikt = set()
                original = p.schrijf_veilig
                def observeer(client, path, data):
                    if path.endswith('.mp3'):
                        clients_gebruikt.add(id(client))
                    original(client, path, data)
                with patch.object(p, 'schrijf_veilig', side_effect=observeer):
                    p.publiceer(sftp, '/httpdocs', 'publiceren', SHA, None, 'snel', [hulp])
                self.assertEqual(len(clients_gebruikt), 2)
                for i in range(32):
                    self.assertEqual((self.root / 'httpdocs/lab' / f'audio-{i:02d}.mp3').read_bytes(), bytes([i]) * (64000+i))
                (self.local / 'index.html').write_bytes(b'newer')
                verzameld = set()
                p.publiceer(sftp, '/httpdocs', 'publiceren', SHA, verzameld, 'snel', [hulp])
                self.assertEqual(verzameld, {'index.html'})
                (self.local / 'index.html').write_bytes(b'new')
                p.publiceer(sftp, '/httpdocs', 'publiceren', SHA, None, 'snel', [hulp])
            self.assertEqual((self.root / 'httpdocs/index.html').read_bytes(), b'new')
        finally:
            client.close()
            server.close()
    def test_http_rooktest_alleen_exacte_www_301_toegestaan(self):
        def redirect(van, code, *locaties):
            headers = Message()
            for locatie in locaties:
                headers['Location'] = locatie
            return HTTPError(van, code, 'Moved', headers, BytesIO(b''))
        for pad in ('/', '/versie.json', '/wiskunde/rekenhuis/index.html'):
            van = 'https://www.jtreinders.nl' + pad
            doel = 'https://jtreinders.nl' + pad
            req = Request(van, headers={'Cache-Control': 'no-cache', 'User-Agent': 'test'})
            req.add_unredirected_header('Host', 'www.jtreinders.nl')
            req.add_unredirected_header('Cookie', 'niet-doorsturen')
            response = Mock()
            opener = Mock()
            opener.open.side_effect = [redirect(van, 301, doel), response]
            self.assertIs(h.open_gecontroleerd(opener, req), response)
            self.assertEqual(opener.open.call_count, 2)
            vervolg = opener.open.call_args.args[0]
            self.assertEqual(vervolg.full_url, doel)
            self.assertEqual(dict(vervolg.header_items()), {'Cache-control': 'no-cache', 'User-agent': 'test'})
        van = 'https://www.jtreinders.nl/versie.json'
        doel = 'https://jtreinders.nl/versie.json'
        for bron, code, locaties in (
            (van, 302, [doel]), (van, 307, [doel]), (van, 308, [doel]),
            (van, 301, []), (van, 301, [doel, doel]),
            (van, 301, ['http://jtreinders.nl/versie.json']),
            (van, 301, ['https://jtreinders.nl/']),
            (van, 301, [doel + '?x=1']), (van, 301, [doel + '#x']),
            (van, 301, ['/versie.json']), (van, 301, ['https://example.org/versie.json']),
            ('https://jtreinders.nl/versie.json', 301, [van]),
            ('https://www.jtreinders.nl.example.org/versie.json', 301, [doel])):
            with self.subTest(bron=bron, code=code, locaties=locaties):
                opener = Mock()
                opener.open.side_effect = redirect(bron, code, *locaties)
                with self.assertRaises(HTTPError):
                    h.open_gecontroleerd(opener, Request(bron))
                opener.open.assert_called_once()
        opener = Mock()
        opener.open.side_effect = [redirect(van, 301, doel), redirect(doel, 301, van)]
        with self.assertRaises(HTTPError):
            h.open_gecontroleerd(opener, Request(van))
        self.assertEqual(opener.open.call_count, 2)

    def test_http_smoke_groot_manifest_blijft_volledig_gecontroleerd(self):
        from http_inhoud import MAX_BYTES, MAX_MANIFEST_BYTES
        # Meer dan 2 MiB met echte paden en hashes, niet alleen JSON-opvulling.
        hashes = {'index.html': p.sha256_bytes(b'new'), 'lab/a.js': p.sha256_bytes(b'asset')}
        for i in range(9000):
            pad = 'lab/' + 'a' * 170 + f'-{i}.js'
            (self.local / pad).write_bytes(b'asset')
            hashes[pad] = p.sha256_bytes(b'asset')
        versie = self.local / 'versie.json'
        data = json.dumps({'commit': SHA, 'sha256': hashes}).encode()
        self.assertGreater(len(data), MAX_BYTES)
        self.assertLess(len(data), MAX_MANIFEST_BYTES)
        versie.write_bytes(data)
        class Quiet(SimpleHTTPRequestHandler):
            def log_message(self, *args):
                pass
        server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(self.local)))
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            base = f'http://127.0.0.1:{server.server_port}'
            with patch.object(h, 'PADEN', ('versie.json',)), patch.object(h.time, 'sleep'):
                h.controleer(base, self.local, SHA)
                with self.assertRaisesRegex(SystemExit, 'Onverwachte live commit'):
                    h.controleer(base, self.local, 'b' * 40)
                (self.local / 'lab/a.js').write_bytes(b'bad')
                with self.assertRaisesRegex(SystemExit, 'Manifesthashes wijken af'):
                    h.controleer(base, self.local, SHA)
                (self.local / 'lab/a.js').write_bytes(b'asset')
                for bad, reden in ((data[:-10], 'Unterminated|Expecting'),
                                   (data + b' ' * MAX_MANIFEST_BYTES, 'te grote body')):
                    versie.write_bytes(bad)
                    with self.assertRaisesRegex(SystemExit, reden):
                        h.controleer(base, self.local, SHA)
        finally:
            server.shutdown()
            server.server_close()
            thread.join()

    def test_http_smoke_wachtpagina_host_is_waarschuwing_geen_fout(self):
        """#1704: de wachtpagina van de host geeft een waarschuwing; een echte fout blijft een fout."""
        wacht = (b'<!DOCTYPE html><html lang="en"><head><title>One moment, please...</title>'
                 b'</head><body>Please wait</body></html>')
        thuis = b'<html><title>Oefenlab</title><script src="homepage.js"></script><script src="onderdelen.js"></script></html>'

        class Antwoord(io.BytesIO):
            def __init__(self, data, status=200, soort='text/html'):
                super().__init__(data)
                self.status = status
                self.headers = {'Content-Type': soort}
            def __enter__(self):
                return self
            def __exit__(self, *a):
                return False

        (self.local / 'index.html').write_bytes(thuis)

        def server(reeks):
            antwoorden = iter(reeks)
            return lambda opener, req, timeout=20: next(antwoorden)

        with patch.object(h, 'PADEN', ('',)), patch.object(h.time, 'sleep') as slaap:
            # Steeds de wachtpagina: geen SystemExit, wel het adres terug als niet gecontroleerd.
            with patch.object(h, 'open_gecontroleerd', server([Antwoord(wacht) for _ in range(5)])):
                self.assertEqual(h.controleer('https://jtreinders.nl', self.local, SHA), ['https://jtreinders.nl/'])
            self.assertEqual([c.args[0] for c in slaap.call_args_list], list(h.WACHTPAUZES))
            # Eerst de wachtpagina, daarna de echte homepage: gewoon geslaagd.
            with patch.object(h, 'open_gecontroleerd', server([Antwoord(wacht), Antwoord(thuis)])):
                self.assertEqual(h.controleer('https://jtreinders.nl', self.local, SHA), [])
            # Een andere pagina zonder Oefenlab blijft een fout.
            with patch.object(h, 'open_gecontroleerd', server([Antwoord(b"<html><title>Parked</title></html>") for _ in range(3)])):
                with self.assertRaisesRegex(SystemExit, 'Geen herkenbare Oefenlab-homepage'):
                    h.controleer('https://jtreinders.nl', self.local, SHA)
            # Een HTTP-fout (zoals 404) blijft een fout.
            with patch.object(h, 'open_gecontroleerd', server([Antwoord(thuis, status=404) for _ in range(3)])):
                with self.assertRaisesRegex(SystemExit, 'geen 200'):
                    h.controleer('https://jtreinders.nl', self.local, SHA)

    def test_http_smoke_checks_bytes_commit_and_favicon(self):
        for route in h.PADEN:
            if not route or route == 'versie.json':
                continue
            dest = self.local / route
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(
                b'User-agent: *\nDisallow:\n' if route == 'robots.txt' else
                b'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://jtreinders.nl/</loc></url></urlset>' if route == 'sitemap.xml' else
                b'<html><title>Lab</title></html>' if route.endswith('.html') else b'test')
        (self.local / 'index.html').write_bytes(b'<html><title>Oefenlab</title><script src="homepage.js"></script><script src="onderdelen.js"></script></html>')
        self.publish()
        class Quiet(SimpleHTTPRequestHandler):
            wrong_type = False
            def guess_type(self, path):
                return 'text/html' if self.wrong_type else super().guess_type(path)
            def log_message(self, *args):
                pass
        server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(self.root / 'httpdocs')))
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            base = f'http://127.0.0.1:{server.server_port}'
            h.controleer(base, self.local, SHA)
            live = self.root / 'httpdocs'
            for route, bad in [('robots.txt', b'<html><title>Challenge</title></html>'),
                               ('sitemap.xml', b'<html/>'), ('versie.json', b'{}')]:
                original = (live / route).read_bytes()
                (live / route).write_bytes(bad)
                with self.subTest(route=route), patch.object(h.time, 'sleep'), self.assertRaises(SystemExit):
                    h.controleer(base, self.local, SHA)
                (live / route).write_bytes(original)
            with patch.object(h.time, 'sleep'), self.assertRaises(SystemExit):
                h.controleer(base, self.local, 'b' * 40)
            Quiet.wrong_type = True
            with patch.object(h.time, 'sleep'), self.assertRaises(SystemExit):
                h.controleer(base, self.local, SHA)
            Quiet.wrong_type = False
            (self.root / 'httpdocs/favicon.ico').unlink()
            with patch.object(h.time, 'sleep'), self.assertRaises(SystemExit):
                h.controleer(base, self.local, SHA)
        finally:
            server.shutdown()
            server.server_close()
            thread.join()

if __name__ == '__main__':
    unittest.main()
