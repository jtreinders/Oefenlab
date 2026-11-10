#!/usr/bin/env python3
"""Geïsoleerde SFTP-releasebouw; geen productie-CLI of promotieadapter.

SFTP kan geen twee bestaande directories atomair uitwisselen. Een afzonderlijke,
hostspecifieke provider moet lock, duurzame recovery en exchange bewijzen.
De bestaande uploaders blijven daarom onvoorwaardelijk geblokkeerd.
"""
import hashlib
import json
import os
import posixpath as pp
import stat
from pathlib import Path, PurePosixPath


class SafetyError(RuntimeError):
    pass


def digest(data):
    return hashlib.sha256(data).hexdigest()


def child(root, name):
    if not name or name in ('.', '..') or '/' in name or '\\' in name or '\x00' in name:
        raise SafetyError('Ongeldige SFTP-bestandsnaam')
    return pp.join(root, name)


def inventory(sftp, root):
    """Alle gewone bestanden, verborgen bestanden en lege directories; geen links.

    SFTP v3 levert geen ACL/xattrs. Dit is dus geen hostingconfiguratieback-up.
    Een provider moet daarvoor afzonderlijk een herstelbaar snapshot leveren.
    """
    result = {}
    def visit(path, rel):
        attr = sftp.lstat(path)
        mode = attr.st_mode
        item = {'mode': stat.S_IMODE(mode), 'uid': attr.st_uid, 'gid': attr.st_gid,
                'mtime': attr.st_mtime}
        if stat.S_ISDIR(mode):
            item['type'] = 'dir'
            result[rel] = item
            names = set()
            for entry in sorted(sftp.listdir_attr(path), key=lambda a: a.filename):
                name = entry.filename
                remote = child(path, name)
                if name in names:
                    raise SafetyError('Dubbele directory-entry')
                names.add(name)
                visit(remote, f'{rel}/{name}' if rel else name)
        elif stat.S_ISREG(mode):
            h = hashlib.sha256()
            size = 0
            with sftp.open(path, 'rb') as f:
                while chunk := f.read(1024 * 1024):
                    h.update(chunk)
                    size += len(chunk)
            if size != attr.st_size:
                raise SafetyError('Bestand veranderde tijdens inventarisatie')
            item.update(type='file', size=size, sha256=h.hexdigest())
            result[rel] = item
        else:
            raise SafetyError('Link of bijzonder bestand: hosting-snapshot vereist')
    visit(root, '')
    return result


def backup(sftp, root, target):
    """Nieuwe private back-up buiten checkout/webroot. COMPLETE pas na herlezing.

    De aanroeper moet een serverbrede schrijverslock houden. Dezelfde lock moet
    ook handmatige/providerwijzigingen uitsluiten; dubbele scan alleen is geen lock.
    """
    target = Path(target)
    target.mkdir(mode=0o700, parents=False, exist_ok=False)
    before = inventory(sftp, root)
    objects = target / 'objects'
    objects.mkdir(mode=0o700)
    for rel, item in before.items():
        if item['type'] != 'file':
            continue
        obj = objects / item['sha256']
        if obj.exists():
            continue
        h = hashlib.sha256()
        with sftp.open(pp.join(root, rel), 'rb') as src, obj.open('xb') as dst:
            os.chmod(obj, 0o600)
            while chunk := src.read(1024 * 1024):
                dst.write(chunk)
                h.update(chunk)
            dst.flush()
            os.fsync(dst.fileno())
        if h.hexdigest() != item['sha256'] or digest(obj.read_bytes()) != item['sha256']:
            raise SafetyError('Back-uphash wijkt af')
    if inventory(sftp, root) != before:
        raise SafetyError('Live inhoud veranderde tijdens back-up')
    payload = json.dumps(before, sort_keys=True, indent=2).encode()
    with (target / 'inventory.json').open('xb') as f:
        f.write(payload)
        f.flush()
        os.fsync(f.fileno())
    (target / 'COMPLETE').write_text(digest(payload) + '\n')
    return before


def load_backup(target):
    target = Path(target)
    data = (target / 'inventory.json').read_bytes()
    if (target / 'COMPLETE').read_text().strip() != digest(data):
        raise SafetyError('Onvolledige of beschadigde back-up')
    entries = json.loads(data)
    for rel, item in entries.items():
        if rel and (str(PurePosixPath(rel)) != rel or rel.startswith('/') or
                    any(p in ('.', '..') for p in rel.split('/')) or '\\' in rel):
            raise SafetyError('Ongeldig back-uppad')
        if item['type'] == 'file':
            sha = item['sha256']
            if len(sha) != 64 or any(c not in '0123456789abcdef' for c in sha):
                raise SafetyError('Ongeldige objecthash')
            content = (target / 'objects' / sha).read_bytes()
            if digest(content) != sha or len(content) != item['size']:
                raise SafetyError('Beschadigd back-upobject')
        elif item['type'] != 'dir':
            raise SafetyError('Onbekend back-uptype')
    if entries.get('', {}).get('type') != 'dir':
        raise SafetyError('Back-up mist rootdirectory')
    return entries


def stage(sftp, target, stage_root, local=None):
    """Herstel volledige back-up naar een NIEUWE geïsoleerde directory.

    Behoud eigenaar, groep, mode, mtime en extra bestanden. Ontbrekende rechten
    stoppen de bouw. Geen chmod op de actieve site; geen verwijderoperaties.
    """
    if (pp.normpath(stage_root) != stage_root or
            pp.dirname(stage_root) != '/oefenlab-release-test'):
        raise SafetyError('Staging uitsluitend onder geïsoleerde testroot')
    if not stat.S_ISDIR(sftp.lstat('/oefenlab-release-test').st_mode):
        raise SafetyError('Testroot is geen gewone directory')
    entries = load_backup(target)
    # Root wordt exclusief gemaakt; bestaande/half gevulde stage nooit hergebruiken.
    sftp.mkdir(stage_root, 0o700)
    expected = {rel: dict(item) for rel, item in entries.items()}
    for rel, item in sorted(entries.items(), key=lambda pair: (pair[0].count('/'), pair[0])):
        if not rel:
            continue
        path = pp.join(stage_root, rel)
        if item['type'] == 'dir':
            sftp.mkdir(path, 0o700)
        else:
            with (Path(target) / 'objects' / item['sha256']).open('rb') as src, sftp.open(path, 'wx') as dst:
                while chunk := src.read(1024 * 1024):
                    dst.write(chunk)
    if local is not None:
        local = Path(local)
        if local.is_symlink() or not (local / 'index.html').is_file():
            raise SafetyError('Ongeldige kandidaat')
        for p in sorted(local.rglob('*')):
            if p.is_symlink():
                raise SafetyError('Lokale symlink')
            rel = p.relative_to(local).as_posix()
            old = expected.get(rel)
            kind = 'dir' if p.is_dir() else 'file' if p.is_file() else None
            if kind is None or (old and old['type'] != kind):
                raise SafetyError('Typeconflict in kandidaat')
            item = dict(old or {'uid': entries['']['uid'], 'gid': entries['']['gid'],
                                'mode': 0o755 if kind == 'dir' else 0o644})
            item.update(type=kind, mtime=int(p.stat().st_mtime))
            remote = pp.join(stage_root, rel)
            if kind == 'dir':
                if not old:
                    sftp.mkdir(remote, 0o700)
            else:
                data = p.read_bytes()
                with sftp.open(remote, 'wb' if old else 'wx') as f:
                    f.write(data)
                item.update(size=len(data), sha256=digest(data))
            expected[rel] = item
    # Metadata na alle writes, directories van onder naar boven.
    for rel in sorted(expected, key=lambda r: (r.count('/'), len(r)), reverse=True):
        item = expected[rel]
        path = pp.join(stage_root, rel) if rel else stage_root
        sftp.chown(path, item['uid'], item['gid'])
        sftp.chmod(path, item['mode'])
        sftp.utime(path, (item['mtime'], item['mtime']))
    if inventory(sftp, stage_root) != expected:
        raise SafetyError('Stage wijkt af van verwachte bytes of metadata')
    return expected


def controlled_switch(provider, old, candidate, live_check):
    """Providercontract, uitsluitend voor geïsoleerde tests totdat host bewezen is.

    provider moet vóór aanroep een exclusieve lease houden; durable_exchange
    schrijft eerst een duurzaam recoveryrecord en wisselt dan atomair op hetzelfde
    filesystem. Bij verloren antwoord resolve() gebruiken, NOOIT blind herhalen.
    Een onafhankelijk recoveryproces moet ook werken als deze client verdwijnt.
    live_check controleert HTTP-bytes/routes; identiteit alleen is onvoldoende.
    """
    if not provider.isolated_test:
        raise SafetyError('Productieadapter ontbreekt; veiligheidsstop PR #436')
    if provider.current() != old:
        raise SafetyError('Actieve release veranderde')
    try:
        provider.durable_exchange(old, candidate)
        if provider.resolve() != candidate:
            raise SafetyError('Promotie niet bevestigd')
        if live_check(candidate) is not True:
            raise SafetyError('Live verificatie mislukt')
    except Exception:
        current = provider.resolve()  # Onbekende status: stoppen, recovery blijft actief.
        if current == candidate:
            provider.durable_exchange(candidate, old)
        elif current != old:
            raise SafetyError('Onbekende toestand; onafhankelijke recovery vereist') from None
        if provider.resolve() != old or live_check(old) is not True:
            raise SafetyError('Rollback niet bewezen; onafhankelijke recovery vereist') from None
        raise
    return candidate


if __name__ == '__main__':
    raise SystemExit('Geen productiepublicatie: gebruik geïsoleerde tests; PR #436 blijft van kracht.')
