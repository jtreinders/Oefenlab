#!/usr/bin/env python3
"""Eenvoudige, hervatbare publicatie per bestand; een gemengde versie is acceptabel.

Proefrun leest uitsluitend. Publiceren controleert bytes, gebruikt tijdelijke
bestanden en stelt publieke modes expliciet in. Onbekende bestanden blijven staan.
"""
import errno
import json
import socket
import time
import uuid
import hashlib
import os
import posixpath
import stat
import subprocess
from pathlib import Path

LOCAL = Path("site")
MANIFEST = "versie.json"
TOEGESTANE_DOELMAP = "/httpdocs"


def sha256_bytes(data):
    return hashlib.sha256(data).hexdigest()


def lokale_bestanden():
    if LOCAL.is_symlink() or not LOCAL.is_dir():
        raise ValueError("Lokale site is geen gewone directory")
    bestanden = {}
    for p in sorted(LOCAL.rglob("*")):
        if p.is_symlink():
            raise SystemExit(f"Symbolische link niet toegestaan: {p}")
        if not p.is_file():
            continue
        rel = p.relative_to(LOCAL).as_posix()
        if rel == MANIFEST:
            continue
        data = p.read_bytes()
        bestanden[rel] = {"pad": p, "grootte": len(data), "sha256": sha256_bytes(data)}
    if "index.html" not in bestanden:
        raise SystemExit("site/index.html ontbreekt; publicatie geblokkeerd.")
    return bestanden


def lees_remote(sftp, pad):
    with sftp.open(pad, "rb") as f:
        return f.read()


def vergelijk(sftp, dest, lokaal):
    """Geeft (nieuw, gewijzigd, gelijk) terug."""
    print("Alleen-lezen inhoudsvergelijking; manifestclaims zijn geen bewijs van serverinhoud.")
    nieuw, gewijzigd, gelijk = [], [], 0
    for rel, info in lokaal.items():
        remote = posixpath.join(dest, rel)
        try:
            attrs = sftp.lstat(remote)
        except FileNotFoundError:
            nieuw.append(rel)
            continue
        if not stat.S_ISREG(attrs.st_mode):
            raise SystemExit(f"Geen gewoon bestand op de server: {rel}")
        if attrs.st_size != info["grootte"]:
            gewijzigd.append(rel)
            continue
        zelfde = sha256_bytes(lees_remote(sftp, remote)) == info["sha256"]
        if zelfde:
            gelijk += 1
        else:
            gewijzigd.append(rel)
    return nieuw, gewijzigd, gelijk


def controleer_map(sftp, pad, schrijven=False):
    attrs = sftp.lstat(pad)  # Geen symlinks volgen, ook niet in bovenliggende mappen.
    if not stat.S_ISDIR(attrs.st_mode):
        raise ValueError("Doelpad is geen gewone directory")
    if schrijven and stat.S_IMODE(attrs.st_mode) != 0o755:
        sftp.chmod(pad, 0o755)


def ouders(sftp, dest, rel, schrijven=False):
    pad = dest
    controleer_map(sftp, pad, schrijven)
    for deel in rel.split('/')[:-1]:
        pad = posixpath.join(pad, deel)
        try:
            controleer_map(sftp, pad, schrijven)
        except FileNotFoundError:
            if not schrijven:
                return False
            sftp.mkdir(pad, 0o755)
            controleer_map(sftp, pad, True)
    return True


def remote_hash(sftp, pad):
    h = hashlib.sha256()
    with sftp.open(pad, 'rb') as f:
        while chunk := f.read(1024 * 1024):
            h.update(chunk)
    return h.hexdigest()


def schrijf_veilig(sftp, pad, data):
    # Exclusieve willekeurige naam: nooit een onbekend hostingbestand overschrijven.
    tijdelijk = posixpath.join(posixpath.dirname(pad), '.oefenlab-' + uuid.uuid4().hex + '.upload')
    with sftp.open(tijdelijk, 'wx') as f:
        f.write(data)
    if remote_hash(sftp, tijdelijk) != sha256_bytes(data):
        raise ValueError("Uploadhash wijkt af; definitief bestand niet vervangen")
    sftp.chmod(tijdelijk, 0o644)  # Vóór rename, onafhankelijk van server-umask.
    sftp.posix_rename(tijdelijk, pad)  # Geen remove+rename-fallback.
    sftp.chmod(pad, 0o644)


def publiceer(sftp, dest, modus, commit="onbekend", verzamel=None):
    if modus not in ('proefrun', 'publiceren'):
        raise SystemExit("Onbekende publicatiemodus.")
    if dest != TOEGESTANE_DOELMAP:
        raise SystemExit("Onverwachte doelmap; publicatie geblokkeerd.")
    schrijven = modus == 'publiceren'
    if schrijven and (len(commit) != 40 or any(c not in '0123456789abcdef' for c in commit)):
        raise ValueError("Volledige commit-SHA vereist")
    controleer_map(sftp, dest, schrijven)
    lokaal = lokale_bestanden()
    nieuw, gewijzigd, gelijk = [], [], 0
    for rel, info in lokaal.items():
        pad = posixpath.join(dest, rel)
        bestaat = ouders(sftp, dest, rel, schrijven)
        attrs = None
        if bestaat:
            try:
                attrs = sftp.lstat(pad)
            except FileNotFoundError:
                pass
        if attrs and not stat.S_ISREG(attrs.st_mode):
            raise ValueError("Doelbestand is geen gewoon bestand")
        zelfde = (attrs is not None and attrs.st_size == info['grootte'] and
                  remote_hash(sftp, pad) == info['sha256'])
        if zelfde:
            gelijk += 1
            if schrijven:
                sftp.chmod(pad, 0o644)  # Herstel ook rechten van ongewijzigde inhoud.
        else:
            (gewijzigd if attrs else nieuw).append(rel)
            if schrijven:
                if verzamel is not None:
                    # Vóór het schrijven: na een verloren renameantwoord ziet een
                    # volgende poging het bestand als gelijk, maar het is wél vervangen.
                    verzamel.add(rel)
                schrijf_veilig(sftp, pad, info['pad'].read_bytes())
    if schrijven:
        manifest = posixpath.join(dest, MANIFEST)
        try:
            attrs = sftp.lstat(manifest)
        except FileNotFoundError:
            attrs = None
        if attrs and not stat.S_ISREG(attrs.st_mode):
            raise ValueError("Manifest is geen gewoon bestand")
        data = (json.dumps({'commit': commit, 'sha256': {
            rel: info['sha256'] for rel, info in lokaal.items()}}, sort_keys=True) + '\n').encode()
        schrijf_veilig(sftp, manifest, data)  # Alleen na een volledige geslaagde pass.
    print(f"Ongewijzigd: {gelijk}; nieuw: {len(nieuw)}; gewijzigd: {len(gewijzigd)}")
    if not schrijven:
        print("PROEFRUN: niets gewijzigd of verwijderd.")
    return nieuw, gewijzigd


def tijdelijk_netwerkprobleem(fout, paramiko):
    if isinstance(fout, (paramiko.AuthenticationException, paramiko.BadHostKeyException)):
        return False
    if isinstance(fout, paramiko.ssh_exception.NoValidConnectionsError):
        return bool(fout.errors) and all(tijdelijk_netwerkprobleem(e, paramiko) for e in fout.errors.values())
    if isinstance(fout, (EOFError, socket.timeout, ConnectionError)):
        return True
    if isinstance(fout, OSError):
        return fout.errno in {errno.ECONNRESET, errno.ECONNREFUSED, errno.ETIMEDOUT,
                              errno.EPIPE, errno.ENETUNREACH, errno.EHOSTUNREACH}
    return isinstance(fout, paramiko.SSHException) and not isinstance(fout, paramiko.SFTPError)



def main():
    import paramiko

    modus = os.environ.get("PUBLICATIE_MODUS", "proefrun")
    if modus == "publiceren" and os.environ.get("DEPLOY_CONFIRM") != "PUBLICEREN":
        raise SystemExit("Publicatie niet bevestigd: vul PUBLICEREN in.")
    if modus not in ('proefrun', 'publiceren'):
        raise SystemExit("Onbekende publicatiemodus.")
    dest = os.environ["DEPLOY_PATH"].rstrip("/")
    try:
        commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    except Exception:
        commit = "onbekend"

    geschreven = set()
    uitvoer = os.environ.get("GEWIJZIGD_UITVOER")
    for poging in range(4):
        try:
            verbind_en_publiceer(paramiko, dest, modus, commit, geschreven)
            if uitvoer:
                # Voor IndexNow: alleen bestanden die deze run echt heeft vervangen.
                Path(uitvoer).write_text(''.join(rel + '\n' for rel in sorted(geschreven)))
            return
        except (paramiko.SSHException, OSError, EOFError) as fout:
            if poging == 3 or not tijdelijk_netwerkprobleem(fout, paramiko):
                raise SystemExit(f"SFTP mislukt: {type(fout).__name__}; zie diagnoseworkflow.") from None
            print(f"Tijdelijke verbindingsfout; nieuwe poging {poging + 2}/4.")
            time.sleep((5, 15, 30)[poging])


def verbind_en_publiceer(paramiko, dest, modus, commit, verzamel=None):
    client = paramiko.SSHClient()
    client.load_host_keys(str(Path.home() / ".ssh" / "known_hosts"))
    client.set_missing_host_key_policy(paramiko.RejectPolicy())
    try:
        client.connect(
            hostname=os.environ["SSH_HOST"], port=int(os.environ.get("SSH_PORT") or "22"), username=os.environ["SSH_USER"],
            pkey=paramiko.Ed25519Key.from_private_key_file(str(Path.home() / ".ssh" / "id_ed25519")),
            look_for_keys=False, allow_agent=False, timeout=30, banner_timeout=30, auth_timeout=30,
        )
        client.get_transport().channel_timeout = 30
        sftp = client.open_sftp()
        sftp.get_channel().settimeout(30)
        try:
            publiceer(sftp, dest, modus, commit, verzamel)
        finally:
            sftp.close()
    finally:
        client.close()


if __name__ == "__main__":
    main()
