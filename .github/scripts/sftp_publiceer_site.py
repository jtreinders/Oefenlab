#!/usr/bin/env python3
"""Publiceer site/ naar Mijndomein via één SFTP-verbinding.

- PUBLICATIE_MODUS=proefrun   : alleen tonen wat er zou veranderen.
- PUBLICATIE_MODUS=publiceren : nieuwe en gewijzigde bestanden uploaden (vereist DEPLOY_CONFIRM=PUBLICEREN).

Er wordt nooit iets verwijderd. Elk bestand dat overschreven wordt, gaat eerst naar deploy-backup/.
Vergelijken gaat licht: per bestand alleen de grootte opvragen, en de vingerafdruk (sha256) vergelijken
met versie.json die bij de vorige publicatie is meegestuurd. Bestandsinhoud wordt niet gedownload,
behalve bij de allereerste publicatie (dan staat er nog geen bruikbare versie.json).
"""
import datetime
import hashlib
import json
import os
import posixpath
import stat
import subprocess
import time
from pathlib import Path

LOCAL = Path("site")
BACKUP = Path("deploy-backup")
MANIFEST = "versie.json"
TOEGESTANE_DOELMAP = "/httpdocs"


def sha256_bytes(data):
    return hashlib.sha256(data).hexdigest()


def lokale_bestanden():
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


def remote_manifest(sftp, dest):
    try:
        data = json.loads(lees_remote(sftp, posixpath.join(dest, MANIFEST)))
        hashes = data.get("sha256")
        if isinstance(hashes, dict):
            return hashes
    except (FileNotFoundError, OSError, ValueError, AttributeError):
        pass
    return None


def vergelijk(sftp, dest, lokaal):
    """Geeft (nieuw, gewijzigd, gelijk) terug."""
    vorige = remote_manifest(sftp, dest)
    if vorige is None:
        print("Geen bruikbare versie.json op de server: eenmalig volledige vergelijking (inhoud wordt gelezen).")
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
        if vorige is not None:
            zelfde = vorige.get(rel) == info["sha256"]
        else:
            zelfde = sha256_bytes(lees_remote(sftp, remote)) == info["sha256"]
        if zelfde:
            gelijk += 1
        else:
            gewijzigd.append(rel)
    return nieuw, gewijzigd, gelijk


def maak_mappen(sftp, dest, rel):
    huidig = dest
    for deel in posixpath.dirname(rel).split("/"):
        if not deel:
            continue
        huidig = posixpath.join(huidig, deel)
        try:
            attrs = sftp.stat(huidig)
            if not stat.S_ISDIR(attrs.st_mode):
                raise SystemExit(f"Op de server is dit geen map: {huidig}")
        except FileNotFoundError:
            sftp.mkdir(huidig)


def schrijf_veilig(sftp, doel, data):
    """Upload naar een tijdelijke naam, controleer, en zet het dan op zijn plek."""
    tijdelijk = posixpath.join(posixpath.dirname(doel), "." + posixpath.basename(doel) + ".upload")
    with sftp.open(tijdelijk, "wb") as f:
        f.write(data)
    if sha256_bytes(lees_remote(sftp, tijdelijk)) != sha256_bytes(data):
        sftp.remove(tijdelijk)
        raise SystemExit(f"Controle na upload mislukt: {doel}")
    sftp.posix_rename(tijdelijk, doel)


def publiceer(sftp, dest, modus, commit="onbekend"):
    if dest != TOEGESTANE_DOELMAP:
        raise SystemExit("Onverwachte doelmap; publicatie geblokkeerd.")
    if not stat.S_ISDIR(sftp.stat(dest).st_mode):
        raise SystemExit("Publicatiemap is geen map.")
    lokaal = lokale_bestanden()
    nieuw, gewijzigd, gelijk = vergelijk(sftp, dest, lokaal)
    for rel in nieuw:
        print(f"NIEUW       {rel}")
    for rel in gewijzigd:
        print(f"GEWIJZIGD   {rel}")
    print(f"Ongewijzigd: {gelijk}; nieuw: {len(nieuw)}; gewijzigd: {len(gewijzigd)}")

    if modus != "publiceren":
        print("PROEFRUN: er is niets geüpload, gewijzigd of verwijderd.")
        return nieuw, gewijzigd

    for rel in gewijzigd:
        oud = lees_remote(sftp, posixpath.join(dest, rel))
        kopie = BACKUP / rel
        kopie.parent.mkdir(parents=True, exist_ok=True)
        kopie.write_bytes(oud)
    if gewijzigd:
        print(f"Reservekopie gemaakt van {len(gewijzigd)} bestand(en) in {BACKUP}/")

    for rel in nieuw + gewijzigd:
        maak_mappen(sftp, dest, rel)
        schrijf_veilig(sftp, posixpath.join(dest, rel), lokaal[rel]["pad"].read_bytes())
        print(f"Geüpload    {rel}")

    # versie.json als laatste: alleen als alles gelukt is, klopt de vingerafdruk-lijst op de server.
    manifest = {
        "commit": commit,
        "gepubliceerd": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "instructie": "Automatisch gepubliceerd vanuit GitHub. Wis geen bestaande hostingbestanden.",
        "sha256": {rel: info["sha256"] for rel, info in lokaal.items()},
    }
    schrijf_veilig(sftp, posixpath.join(dest, MANIFEST),
                   (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))
    print(f"Klaar: {len(nieuw) + len(gewijzigd)} bestand(en) gepubliceerd. Er is niets verwijderd.")
    return nieuw, gewijzigd


def main():
    import paramiko

    modus = os.environ.get("PUBLICATIE_MODUS", "proefrun")
    if modus == "publiceren" and os.environ.get("DEPLOY_CONFIRM") != "PUBLICEREN":
        raise SystemExit("Publicatie niet bevestigd: vul PUBLICEREN in.")
    dest = os.environ["DEPLOY_PATH"].rstrip("/")
    try:
        commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    except Exception:
        commit = "onbekend"

    # De verbinding met Mijndomein hapert soms. Bij een netwerkfout proberen we het opnieuw.
    # Dat is veilig: er wordt alleen geüpload wat nieuw of gewijzigd is, en nooit iets verwijderd.
    # Een SystemExit (een echte blokkade, zoals een onverwachte doelmap) wordt niet herhaald.
    pogingen = int(os.environ.get("PUBLICATIE_POGINGEN", "4"))
    for poging in range(1, pogingen + 1):
        try:
            verbind_en_publiceer(paramiko, dest, modus, commit)
            return
        except (paramiko.SSHException, OSError, EOFError) as fout:
            if poging == pogingen:
                raise
            wacht = 20 * poging
            print(f"Verbinding mislukt (poging {poging} van {pogingen}): {type(fout).__name__}: {fout}")
            print(f"Over {wacht} seconden opnieuw.", flush=True)
            time.sleep(wacht)


def verbind_en_publiceer(paramiko, dest, modus, commit):
    client = paramiko.SSHClient()
    client.load_host_keys(str(Path.home() / ".ssh" / "known_hosts"))
    client.set_missing_host_key_policy(paramiko.RejectPolicy())
    try:
        client.connect(
            hostname=os.environ["SSH_HOST"], username=os.environ["SSH_USER"],
            pkey=paramiko.Ed25519Key.from_private_key_file(str(Path.home() / ".ssh" / "id_ed25519")),
            look_for_keys=False, allow_agent=False, timeout=30, banner_timeout=30, auth_timeout=30,
        )
        sftp = client.open_sftp()
        try:
            publiceer(sftp, dest, modus, commit)
        finally:
            sftp.close()
    finally:
        client.close()


if __name__ == "__main__":
    main()
