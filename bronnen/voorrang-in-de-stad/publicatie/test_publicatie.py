#!/usr/bin/env python3
"""Regressies voor pakket- en SFTP-grenzen, zonder productieverbinding."""
import gzip
import json
import os
import struct
import socket
import threading
import importlib.util
import tempfile
import unittest
import zipfile
from collections import defaultdict
from pathlib import Path
from unittest.mock import patch, Mock

import kaartpakket as k
import publiceer as p
import artifact as a
import verzoek as v

COMMIT = "a"*40
SLUG = "zuidhorn"


def fixture(root):
    root.mkdir()
    (root/"kaart").mkdir()
    blokken = k.verwachte_blokken(SLUG)
    i,j = min(blokken)
    x,y = i*500-2000+50, j*500-2000+50
    net = {"o": k.NULPUNT,
           "blok": [f"{i}_{j}" for i,j in sorted(blokken)],
           "knopen": [[x,y,"gelijk",0,[[0,0]]], [x+20,y,"gelijk",1,[[0,1]]]],
           "wegen": [{"a":0,"b":1,"p":[x*10,y*10,(x+20)*10,y*10]}],
           "borden":[]}
    def gz_json(f, d):
        (root/f).write_bytes(gzip.compress(k.json_bytes(d), mtime=0))
    gz_json("net.bin", net)
    gz_json("wegdek.bin", None)
    gz_json("gebouwen.bin", [])
    groups = defaultdict(list)
    for i,j in sorted(blokken):
        header = k.json_bytes({"p":2,"subs":[{"c":[i*500-2000+x,j*500-2000+y]}
                                              for x in (125,375) for y in (125,375)]})
        gz = gzip.compress(struct.pack("<I",len(header))+header, mtime=0)
        foto = b"RIFF"+struct.pack("<I",4)+b"WEBP"
        tile = struct.pack("<II",len(gz),len(foto))+gz+foto
        groups[(i//2,j//2)].append((i,j,tile))
    for (i,j), tiles in groups.items():
        h = struct.pack("<I",len(tiles)); b = b""
        for x,y,tile in tiles:
            h += struct.pack("<hhII",x,y,4+12*len(tiles)+len(b),len(tile))
            b += tile+b"\0"*(-len(tile)%4)
        (root/f"kaart/{i}_{j}.bin").write_bytes(h+b)


class Disk:
    """Lokale SFTP-semantieken plus injecteerbare verbindingsfouten."""
    def __init__(self, root):
        self.root = root
        self.writes = []
        self.fail = False
    def path(self, rel):
        return self.root / rel.lstrip("/")
    def lstat(self, rel):
        return self.path(rel).lstat()
    def open(self, rel, mode):
        if mode == "wx" and self.fail:
            raise ConnectionResetError("afgebroken upload")
        return self.path(rel).open("xb" if mode == "wx" else mode)
    def mkdir(self, rel, mode):
        self.path(rel).mkdir(mode=mode)
    def chmod(self, rel, mode):
        self.path(rel).chmod(mode)
    def posix_rename(self, src, dst):
        self.writes.append(dst)
        os.replace(self.path(src),self.path(dst))


class Test(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.root = Path(t.name)
        self.bron = self.root/"uit"
        fixture(self.bron)
        self.pakket = self.root/"pakket"
        self.m, self.sha = k.maak(self.bron, self.pakket, SLUG, COMMIT)
        self.remote = self.root/"remote"
        (self.remote/"httpdocs/voorrang-in-de-stad").mkdir(parents=True)
        self.disk = Disk(self.remote)
        self.doel = self.remote/"httpdocs/voorrang-in-de-stad"/SLUG
        self.marker = self.doel/k.MARKER
        self.versie = self.remote/"httpdocs/versie.json"
        self.versie.write_bytes(b"bestaande site")
        self.onbekend = self.remote/"httpdocs/voorrang-in-de-stad/net.bin"
        self.onbekend.write_bytes(b"bestaand spel")
    def publish(self, guard=lambda: None, schrijven=True):
        p.publiceer_kaart(self.disk,self.pakket,self.m,runtime_guard=guard,schrijven=schrijven)
        self.assertEqual(self.versie.read_bytes(),b"bestaande site")
        self.assertEqual(self.onbekend.read_bytes(),b"bestaand spel")
    def test_pakket_sha_en_commit(self):
        self.assertEqual(k.verifieer(self.pakket, SLUG, self.sha, COMMIT)[0],self.m)
        with self.assertRaises(ValueError):
            k.verifieer(self.pakket, SLUG, "0"*64)
        with self.assertRaises(ValueError):
            k.verifieer(self.pakket, SLUG, self.sha, "b"*40)
    def test_bestand_corrupt(self):
        f = self.pakket/"net.bin"
        data = bytearray(f.read_bytes()); data[-1] ^= 1; f.write_bytes(data)
        with self.assertRaises((ValueError, gzip.BadGzipFile, EOFError)):
            k.verifieer(self.pakket, SLUG, self.sha)
    def test_onverwachte_bestanden_en_symlinks(self):
        f = self.pakket/"index.html"; f.write_bytes(b"niet toegestaan")
        with self.assertRaises(ValueError):
            k.verifieer(self.pakket, SLUG)
        f.unlink()
        (self.pakket/"net.bin").unlink()
        (self.pakket/"net.bin").symlink_to(self.bron/"net.bin")
        with self.assertRaises(ValueError):
            k.verifieer(self.pakket, SLUG)
    def test_blok_ontbreekt(self):
        next((self.pakket/"kaart").iterdir()).unlink()
        with self.assertRaises(ValueError):
            k.verifieer(self.pakket, SLUG)
    def test_regio_declared_but_wrong(self):
        with self.assertRaises(ValueError):
            k.verifieer(self.pakket,"drachten")
    def test_onveilige_zip(self):
        z=self.root/"fout.zip"
        with zipfile.ZipFile(z,"w") as archive:
            archive.writestr("../index.html","fout")
        with self.assertRaises(ValueError):
            k.pak_artifact_uit(z,self.root/"uitgepakt")
        self.assertFalse((self.root/"index.html").exists())
    def test_correcte_zip(self):
        z=self.root/"pakket.zip"
        with zipfile.ZipFile(z,"w") as archive:
            for file in self.pakket.rglob("*"):
                if file.is_file():
                    archive.write(file,file.relative_to(self.pakket))
        uitgepakt=self.root/"uitgepakt"
        k.pak_artifact_uit(z,uitgepakt)
        self.assertEqual(k.verifieer(uitgepakt,SLUG,self.sha)[0],self.m)
    def test_proefrun_schrijft_niets(self):
        self.publish(schrijven=False)
        self.assertFalse(self.doel.exists())
        self.assertEqual(self.disk.writes,[])
    def test_publicatie_en_herhaling(self):
        self.publish()
        self.assertEqual(self.marker.read_bytes(),(self.pakket/k.MARKER).read_bytes())
        self.assertEqual(self.disk.writes[-1],p.DOEL+"/"+SLUG+"/"+k.MARKER)
        for rel, info in self.m["bestanden"].items():
            f=self.doel/self.m["pad"]/rel
            self.assertEqual(k.sha(f.read_bytes()),info["sha256"])
            self.assertEqual(f.stat().st_mode & 0o777,0o644)
        self.disk.writes.clear()
        self.publish()
        self.assertEqual(self.disk.writes,[])
    def test_mislukte_sftp_houdt_marker_achter(self):
        self.disk.fail=True
        with self.assertRaises(ConnectionResetError):
            self.publish()
        self.assertFalse(self.marker.exists())
        self.disk.fail=False
        self.publish()
        self.assertTrue(self.marker.is_file())
    def test_runtime_gewijzigd_voor_marker(self):
        guard=Mock(side_effect=[None,ValueError("runtime nieuw")])
        with self.assertRaises(ValueError):
            self.publish(guard)
        self.assertFalse(self.marker.exists())
        self.disk.writes.clear()
        self.publish()
        self.assertEqual(self.disk.writes,[p.DOEL+"/"+SLUG+"/"+k.MARKER])
    def test_oude_release_en_marker_bewaard_bij_fout(self):
        self.publish()
        oud=self.marker.read_bytes()
        oud_release=self.doel/self.m["pad"]
        nieuw=self.root/"nieuwer"
        # Gzip-mtime wijzigt de bytes zonder geometrie te wijzigen.
        f=self.bron/"net.bin"
        f.write_bytes(gzip.compress(gzip.decompress(f.read_bytes()),mtime=123))
        manifest,_=k.maak(self.bron,nieuw,SLUG,"b"*40)
        self.disk.fail=True
        with self.assertRaises(ConnectionResetError):
            p.publiceer_kaart(self.disk,nieuw,manifest,runtime_guard=lambda:None,schrijven=True)
        self.assertEqual(self.marker.read_bytes(),oud)
        self.assertTrue((oud_release/"net.bin").is_file())
        self.disk.fail=False
        p.publiceer_kaart(self.disk,nieuw,manifest,runtime_guard=lambda:None,schrijven=True)
        self.assertNotEqual(self.marker.read_bytes(),oud)
        self.assertTrue((oud_release/"net.bin").is_file())
    def test_bestaande_release_met_ander_bestand_niet_overschreven(self):
        self.publish()
        f=self.doel/self.m["pad"]/"net.bin"
        data=f.read_bytes(); f.write_bytes(b"!"*len(data)); self.disk.writes.clear()
        with self.assertRaises(ValueError):
            self.publish()
        self.assertEqual(self.disk.writes,[])
    def test_symbolische_remote_map_geweigerd(self):
        self.doel.symlink_to(self.root)
        with self.assertRaises(ValueError):
            self.publish()
        self.assertEqual(self.disk.writes,[])
    def test_remote_marker_link_geweigerd(self):
        self.doel.mkdir()
        self.marker.symlink_to(self.versie)
        with self.assertRaises(ValueError):
            self.publish()
        self.assertEqual(self.disk.writes,[])
    def test_runtime_vingerafdruk_en_protocoleis(self):
        data={naam:b"instructie" for naam in p.RUNTIME}
        data["app.js"]=b"kaart-manifest.json kaart-v2"
        data["kaartcatalogus.js"]=b"zuidhorn drachten"
        def fetch(naam,maximum): return data[naam]
        voor=p.runtime_hash(SLUG,fetch)
        data["beeld.js"]=b"anders"
        self.assertNotEqual(p.runtime_hash(SLUG,fetch),voor)
        data["app.js"]=b"zonder protocol"
        with self.assertRaises(ValueError):
            p.runtime_hash(SLUG,fetch)
    def test_http_fout_voor_marker(self):
        def fout(): raise ValueError("kaartbestand HTTP 403")
        with self.assertRaises(ValueError):
            p.publiceer_kaart(self.disk,self.pakket,self.m,runtime_guard=lambda:None,
                             http_guard=fout,schrijven=True)
        self.assertFalse(self.marker.exists())
        self.publish()
        self.assertTrue(self.marker.is_file())
    def test_zelfde_bytes_andere_commit_deelt_release(self):
        self.publish()
        nieuw=self.root/"zelfde"
        manifest,_=k.maak(self.bron,nieuw,SLUG,"b"*40)
        self.assertEqual(self.m["pad"],manifest["pad"])
        self.disk.writes.clear()
        p.publiceer_kaart(self.disk,nieuw,manifest,runtime_guard=lambda:None,schrijven=True)
        self.assertEqual(self.disk.writes,[p.DOEL+"/"+SLUG+"/"+k.MARKER])
    @unittest.skipUnless(importlib.util.find_spec("paramiko"), "Optionele echte SFTP-protocoltest vereist Paramiko")
    def test_echt_lokaal_sftp_protocol(self):
        import paramiko
        disk=self.disk
        # Zelfde socketpair-proef als de hoofdsite, maar nu echte kaartrelease.
        class Interface(paramiko.SFTPServerInterface):
            def lstat(self,path):
                try:
                    return paramiko.SFTPAttributes.from_stat(disk.lstat(path))
                except OSError as e:
                    return paramiko.SFTPServer.convert_errno(e.errno)
            stat=lstat
            def mkdir(self,path,attr):
                disk.mkdir(path,attr.st_mode)
                return paramiko.SFTP_OK
            def chattr(self,path,attr):
                disk.chmod(path,attr.st_mode)
                return paramiko.SFTP_OK
            def open(self,path,flags,attr):
                try:
                    fd=os.open(disk.path(path),flags,0o600)
                    f=os.fdopen(fd,"wb" if flags & os.O_WRONLY else "rb")
                    handle=paramiko.SFTPHandle(flags)
                    handle.readfile=handle.writefile=f
                    return handle
                except OSError as e:
                    return paramiko.SFTPServer.convert_errno(e.errno)
            def posix_rename(self,src,dst):
                disk.posix_rename(src,dst)
                return paramiko.SFTP_OK
        class Auth(paramiko.ServerInterface):
            def check_auth_none(self,username):
                return paramiko.AUTH_SUCCESSFUL
            def check_channel_request(self,kind,chanid):
                return paramiko.OPEN_SUCCEEDED
        x,y=socket.socketpair()
        server=paramiko.Transport(x)
        client=paramiko.Transport(y)
        server.add_server_key(paramiko.RSAKey.generate(1024))
        server.set_subsystem_handler("sftp",paramiko.SFTPServer,Interface)
        try:
            server.start_server(event=threading.Event(),server=Auth())
            client.start_client(timeout=5)
            client.auth_none("local-test")
            with paramiko.SFTPClient.from_transport(client) as sftp:
                p.publiceer_kaart(sftp,self.pakket,self.m,runtime_guard=lambda:None,schrijven=True)
                self.assertEqual(self.marker.read_bytes(),(self.pakket/k.MARKER).read_bytes())
                disk.writes.clear()
                p.publiceer_kaart(sftp,self.pakket,self.m,runtime_guard=lambda:None,schrijven=True)
                self.assertEqual(disk.writes,[])
            self.assertEqual(self.versie.read_bytes(),b"bestaande site")
        finally:
            client.close()
            server.close()
    def test_zeven_kaarten_en_capabilities(self):
        self.assertEqual(len(k.KAARTEN),7)
        self.assertEqual(set(k.KAARTEN),set(k.NAMEN))
        self.assertFalse(self.m["mogelijkheden"]["varen"])
        self.assertFalse(self.m["mogelijkheden"]["examen"])
        self.assertTrue(self.m["mogelijkheden"]["fiets"])
    def test_gitops_verzoek_strikt_en_dispatch(self):
        basis=dict(schema=v.SCHEMA["kaart"],verzoek_id="2026-12-29-proef-001",actie="bouwen",kaart="zuidhorn")
        self.assertEqual(v.controleer(basis,"kaart")["kaart"],"zuidhorn")
        with self.assertRaises(ValueError):v.controleer(dict(basis,runtime_sha256="b"*64),"kaart")
        wijziging=dict(basis,actie="publiceren",manifest_sha256="a"*64,runtime_sha256="b"*64,
                       bouwrun="15",bevestig="PUBLICEREN_KAART")
        self.assertEqual(v.controleer(wijziging,"kaart")["actie"],"publiceren")
        with self.assertRaises(ValueError):v.controleer(dict(wijziging,bouwrun="15\necho"),"kaart")
        with self.assertRaises(ValueError):v.controleer(dict(wijziging,bevestig=""),"kaart")
        with self.assertRaises(ValueError):v.controleer(dict(wijziging,kaart="../groningen"),"kaart")
        self.assertEqual(v.controleer({"actie":"bouwen","kaart":"drachten","bevestig":""},"kaart",dispatch=True)["kaart"],"drachten")
        with self.assertRaises(ValueError):v.lees('{"actie":"bouwen","actie":"publiceren"}')
    def test_gitops_zuivere_requestpush_en_geen_replay(self):
        before="1"*40;head="2"*40;pad=v.REQUESTS["kaart"]
        event=dict(ref="refs/heads/main",before=before,after=head)
        nieuw=dict(schema=v.SCHEMA["kaart"],verzoek_id="2026-12-29-proef-002",actie="bouwen",kaart="zuidhorn")
        state={"diff":pad,"entry":"100644","oud_id":"2026-12-29-proef-001"}
        def git(*args):
            if args[0]=="rev-parse":return head.encode()
            if args[0]=="diff":return state["diff"].encode()
            if args[0]=="ls-tree":return f'{state["entry"]} blob {"0"*40}\t{pad}\n'.encode()
            if args[0]=="show":
                obj=nieuw if args[1].startswith(head) else dict(nieuw,verzoek_id=state["oud_id"])
                return json.dumps(obj).encode()
            raise AssertionError(args)
        self.assertEqual(v.push_verzoek("kaart",event,head,git)["actie"],"bouwen")
        state["diff"]=pad+"\nsite/index.html"
        with self.assertRaises(ValueError):v.push_verzoek("kaart",event,head,git)
        state["diff"]=pad;state["entry"]="120000"
        with self.assertRaises(ValueError):v.push_verzoek("kaart",event,head,git)
        state["entry"]="100644";state["oud_id"]=nieuw["verzoek_id"]
        with self.assertRaises(ValueError):v.push_verzoek("kaart",event,head,git)
        with self.assertRaises(ValueError):v.push_verzoek("kaart",dict(event,ref="refs/heads/ander"),head,git)
    def test_readonly_batch_en_oude_single_matrix(self):
        basis=dict(schema=v.BATCH_SCHEMA,verzoek_id="2026-12-29-amdn-bouw-001",actie="bouwen",kaarten=["ameland","drachten"])
        output=v.controleer_batch(basis)
        self.assertEqual(json.loads(output["kaarten"]),["ameland","drachten"])
        self.assertEqual(output["actie"],"bouwen")
        self.assertTrue(all(output[k]=="" for k in ("kaart","bouwrun","manifest_sha256","runtime_sha256","bevestig")))
        self.assertEqual(json.loads(v.controleer_batch(dict(basis,kaarten=["ameland"]))["kaarten"]),["ameland"])
        for wijziging in (
                dict(basis,kaarten=[]),dict(basis,kaarten=["ameland","drachten","veluwe"]),
                dict(basis,kaarten=["ameland","ameland"]),dict(basis,kaarten=["onbekend"]),
                dict(basis,kaarten=["ameland\necho"]),dict(basis,kaarten=[{"kaart":"ameland"}]),
                dict(basis,kaarten="ameland"),dict(basis,actie="publiceren"),
                dict(basis,bevestig="PUBLICEREN_KAART"),dict(basis,bouwrun="15"),
                dict(basis,manifest_sha256="a"*64),dict(basis,runtime_sha256="b"*64),
                dict(basis,kaart="zuidhorn"),dict(basis,bbox=[1,2,3,4]),
                dict(basis,verzoek_id="bad\nID"),dict(basis,schema=v.SCHEMA["kaart"])):
            with self.subTest(wijziging=wijziging):
                with self.assertRaises(ValueError):v.controleer_batch(wijziging)
        with self.assertRaises(ValueError):v.controleer(basis,"kaart",dispatch=True)
        oud=v.controleer({"actie":"bouwen","kaart":"zuidhorn"},"kaart",dispatch=True)
        self.assertEqual(json.loads(v.kaartmatrix(oud)["kaarten"]),["zuidhorn"])
        self.assertEqual(v.kaartmatrix(output),output)
        productie=v.controleer(dict(actie="publiceren",kaart="zuidhorn",bouwrun="15",manifest_sha256="a"*64,
                                    runtime_sha256="b"*64,bevestig="PUBLICEREN_KAART"),"kaart",dispatch=True)
        self.assertEqual(json.loads(v.kaartmatrix(productie)["kaarten"]),[])
        self.assertEqual(v.kaartmatrix(productie)["bevestig"],"PUBLICEREN_KAART")

    def test_gitops_batch_alleen_zuiver_eigen_pad(self):
        before="1"*40;head="2"*40;pad=v.BATCH_PAD
        event=dict(ref="refs/heads/main",before=before,after=head)
        nieuw=dict(schema=v.BATCH_SCHEMA,verzoek_id="2026-12-29-amdn-bouw-001",actie="bouwen",kaarten=["ameland","drachten"])
        state={"diff":pad,"entry":"100644","oud_id":None}
        def git(*args):
            if args[0]=="rev-parse":return head.encode()
            if args[0]=="diff":return state["diff"].encode()
            if args[0]=="ls-tree":
                if args[1]==before and state["oud_id"] is None:return b""
                return f'{state["entry"]} blob {"0"*40}\t{pad}\n'.encode()
            if args[0]=="show":
                obj=nieuw if args[1].startswith(head) else dict(nieuw,verzoek_id=state["oud_id"])
                return json.dumps(obj).encode()
            raise AssertionError(args)
        output=v.push_verzoek("kaart",event,head,git)
        self.assertEqual(json.loads(output["kaarten"]),["ameland","drachten"])
        with self.assertRaises(ValueError):v.push_verzoek("stad",event,head,git)
        for diff in (pad+"\nsite/index.html",pad+"\n"+v.REQUESTS["kaart"],pad+"\n"+v.REQUESTS["stad"]):
            state["diff"]=diff
            with self.assertRaises(ValueError):v.push_verzoek("kaart",event,head,git)
        state["diff"]=pad;state["entry"]="120000"
        with self.assertRaises(ValueError):v.push_verzoek("kaart",event,head,git)
        state["entry"]="100644";state["oud_id"]=nieuw["verzoek_id"]
        with self.assertRaises(ValueError):v.push_verzoek("kaart",event,head,git)
        state["oud_id"]="2026-12-29-amdn-bouw-000"
        self.assertEqual(v.push_verzoek("kaart",event,head,git)["actie"],"bouwen")
        with self.assertRaises(ValueError):v.push_verzoek("kaart",dict(event,ref="refs/heads/ander"),head,git)
        with self.assertRaises(ValueError):v.push_verzoek("kaart",dict(event,after="3"*40),head,git)

    def test_artifact_herkomst(self):
        run=dict(id=14,event="workflow_dispatch",head_branch="main",path=a.WORKFLOW,
                 status="completed",conclusion="success",head_repository={"full_name":a.REPO},
                 head_sha=COMMIT)
        lijst={"artifacts":[dict(name="kaart-zuidhorn-14",expired=False,id=15)]}
        self.assertEqual(a.selecteer(run,lijst,"14",SLUG),(15,COMMIT))
        self.assertEqual(a.selecteer(dict(run,event="push"),lijst,"14",SLUG),(15,COMMIT))
        batch_lijst={"artifacts":[dict(name="kaart-ameland-14",expired=False,id=16),dict(name="kaart-drachten-14",expired=False,id=17)]}
        self.assertEqual(a.selecteer(dict(run,event="push"),batch_lijst,"14","ameland"),(16,COMMIT))
        self.assertEqual(a.selecteer(dict(run,event="push"),batch_lijst,"14","drachten"),(17,COMMIT))
        with self.assertRaises(ValueError):a.selecteer(dict(run,event="push",conclusion="failure"),batch_lijst,"14","ameland")
        with self.assertRaises(ValueError):a.selecteer(dict(run,event="push"),batch_lijst,"14","zuidhorn")
        for veld, ander in [("head_branch","ander"),("path","ander"),("conclusion","failure")]:
            with self.assertRaises(ValueError):
                a.selecteer(dict(run,**{veld:ander}),lijst,"14",SLUG)
        with self.assertRaises(ValueError):
            a.selecteer(run,{"artifacts":[]}, "14", SLUG)


if __name__=="__main__":
    unittest.main()
