#!/usr/bin/env python3
"""Lokale tests van de exacte update- en herstelvolgorde; geen online verbinding."""
import json
import os
import tempfile
import unittest
import zipfile
import importlib.util
from pathlib import Path
from unittest.mock import Mock, patch
from patchpakket import STAD, VOOR, LEDEN, MARKER, sha, uitpakken, bron_check
import publiceer_stad as p
import verzoek as v

spec=importlib.util.spec_from_file_location("patch_artifact",Path(__file__).with_name("artifact.py"))
a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a)


class Disk:
    def __init__(self,root):
        self.root=root;self.writes=[];self.fail=None
    def path(self,rel):return self.root/rel.lstrip("/")
    def lstat(self,rel):return self.path(rel).lstat()
    def open(self,rel,mode):
        if mode=="wx" and self.fail=="write":raise ConnectionResetError("test")
        return self.path(rel).open("xb" if mode=="wx" else mode)
    def chmod(self,rel,mode):self.path(rel).chmod(mode)
    def posix_rename(self,src,dst):
        self.writes.append(dst);os.replace(self.path(src),self.path(dst))


class Test(unittest.TestCase):
    def setUp(self):
        t=tempfile.TemporaryDirectory();self.addCleanup(t.cleanup)
        self.root=Path(t.name);self.map=self.root/"pakket"
        self.disk=Disk(self.root/"host")
        (self.disk.path(p.DOEL)/"kaart").mkdir(parents=True)
        self.site=self.disk.path("/httpdocs/versie.json");self.site.write_bytes(b"niet wijzigen")
        self.onbekend=self.disk.path(p.DOEL+"/live.php");self.onbekend.write_bytes(b"laten staan")
        self.m=dict(stad=STAD,volgorde=list(VOOR),rollback_volgorde=["net.bin",*LEDEN],bestanden={})
        for kant in ("voor","na"):(self.map/kant/"kaart").mkdir(parents=True)
        for rel,h in VOOR.items():
            oud=("voor"+rel).encode() if h else None
            nieuw=("na"+rel).encode()
            if oud is not None:
                (self.map/"voor"/rel).write_bytes(oud);self.disk.path(p.DOEL+"/"+rel).write_bytes(oud)
            (self.map/"na"/rel).write_bytes(nieuw)
            self.m["bestanden"][rel]=dict(voor_sha256=sha(oud) if oud else None,na_sha256=sha(nieuw))
    def fetch(self,rel):
        f=self.disk.path(p.DOEL+"/"+rel)
        return f.read_bytes() if f.is_file() else None
    def run_patch(self,rollback=False,schrijven=True,guard=lambda:None,fetch=None):
        p.uitvoeren(self.disk,self.map,self.m,runtime_guard=guard,rollback=rollback,schrijven=schrijven,fetch=fetch or self.fetch)
        self.assertEqual(self.site.read_bytes(),b"niet wijzigen");self.assertEqual(self.onbekend.read_bytes(),b"laten staan")
    def test_forward_exact_volgorde_en_repeat(self):
        self.run_patch()
        self.assertEqual(self.disk.writes,[p.DOEL+"/"+rel for rel in VOOR])
        self.assertEqual(self.disk.writes[-1],p.DOEL+"/net.bin")
        self.disk.writes.clear();self.run_patch();self.assertEqual(self.disk.writes,[])
    def test_rollback_net_eerst_en_geen_delete(self):
        self.run_patch();self.disk.writes.clear()
        self.run_patch(rollback=True)
        self.assertEqual(self.disk.writes[0],p.DOEL+"/net.bin")
        for rel,h in VOOR.items():
            if h:self.assertEqual(self.fetch(rel),(self.map/"voor"/rel).read_bytes())
            else:self.assertEqual(self.fetch(rel),(self.map/"na"/rel).read_bytes())
        self.run_patch() # Hervatten na rollback, losse nieuwe bundel overslaan.
    def test_onbekende_voorhash_blokkeert_alle_writes(self):
        self.disk.path(p.DOEL+"/net.bin").write_bytes(b"andere update")
        with self.assertRaises(ValueError):self.run_patch()
        self.assertEqual(self.disk.writes,[])
    def test_runtimewijziging_voor_net_blokkeert_net(self):
        def guard():
            if len(self.disk.writes)==3:raise ValueError("runtime gewijzigd")
        with self.assertRaises(ValueError):self.run_patch(guard=guard)
        self.assertEqual(self.fetch("net.bin"),(self.map/"voor/net.bin").read_bytes())
        self.disk.writes.clear();self.run_patch()
        self.assertEqual(self.disk.writes,[p.DOEL+"/net.bin"])
    def test_http_sftp_ongelijk_blokkeert(self):
        def fetch(rel):return b"cache fout" if rel=="net.bin" else self.fetch(rel)
        with self.assertRaises(ValueError):self.run_patch(fetch=fetch)
        self.assertEqual(self.disk.writes,[])
    def test_onderbreking_herstelbaar(self):
        self.disk.fail="write"
        with self.assertRaises(ConnectionResetError):self.run_patch()
        self.assertEqual(self.fetch("net.bin"),(self.map/"voor/net.bin").read_bytes())
        self.disk.fail=None;self.run_patch()
    def test_nieuw_net_met_oude_bundels_geweigerd(self):
        self.disk.path(p.DOEL+"/net.bin").write_bytes((self.map/"na/net.bin").read_bytes())
        with self.assertRaises(ValueError):self.run_patch()
        self.assertEqual(self.disk.writes,[])
        self.run_patch(rollback=True)
    def test_remote_link_geweigerd(self):
        f=self.disk.path(p.DOEL+"/net.bin");f.unlink();f.symlink_to(self.site)
        with self.assertRaises(ValueError):self.run_patch()
        self.assertEqual(self.disk.writes,[])
    def test_dryrun_geen_writes(self):
        self.run_patch(schrijven=False)
        self.assertEqual(self.disk.writes,[])
    def test_runtime_fingerprint(self):
        data={naam:b"basis" for naam in p.RUNTIME}
        data["verkeer.js"]=b"fietsAfstand"
        def f(naam,max_):return data[naam]
        oud=p.runtime_hash(f);data["app.js"]=b"anders"
        self.assertNotEqual(p.runtime_hash(f),oud)
        data["verkeer.js"]=b"geen ondersteuning"
        with self.assertRaises(ValueError):p.runtime_hash(f)
    def test_unknown_source_en_malicious_zip(self):
        with self.assertRaises(ValueError):bron_check("net.bin",b"anders")
        z=self.root/"malicious.zip"
        with zipfile.ZipFile(z,"w") as a:a.writestr("../net.bin","fout")
        with self.assertRaises(ValueError):uitpakken(z,self.root/"uit")
    def test_gitops_stad_en_herstelbevestiging(self):
        basis=dict(schema=v.SCHEMA["stad"],verzoek_id="2026-12-29-stad-001",actie="bouwen",stad="groningen")
        self.assertEqual(v.controleer(basis,"stad")["actie"],"bouwen")
        herstel=dict(basis,actie="herstellen",patch_sha256="a"*64,runtime_sha256="b"*64,
                     bouwrun="15",bevestig="HERSTEL_STADSPATCH")
        self.assertEqual(v.controleer(herstel,"stad")["actie"],"herstellen")
        with self.assertRaises(ValueError):v.controleer(dict(herstel,bevestig="PUBLICEREN_STADSPATCH"),"stad")
        with self.assertRaises(ValueError):v.controleer(dict(herstel,stad="utrecht"),"stad")
        with self.assertRaises(ValueError):v.controleer(dict(herstel,path="/httpdocs"),"stad")
    def test_artifact_herkomst(self):
        run=dict(id=14,event="workflow_dispatch",head_branch="main",path=a.WORKFLOW,
                 status="completed",conclusion="success",head_repository={"full_name":a.REPO},head_sha="b"*40)
        lijst={"artifacts":[dict(name="stadspatch-groningen-14",expired=False,id=15)]}
        self.assertEqual(a.selecteer(run,lijst,"14"),(15,"b"*40))
        self.assertEqual(a.selecteer(dict(run,event="push"),lijst,"14"),(15,"b"*40))
        with self.assertRaises(ValueError):a.selecteer(dict(run,path="ander"),lijst,"14")


if __name__=="__main__":unittest.main()
