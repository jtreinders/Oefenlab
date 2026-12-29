#!/usr/bin/env python3
"""Haal alleen het eigen, geslaagde Groningen-patchartifact op."""
import argparse
import json
import os
import re
import subprocess
from pathlib import Path
from patchpakket import eis, HEX, COMMIT, uitpakken, verifieer, STAD

REPO="jtreinders/Oefenlab"
WORKFLOW=".github/workflows/kaart-stadspatch.yml"


def api(pad):
    return json.loads(subprocess.check_output(["gh","api",f"repos/{REPO}/{pad}"]))


def selecteer(run,lijst,run_id):
    eis(run["id"]==int(run_id) and run["event"] in {"workflow_dispatch","push"} and
        run["head_branch"]=="main" and run["path"]==WORKFLOW and
        run["status"]=="completed" and run["conclusion"]=="success" and
        run["head_repository"]["full_name"]==REPO,"Geen geslaagde eigen patch-bouwrun")
    commit=run["head_sha"]
    eis(COMMIT.fullmatch(commit),"Ongeldige broncommit")
    passend=[x for x in lijst["artifacts"] if x["name"]==f"stadspatch-{STAD}-{run_id}" and not x["expired"]]
    eis(len(passend)==1 and type(passend[0]["id"]) is int,"Geen uniek patchartifact")
    return passend[0]["id"],commit


def main():
    p=argparse.ArgumentParser()
    p.add_argument("run_id");p.add_argument("patch_sha");p.add_argument("doel",type=Path)
    a=p.parse_args()
    eis(os.environ.get("GITHUB_REPOSITORY")==REPO,"Verkeerde repository")
    eis(re.fullmatch(r"[1-9][0-9]{0,20}",a.run_id) and HEX.fullmatch(a.patch_sha),"Ongeldige bouwrun/hash")
    id_,commit=selecteer(api("actions/runs/"+a.run_id),api("actions/runs/"+a.run_id+"/artifacts?per_page=100"),a.run_id)
    zip_pad=a.doel.with_suffix(".zip")
    with zip_pad.open("xb") as f:subprocess.run(["gh","api",f"repos/{REPO}/actions/artifacts/{id_}/zip"],stdout=f,check=True)
    uitpakken(zip_pad,a.doel);verifieer(a.doel,a.patch_sha,commit)
    print(commit)


if __name__=="__main__":main()
