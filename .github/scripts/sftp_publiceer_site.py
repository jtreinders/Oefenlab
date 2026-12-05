#!/usr/bin/env python3
"""Eenvoudige, hervatbare publicatie per bestand; een gemengde versie is acceptabel.

Proefrun leest uitsluitend. Publiceren controleert bytes, gebruikt tijdelijke
bestanden en stelt publieke modes expliciet in. Onbekende bestanden blijven staan.

Twee manieren van vergelijken (besluit JT 06-12-2026):
- snel: vergelijk met het manifest (versie.json) dat online staat. Alleen
  bestanden waarvan de vingerafdruk afwijkt, gaan opnieuw. Gebruikt na elke merge.
- grondig: lees de echte bytes op de server terug, met meerdere SFTP-kanalen
  tegelijk. Vangt ook handmatige wijzigingen in Plesk. Gebruikt elke nacht.
Ontbreekt of klopt het online manifest niet, dan valt snel terug op grondig.
"""
import errno
import json
import socket
import time
import uuid
from concurrent.futures import ThreadPoolExecutor
import hashlib
import os
import posixpath
import stat
import subprocess
from pathlib import Path

LOCAL = Path("site")
MANIFEST = "versie.json"
TOEGESTANE_DOELMAP = "/httpdocs"
VERGELIJKINGEN = ("snel", "grondig")
SHA_TEKENS = set("0123456789abcdef")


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


def controleer_map(sftp, pad, schrijven=False):
    attrs = sftp.lstat(pad)  # Geen symlinks volgen, ook niet in bovenliggende mappen.
    if not stat.S_ISDIR(attrs.st_mode):
        raise ValueError("Doelpad is geen gewone directory")
    if schrijven and stat.S_IMODE(attrs.st_mode) != 0o755:
        sftp.chmod(pad, 0o755)


def remote_hash(sftp, pad, grootte=None):
    h = hashlib.sha256()
    with sftp.open(pad, 'rb') as f:
        if grootte and hasattr(f, 'prefetch'):
            f.prefetch(grootte)  # Verzoeken tegelijk versturen: scheelt wachttijd per blok.
        while chunk := f.read(1024 * 1024):
            h.update(chunk)
    return h.hexdigest()


def schrijf_veilig(sftp, pad, data):
    # Exclusieve willekeurige naam: nooit een onbekend hostingbestand overschrijven.
    tijdelijk = posixpath.join(posixpath.dirname(pad), '.oefenlab-' + uuid.uuid4().hex + '.upload')
    with sftp.open(tijdelijk, 'wx') as f:
        f.write(data)
    if remote_hash(sftp, tijdelijk, len(data)) != sha256_bytes(data):
        raise ValueError("Uploadhash wijkt af; definitief bestand niet vervangen")
    sftp.chmod(tijdelijk, 0o644)  # Vóór rename, onafhankelijk van server-umask.
    sftp.posix_rename(tijdelijk, pad)  # Geen remove+rename-fallback.
    sftp.chmod(pad, 0o644)


def lees_online_manifest(sftp, dest):
    """Vingerafdrukken uit het online versie.json, of None als dat niet bruikbaar is."""
    pad = posixpath.join(dest, MANIFEST)
    try:
        attrs = sftp.lstat(pad)
        if not stat.S_ISREG(attrs.st_mode) or attrs.st_size > 5 * 1024 * 1024:
            return None
        with sftp.open(pad, 'rb') as f:
            if hasattr(f, 'prefetch'):
                f.prefetch(attrs.st_size)
            gegevens = json.loads(f.read().decode('utf-8'))
    except (FileNotFoundError, ValueError, UnicodeDecodeError):
        return None
    hashes = gegevens.get('sha256') if isinstance(gegevens, dict) else None
    if not isinstance(hashes, dict) or not hashes:
        return None
    if not all(isinstance(k, str) and isinstance(v, str) and len(v) == 64 and set(v) <= SHA_TEKENS
               for k, v in hashes.items()):
        return None
    return hashes


def bovenliggende_mappen(paden):
    mappen = set()
    for rel in paden:
        delen = rel.split('/')[:-1]
        for i in range(1, len(delen) + 1):
            mappen.add('/'.join(delen[:i]))
    return sorted(mappen, key=lambda m: (m.count('/'), m))


def controleer_mappen(sftp, dest, mappen, schrijven):
    """Elke map één keer (ouders vóór kinderen); geeft de bestaande mappen terug."""
    controleer_map(sftp, dest, schrijven)
    bestaand = {''}
    for rel in mappen:
        if posixpath.dirname(rel) not in bestaand:
            continue  # Ouder ontbreekt in een proefrun: kind ontbreekt ook.
        pad = posixpath.join(dest, rel)
        try:
            controleer_map(sftp, pad, schrijven)
        except FileNotFoundError:
            if not schrijven:
                continue
            sftp.mkdir(pad, 0o755)
            controleer_map(sftp, pad, True)
        bestaand.add(rel)
    return bestaand


def status_grondig(sftp, dest, rel, info):
    """(status, mode) met status 'nieuw', 'gewijzigd' of 'gelijk'; alleen lezen."""
    try:
        attrs = sftp.lstat(posixpath.join(dest, rel))
    except FileNotFoundError:
        return 'nieuw', None
    if not stat.S_ISREG(attrs.st_mode):
        raise ValueError("Doelbestand is geen gewoon bestand")
    if attrs.st_size != info['grootte']:
        return 'gewijzigd', attrs.st_mode
    zelfde = remote_hash(sftp, posixpath.join(dest, rel), info['grootte']) == info['sha256']
    return ('gelijk' if zelfde else 'gewijzigd'), attrs.st_mode


def vergelijk_grondig(sftp, dest, lokaal, bestaande_mappen, hulpclients=()):
    """Leest echte serverbytes; verdeelt het werk over de extra SFTP-kanalen."""
    taken = [rel for rel in lokaal if posixpath.dirname(rel) in bestaande_mappen]
    uitkomst = {rel: ('nieuw', None) for rel in lokaal if rel not in taken}
    clients = [sftp, *hulpclients]
    groepen = [taken[i::len(clients)] for i in range(len(clients))]

    def werk(client, groep):
        return {rel: status_grondig(client, dest, rel, lokaal[rel]) for rel in groep}

    if len(clients) == 1:
        uitkomst.update(werk(sftp, taken))
    else:
        with ThreadPoolExecutor(max_workers=len(clients)) as pool:
            for deel in pool.map(werk, clients, groepen):
                uitkomst.update(deel)
    return uitkomst


def vergelijk_snel(sftp, dest, lokaal, online):
    """Alleen bestanden waarvan de online vingerafdruk afwijkt, worden bekeken."""
    uitkomst = {}
    for rel, info in lokaal.items():
        if online.get(rel) == info['sha256']:
            uitkomst[rel] = ('gelijk', None)  # Mode onbekend: niet aanraken.
            continue
        try:
            attrs = sftp.lstat(posixpath.join(dest, rel))
        except FileNotFoundError:
            uitkomst[rel] = ('nieuw', None)
            continue
        if not stat.S_ISREG(attrs.st_mode):
            raise ValueError("Doelbestand is geen gewoon bestand")
        uitkomst[rel] = ('gewijzigd', attrs.st_mode)
    return uitkomst


def publiceer(sftp, dest, modus, commit="onbekend", verzamel=None, vergelijking="grondig", hulpclients=()):
    if modus not in ('proefrun', 'publiceren'):
        raise SystemExit("Onbekende publicatiemodus.")
    if vergelijking not in VERGELIJKINGEN:
        raise SystemExit("Onbekende vergelijking.")
    if dest != TOEGESTANE_DOELMAP:
        raise SystemExit("Onverwachte doelmap; publicatie geblokkeerd.")
    schrijven = modus == 'publiceren'
    if schrijven and (len(commit) != 40 or any(c not in SHA_TEKENS for c in commit)):
        raise ValueError("Volledige commit-SHA vereist")
    lokaal = lokale_bestanden()
    start = time.monotonic()

    online = lees_online_manifest(sftp, dest) if vergelijking == 'snel' else None
    if vergelijking == 'snel' and online is None:
        print("Online manifest ontbreekt of klopt niet: grondige vergelijking.")
        vergelijking = 'grondig'
    print(f"Vergelijking: {vergelijking}.")

    if vergelijking == 'snel':
        controleer_map(sftp, dest, schrijven)
        uitkomst = vergelijk_snel(sftp, dest, lokaal, online)
        te_doen = [rel for rel, (st, _) in uitkomst.items() if st != 'gelijk']
        bestaande_mappen = controleer_mappen(sftp, dest, bovenliggende_mappen(te_doen), schrijven)
    else:
        bestaande_mappen = controleer_mappen(sftp, dest, bovenliggende_mappen(lokaal), schrijven)
        uitkomst = vergelijk_grondig(sftp, dest, lokaal, bestaande_mappen, hulpclients)

    nieuw, gewijzigd, gelijk = [], [], 0
    for rel, info in lokaal.items():
        status, mode = uitkomst[rel]
        pad = posixpath.join(dest, rel)
        if status == 'gelijk':
            gelijk += 1
            if schrijven and mode is not None and stat.S_IMODE(mode) != 0o644:
                sftp.chmod(pad, 0o644)  # Herstel afwijkende rechten van ongewijzigde inhoud.
            continue
        (nieuw if status == 'nieuw' else gewijzigd).append(rel)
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
    print(f"Ongewijzigd: {gelijk}; nieuw: {len(nieuw)}; gewijzigd: {len(gewijzigd)}; "
          f"duur: {time.monotonic() - start:.0f} s")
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
    vergelijking = os.environ.get("VERGELIJKING", "grondig")
    if vergelijking not in VERGELIJKINGEN:
        raise SystemExit("Onbekende vergelijking: kies snel of grondig.")
    dest = os.environ["DEPLOY_PATH"].rstrip("/")
    try:
        commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    except Exception:
        commit = "onbekend"

    geschreven = set()
    uitvoer = os.environ.get("GEWIJZIGD_UITVOER")
    for poging in range(4):
        try:
            verbind_en_publiceer(paramiko, dest, modus, commit, geschreven, vergelijking)
            if uitvoer:
                # Voor IndexNow: alleen bestanden die deze run echt heeft vervangen.
                Path(uitvoer).write_text(''.join(rel + '\n' for rel in sorted(geschreven)))
            return
        except (paramiko.SSHException, OSError, EOFError) as fout:
            if poging == 3 or not tijdelijk_netwerkprobleem(fout, paramiko):
                raise SystemExit(f"SFTP mislukt: {type(fout).__name__}; zie diagnoseworkflow.") from None
            print(f"Tijdelijke verbindingsfout; nieuwe poging {poging + 2}/4.")
            time.sleep((5, 15, 30)[poging])


HULPKANALEN = 5  # Extra SFTP-kanalen voor de grondige vergelijking (alleen lezen).


def verbind_en_publiceer(paramiko, dest, modus, commit, verzamel=None, vergelijking="grondig"):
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
        hulp = []
        try:
            if vergelijking == "grondig":
                for _ in range(HULPKANALEN):
                    try:
                        kanaal = client.open_sftp()
                    except paramiko.SSHException:
                        break  # Server staat minder kanalen toe: verder met wat er is.
                    kanaal.get_channel().settimeout(30)
                    hulp.append(kanaal)
                print(f"SFTP-kanalen voor vergelijken: {1 + len(hulp)}")
            publiceer(sftp, dest, modus, commit, verzamel, vergelijking, hulp)
        finally:
            for kanaal in hulp:
                kanaal.close()
            sftp.close()
    finally:
        client.close()


if __name__ == "__main__":
    main()
