#!/usr/bin/env python3
"""Read-only bronbouw. Alleen exact bekende openbare bronresponses; geen private input of SFTP."""
import argparse, subprocess, sys, tempfile, urllib.request, urllib.error
from pathlib import Path
from scenerypakket import HERE, PROFIELEN, LIMITS, CONTEXT, PARENT, MANIFEST, MAX_JSON, sha, canonical, eis, profiel, maak_manifest, gewone, exacte_bestanden, lees, keys, identiek
from publiceer_scenery import beide, vingerafdruk, markerpad, MAX_BASE

SCOPED_URLS={
 "ams_archief":("https://archive.3dbag.nl/v20250903/api/features/collections/pand/items?bbox=121470%2C487990%2C121750%2C488280&limit=100","c5b5d4e56e2ffa49a4ffa4fbe894187ad25f59294350904ea304570599ae44a1"),
 "ams_actueel":("https://api.3dbag.nl/v20261215/features/collections/pand/items?bbox=121470%2C487990%2C121750%2C488280&limit=100","6d40a87193cd2ab0ee1a1c0886d4b017fade3652733a173cbab66327eb5f00f2"),
 "ut_bgt":("https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/onbegroeidterreindeel/items?bbox=135640,455795,135790,455915&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&crs=http://www.opengis.net/def/crs/EPSG/0/28992&limit=1000&filter=eind_registratie%20IS%20NULL&filter-lang=cql2-text&f=json","7a3164cf282d0f47ba60cd626823f204690ae5f6b5e82a3c686875f5b025b6a7"),
 "ut_foto":("https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=2025_orthoHR&CRS=EPSG%3A28992&BBOX=135705%2C455840%2C135744%2C455885&WIDTH=780&HEIGHT=900&FORMAT=image%2Fjpeg&STYLES=","087046e3c8f72d39fece15a12d5a5161e936fa0b0e57191798c8c7a1e8cf99f6")
}
def bron(naam,p):
    url,h=SCOPED_URLS[naam]
    req=urllib.request.Request(url,headers={"User-Agent":"Oefenlab-scenery-bouw/1"})
    with urllib.request.urlopen(req,timeout=60) as r:
        eis(r.geturl()==url and r.status==200,"Bronredirect/status onverwacht")
        data=r.read(32*1024**2+1)
    eis(0<len(data)<=32*1024**2 and sha(data)==h,"Exacte bronresponse gewijzigd; herbeoordelen, geen rebuildclaim")
    p.write_bytes(data);return p
def run(*args):
    subprocess.run([str(x) for x in args],check=True,timeout=300)
def dependencies(src,kind):
    lock=src/("requirements-v3.lock" if kind=="buildings" else "requirements.txt")
    eis(lock.is_file() and not lock.is_symlink(),"Goedgekeurde bronbouwvereisten ontbreken")
    flags=["--require-hashes","--only-binary=:all:"] if kind=="buildings" else []
    return (sys.executable,"-m","pip","install",*flags,"-r",lock)
def v3_output(out,report,expected):
    proof=lees(gewone(report,MAX_JSON))
    eis(type(proof) is dict and proof.get("schema")=="magnusstraat-v3-source-build-proof-v1" and proof.get("status")=="PASS","V3 bronbouwbewijs ontbreekt of is niet geslaagd")
    records=proof.get("output_files")
    keys(records,expected)
    exacte_bestanden(out,set(expected))
    result={}
    for asset,h in expected.items():
        data=gewone(out/asset,LIMITS[asset])
        eis(sha(data)==h and identiek(records[asset],dict(bytes=len(data),sha256=h)),"V3 output of bronbouwbewijs niet exact")
        result[asset]=data
    return result
def bouw(naam,doel,commit):
    p=profiel(naam)
    bronmap={"buildings":"magnusstraat-v2","mesh":"amsterdam-stationsplein","texture":"utrecht-westplein","dam-fallback":"dam-bijenkorf-fallback"}[p["kind"]]
    src=HERE.parent/"omgeving"/bronmap
    builder=src/("bronbouw-v3.py" if p["kind"]=="buildings" else "bouw.py")
    # Geen V3 artifact zolang de exact gereviewde reproduceerbare wrapper
    # ontbreekt. Die mag uitsluitend openbare, hashgebonden brondata verwerken.
    eis(builder.is_file() and not builder.is_symlink(),"Goedgekeurde bronbouwer staat nog niet op main")
    install=None if p["kind"]=="dam-fallback" else dependencies(src,p["kind"])
    rt,decoder=vingerafdruk();prefix=p["base_prefix"]
    net=beide(prefix+"net.bin",MAX_BASE);wegdek=beide(prefix+"wegdek.bin",MAX_BASE)
    parent=beide(markerpad(p["slug"]),MAX_JSON,missing=True)
    doel.mkdir()
    with tempfile.TemporaryDirectory() as t:
        temp=Path(t);uitpak=temp/"uitpak.js";uitpak.write_bytes(decoder)
        eis((HERE.parents[2]/"site/voorrang-in-de-stad/uitpak.js").read_bytes()==decoder,"Decoder uit bouwcheckout wijkt af van live")
        (doel/CONTEXT).write_bytes(canonical(dict(basis_net_sha256=sha(net),basis_wegdek_sha256=sha(wegdek),runtime_sha256=rt,uitpak_sha256=sha(decoder))))
        if parent is not None:(doel/PARENT).write_bytes(parent)
        key=next(iter(p["before"]))
        old=doel/"voor"/key;new=doel/"na"/key;old.parent.mkdir(parents=True);new.parent.mkdir(parents=True)
        old.write_bytes(beide(prefix+key,LIMITS[key]));eis(sha(old.read_bytes())==p["before"][key],"Live basispack gewijzigd")
        # Dependency versions are pinned by reviewed builder source, not a workflow input.
        if install is not None:run(*install)
        if p["kind"]=="buildings":
            kaartmap=temp/"kaart";kaartmap.mkdir()
            for pad,h in p["supporting"].items():
                b=beide(prefix+pad,MAX_BASE);eis(sha(b)==h,"Exact ondersteunend spelpack gewijzigd");(kaartmap/Path(pad).name).write_bytes(b)
            out=temp/"out";run(sys.executable,builder,"--basis-gebouwen",old,"--kaartmap",kaartmap,"--out",out,"--report",temp/"verification.json")
            for asset,data in v3_output(out,temp/"verification.json",p["after"]).items():
                dest=doel/"na"/asset;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data)
        elif p["kind"]=="dam-fallback":
            run(sys.executable,builder,old,new)
        elif p["kind"]=="mesh":
            ar=bron("ams_archief",temp/"3dbag-archief.json");cu=bron("ams_actueel",temp/"3dbag-actueel.json")
            run(sys.executable,src/"bouw.py","--base",old,"--archive",ar,"--current",cu,"--out",new,"--report",temp/"bouwrapport.json")
        else:
            bgt=bron("ut_bgt",temp/"bgt.json");foto=bron("ut_foto",temp/"foto.jpg");dak=temp/"dak.json"
            run("node",src/"export-roof.mjs",old,dak)
            run(sys.executable,src/"bouw.py","--base",old,"--bgt",bgt,"--bgt-sha",SCOPED_URLS["ut_bgt"][1],
                "--photo",foto,"--photo-sha",SCOPED_URLS["ut_foto"][1],"--roof",dak,"--encoding","compact","--out",new,"--report",temp/"bouwrapport.json")
        eis(sha(new.read_bytes())==p["after"][key],"Kandidaat niet exact oorspronkelijke QA-bytes; stop")
        # Capture and compare another live snapshot under the same writer group.
        rt2,decoder2=vingerafdruk()
        eis(rt==rt2 and decoder==decoder2 and sha(beide(prefix+"net.bin",MAX_BASE))==sha(net) and sha(beide(prefix+"wegdek.bin",MAX_BASE))==sha(wegdek)
            and beide(markerpad(p["slug"]),MAX_JSON,missing=True)==parent and sha(beide(prefix+key,LIMITS[key]))==p["before"][key],"Live snapshot liep uiteen; stop")
        for pad,h in p.get("supporting",{}).items():eis(sha(beide(prefix+pad,MAX_BASE))==h,"Ondersteunend spelpack gewijzigd tijdens bouw")
        m=maak_manifest(doel,naam,commit,uitpak)
        (doel/MANIFEST).write_bytes(canonical(m))
        print("Scenery artifact nog NIET gepubliceerd; manifest SHA-256:",sha(canonical(m)))
def main():
    a=argparse.ArgumentParser();a.add_argument("profiel",choices=PROFIELEN);a.add_argument("--doel",required=True,type=Path);a.add_argument("--commit",required=True);n=a.parse_args();bouw(n.profiel,n.doel,n.commit)
if __name__=="__main__":main()
