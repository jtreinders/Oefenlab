#!/usr/bin/env python3
"""Maak/controleer een begrensd, immutable kaartpakket; geen netwerk."""
import argparse
import gzip
import hashlib
import io
import json
import math
import re
import shutil
import stat
import struct
import zipfile
from pathlib import Path
from itertools import pairwise

# Alleen daadwerkelijk door de kaartbouwer geteste proefgebieden. Geen vrije
# workflow-input voor coördinaten, pad of shellopdrachten.
KAARTEN = {
    "zuidhorn": (221000, 584000, 3, 2),
    "drachten": (202000, 568500, 2, 2),
    "lauwersmeer": (209500, 601500, 2, 2),
    "sneekermeer": (180500, 561000, 2, 2),
    "schiermonnikoog": (206000, 610000, 2, 2),
    "veluwe": (181000, 456500, 2, 2),
    "ameland": (180500, 606000, 2, 2),
}
NAMEN = {"zuidhorn": "Zuidhorn", "drachten": "Drachten",
         "lauwersmeer": "Lauwersoog (landverkenning)", "sneekermeer": "Terherne (landverkenning)",
         "schiermonnikoog": "Schiermonnikoog (fiets)", "veluwe": "Otterlo (Veluwe)",
         "ameland": "Nes (Ameland, fiets)"}
NULPUNT = [233500, 582500]
BASIS = {"net.bin", "wegdek.bin", "gebouwen.bin"}
MARKER = "kaart-manifest.json"
HEX = re.compile(r"[0-9a-f]{64}")
COMMIT = re.compile(r"[0-9a-f]{40}")
BUNDEL = re.compile(r"kaart/(-?\d+)_(-?\d+)\.bin")
MAX_BESTAND = 64 * 1024**2
MAX_PAKKET = 512 * 1024**2
MAX_RAW = 128 * 1024**2


def eis(conditie, tekst):
    if not conditie:
        raise ValueError(tekst)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def json_bytes(data):
    return (json.dumps(data, sort_keys=True, separators=(",", ":"), ensure_ascii=True,
                       allow_nan=False) + "\n").encode()


def lees_json(data):
    def weigeren(waarde):
        raise ValueError(f"Ongeldig getal {waarde}")
    return json.loads(data, parse_constant=weigeren)


def gunzip(data):
    with gzip.GzipFile(fileobj=io.BytesIO(data)) as f:
        raw = f.read(MAX_RAW + 1)
    eis(len(raw) <= MAX_RAW, "Uitgepakte gegevens te groot")
    return raw


def gebied(slug):
    eis(slug in KAARTEN, "Niet-goedgekeurde kaartslug")
    x, y, b, h = KAARTEN[slug]
    return dict(x=x, y=y, breed=b, hoog=h, nulpunt=NULPUNT)


def verwachte_blokken(slug):
    x, y, b, h = KAARTEN[slug]
    i, j = (x - NULPUNT[0] + 2000) // 500, (y - NULPUNT[1] + 2000) // 500
    return {(i + a, j + c) for a in range(b) for c in range(h)}


def geldig_pad(pad):
    return pad in BASIS or BUNDEL.fullmatch(pad) is not None


def bestanden(map_, *, invoer=False):
    """Alleen de vier afgesproken onderdelen; nooit logs, net.json, pak of brondata."""
    eis(map_.is_dir() and not map_.is_symlink(), "Kaartmap ontbreekt of is een link")
    kaart = map_ / "kaart"
    eis(kaart.is_dir() and not kaart.is_symlink(), "kaart/ ontbreekt of is een link")
    paden = [map_ / p for p in sorted(BASIS)] + sorted(kaart.iterdir())
    if not invoer:
        eis({p.name for p in map_.iterdir()} == BASIS | {"kaart", MARKER},
            "Onverwachte bestanden in kaartpakket")
    resultaat = {}
    totaal = 0
    for p in paden:
        rel = p.relative_to(map_).as_posix()
        eis(geldig_pad(rel) and not p.is_symlink() and p.is_file(),
            f"Onveilig of onverwacht bestand: {rel}")
        grootte = p.stat().st_size
        eis(0 < grootte <= MAX_BESTAND, f"Onjuiste bestandsgrootte: {rel}")
        totaal += grootte
        eis(totaal <= MAX_PAKKET, "Kaartpakket te groot")
        resultaat[rel] = dict(grootte=grootte, sha256=sha(p.read_bytes()))
    eis(len(resultaat) > 3, "Geen kaartbundels")
    return resultaat


def getal(v):
    return type(v) in (float, int) and math.isfinite(v)


def controleer_geometrie(map_, slug):
    verwacht = verwachte_blokken(slug)
    net = lees_json(gunzip((map_ / "net.bin").read_bytes()))
    eis(net["o"] == NULPUNT, "Onjuist nulpunt")
    knopen, wegen = net["knopen"], net["wegen"]
    eis(isinstance(knopen, list) and knopen and isinstance(wegen, list) and wegen,
        "Leeg of ongeldig wegennet")
    eis(len(net["blok"]) == len(verwacht) and set(net["blok"]) ==
        {f"{i}_{j}" for i, j in verwacht}, "Ontbrekend/extra blok in net")
    eis(isinstance(net["borden"], list), "Bordenlijst ontbreekt")
    eis(lees_json(gunzip((map_ / "wegdek.bin").read_bytes())) is None,
        "Korte proefkaart verwacht geen volledige belijning")
    eis(lees_json(gunzip((map_ / "gebouwen.bin").read_bytes())) == [],
        "Onverwachte landmarkdata in korte proefkaart")
    aansluitingen = set()
    for i, k in enumerate(knopen):
        eis(len(k) >= 5 and all(getal(v) for v in k[:2]) and isinstance(k[4], list),
            f"Ongeldige knoop {i}")
        for a in k[4]:
            eis(len(a) >= 2 and type(a[0]) is int and 0 <= a[0] < len(wegen)
                and a[1] in (0, 1), f"Ongeldige aansluiting bij {i}")
            eis(wegen[a[0]]["ab"[a[1]]] == i, f"Niet-wederkerige aansluiting bij {i}")
            aansluitingen.add((a[0], a[1]))
    for i, w in enumerate(wegen):
        eis(all(type(w[k]) is int and 0 <= w[k] < len(knopen) for k in ("a", "b"))
            and (i, 0) in aansluitingen and (i, 1) in aansluitingen,
            f"Ontbrekende wegverbinding {i}")
        p = w["p"]
        eis(len(p) >= 4 and len(p) % 2 == 0 and all(getal(v) for v in p),
            f"Ongeldige lijn {i}")
        # Monster de volledige lijn, niet uitsluitend beide eindpunten.
        for (x1, y1), (x2, y2) in pairwise(zip(p[::2], p[1::2])):
            stappen = max(1, math.ceil(math.hypot(x2-x1, y2-y1) / 20))
            eis(stappen <= 10000, f"Onredelijk lange lijn {i}")
            for stap in range(stappen+1):
                x = (x1 + (x2-x1)*stap/stappen) / 10
                y = (y1 + (y2-y1)*stap/stappen) / 10
                eis((math.floor((x+2000)/500), math.floor((y+2000)/500)) in verwacht,
                    f"Weg {i} loopt buiten kaartdekking")
    gezien = set()
    for f in sorted((map_ / "kaart").iterdir()):
        naam = BUNDEL.fullmatch("kaart/" + f.name)
        bx, by = map(int, naam.groups())
        b = f.read_bytes()
        eis(len(b) >= 16, "Te korte bundel")
        n, = struct.unpack_from("<I", b)
        eis(1 <= n <= 4 and len(b) >= 4+n*12, "Ongeldige bundelkop")
        cursor = 4+n*12
        for t in range(n):
            i, j, o, l = struct.unpack_from("<hhII", b, 4+t*12)
            eis((i, j) in verwacht and (i, j) not in gezien
                and (i//2, j//2) == (bx, by), "Verkeerd/dubbel kaartblok")
            eis(o == cursor and l >= 20 and o+l <= len(b), "Ongeldige bundeloffset")
            tile = b[o:o+l]
            gz, im = struct.unpack_from("<II", tile)
            eis(8+gz+im == l and im >= 12, "Ongeldige tegelgrootte")
            foto = tile[8+gz:]
            eis(foto[:4] == b"RIFF" and foto[8:12] == b"WEBP"
                and struct.unpack_from("<I", foto, 4)[0]+8 == len(foto), "Ongeldige WebP")
            raw = gunzip(tile[8:8+gz])
            eis(len(raw) >= 4, "Ongeldige tegelheader")
            k, = struct.unpack_from("<I", raw)
            eis(0 < k <= len(raw)-4, "Ongeldige JSON-tegellengte")
            header = lees_json(raw[4:4+k])
            eis(header["p"] == 2 and len(header["subs"]) == 4, "Ongeldig kaartformaat")
            pos = {(i*500-2000+x, j*500-2000+y) for x in (125, 375) for y in (125, 375)}
            eis({tuple(s["c"]) for s in header["subs"]} == pos, "Ongeldige subtegelpositie")
            gezien.add((i, j))
            cursor = o+l+(-l % 4)
            eis(cursor <= len(b) and not any(b[o+l:cursor]), "Ongeldige bundelpadding")
        eis(cursor == len(b), "Extra verborgen gegevens in bundel")
    eis(gezien == verwacht, "Niet alle vereiste kaartblokken aanwezig")
    return dict(blokken=len(gezien), wegen=len(wegen), knopen=len(knopen))


def maak_manifest(map_, slug, broncommit, data):
    eis(COMMIT.fullmatch(broncommit), "Onjuiste broncommit")
    m = dict(schema=1, slug=slug, status="beschikbaar", modus="vrij", formaat="kaart-v2",
             gebied=gebied(slug), naam=NAMEN[slug],
             mogelijkheden=dict(auto=slug not in {"schiermonnikoog","ameland"}, fiets=True, flyover=True,
                                varen=False, examen=False),
             broncommit=broncommit, bestanden=data,
             controle=controleer_geometrie(map_, slug))
    m["pad"] = f"releases/{sha(json_bytes(dict(slug=slug, formaat=m['formaat'], bestanden=data)))}/"
    return m


def verifieer(map_, slug, verwacht_sha=None, broncommit=None):
    f = map_ / MARKER
    eis(f.is_file() and not f.is_symlink() and f.stat().st_size <= 1024**2, "Manifest ontbreekt")
    raw = f.read_bytes()
    if verwacht_sha is not None:
        eis(HEX.fullmatch(verwacht_sha) and sha(raw) == verwacht_sha,
            "Manifesthash verschilt van expliciet beoordeelde versie")
    m = lees_json(raw)
    if broncommit:
        eis(m["broncommit"] == broncommit, "Manifest en bouwrun hebben andere broncommit")
    verwacht = maak_manifest(map_, slug, m["broncommit"], bestanden(map_))
    eis(raw == json_bytes(verwacht), "Manifest of data is gewijzigd")
    return m, sha(raw)


def maak(bron, doel, slug, commit):
    data = bestanden(bron, invoer=True)
    doel.mkdir(parents=True, exist_ok=False)
    (doel / "kaart").mkdir()
    for pad in data:
        shutil.copyfile(bron / pad, doel / pad)
    manifest = maak_manifest(doel, slug, commit, data)
    (doel / MARKER).write_bytes(json_bytes(manifest))
    return verifieer(doel, slug)


def pak_artifact_uit(zip_pad, doel):
    """GitHub-artifact wordt eerst volledig begrensd en gecontroleerd uitgepakt."""
    eis(zip_pad.is_file() and zip_pad.stat().st_size <= MAX_PAKKET + 2*1024**2,
        "Artifact te groot of ontbreekt")
    with zipfile.ZipFile(zip_pad) as z:
        gezien, totaal = set(), 0
        for f in z.infolist():
            if f.is_dir():
                eis(f.filename == "kaart/", "Onverwachte artifactmap")
                continue
            naam = f.filename
            eis(naam == MARKER or geldig_pad(naam), f"Onveilig artifactpad: {naam}")
            eis(naam not in gezien and not stat.S_ISLNK(f.external_attr >> 16),
                "Dubbel bestand of link in artifact")
            eis(0 < f.file_size <= MAX_BESTAND, "Onjuiste artifactbestandsgrootte")
            totaal += f.file_size
            eis(totaal <= MAX_PAKKET + 1024**2, "Artifact uitgepakt te groot")
            gezien.add(naam)
        eis(MARKER in gezien and BASIS <= gezien, "Artifact onvolledig")
        doel.mkdir(parents=True, exist_ok=False)
        (doel / "kaart").mkdir()
        for naam in gezien:
            with z.open(naam) as bron, (doel / naam).open("xb") as uit:
                shutil.copyfileobj(bron, uit)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("actie", choices=["maak", "verifieer", "pak-uit", "bbox"])
    p.add_argument("slug", choices=KAARTEN)
    p.add_argument("--bron", type=Path)
    p.add_argument("--doel", type=Path)
    p.add_argument("--commit")
    p.add_argument("--sha")
    a = p.parse_args()
    if a.actie == "bbox":
        print(*KAARTEN[a.slug])
        return
    if a.actie == "pak-uit":
        pak_artifact_uit(a.bron, a.doel)
    elif a.actie == "maak":
        maak(a.bron, a.doel, a.slug, a.commit)
    m, h = verifieer(a.doel, a.slug, a.sha, a.commit)
    print(f"{a.slug}: {m['controle']}; manifest SHA-256 {h}")


if __name__ == "__main__":
    main()
