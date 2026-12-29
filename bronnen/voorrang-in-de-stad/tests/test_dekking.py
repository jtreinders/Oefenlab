import copy
import importlib.util
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]

def load(name, file):
    s = importlib.util.spec_from_file_location(name, ROOT / file)
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m

D = load('dekking', 'kaart/gebied/dekking.py')
P = load('parkweg', 'kaart/steden/gedeeld/parkweg_fietsafstand.py')
GEOMETRIE = [-212,-17614,-183,-17607,-154,-17601,-125,-17594,-95,-17587,-66,-17581,-37,-17574,-8,-17567,22,-17561,51,-17554,80,-17548]

class Dekking(unittest.TestCase):
    def test_eindpunten_binnen_maar_tussenstuk_buiten(self):
        vak = {(0,0),(2,0)}
        self.assertEqual(D.ontbrekende_blokken([(250,250),(1250,250)],vak,0,0),{(1,0)})

    def test_alle_gekozen_blokken(self):
        self.assertTrue(D.lijnbinnen([(250,250),(1250,250)],{(0,0),(1,0),(2,0)},0,0))

    def test_polyline_buiten_en_terug(self):
        self.assertEqual(D.ontbrekende_blokken([(100,100),(250,700),(400,100)],{(0,0)},0,0),{(0,1)})

    def test_negatieve_index_en_streep_op_grens(self):
        self.assertEqual(D.ontbrekende_blokken([(-750,50),(-250,50)],{(-2,0)},0,0),{(-1,0)})
        self.assertFalse(D.lijnbinnen([(500,100),(500,400)],{(1,0)},0,0,marge=0))

    def test_diagonaal_geen_vals_positief_bounding_box(self):
        self.assertTrue(D.lijnbinnen([(100,100),(1400,1400)],{(0,0),(0,1),(1,0),(1,1),(1,2),(2,1),(2,2)},0,0))

    def test_marge_en_dunne_uitstap(self):
        self.assertFalse(D.lijnbinnen([(100,490),(400,490)],{(0,0)},0,0))
        self.assertTrue(D.lijnbinnen([(100,480),(400,480)],{(0,0)},0,0))

    def test_ongeldige_geometrie(self):
        with self.assertRaises(ValueError): D.lijnbinnen([(0,0)],set(),0,0)
        with self.assertRaises(ValueError): D.lijnbinnen([(0,0),(float('nan'),0)],set(),0,0)

    def test_vijf_bouwers_hebben_guards(self):
        for p in (ROOT / 'kaart/gebied/net.py', *(ROOT / f'kaart/steden/{c}/net.py' for c in ('groningen','groningen-ring','utrecht','amsterdam'))):
            s = p.read_text(); self.assertIn('ontbrekende_blokken(c,VAK,BX-OX,BY-OY)', s, str(p))

class Parkweg(unittest.TestCase):
    def net(self):
        return {'o':[233500,582500],'wegen':[{'n':'Parkweg','p':GEOMETRIE.copy(),'w':14,'a':977,'b':967,'fi':1}, {'n':'Parkweg','p':[[0,0],[1,1]],'fi':1}]}

    def test_exact_veld_en_geen_andere_weg(self):
        n = self.net(); oud = copy.deepcopy(n); self.assertEqual(P.pas_toe(n),0)
        self.assertEqual(n['wegen'][0].pop('fietsAfstand'),[4.15,None]); self.assertEqual(n,oud)

    def test_idempotent(self):
        n = self.net();P.pas_toe(n);oud=copy.deepcopy(n);P.pas_toe(n);self.assertEqual(n,oud)

    def test_weigert_andere_stad_geometrie_knoop_en_bestaand_veld(self):
        for wijzig in (lambda n:n.update(o=[0,0]), lambda n:n['wegen'][0]['p'].__setitem__(0,0), lambda n:n['wegen'][0].update(a=999), lambda n:n['wegen'][0].update(fietsAfstand=[2,None]),lambda n:n['wegen'].append(copy.deepcopy(n['wegen'][0]))):
            n=self.net();wijzig(n);oud=copy.deepcopy(n)
            with self.assertRaises(ValueError):P.pas_toe(n)
            self.assertEqual(n,oud)


# Pakketoverlay: uitsluitend nieuwe blokkendata, alle oude leden byte-identiek.
import gzip
import struct
import tempfile
V = load('voeg_randblokken_toe', 'kaart/gebied/voeg_randblokken_toe.py')

def lid(i,j,x0=-2000,y0=-2000):
    H={'subs':[{'c':[x0+i*500+a,y0+j*500+b],'v':{'asfalt':[0,0]},'gr':[0,0]} for a in (125,375) for b in (125,375)]}
    h=json.dumps(H).encode();raw=struct.pack('<I',len(h))+h;g=gzip.compress(raw,mtime=0);foto=b'\xff\xd8\xff\xd9'
    return struct.pack('<II',len(g),len(foto))+g+foto

class Randpakket(unittest.TestCase):
    def test_pakket_overlay_behoudt_oud_en_verandert_alleen_blokcatalogus(self):
        with tempfile.TemporaryDirectory() as d:
            d=Path(d);ouder=d/'oud';ouder.mkdir();old=lid(0,0);new=lid(1,0)
            (ouder/'0_0.bin').write_bytes(V.pakket_bytes({(0,0):old}));net={'o':[233500,582500],'blok':['0_0'],'wegen':[]}
            bron=gzip.compress(json.dumps(net).encode());result=V.maak(bron,ouder,{(1,0):new},d/'nieuw')
            pakket=V.lees_pakket((d/'nieuw/kaart/0_0.bin').read_bytes(),0,0)
            self.assertEqual(pakket,{(0,0):old,(1,0):new});self.assertEqual(result['toegevoegd'],1)
            uit=json.loads(gzip.decompress((d/'nieuw/net.bin').read_bytes()));self.assertEqual(uit.pop('blok'),['0_0','1_0']);net.pop('blok');self.assertEqual(uit,net)
    def test_weigert_fout_nulpunt_bestaand_ontbrekend_lid_en_overschrijving(self):
        with tempfile.TemporaryDirectory() as d:
            d=Path(d);ouder=d/'oud';ouder.mkdir();net={'o':[233500,582500],'blok':['0_0'],'wegen':[]};bron=gzip.compress(json.dumps(net).encode())
            for nieuw in ({(1,0):lid(1,0,-2500,-2500)},{(0,0):lid(0,0)},{(1,0):lid(1,0)}):
                with self.assertRaises(ValueError):V.maak(bron,ouder,nieuw,d/'niet')
                self.assertFalse((d/'niet').exists())

class Randbron(unittest.TestCase):
    def test_selectie_gebruikt_alle_segmenten_en_eigen_gridhoek(self):
        import sys
        sys.path.insert(0,str(ROOT / 'kaart/gebied'))
        try: M=load('bouw_randblok','kaart/gebied/bouw_randblok.py')
        finally: sys.path.pop(0)
        n={'x0':[-2500,-2500],'wegen':[{'p':[-30000,-22500,-15000,-22500]},{'p':[0,0,100,100]}]}
        self.assertEqual(M.lokale_wegen(n,0,0),[n['wegen'][0]])

class Bouwplaats(unittest.TestCase):
    def test_sluit_alleen_exacte_doodlopende_tak_uit(self):
        import hashlib
        from unittest.mock import patch
        H=load('bouwplaats_hannie','kaart/steden/gedeeld/bouwplaats_hannie.py')
        weg={'n':'Hannie Schaftsingel','p':[0,0,10,10],'a':5133,'b':5134,'au':1,'fi':1,'ft':0}
        net={'o':[136500,455500],'wegen':[{} for _ in range(6420)]+[weg],'knopen':[None]*5134+[[0,0,'geen',0,[[6420,1,1,0,0]]]]}
        h=hashlib.sha256(json.dumps(weg['p'],separators=(',',':')).encode()).hexdigest()
        with patch.object(H,'GEOMETRIE',h):
            n=copy.deepcopy(net);self.assertEqual(H.pas_toe(n),6420)
            self.assertEqual(n['wegen'][6420]['au'],0);self.assertEqual(n['wegen'][6420]['fi'],0)
            n['wegen'][6420].update(au=1,fi=1);self.assertEqual(n,net)
            net['knopen'][5134][4].append([0,0,1,0,0]);old=copy.deepcopy(net)
            with self.assertRaises(ValueError):H.pas_toe(net)
            self.assertEqual(net,old)

if __name__ == '__main__': unittest.main()
