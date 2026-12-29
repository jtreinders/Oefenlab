#!/usr/bin/env python3
"""Gecontroleerde update/rollback van exact vier bestaande Groningen-paden."""
import argparse
import os
import posixpath
import sys
import time
from pathlib import Path
from patchpakket import STAD, VOOR, LEDEN, verifieer, publieke_bytes, eis, sha, json_bytes, HEX
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"publicatie"))
from publiceer import DOEL, ophalen, map_check, bestand_info, remote_hash, schrijf_veilig, sftp_connect

RUNTIME=("index.html","app.js","verkeer.js","beeld.js","uitpak.js","zeil.js")


def runtime_hash(fetch=ophalen):
    data={naam:fetch(naam,10*1024**2) for naam in RUNTIME}
    eis(b"fietsAfstand" in data["verkeer.js"],"Live runtime mist optionele fietsAfstand")
    return sha(json_bytes({naam:sha(b) for naam,b in data.items()}))


def toestand(m,pad,h):
    info=m["bestanden"][pad]
    if h==info["na_sha256"]:return "na"
    if h==info["voor_sha256"]:return "voor"
    raise ValueError(f"Onbekende bestaande bytes: {pad}; niets overschrijven")


def http_toestand(m,pad,fetch=publieke_bytes):
    data=fetch(pad)
    return toestand(m,pad,None if data is None else sha(data))


def sftp_toestand(sftp,m,pad):
    eis(pad in VOOR,"Niet-goedgekeurd doelpad")
    doel=posixpath.join(DOEL,pad)
    attrs=bestand_info(sftp,doel)
    return toestand(m,pad,None if attrs is None else remote_hash(sftp,doel,attrs.st_size))


def toestand_both(sftp,m,pad,fetch):
    s,h=sftp_toestand(sftp,m,pad),http_toestand(m,pad,fetch)
    eis(s==h,f"SFTP en HTTPS zijn niet bytegelijk: {pad}")
    return s


def uitvoeren(sftp,map_,m,*,runtime_guard,fetch=publieke_bytes,schrijven=False,rollback=False,deadline=None):
    eis(m["stad"]==STAD and set(m["bestanden"])==set(VOOR),"Onjuist of onverwacht patchdoel")
    for pad in ("/httpdocs",DOEL,DOEL+"/kaart"):
        eis(map_check(sftp,pad),"Bestaande spelmap ontbreekt")
    # Alle vier eerst vaststellen. Alleen voor- of exact na-versie toegestaan.
    runtime_guard()
    statussen={pad:toestand_both(sftp,m,pad,fetch) for pad in VOOR}
    if not rollback and statussen["net.bin"]=="na":
        eis(all(s=="na" for s in statussen.values()),"Nieuw net met oude bundels; stop, controleer rollback")
    print("Oorspronkelijke/gewijzigde gecontroleerde bestanden:",statussen)
    if not schrijven:return
    richting="voor" if rollback else "na"
    volgorde=m["rollback_volgorde"] if rollback else m["volgorde"]
    eis(volgorde==(["net.bin",*LEDEN] if rollback else list(VOOR)),"Onjuiste patchvolgorde")
    for pad in volgorde:
        eis(deadline is None or time.monotonic()<deadline,"Tijdbudget verstreken")
        runtime_guard()
        if not rollback and pad=="net.bin":
            # Net pas wanneer alle toegevoegde bundels openbaar leesbaar zijn.
            eis(all(toestand_both(sftp,m,p,fetch)=="na" for p in LEDEN),
                "Nieuwe bundels niet compleet; net ongewijzigd")
        if rollback and pad!="net.bin":
            eis(toestand_both(sftp,m,"net.bin",fetch)=="voor","Oud net nog niet terug, bundel blijft staan")
        if rollback and VOOR[pad] is None:
            # Nieuw kaartpakje blijft staan; geen enkele delete, oud net kent het niet.
            continue
        if toestand_both(sftp,m,pad,fetch)==richting:
            continue
        data=(map_/richting/pad).read_bytes()
        verwacht=m["bestanden"][pad][richting+"_sha256"]
        eis(sha(data)==verwacht,"Kandidaat gewijzigd sinds validatie")
        schrijf_veilig(sftp,posixpath.join(DOEL,pad),data)
        eis(toestand_both(sftp,m,pad,fetch)==richting,"Publicatie/HTTP-readback verschilt")
    runtime_guard()
    for pad in VOOR:
        a=toestand_both(sftp,m,pad,fetch)
        eis(a==richting or (rollback and VOOR[pad] is None and a in ("voor","na")),
            "Eindtoestand niet compleet")
    print("Groningen-patch gecontroleerd" + (" teruggedraaid (nieuw los kaartpakket blijft staan)." if rollback else " gepubliceerd."))


def main():
    p=argparse.ArgumentParser()
    p.add_argument("actie",choices=["runtime","controleren","publiceren","herstellen"])
    p.add_argument("--map",type=Path);p.add_argument("--patch-sha");p.add_argument("--runtime-sha");p.add_argument("--commit")
    a=p.parse_args()
    if a.actie=="runtime":
        print(runtime_hash());return
    eis(a.patch_sha and HEX.fullmatch(a.patch_sha) and a.runtime_sha and HEX.fullmatch(a.runtime_sha),
        "Beide expliciet beoordeelde hashes verplicht")
    m,_=verifieer(a.map,a.patch_sha,a.commit)
    def guard():eis(runtime_hash()==a.runtime_sha,"Actuele runtime wijkt af")
    guard()
    if a.actie=="controleren":
        print({p:http_toestand(m,p) for p in VOOR})
        return
    rollback=a.actie=="herstellen"
    verwacht="HERSTEL_STADSPATCH" if rollback else "PUBLICEREN_STADSPATCH"
    eis(os.environ.get("DEPLOY_CONFIRM")==verwacht and os.environ.get("PUBLICATIE_MODUS")=="publiceren",
        "Expliciete opdracht ontbreekt")
    with sftp_connect() as client:
        with client.open_sftp() as sftp:
            sftp.get_channel().settimeout(30)
            uitvoeren(sftp,a.map,m,runtime_guard=guard,schrijven=True,rollback=rollback,deadline=time.monotonic()+25*60)


if __name__=="__main__":main()
