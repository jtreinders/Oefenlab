# Verificatie fase 5F

23 oktober 2026. Basis main `b26f77e12227c43fa94a538dcaedc3a378c251d7`.
Alle nieuwe spelwerking is een ontwerp, geen productie-implementatie.

| Controle | Uitgevoerd resultaat |
| --- | --- |
| `node bronnen/rekenhuis/voortgang/simuleer.mjs` en `--check` | Eenentwintig afgeleide bestanden gegenereerd en byte voor byte gelijk |
| Hoofdmatrix | 1296 trajecten: drie modellen, vier plafonds, drie prijsvarianten, drie antwoordprofielen, vier frequenties en drie kooppaden; minstens 52 weken, doormeting tot maximaal 520 |
| Referenties/gevoeligheid | 432 baselines, 36 levelmodelproeven, 4 nul-groeiproeven, 36 boostertrajecten en 1152 gezaaide 52-weektrajecten |
| Financiële volgorde | Alleen ontgrendelde artikelen kopen bij voldoende saldo, sets pas na bezit/albumrecht, nieuwe factor pas volgende reeks; iedere stap controleert `coins = 25 + earned − spent` |
| Catalogus/rechten | Alle huidige en 5E-IDs geregistreerd, tachtig unieke rechten/vier per level; de tien 5E-namen/prijzen exact gelijk aan het vorige onderzoeksbestand; geen extra nieuwe artikelen |
| Ontwerperkenning oud bezit | Complete huidige Cozy-collectie geeft drie claims/×1,45; alle 36 huidige artikelen negen/×1,95; geen retroactieve muntuitkering |
| Grenzen | XP-stappen lopen op; uitgegeven saldo verandert het level niet; unieke setclaim blijft na verwijderen van de inventaris; herhaalde setcontrole kent niets dubbel toe |
| Afronding | Integer/BigInt-hulp controleert basispunten en rest; 20 keer 1 antwoordmunt bij ×1,15 geeft exact 3 extra en rest 0;×2 geeft exact de gewone geschikte antwoordbasis extra |
| Lichte bewijzen | Geholpen antwoorden leveren geen zelfstandig bewijs; vier passende zelfstandige antwoorden over twee varianten en twee sessies wel. Dit verandert de enginebeheersing niet |
| Eindfootprints | Alle zes bestaande sportprojecten passen gelijktijdig op één nieuwe 24×24-sportkavel, gecontroleerd met de huidige `fitsOutdoor` en volledige footprints in een alleen-in-memory spelstaat |
| Bestaand 5D-script `--check` | Tien oude bestanden identiek; 5120 echte-reward-patronen/formules bevestigd |
| Bestaand 5E-script `--check` | Zes oude bestanden identiek; 324 spaaruitkomsten en 522 bouwstappen |
| `python3 tools/controleer.py` | Alles in orde: 85 HTML-bestanden, 37 onderdelen, 9 vakken |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | 33 browsermodules in orde |
| Rekenhuis-modeltest | 60/60 geslaagd, geen failures/skips; huidige beloningen, boosters, aankopen, migraties, opslag, herhaling en export/import |
| Rekenlab-modeltest | 123/123 geslaagd, geen failures/skips; huidige rekengeneratoren, correctie, didactische planning en adaptatie |
| Bestaande 5C-browserproef | 390/768/1280 geslaagd: hulp, bestaand spaardoel, toetsenbord plaatsen/draaien/opbergen, herladen, docentlijst/export, export zonder opslag |
| Algemene sitebrowserproef | 69 pagina's in orde, geen JS-/netwerkfouten; alleen de bekende Schakelingenlab-scrollwaarschuwingen 567/615 px bij 390 px |
| Nieuwe prototypeproef | Drie voorbeelden op 390/768/1280; level/bewijs/bonuswaarden, winkelfilters, toetsenbord en boosterberekening geslaagd. Geen JS-fouten/404/externe verzoeken/overloop |
| Prototype zonder opslag | `Storage.getItem/setItem` laten gooien: alle voorbeeldfuncties blijven werken; de pagina raakt geen leerlingopslag |
| Visuele controle | Telefoonprototype en grafieken in Chromium gerenderd en bekeken; levelvooruitblik groepeert sportfasen, tekst/focus/licht ontwerp behouden |

De algemene Python-browsercontrole gebruikt alleen in het tijdelijke proces
`BrowserType.launch(executable_path='/usr/bin/chromium')`; de repositorytool
blijft ongewijzigd. De Node-browserproeven kiezen de bestaande Chromium via
`REKENHUIS_BROWSER`. Lokale servers/browsers zijn gestart met toegang tot
localhost. Geen afhankelijkheid, framework of workflow toegevoegd.

Omgeving: Node 24.19.0, Python 3.12.14, Chromium 154.0.8037.57 op Linux.
De nieuwe prototypecontrole zit uitsluitend onder de onderzoeksmap.
Screenshots van het prototype zijn beoordelingsmateriaal, geen wijzigingen
in de echte app. Gegevens in het voorbeeld zijn verzonnen; oude savebestanden
zijn niet gelezen of gemigreerd tijdens het prototypegebruik.

Nog niet getest: toekomstige schema-/restketenmigratie, nieuwe echte bonnen,
setrechten in productie, fouten bij gelijktijdige toekomstige bonusclaims,
echte leerlingen, fysieke apparaten, schermlezers, Firefox of Safari.
Bestaande regressietests bewijzen alleen dat de huidige beschermingen nog
werken. Het model bewijst geen motivatie of echte beheersingssnelheid.
De leerbewijsschema's zijn expliciete scenarioaannames, geen nieuwe spelregels.

Reproductiecommando's staan in het hoofdrapport. Ruwe sessielogs staan lokaal
onder `/tmp/rekenhuis-5f-*`; de reproduceerbare uitkomsten staan in deze map.

Laatste opleverchecks: alle lokale documentlinks bestaan; beide SVG's zijn
geldige zelfstandige XML; `git diff --check` en de scopecontrole slagen.
Geen wijziging in `site/`, `tools/`, `.github/` of `bronnen/rekenlab/`.
Main is vóór oplevering opnieuw opgehaald en staat nog op de genoemde basis.
De prototypebeelden zijn na de visuele controle opnieuw vastgelegd met
gegroepeerde projectnamen en gesloten keuzemenu.
