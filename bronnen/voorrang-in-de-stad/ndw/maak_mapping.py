"""Generate compact static NDW site/config version mapping from real game maps.

Run offline after new map publications or NDW location configuration changes.
"""
import argparse, gzip, hashlib, json, math, xml.etree.ElementTree as ET
from pathlib import Path
import ndw_drukte as n

def sha(path):
    h=hashlib.sha256()
    with open(path,'rb') as f:
        for chunk in iter(lambda:f.read(1024*1024),b''):
            h.update(chunk)
    return h.hexdigest()

def mapping(config, maps):
    cities={k:n.Map(v) for k,v in maps.items()}
    result={"schema":1,"configSha256":sha(config),"configPublicatieTijd":None,
            "kaarten":{k:{"sha256":sha(v),"meetlocaties":0} for k,v in maps.items()},"locaties":{}}
    with gzip.open(config,'rb') as f:
        stack=[]
        for ev,e in ET.iterparse(n.BoundedXML(f),events=("start","end")):
            if ev=="start":
                stack.append(e)
                if len(stack)==1 and (e.tag!="{"+n.NS+"messageContainer}messageContainer" or e.get("modelBaseVersion")!="3"):
                    raise ValueError("Geen DATEX II v3 messageContainer")
                continue
            typ=n.local(e)
            if typ=="publicationTime" and stack[-2].get("{http://www.w3.org/2001/XMLSchema-instance}type","").endswith("MeasurementSiteTablePublication"):
                result["configPublicatieTijd"]=n.iso(n.time(e.text))
            if typ=="measurementSite":
                site=n.parse_site(e)
                if site:
                    groups={}
                    for city,m in cities.items():
                        match,status=m.match(site)
                        if match:
                            result["kaarten"][city]["meetlocaties"]+=1
                            groups[city]=[match["klasse"],','.join(str(math.floor(x/500)) for x in match["xy"])]
                    if groups:
                        if site["id"] in result["locaties"]: raise ValueError("duplicate match")
                        result["locaties"][site["id"]]={"v":site["version"],"l":int(site["lanes"]) if site["lanes"] and site["lanes"].is_integer() else None,
                            "c":{i:["f" if t=="trafficFlow" else "s",lane] for i,(t,lane) in site["config"].items()},"g":groups}
                stack[-2].remove(e)
            stack.pop()
    if not result["locaties"] or not result["configPublicatieTijd"]:
        raise ValueError("Geen bruikbare meetlocatieconfiguratie")
    return result

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--config",required=True,type=Path);p.add_argument("--kaart",required=True,action="append");p.add_argument("--output",required=True,type=Path)
    a=p.parse_args();n.write_atomic(a.output,mapping(a.config,dict(x.split("=",1) for x in a.kaart)))
