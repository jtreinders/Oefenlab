#!/usr/bin/env python3
"""Download uitsluitend het eigen, geslaagde main-bouwartifact en verifieer het."""
import argparse
import json
import os
import re
import subprocess
from pathlib import Path
from kaartpakket import KAARTEN, HEX, COMMIT, eis, pak_artifact_uit, verifieer

REPO = "jtreinders/Oefenlab"
WORKFLOW = ".github/workflows/kaart-publicatie.yml"


def api(pad):
    return json.loads(subprocess.check_output(["gh", "api", f"repos/{REPO}/{pad}"]))


def selecteer(run, lijst, run_id, slug):
    eis(run["id"] == int(run_id) and run["event"] in {"workflow_dispatch", "push"}
        and run["head_branch"] == "main" and run["path"] == WORKFLOW
        and run["status"] == "completed" and run["conclusion"] == "success"
        and run["head_repository"]["full_name"] == REPO,
        "Bouwrun is niet de afgeronde kaartworkflow op eigen main")
    commit = run["head_sha"]
    eis(COMMIT.fullmatch(commit), "Ongeldige broncommit")
    naam = f"kaart-{slug}-{run_id}"
    passend = [a for a in lijst["artifacts"] if a["name"] == naam and not a["expired"]]
    eis(len(passend) == 1, "Geen uniek, geldig kaartartifact in deze run")
    return passend[0]["id"], commit


def main():
    p = argparse.ArgumentParser()
    p.add_argument("slug", choices=KAARTEN)
    p.add_argument("run_id")
    p.add_argument("manifest_sha")
    p.add_argument("doel", type=Path)
    a = p.parse_args()
    eis(os.environ.get("GITHUB_REPOSITORY") == REPO, "Onjuiste repository")
    eis(re.fullmatch(r"[1-9][0-9]{0,20}", a.run_id) and HEX.fullmatch(a.manifest_sha),
        "Ongeldige run of manifesthash")
    run = api("actions/runs/" + a.run_id)
    lijst = api("actions/runs/" + a.run_id + "/artifacts?per_page=100")
    artifact_id, commit = selecteer(run, lijst, a.run_id, a.slug)
    eis(type(artifact_id) is int and artifact_id > 0, "Ongeldig artifact-ID")
    zip_pad = a.doel.with_suffix(".zip")
    with zip_pad.open("xb") as f:
        subprocess.run(["gh", "api", f"repos/{REPO}/actions/artifacts/{artifact_id}/zip"],
                       check=True, stdout=f)
    pak_artifact_uit(zip_pad, a.doel)
    verifieer(a.doel, a.slug, a.manifest_sha, commit)
    print(commit)


if __name__ == "__main__":
    main()
