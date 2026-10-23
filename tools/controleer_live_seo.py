#!/usr/bin/env python3
"""Read-only HTTP check of the published Oefenlab SEO configuration.

No changes to DNS, hosting or Search Console. Requires network/DNS access.
Usage: python3 tools/controleer_live_seo.py --rapport live-seo.json
"""
import argparse
import json
import re
import sys
from datetime import datetime, timezone
from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from xml.etree import ElementTree

DEFAULT_BASE = "https://jtreinders.nl"


class HeadParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = None
        self.robots = None

    def handle_starttag(self, tag, attrs):
        if tag not in ("link", "meta"):
            return
        data = dict(attrs)
        if tag == "link" and data.get("rel", "").lower() == "canonical":
            self.canonical = data.get("href")
        if tag == "meta" and data.get("name", "").lower() == "robots":
            self.robots = data.get("content")


def fetch(url):
    req = Request(url, headers={"User-Agent": "Oefenlab-live-SEO-check/1.0"})
    try:
        with urlopen(req, timeout=12) as response:
            body = response.read(2_500_000)
            return {
                "status": response.status,
                "final_url": response.geturl(),
                "content_type": response.headers.get("Content-Type", ""),
                "body": body,
            }
    except HTTPError as exc:
        return {"status": exc.code, "final_url": exc.geturl(), "body": b"", "content_type": ""}
    except (URLError, TimeoutError, OSError) as exc:
        return {"status": None, "final_url": None, "body": b"", "error": str(exc)}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--basis", default=DEFAULT_BASE, help="Canonical base URL (HTTPS)")
    parser.add_argument("--rapport", help="Optional JSON output path")
    args = parser.parse_args()
    base = args.basis.rstrip("/")
    if not base.startswith("https://"):
        parser.error("--basis must use https://")
    host = base.removeprefix("https://")
    warnings, failures, checks = [], [], {}

    def check(label, url):
        result = fetch(url)
        checks[label] = {key: value for key, value in result.items() if key != "body"}
        print(f"{label}: HTTP {result['status']} -> {result.get('final_url') or result.get('error')}")
        return result

    robots = check("robots", base + "/robots.txt")
    sitemap = check("sitemap", base + "/sitemap.xml")
    homepage = check("homepage", base + "/")
    www = check("www", "https://www." + host + "/")
    waterlab = check("waterlab", base + "/natuurkunde/waterlab/index.html")

    for key, response in [("robots", robots), ("sitemap", sitemap), ("homepage", homepage)]:
        if response["status"] != 200:
            failures.append(f"{key}: expected HTTP 200")
    if robots["status"] == 200:
        txt = robots["body"].decode("utf-8", errors="replace")
        if "Sitemap: " + base + "/sitemap.xml" not in txt:
            failures.append("robots: missing expected sitemap reference")
    if sitemap["status"] == 200:
        try:
            root = ElementTree.fromstring(sitemap["body"])
            urls = [e.text for e in root.findall(".//{*}loc") if e.text]
            checks["sitemap_urls"] = len(urls)
            if not urls:
                failures.append("sitemap: no loc elements")
            bad = [url for url in urls if not url.startswith(base + "/")]
            if bad:
                failures.append(f"sitemap: {len(bad)} URLs outside preferred host")
        except ElementTree.ParseError as exc:
            failures.append(f"sitemap: invalid XML ({exc})")
    if homepage["status"] == 200:
        hp = HeadParser()
        hp.feed(homepage["body"].decode("utf-8", errors="replace"))
        checks["homepage_canonical"] = hp.canonical
        if hp.canonical != base + "/":
            failures.append(f"homepage: canonical expected {base}/, got {hp.canonical!r}")
        if hp.robots and re.search(r"\bnoindex\b", hp.robots, re.I):
            failures.append("homepage: unexpected noindex")
    if www["status"] == 200 or www.get("final_url", "").startswith("https://www."):
        warnings.append("www still serves separately; verify permanent www -> non-www redirect in hosting")
    elif www["status"] is None:
        warnings.append("www not reachable from this environment")
    if waterlab["status"] != 200:
        warnings.append(f"Waterlab is not live at expected URL (HTTP {waterlab['status']})")
    report = {
        "checked_at_utc": datetime.now(timezone.utc).isoformat(),
        "base_url": base,
        "checks": checks,
        "warnings": warnings,
        "failures": failures,
        "result": "failed" if failures else "passed_with_warnings" if warnings else "passed",
    }
    if args.rapport:
        with open(args.rapport, "w", encoding="utf-8") as file:
            json.dump(report, file, ensure_ascii=False, indent=2)
            file.write("\n")
    for note in failures:
        print("FOUT:", note)
    for note in warnings:
        print("LET OP:", note)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
