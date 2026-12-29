#!/usr/bin/env python3
"""Failclosed GitOps-request: géén productieacties uit algemene site-merges."""
import argparse
import json
import os
import re
import subprocess
from pathlib import Path
from kaartpakket import KAARTEN, HEX, COMMIT, eis

REPO="jtreinders/Oefenlab"
REQUESTS={
    "kaart":"bronnen/voorrang-in-de-stad/publicatie/verzoek.json",
    "stad":"bronnen/voorrang-in-de-stad/stadspatch/verzoek.json",
}
SCHEMA={"kaart":"oefenlab-kaartverzoek-v1","stad":"oefenlab-stadspatchverzoek-v1"}
BATCH_PAD="bronnen/voorrang-in-de-stad/publicatie/bouwbatch.json"
BATCH_SCHEMA="oefenlab-kaartbouwbatch-v1"
ID=re.compile(r"[a-z0-9][a-z0-9-]{5,79}")
RUN=re.compile(r"[1-9][0-9]{0,20}")


def lees(raw):
    def uniek(items):
        d={}
        for k,v in items:
            eis(k not in d,"Dubbele JSON-sleutel in verzoek")
            d[k]=v
        return d
    return json.loads(raw,object_pairs_hook=uniek)


def controleer(verzoek, soort, *, dispatch=False):
    """Alle uitvoer exact allowlisted; geen vrije shell-paden, nummers of tekst."""
    eis(soort in REQUESTS and isinstance(verzoek,dict),"Ongeldig verzoek")
    target="kaart" if soort=="kaart" else "stad"
    manifest="manifest_sha256" if soort=="kaart" else "patch_sha256"
    actie=verzoek.get("actie")
    eis(actie in (("bouwen","controleren","publiceren") if soort=="kaart" else
                  ("bouwen","controleren","publiceren","herstellen")),"Onbekende actie")
    eis(verzoek.get(target) in (KAARTEN if soort=="kaart" else {"groningen"}),"Gebied niet toegestaan")
    basis={"actie",target}
    extra={manifest,"runtime_sha256","bouwrun","bevestig"}
    if dispatch:
        eis(set(verzoek)<=basis|extra and basis<=set(verzoek),"Onbekende dispatchinput")
    else:
        basis|={"schema","verzoek_id"}
        eis(verzoek.get("schema")==SCHEMA[soort] and
            isinstance(verzoek.get("verzoek_id"),str) and ID.fullmatch(verzoek["verzoek_id"]),
            "Ongeldige verzoekschema/ID")
        verwacht=basis if actie=="bouwen" else basis|extra
        eis(set(verzoek)==verwacht,"Onjuiste verzoekvelden; geen willekeurige inputs")
    values={k:verzoek.get(k,"") for k in extra}
    eis(all(isinstance(v,str) for v in values.values()),"Inputs moeten tekst zijn")
    if actie=="bouwen":
        eis(not any(values.values()),"Bouwverzoek bevat productiegegevens")
    else:
        eis(RUN.fullmatch(values["bouwrun"]) and HEX.fullmatch(values[manifest])
            and HEX.fullmatch(values["runtime_sha256"]),"Ongeldige bouwrun of SHA-256")
        bevestigd=("" if actie=="controleren" else
                   "PUBLICEREN_KAART" if soort=="kaart" else
                   "HERSTEL_STADSPATCH" if actie=="herstellen" else "PUBLICEREN_STADSPATCH")
        eis(values["bevestig"]==bevestigd,"Onjuiste of ontbrekende expliciete bevestiging")
    return {"actie":actie,target:verzoek[target],**values}


def controleer_batch(verzoek):
    """Uitsluitend read-only matrix van één of twee bestaande toegestane kaarten."""
    eis(isinstance(verzoek,dict) and set(verzoek)=={"schema","verzoek_id","actie","kaarten"},
        "Onjuiste batchvelden; geen productiegegevens")
    eis(verzoek["schema"]==BATCH_SCHEMA and isinstance(verzoek["verzoek_id"],str)
        and ID.fullmatch(verzoek["verzoek_id"]) and verzoek["actie"]=="bouwen",
        "Ongeldig uitsluitend read-only batchverzoek")
    kaarten=verzoek["kaarten"]
    eis(isinstance(kaarten,list) and 1<=len(kaarten)<=2
        and all(isinstance(k,str) and k in KAARTEN for k in kaarten)
        and len(set(kaarten))==len(kaarten),"Batch vereist 1–2 unieke toegestane kaartslugs")
    # Nooit een productiekaart, buildrun, hash of bevestiging uit een batch.
    return {"actie":"bouwen","kaart":"","kaarten":json.dumps(kaarten,separators=(",",":")),
            "bouwrun":"","manifest_sha256":"","runtime_sha256":"","bevestig":""}


def kaartmatrix(outputs):
    """Ook oude single-slug bouwverzoeken gebruiken één read-only matrixlid."""
    if "kaarten" not in outputs:
        kaarten=[outputs["kaart"]] if outputs["actie"]=="bouwen" else []
        return {**outputs,"kaarten":json.dumps(kaarten,separators=(",",":"))}
    return outputs


def git(*args):
    return subprocess.check_output(["git",*args])


def push_verzoek(soort,event,head,git_fn=git):
    """Exact één requestbestand gewijzigd tussen echte vorige main en HEAD."""
    eis(COMMIT.fullmatch(head) and event.get("ref")=="refs/heads/main","Niet de hoofdbranch")
    before=event.get("before","")
    eis(COMMIT.fullmatch(before) and before!="0"*40 and before!=head and event.get("after")==head,
        "Onjuiste push-basis")
    eis(git_fn("rev-parse","HEAD").decode().strip()==head,"Checkout niet exact")
    # --no-renames: verplaatsen/extra wijzigingen zijn nooit een zuiver verzoek.
    gewijzigd=git_fn("diff","--no-renames","--name-only",before,head).decode().splitlines()
    batch=soort=="kaart" and gewijzigd==[BATCH_PAD]
    pad=BATCH_PAD if batch else REQUESTS[soort]
    eis(gewijzigd==[pad],"Niet uitsluitend het expliciete verzoekbestand gewijzigd")
    entry=git_fn("ls-tree",head,pad).decode()
    eis(entry.startswith("100644 blob ") and entry.rstrip().endswith("\t"+pad),
        "Verzoek is geen gewoon 0644 Git-bestand")
    raw=git_fn("show",head+":"+pad)
    eis(0<len(raw)<=8192,"Ongeldige verzoekgrootte")
    nieuw=lees(raw)
    bestaand=git_fn("ls-tree",before,pad).decode()
    if bestaand:
        oud=git_fn("show",before+":"+pad)
        eis(len(oud)<=8192,"Oud verzoek te groot")
        oud=lees(oud)
        eis(oud.get("verzoek_id")!=nieuw.get("verzoek_id"),"Zelfde verzoek-ID niet opnieuw gebruiken")
    return controleer_batch(nieuw) if batch else controleer(nieuw,soort)


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("soort",choices=REQUESTS)
    a=parser.parse_args()
    eis(os.environ.get("GITHUB_REPOSITORY")==REPO and os.environ.get("GITHUB_REF")=="refs/heads/main",
        "Geen eigen main")
    event=os.environ.get("GITHUB_EVENT_NAME")
    if event=="push":
        with open(os.environ["GITHUB_EVENT_PATH"],"rb") as f:payload=lees(f.read())
        outputs=push_verzoek(a.soort,payload,os.environ.get("GITHUB_SHA",""))
    elif event=="workflow_dispatch":
        outputs=controleer(lees(os.environ["DISPATCH_INPUTS"]),a.soort,dispatch=True)
    else:
        raise ValueError("Alleen expliciete request-push of workflow_dispatch")
    if a.soort=="kaart":
        outputs=kaartmatrix(outputs)
    with open(os.environ["GITHUB_OUTPUT"],"a",encoding="utf-8") as f:
        for k,v in outputs.items():
            f.write(f"{k}={v}\n")
    print("Zuiver verzoek gevalideerd:",outputs["actie"],outputs.get("kaart") or outputs.get("kaarten") or outputs.get("stad"))


if __name__=="__main__":main()
