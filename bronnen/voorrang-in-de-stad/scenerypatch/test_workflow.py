#!/usr/bin/env python3
"""Actuele YAML/CLI-regressies voor scène; parse-only, geen netwerk/SSH."""
import argparse,re,runpy,shlex,sys,unittest
from pathlib import Path
from unittest.mock import patch
import yaml
from scenerypakket import HERE,PROFIELEN
ROOT=HERE.parents[2]
class Parsed(Exception):pass
class Workflow(unittest.TestCase):
    def setUp(self):
        self.w=yaml.load((ROOT/".github/workflows/kaart-scenery.yml").read_text(),Loader=yaml.BaseLoader)
        self.jobs=self.w["jobs"]
    def test_exact_triggers(self):
        self.assertEqual(set(self.w["on"]),{"push","workflow_dispatch"})
        self.assertEqual(self.w["on"]["push"],{"branches":["main"],"paths":["bronnen/voorrang-in-de-stad/scenerypatch/verzoek.json"]})
        self.assertEqual(set(self.w["on"]["workflow_dispatch"]["inputs"]["profiel"]["options"]),set(PROFIELEN))
        self.assertEqual(self.w["permissions"],{"contents":"read","actions":"read"})
    def test_common_lock_and_one_writer(self):
        for j in ("bouwen","controleren","publiceren"):
            self.assertEqual(self.jobs[j]["concurrency"],{"group":"mijndomein-handmatig","cancel-in-progress":"false"})
        for j in ("verzoek","bouwen","controleren","geweigerd"):
            self.assertNotIn("secrets.",str(self.jobs[j]));self.assertNotIn("SSH_PRIVATE_KEY",str(self.jobs[j]))
        self.assertIn("PUBLICEREN_SCENERY",self.jobs["publiceren"]["if"])
        self.assertIn("HERSTEL_SCENERY",self.jobs["publiceren"]["if"])
        self.assertIn("vars.SFTP_PUBLICATIE_ACTIEF == 'true'",self.jobs["publiceren"]["if"])
        steps=self.jobs["publiceren"]["steps"];names=[s.get("name","") for s in steps]
        self.assertLess(names.index("Onafhankelijke exacte vrijgave vóór secrets"),names.index("SSH configureren met bestaande vertrouwde hostkey"))
        self.assertLess(names.index("Exact artifact en live runtime onder het schrijverslot verifiëren"),names.index("SSH configureren met bestaande vertrouwde hostkey"))
        self.assertEqual(steps[-1]["if"],"always()")
    def test_real_cli_parse(self):
        # Parse actual workflow command lines. Replace only exact quoted env tokens
        # and shell command-substitution with inert fixtures.
        env={"SCRIPT":str(HERE),"PROFIEL":next(iter(PROFIELEN)),"BOUWRUN":"1","ARTIFACT_ID":"2",
             "ZIP_SHA":"a"*64,"MANIFEST_SHA":"b"*64,"RUNTIME_SHA":"c"*64,"REVIEW_SHA":"d"*64,
             "COMMIT":"e"*40,"BRONCOMMIT":"e"*40,"GITHUB_SHA":"e"*40,"RUNNER_TEMP":"/tmp/scenery-parser-test"}
        original=argparse.ArgumentParser.parse_args
        def parsed(self,*args,**kwargs):
            result=original(self,*args,**kwargs);raise Parsed(result)
        seen=[]
        for job in ("bouwen","controleren","publiceren"):
            for step in self.jobs[job]["steps"]:
                for line in step.get("run","").splitlines():
                    if not any('python "$SCRIPT/'+f+'"' in line for f in ("bouw_bron.py","artifact.py","publiceer_scenery.py")):continue
                    cmd=line.strip()
                    if cmd.startswith("COMMIT=$(python "):cmd=cmd[len("COMMIT=$("):-1]
                    for actie in (("publiceren","herstellen") if '"$ACTIE"' in cmd else ("",)):
                        t=cmd.replace("$ACTIE",actie)
                        for k,value in env.items():t=t.replace("$"+k,value)
                        words=shlex.split(t);assert words[0]=="python";script=words[1]
                        with patch.object(argparse.ArgumentParser,"parse_args",parsed),patch.object(sys,"argv",[script,*words[2:]]):
                            with self.assertRaises(Parsed):runpy.run_path(script,run_name="__main__")
                        seen.append((job,Path(script).name,words[2]))
        self.assertCountEqual(seen,[("bouwen","bouw_bron.py",env["PROFIEL"]),("controleren","artifact.py",env["PROFIEL"]),("controleren","publiceer_scenery.py","controleren"),
          ("publiceren","publiceer_scenery.py","vrijgave"),("publiceren","artifact.py",env["PROFIEL"]),("publiceren","publiceer_scenery.py","controleren"),("publiceren","publiceer_scenery.py","publiceren"),("publiceren","publiceer_scenery.py","herstellen")])
if __name__=="__main__":unittest.main(verbosity=2)
