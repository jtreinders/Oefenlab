#!/usr/bin/env python3
"""Failclosed scèneproeven. Alle bytes synthetisch, geen productieserver."""
import copy,gzip,importlib.util,json,os,socket,stat,struct,subprocess,tempfile,threading,unittest,zipfile
from pathlib import Path
from unittest.mock import patch,Mock
import scenerypakket as k
import verzoek as v
import artifact as a
import publiceer_scenery as p
import bouw_bron as bron

COMMIT="a"*40
NAME="utrecht-westplein-tile-3-5"
MESH="amsterdam-stationsplein-tile-5-7"
KEY="kaart/1_2.bin"
def webp(extra=b""):
    return b"RIFF"+struct.pack("<I",4+len(extra))+b"WEBP"+extra
def tile(i,j,photo=b"",mesh=False,change=False,bad=False):
    payload=bytearray();subs=[]
    def arr(vals):
        o=len(payload);payload.extend(struct.pack("<"+"h"*len(vals),*vals))
        return [o,len(vals)]
    for x in (125,375):
        for y in (125,375):
            s={"c":[i*500-2500+x,j*500-2500+y]}
            if mesh:
                verts=[0,0,0,100,0,0,0,100,100 if change and x==125 and y==125 else 0]
                s["dak"]=[arr(verts),arr([0,1,2]),False]
                s["foo"]=arr([1,2,3 if not bad else 4])
            subs.append(s)
    header=k.canonical({"p":2,"subs":subs})
    raw=struct.pack("<I",len(header))+header+b"\0"*(-(len(header)+4)%4)+payload
    gz=gzip.compress(raw,mtime=0);foto=webp(photo)
    return struct.pack("<II",len(gz),len(foto))+gz+foto
def pack(members,pad=True):
    h=struct.pack("<I",len(members));b=b""
    for (i,j),t in members.items():
        h+=struct.pack("<hhII",i,j,4+12*len(members)+len(b),len(t));b+=t
        if pad:b+=b"\0"*(-len(t)%4)
    return h+b
def fixture(naam,kind="texture"):
    slug="utrecht" if kind=="texture" else "amsterdam"
    base=copy.deepcopy(k.PROFIELEN[naam]);coords=[(2,4),(2,5),(3,4),(3,5)] if kind=="texture" else [(4,6),(4,7),(5,6),(5,7)]
    old={x:tile(*x,mesh=kind=="mesh") for x in coords};new=old.copy();target=coords[-1]
    new[target]=tile(*target,photo=b"inchange" if kind=="texture" else b"",mesh=kind=="mesh",change=True)
    b0,b1=pack(old),pack(new);key=next(iter(base["before"]))
    base.update(before={key:k.sha(b0)},after={key:k.sha(b1)},before_bytes=len(b0),after_bytes=len(b1),before_members=[[i,j,k.sha(x)] for (i,j),x in old.items()],after_members=[[i,j,k.sha(x)] for (i,j),x in new.items()],vrijgave=None)
    if kind=="texture":base["geometry_sha"]=k.sha(k.tegel(old[target])[0])
    return base,key,b0,b1
class Disk:
    def __init__(self,root):self.root=root;self.writes=[];self.fail_at=None
    def path(self,rel):return self.root/rel.lstrip("/")
    def lstat(self,rel):return self.path(rel).lstat()
    def open(self,rel,mode):
        if mode=="wx" and self.fail_at is not None and len(self.writes)>=self.fail_at:raise ConnectionResetError("onderbroken")
        return self.path(rel).open("xb" if mode=="wx" else mode)
    def mkdir(self,rel,mode):self.path(rel).mkdir(mode=mode)
    def chmod(self,rel,mode):self.path(rel).chmod(mode)
    def posix_rename(self,src,dst):
        self.writes.append(dst);os.replace(self.path(src),self.path(dst))
def runtime_fixture():
    root=k.HERE.parents[2]/"site/voorrang-in-de-stad"
    return {u:(root/u.split("?",1)[0]).read_bytes() for u in p.RUNTIME_URLS}

def wijzig_module(data,naam,nieuw):
    return {url:nieuw if url.split("?",1)[0]==naam else b for url,b in data.items()}

class DamTest(unittest.TestCase):
    def marker(self,mesh=False):
        a,b=k.DAM_BASIS
        assets={name:dict(release_id=("a" if name=="gebouwen.bin" else "b")*64,sha256=h,bytes=n) for name,(h,n) in k.DAM_ASSETS.items() if mesh or name=="gebouwen.bin"}
        return dict(schema=k.MARKER_SCHEMA,compat=k.DAM_COMPAT,status="actief",slug="amsterdam",release_id="a"*64,parent_marker_sha256="b"*64 if mesh else None,basis_net_sha256=a,basis_wegdek_sha256=b,assets=assets)
    def test_exact_dam_combinations_and_bad_parent(self):
        for mesh in (False,True):
            m=self.marker(mesh);self.assertEqual(k.lees_marker(k.canonical(m),"amsterdam"),m)
            self.assertIn("/gebouwen.bin",p.assetpad("amsterdam","gebouwen.bin",m["assets"]["gebouwen.bin"]))
            for bad in (dict(m,compat=k.COMPAT),dict(m,basis_net_sha256="f"*64),dict(m,release_id="f"*64),dict(m,assets={**m["assets"],"net.bin":m["assets"]["gebouwen.bin"]})):
                with self.assertRaises(ValueError):k.validate_marker(bad,"amsterdam")
            bad=copy.deepcopy(m);bad["assets"]["gebouwen.bin"]["sha256"]="f"*64
            with self.assertRaises(ValueError):k.validate_marker(bad,"amsterdam")
            bad=copy.deepcopy(m);bad["compat"]="scenery-poster-v1"
            with self.assertRaises(ValueError):k.validate_marker(bad,"amsterdam")
        self.assertIsNone(k.PROFIELEN[k.DAM_PROFILE]["vrijgave"])
        with self.assertRaises(ValueError):p.vrijgave(k.DAM_PROFILE,None,None,None,None,None,None)
    def test_removal_only(self):
        old=[{"naam":f"gebouw{i}"} for i in range(36)]+[dict(naam="Koninklijk Paleis",x=-63,y=419,weg=[[]])]
        before=gzip.compress(k.canonical(old),mtime=0);after=gzip.compress(k.canonical(old[:-1]),mtime=0)
        k.controleer_dam(dict(before_bytes=len(before),after_bytes=len(after)),before,after)
        changed=old[:-1];changed[0]={"naam":"ander"};bad=gzip.compress(k.canonical(changed),mtime=0)
        with self.assertRaises(ValueError):k.controleer_dam(dict(before_bytes=len(before),after_bytes=len(bad)),before,bad)
    def test_reader_exact_marker_parity(self):
        root=k.HERE.parents[2]/"site/voorrang-in-de-stad"
        source=(root/"scenery.js").read_text()
        with tempfile.TemporaryDirectory() as tmp:
            module=Path(tmp)/"scenery.mjs";module.write_text(source)
            for mesh in (False,True):
                m=self.marker(mesh);bad=copy.deepcopy(m);bad["assets"]["gebouwen.bin"]["sha256"]="f"*64
                cmd="import {leesSceneryMarker,sceneryAssetURL,DAM_COMPAT} from "+json.dumps(module.as_uri())+"; const [m,b]=JSON.parse(process.argv[1]); if(!leesSceneryMarker('amsterdam',m)||leesSceneryMarker('amsterdam',b)||leesSceneryMarker('utrecht',m)) process.exit(1); if(!sceneryAssetURL('https://example.invalid/','amsterdam','gebouwen.bin',m.release_id,DAM_COMPAT).endsWith('/gebouwen.bin'))process.exit(2);"
                subprocess.run(["node","--input-type=module","-e",cmd,json.dumps([m,bad])],check=True)
class RuntimeTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data=runtime_fixture()
    def fingerprint(self,data=None):
        data=self.data if data is None else data
        return p.vingerafdruk(lambda host,url,max_,missing=False:data[url])
    def test_exact_repo_runtime_both_domains_and_query_urls(self):
        verzoeken=[]
        def fetch(host,url,max_,missing=False):
            verzoeken.append((host,url,missing));return self.data[url]
        digest,decoder=p.vingerafdruk(fetch)
        self.assertCountEqual(verzoeken,[(h,u,False) for h in (p.APEX,p.WWW) for u in p.RUNTIME_URLS])
        self.assertEqual(digest,k.sha(k.canonical({u:k.sha(b) for u,b in self.data.items()})))
        self.assertEqual(decoder,self.data["uitpak.js"])
        self.assertTrue({"busgeometrie.js","busmodel.js","live-tekst.js"}<=set(p.RUNTIME))
        # Ook de voorheen niet gehashte query-URL's zitten afzonderlijk in de fingerprint.
        self.assertNotEqual(digest,k.sha(k.canonical({u:k.sha(self.data[u]) for u in p.RUNTIME})))
    def test_each_local_javascript_byte_change_changes_fingerprint(self):
        expected,_=self.fingerprint()
        for naam in p.RUNTIME:
            if naam.endswith(".js"):
                with self.subTest(naam=naam):
                    changed=wijzig_module(self.data,naam,self.data[naam]+b"\n// gewijzigde bron\n")
                    self.assertNotEqual(self.fingerprint(changed)[0],expected)
    def test_each_query_variant_mixed_or_missing_rejected(self):
        for url in p.RUNTIME_VERSIES:
            with self.subTest(url=url):
                changed=dict(self.data);changed[url]+=b"\n// oude cache\n"
                with self.assertRaisesRegex(ValueError,"cacheversie"):
                    self.fingerprint(changed)
                del changed[url]
                with self.assertRaises(KeyError):
                    self.fingerprint(changed)
    def test_unknown_transitive_imports_never_fetched(self):
        for code in (b"import './nieuw.js';",b"export {x} from\n './nieuw.js';",
                     b"import './busmodel.js?onbekend=1';",b"import 'https://example.invalid/a.js';",
                     b"import '../busmodel.js';",b"import 'andere';",
                     b"import './busmodel.js' with {type:'json'};",b"import /* nieuw */ ('./nieuw.js');"):
            with self.subTest(code=code):
                naam="busgeometrie.js"
                changed=wijzig_module(self.data,naam,self.data[naam]+b"\n"+code)
                requested=[]
                def fetch(host,url,max_,missing=False):
                    requested.append(url);return changed[url]
                with self.assertRaises(ValueError):
                    p.vingerafdruk(fetch)
                self.assertEqual(set(requested),set(p.RUNTIME_URLS))
    def test_unreachable_pinned_module_rejected(self):
        naam="app.js";oude=self.data[naam]
        nieuw=oude.replace(b"import { liveLeerlingTekst } from './live-tekst.js';",b"")
        self.assertNotEqual(nieuw,oude)
        with self.assertRaisesRegex(ValueError,"moduleclosure"):
            self.fingerprint(wijzig_module(self.data,naam,nieuw))
    def test_unknown_importmap_entry_base_or_wait_page(self):
        html=self.data["index.html"]
        for changed in (b"<!doctype html><html><title>Een ogenblik</title></html>",
            html.replace(b'"three":"./three.module.min.js"',b'"three":"./andere.js"'),
            html.replace(b"stadsbus=1",b"stadsbus=2"),
            html.replace(b"</head>",b'<base href="/andere/"></head>'),
            html.replace(b"</head>",b'<script src="ander.js"></script></head>'),
            html.replace(b"</head>",b'<meta http-equiv="refresh" content="0;url=/"></head>')):
            with self.subTest(changed=changed[:100]):
                self.assertNotEqual(changed,html)
                with self.assertRaises(ValueError):
                    self.fingerprint(dict(self.data,**{"index.html":changed}))
    def test_both_domains_must_match_each_exact_path(self):
        for url in ("busgeometrie.js","busmodel.js","live-tekst.js",p.RUNTIME_ENTRY):
            with self.subTest(url=url):
                def fetch(host,pad,max_,missing=False):
                    return self.data[pad]+(b"\n// afwijking" if host==p.WWW and pad==url else b"")
                with self.assertRaisesRegex(ValueError,"domeinen verschillen"):
                    p.vingerafdruk(fetch)
    def test_http_only_fixed_query_and_exact_canonical(self):
        url=p.RUNTIME_ENTRY
        with patch.object(p,"OPENER") as opener:
            for pad in ("app.js?evil=1","../app.js","kaart/1_2.bin?evil=1","app.js#x",
                        p.RUNTIME_ENTRY+"&onbekend=1","https://example.invalid/app.js"):
                with self.subTest(pad=pad),self.assertRaisesRegex(ValueError,"Onveilig"):
                    p.ophalen(p.APEX,pad,100)
            opener.open.assert_not_called()
            response=opener.open.return_value.__enter__.return_value
            response.status=200;response.geturl.return_value=p.APEX+url
            response.headers={"Content-Type":"application/javascript"};response.read.return_value=b"export {};"
            self.assertEqual(p.ophalen(p.WWW,url,100),b"export {};")
            self.assertEqual(opener.open.call_args.args[0].full_url,p.WWW+url)
            for dst in (p.APEX+"app.js",p.APEX+url+"&anders=1","https://example.invalid/"+url):
                response.geturl.return_value=dst
                with self.subTest(dst=dst),self.assertRaisesRegex(ValueError,"HTTP-status"):
                    p.ophalen(p.WWW,url,100)
            response.geturl.return_value=p.APEX+url
            response.headers={"Content-Type":"text/html; charset=UTF-8"}
            with self.assertRaisesRegex(ValueError,"HTML"):
                p.ophalen(p.WWW,url,100)
    def test_redirect_handler_keeps_exact_query_before_following(self):
        import urllib.request
        handler=p.StrictRedirect();url=p.RUNTIME_ENTRY
        req=urllib.request.Request(p.WWW+url)
        self.assertEqual(handler.redirect_request(req,None,302,"Found",{},p.APEX+url).full_url,p.APEX+url)
        for dst in (p.APEX+"app.js",p.APEX+url+"&anders=1","https://example.invalid/"+url):
            with self.subTest(dst=dst),self.assertRaisesRegex(ValueError,"doorverwijzing"):
                handler.redirect_request(req,None,302,"Found",{},dst)
    def test_html_disguised_as_binary_or_javascript_fails(self):
        html=b"<!doctype html><html><title>Even wachten</title></html>"
        for naam in ("busgeometrie.js","overpass.woff2"):
            with self.subTest(naam=naam),self.assertRaises(ValueError):
                self.fingerprint(wijzig_module(self.data,naam,html))

    def test_missing_module_or_query_not_optional(self):
        import urllib.error
        for pad in ("busmodel.js",p.RUNTIME_ENTRY):
            with patch.object(p,"OPENER") as opener:
                opener.open.side_effect=urllib.error.HTTPError(p.APEX+pad,404,"Not found",{},None)
                with self.assertRaises(urllib.error.HTTPError):
                    p.ophalen(p.APEX,pad,100)

class Test(unittest.TestCase):
    def setUp(self):
        t=tempfile.TemporaryDirectory();self.addCleanup(t.cleanup);self.root=Path(t.name)
        self.orig=copy.deepcopy(k.PROFIELEN[NAME]);self.profile,self.key,self.before,self.after=fixture(NAME)
        pa=patch.dict(k.PROFIELEN,{NAME:self.profile});pa.start();self.addCleanup(pa.stop)
        self.map=self.root/"pakket";(self.map/"voor/kaart").mkdir(parents=True);(self.map/"na/kaart").mkdir(parents=True)
        (self.map/"voor"/self.key).write_bytes(self.before);(self.map/"na"/self.key).write_bytes(self.after)
        self.net=b"testnet";self.weg=b"testweg"
        self.context=dict(basis_net_sha256=k.sha(self.net),basis_wegdek_sha256=k.sha(self.weg),runtime_sha256="b"*64,uitpak_sha256="c"*64)
        (self.map/k.CONTEXT).write_bytes(k.canonical(self.context))
        self.m=k.maak_manifest(self.map,NAME,COMMIT);self.raw=k.canonical(self.m);(self.map/k.MANIFEST).write_bytes(self.raw);self.hash=k.sha(self.raw)
        self.disk=Disk(self.root/"remote");base=self.disk.path(p.DOEL);(base/"utrecht/kaart").mkdir(parents=True)
        (base/"utrecht"/self.key).write_bytes(self.before);(base/"utrecht/net.bin").write_bytes(self.net);(base/"utrecht/wegdek.bin").write_bytes(self.weg)
        (base/"net.bin").write_bytes(b"andere stad");self.disk.path("/httpdocs/versie.json").write_bytes(b"site")
        self.marker=self.disk.path(p.DOEL+"/"+p.markerpad("utrecht"))
        self.dest=self.disk.path(p.DOEL+"/"+p.assetpad("utrecht",self.key,self.m["marker"]["assets"][self.key]))
    def fetch(self,host,pad,max_,missing=False):
        f=self.disk.path(p.DOEL+"/"+pad)
        try:b=f.read_bytes()
        except FileNotFoundError:
            if missing:return None
            raise
        if len(b)>max_:raise ValueError("HTTP-grootte")
        return b
    def publish(self,*,schrijven=True,rollback=False,guard=lambda:None,fetch=None,deadline=None,sftp=None,m=None):
        p.uitvoeren(sftp or self.disk,self.map,m or self.m,runtime_guard=guard,fetch=fetch or self.fetch,schrijven=schrijven,rollback=rollback,deadline=deadline)
        self.assertEqual(self.disk.path("/httpdocs/versie.json").read_bytes(),b"site")
        self.assertEqual(self.disk.path(p.DOEL+"/net.bin").read_bytes(),b"andere stad")
        self.assertEqual(self.disk.path(p.DOEL+"/utrecht/"+self.key).read_bytes(),self.before)
    def test_changed_actual_runtime_rejected_before_first_write(self):
        data=runtime_fixture()
        runtime,decoder=p.vingerafdruk(lambda host,url,max_,missing=False:data[url])
        self.m["context"].update(runtime_sha256=runtime,uitpak_sha256=k.sha(decoder))
        for naam in ("busgeometrie.js","busmodel.js","live-tekst.js"):
            with self.subTest(naam=naam):
                changed=wijzig_module(data,naam,data[naam]+b"\n// nieuw\n")
                def fetch(host,url,max_,missing=False):
                    if url in changed:return changed[url]
                    return self.fetch(host,url,max_,missing)
                with self.assertRaisesRegex(ValueError,"Live runtime wijkt af"):
                    self.publish(guard=lambda:p.check_live(self.m,fetch),fetch=fetch)
                self.assertEqual(self.disk.writes,[])
                self.assertFalse(self.marker.exists())

    def test_exact_package(self):
        self.assertEqual(k.verifieer(self.map,NAME,self.hash,COMMIT),self.m)
        with self.assertRaises(ValueError):k.verifieer(self.map,NAME,"0"*64,COMMIT)
        with self.assertRaises(ValueError):k.verifieer(self.map,NAME,self.hash,"d"*40)
    def test_unknown_profile(self):
        with self.assertRaises(ValueError):k.profiel("../groningen")
    def test_extra_net(self):
        (self.map/"na/net.bin").write_bytes(b"bad")
        with self.assertRaises(ValueError):k.verifieer(self.map,NAME,self.hash,COMMIT)
    def test_corrupt_candidate(self):
        (self.map/"na"/self.key).write_bytes(b"bad")
        with self.assertRaises(ValueError):k.verifieer(self.map,NAME,self.hash,COMMIT)
    def test_symlink(self):
        f=self.map/"na"/self.key;f.unlink();f.symlink_to(self.map/"voor"/self.key)
        with self.assertRaises(ValueError):k.verifieer(self.map,NAME,self.hash,COMMIT)
    def test_pack_duplicate_member(self):
        q=bytearray(self.before);q[16:20]=q[4:8]
        with self.assertRaises(ValueError):k.leden(q,self.profile["pack"])
    def test_pack_gap_nonzero(self):
        q=bytearray(self.before);struct.pack_into("<I",q,8,4+12*4+1)
        with self.assertRaises(ValueError):k.leden(q,self.profile["pack"])
    def test_other_member_changed(self):
        d=k.leden(self.after,self.profile["pack"]);d[(2,4)]=tile(2,4,b"nieuw")
        candidate=pack(d);pr=copy.deepcopy(self.profile);pr["after_bytes"]=len(candidate);pr["after_members"]=[[i,j,k.sha(x)] for (i,j),x in d.items()]
        with self.assertRaises(ValueError):k.controleer_pack(pr,self.before,candidate)
    def test_texture_geom_changed(self):
        d=k.leden(self.after,self.profile["pack"]);d[(3,5)]=tile(3,5,b"nieuw",mesh=True)
        candidate=pack(d);pr=copy.deepcopy(self.profile);pr["after_bytes"]=len(candidate);pr["after_members"]=[[i,j,k.sha(x)] for (i,j),x in d.items()]
        with self.assertRaises(ValueError):k.controleer_pack(pr,self.before,candidate)
    def test_mesh_real_decoder(self):
        pr,key,b0,b1=fixture(MESH,"mesh")
        # Actual source decoder from the repository, passed by explicit path.
        decoder=k.HERE.parents[2]/"site/voorrang-in-de-stad/uitpak.js"
        k.controleer_pack(pr,b0,b1,decoder)
        d=k.leden(b1,pr["pack"]);d[(5,7)]=tile(5,7,mesh=True,change=True,bad=True)
        b2=pack(d);pr["after_bytes"]=len(b2);pr["after_members"]=[[i,j,k.sha(x)] for (i,j),x in d.items()]
        with self.assertRaises(subprocess.CalledProcessError):k.controleer_pack(pr,b0,b2,decoder)
    def test_marker_invalid(self):
        m=copy.deepcopy(self.m["marker"]);m["assets"]["net.bin"]={"release_id":"a"*64,"sha256":"b"*64,"bytes":1}
        with self.assertRaises(ValueError):k.validate_marker(m,"utrecht")
        m=copy.deepcopy(self.m["marker"]);m["assets"][self.key]["release_id"]="../x"
        with self.assertRaises(ValueError):k.validate_marker(m,"utrecht")
    def test_marker_basis_hashes(self):
        m=copy.deepcopy(self.m["marker"]);m["basis_net_sha256"]=None
        with self.assertRaises(ValueError):k.validate_marker(m,"utrecht")
    def test_reject_duplicate_json(self):
        with self.assertRaises(ValueError):k.lees(b'{"a":1,"a":2}')
    def test_zip_correct(self):
        z=self.root/"artefact.zip"
        with zipfile.ZipFile(z,"w") as a:
            for f in self.map.rglob("*"):
                if f.is_file():a.write(f,f.relative_to(self.map).as_posix())
        dest=self.root/"unzip";k.uitpakken(z,dest,NAME);self.assertEqual(k.verifieer(dest,NAME,self.hash,COMMIT),self.m)
    def test_zip_traversal(self):
        z=self.root/"artefact.zip"
        with zipfile.ZipFile(z,"w") as a:a.writestr("../index.html","bad")
        with self.assertRaises(ValueError):k.uitpakken(z,self.root/"unzip",NAME)
        self.assertFalse((self.root/"index.html").exists())
    def test_zip_duplicate(self):
        z=self.root/"artefact.zip"
        import warnings
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            with zipfile.ZipFile(z,"w") as a:a.writestr("manifest.json","a");a.writestr("manifest.json","b")
        with self.assertRaises(ValueError):k.uitpakken(z,self.root/"unzip",NAME)
    def test_zip_symlink(self):
        z=self.root/"artefact.zip";i=zipfile.ZipInfo("manifest.json");i.external_attr=(stat.S_IFLNK|0o777)<<16
        with zipfile.ZipFile(z,"w") as a:a.writestr(i,"bad")
        with self.assertRaises(ValueError):k.uitpakken(z,self.root/"unzip",NAME)
    def test_readonly(self):
        self.publish(schrijven=False);self.assertEqual(self.disk.writes,[]);self.assertFalse(self.marker.exists())
    def test_marker_last_and_idempotent(self):
        self.publish();self.assertEqual(self.disk.writes,[p.DOEL+"/"+p.assetpad("utrecht",self.key,self.m["marker"]["assets"][self.key]),p.DOEL+"/"+p.markerpad("utrecht")])
        self.assertEqual(self.marker.read_bytes(),k.canonical(self.m["marker"]));self.assertEqual(self.dest.read_bytes(),self.after)
        self.disk.writes.clear();self.publish();self.assertEqual(self.disk.writes,[])
    def test_interrupted_before_marker(self):
        self.disk.fail_at=1
        with self.assertRaises(ConnectionResetError):self.publish()
        self.assertFalse(self.marker.exists());self.assertEqual(self.dest.read_bytes(),self.after)
        self.disk.fail_at=None;self.disk.writes.clear();self.publish()
        self.assertEqual(self.disk.writes,[p.DOEL+"/"+p.markerpad("utrecht")])
    def test_unknown_existing_bytes(self):
        self.dest.parent.mkdir(parents=True);self.dest.write_bytes(b"bad")
        with self.assertRaises(ValueError):self.publish()
        self.assertEqual(self.disk.writes,[])
    def test_unknown_marker(self):
        self.marker.parent.mkdir(parents=True);self.marker.write_bytes(k.canonical(k.basismarker("utrecht",None)))
        with self.assertRaises(ValueError):self.publish()
        self.assertEqual(self.disk.writes,[])
    def test_sftp_http_difference(self):
        def fake(host,pad,max_,missing=False):
            if host==p.WWW and pad=="utrecht/net.bin":return b"bad"
            return self.fetch(host,pad,max_,missing)
        with self.assertRaises(ValueError):self.publish(fetch=fake)
        self.assertEqual(self.disk.writes,[])
    def test_http_failure_after_asset_before_marker(self):
        def fake(host,pad,max_,missing=False):
            if pad.endswith(self.key) and pad.startswith("scenery/") and self.dest.exists():raise ValueError("HTTP 403")
            return self.fetch(host,pad,max_,missing)
        with self.assertRaises(ValueError):self.publish(fetch=fake)
        self.assertFalse(self.marker.exists())
    def test_runtime_changes(self):
        g=Mock(side_effect=[None,ValueError("runtime nieuw")])
        with self.assertRaises(ValueError):self.publish(guard=g)
        self.assertEqual(self.disk.writes,[])
    def test_marker_parent_cas(self):
        calls=[0]
        def guard():
            calls[0]+=1
            if calls[0]==3:
                self.marker.parent.mkdir(parents=True,exist_ok=True)
                self.marker.write_bytes(k.canonical(k.basismarker("utrecht",None)))
        with self.assertRaises(ValueError):self.publish(guard=guard)
        self.assertEqual(self.marker.read_bytes(),k.canonical(k.basismarker("utrecht",None)))
    def test_rollback_no_delete(self):
        self.publish();self.disk.writes.clear();self.publish(rollback=True)
        self.assertEqual(self.disk.writes,[p.DOEL+"/"+p.markerpad("utrecht")]);self.assertEqual(self.marker.read_bytes(),k.canonical(self.m["rollback"]));self.assertTrue(self.dest.exists())
        self.disk.writes.clear();self.publish(rollback=True);self.assertEqual(self.disk.writes,[])
        with self.assertRaises(ValueError):self.publish() # original absent parent is no longer live
    def test_rollback_previous_active_parent(self):
        self.publish();old=self.marker.read_bytes()
        (self.map/k.PARENT).write_bytes(old);(self.map/k.MANIFEST).unlink()
        m2=k.maak_manifest(self.map,NAME,"e"*40)
        self.disk.writes.clear();self.publish(m=m2);self.assertEqual(self.marker.read_bytes(),k.canonical(m2["marker"]))
        self.publish(m=m2,rollback=True);self.assertEqual(self.marker.read_bytes(),old);self.assertTrue(self.dest.exists())
    def test_deadline(self):
        with self.assertRaises(ValueError):self.publish(deadline=0)
        self.assertEqual(self.disk.writes,[])
    def test_remote_symlink(self):
        self.marker.parent.parent.mkdir(parents=True);self.marker.parent.symlink_to(self.root)
        with self.assertRaises(ValueError):self.publish()
        self.assertEqual(self.disk.writes,[])
    def test_vrijgave_disabled(self):
        orig=self.orig
        self.assertIsNone(orig["vrijgave"])
        with self.assertRaises(ValueError):p.vrijgave(NAME,"a"*64,"1","2","c"*64,"d"*64,"b"*64)
    def test_vrijgave_exact_positive_and_negative(self):
        # Alleen een synthetische, afzonderlijk gemockte profielvrijgave.
        review=dict(schema="oefenlab-scenery-review-v1",profiel=NAME,manifest_sha256=self.hash,runtime_sha256=self.context["runtime_sha256"],
            basis_net_sha256=self.context["basis_net_sha256"],basis_wegdek_sha256=self.context["basis_wegdek_sha256"],review_commit=COMMIT,
            checks={i:True for i in p.CHECKS},beelden={w:[dict(voor_sha256="a"*64,na_sha256="b"*64,camera_sha256=k.sha((w+str(i)).encode())) for i in range(4)] for w in ("390","1280")})
        d=self.root/"reviews";d.mkdir();f=d/(NAME+".json");f.write_bytes(k.canonical(review))
        h=k.sha(f.read_bytes());vrij=dict(bouwrun="14",artifact_id="15",zip_sha256="d"*64,manifest_sha256=self.hash,review_sha256=h,runtime_sha256=self.context["runtime_sha256"])
        with patch.object(p,"HERE",self.root):
            self.profile["vrijgave"]=vrij
            self.assertEqual(p.vrijgave(NAME,self.hash,"14","15","d"*64,h,self.context["runtime_sha256"]),review)
            req=dict(actie="publiceren",profiel=NAME,**vrij,bevestig="PUBLICEREN_SCENERY")
            self.assertEqual(v.controleer(req,dispatch=True)["actie"],"publiceren")
            with self.assertRaises(ValueError):v.controleer(dict(req,review_sha256="f"*64),dispatch=True)
            with self.assertRaises(ValueError):p.vrijgave(NAME,self.hash,"14","16","d"*64,h,self.context["runtime_sha256"])
            review["checks"]["oude_runtime_legacy"]=False;f.write_bytes(k.canonical(review));h2=k.sha(f.read_bytes());vrij["review_sha256"]=h2
            with self.assertRaises(ValueError):p.vrijgave(NAME,self.hash,"14","15","d"*64,h2,self.context["runtime_sha256"])
    def test_groningen_two_immutable_assets(self):
        name="magnusstraat-v3-groningen";pr=copy.deepcopy(k.PROFIELEN[name]);x,y=229530-233500,583575-582500
        old=[{"naam":"oud"}];new=old.copy()
        for i in range(7):
            group=dict(naam="test-"+str(i),x=x,y=y,z=0,r=50,weg=[],d={"dakfoto" if i<4 else "grasdetail":dict(p=[0,0,0,100,0,0,0,100,0],c=[0],k=["#aaa"])})
            if i<4:group.update(dakAlleen=True,foto=dict(pad="gebouwen/magnusstraat-dakatlas.webp",bbox=[229510-233500,583555-582500,229655-233500,583675-582500],bron="PDOK CC BY 4.0"))
            new.append(group)
        before=gzip.compress(k.canonical(old),mtime=0);after=gzip.compress(k.canonical(new),mtime=0);atlas=webp(b"test")
        ak="gebouwen/magnusstraat-dakatlas.webp";pr.update(before={"gebouwen.bin":k.sha(before)},after={"gebouwen.bin":k.sha(after),ak:k.sha(atlas)},groups=7,triangles=7,atlas_bytes=len(atlas),supporting={})
        with patch.dict(k.PROFIELEN,{name:pr}):
            d=self.root/"g";(d/"voor").mkdir(parents=True);(d/"na/gebouwen").mkdir(parents=True);(d/"voor/gebouwen.bin").write_bytes(before);(d/"na/gebouwen.bin").write_bytes(after);(d/"na"/ak).write_bytes(atlas)
            c=dict(self.context,basis_net_sha256=k.sha(b"g-net"),basis_wegdek_sha256=k.sha(b"g-weg"));(d/k.CONTEXT).write_bytes(k.canonical(c));m=k.maak_manifest(d,name,COMMIT)
            base=self.disk.path(p.DOEL);(base/"gebouwen.bin").write_bytes(before);(base/"net.bin").write_bytes(b"g-net");(base/"wegdek.bin").write_bytes(b"g-weg")
            p.uitvoeren(self.disk,d,m,runtime_guard=lambda:None,fetch=self.fetch,schrijven=True)
            self.assertEqual(len(self.disk.writes),3);self.assertEqual(self.disk.writes[-1],p.DOEL+"/"+p.markerpad("groningen"))
            self.assertEqual((base/"gebouwen.bin").read_bytes(),before)
            for key,info in m["marker"]["assets"].items():self.assertEqual(k.sha(self.disk.path(p.DOEL+"/"+p.assetpad("groningen",key,info)).read_bytes()),info["sha256"])
    def test_dam_and_zilveren_two_orders_and_exact_rollback(self):
        old=[{"naam":f"gebouw{i}"} for i in range(36)]+[dict(naam="Koninklijk Paleis",x=-63,y=419,weg=[[]])]
        b0=gzip.compress(k.canonical(old),mtime=0);b1=gzip.compress(k.canonical(old[:-1]),mtime=0)
        dam=copy.deepcopy(k.PROFIELEN[k.DAM_PROFILE]);dam.update(before={"gebouwen.bin":k.sha(b0)},after={"gebouwen.bin":k.sha(b1)},before_bytes=len(b0),after_bytes=len(b1),supporting={})
        mp,mkey,m0,m1=fixture(MESH,"mesh")
        with patch.dict(k.PROFIELEN,{k.DAM_PROFILE:dam,MESH:mp}),patch.object(k,"DAM_BASIS",(k.sha(self.net),k.sha(self.weg))),patch.dict(k.DAM_ASSETS,{"gebouwen.bin":(k.sha(b1),len(b1)),mkey:(k.sha(m1),len(m1))}):
            for order in ((MESH,k.DAM_PROFILE),(k.DAM_PROFILE,MESH)):
                disk=Disk(self.root/("remote-"+order[0]));base=disk.path(p.DOEL);(base/"amsterdam/kaart").mkdir(parents=True)
                def fetch(host,pad,max_,missing=False):
                    f=disk.path(p.DOEL+"/"+pad)
                    if missing and not f.exists():return None
                    b=f.read_bytes();self.assertLessEqual(len(b),max_);return b
                marker=base/p.markerpad("amsterdam")
                for key,data in {"net.bin":self.net,"wegdek.bin":self.weg,"gebouwen.bin":b0,mkey:m0}.items():(base/"amsterdam"/key).write_bytes(data)
                parent=None
                for j,name in enumerate(order):
                    d=self.root/(order[0]+"-"+str(j));key,voor,na=(mkey,m0,m1) if name==MESH else ("gebouwen.bin",b0,b1)
                    for sub,data in (("voor",voor),("na",na)):
                        f=d/sub/key;f.parent.mkdir(parents=True);f.write_bytes(data)
                    decoder=k.HERE.parents[2]/"site/voorrang-in-de-stad/uitpak.js"
                    context=dict(self.context,uitpak_sha256=k.sha(decoder.read_bytes()))
                    (d/k.CONTEXT).write_bytes(k.canonical(context))
                    if parent:(d/k.PARENT).write_bytes(parent)
                    m=k.maak_manifest(d,name,COMMIT,decoder)
                    if j:
                        oldm=k.lees_marker(parent,"amsterdam");oldkey=next(iter(oldm["assets"]))
                        self.assertEqual(m["marker"]["assets"][oldkey],oldm["assets"][oldkey])
                        self.assertEqual(m["marker"]["compat"],k.DAM_COMPAT)
                        self.assertEqual(len(m["marker"]["assets"]),2)
                    disk.writes.clear();p.uitvoeren(disk,d,m,runtime_guard=lambda:None,fetch=fetch,schrijven=True)
                    self.assertEqual(len(disk.writes),2);self.assertEqual(disk.writes[-1],p.DOEL+"/"+p.markerpad("amsterdam"))
                    self.assertEqual((base/"amsterdam/gebouwen.bin").read_bytes(),b0)
                    self.assertEqual((base/"amsterdam"/mkey).read_bytes(),m0)
                    if j:
                        p.uitvoeren(disk,d,m,runtime_guard=lambda:None,fetch=fetch,schrijven=True,rollback=True)
                        self.assertEqual(marker.read_bytes(),parent)
                        self.assertEqual(len(disk.writes),3)
                    parent=marker.read_bytes()
    def test_artifact_origin(self):
        run=dict(id=14,event="workflow_dispatch",head_branch="main",path=a.WORKFLOW,status="completed",conclusion="success",head_repository={"full_name":a.REPO},head_sha=COMMIT)
        jobs={"jobs":[dict(name="bouwen",conclusion="success"),dict(name="publiceren",conclusion="skipped")]}
        items={"artifacts":[dict(name=f"scenery-{NAME}-14",expired=False,id=15)]}
        self.assertEqual(a.selecteer(run,jobs,items,"14","15",NAME),COMMIT)
        for key,value in (("head_branch","fork"),("path","ander"),("conclusion","failure")):
            with self.assertRaises(ValueError):a.selecteer(dict(run,**{key:value}),jobs,items,"14","15",NAME)
        with self.assertRaises(ValueError):a.selecteer(run,{"jobs":[dict(name="publiceren",conclusion="success")]},items,"14","15",NAME)
        with self.assertRaises(ValueError):a.selecteer(run,jobs,items,"14","16",NAME)
    def test_request(self):
        base=dict(schema=v.SCHEMA,verzoek_id="test-id-001",actie="bouwen",profiel=NAME)
        self.assertEqual(v.controleer(base)["actie"],"bouwen")
        with self.assertRaises(ValueError):v.controleer(dict(base,bevestig="PUBLICEREN_SCENERY"))
        rd=dict(base,actie="controleren",bouwrun="14",artifact_id="15",zip_sha256="a"*64,manifest_sha256="b"*64,runtime_sha256="c"*64,review_sha256="",bevestig="")
        self.assertEqual(v.controleer(rd)["actie"],"controleren")
        with self.assertRaises(ValueError):v.controleer(dict(rd,bouwrun="14\necho"))
        with self.assertRaises(ValueError):v.controleer(dict(rd,actie="publiceren",review_sha256="d"*64,bevestig="PUBLICEREN_SCENERY"))
        self.assertEqual(v.controleer(dict(actie="bouwen",profiel=NAME),dispatch=True)["actie"],"bouwen")
    def test_zuivere_push(self):
        head="1"*40;before="2"*40
        event=dict(after=head,before=before,ref="refs/heads/main")
        base=dict(schema=v.SCHEMA,verzoek_id="test-id-001",actie="bouwen",profiel=NAME)
        state={"diff":v.PAD,"entry":"100644","old":"test-id-000"}
        def git(*args):
            if args[0]=="rev-parse":return head.encode()
            if args[0]=="diff":return state["diff"].encode()
            if args[0]=="ls-tree":return f'{state["entry"]} blob {"0"*40}\t{v.PAD}\n'.encode()
            if args[0]=="show":return k.canonical(base if args[1].startswith(head) else dict(base,verzoek_id=state["old"]))
            raise AssertionError(args)
        self.assertEqual(v.push(event,head,git)["actie"],"bouwen")
        state["diff"]=v.PAD+"\nsite/index.html"
        with self.assertRaises(ValueError):v.push(event,head,git)
        state["diff"]=v.PAD;state["entry"]="120000"
        with self.assertRaises(ValueError):v.push(event,head,git)
        state["entry"]="100644";state["old"]=base["verzoek_id"]
        with self.assertRaises(ValueError):v.push(event,head,git)
    @unittest.skipUnless(importlib.util.find_spec("paramiko"),"Paramiko vereist voor socketpair")
    def test_echte_sftp(self):
        import paramiko
        disk=self.disk
        class Interface(paramiko.SFTPServerInterface):
            def lstat(self,path):
                try:return paramiko.SFTPAttributes.from_stat(disk.lstat(path))
                except OSError as e:return paramiko.SFTPServer.convert_errno(e.errno)
            stat=lstat
            def mkdir(self,path,attr):
                disk.mkdir(path,attr.st_mode);return paramiko.SFTP_OK
            def chattr(self,path,attr):
                disk.chmod(path,attr.st_mode);return paramiko.SFTP_OK
            def open(self,path,flags,attr):
                try:
                    fd=os.open(disk.path(path),flags,0o600);f=os.fdopen(fd,"wb" if flags&os.O_WRONLY else "rb");h=paramiko.SFTPHandle(flags);h.readfile=h.writefile=f;return h
                except OSError as e:return paramiko.SFTPServer.convert_errno(e.errno)
            def posix_rename(self,src,dst):
                disk.posix_rename(src,dst);return paramiko.SFTP_OK
        class Auth(paramiko.ServerInterface):
            def check_auth_none(self,username):return paramiko.AUTH_SUCCESSFUL
            def check_channel_request(self,kind,chanid):return paramiko.OPEN_SUCCEEDED
        x,y=socket.socketpair();server=paramiko.Transport(x);client=paramiko.Transport(y)
        server.add_server_key(paramiko.RSAKey.generate(1024));server.set_subsystem_handler("sftp",paramiko.SFTPServer,Interface)
        try:
            server.start_server(event=threading.Event(),server=Auth());client.start_client(timeout=5);client.auth_none("local-test")
            with paramiko.SFTPClient.from_transport(client) as sftp:
                self.publish(sftp=sftp);self.assertEqual(self.marker.read_bytes(),k.canonical(self.m["marker"]));self.publish(sftp=sftp,rollback=True)
                self.assertEqual(self.marker.read_bytes(),k.canonical(self.m["rollback"]))
        finally:client.close();server.close()
class BronbouwV3(unittest.TestCase):
    def setUp(self):
        t=tempfile.TemporaryDirectory();self.addCleanup(t.cleanup);self.root=Path(t.name)
        self.out=self.root/"out";self.out.mkdir();self.report=self.root/"report.json"
        self.data={"gebouwen.bin":b"gebouwen","gebouwen/magnusstraat-dakatlas.webp":b"atlas"}
        self.expected={key:k.sha(data) for key,data in self.data.items()}
        for key,data in self.data.items():
            f=self.out/key;f.parent.mkdir(exist_ok=True,parents=True);f.write_bytes(data)
        self.proof=dict(schema="magnusstraat-v3-source-build-proof-v1",status="PASS",output_files={key:dict(bytes=len(data),sha256=k.sha(data)) for key,data in self.data.items()})
        self.report.write_bytes(k.canonical(self.proof))
    def test_hash_locked_v3_only(self):
        (self.root/"requirements.txt").touch()
        with self.assertRaises(ValueError):bron.dependencies(self.root,"buildings")
        (self.root/"requirements-v3.lock").touch()
        self.assertIn("--require-hashes",bron.dependencies(self.root,"buildings"))
        self.assertIn("--only-binary=:all:",bron.dependencies(self.root,"buildings"))
        self.assertNotIn("--require-hashes",bron.dependencies(self.root,"mesh"))
        self.assertEqual(bron.dependencies(self.root,"buildings")[-1],self.root/"requirements-v3.lock")
    def test_exact_v3_proof(self):
        self.assertEqual(bron.v3_output(self.out,self.report,self.expected),self.data)
    def test_v3_failed_or_different_proof(self):
        for bad in (dict(self.proof,status="FAIL"),dict(self.proof,schema="v0"),dict(self.proof,output_files={}),dict(self.proof,output_files={"gebouwen.bin":self.proof["output_files"]["gebouwen.bin"],"gebouw":{}})):
            self.report.write_bytes(k.canonical(bad))
            with self.assertRaises(ValueError):bron.v3_output(self.out,self.report,self.expected)
        for key,value in (("bytes",True),("bytes",999),("sha256","0"*64),("extra","bad")):
            bad=copy.deepcopy(self.proof);bad["output_files"]["gebouwen.bin"][key]=value;self.report.write_bytes(k.canonical(bad))
            with self.assertRaises(ValueError):bron.v3_output(self.out,self.report,self.expected)
    def test_v3_missing_or_modified(self):
        self.report.unlink()
        with self.assertRaises(ValueError):bron.v3_output(self.out,self.report,self.expected)
        self.report.write_bytes(k.canonical(self.proof))
        (self.out/"gebouwen.bin").write_bytes(b"other")
        with self.assertRaises(ValueError):bron.v3_output(self.out,self.report,self.expected)
        (self.out/"gebouwen.bin").write_bytes(self.data["gebouwen.bin"]);(self.out/"extra").touch()
        with self.assertRaises(ValueError):bron.v3_output(self.out,self.report,self.expected)
if __name__=="__main__":unittest.main(verbosity=2)
