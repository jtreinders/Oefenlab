#!/usr/bin/env python3
"""Vergelijk site/ met Mijndomein via één SFTP-verbinding, uitsluitend lezen.

PUBLICATIE_MODUS=proefrun leest de echte inhoud (geen vertrouwen op manifestclaims).
PUBLICATIE_MODUS=publiceren is geblokkeerd: een per-bestand-rename biedt geen
atomaire sitewisseling. Zie overdracht/publicatie-diagnose/RAPPORT.md.
"""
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


def publiceer(sftp, dest, modus, commit="onbekend"):
    if modus not in ('proefrun', 'publiceren'):
        raise SystemExit("Onbekende publicatiemodus.")
    if modus == 'publiceren':
        raise SystemExit("Publicatie geblokkeerd: per-bestand-SFTP biedt geen atomaire sitewisseling. "
                         "Zie overdracht/publicatie-diagnose/RAPPORT.md.")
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



def main():
    import paramiko

    modus = os.environ.get("PUBLICATIE_MODUS", "proefrun")
    if modus == "publiceren" and os.environ.get("DEPLOY_CONFIRM") != "PUBLICEREN":
        raise SystemExit("Publicatie niet bevestigd: vul PUBLICEREN in.")
    if modus not in ('proefrun', 'publiceren'):
        raise SystemExit("Onbekende publicatiemodus.")
    if modus == 'publiceren':
        raise SystemExit("Publicatie geblokkeerd: eerst een atomaire sitewisseling ontwerpen en toetsen.")
    dest = os.environ["DEPLOY_PATH"].rstrip("/")
    try:
        commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    except Exception:
        commit = "onbekend"

    try:
        verbind_en_publiceer(paramiko, dest, modus, commit)
    except (paramiko.SSHException, OSError, EOFError) as fout:
        raise SystemExit(f"Proefrun mislukt: {type(fout).__name__}; gebruik de diagnoseworkflow.") from None


def verbind_en_publiceer(paramiko, dest, modus, commit):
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
            publiceer(sftp, dest, modus, commit)
        finally:
            sftp.close()
    finally:
        client.close()


if __name__ == "__main__":
    main()
