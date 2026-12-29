import datetime as dt
import gzip
import io
import json
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from unittest.mock import patch

import ndw_drukte as n

NOW=n.time("2026-12-29T13:21:30Z")
E=ET.fromstring
SITE='''<measurementSite id="s" version="4">
 <measurementSiteNumberOfLanes>2</measurementSiteNumberOfLanes>
 <measurementSiteLocation><pointByCoordinates><bearing>90</bearing><pointCoordinates><latitude>53.2</latitude><longitude>6.56</longitude></pointCoordinates></pointByCoordinates></measurementSiteLocation>
 %s</measurementSite>'''
def config(i,typ,lane=None,cat="anyVehicle"):
    return f'<measurementSpecificCharacteristics index="{i}"><measurementSpecificCharacteristics><period>60.0</period><specificMeasurementValueType>{typ}</specificMeasurementValueType><specificVehicleCharacteristics><vehicleType>{cat}</vehicleType></specificVehicleCharacteristics>{f"<specificLane><laneNumber>{lane}</laneNumber></specificLane>" if lane else ""}</measurementSpecificCharacteristics></measurementSpecificCharacteristics>'
def quantity(i,typ,value,attrs=""):
    outer,inner=("vehicleFlow","vehicleFlowRate") if typ=="trafficFlow" else ("averageVehicleSpeed","speed")
    return f'<physicalQuantity index="{i}"><physicalQuantity><basicData><{outer} {attrs}><{inner}>{value}</{inner}></{outer}></basicData></physicalQuantity></physicalQuantity>'
CONFIG="".join(config(*x) for x in [(1,"trafficFlow",1),(2,"trafficSpeed",1),(3,"trafficFlow",2),(4,"trafficSpeed",2),(5,"trafficFlow",None),(6,"trafficSpeed",None),(7,"trafficFlow",1,"car")])
def measurements(q,t="2026-12-29T13:19:00Z",version="4"):
    return f'<siteMeasurements><measurementSiteReference id="s" version="{version}"/>{q}<measurementTimeDefault><timeValue>{t}</timeValue></measurementTimeDefault></siteMeasurements>'
GOOD=quantity(1,"trafficFlow",600)+quantity(2,"trafficSpeed",40)+quantity(3,"trafficFlow",1200)+quantity(4,"trafficSpeed",70)
def feed(q=GOOD, t="2026-12-29T13:19:00Z",pub="2026-12-29T13:21:00Z"):
    return f'''<mc:messageContainer xmlns:mc="{n.NS}messageContainer" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" modelBaseVersion="3">
    <mc:payload xsi:type="roa:MeasurementSiteTablePublication">{SITE%CONFIG}</mc:payload>
    <mc:payload xsi:type="roa:MeasuredDataPublication"><publicationTime>{pub}</publicationTime>{measurements(q,t)}</mc:payload></mc:messageContainer>'''
class TestNDW(unittest.TestCase):
    def setUp(self):
        self.site=n.parse_site(E(SITE%CONFIG))
    def test_only_all_vehicle(self):
        self.assertNotIn("7",self.site["config"])
        self.assertEqual(self.site["bearing"],90)
    def test_lane_no_double_count(self):
        r,status=n.measure(E(measurements(GOOD+quantity(5,"trafficFlow",9000)+quantity(6,"trafficSpeed",90))),self.site,NOW)
        self.assertEqual(status,"ok");self.assertEqual(r["flow"],900);self.assertEqual(r["speed"],60)
    def test_missing_lane_no_false_quiet(self):
        r,status=n.measure(E(measurements(quantity(1,"trafficFlow",0))),self.site,NOW)
        self.assertIsNone(r);self.assertEqual(status,"missing/invalid")
    def test_true_zero_flow_and_negative_speed(self):
        r,status=n.measure(E(measurements(quantity(1,"trafficFlow",0)+quantity(2,"trafficSpeed",-1)+quantity(3,"trafficFlow",0)+quantity(4,"trafficSpeed",-1))),self.site,NOW)
        self.assertEqual(status,"ok");self.assertEqual(r["flow"],0);self.assertIsNone(r["speed"])
    def test_negative_flow_is_not_zero(self):
        r,_=n.measure(E(measurements(GOOD.replace(">600<",">-1<"))),self.site,NOW)
        self.assertIsNone(r)
    def test_low_quality_rejected(self):
        q=GOOD.replace("<vehicleFlow >",'<vehicleFlow supplierCalculatedDataQuality="47.5">',1)
        self.assertNotEqual(q,GOOD)
        self.assertIsNone(n.measure(E(measurements(q)),self.site,NOW)[0])
    def test_aggregate_normalized(self):
        q=quantity(5,"trafficFlow",1000)+quantity(6,"trafficSpeed",80)
        r,status=n.measure(E(measurements(q)),self.site,NOW)
        self.assertEqual((r["flow"],r["speed"],status),(500,80,"ok"))
    def test_version_stale_future(self):
        for v,t in [("5","2026-12-29T13:19:00Z"),("4","2026-12-29T13:00:00Z"),("4","2026-12-29T14:00:00Z")]:
            self.assertIsNone(n.measure(E(measurements(GOOD,t,v)),self.site,NOW)[0])
    def test_parse_stream_and_stale_publication(self):
        with tempfile.TemporaryDirectory() as d:
            f=Path(d)/"feed.gz"
            for pub,usable in [("2026-12-29T13:21:00Z",True),("2026-12-29T13:00:00Z",False)]:
                f.write_bytes(gzip.compress(feed(pub=pub).encode()))
                c,o,p,t=n.parse_snapshot(f,NOW)
                self.assertEqual(bool(o),usable); self.assertEqual(t["config_total"],1)
    def test_split_feeds(self):
        combined=E(feed())
        a,b=list(combined)
        with tempfile.TemporaryDirectory() as d:
            config,measure=Path(d)/"config.gz",Path(d)/"measure.gz"
            for f,e in [(config,a),(measure,b)]:
                root=ET.Element("{"+n.NS+"messageContainer}messageContainer",{"modelBaseVersion":"3"})
                root.append(e);f.write_bytes(gzip.compress(ET.tostring(root)))
            c,o,p,t=n.parse_snapshot(measure,NOW,config)
            self.assertEqual(len(o),1)
            self.assertEqual(o["s"]["flow"],900)
    def test_DTD_split(self):
        w=n.BoundedXML(io.BytesIO(b'xxx<!DOCTYPE x>'))
        w.read(5)
        with self.assertRaises(ValueError):w.read(10)
    def test_unknown_not_quiet(self):
        a=n.summary([],10,NOW); self.assertIsNone(a["drukte"])
        a=n.summary([{"flow":0,"speed":None,"xy":(0,0),"klasse":"wijkweg","time":NOW}]*15,15,NOW)
        self.assertIsNone(a["drukte"])
    def test_spread_classification(self):
        for flow,speed,label in [(0,None,"rustig"), (400,50,"normaal"),(800,50,"druk"),(300,10,"druk")]:
            rows=[{"flow":flow,"speed":speed,"xy":(i*600,0),"klasse":"hoofdweg","time":NOW} for i in range(3)]
            self.assertEqual(n.summary(rows,3,NOW)["drukte"],label)
    def test_map_direction_and_class_ambiguity(self):
        from pyproj import Transformer
        to=Transformer.from_crs(4326,28992,always_xy=True); x,y=to.transform(self.site["lon"],self.site["lat"])
        with tempfile.TemporaryDirectory() as d:
            f=Path(d)/"net.bin"
            data={"o":[x,y],"x0":[-250,-250],"blok":["0_0"],"wegen":[{"p":[-1000,0,1000,0],"au":1,"e":1,"t":"HR","sn":100}]}
            f.write_bytes(gzip.compress(json.dumps(data).encode()))
            m=n.Map(f);self.assertEqual(m.match(self.site)[0]["klasse"],"snelweg")
            self.assertIsNone(m.match({**self.site,"bearing":270})[0])
            data["wegen"].append({"p":[-1000,10,1000,10],"au":1,"e":1,"t":"RB","sn":30})
            f.write_bytes(gzip.compress(json.dumps(data).encode()))
            self.assertEqual(n.Map(f).match(self.site)[1],"ambiguous")
    def test_atomic_output(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"cache.json";n.write_atomic(p,{"drukte":None})
            self.assertEqual(json.loads(p.read_text()),{"drukte":None})
            self.assertEqual(list(Path(d).iterdir()),[p])

if __name__=="__main__":
    unittest.main()
