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
