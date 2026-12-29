#!/usr/bin/env python3
"""Zeildoek noch site-artifacts: strikt afzonderlijk scenery-verzoek."""
import argparse,json,os,re,subprocess
from pathlib import Path
from scenerypakket import PROFIELEN, lees, eis, hex_, keys
REPO="jtreinders/Oefenlab"
PAD="bronnen/voorrang-in-de-stad/scenerypatch/verzoek.json"
SCHEMA="oefenlab-sceneryverzoek-v1"
ID=re.compile(r"[a-z0-9][a-z0-9-]{5,79}")
RUN=re.compile(r"[1-9][0-9]{0,20}")
COMMIT=re.compile(r"[0-9a-f]{40}")
EXTRA={"bouwrun","artifact_id","zip_sha256","manifest_sha256","runtime_sha256","review_sha256","bevestig"}
def controleer(verzoek,dispatch=False):
    eis(type(verzoek) is dict,"Ongeldig verzoek")
    basis={"actie","profiel"}
    if not dispatch:
        basis|={"schema","verzoek_id"}
        eis(verzoek.get("schema")==SCHEMA and type(verzoek.get("verzoek_id")) is str and ID.fullmatch(verzoek["verzoek_id"]),"Onjuist schema/ID")
    actie=verzoek.get("actie");naam=verzoek.get("profiel")
    eis(actie in ("bouwen","controleren","publiceren","herstellen") and naam in PROFIELEN,"Onbekende actie/profiel")
    if dispatch:eis(basis<=set(verzoek)<=basis|EXTRA,"Onbekende dispatchvelden")
    else:keys(verzoek,basis if actie=="bouwen" else basis|EXTRA)
    values={k:verzoek.get(k,"") for k in EXTRA};eis(all(type(v) is str for v in values.values()),"Inputs moeten tekst zijn")
    if actie=="bouwen":eis(not any(values.values()),"Bouwverzoek bevat publicatiegegevens")
    else:
        eis(RUN.fullmatch(values["bouwrun"]) and RUN.fullmatch(values["artifact_id"]) and all(hex_(values[k]) for k in ("zip_sha256","manifest_sha256","runtime_sha256")),"Onjuiste run/sha")
        if actie=="controleren":eis(not values["bevestig"] and not values["review_sha256"],"Leescontrole bevat productiegegevens")
        else:
            eis(hex_(values["review_sha256"]) and values["bevestig"]==("PUBLICEREN_SCENERY" if actie=="publiceren" else "HERSTEL_SCENERY"),"Expliciete vrijgave/confirm vereist")
            eis(PROFIELEN[naam].get("vrijgave")=={k:values[k] for k in EXTRA-{"bevestig"}},"Exacte profilevrijgave ontbreekt; geen schrijvende job")
    return dict(actie=actie,profiel=naam,**values)
def git(*args):return subprocess.check_output(["git",*args])
def push(event,head,git_fn=git):
    before=event.get("before","")
    eis(COMMIT.fullmatch(head) and COMMIT.fullmatch(before) and before!="0"*40 and before!=head and event.get("ref")=="refs/heads/main" and event.get("after")==head,"Onjuiste push ref/basis")
    eis(git_fn("rev-parse","HEAD").decode().strip()==head,"Checkout niet exact")
    eis(git_fn("diff","--no-renames","--name-only",before,head).decode().splitlines()==[PAD],"Niet uitsluitend sceneryverzoek gewijzigd")
    entry=git_fn("ls-tree",head,PAD).decode();eis(entry.startswith("100644 blob ") and entry.rstrip().endswith("\t"+PAD),"Verzoek geen gewoon Git-bestand")
    raw=git_fn("show",head+":"+PAD);eis(0<len(raw)<=8192,"Ongeldige verzoekgrootte")
    nieuw=lees(raw)
    if git_fn("ls-tree",before,PAD):
        oud=git_fn("show",before+":"+PAD);eis(len(oud)<=8192 and lees(oud).get("verzoek_id")!=nieuw.get("verzoek_id"),"Zelfde of onjuist verzoek")
    return controleer(nieuw)
def main():
    eis(os.environ.get("GITHUB_REPOSITORY")==REPO and os.environ.get("GITHUB_REF")=="refs/heads/main","Niet eigen main")
    event=os.environ.get("GITHUB_EVENT_NAME")
    if event=="push":out=push(lees(Path(os.environ["GITHUB_EVENT_PATH"]).read_bytes()),os.environ["GITHUB_SHA"])
    elif event=="workflow_dispatch":out=controleer(lees(os.environ["DISPATCH_INPUTS"]),dispatch=True)
    else:raise ValueError("Geen expliciet verzoek")
    with open(os.environ["GITHUB_OUTPUT"],"a",encoding="utf-8") as f:
        for k,v in out.items():f.write(f"{k}={v}\n")
if __name__=="__main__":main()
