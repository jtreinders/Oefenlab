#!/usr/bin/env python3
"""Maak een eenmalige SemVer-evaluatie aan na een geslaagde sitepublicatie.

PR-gebaseerde versies blijven gelden; een overstap naar v1.0.0 vereist goedkeuring.
"""
import json
import os
import urllib.parse
import urllib.request

REPO = os.environ["GH_REPO"]
TOKEN = os.environ["GH_TOKEN"]
API = "https://api.github.com"

def request(path, method="GET", payload=None):
    data = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(
        API + path, data=data, method=method,
        headers={"Authorization": f"Bearer {TOKEN}",
                 "Accept": "application/vnd.github+json",
                 "X-GitHub-Api-Version": "2022-11-28",
                 "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)

def highest_merged_pr():
    # PR-nummers worden bij aanmaken oplopend toegekend. Zodra de eerste
    # gemergede PR is gevonden in aflopende nummering is dit de hoogste.
    for page in range(1, 21):
        prs = request(f"/repos/{REPO}/pulls?state=closed&sort=created&direction=desc&per_page=100&page={page}")
        if not prs:
            break
        merged = [pr["number"] for pr in prs if pr.get("merged_at")]
        if merged:
            return max(merged)
    raise RuntimeError("Geen gemergede PR gevonden; mijlpaalcontrole kan niet worden uitgevoerd.")

def main():
    number = highest_merged_pr()
    milestone = number // 100 * 100
    print(f"Hoogste gemergede PR: #{number}; siteversie volgens PR-conventie: v0.{number:03d}")
    if milestone < 200:
        print("Nog geen SemVer-mijlpaal (eerste: v0.200).")
        return
    title = f"SemVer-evaluatie bij publicatiemijlpaal v0.{milestone:03d}"
    q = urllib.parse.quote(f'repo:{REPO} in:title "{title}"')
    matches = request(f"/search/issues?q={q}&per_page=100").get("items", [])
    if any(item["title"] == title for item in matches):
        print(f"Evaluatie bestaat al: {title}")
        return
    body = (
        f"Automatisch aangemaakt na een succesvolle publicatierun.\\n\\n"
        f"Hoogste op dat moment gemergede PR: #{number}. "
        f"Bereikte publicatiemijlpaal: **v0.{milestone:03d}**.\\n\\n"
        "Beoordeel stabiliteit, regressietests, openstaande fouten, "
        "antwoordcontroles en opgavengeneratoren, en betrouwbaarheid van publicatie.\\n\\n"
        "**Besluit:** PR-gebaseerde nummering behouden of, uitsluitend na expliciete "
        "goedkeuring van de eigenaar, overstappen naar **Semantic Versioning v1.0.0**. "
        "Geen automatische versiewijziging.\\n\\n"
        "Zie #100 voor de afspraken."
    ).replace("\\n", "\n")
    created = request(f"/repos/{REPO}/issues", "POST", {"title": title, "body": body})
    print(f"Evaluatie aangemaakt: {created['html_url']}")

if __name__ == "__main__":
    main()
