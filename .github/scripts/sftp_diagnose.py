#!/usr/bin/env python3
"""Alleen lezen; JSON bevat geen host, IP, gebruikersnaam, sleutels of foutteksten."""
import concurrent.futures
import errno
import json
import logging
import os
from pathlib import Path
import socket
import stat
import time

import paramiko

logging.getLogger('paramiko').setLevel(logging.CRITICAL)
TIMEOUT = 8
TCP_TIMEOUT = 30


def meet(result, fase, actie):
    start = time.monotonic()
    try:
        waarde = actie()
    except Exception as fout:
        result[fase] = {'status': 'fout', 'type': type(fout).__name__,
                        'seconden': round(time.monotonic() - start, 2)}
        if isinstance(fout, OSError) and isinstance(fout.errno, int):
            result[fase]['code'] = errno.errorcode.get(fout.errno, 'OS_FOUT')
        return False, None
    result[fase] = {'status': 'ok', 'seconden': round(time.monotonic() - start, 2)}
    return True, waarde


def controleer_hostkey(hostkeys, host, port, sleutel):
    naam = host if port == 22 else f'[{host}]:{port}'
    bekend = hostkeys.lookup(naam)
    if bekend is None or bekend.get(sleutel.get_name()) != sleutel:
        raise ValueError('Hostkey niet vertrouwd')


def test_adres(familie, adres, host, port, hostkeys, sleutel, gebruiker):
    result = {'familie': 'IPv4' if familie == socket.AF_INET else 'IPv6'}
    for fase in ('tcp', 'ssh_handshake', 'hostkey', 'authenticatie', 'sftp', 'doelmap', 'manifest_lezen', 'http_bestandsrechten'):
        result[fase] = {'status': 'niet_getest'}
    result["tcp_timeout_seconden"] = TCP_TIMEOUT
    sock = socket.socket(familie, socket.SOCK_STREAM)
    transport = None
    try:
        sock.settimeout(TCP_TIMEOUT)
        ok, _ = meet(result, 'tcp', lambda: sock.connect(adres))
        if not ok:
            return result
        sock.settimeout(TIMEOUT)
        transport = paramiko.Transport(sock)
        transport.banner_timeout = TIMEOUT
        transport.auth_timeout = TIMEOUT
        transport.channel_timeout = TIMEOUT
        def handshake():
            transport.start_client(timeout=TIMEOUT)
            return transport.get_remote_server_key()
        ok, serversleutel = meet(result, 'ssh_handshake', handshake)
        if not ok:
            return result
        ok, _ = meet(result, 'hostkey', lambda: controleer_hostkey(
            hostkeys, host, port, serversleutel))
        if not ok:
            return result
        def authenticeer():
            transport.auth_publickey(gebruiker, sleutel)
            if not transport.is_authenticated():
                raise paramiko.AuthenticationException('Niet geauthenticeerd')
        ok, _ = meet(result, 'authenticatie', authenticeer)
        if not ok:
            return result
        ok, sftp = meet(result, 'sftp', lambda: paramiko.SFTPClient.from_transport(transport))
        if not ok:
            return result
        try:
            sftp.get_channel().settimeout(TIMEOUT)
            def doelmap():
                if not stat.S_ISDIR(sftp.lstat('/httpdocs').st_mode):
                    raise ValueError('Geen gewone map')
            meet(result, 'doelmap', doelmap)
            def manifest():
                with sftp.open('/httpdocs/versie.json', 'rb') as bestand:
                    data = json.loads(bestand.read(4 * 1024 * 1024))
                if not isinstance(data, dict) or not isinstance(data.get('sha256'), dict):
                    raise ValueError('Ongeldig manifest')
            meet(result, 'manifest_lezen', manifest)
            def bestandsrechten():
                # Alleen mode/type; geen eigenaar, padinhoud of configuratie uitlezen.
                modes = {}
                for naam in ('versie.json', 'index.html'):
                    attrs = sftp.lstat('/httpdocs/' + naam)
                    if not stat.S_ISREG(attrs.st_mode):
                        raise ValueError('Geen gewoon bestand')
                    modes[naam] = format(stat.S_IMODE(attrs.st_mode), '04o')
                return modes
            ok, modes = meet(result, 'http_bestandsrechten', bestandsrechten)
            if ok:
                result['http_bestandsrechten']['modes'] = modes
        finally:
            sftp.close()
    finally:
        if transport is not None:
            transport.close()
        sock.close()
    return result


def diagnose():
    result = {'schema': 1, 'alleen_lezen': True, 'poort': 22, 'adressen': []}
    try:
        host = os.environ['SSH_HOST']
        gebruiker = os.environ['SSH_USER']
        port = int(os.environ.get('SSH_PORT') or '22')
        if not host or not gebruiker or not 1 <= port <= 65535:
            raise ValueError('Configuratie ontbreekt')
        result['poort'] = port
        hostkeys = paramiko.HostKeys(str(Path.home() / '.ssh/known_hosts'))
        sleutel = paramiko.Ed25519Key.from_private_key_file(str(Path.home() / '.ssh/id_ed25519'))
    except Exception as fout:
        result['configuratie'] = {'status': 'fout', 'type': type(fout).__name__}
        return result
    result['configuratie'] = {'status': 'ok'}
    ok, adressen = meet(result, 'dns', lambda: socket.getaddrinfo(host, port, type=socket.SOCK_STREAM))
    if not ok:
        return result
    uniek = list(dict.fromkeys((familie, adres) for familie, _, _, _, adres in adressen
                              if familie in (socket.AF_INET, socket.AF_INET6)))
    result['dns']['IPv4'] = sum(f == socket.AF_INET for f, _ in uniek)
    result['dns']['IPv6'] = sum(f == socket.AF_INET6 for f, _ in uniek)
    # Elke geresolveerde bestemming apart, zonder geheime host/IP te loggen.
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        futures = [pool.submit(test_adres, f, a, host, port, hostkeys, sleutel, gebruiker)
                   for f, a in uniek]
        for future in futures:
            try:
                result['adressen'].append(future.result())
            except Exception as fout:
                result['adressen'].append({'intern': {'status': 'fout', 'type': type(fout).__name__}})
    return result


def geslaagd(result):
    return any(all(adres.get(fase, {}).get('status') == 'ok'
                   for fase in ('tcp', 'ssh_handshake', 'hostkey', 'authenticatie', 'sftp', 'doelmap'))
               for adres in result['adressen'])


if __name__ == '__main__':
    rapport = diagnose()
    print(json.dumps(rapport, indent=2))
    raise SystemExit(0 if geslaagd(rapport) else 1)
