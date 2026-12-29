"""Fail-closed local source CLI checks; ordinary unit tests do not contact PDOK."""
import hashlib,io,json,subprocess,sys,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
import importlib.util
spec=importlib.util.spec_from_file_location("bronbouw_v3",Path(__file__).with_name("bronbouw-v3.py"));B=importlib.util.module_from_spec(spec);spec.loader.exec_module(B)
class Response:
    status=200
    def __init__(self,url,b):self.url=url;self.b=b
    def geturl(self):return self.url
    def read(self,n):return self.b[:n]
    def __enter__(self):return self
    def __exit__(self,*args):return False
class Opener:
    def __init__(self,r):self.r=r
    def open(self,*args,**kw):return self.r
class TestBronbouw(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.root=Path(self.temp.name);self.lock=B.json_read(B.LOCK_PATH)
    def tearDown(self):self.temp.cleanup()
    def test_exact_hash_and_size(self):
        p=self.root/'exact';p.write_bytes(b'abc');B.check_file(p,{'bytes':3,'sha256':hashlib.sha256(b'abc').hexdigest()},'input')
    def test_wrong_size(self):
        p=self.root/'bad';p.write_bytes(b'abc');self.assertRaises(B.BuildError,B.check_file,p,{'bytes':4,'sha256':hashlib.sha256(b'abc').hexdigest()},'input')
    def test_wrong_hash_same_size(self):
        p=self.root/'bad';p.write_bytes(b'abd');self.assertRaises(B.BuildError,B.check_file,p,{'bytes':3,'sha256':hashlib.sha256(b'abc').hexdigest()},'input')
    def test_missing(self):
        self.assertRaises(B.BuildError,B.check_file,self.root/'missing',{'bytes':3,'sha256':'0'*64},'input')
    def test_symlink_not_accepted(self):
        q=self.root/'target';q.write_bytes(b'abc');p=self.root/'link';p.symlink_to(q)
        self.assertRaises(B.BuildError,B.check_file,p,{'bytes':3,'sha256':hashlib.sha256(b'abc').hexdigest()},'input')
    def test_strict_public_host(self):
        for u in ['http://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0','https://evil.example/hwh/luchtfotorgb/wms/v1_0','https://service.pdok.nl/other','https://service.pdok.nl:443/hwh/luchtfotorgb/wms/v1_0']:
            r={**self.lock['rasters'][0],'url':u}
            self.assertRaises(B.BuildError,B.public_raster,r,self.root/'bad')
        self.assertFalse((self.root/'bad').exists())
    def test_raster_wrong_hash(self):
        u=self.lock['rasters'][0]['url'];b=b'xyz';r={**self.lock['rasters'][0],'bytes':len(b),'sha256':hashlib.sha256(b'abc').hexdigest()};q=self.root/'image'
        with patch.object(B.urllib.request,'build_opener',return_value=Opener(Response(u,b))):
            self.assertRaises(B.BuildError,B.public_raster,r,q)
        self.assertFalse(q.exists())
    def test_raster_too_long(self):
        u=self.lock['rasters'][0]['url'];b=b'abcd';r={**self.lock['rasters'][0],'bytes':3,'sha256':hashlib.sha256(b'abc').hexdigest()};q=self.root/'image'
        with patch.object(B.urllib.request,'build_opener',return_value=Opener(Response(u,b))):
            self.assertRaises(B.BuildError,B.public_raster,r,q)
        self.assertFalse(q.exists())
    def test_raster_redirect_result(self):
        u=self.lock['rasters'][0]['url'];r={**self.lock['rasters'][0],'bytes':3,'sha256':hashlib.sha256(b'abc').hexdigest()};q=self.root/'image'
        with patch.object(B.urllib.request,'build_opener',return_value=Opener(Response('https://else.example',b'abc'))):
            self.assertRaises(B.BuildError,B.public_raster,r,q)
        self.assertFalse(q.exists())
    def test_raster_exact(self):
        u=self.lock['rasters'][0]['url'];r={**self.lock['rasters'][0],'bytes':3,'sha256':hashlib.sha256(b'abc').hexdigest()};q=self.root/'image'
        with patch.object(B.urllib.request,'build_opener',return_value=Opener(Response(u,b'abc'))):
            B.public_raster(r,q)
        self.assertEqual(q.read_bytes(),b'abc')
    def test_no_redirect_handler(self):
        self.assertIsNone(B.NoRedirect().redirect_request(None,None,302,'',{},'https://else.example'))
    def test_geometry_index_exact_and_expected_files(self):
        work=self.root/'work';work.mkdir();report=B.materialize_geometry(work,self.lock)
        self.assertEqual(set(report),B.INPUT_NAMES)
        self.assertEqual(len(json.loads((work/'source/3dbag-tight-current.json').read_text())['features']),25)
        self.assertEqual(len(json.loads((work/'source/3dbag-tight-archive.json').read_text())['features']),25)
    def test_wrong_geometry_lock(self):
        lock={**self.lock,'brondata_sha256':'0'*64};work=self.root/'work';work.mkdir();self.assertRaises(B.BuildError,B.materialize_geometry,work,lock);self.assertEqual(list(work.iterdir()),[])
    def cli(self,base,out,report):
        return subprocess.run([sys.executable,str(B.HERE/'bronbouw-v3.py'),'--basis-gebouwen',str(base),'--kaartmap',str(self.root/'kaart'),'--out',str(out),'--report',str(report)],text=True,capture_output=True,timeout=60)
    def test_wrong_base_emits_no_payload_or_report(self):
        base=self.root/'bad-base';base.write_bytes(b'not a building file');out=self.root/'out';report=self.root/'report.json'
        r=self.cli(base,out,report);self.assertNotEqual(r.returncode,0);self.assertIn('originele gebouwen.bin omvang wijkt af',r.stderr);self.assertFalse(out.exists());self.assertFalse(report.exists())
    def test_existing_out_never_overwritten(self):
        out=self.root/'out';out.mkdir();sentinel=out/'sentinel';sentinel.write_text('leave intact');report=self.root/'report.json'
        r=self.cli(self.root/'bad-base',out,report);self.assertNotEqual(r.returncode,0);self.assertIn('uitvoermap moet nieuw zijn',r.stderr);self.assertEqual(sentinel.read_text(),'leave intact');self.assertFalse(report.exists())
    def test_report_inside_output_rejected(self):
        out=self.root/'out';report=out/'report.json';r=self.cli(self.root/'bad-base',out,report);self.assertNotEqual(r.returncode,0);self.assertIn('rapportpad moet nieuw zijn buiten',r.stderr);self.assertFalse(out.exists())
if __name__=='__main__':unittest.main()
