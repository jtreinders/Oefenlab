#!/usr/bin/env python3
"""Bouw en valideer uitsluitend de bewezen Groningen-patch van 29-12-2026."""
import argparse
import gzip
import json
import shutil
import stat
import struct
import subprocess
import sys
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent/"publicatie"))
from kaartpakket import eis, sha, json_bytes, gunzip, lees_json, COMMIT, HEX, MAX_BESTAND
from publiceer import HTTPS, ophalen

STAD = "groningen"
# Vaste, gedocumenteerde live bronhashen; bij andere bron opnieuw auditen,
# niet een willekeurig ander bestand onder een bekend pad accepteren.
VOOR = {
 "kaart/-3_-9.bin":"42cef224737ae933fc241f5f0e470037d69720969ae380c01203d854a84d417b",
 "kaart/-9_-1.bin":None,
 "kaart/7_10.bin":"ae8de83d152cb58aa29281bf58ac61f35930b42b73d448991bb3e7d18d085695",
 "net.bin":"1aefe01473596b0052260e4427ab35d674fe445bd43f9dbe11ed0dabae99de1c"}
LEDEN = {"kaart/-3_-9.bin":(-5,-18),"kaart/-9_-1.bin":(-17,-1),"kaart/7_10.bin":(15,20)}
MARKER = "patch-manifest.json"
MAX_PAKKET = 128*1024**2
BLOKKEN = {f"{i}_{j}" for i,j in LEDEN.values()}
PROBE = {"1_0.bin":"7c2e3cf4ebf24727d7f05b278b3dca6b6f44f4e7877af8ba5898f603eb526741",
         "2_0.bin":"addcb0bd219bdfbaf5f4ae94cc5a759402aae1d51924a6b41eae91a178fdd9c3"}
UITPAK_SHA="8627503c2764e912df080d380998262354824994e13d7912744d32b551a14c1a"


def publieke_bytes(pad):
    eis(pad in VOOR, "Niet-goedgekeurd doelpad")
    try:
        return ophalen(pad, MAX_BESTAND)
    except urllib.error.HTTPError as e:
        if e.code==404 and e.geturl()==HTTPS+pad:
            return None
        raise


def bron_check(pad, data):
    verwacht=VOOR[pad]
    eis((None if data is None else sha(data))==verwacht, f"Live bron wijkt af: {pad}")


def leden(data, pad):
    if data is None: return {}
    a,b=map(int,Path(pad).stem.split("_"))
    eis(len(data)>=16,"Te kleine kaartbundel")
    n,=struct.unpack_from("<I",data)
    eis(1<=n<=4 and len(data)>=4+12*n,"Ongeldige kaartbundelkop")
    resultaat={}
    cursor=4+12*n
    for t in range(n):
        i,j,o,l=struct.unpack_from("<hhII",data,4+t*12)
        eis((i,j) not in resultaat and (i//2,j//2)==(a,b),"Verkeerd/dubbel kaartlid")
        eis(o>=cursor and l>=8 and o+l<=len(data),"Kaartlid buiten bundel")
        resultaat[i,j]=data[o:o+l]
        cursor=o+l
    return resultaat


def valideer_nieuw_lid(data,coord):
    gz,im=struct.unpack_from("<II",data)
    eis(gz>=10 and im>=12 and 8+gz+im==len(data),"Ongeldige nieuwe tegel")
    foto=data[8+gz:]
    eis(foto[:4]==b"RIFF" and foto[8:12]==b"WEBP"
        and struct.unpack_from("<I",foto,4)[0]+8==len(foto),"Ongeldige nieuwe tegel-WebP")
    raw=gunzip(data[8:8+gz])
    eis(len(raw)>=4,"Ongeldige tegelheader")
    k,=struct.unpack_from("<I",raw)
    eis(0<k<=len(raw)-4,"Ongeldige tegelheader")
    header=lees_json(raw[4:4+k])
    i,j=coord
    verwacht={(i*500-2000+x,j*500-2000+y) for x in (125,375) for y in (125,375)}
    eis(header["p"]==2 and len(header["subs"])==4 and
        {tuple(s["c"]) for s in header["subs"]}==verwacht and
        all(isinstance(s["v"],dict) for s in header["subs"]),"Nieuwe tegel past niet op RD-grid")


def legitieme_netwijziging(voor, na):
    oud=lees_json(gunzip(voor)); nieuw=lees_json(gunzip(na))
    eis(oud["o"]==[233500,582500],"Geen Groningen-net")
    eis(not BLOKKEN.intersection(oud["blok"]),"Randblokken al aanwezig")
    # Uit de vakinhoudelijke audit: precies Parkweg ID1069, richting 0,
    # en drie ontbrekende blokcatalogusitems. Verder byte-identieke semantiek.
    weg=oud["wegen"][1069]
    eis(weg["n"]=="Parkweg" and weg["a"]==977 and weg["b"]==967 and
        weg["w"]==14 and "fietsAfstand" not in weg,"Parkweg bron wijkt af")
    weg["fietsAfstand"]=[4.15,None]
    oud["blok"]=sorted(set(oud["blok"])|BLOKKEN)
    eis(oud==nieuw,"Netkandidaat bevat onverwachte inhoudswijzigingen")


def gewone_bytes(pad):
    eis(pad.is_file() and not pad.is_symlink() and 0<pad.stat().st_size<=MAX_BESTAND,
        "Ontbrekend/ongeldig patchbestand")
    return pad.read_bytes()


def maak_manifest(map_,commit):
    eis(COMMIT.fullmatch(commit),"Ongeldige broncommit")
    verwachte={MARKER,"voor","na"}
    eis({p.name for p in map_.iterdir()}==verwachte,"Onverwacht patchbestand")
    gegevens={}
    for kant in ("voor","na"):
        base=map_/kant
        eis(base.is_dir() and not base.is_symlink() and
            {p.name for p in base.iterdir()}=={"net.bin","kaart"},"Ongeldige patchmap")
        kaart=base/"kaart"
        eis(kaart.is_dir() and not kaart.is_symlink(),"Ongeldige patchkaartmap")
        verwacht={Path(x).name for x,y in VOOR.items() if x.startswith("kaart/") and (kant=="na" or y is not None)}
        eis({p.name for p in kaart.iterdir()}==verwacht,"Onverwachte kaartbundels in patch")
    for pad,voor_hash in VOOR.items():
        voor=gewone_bytes(map_/"voor"/pad) if voor_hash else None
        bron_check(pad,voor)
        na=gewone_bytes(map_/"na"/pad)
        eis(sha(na)!=voor_hash,"Patchbestand niet gewijzigd")
        if pad in LEDEN:
            oude,nieuwe=leden(voor,pad),leden(na,pad)
            coord=LEDEN[pad]
            eis(set(nieuwe)==set(oude)|{coord} and coord not in oude and
                all(nieuwe[i]==b for i,b in oude.items()),"Oude bundelleden zijn gewijzigd of lid ontbreekt")
            valideer_nieuw_lid(nieuwe[coord],coord)
        else:
            legitieme_netwijziging(voor,na)
        gegevens[pad]={"voor_sha256":voor_hash,"na_sha256":sha(na),
                      "voor_bytes":len(voor) if voor else None,"na_bytes":len(na)}
    return dict(schema="oefenlab-legacy-map-patch-v1",stad=STAD,broncommit=commit,
                bestanden=gegevens,volgorde=list(VOOR),rollback_volgorde=["net.bin",*LEDEN],
                verwijderen=False)


def maak(bron, kandidaat, doel, commit):
    doel.mkdir()
    for kant in ("voor","na"):
        (doel/kant/"kaart").mkdir(parents=True)
    for pad,h in VOOR.items():
        if h: shutil.copyfile(bron/pad,doel/"voor"/pad)
        shutil.copyfile(kandidaat/pad,doel/"na"/pad)
    (doel/MARKER).touch()
    (doel/MARKER).write_bytes(json_bytes(maak_manifest(doel,commit)))
    return verifieer(doel)


def verifieer(map_, verwacht_sha=None, commit=None):
    f=map_/MARKER
    eis(f.is_file() and not f.is_symlink() and f.stat().st_size<1024**2,"Patchmanifest ontbreekt")
    raw=f.read_bytes();m=lees_json(raw)
    if verwacht_sha:
        eis(HEX.fullmatch(verwacht_sha) and sha(raw)==verwacht_sha,"Patchmanifesthash wijkt af")
    if commit:
        eis(m["broncommit"]==commit,"Manifest en bouwcommit wijken af")
    eis(raw==json_bytes(maak_manifest(map_,m["broncommit"])),"Patchmanifest of data wijkt af")
    return m,sha(raw)


def controleer_runtime(bron,kandidaat,runtime,oud_kaart,rapport,scripts=None):
    """Echte route- en meshcontrole, met twee exact goedgekeurde Parkweg-probetegels."""
    scripts=scripts or HERE.parent/"kaart"
    gedeeld=scripts/"steden/gedeeld"
    verkeer=runtime/"verkeer.js"; uitpak=runtime/"uitpak.js"
    eis(sha(gewone_bytes(uitpak))==UITPAK_SHA,"Uitpak-runtime gewijzigd; mesh opnieuw beoordelen")
    eis(b"fietsAfstand" in gewone_bytes(verkeer),"Runtime mist Parkweg-veld")
    for naam,h in PROBE.items():
        eis(sha(gewone_bytes(oud_kaart/naam))==h,"Voorheen beoordeelde Parkweg-tegel gewijzigd")
    subprocess.run(["node",str(gedeeld/"controleer-netdekking.mjs"),
                    str(kandidaat/"net.bin"),str(verkeer),"--rapport",str(rapport/"net.json")],check=True)
    subprocess.run(["node",str(gedeeld/"controleer-nieuwe-wegmesh.mjs"),
                    str(bron/"net.bin"),str(kandidaat/"net.bin"),str(verkeer),str(uitpak),
                    str(kandidaat/"kaart"),"--oud-kaartmap",str(oud_kaart),
                    "--probe","1069:fiets:0","--verwacht-punten","616",
                    "--verwacht-probepunten","136","--rapport",str(rapport/"mesh.json")],check=True)


def bouw(werk, doel, commit, runtime):
    """Herbouw bronpatch uit exact huidige, openbare snapshot; geen SFTP."""
    werk.mkdir()
    bron=werk/"voor"
    (bron/"kaart").mkdir(parents=True)
    for pad,h in VOOR.items():
        data=publieke_bytes(pad);bron_check(pad,data)
        if data is not None:(bron/pad).write_bytes(data)
    scripts=HERE.parent/"kaart"
    tussen=werk/"parkweg.bin"
    subprocess.run([sys.executable,str(scripts/"steden/gedeeld/parkweg_fietsafstand.py"),
                    str(bron/"net.bin"),str(tussen)],check=True)
    args=[]
    for i,j in LEDEN.values():
        sub=werk/f"randblok-{i}-{j}"
        subprocess.run([sys.executable,str(scripts/"gebied/bouw_randblok.py"),str(sub),str(tussen),str(i),str(j)],check=True)
        args.extend(["--lid",str(i),str(j),str(sub/"uit/pak"/f"{i}_{j}.bin")])
    kandidaat=werk/"kandidaat"
    subprocess.run([sys.executable,str(scripts/"gebied/voeg_randblokken_toe.py"),
                   str(tussen),str(bron/"kaart"),str(kandidaat),*args],check=True)
    probe=werk/"probe"
    probe.mkdir()
    for naam,h in PROBE.items():
        data=ophalen("kaart/"+naam,MAX_BESTAND)
        eis(sha(data)==h,"Voorheen beoordeelde Parkweg-tegel gewijzigd")
        (probe/naam).write_bytes(data)
    controleer_runtime(bron,kandidaat,runtime,probe,werk)
    return maak(bron,kandidaat,doel,commit)


def uitpakken(zip_pad,doel):
    eis(zip_pad.is_file() and zip_pad.stat().st_size<=MAX_PAKKET,"Patchartifact te groot")
    toegelaten={MARKER}|{"na/"+p for p in VOOR}|{"voor/"+p for p,h in VOOR.items() if h}
    mappen={"voor/","voor/kaart/","na/","na/kaart/"}
    with zipfile.ZipFile(zip_pad) as z:
        gezien=set();totaal=0
        for f in z.infolist():
            if f.is_dir():
                eis(f.filename in mappen,"Onverwachte patchmap")
                continue
            eis(f.filename in toegelaten and f.filename not in gezien
                and not stat.S_ISLNK(f.external_attr>>16),"Onveilig/dubbel patchartifactpad")
            eis(0<f.file_size<=MAX_BESTAND,"Onjuiste patchbestandsgrootte")
            gezien.add(f.filename);totaal+=f.file_size
        eis(gezien==toegelaten and totaal<=MAX_PAKKET,"Patchartifact onvolledig/te groot")
        doel.mkdir()
        for naam in gezien:
            pad=doel/naam;pad.parent.mkdir(parents=True,exist_ok=True)
            with z.open(naam) as bron,pad.open("xb") as uit:shutil.copyfileobj(bron,uit)


def main():
    p=argparse.ArgumentParser()
    p.add_argument("actie",choices=["bouw","maak","controleer"])
    p.add_argument("--bron",type=Path);p.add_argument("--kandidaat",type=Path)
    p.add_argument("--werk",type=Path);p.add_argument("--doel",type=Path,required=True)
    p.add_argument("--commit");p.add_argument("--sha");p.add_argument("--runtime",type=Path)
    a=p.parse_args()
    if a.actie=="bouw":m,h=bouw(a.werk,a.doel,a.commit,a.runtime)
    elif a.actie=="maak":m,h=maak(a.bron,a.kandidaat,a.doel,a.commit)
    else:m,h=verifieer(a.doel,a.sha,a.commit)
    print(f"Patch {m['stad']}: {len(m['bestanden'])} bestanden; manifest SHA-256 {h}")


if __name__=="__main__":main()
