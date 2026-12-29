#!/usr/bin/env python3
"""Afzonderlijke kaartpublicatie; gebruik dezelfde veilige SFTP-bouwstenen als Oefenlab."""
import argparse
import json
import os
import posixpath
import stat
import sys
import time
import urllib.request
from pathlib import Path
from kaartpakket import KAARTEN, MARKER, HEX, eis, json_bytes, sha, verifieer

SCRIPTS = Path(__file__).resolve().parents[3] / ".github/scripts"
sys.path.insert(0, str(SCRIPTS))
from sftp_publiceer_site import remote_hash, schrijf_veilig
DOEL = "/httpdocs/voorrang-in-de-stad"
HTTPS = "https://jtreinders.nl/voorrang-in-de-stad/"
RUNTIME = ("index.html", "app.js", "verkeer.js", "uitpak.js", "beeld.js", "zeil.js", "kaartcatalogus.js", "vlucht.js")
TIJDBUDGET = 25 * 60


def ophalen(pad, maximale_grootte):
    url = HTTPS + pad
    req = urllib.request.Request(url, headers={"User-Agent": "Oefenlab-kaartpublicatie/1",
                                              "Cache-Control": "no-cache"})
    with urllib.request.urlopen(req, timeout=30) as r:
        eis(r.status == 200 and r.geturl() == url, "Onverwachte HTTP-doorverwijzing/status")
        data = r.read(maximale_grootte+1)
        eis(len(data) <= maximale_grootte, "HTTP-bestand te groot")
        return data


def runtime_hash(slug, fetch=ophalen):
    data = {naam: fetch(naam, 10*1024**2) for naam in RUNTIME}
    app = data["app.js"] + data["kaartcatalogus.js"]
    # Afgesproken protocol, geen vrij alternatief pad of ongeteste runtime.
    eis(all(w in app for w in [b"kaart-manifest.json", b"kaart-v2", slug.encode()]),
        "Live runtime bevat het afgesproken kaartmanifestprotocol/kaartslug niet")
    return sha(json_bytes({naam: sha(b) for naam, b in data.items()}))


def attrs(sftp, pad):
    try:
        return sftp.lstat(pad)
    except FileNotFoundError:
        return None


def map_check(sftp, pad, schrijven=False):
    a = attrs(sftp, pad)
    if a is None:
        if not schrijven:
            return False
        sftp.mkdir(pad, 0o755)
        a = sftp.lstat(pad)
        eis(stat.S_ISDIR(a.st_mode), "Nieuwe doelmap is niet gewoon")
        sftp.chmod(pad, 0o755)
    eis(stat.S_ISDIR(a.st_mode), "Doelmap is niet een gewone map")
    return True


def bestand_info(sftp, pad):
    a = attrs(sftp, pad)
    eis(a is None or stat.S_ISREG(a.st_mode), "Doelbestand is niet gewoon")
    return a


def remote_bytes(sftp, pad, maximum):
    a = bestand_info(sftp, pad)
    if a is None:
        return None
    eis(a.st_size <= maximum, "Bestaand kaartmanifest te groot")
    with sftp.open(pad, "rb") as f:
        return f.read(maximum+1)


def publiceer_kaart(sftp, map_, manifest, *, runtime_guard, http_guard=lambda: None, schrijven=False, deadline=None):
    """Alle remote paden uit gecontroleerde slug/release-id, nooit uit workflow-shellinput."""
    slug = manifest["slug"]
    eis(slug in KAARTEN, "Niet-goedgekeurde slug")
    doel = posixpath.join(DOEL, slug)
    release = posixpath.join(doel, manifest["pad"].rstrip("/"))
    ouders = ["/httpdocs", DOEL]
    mappen = [doel, posixpath.join(doel, "releases"), release, release + "/kaart"]
    for pad in ouders:
        eis(map_check(sftp, pad), "Bestaande spelmap ontbreekt")
    # Geen remote writes in de vergelijking: val onmiddellijk af bij symlinks
    # en controleer alle al bestaande bestanden vóór de eerste wijziging.
    bestaand = True
    for pad in mappen:
        if bestaand:
            bestaand = map_check(sftp, pad)
    marker = posixpath.join(doel, MARKER)
    oude_marker = remote_bytes(sftp, marker, 1024**2)
    if oude_marker is not None:
        oud = json.loads(oude_marker)
        eis(oud.get("schema") == 1 and oud.get("slug") == slug and
            oud.get("formaat") == "kaart-v2" and oud.get("modus") == "vrij",
            "Onbekend bestaand manifest; niet overschrijven")
    taken, gelijk = [], 0
    for rel, info in manifest["bestanden"].items():
        pad = posixpath.join(release, rel)
        a = bestand_info(sftp, pad)
        if a is None:
            taken.append((rel, pad))
        else:
            eis(a.st_size == info["grootte"] and
                remote_hash(sftp, pad, a.st_size) == info["sha256"],
                "Onveranderlijke release bevat afwijkende bytes; niet overschrijven")
            eis(stat.S_IMODE(a.st_mode) == 0o644, "Onverwachte rechten bestaande release")
            gelijk += 1
    print(f"Kaart {slug}: {gelijk} gelijk, {len(taken)} nieuw; marker {'gelijk' if oude_marker == (map_/MARKER).read_bytes() else 'nieuw'}")
    if not schrijven:
        return
    runtime_guard()
    for pad in mappen:
        map_check(sftp, pad, schrijven=True)
    for rel, pad in taken:
        eis(deadline is None or time.monotonic() < deadline, "Tijdbudget verstreken; oude marker blijft")
        data = (map_ / rel).read_bytes()
        eis(sha(data) == manifest["bestanden"][rel]["sha256"], "Lokale data gewijzigd")
        # Veilige helper: exclusieve tempnaam, teruggelezen hash, 0644 en posix_rename.
        schrijf_veilig(sftp, pad, data)
    eis(deadline is None or time.monotonic() < deadline, "Tijdbudget verstreken; oude marker blijft")
    http_guard()  # Publieke bestanden moeten ook vóór activering exact leesbaar zijn.
    runtime_guard()
    eis(deadline is None or time.monotonic() < deadline, "Tijdbudget verstreken; oude marker blijft")
    if oude_marker != (map_/MARKER).read_bytes():
        schrijf_veilig(sftp, marker, (map_/MARKER).read_bytes())


def http_controle_data(manifest):
    slug = manifest["slug"]
    for pad, info in manifest["bestanden"].items():
        data = ophalen(f"{slug}/{manifest['pad']}{pad}", info["grootte"])
        eis(len(data) == info["grootte"] and sha(data) == info["sha256"],
            f"HTTP-rooktest verschilt: {pad}")
    print("Alle immutable kaartbestanden via HTTPS bytegelijk (vóór marker).")


def http_controle_marker(map_, manifest):
    slug=manifest["slug"]
    eis(ophalen(f"{slug}/{MARKER}", 1024**2) == (map_/MARKER).read_bytes(), "Live marker ongelijk")
    print("Publieke HTTPS-rooktest: marker en alle kaartbestanden bytegelijk.")


def sftp_connect():
    import paramiko
    eis(os.environ.get("DEPLOY_PATH", "").rstrip("/") == "/httpdocs",
        "Bestaande SFTP-doelmap is niet /httpdocs")
    client = paramiko.SSHClient()
    client.load_host_keys(str(Path.home() / ".ssh/known_hosts"))
    client.set_missing_host_key_policy(paramiko.RejectPolicy())
    client.connect(hostname=os.environ["SSH_HOST"], username=os.environ["SSH_USER"],
                   port=int(os.environ.get("SSH_PORT") or "22"),
                   pkey=paramiko.Ed25519Key.from_private_key_file(str(Path.home()/".ssh/id_ed25519")),
                   look_for_keys=False, allow_agent=False, timeout=30, banner_timeout=30, auth_timeout=30)
    return client


def main():
    p = argparse.ArgumentParser()
    p.add_argument("actie", choices=["runtime", "controleer", "proefrun", "publiceren"])
    p.add_argument("slug", choices=KAARTEN)
    p.add_argument("--map", type=Path)
    p.add_argument("--manifest-sha")
    p.add_argument("--runtime-sha")
    p.add_argument("--commit")
    a = p.parse_args()
    if a.actie == "runtime":
        print(runtime_hash(a.slug))
        return
    eis(a.manifest_sha is not None and HEX.fullmatch(a.manifest_sha),
        "Expliciet beoordeelde manifesthash verplicht")
    eis(a.runtime_sha is not None and HEX.fullmatch(a.runtime_sha),
        "Expliciet beoordeelde runtimehash verplicht")
    manifest, _ = verifieer(a.map, a.slug, a.manifest_sha, a.commit)
    def guard():
        eis(runtime_hash(a.slug) == a.runtime_sha, "Live runtime wijkt af van beoordeelde versie")
    guard()
    if a.actie == "controleer":
        print("Artifact en live runtime komen overeen met expliciet opgegeven hashes; geen SFTP.")
        return
    schrijven = a.actie == "publiceren"
    if schrijven:
        eis(os.environ.get("DEPLOY_CONFIRM") == "PUBLICEREN_KAART" and os.environ.get("PUBLICATIE_MODUS") == "publiceren", "Geen expliciete publicatiebevestiging")
    with sftp_connect() as client:
        with client.open_sftp() as sftp:
            sftp.get_channel().settimeout(30)
            publiceer_kaart(sftp, a.map, manifest, runtime_guard=guard,
                            schrijven=schrijven, deadline=time.monotonic()+TIJDBUDGET,
                            http_guard=lambda: http_controle_data(manifest))
    if schrijven:
        http_controle_marker(a.map, manifest)


if __name__ == "__main__":
    main()
