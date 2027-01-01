#!/usr/bin/env python3
"""Scenery-only immutable releasepaketten. Geen netwerk of productiewrites."""
import argparse, gzip, hashlib, io, json, math, re, stat, struct, subprocess, tempfile, zipfile
from pathlib import Path

HERE=Path(__file__).resolve().parent
HEX=re.compile(r"[0-9a-f]{64}")
COMMIT=re.compile(r"[0-9a-f]{40}")
SCHEMA="oefenlab-scenery-pakket-v1"
MARKER_SCHEMA="oefenlab-scenery-actief-v1"
COMPAT="scenery-v1"
DAM_COMPAT="scenery-dam-v1"
DAM_PROFILE="dam-bijenkorf-fallback-amsterdam"
DAM_BASIS=("acfd9fbb88d4581eabb4809bd007f4aa36dd5fbe50e50a9cc6579d9eddb44590","4846a9055a9f99f0420b7e19a776631dac9d8664944cbc602e1dfb8a1c6d60f7")
DAM_ASSETS={"gebouwen.bin":("28b2df2840a86b95913a30064d8db3abb165152533d940facd66fec9b576cf1b",2127103),"kaart/2_3.bin":("0d87b318c5a9e8dbce5af6185ccdc343431bf721371fc4d0ad70187b295e4f41",3928584)}
MANIFEST="manifest.json"
CONTEXT="context.json"
PARENT="ouder-marker.json"
MAX_JSON=1024**2
MAX_RAW=128*1024**2
MAX_TOTAL=80*1024**2
MAX_OVERLAY=40*1024**2
LIMITS={"gebouwen.bin":8*1024**2,"gebouwen/magnusstraat-dakatlas.webp":2*1024**2,
        "kaart/2_3.bin":32*1024**2,"kaart/1_2.bin":32*1024**2}
CITY_KEYS={"groningen":{"gebouwen.bin","gebouwen/magnusstraat-dakatlas.webp"},
           "amsterdam":{"kaart/2_3.bin"},"utrecht":{"kaart/1_2.bin"}}
def asset_keys(slug):
    return CITY_KEYS[slug]|({"gebouwen.bin"} if slug=="amsterdam" else set())
def eis(c,m):
    if not c: raise ValueError(m)
def sha(b):return hashlib.sha256(b).hexdigest()
def hex_(v):return type(v) is str and HEX.fullmatch(v) is not None
def digest_ok(v):return v is None or hex_(v)
def canonical(v):return (json.dumps(v,sort_keys=True,separators=(",",":"),ensure_ascii=True,allow_nan=False)+"\n").encode()
def lees(b):
    def pairs(xs):
        d={}
        for k,v in xs:
            eis(k not in d,"Dubbele JSON sleutel");d[k]=v
        return d
    def bad(v):raise ValueError("Ongeldig JSON getal")
    return json.loads(b,object_pairs_hook=pairs,parse_constant=bad)
def keys(o,k):
    eis(type(o) is dict and set(o)==set(k),"Onverwachte velden")
def identiek(a,b):return canonical(a)==canonical(b)
PROFIELEN=lees((HERE/"profielen.json").read_bytes())
def profiel(naam):
    eis(naam in PROFIELEN,"Onbekend sceneryprofiel")
    p=PROFIELEN[naam]
    eis(p["slug"] in CITY_KEYS and set(p["after"])<=(asset_keys(p["slug"]) if naam==DAM_PROFILE else CITY_KEYS[p["slug"]]) and set(p["before"])<=set(p["after"]),"Onveilig profiel")
    eis(p["base_prefix"]==("" if p["slug"]=="groningen" else p["slug"]+"/"),"Onveilig basispad")
    eis(all(hex_(h) for h in list(p["before"].values())+list(p["after"].values())),"Onbekend bron-/kandidaathash")
    return p
def gewone(p,limit):
    eis(p.is_file() and not p.is_symlink() and 0<p.stat().st_size<=limit,"Ongeldig bestand")
    return p.read_bytes()
def gunzip(b):
    with gzip.GzipFile(fileobj=io.BytesIO(b)) as f:raw=f.read(MAX_RAW+1)
    eis(len(raw)<=MAX_RAW,"Gzip te groot");return raw
def webp(b):
    eis(len(b)>=12 and b[:4]==b"RIFF" and b[8:12]==b"WEBP" and struct.unpack_from("<I",b,4)[0]+8==len(b),"Ongeldige WebP")
def leden(b,pack):
    eis(len(b)>=16,"Te kleine kaartbundel")
    n,=struct.unpack_from("<I",b)
    eis(1<=n<=4 and len(b)>=4+12*n,"Ongeldige kaartbundelkop")
    out={};cursor=4+12*n
    for t in range(n):
        i,j,o,l=struct.unpack_from("<hhII",b,4+t*12)
        eis((i,j) not in out and (i//2,j//2)==tuple(pack),"Verkeerd/dubbel kaartlid")
        eis(o in (cursor,(cursor+3)&~3) and b[cursor:o]==bytes(o-cursor) and l>=8 and o+l<=len(b),"Kaartlid buiten of gat in bundel")
        out[i,j]=b[o:o+l];cursor=o+l
    eis(len(b) in (cursor,(cursor+3)&~3) and b[cursor:]==bytes(len(b)-cursor),"Extra kaartbundelbytes")
    return out
def tegel(b):
    eis(len(b)>=8,"Korte tegel");gz,im=struct.unpack_from("<II",b)
    eis(gz>=10 and im>=12 and 8+gz+im==len(b),"Ongeldige tegel-lengte")
    zipped=b[8:8+gz];foto=b[8+gz:];webp(foto)
    raw=gunzip(zipped)
    eis(len(raw)>=4,"Korte tegelheader");k,=struct.unpack_from("<I",raw)
    eis(0<k<=len(raw)-4,"Ongeldige tegelheader")
    header=lees(raw[4:4+k])
    eis(header.get("p")==2 and type(header.get("subs")) is list and len(header["subs"])==4,"Niet p2 tegel")
    return zipped,raw,foto,header
def member_hashes(d):return {(i,j):sha(v) for (i,j),v in d.items()}
def profile_members(rows):return {(i,j):h for i,j,h in rows}
def controleer_pack(p,voor,na,uitpak=None):
    eis(len(voor)==p["before_bytes"] and len(na)==p["after_bytes"],"Onjuiste packomvang")
    oud,nieuw=leden(voor,p["pack"]),leden(na,p["pack"])
    doel=tuple(p["member"])
    eis(set(oud)==set(nieuw) and doel in oud,"Pakketleden gewijzigd")
    eis(all(oud[x]==nieuw[x] for x in oud if x!=doel) and oud[doel]!=nieuw[doel],"Andere tegels aangetast")
    eis(member_hashes(oud)==profile_members(p["before_members"]) and member_hashes(nieuw)==profile_members(p["after_members"]),"Pakketlidhash wijkt af")
    gz0,raw0,img0,h0=tegel(oud[doel]);gz1,raw1,img1,h1=tegel(nieuw[doel])
    i,j=doel;x0,y0=p['grid'];centra={(i*500+x0+x,j*500+y0+y) for x in (125,375) for y in (125,375)}
    eis({tuple(s.get("c",[])) for s in h0["subs"]}==centra=={tuple(s.get("c",[])) for s in h1["subs"]},"Verkeerde tegelgrid")
    if p["kind"]=="texture":
        eis(gz0==gz1 and sha(gz0)==p["geometry_sha"] and img0!=img1,"Geometrie/andere data gewijzigd")
    else:
        eis(img0==img1,"Texture gewijzigd in mesh-only profiel")
        # Echte uitpak-runtime vergelijkt alle gedecodeerde velden buiten de toegestane meshlaag.
        eis(uitpak is not None,"Echte uitpak.js vereist")
        with tempfile.TemporaryDirectory() as t:
            tmp=Path(t);(tmp/"voor.raw").write_bytes(raw0);(tmp/"na.raw").write_bytes(raw1)
            subprocess.run(["node","--max-old-space-size=512",str(HERE/"controleer-scenery.mjs"),
                str(uitpak),str(tmp/"voor.raw"),str(tmp/"na.raw"),str(p['sub'][0]),str(p['sub'][1])],check=True,timeout=60)
def getal(v):return type(v) in (int,float) and math.isfinite(v)
def controleer_gebouwen(p,voor,na,atlas):
    webp(atlas);eis(len(atlas)==p["atlas_bytes"],"Atlasomvang")
    oude,nieuwe=lees(gunzip(voor)),lees(gunzip(na))
    eis(type(oude) is list and type(nieuwe) is list and len(nieuwe)==len(oude)+p["groups"] and identiek(oude,nieuwe[:len(oude)]),"Oude gebouwrecords aangetast")
    xmin,ymin,xmax,ymax=p["bounds"];ox,oy=p["origin"];tri=0;atlassen=0;ids=set()
    for b in nieuwe[len(oude):]:
        eis(type(b) is dict and set(b)<=set(["naam","x","y","z","r","weg","d","dakAlleen","foto","bron"]) and all(k in b for k in ("naam","x","y","z","r","weg","d")),"Onverwacht gebouwrecord")
        eis(type(b["naam"]) is str and b["naam"] not in ids and all(getal(b[k]) for k in ("x","y","z","r")) and 0<b["r"]<=1000,"Verkeerde groep")
        ids.add(b["naam"])
        eis(xmin-1<=b["x"]+ox<=xmax+1 and ymin-1<=b["y"]+oy<=ymax+1,"Groep buiten scope")
        eis(type(b["weg"]) is list and type(b["d"]) is dict,"Verkeerde meshvorm")
        if "foto" in b:
            f=b["foto"];keys(f,["pad","bbox","bron"]);eis(b.get("dakAlleen") is True and f["pad"]=="gebouwen/magnusstraat-dakatlas.webp" and f["bbox"]==[xmin-ox,ymin-oy,xmax-ox,ymax-oy],"Atlas/masker buiten profiel")
            eis(type(f["bron"]) is str and "CC BY 4.0" in f["bron"],"Atlascredits ontbreken");atlassen+=1
        else:eis(not b["weg"],"Nieuwe grondgroep kan oude gevel maskeren")
        for d in b["d"].values():
            eis(type(d) is dict and all(z in d for z in ("p","c","k")) and set(d)<=set(("p","c","k","u")),"Onbekend meshveld")
            a=d["p"];n=len(a)//9;eis(type(a) is list and len(a)%9==0 and len(d["c"])==n and type(d["k"]) is list and all(type(z) is int and 0<=z<len(d["k"]) for z in d["c"]),"Verkeerde triangle/color array")
            eis(all(getal(z) for z in a),"Niet-eindige triangle")
            if "u" in d:eis(len(d["u"])==len(a)//3*2 and all(getal(z) for z in d["u"]),"Verkeerde UV")
            for x,y,z in zip(a[0::3],a[1::3],a[2::3]):
                eis(xmin-1<=ox+b["x"]+x/100<=xmax+1 and ymin-1<=oy+b["y"]+y/100<=ymax+1 and -10<=b["z"]+z/100<=100,"Triangle buiten scope")
            tri+=n
    eis(tri==p["triangles"] and atlassen==4,"Verkeerd aantal triangles/atlasgroepen")
def asset_info(d):return {"sha256":sha(d),"bytes":len(d)}
def controleer_dam(p,voor,na):
    eis(len(voor)==p["before_bytes"] and len(na)==p["after_bytes"],"Onjuiste Dam-bestandsgrootte")
    old=lees(gunzip(voor));new=lees(gunzip(na))
    eis(type(old) is list and type(new) is list and len(old)==37 and len(new)==36,"Onverwacht Dam-objectregister")
    ids=[i for i,b in enumerate(old) if b.get("naam")=="Koninklijk Paleis"]
    eis(len(ids)==1,"Onverwacht Paleis-object")
    i=ids[0];o=old[i]
    eis((o["x"],o["y"],len(o["weg"]))==(-63,419,1) and identiek(old[:i]+old[i+1:],new),"Dam-herstel wijzigt meer dan het verkeerde object")
def validate_marker(m,slug):
    keys(m,["schema","compat","status","slug","release_id","parent_marker_sha256","basis_net_sha256","basis_wegdek_sha256","assets"])
    eis(m["schema"]==MARKER_SCHEMA and m["compat"] in (COMPAT,DAM_COMPAT) and m["slug"]==slug and slug in CITY_KEYS and digest_ok(m["parent_marker_sha256"]),"Ongeldige marker")
    if m["status"]=="basis":
        eis(m["compat"]==COMPAT,"Onbekende basismarkercompat")
        eis(m["release_id"] is None and m["basis_net_sha256"] is None and m["basis_wegdek_sha256"] is None and m["assets"]=={},"Ongeldige basismarker")
        return m
    if m["compat"]==DAM_COMPAT:
        eis(slug=="amsterdam" and m["status"]=="actief" and (m["basis_net_sha256"],m["basis_wegdek_sha256"])==DAM_BASIS and type(m["assets"]) is dict and set(m["assets"]) in ({"gebouwen.bin"},set(DAM_ASSETS)),"Onvolledige Dam-marker")
        for k,i in m["assets"].items():
            keys(i,["release_id","sha256","bytes"]);eis(hex_(i["release_id"]) and (i["sha256"],i["bytes"])==DAM_ASSETS[k],"Onbekende Dam-markerasset")
        eis(hex_(m["release_id"]) and sum(i["release_id"]==m["release_id"] for i in m["assets"].values())==1,"Onjuiste Dam-release-ID")
        return m
    eis(m["status"]=="actief" and hex_(m["release_id"]) and hex_(m["basis_net_sha256"]) and hex_(m["basis_wegdek_sha256"]) and type(m["assets"]) is dict and set(m["assets"])==CITY_KEYS[slug],"Onvolledige actieve marker")
    totaal=0
    for k,i in m["assets"].items():
        keys(i,["release_id","sha256","bytes"]);eis(hex_(i["release_id"]) and hex_(i["sha256"]) and type(i["bytes"]) is int and 0<i["bytes"]<=LIMITS[k],"Onveilig markerasset")
        totaal+=i["bytes"]
    eis(totaal<=MAX_OVERLAY,"Overlay te groot")
    return m
def lees_marker(raw,slug):
    if raw is None:return None
    eis(len(raw)<=MAX_JSON,"Marker te groot");m=validate_marker(lees(raw),slug)
    eis(raw==canonical(m),"Marker niet canoniek");return m
def basismarker(slug,parent):
    return validate_marker(dict(schema=MARKER_SCHEMA,compat=COMPAT,status="basis",slug=slug,release_id=None,parent_marker_sha256=parent,basis_net_sha256=None,basis_wegdek_sha256=None,assets={}),slug)
def context(d):
    keys(d,["basis_net_sha256","basis_wegdek_sha256","runtime_sha256","uitpak_sha256"])
    eis(all(hex_(x) for x in d.values()),"Ongeldige basis/runtimehash");return d
def exacte_bestanden(map_,expected):
    eis(map_.is_dir() and not map_.is_symlink(),"Pakketmap ontbreekt")
    dirs={str(Path(x).parent).replace("\\","/") for x in expected};dirs|={str(p).replace("\\","/") for s in dirs for p in Path(s).parents}
    for path in map_.rglob("*"):
        rel=path.relative_to(map_).as_posix()
        eis(not path.is_symlink(),"Symlink in pakket")
        eis((path.is_file() and rel in expected) or (path.is_dir() and rel in dirs),"Onverwacht pad in pakket")
    eis(all((map_/x).is_file() for x in expected),"Ontbrekend pakketbestand")
def maak_manifest(map_,naam,commit,uitpak=None):
    p=profiel(naam)
    eis(type(commit) is str and COMMIT.fullmatch(commit),"Ongeldige broncommit")
    heeft_ouder=(map_/PARENT).exists()
    expected={CONTEXT}|({"voor/"+x for x in p["before"]})|({"na/"+x for x in p["after"]})|({PARENT} if heeft_ouder else set())
    if (map_/MANIFEST).exists():expected.add(MANIFEST)
    exacte_bestanden(map_,expected)
    c=context(lees(gewone(map_/CONTEXT,MAX_JSON)))
    if uitpak is not None:eis(sha(gewone(uitpak,10*1024**2))==c["uitpak_sha256"],"Uitpak-runtime SHA wijkt af")
    voor={x:gewone(map_/"voor"/x,LIMITS[x]) for x in p["before"]}
    na={x:gewone(map_/"na"/x,LIMITS[x]) for x in p["after"]}
    eis(all(sha(voor[x])==h for x,h in p["before"].items()) and all(sha(na[x])==h for x,h in p["after"].items()),"Exact voor/na SHA wijkt af")
    eis(sum(len(b) for b in na.values())<=MAX_OVERLAY,"Overlay te groot")
    if p["kind"]=="buildings":controleer_gebouwen(p,voor["gebouwen.bin"],na["gebouwen.bin"],na["gebouwen/magnusstraat-dakatlas.webp"])
    elif naam==DAM_PROFILE:controleer_dam(p,voor["gebouwen.bin"],na["gebouwen.bin"])
    else:
        key=next(iter(voor));controleer_pack(p,voor[key],na[key],uitpak)
    parentraw=gewone(map_/PARENT,MAX_JSON) if heeft_ouder else None
    parent=lees_marker(parentraw,p["slug"])
    if parent and parent["status"]=="actief":
        eis(parent["basis_net_sha256"]==c["basis_net_sha256"] and parent["basis_wegdek_sha256"]==c["basis_wegdek_sha256"],"Oudere scene basis verschilt; eerst expliciet basis herstellen")
    parent_sha=sha(parentraw) if parentraw else None
    voorkant={x:asset_info(b) for x,b in voor.items()};nakant={x:asset_info(b) for x,b in na.items()}
    release_id=sha(canonical(dict(profiel=naam,slug=p["slug"],broncommit=commit,parent_marker_sha256=parent_sha,context=c,bestanden=nakant)))
    assets=parent["assets"].copy() if parent and parent["status"]=="actief" else {}
    assets.update({x:{"release_id":release_id,**v} for x,v in nakant.items()})
    compat=DAM_COMPAT if p["slug"]=="amsterdam" and "gebouwen.bin" in assets else COMPAT
    marker=validate_marker(dict(schema=MARKER_SCHEMA,compat=compat,status="actief",slug=p["slug"],release_id=release_id,parent_marker_sha256=parent_sha,basis_net_sha256=c["basis_net_sha256"],basis_wegdek_sha256=c["basis_wegdek_sha256"],assets=assets),p["slug"])
    rollback=parent if parent is not None else basismarker(p["slug"],sha(canonical(marker)))
    return dict(schema=SCHEMA,compat=COMPAT,profiel=naam,slug=p["slug"],broncommit=commit,context=c,rd_bounds=p["bounds"],broncredit=p["source"],ondersteunend=p.get("supporting",{}),voor=voorkant,na=nakant,parent_marker_sha256=parent_sha,marker=marker,rollback=rollback,verwijderen=False)
def verifieer(map_,naam,manifest_sha,commit,uitpak=None):
    raw=gewone(map_/MANIFEST,MAX_JSON)
    eis(hex_(manifest_sha) and sha(raw)==manifest_sha,"Manifesthash wijkt af")
    m=lees(raw);eis(raw==canonical(maak_manifest(map_,naam,commit,uitpak)),"Manifest of pakket wijkt af")
    return m
def uitpakken(zip_path,doel,naam):
    p=profiel(naam);allowed={MANIFEST,CONTEXT,PARENT}|{"voor/"+x for x in p["before"]}|{"na/"+x for x in p["after"]}
    eis(zip_path.is_file() and not zip_path.is_symlink() and zip_path.stat().st_size<=MAX_TOTAL,"ZIP te groot")
    with zipfile.ZipFile(zip_path) as z:
        seen=set();total=0;dirs={str(pp).replace("\\","/")+"/" for x in allowed for pp in Path(x).parents if str(pp)!="."}
        for f in z.infolist():
            eis(f.filename not in seen and not stat.S_ISLNK(f.external_attr>>16),"Dubbel/symlink artifactpad")
            seen.add(f.filename)
            if f.is_dir():eis(f.filename in dirs and f.file_size==0,"Onverwachte ZIP map");continue
            eis(f.filename in allowed and not (f.flag_bits&1),"Onveilig ZIP pad")
            limit=LIMITS.get(f.filename.split("/",1)[1],MAX_JSON) if f.filename.startswith(("voor/","na/")) else MAX_JSON
            eis(0<f.file_size<=limit,"Onjuiste ZIP grootte");total+=f.file_size
        eis(total<=MAX_TOTAL and set(allowed)-{PARENT}<=seen,"ZIP onvolledig/te groot")
        doel.mkdir()
        for naam in seen:
            if naam.endswith("/"):continue
            p=doel/naam;p.parent.mkdir(parents=True,exist_ok=True)
            data=z.read(naam);eis(len(data)==z.getinfo(naam).file_size,"ZIP lengte wijkt af")
            with p.open("xb") as f:f.write(data)
def main():
    a=argparse.ArgumentParser();a.add_argument("actie",choices=["maak","controleer"]);a.add_argument("profiel",choices=PROFIELEN);a.add_argument("--map",type=Path,required=True);a.add_argument("--commit",required=True);a.add_argument("--manifest-sha");a.add_argument("--uitpak",type=Path)
    n=a.parse_args()
    if n.actie=="maak":
        m=maak_manifest(n.map,n.profiel,n.commit,n.uitpak)
        with (n.map/MANIFEST).open("xb") as f:f.write(canonical(m))
        print(sha(canonical(m)))
    else:verifieer(n.map,n.profiel,n.manifest_sha,n.commit,n.uitpak);print("Scenerypakket exact gecontroleerd; geen writes")
if __name__=="__main__":main()
