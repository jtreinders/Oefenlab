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
import random
import threading
import uuid
from concurrent.futures import ThreadPoolExecutor
import hashlib
import os
import posixpath
import stat
import sys
import subprocess
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from http_inhoud import MAX_MANIFEST_BYTES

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
        if not stat.S_ISREG(attrs.st_mode) or attrs.st_size > MAX_MANIFEST_BYTES:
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


def lees_mappen(sftp, dest, mappen, hulpclients=()):
    """Eén listdir per map (verdeeld over de kanalen): {rel: attrs} van alles op de server."""
    clients = [sftp, *hulpclients]
    groepen = [mappen[i::len(clients)] for i in range(len(clients))]

    def werk(client, groep):
        gevonden = {}
        for rel in groep:
            for attrs in client.listdir_attr(posixpath.join(dest, rel) if rel else dest):
                gevonden[posixpath.join(rel, attrs.filename) if rel else attrs.filename] = attrs
        return gevonden

    server = {}
    with ThreadPoolExecutor(max_workers=len(clients)) as pool:
        for deel in pool.map(werk, clients, groepen):
            server.update(deel)
    return server


def vergelijk_grondig(sftp, dest, lokaal, bestaande_mappen, hulpclients=(), online=None, bytebudget=None):
    """Bestaan, soort en grootte van álle bestanden; bytes van zoveel mogelijk bestanden.

    De site is te groot (ca. 500 MB) om elke nacht helemaal terug te lezen. Daarom:
    elke map één listdir; elk bestand op grootte vergelijken; daarna echte bytes van
    willekeurig gekozen bestanden zolang het tijdsbudget het toelaat.
    """
    server = lees_mappen(sftp, dest, sorted(bestaande_mappen), hulpclients)
    uitkomst, kandidaten = {}, []
    for rel, info in lokaal.items():
        attrs = server.get(rel)
        if attrs is None:
            uitkomst[rel] = ('nieuw', None)
        elif not stat.S_ISREG(attrs.st_mode):
            raise ValueError("Doelbestand is geen gewoon bestand")
        elif attrs.st_size != info['grootte'] or (online and online.get(rel) not in (None, info['sha256'])):
            uitkomst[rel] = ('gewijzigd', attrs.st_mode)
        else:
            uitkomst[rel] = ('gelijk', attrs.st_mode)
            kandidaten.append(rel)

    random.shuffle(kandidaten)
    einde = None if bytebudget is None else time.monotonic() + bytebudget
    clients = [sftp, *hulpclients]
    rij = iter(kandidaten)
    slot = threading.Lock()
    gecontroleerd = [0]

    def werk(client):
        while einde is None or time.monotonic() < einde:
            with slot:
                rel = next(rij, None)
            if rel is None:
                return
            info = lokaal[rel]
            if remote_hash(client, posixpath.join(dest, rel), info['grootte']) != info['sha256']:
                uitkomst[rel] = ('gewijzigd', uitkomst[rel][1])
            with slot:
                gecontroleerd[0] += 1

    with ThreadPoolExecutor(max_workers=len(clients)) as pool:
        list(pool.map(werk, clients))
    print(f"Bytes gecontroleerd: {gecontroleerd[0]} van {len(kandidaten)} bestanden met gelijke grootte.")
    return uitkomst


class HervatBudgetVerstreken(TimeoutError):
    """Stop veilig vóór de jobtimeout; de volgende run controleert reeds ontvangen bytes."""


def tijdcontrole(deadline):
    if deadline is not None and time.monotonic() >= deadline:
        raise HervatBudgetVerstreken('SFTP-tijdbudget verstreken')


def parallel_per_client(clients, items, functie, *, label=None, deadline=None):
    """Exclusief één SFTP-client per worker; stop nieuwe taken bij een fout."""
    rij = iter(items)
    slot = threading.Lock()
    stop = threading.Event()
    verwerkt = 0

    def werk(client):
        nonlocal verwerkt
        try:
            while not stop.is_set():
                with slot:
                    if stop.is_set():
                        return
                    item = next(rij, None)
                if item is None:
                    return
                tijdcontrole(deadline)
                functie(client, item)
                with slot:
                    verwerkt += 1
                    if label and verwerkt % 250 == 0:
                        print(f"{label}: {verwerkt}/{len(items)}.")
        except BaseException:
            stop.set()
            raise

    with ThreadPoolExecutor(max_workers=len(clients)) as pool:
        futures = [pool.submit(werk, client) for client in clients]
        # Contextmanager wacht ook bij een fout op reeds actieve taken vóór
        # de kanalen gesloten worden. Nooit het manifest schrijven bij een fout.
        fouten = []
        for future in futures:
            try:
                future.result()
            except BaseException as fout:
                fouten.append(fout)
        if fouten:
            # Valideerfouten mogen niet verstopt raken achter een tijdelijke netwerkfout.
            raise next((f for f in fouten if isinstance(f, (ValueError, PermissionError, SystemExit))), fouten[0])


def vergelijk_snel(sftp, dest, lokaal, online, bestaande_mappen, hulpclients=(), deadline=None):
    """Lees per geraakte map, hervat alleen na bewezen exacte doelbytes."""
    uitkomst = {}
    afwijkend = [rel for rel, info in lokaal.items() if online.get(rel) != info['sha256']]
    for rel in lokaal:
        if online.get(rel) == lokaal[rel]['sha256']:
            uitkomst[rel] = ('gelijk', None)  # Snel: niet aan ongewijzigde paden komen.
    mappen = sorted({posixpath.dirname(rel) for rel in afwijkend} & bestaande_mappen)
    server = lees_mappen(sftp, dest, mappen, hulpclients)
    te_verifieren = []
    for rel in afwijkend:
        attrs = server.get(rel)
        if attrs is None:
            uitkomst[rel] = ('nieuw', None)
        elif not stat.S_ISREG(attrs.st_mode):
            raise ValueError("Doelbestand is geen gewoon bestand")
        elif attrs.st_size == lokaal[rel]['grootte']:
            te_verifieren.append(rel)
            uitkomst[rel] = ('gewijzigd', attrs.st_mode)
        else:
            uitkomst[rel] = ('gewijzigd', attrs.st_mode)

    def controleer(client, rel):
        info = lokaal[rel]
        if remote_hash(client, posixpath.join(dest, rel), info['grootte']) == info['sha256']:
            uitkomst[rel] = ('hervat', uitkomst[rel][1])

    print(f"Afwijkend volgens manifest: {len(afwijkend)} bestanden in {len(mappen)} bestaande doelmappen; "
          f"{len(te_verifieren)} mogelijke hervatbestanden met gelijke grootte.")
    parallel_per_client([sftp, *hulpclients], te_verifieren, controleer, label='Hervatcontrole', deadline=deadline)
    print(f"Al exact op server: {sum(st == 'hervat' for st, _ in uitkomst.values())} bestanden.")
    return uitkomst


def uploadfase(rel):
    """Afhankelijkheden vóór ingangen; manifest wordt apart als laatste geschreven."""
    if rel in ('onderdelen.js', 'index.html', 'sitemap.xml'):
        return 3
    if rel.endswith('.html'):
        return 2
    if rel.endswith(('.js', '.mjs', '.css')):
        return 1
    return 0


def publiceer(sftp, dest, modus, commit="onbekend", verzamel=None, vergelijking="grondig", hulpclients=(),
               bytebudget=None, deadline=None):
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

    online = lees_online_manifest(sftp, dest)
    if vergelijking == 'snel' and online is None:
        print("Online manifest ontbreekt of klopt niet: grondige vergelijking.")
        vergelijking = 'grondig'
    print(f"Vergelijking: {vergelijking}.")

    if vergelijking == 'snel':
        afwijkend = [rel for rel, info in lokaal.items() if online.get(rel) != info['sha256']]
        bestaande_mappen = controleer_mappen(sftp, dest, bovenliggende_mappen(afwijkend), schrijven)
        uitkomst = vergelijk_snel(sftp, dest, lokaal, online, bestaande_mappen, hulpclients, deadline)
    else:
        bestaande_mappen = controleer_mappen(sftp, dest, bovenliggende_mappen(lokaal), schrijven)
        uitkomst = vergelijk_grondig(sftp, dest, lokaal, bestaande_mappen, hulpclients, online, bytebudget)

    nieuw, gewijzigd, gelijk = [], [], 0
    taken = []
    for rel, info in lokaal.items():
        status, mode = uitkomst[rel]
        if status in ('gelijk', 'hervat'):
            gelijk += 1
            if schrijven and mode is not None and stat.S_IMODE(mode) != 0o644:
                taken.append((rel, 'mode'))  # Alleen rechten herstellen.
            continue
        (nieuw if status == 'nieuw' else gewijzigd).append(rel)
        if schrijven:
            taken.append((rel, 'inhoud'))
    if schrijven:
        verzamel_slot = threading.Lock()

        def schrijf(client, taak):
            rel, soort = taak
            pad = posixpath.join(dest, rel)
            if soort == 'mode':
                client.chmod(pad, 0o644)
                return
            if verzamel is not None:
                # Ook als het rename-antwoord verloren gaat, niet vergeten.
                with verzamel_slot:
                    verzamel.add(rel)
            schrijf_veilig(client, pad, lokaal[rel]['pad'].read_bytes())

        # De bestaande grondige nachtcontrole blijft ongewijzigd (serieel schrijven).
        if vergelijking == 'grondig':
            for taak in taken:
                schrijf(sftp, taak)
        else:
            clients = [sftp, *hulpclients]
            print(f"Overdracht: {len(nieuw)} nieuw, {len(gewijzigd)} gewijzigd, {len(clients)} SFTP-kanaal/-kanalen.")
            for fase in range(4):
                groep = [taak for taak in taken if uploadfase(taak[0]) == fase]
                parallel_per_client(clients, groep, schrijf, label=f'Upload fase {fase + 1}', deadline=deadline)
    if schrijven:
        if vergelijking == 'snel':
            tijdcontrole(deadline)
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

    sys.stdout.reconfigure(line_buffering=True)  # Voortgang direct zichtbaar in de Actions-log.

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
    begin = time.monotonic()
    pogingen = len(PAUZES) + 1
    for poging in range(pogingen):
        # Een nieuwe poging leest minder bytes terug, zodat de job binnen 60 minuten blijft.
        verstreken = time.monotonic() - begin
        budget = max(60, min(BYTEBUDGET, MAX_DUUR - verstreken - 5 * 60))
        try:
            verbind_en_publiceer(paramiko, dest, modus, commit, geschreven, vergelijking, budget, begin + MAX_DUUR)
            if uitvoer:
                # Voor IndexNow: alleen bestanden die deze run echt heeft vervangen.
                Path(uitvoer).write_text(''.join(rel + '\n' for rel in sorted(geschreven)))
            return
        except HervatBudgetVerstreken:
            # Het bestaande workflow-signaal vraagt één nieuwe runner. Het manifest
            # blijft oud, dus een vervolg verifieert de ontvangen doelbytes opnieuw.
            print("SFTP-tijdbudget bereikt; een nieuwe runner kan veilig hervatten.")
            meld_onbereikbaar()
            raise SystemExit("Upload nog niet volledig; gecontroleerd hervatten nodig.") from None
        except (paramiko.SSHException, OSError, EOFError) as fout:
            laatste = poging == pogingen - 1
            te_laat = time.monotonic() - begin + PAUZES[min(poging, len(PAUZES) - 1)] > MAX_DUUR
            netwerk = tijdelijk_netwerkprobleem(fout, paramiko)
            if laatste or te_laat or not netwerk:
                if netwerk:
                    meld_onbereikbaar()
                raise SystemExit(f"SFTP mislukt na {poging + 1} poging(en): {type(fout).__name__}; zie diagnoseworkflow.") from None
            pauze = PAUZES[poging]
            print(f"Tijdelijke verbindingsfout ({type(fout).__name__}); nieuwe poging {poging + 2}/{pogingen} over {pauze} s.")
            time.sleep(pauze)


# Mislukt de verbinding vanaf een GitHub-computer, dan helpt langer wachten niet:
# de host weigert dan dat adres. Daarom kort opnieuw proberen (3 pogingen);
# de workflow probeert het daarna één keer op een nieuwe computer.
PAUZES = (10, 30)


def meld_onbereikbaar():
    """Laat de workflow weten dat een nieuwe computer zinvol is."""
    uitvoer = os.environ.get("GITHUB_OUTPUT")
    if uitvoer:
        with open(uitvoer, "a", encoding="utf-8") as f:
            f.write("onbereikbaar=true\n")
# Stop met nieuwe pogingen als de job (maximaal 60 minuten) anders te lang wordt.
MAX_DUUR = 55 * 60


HULPKANALEN = 5  # Begrensde extra kanalen, elk exclusief door één worker gebruikt.


# Grondig: maximaal zoveel seconden echte bytes teruglezen (de job mag 60 minuten duren).
BYTEBUDGET = 15 * 60


def verbind_en_publiceer(paramiko, dest, modus, commit, verzamel=None, vergelijking="grondig", bytebudget=None, deadline=None):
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
            for _ in range(HULPKANALEN):
                try:
                    kanaal = client.open_sftp()
                except paramiko.SSHException:
                    break  # Server staat minder kanalen toe: verder met wat er is.
                kanaal.get_channel().settimeout(30)
                hulp.append(kanaal)
            print(f"SFTP-kanalen beschikbaar: {1 + len(hulp)}")
            publiceer(sftp, dest, modus, commit, verzamel, vergelijking, hulp, bytebudget, deadline)
        finally:
            for kanaal in hulp:
                kanaal.close()
            sftp.close()
    finally:
        client.close()


if __name__ == "__main__":
    main()
