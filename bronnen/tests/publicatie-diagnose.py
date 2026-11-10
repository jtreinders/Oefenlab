#!/usr/bin/env python3
"""Veiligheidsregressies zonder productieverbinding."""
import importlib.util
import io
import json
from pathlib import Path
import socket
import stat
import tempfile
import types
import unittest
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[2]
def laad(naam):
    spec = importlib.util.spec_from_file_location(naam, ROOT / '.github/scripts' / f'{naam}.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

d = laad('sftp_diagnose')
p = laad('sftp_publiceer_site')
l = laad('sftp_publish_leesmij')

class Veiligheid(unittest.TestCase):
    def test_publicatie_stopt_voor_iedere_remote_operatie(self):
        for modus in ('publiceren', 'typfout'):
            remote = Mock()
            with self.assertRaises(SystemExit):
                p.publiceer(remote, '/httpdocs', modus)
            self.assertEqual(remote.mock_calls, [])

    def test_leesmij_stopt_zonder_netwerk(self):
        with patch.object(d.socket, 'socket') as netwerk, self.assertRaises(SystemExit):
            l.main()
        netwerk.assert_not_called()

    def test_gelijke_lengte_en_manifestclaim_verbergen_geen_andere_bytes(self):
        remote = Mock()
        remote.lstat.return_value = types.SimpleNamespace(st_mode=stat.S_IFREG, st_size=3)
        remote.open.return_value = io.BytesIO(b'BAD')
        lokaal = {'index.html': {'grootte': 3, 'sha256': p.sha256_bytes(b'new')}}
        self.assertEqual(p.vergelijk(remote, '/httpdocs', lokaal), ([], ['index.html'], 0))
        remote.open.assert_called_once_with('/httpdocs/index.html', 'rb')

    def test_leesfout_is_geen_ontbrekend_bestand(self):
        remote = Mock()
        remote.lstat.side_effect = PermissionError('geheim')
        with self.assertRaises(PermissionError):
            p.vergelijk(remote, '/httpdocs', {'index.html': {}})

    def test_hostkey_naam_en_poort(self):
        key = d.paramiko.RSAKey.generate(1024)
        keys = d.paramiko.HostKeys()
        keys.add('[voorbeeld]:2222', key.get_name(), key)
        d.controleer_hostkey(keys, 'voorbeeld', 2222, key)
        with self.assertRaises(ValueError):
            d.controleer_hostkey(keys, 'voorbeeld', 22, key)
        with self.assertRaises(ValueError):
            d.controleer_hostkey(keys, 'voorbeeld', 2222, d.paramiko.RSAKey.generate(1024))

    def test_foutteksten_en_adressen_blijven_geheim(self):
        rapport = {}
        ok, _ = d.meet(rapport, 'tcp', Mock(side_effect=OSError('SECRET_HOST SECRET_USER')))
        self.assertFalse(ok)
        self.assertNotIn('SECRET', json.dumps(rapport))

    def doorloop(self, foutfase=None):
        sock = Mock()
        trans = Mock()
        sftp = Mock()
        sftp.lstat.side_effect = lambda path: types.SimpleNamespace(
            st_mode=stat.S_IFDIR if path == '/httpdocs' else stat.S_IFREG | 0o644)
        sftp.open.return_value = io.BytesIO(b'{"sha256":{}}')
        trans.is_authenticated.return_value = True
        acties = {'tcp': sock.connect, 'ssh_handshake': trans.start_client,
                  'authenticatie': trans.auth_publickey, 'sftp': Mock(return_value=sftp)}
        if foutfase in acties:
            acties[foutfase].side_effect = OSError('SECRET')
        with patch.object(d.socket, 'socket', return_value=sock), \
             patch.object(d.paramiko, 'Transport', return_value=trans), \
             patch.object(d.paramiko.SFTPClient, 'from_transport', acties['sftp']), \
             patch.object(d, 'controleer_hostkey', side_effect=ValueError('SECRET') if foutfase == 'hostkey' else None):
            result = d.test_adres(socket.AF_INET6, ('::1', 22, 0, 0), 'secret', 22, Mock(), Mock(), 'secret')
        sock.close.assert_called_once()
        if foutfase in ('tcp', 'ssh_handshake', 'hostkey'):
            trans.auth_publickey.assert_not_called()
        self.assertNotIn('SECRET', json.dumps(result))
        self.assertNotIn('::1', json.dumps(result))
        return result

    def test_fases_stoppen_bij_eerste_fout(self):
        for fase in ('tcp', 'ssh_handshake', 'hostkey', 'authenticatie', 'sftp'):
            with self.subTest(fase=fase):
                result = self.doorloop(fase)
                self.assertEqual(result[fase]['status'], 'fout')
                self.assertFalse(d.geslaagd({'adressen': [result]}))

    def test_sftp_succes_geeft_alleen_leesoperaties(self):
        result = self.doorloop()
        self.assertTrue(d.geslaagd({'adressen': [result]}))
        self.assertEqual(result['manifest_lezen']['status'], 'ok')
        self.assertEqual(result['http_bestandsrechten']['modes'],
                         {'versie.json': '0644', 'index.html': '0644'})

    def test_dns_beide_families_en_geen_geheime_waarden(self):
        with patch.dict(d.os.environ, {'SSH_HOST': 'SECRET', 'SSH_USER': 'SECRET'}), \
             patch.object(d.paramiko, 'HostKeys'), patch.object(d.paramiko.Ed25519Key, 'from_private_key_file'), \
             patch.object(d.socket, 'getaddrinfo', return_value=[
                 (socket.AF_INET, 1, 6, '', ('192.0.2.1', 22)),
                 (socket.AF_INET6, 1, 6, '', ('2001:db8::1', 22, 0, 0))]), \
             patch.object(d, 'test_adres', return_value={'tcp': {'status': 'fout'}}) as test:
            result = d.diagnose()
        self.assertEqual((result['dns']['IPv4'], result['dns']['IPv6']), (1, 1))
        self.assertEqual(test.call_count, 2)
        self.assertNotIn('SECRET', json.dumps(result))
        self.assertNotIn('192.0.2.1', json.dumps(result))

if __name__ == '__main__':
    unittest.main()
