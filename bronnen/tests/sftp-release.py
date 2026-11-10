#!/usr/bin/env python3
"""Geïsoleerde release- en onderbrekingstests; nooit een productiesocket."""
import importlib.util
import os
from pathlib import Path
import socket
import stat
import tempfile
import threading
import unittest
from types import SimpleNamespace
from unittest.mock import Mock

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location('release', ROOT / '.github/scripts/sftp_release.py')
r = importlib.util.module_from_spec(spec)
spec.loader.exec_module(r)


class LocalSFTP:
    def __init__(self, root):
        self.root = root
        self.fail_write = None

    def path(self, path):
        assert path.startswith('/') and '..' not in path.split('/')
        return self.root / path.lstrip('/')

    def lstat(self, path):
        return self.path(path).lstat()

    def listdir_attr(self, path):
        return [SimpleNamespace(filename=p.name) for p in self.path(path).iterdir()]

    def open(self, path, mode):
        if self.fail_write and any(c in mode for c in 'wx'):
            self.fail_write(path)
        return self.path(path).open(mode.replace('wx', 'xb'))

    def mkdir(self, path, mode):
        self.path(path).mkdir(mode=mode)

    def chown(self, path, uid, gid):
        os.chown(self.path(path), uid, gid)

    def chmod(self, path, mode):
        os.chmod(self.path(path), mode)

    def utime(self, path, times):
        os.utime(self.path(path), times)


class Provider:
    isolated_test = True
    def __init__(self):
        self.active = 'old'
        self.lose_reply = False
        self.exchanges = []

    def current(self):
        return self.active

    def resolve(self):
        return self.active

    def durable_exchange(self, old, new):
        assert self.active == old
        self.active = new
        self.exchanges.append((old, new))
        if self.lose_reply:
            self.lose_reply = False
            raise EOFError('antwoord na exchange verloren')


class Release(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.remote = self.root / 'remote'
        self.remote.mkdir()
        self.sftp = LocalSFTP(self.remote)
        live = self.remote / 'httpdocs'
        live.mkdir()
        (live / 'index.html').write_bytes(b'oud')
        (live / '.provider').mkdir()
        (live / '.provider' / 'config').write_bytes(b'privaat')
        (live / 'extra').write_bytes(b'bewaren')
        (live / 'leeg').mkdir()
        (live / 'extra').chmod(0o640)
        (self.remote / 'oefenlab-release-test').mkdir()
        self.before = r.inventory(self.sftp, '/httpdocs')
        self.backup = self.root / 'backup'
        self.local = self.root / 'site'
        self.local.mkdir()
        (self.local / 'index.html').write_bytes(b'nieuw')
        (self.local / 'sub').mkdir()
        (self.local / 'sub' / 'script.js').write_bytes(b'js')

    def prepare(self):
        r.backup(self.sftp, '/httpdocs', self.backup)
        return r.stage(self.sftp, self.backup, '/oefenlab-release-test/candidate', self.local)

    def test_complete_backup_restore_and_overlay_preserve_hidden_extra_and_metadata(self):
        self.prepare()
        restored = r.stage(self.sftp, self.backup, '/oefenlab-release-test/restore')
        self.assertEqual(restored, self.before)
        self.assertEqual(r.inventory(self.sftp, '/httpdocs'), self.before)
        candidate = r.inventory(self.sftp, '/oefenlab-release-test/candidate')
        for name in ('.provider/config', 'extra', 'leeg'):
            self.assertEqual(candidate[name], self.before[name])
        self.assertEqual(candidate['index.html']['sha256'], r.digest(b'nieuw'))

    def test_upload_interrupted_leaves_live_and_backup_intact(self):
        r.backup(self.sftp, '/httpdocs', self.backup)
        self.sftp.fail_write = lambda path: (_ for _ in ()).throw(EOFError()) if path.endswith('index.html') else None
        with self.assertRaises(EOFError):
            r.stage(self.sftp, self.backup, '/oefenlab-release-test/candidate', self.local)
        self.assertEqual(r.inventory(self.sftp, '/httpdocs'), self.before)
        self.assertEqual(r.load_backup(self.backup), self.before)
        self.sftp.fail_write = None
        with self.assertRaises(FileExistsError):
            r.stage(self.sftp, self.backup, '/oefenlab-release-test/candidate', self.local)

    def test_corrupt_backup_stops_before_staging(self):
        r.backup(self.sftp, '/httpdocs', self.backup)
        obj = next((self.backup / 'objects').iterdir())
        obj.write_bytes(b'corrupt')
        with self.assertRaises(r.SafetyError):
            r.stage(self.sftp, self.backup, '/oefenlab-release-test/candidate')
        self.assertFalse((self.remote / 'oefenlab-release-test/candidate').exists())

    def test_metadata_or_byte_mismatch_blocks_candidate(self):
        r.backup(self.sftp, '/httpdocs', self.backup)
        real = self.sftp.utime
        def corrupt(path, times):
            real(path, times)
            if path.endswith('/index.html'):
                self.sftp.path(path).write_bytes(b'xxxxx')
        self.sftp.utime = corrupt
        with self.assertRaises(r.SafetyError):
            r.stage(self.sftp, self.backup, '/oefenlab-release-test/candidate', self.local)
        self.assertEqual(r.inventory(self.sftp, '/httpdocs'), self.before)

    def test_symlinks_rejected_without_following(self):
        (self.remote / 'httpdocs/link').symlink_to(self.local)
        with self.assertRaises(r.SafetyError):
            r.backup(self.sftp, '/httpdocs', self.backup)
        self.assertFalse((self.backup / 'COMPLETE').exists())

    def test_changed_source_has_no_complete_marker(self):
        real = self.sftp.open
        reads = 0
        def changing(path, mode):
            nonlocal reads
            if path == '/httpdocs/index.html':
                reads += 1
                if reads == 2:
                    self.sftp.path(path).write_bytes(b'BAD')
            return real(path, mode)
        self.sftp.open = changing
        with self.assertRaises(r.SafetyError):
            r.backup(self.sftp, '/httpdocs', self.backup)
        self.assertFalse((self.backup / 'COMPLETE').exists())

    def test_live_paths_and_symlinked_testroot_rejected(self):
        for path in ('/httpdocs/new', '/httpdocs', '/oefenlab-release-test/../httpdocs/new'):
            with self.assertRaises(r.SafetyError):
                r.stage(self.sftp, self.backup, path)
        testroot = self.remote / 'oefenlab-release-test'
        testroot.rmdir()
        testroot.symlink_to(self.remote / 'httpdocs')
        with self.assertRaises(r.SafetyError):
            r.stage(self.sftp, self.backup, '/oefenlab-release-test/new')

    def test_name_traversal_rejected(self):
        for name in ('.', '..', '', 'a/b', 'a\\b', '\x00'):
            with self.assertRaises(r.SafetyError):
                r.child('/httpdocs', name)

    def test_successful_switch_checks_live(self):
        p = Provider()
        self.assertEqual(r.controlled_switch(p, 'old', 'new', lambda c: c == 'new'), 'new')
        self.assertEqual(p.exchanges, [('old', 'new')])

    def test_failed_live_check_rolls_back_and_verifies_old(self):
        p = Provider()
        checked = []
        def check(c):
            checked.append(c)
            return c == 'old'
        with self.assertRaises(r.SafetyError):
            r.controlled_switch(p, 'old', 'new', check)
        self.assertEqual(p.active, 'old')
        self.assertEqual(checked, ['new', 'old'])

    def test_lost_exchange_reply_resolves_then_rolls_back_without_repeating(self):
        p = Provider()
        p.lose_reply = True
        with self.assertRaises(EOFError):
            r.controlled_switch(p, 'old', 'new', lambda c: c == 'old')
        self.assertEqual(p.exchanges, [('old', 'new'), ('new', 'old')])
        self.assertEqual(p.active, 'old')

    def test_unknown_state_is_not_blindly_exchanged(self):
        p = Provider()
        p.resolve = lambda: 'unknown'
        with self.assertRaisesRegex(r.SafetyError, 'Onbekende toestand'):
            r.controlled_switch(p, 'old', 'new', lambda _: True)
        self.assertEqual(len(p.exchanges), 1)

    def test_failed_rollback_verification_never_reports_success(self):
        with self.assertRaisesRegex(r.SafetyError, 'Rollback niet bewezen'):
            r.controlled_switch(Provider(), 'old', 'new', lambda _: False)

    def test_production_adapter_rejected_before_operations(self):
        p = Mock(isolated_test=False)
        with self.assertRaises(r.SafetyError):
            r.controlled_switch(p, 'old', 'new', lambda _: True)
        self.assertEqual(p.mock_calls, [])

    def test_real_sftp_wire_backup_and_stage(self):
        """Paramiko-client/server via socketpair, echte SFTP v3-pakketverwerking."""
        import paramiko
        local = self.sftp
        class Server(paramiko.ServerInterface):
            def check_auth_none(self, username):
                return paramiko.AUTH_SUCCESSFUL
            def check_channel_request(self, kind, channel):
                return paramiko.OPEN_SUCCEEDED if kind == 'session' else paramiko.OPEN_FAILED_ADMINISTRATIVELY_PROHIBITED
        class FS(paramiko.SFTPServerInterface):
            def lstat(self, path):
                return paramiko.SFTPAttributes.from_stat(local.lstat(path))
            stat = lstat
            def list_folder(self, path):
                result = []
                for p in local.path(path).iterdir():
                    attr = paramiko.SFTPAttributes.from_stat(p.lstat())
                    attr.filename = p.name
                    result.append(attr)
                return result
            def mkdir(self, path, attr):
                try:
                    local.mkdir(path, attr.st_mode)
                    return paramiko.SFTP_OK
                except OSError as e:
                    return paramiko.SFTPServer.convert_errno(e.errno)
            def chattr(self, path, attr):
                paramiko.SFTPServer.set_file_attr(str(local.path(path)), attr)
                return paramiko.SFTP_OK
            def open(self, path, flags, attr):
                try:
                    fd = os.open(local.path(path), flags, 0o600)
                    f = os.fdopen(fd, 'rb' if flags & os.O_WRONLY == 0 else 'wb')
                    handle = paramiko.SFTPHandle(flags)
                    handle.readfile = handle.writefile = f
                    return handle
                except OSError as e:
                    return paramiko.SFTPServer.convert_errno(e.errno)
        a, b = socket.socketpair()
        server = paramiko.Transport(a)
        client = paramiko.Transport(b)
        self.addCleanup(server.close)
        self.addCleanup(client.close)
        key = paramiko.RSAKey.generate(2048)
        server.add_server_key(key)
        server.set_subsystem_handler('sftp', paramiko.SFTPServer, FS)
        t = threading.Thread(target=lambda: server.start_server(server=Server()), daemon=True)
        t.start()
        client.start_client(timeout=5)
        self.assertEqual(client.get_remote_server_key(), key)
        client.auth_none('isolated-test')
        wire = paramiko.SFTPClient.from_transport(client)
        wire.get_channel().settimeout(5)
        self.addCleanup(wire.close)
        wire_before = r.inventory(wire, '/httpdocs')
        r.backup(wire, '/httpdocs', self.backup)
        expected = r.stage(wire, self.backup, '/oefenlab-release-test/candidate', self.local)
        self.assertEqual(r.inventory(wire, '/oefenlab-release-test/candidate'), expected)
        self.assertEqual(r.inventory(wire, '/httpdocs'), wire_before)


if __name__ == '__main__':
    unittest.main()
