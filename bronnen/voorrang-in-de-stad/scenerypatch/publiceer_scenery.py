#!/usr/bin/env python3
"""Afzonderlijke scenery-only schrijver. Alleen immutable data en exacte CAS-marker."""
import argparse, concurrent.futures, os, posixpath, re, stat, sys, tempfile, time
from pathlib import Path
import urllib.error, urllib.request, urllib.parse
from scenerypakket import (HERE, PROFIELEN, LIMITS, CITY_KEYS, MAX_JSON, sha, canonical, lees,
                            lees_marker, profiel, hex_, eis, keys, gewone, verifieer)
sys.path.append(str(HERE.parent/"publicatie"))
from publiceer import DOEL, bestand_info, map_check, remote_bytes, remote_hash, schrijf_veilig, sftp_connect

APEX="https://jtreinders.nl/voorrang-in-de-stad/"
WWW="https://www.jtreinders.nl/voorrang-in-de-stad/"
RUNTIME=("index.html","app.js","beeld.js","gebouwen.js","scenery.js","uitpak.js","verkeer.js",
         "wegdek.js","terrein.js","kaartcatalogus.js","vlucht.js","borden.js","vaarborden.js",
         "Sky.js","nacht.js","opname.js","live.js","zeil.js","zeilles.js","vaarles.js","examen.js",
         "rijles.js","three.module.min.js","overpass.woff2")
MAX_BASE=64*1024**2
CHECKS={"structuur","bronlicentie","bestaande_gevels","route_en_zicht","net_en_wegdek",
        "webgl_390","webgl_1280","oude_runtime_legacy","marker_fallback","cache_en_lod","onafhankelijk_visueel","privacy"}
def exact_redirect(src,dst):
    return src.startswith(WWW) and dst==APEX+src[len(WWW):]
class StrictRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        eis(exact_redirect(req.full_url,newurl),"Onverwachte HTTP-doorverwijzing")
        return super().redirect_request(req,fp,code,msg,headers,newurl)
OPENER=urllib.request.build_opener(StrictRedirect)
def ophalen(host,pad,maximum,missing=False):
    eis(host in (APEX,WWW) and re.fullmatch(r"[A-Za-z0-9._/-]+",pad) and all(x not in (".","..","") for x in pad.split("/")),"Onveilig HTTP-pad")
    url=host+pad
    req=urllib.request.Request(url,headers={"User-Agent":"Oefenlab-scenerypublicatie/1","Cache-Control":"no-cache"})
    try:
        with OPENER.open(req,timeout=30) as r:
            eis(r.status==200 and (r.geturl()==url or exact_redirect(url,r.geturl())),"Onverwachte HTTP-status")
            if pad!="index.html":eis("text/html" not in r.headers.get("Content-Type","").lower(),"HTML in plaats van data")
            data=r.read(maximum+1);eis(0<len(data)<=maximum,"Onjuiste HTTP-grootte");return data
    except urllib.error.HTTPError as e:
        if missing and e.code==404 and (e.geturl()==url or exact_redirect(url,e.geturl())):return None
        raise
def beide(pad,maximum,missing=False,fetch=ophalen):
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        a,b=[f.result() for f in [pool.submit(fetch,h,pad,maximum,missing) for h in (APEX,WWW)]]
    eis(a==b,"Publieke domeinen verschillen: "+pad)
    return a
def vingerafdruk(fetch=ophalen):
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        data=dict(zip(RUNTIME,pool.map(lambda x:beide(x,10*1024**2,fetch=fetch),RUNTIME)))
    eis(b"scenery-v1" in data["scenery.js"] and b"scenery.js" in data["app.js"],"Live runtime mist scenecontract")
    return sha(canonical({x:sha(b) for x,b in data.items()})),data["uitpak.js"]
def markerpad(slug):
    eis(slug in CITY_KEYS,"Onbekende stad")
    return f"scenery/{slug}/actief.json"
def assetpad(slug,key,info):
    eis(slug in CITY_KEYS and key in CITY_KEYS[slug] and hex_(info["release_id"]),"Onveilig assetpad")
    return f"scenery/{slug}/releases/{info['release_id']}/{key}"
def ouders(pad):
    parts=pad.split("/")
    return ["/httpdocs",DOEL]+[DOEL+"/"+"/".join(parts[:i]) for i in range(1,len(parts))]
def check_ouders(sftp,pad,schrijven=False):
    for d in ouders(pad):
        # Geen pad boven bestaande site ooit aanmaken.
        eis(map_check(sftp,d,schrijven=schrijven and d.startswith(DOEL+"/scenery")),
            "Bestaande doelmap ontbreekt") if schrijven or d in ("/httpdocs",DOEL) else map_check(sftp,d)
def remote(sftp,pad,maximum):
    check_ouders(sftp,pad)
    return remote_bytes(sftp,DOEL+"/"+pad,maximum)
def toestand(sftp,pad,maximum,fetch=ophalen,missing=False):
    s=remote(sftp,pad,maximum);h=beide(pad,maximum,missing=missing,fetch=fetch)
    eis(s==h,"SFTP en HTTPS verschillen: "+pad)
    eis(s is not None or missing,"Vereist bestand ontbreekt: "+pad)
    return s
def hashcheck(data,h,message):
    eis(data is not None and sha(data)==h,message)
def check_live(m,fetch=ophalen):
    p=profiel(m["profiel"]);prefix=p["base_prefix"]
    rt,uitpak=vingerafdruk(fetch)
    eis(rt==m["context"]["runtime_sha256"] and sha(uitpak)==m["context"]["uitpak_sha256"],"Live runtime wijkt af")
    for x,k in (("net.bin","basis_net_sha256"),("wegdek.bin","basis_wegdek_sha256")):
        hashcheck(beide(prefix+x,MAX_BASE,fetch=fetch),m["context"][k],"Live basisdata wijkt af")
    for x,h in p["before"].items():hashcheck(beide(prefix+x,LIMITS[x],fetch=fetch),h,"Live oorspronkelijke scenery wijkt af")
    for x,h in p.get("supporting",{}).items():hashcheck(beide(prefix+x,MAX_BASE,fetch=fetch),h,"Oorspronkelijk ondersteunend pakket wijkt af")
    return uitpak
def check_marker_assets(sftp,m,fetch):
    if m is None or m["status"]=="basis":return
    for key,info in m["assets"].items():
        b=toestand(sftp,assetpad(m["slug"],key,info),info["bytes"],fetch=fetch)
        eis(len(b)==info["bytes"] and sha(b)==info["sha256"],"Marker verwijst naar onbekende bytes")
def vrijgave(naam,manifest_sha,run,artifact_id,zip_sha,review_sha,runtime_sha):
    p=profiel(naam);v=p.get("vrijgave")
    eis(type(v) is dict,"Profiel nog niet vrijgegeven; geen productie-SSH")
    keys(v,["bouwrun","artifact_id","zip_sha256","manifest_sha256","review_sha256","runtime_sha256"])
    eis(v==dict(bouwrun=run,artifact_id=artifact_id,zip_sha256=zip_sha,manifest_sha256=manifest_sha,review_sha256=review_sha,runtime_sha256=runtime_sha),"Vrijgave past niet bij exact artifact")
    raw=gewone(HERE/"reviews"/(naam+".json"),MAX_JSON)
    eis(sha(raw)==review_sha,"Onafhankelijke reviewhash wijkt af")
    r=lees(raw)
    keys(r,["schema","profiel","manifest_sha256","runtime_sha256","basis_net_sha256","basis_wegdek_sha256","checks","beelden","review_commit"])
    eis(r["schema"]=="oefenlab-scenery-review-v1" and r["profiel"]==naam and r["manifest_sha256"]==manifest_sha and r["runtime_sha256"]==runtime_sha and hex_(r["basis_net_sha256"]) and hex_(r["basis_wegdek_sha256"]) and type(r["review_commit"]) is str and re.fullmatch(r"[0-9a-f]{40}",r["review_commit"]),"Review niet aan artifact/runtime/basis gebonden")
    keys(r["checks"],CHECKS);eis(all(x is True for x in r["checks"].values()),"QA niet volledig positief")
    keys(r["beelden"],["390","1280"])
    for xs in r["beelden"].values():
        eis(type(xs) is list and 4<=len(xs)<=40,"Minimaal 4 camera's per viewport")
        for x in xs:
            keys(x,["voor_sha256","na_sha256","camera_sha256"])
            eis(all(hex_(z) for z in x.values()),"Ongeldig camera-bewijs")
        eis(len({x["camera_sha256"] for x in xs})==len(xs),"Dubbele camera")
    return r
def marker_state(sftp,m,fetch):
    pad=markerpad(m["slug"]);b=toestand(sftp,pad,MAX_JSON,fetch=fetch,missing=True)
    parsed=lees_marker(b,m["slug"])
    if b==canonical(m["marker"]):return "na",b,parsed
    # Rollback to exact prior marker (or reviewed neutral baseline for absent parent).
    if b==canonical(m["rollback"]):return "rollback",b,parsed
    if (None if b is None else sha(b))==m["parent_marker_sha256"]:return "voor",b,parsed
    raise ValueError("Onbekende actieve marker; CAS gestopt")
class CasSftp:
    """Recheck onmiddellijk vóór de helper's atomaire rename, onder het gedeelde writer-slot."""
    def __init__(self,sftp,guard):self.sftp=sftp;self.guard=guard
    def __getattr__(self,key):return getattr(self.sftp,key)
    def posix_rename(self,src,dst):
        self.guard()
        return self.sftp.posix_rename(src,dst)
def uitvoeren(sftp,map_,m,*,runtime_guard,fetch=ophalen,schrijven=False,rollback=False,deadline=None):
    p=profiel(m["profiel"]);prefix=p["base_prefix"];pad=markerpad(m["slug"])
    def tijd():eis(deadline is None or time.monotonic()<deadline,"Tijdbudget verstreken")
    def basisguard():
        tijd();runtime_guard()
        for x,h in p["before"].items():hashcheck(toestand(sftp,prefix+x,LIMITS[x],fetch=fetch),h,"Oude scenery wijkt af")
        for x,h in p.get("supporting",{}).items():hashcheck(toestand(sftp,prefix+x,MAX_BASE,fetch=fetch),h,"Ondersteunend pakket wijkt af")
        for x,k in (("net.bin","basis_net_sha256"),("wegdek.bin","basis_wegdek_sha256")):
            hashcheck(toestand(sftp,prefix+x,MAX_BASE,fetch=fetch),m["context"][k],"SFTP/HTTPS basis wijkt af")
    basisguard();state,current,old=marker_state(sftp,m,fetch)
    check_marker_assets(sftp,old,fetch)
    if rollback:
        eis(state in ("na","rollback","voor"),"Niet de bedoelde scene")
        if state=="voor" or state=="rollback":return
        check_marker_assets(sftp,m["rollback"],fetch)
        if not schrijven:return
        basisguard();eis(marker_state(sftp,m,fetch)[1]==current,"Marker gewijzigd tijdens rollback")
        check_ouders(sftp,pad,schrijven=True)
        schrijf_veilig(CasSftp(sftp,lambda:eis(marker_state(sftp,m,fetch)[1]==current,"Marker gewijzigd vlak vóór rollbackrename")),DOEL+"/"+pad,canonical(m["rollback"]))
        eis(marker_state(sftp,m,fetch)[0]=="rollback","Rollbackmarker readback mislukt")
        return
    if state=="na":
        check_marker_assets(sftp,m["marker"],fetch);return
    # Een neutraliserende rollback-marker van een eerder mislukt eerste verzoek
    # is niet hetzelfde als de originele 404. Nieuw beoordeeld parent vereist.
    eis((None if current is None else sha(current))==m["parent_marker_sha256"],"Parent CAS wijkt af; nieuw verzoek nodig")
    taken=[]
    for key,info in m["marker"]["assets"].items():
        dest=assetpad(m["slug"],key,info)
        data=toestand(sftp,dest,LIMITS[key],fetch=fetch,missing=True)
        if data is None:
            eis(key in m["na"] and info["release_id"]==m["marker"]["release_id"],"Oudere immutable asset ontbreekt")
            taken.append((key,dest,info))
        else:eis(len(data)==info["bytes"] and sha(data)==info["sha256"],"Immutable release bevat onbekende bytes")
    if not schrijven:return
    for key,dest,info in taken:
        basisguard();eis(marker_state(sftp,m,fetch)[1]==current,"Marker gewijzigd tijdens voorbereiden")
        eis(toestand(sftp,dest,LIMITS[key],fetch=fetch,missing=True) is None,"Immutable asset verscheen onverwacht")
        data=gewone(map_/"na"/key,LIMITS[key]);eis(len(data)==info["bytes"] and sha(data)==info["sha256"],"Lokale data gewijzigd")
        check_ouders(sftp,dest,schrijven=True)
        schrijf_veilig(CasSftp(sftp,lambda:eis(toestand(sftp,dest,LIMITS[key],fetch=fetch,missing=True) is None,"Immutable asset verscheen vlak vóór rename")),DOEL+"/"+dest,data)
        eis(toestand(sftp,dest,info["bytes"],fetch=fetch)==data,"Immutable asset readback mislukt")
    check_marker_assets(sftp,m["marker"],fetch)
    basisguard();eis(marker_state(sftp,m,fetch)[1]==current,"Parent marker CAS mislukt")
    check_ouders(sftp,pad,schrijven=True)
    schrijf_veilig(CasSftp(sftp,lambda:eis(marker_state(sftp,m,fetch)[1]==current,"Marker gewijzigd vlak vóór rename")),DOEL+"/"+pad,canonical(m["marker"]))
    eis(marker_state(sftp,m,fetch)[0]=="na","Marker readback mislukt")
    check_marker_assets(sftp,m["marker"],fetch)
    print("Scene marker en alle assets publiek/SFTP exact")
def main():
    a=argparse.ArgumentParser();a.add_argument("actie",choices=["runtime","vrijgave","controleren","publiceren","herstellen"]);a.add_argument("profiel",choices=PROFIELEN);a.add_argument("--map",type=Path);a.add_argument("--commit");a.add_argument("--manifest-sha");a.add_argument("--runtime-sha");a.add_argument("--bouwrun");a.add_argument("--artifact-id");a.add_argument("--zip-sha");a.add_argument("--review-sha")
    n=a.parse_args()
    if n.actie=="runtime":print(vingerafdruk()[0]);return
    if n.actie=="vrijgave":
        vrijgave(n.profiel,n.manifest_sha,n.bouwrun,n.artifact_id,n.zip_sha,n.review_sha,n.runtime_sha);print("Onafhankelijke vrijgave gecontroleerd; geen SSH");return
    eis(all(hex_(x) for x in (n.manifest_sha,n.runtime_sha)),"Exacte hashes vereist")
    if n.actie in ("publiceren","herstellen"):
        eis(os.environ.get("DEPLOY_CONFIRM")==("PUBLICEREN_SCENERY" if n.actie=="publiceren" else "HERSTEL_SCENERY") and os.environ.get("PUBLICATIE_MODUS")=="publiceren","Expliciete toestemming ontbreekt")
        review=vrijgave(n.profiel,n.manifest_sha,n.bouwrun,n.artifact_id,n.zip_sha,n.review_sha,n.runtime_sha)
    with tempfile.TemporaryDirectory() as t:
        temp=Path(t)/"uitpak.js";rt,decoder=vingerafdruk();eis(rt==n.runtime_sha,"Runtime wijkt af");temp.write_bytes(decoder)
        m=verifieer(n.map,n.profiel,n.manifest_sha,n.commit,temp)
        eis(m["context"]["runtime_sha256"]==n.runtime_sha,"Artifact/runtimeverschil");check_live(m)
        if n.actie=="controleren":
            raw=beide(markerpad(m["slug"]),MAX_JSON,missing=True);lees_marker(raw,m["slug"])
            eis(raw in (canonical(m["marker"]),canonical(m["rollback"])) or (None if raw is None else sha(raw))==m["parent_marker_sha256"],"Live marker wijkt af")
            print("Exact artifact, live basis/runtime/marker gecontroleerd; geen SFTP");return
        eis(all(review[k]==m["context"][k] for k in ("basis_net_sha256","basis_wegdek_sha256")),"Review basis wijkt af")
        with sftp_connect() as client:
            with client.open_sftp() as sftp:
                sftp.get_channel().settimeout(30)
                uitvoeren(sftp,n.map,m,runtime_guard=lambda:check_live(m),schrijven=True,rollback=n.actie=="herstellen",deadline=time.monotonic()+25*60)
if __name__=="__main__":main()
