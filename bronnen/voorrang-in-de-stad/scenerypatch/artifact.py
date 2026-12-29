#!/usr/bin/env python3
"""Haal uitsluitend een eigen, unieke geslaagde read-only scenery-bouwrun op."""
import argparse,json,os,re,subprocess
from pathlib import Path
from scenerypakket import PROFIELEN, MAX_TOTAL, MANIFEST, sha, hex_, eis, uitpakken

REPO="jtreinders/Oefenlab"
WORKFLOW=".github/workflows/kaart-scenery.yml"
RUN=re.compile(r"[1-9][0-9]{0,20}")
COMMIT=re.compile(r"[0-9a-f]{40}")
def api(pad):return json.loads(subprocess.check_output(["gh","api",f"repos/{REPO}/{pad}"]))
def selecteer(run,jobs,artifacts,run_id,artifact_id,naam):
    eis(naam in PROFIELEN and RUN.fullmatch(run_id) and RUN.fullmatch(artifact_id),"Onjuist artifactverzoek")
    eis(run["id"]==int(run_id) and run["event"] in {"workflow_dispatch","push"} and run["head_branch"]=="main" and run["path"]==WORKFLOW
        and run["status"]=="completed" and run["conclusion"]=="success" and run["head_repository"]["full_name"]==REPO,"Geen geslaagde eigen scenery-bouwrun")
    names=[j for j in jobs["jobs"] if j["name"]=="bouwen" and j["conclusion"]=="success"]
    eis(len(names)==1 and not any(j["name"]=="publiceren" and j["conclusion"] not in ("skipped",None) for j in jobs["jobs"]),"Geen read-only bouwrun")
    passend=[x for x in artifacts["artifacts"] if x["name"]==f"scenery-{naam}-{run_id}" and not x["expired"]]
    eis(len(passend)==1 and passend[0]["id"]==int(artifact_id),"Geen exact uniek artifact")
    commit=run["head_sha"];eis(COMMIT.fullmatch(commit),"Ongeldige broncommit");return commit
def main():
    a=argparse.ArgumentParser();a.add_argument("profiel",choices=PROFIELEN);a.add_argument("bouwrun");a.add_argument("artifact_id");a.add_argument("zip_sha");a.add_argument("manifest_sha");a.add_argument("doel",type=Path);n=a.parse_args()
    eis(os.environ.get("GITHUB_REPOSITORY")==REPO and hex_(n.zip_sha) and hex_(n.manifest_sha),"Ongeldige repo/hash")
    eis(RUN.fullmatch(n.bouwrun) and RUN.fullmatch(n.artifact_id),"Onjuist run/artifact-ID")
    commit=selecteer(api("actions/runs/"+n.bouwrun),api("actions/runs/"+n.bouwrun+"/jobs?per_page=100"),api("actions/runs/"+n.bouwrun+"/artifacts?per_page=100"),n.bouwrun,n.artifact_id,n.profiel)
    zip_pad=n.doel.with_suffix(".zip")
    # Bounded streaming download; never write arbitrary unbounded ZIP to disk.
    with subprocess.Popen(["gh","api",f"repos/{REPO}/actions/artifacts/{n.artifact_id}/zip"],stdout=subprocess.PIPE) as proc:
        with zip_pad.open("xb") as f:
            nbytes=0
            while True:
                b=proc.stdout.read(1024**2)
                if not b:break
                nbytes+=len(b)
                if nbytes>MAX_TOTAL:proc.kill();raise ValueError("Artifact ZIP te groot")
                f.write(b)
        eis(proc.wait()==0,"Artifact download mislukt")
    eis(sha(zip_pad.read_bytes())==n.zip_sha,"Exact ZIP-hash wijkt af")
    uitpakken(zip_pad,n.doel,n.profiel)
    eis(sha((n.doel/MANIFEST).read_bytes())==n.manifest_sha,"Manifesthash wijkt af")
    print(commit)
if __name__=="__main__":main()
