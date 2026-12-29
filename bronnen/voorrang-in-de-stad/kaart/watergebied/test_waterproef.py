"""Kleine synthetische tests voor de converter; geen fictieve kaartdata als aanbod."""
import copy,json,unittest,gzip,base64
import numpy as np
from pyproj import Transformer
from shapely.geometry import box,LineString,mapping,Point
from bouw_waterproef import bouw,validate_config
A,B=200000,560000
T=Transformer.from_crs(28992,4326,always_xy=True)
def fc(items,crs=True):
    d={'type':'FeatureCollection','features':items}
    if crs:d['crs']={'type':'name','properties':{'name':'EPSG:28992'}}
    return d
def feat(g,**p):return {'type':'Feature','properties':p,'geometry':mapping(g)}
C={'bbox_rd':[A,B,A+500,B+500],'waterpeil_nap_m':-.52,'origin_rd':[233500,582500],'bron_peil':'https://example.test/peil','bron_nwb':'https://example.test/nwb','status':'ontwikkelproef','diepte_bekend':False,'nwb_vwk_ids':[1]}
W=fc([feat(box(A+5,B+50,A+495,B+450),relatieveHoogteligging=0)])
N=fc([feat(LineString([T.transform(A+20,B+250),T.transform(A+480,B+250)]),vwk_id=1,vwg_naam='synthetische testlijn')],False)
class Test(unittest.TestCase):
 def test_bronlijnen_basis_en_veldschema(self):
    D,S,det=bouw(C,W,N,fc([]),np.full((500,500),2.0))
    self.assertEqual(D['preview']['basis'],'relatief-aan-korte-builder')
    self.assertEqual(D['borden'],[]);self.assertFalse(D['preview']['diepte_bekend'])
    self.assertTrue(all(w['sn']==0 and w['kn']==1 and set(w['zz'])=={-25} for w in D['wegen']))
    V=D['veld'];buf=gzip.decompress(base64.b64decode(V['gz']));self.assertGreater(len(buf),V['b']*V['h']*2)
 def test_uitgesloten_brug(self):
    br=box(A+245,B+50,A+255,B+450)
    D,S,det=bouw(C,W,N,fc([feat(br,relatieveHoogteligging=1)]))
    self.assertFalse(S.intersects(br));self.assertTrue(all(not LineString([(w['p'][i]/10+233500,w['p'][i+1]/10+582500) for i in range(0,len(w['p']),2)]).intersects(br) for w in D['wegen']))
 def test_geen_hoogtebasis_is_niet_runtime_relief(self):
    D,*_=bouw(C,W,N,fc([]));self.assertEqual(D['preview']['basis'],'absolute-NAP-niet-op-runtime-aangesloten')
 def test_geen_verzonnen_watervlak(self):
    with self.assertRaises(ValueError):bouw(C,fc([]),N,fc([]))
 def test_geen_onbekende_vaarweg(self):
    c=dict(C,nwb_vwk_ids=[2])
    with self.assertRaises(ValueError):bouw(c,W,N,fc([]))
 def test_bgt_crs(self):
    with self.assertRaises(AssertionError):bouw(C,fc([],False),N,fc([]))
 def test_nwb_wrong_crs(self):
    with self.assertRaises(AssertionError):bouw(C,W,fc(N['features']),fc([]))
 def test_waterruimte_met_gaten(self):
    water=box(A+5,B+50,A+495,B+450).difference(box(A+230,B+200,A+270,B+300))
    D,S,_=bouw(C,fc([feat(water,relatieveHoogteligging=0)]),N,fc([]))
    self.assertFalse(S.covers(Point(A+250,B+250)))
 def test_historie_en_niet_actief_water_geweigerd(self):
    with self.assertRaises(ValueError):bouw(C,fc([feat(box(A+1,B+1,A+499,B+499),objectEindTijd='2026-01-01')]),N,fc([]))
 def test_preview_kan_niet_op_publiceerbaar_worden_gezet(self):
    with self.assertRaises(AssertionError):validate_config(dict(C,status='beschikbaar'))
if __name__=='__main__':unittest.main()
