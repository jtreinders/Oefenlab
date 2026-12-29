"""NDW DATEX II v3 -> compact, aggregate traffic estimate for the game.

Run on the server, not in browsers. No individual vehicles are represented.
"""
import argparse
import collections
import datetime as dt
import gzip
import json
import math
import os
import statistics
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path

SOURCE = "https://opendata.ndw.nu/snelheden_en_intensiteiten_meetgegevens_en_configuratie_meetlocaties.xml.gz"
DOCS = "https://docs.ndw.nu/producten/snelhedenenintensiteiten/"
TERMS = "https://docs.ndw.nu/algemeen/data-gebruiksvoorwaarden/"
NS = "http://datex2.eu/schema/3/"
MAX_AGE = 300
MIN_QUALITY = 80
MAX_XML_BYTES = 512 * 1024 * 1024
# Heuristic simulator settings, NOT official capacity or congestion thresholds.
# Per lane vehicle/hour low/high, speed-derived estimated density high (veh/km).
BANDS = {"snelweg": (400, 1200, 25), "hoofdweg": (180, 600, 22), "wijkweg": (60, 240, 16)}

def local(e):
    return e.tag.rsplit("}", 1)[-1]

def child(e, name):
    return next((x for x in e if local(x) == name), None)

def descendant(e, name):
    return next((x for x in e.iter() if local(x) == name), None)

def val(e, name, default=None):
    if e is None:
        return default
    q=descendant(e,name)
    return q.text if q is not None else default

def num(x):
    try:
        v=float(x)
        return v if math.isfinite(v) else None
    except (ValueError,TypeError):
        return None

def time(x):
    try:
        v=dt.datetime.fromisoformat(x.replace("Z","+00:00"))
        return v.astimezone(dt.timezone.utc) if v.tzinfo else None
    except (AttributeError,ValueError):
        return None

def iso(x):
    return x.isoformat().replace("+00:00","Z") if x else None

def fresh(x, now):
    return x is not None and -30 <= (now-x).total_seconds() <= MAX_AGE

def parse_site(e):
    loc=child(e,"measurementSiteLocation")
    # Only actual point locations with unambiguous coordinates.
    coord=descendant(loc,"pointByCoordinates") if loc is not None else None
    if coord is None:
        return None
    lat,lon,bearing=(num(val(coord,k)) for k in ("latitude","longitude","bearing"))
    if lat is None or lon is None or not 50<=lat<=54 or not 3<=lon<=8 or bearing is None or not 0<=bearing<=360:
        return None
    config={}
    for c in e:
        if local(c)!="measurementSpecificCharacteristics":
            continue
        vc=descendant(c,"specificVehicleCharacteristics")
        if vc is None or val(vc,"vehicleType")!="anyVehicle" or descendant(vc,"lengthCharacteristic") is not None:
            continue
        typ=val(c,"specificMeasurementValueType")
        if typ not in ("trafficFlow","trafficSpeed") or num(val(c,"period"))!=60:
            continue
        lane=val(c,"laneNumber")
        # Lane-free totals and numbered lanes never added together.
        if lane is not None and (not lane.isdigit() or not 1<=int(lane)<=8):
            continue
        config[c.get("index")]=(typ, int(lane) if lane else None)
    if not config:
        return None
    return {"id":e.get("id"),"version":e.get("version"),"lat":lat,"lon":lon,
            "bearing":bearing%360,"lanes":num(val(e,"measurementSiteNumberOfLanes")),"config":config}

def measure(e, site, now):
    if site is None:
        return None,"unmatched-config"
    ref=child(e,"measurementSiteReference")
    if ref.get("version")!=site["version"]:
        return None,"version"
    timestamp=time(val(child(e,"measurementTimeDefault"),"timeValue"))
    if not fresh(timestamp,now):
        return None,"stale"
    readings=collections.defaultdict(dict)
    for p in e:
        if local(p)!="physicalQuantity" or p.get("index") not in site["config"]:
            continue
        typ,lane=site["config"][p.get("index")]
        data=descendant(p,"vehicleFlow" if typ=="trafficFlow" else "averageVehicleSpeed")
        if data is None or typ in readings[lane]:
            continue
        if data.get("measurementOrCalculationTime") or descendant(p,"measurementOrCalculationTime") is not None:
            # This prototype uses only site-default timestamp; do not silently use older individual readings.
            continue
        quality=data.get("supplierCalculatedDataQuality")
        q=num(quality) if quality is not None else None
        n=num(val(data,"vehicleFlowRate" if typ=="trafficFlow" else "speed"))
        count=num(data.get("numberOfInputValuesUsed"))
        if (quality is not None and (q is None or not MIN_QUALITY<=q<=100)) or n is None or n<0 or (typ=="trafficFlow" and n>3600) or (typ=="trafficSpeed" and (n>180 or count==0)):
            continue
        readings[lane][typ]=n
    values=[]
    # Prefer individually valid numbered lanes, else whole carriageway totals normalized by declared lane count.
    numbered={k:v for k,v in readings.items() if k is not None}
    lanes=site["lanes"]
    # A missing numbered lane is not assumed to be empty.
    if numbered and lanes is not None and lanes.is_integer() and set(numbered)==set(range(1,int(lanes)+1)):
        for lane,r in sorted(numbered.items()):
            flow=r.get("trafficFlow"); speed=r.get("trafficSpeed")
            if flow is not None and (flow==0 or speed is not None and speed>0):
                values.append((flow,speed if flow>0 else None))
        if len(values)!=len(numbered):
            values=[]
    if not values and lanes and lanes.is_integer() and 1<=lanes<=8 and None in readings:
        r=readings[None]; flow=r.get("trafficFlow"); speed=r.get("trafficSpeed")
        if flow is not None and (flow==0 or speed is not None and speed>0):
            values=[(flow/lanes,speed if flow>0 else None)]
    if not values:
        return None,"missing/invalid"
    flow=statistics.mean(x[0] for x in values)
    weighted=[(f,s) for f,s in values if f>0 and s is not None]
    speed=sum(f*s for f,s in weighted)/sum(f for f,s in weighted) if weighted else None
    return {**{k:site[k] for k in ("id","lat","lon","bearing")},"time":timestamp,
            "flow":flow,"speed":speed,"lanes":len(values)},"ok"

class BoundedXML:
    """Block dangerous declarations anywhere, including across chunk boundaries."""
    def __init__(self, stream):
        self.stream=stream; self.total=0; self.tail=b""
    def read(self, size):
        data=self.stream.read(size)
        self.total+=len(data)
        if self.total>MAX_XML_BYTES:
            raise ValueError("NDW XML te groot")
        check=self.tail+data
        if b"<!DOCTYPE" in check or b"<!ENTITY" in check or b"\x00" in check:
            raise ValueError("DTD/entity of niet-UTF8 XML niet toegestaan")
        self.tail=check[-16:]
        return data

def parse_snapshot(path, now, config_path=None):
    # Streaming read: input is a nationwide compressed XML file; avoid retaining
    # a full XML tree in RAM. Reject declarations capable of entity expansion.
    configs={}; observations={}; tallies=collections.Counter(); publication=None
    for input_path in ([config_path,path] if config_path else [path]):
        with gzip.open(input_path,"rb") as f:
            stack=[]
            for event,e in ET.iterparse(BoundedXML(f),events=("start","end")):
                if event=="start":
                    stack.append(e)
                    if len(stack)==1 and (e.tag!="{"+NS+"messageContainer}messageContainer" or e.get("modelBaseVersion")!="3"):
                        raise ValueError("Geen DATEX II v3 messageContainer")
                    continue
                typ=local(e)
                if typ=="publicationTime" and len(stack)>1:
                    if stack[-2].get("{http://www.w3.org/2001/XMLSchema-instance}type","").endswith("MeasuredDataPublication"):
                        publication=time(e.text)
                if typ=="measurementSite":
                    tallies["config_total"]+=1
                    s=parse_site(e)
                    if s and s["id"] and s["version"]:
                        if s["id"] in configs:
                            raise ValueError("Dubbele meetlocatieconfiguratie")
                        configs[s["id"]]=s
                    stack[-2].remove(e)
                elif typ=="siteMeasurements":
                    tallies["measure_total"]+=1
                    ref=child(e,"measurementSiteReference")
                    s=configs.get(ref.get("id")) if ref is not None else None
                    r,status=measure(e,s,now)
                    tallies[status]+=1
                    if r:
                        if r["id"] in observations:
                            raise ValueError("Dubbele meting meetlocatie")
                        observations[r["id"]]=r
                    stack[-2].remove(e)
                stack.pop()
    if not tallies["config_total"] or not tallies["measure_total"]:
        raise ValueError("NDW meetconfiguratie of meetgegevens ontbreken")
    tallies["config_usable"]=len(configs)
    if not fresh(publication,now):
        # No stale aggregate should be labelled live.
        observations={}
        tallies["publication_stale"]=1
    return configs,observations,publication,dict(tallies)

def distance_angle(a,b):
    return abs((a-b+180)%360-180)

def roadclass(w):
    if w.get("t")=="HR" and (w.get("sn") or 0)>=70:
        return "snelweg"
    if w.get("t")=="ERF" or w.get("t")=="RB" and (w.get("sn") or 0) in (15,30):
        return "wijkweg"
    if w.get("t") in ("HR","NRB","RB") and (w.get("sn") or 0)>=40:
        return "hoofdweg"
    return None

class Map:
    def __init__(self,path):
        from shapely.geometry import LineString
        from shapely.strtree import STRtree
        from pyproj import Transformer
        with gzip.open(path,"rt") as f:
            data=json.load(f)
        self.origin=data["o"]
        self.offset=data.get("x0",[-2000,-2000])
        self.tiles={tuple(map(int,b.split("_"))) for b in data["blok"]}
        self.transform=Transformer.from_crs(4326,28992,always_xy=True)
        self.roads=[]; self.lines=[]
        for w in data["wegen"]:
            klass=roadclass(w)
            p=w["p"]
            if not w.get("au") or not klass or len(p)<4:
                continue
            line=LineString([(x/10,y/10) for x,y in zip(p[::2],p[1::2])])
            if line.length<1:
                continue
            self.roads.append((w,klass))
            self.lines.append(line)
        self.tree=STRtree(self.lines)

    def xy(self,s):
        x,y=self.transform.transform(s["lon"],s["lat"])
        return x-self.origin[0],y-self.origin[1]

    def contains(self,xy):
        return tuple(math.floor((x-o)/500) for x,o in zip(xy,self.offset)) in self.tiles

    def match(self,s):
        from shapely.geometry import Point
        xy=self.xy(s)
        if not self.contains(xy):
            return None,"outside"
        p=Point(xy)
        candidates=[]
        for i in self.tree.query(p.buffer(20)):
            line=self.lines[i]; w,klass=self.roads[i]; d=line.distance(p)
            if d>20:
                continue
            pos=line.project(p)
            a=line.interpolate(max(0,pos-4)); b=line.interpolate(min(line.length,pos+4))
            if a.distance(b)<0.2:
                continue
            bearing=math.degrees(math.atan2(b.x-a.x,b.y-a.y))%360
            angle=distance_angle(s["bearing"],bearing)
            if not w.get("e"):
                angle=min(angle,distance_angle(s["bearing"],(bearing+180)%360))
            if angle>45:
                continue
            candidates.append((d+angle/15,d,angle,klass,w.get("sn") or None))
        candidates.sort(key=lambda c:c[0])
        if not candidates:
            return None,"not-near-direction"
        best=candidates[0]
        if any(c[3]!=best[3] and c[0]-best[0]<4 for c in candidates[1:]):
            return None,"ambiguous"
        return {"klasse":best[3],"xy":xy,"distance":round(best[1],1),"angle":round(best[2],1),"speedLimit":best[4]},"matched"

def classify(flow,speed,klass):
    low,high,density=BANDS[klass]
    # Do not infer a jam from low speed alone (traffic lights, junctions).
    if flow>=high or (flow>=low and speed and flow/max(speed,10)>=density):
        return "druk"
    if flow<=low and (speed is None or flow/max(speed,10)<density):
        return "rustig"
    return "normaal"

def summary(rows,configured,now):
    # Nearby loop sensors on the same road should not dominate the city estimate;
    # use median per 500m grid cell, then median of cells.
    bins=collections.defaultdict(list)
    for r in rows:
        bins[tuple(math.floor(x/500) for x in r["xy"])].append(r)
    med_flow=statistics.median(statistics.median(r["flow"] for r in bucket) for bucket in bins.values()) if bins else None
    speeds=[statistics.median(r["speed"] for r in bucket if r["speed"] is not None) for bucket in bins.values() if any(r["speed"] is not None for r in bucket)]
    med_speed=statistics.median(speeds) if speeds else None
    # Need three different 500m cells and at least three sensors. No-data never means quiet.
    sufficient=len(bins)>=3 and len(rows)>=3
    labels=collections.Counter(classify(r["flow"],r["speed"],r["klasse"]) for r in rows)
    # Median cell rating prevents an isolated busy junction dominating the entire map.
    score={"rustig":0,"normaal":1,"druk":2}
    med_rating=statistics.median(statistics.median(score[classify(r["flow"],r["speed"],r["klasse"])] for r in bucket) for bucket in bins.values()) if bins else None
    label=("rustig" if med_rating<.5 else "druk" if med_rating>1.5 else "normaal") if sufficient else None
    return {"drukte":label,"status":"geschat" if sufficient else "onvoldoende-data",
            "vertrouwen":"redelijk" if sufficient and len(bins)>=10 and len(rows)>=max(10,.5*configured) else "beperkt" if sufficient else "onvoldoende",
            "meetlocaties":len(rows),"geconfigureerdeLocaties":configured,"dekkingCellen":len(bins),
            "medianeVoertuigenPerUurPerRijstrook":round(med_flow) if med_flow is not None else None,
            "medianeSnelheidKmh":round(med_speed) if med_speed is not None else None,
            "metingenVan":iso(min((r["time"] for r in rows),default=None)),
            "metingenTot":iso(max((r["time"] for r in rows),default=None)),
            "verdeling":dict(labels)}

def build(path, maps, now, config_path=None):
    configs,obs,pub,tallies=parse_snapshot(path,now,config_path)
    result={"schema":1,"bron":{"naam":"NDW","licentie":"CC0-1.0","url":SOURCE,"documentatie":DOCS,"voorwaarden":TERMS},
            "geschat":True,"publicatieTijd":iso(pub),"berekendOp":iso(now),
            "vervaltOp":iso(pub+dt.timedelta(seconds=MAX_AGE)) if pub else None,
            "meetkwaliteit":tallies,"gebieden":{}}
    for name,map_path in maps.items():
        m=Map(map_path); groups=collections.defaultdict(list); configured=collections.Counter(); matches=collections.Counter()
        for id,s in configs.items():
            match,status=m.match(s); matches[status]+=1
            if match:
                configured[match["klasse"]]+=1
                if id in obs:
                    groups[match["klasse"]].append({**obs[id],**match})
        result["gebieden"][name]={"wegen":{c:summary(groups[c],configured[c],now) for c in BANDS},"koppeling":dict(matches)}
    # Expire after the oldest included measurement, not just publication time.
    included=[time(v["metingenVan"]) for g in result["gebieden"].values() for v in g["wegen"].values() if v["drukte"] is not None]
    if pub and included:
        result["vervaltOp"]=iso(min([pub]+included)+dt.timedelta(seconds=MAX_AGE))
    return result

def write_atomic(path,data):
    path=Path(path); path.parent.mkdir(parents=True,exist_ok=True)
    fd,tmp=tempfile.mkstemp(dir=path.parent,prefix=".ndw-",suffix=".json")
    try:
        with os.fdopen(fd,"w",encoding="utf-8") as f:
            os.fchmod(f.fileno(),0o644)
            json.dump(data,f,ensure_ascii=False,separators=(",",":"),allow_nan=False); f.write("\n")
        os.replace(tmp,path)
    finally:
        if os.path.exists(tmp): os.unlink(tmp)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--feed",required=True,type=Path)
    p.add_argument("--config",type=Path,help="Afzonderlijke DATEX II meetlocatieconfiguratie; combined feed vereist dit niet")
    p.add_argument("--kaart",action="append",required=True,help="gebied=pad/net.bin")
    p.add_argument("--output",required=True,type=Path)
    p.add_argument("--nu",help="Alleen voor reproduceerbare momentopname")
    a=p.parse_args()
    now=time(a.nu) if a.nu else dt.datetime.now(dt.timezone.utc)
    if now is None:
        p.error("Ongeldige --nu")
    maps=dict(x.split("=",1) for x in a.kaart)
    write_atomic(a.output,build(a.feed,maps,now,a.config))

if __name__=="__main__":
    main()
