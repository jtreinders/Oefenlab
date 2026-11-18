#!/usr/bin/env python3
"""Niet-invasieve browsersteekproef; rapporteert alleen aantallen en hostnamen.

Geen invoer van persoonsgegevens of toegangscodes. Geen live hosting-audit.
"""
import os
from collections import Counter
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = os.environ.get("PRIVACY_AUDIT_BASE", "http://127.0.0.1:8765").rstrip("/")
PAGINAS = [
    "/", "/rekenen/start/", "/wiskunde/rekenhuis/",
    "/toetslab/", "/presentatielab/", "/nederlands/grammaticalab/",
    "/natuurkunde/straling/",
]

def aantallen(page):
    return page.evaluate("""() => {
      const read = name => {
        try { return window[name].length; } catch (e) { return null; }
      };
      return {
        localStorage: read('localStorage'),
        sessionStorage: read('sessionStorage'),
        indexedDBBeschikbaar: !!window.indexedDB,
        serviceworkers: !!navigator.serviceWorker
      };
    }""")

def main():
    regels = ["## Browserprivacy — lokale steekproef", "",
              "Pagina's zijn geladen zonder interactie of toegangscode. "
              "Aantallen tonen geen inhoud van opslag. "
              "Dit bewijst niets over live hosting, serverlogs of toestemmingsstromen.", "",
              "| Pagina | HTTP | Cookies | localStorage-items | sessionStorage-items | Netwerkhosts |",
              "| --- | ---: | ---: | ---: | ---: | --- |"]
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        for pad in PAGINAS:
            context = browser.new_context()
            page = context.new_page()
            hosts = Counter()
            page.on("request", lambda req: hosts.update([urlparse(req.url).hostname or "onbekend"]))
            try:
                response = page.goto(BASE + pad, wait_until="domcontentloaded", timeout=20000)
                page.wait_for_timeout(1200)
                data = aantallen(page)
                cookies = len(context.cookies())
                hostnames = ", ".join(sorted(hosts)) or "geen"
                regels.append(f"| \`{pad}\` | {response.status if response else '—'} | {cookies} | "
                              f"{data['localStorage']} | {data['sessionStorage']} | {hostnames} |")
            except Exception as error:
                regels.append(f"| \`{pad}\` | fout | — | — | — | niet vastgesteld |")
                print(f"Browsersteekproef kon {pad} niet volledig controleren: {type(error).__name__}")
            finally:
                context.close()
        browser.close()
    rapport = "\n".join(regels) + "\n"
    print(rapport)
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as out:
            out.write(rapport)

if __name__ == "__main__":
    main()
