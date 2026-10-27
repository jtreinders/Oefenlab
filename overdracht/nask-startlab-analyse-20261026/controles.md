# Controleverslag Startlab-analyse

Onderzoek: 26 oktober; eindcontrole: 27 oktober 2026. Oorspronkelijke basis `b13870e`, afgerond vanaf main `578621d`. Startlab, bronbestanden en ontwerpstandaard verschillen niet tussen die bases. Alleen de nieuwe documentatie hoort bij deze PR.

## Vastgestelde resultaten

- `python3 tools/controleer.py`: **Alles in orde**; 113 HTML-bestanden, 44 onderdelen in 9 vakken. Bij afronding opnieuw uitgevoerd.
- `python3 bronnen/nask-startlab/build.py --check`: **geslaagd**. Alle 16 doelen en 221 vraagvarianten, 500 geldige rondeverdelingen, aanvullende A/B/C-modelcontroles en exacte bron/site-overeenstemming. Alleen checkmodus gebruikt; geen sitebestanden gegenereerd.
- `node bronnen/nask-startlab/tests/dekking.mjs`: **geslaagd** tijdens het eerste onderzoek, met dezelfde doel-/vraag-/modelcontroles.
- Aanvullende Chromium-steekproef: **18 starttoestanden** (module A, drie werkvormen, zes schermformaten), zonder JS-paginafouten of horizontale pagina-overloop. [Ruwe meetgegevens](browser-steekproef.json). Dit is een aanvullende onderzoeksproef buiten de repository, geen nieuwe producttest.
- Toestandproef: uitlegstap 2 wordt stap 1 na werkvormwissel; open oefenronde keert terug naar startknop; veranderlabvoorspelling verdwijnt en model wordt weer verborgen. Deze afwijkingen zijn onderzoeksbevindingen, geen afgekeurde wijzigingen van deze PR.
- Gerichte reduced-motionproef op 27 oktober, Chromium **154.0.8037.57**: mediavoorkeur `reduce=true`, maar het SVG-beeld verandert in de 400 ms na de voorspelling zonder aparte afspeelactie. Dit bevestigt het verbeterpunt over automatisch starten. Uitgevoerd via tijdelijke Playwright-proef buiten de repository.

## Volledige bestaande browsercontroles

`python3 bronnen/nask-startlab/tests/browser.py`: **geslaagd op 27 oktober**, exitcode 0. De hoofdtest en de aangeroepen A/B/C-uitbreidingen zijn volledig afgerond. Alle zestien uitlegstappen en activiteiten, 2D/3D, vijf veranderingen, animatie/pauze/herstart, beide onderzoeken, twaalf materialen, materiaalcombinatie, veiligheid, branderleerpad, zes meetinstrumenten, tien omrekenrichtingen, zes volledige rondes (40 vragen), hints, scores, opslag/herladen en foutterugval slagen. Ook ontbrekende beelden, geweigerde beeldstatus, trage 3D-lading en geblokkeerde opslag zijn gecontroleerd; geen JS-fouten, 404's of externe verzoeken. Desktop 1280 px en mobiel 390 px; Onderzoeken aanvullend 768 px.

De reduced-motionmelding van deze bestaande suite betekent niet dat elke automatische overgang stil blijft; de afzonderlijke proef hierboven toont juist de ontbrekende controle op de voorspellingsovergang.

`python3 tools/browsertest.py` via de tijdelijke systeem-Chromium-launcher: **geslaagd op 27 oktober**, exitcode 0; **97 pagina’s in orde**. Alleen de twee bekende mobiele overloopwaarschuwingen bij Schakelingenlab: practicum 625 px en bouwomgeving 674 px op een viewport van 390 px. Geen JS-fouten, ontbrekende bestanden of externe verzoeken gemeld.

De algemene standaardopdracht kon tijdens het eerste onderzoek niet starten omdat de standaard Playwright headless-shell niet was geïnstalleerd. Voor de hercontrole is de beschikbare systeem-Chromium via een tijdelijke launcher buiten de repository gekozen; assertions, pagina's en wachttijden bleven ongewijzigd. Startlab ondersteunt zelf al `--browser`/systeem-Chromium. Dit is geen exacte reproductie van de CI-browserinstallatie.

## Methode en beperkingen

Playwright/Python, Chromium 154, lokale HTTP-server voor `site/`. Geen `file://`, geen live hostingcontrole. De aanvullende schermmatrix gebruikt gewone viewports, geen iPhone/Safari-engine. Schermformaten: 390×844, 844×390, 768×1024, 1024×768, 1280×900 en 1920×1080. Iedere maat begint met lege appopslag en module A; de bestaande volledige suite heeft een bredere activiteitsdekking.

Woordtellingen komen uit `#content.innerText`; hoogte en posities uit de DOM. Foto's zijn deels lazy-loaded: momentopnamen met gereserveerde beeldruimte zijn geen bewijs van ontbrekende of kapotte beelden. De ruwe volledige screenshots zijn alleen lokaal bekeken en staan niet in deze documentatie-PR. De bestaande beeld-/fallbackproeven zijn nodig voor echte beeldlading.

Geen fysieke iPhone/iPad, Safari, schermlezer, 200%-zoomacceptatie, digibord op kijkafstand of leerling-/docentproef uitgevoerd. Geen volledige WCAG- of methodevalidatie. Tijdelijke scripts, testlogs en screenshots staan buiten de repository. Geen applicatie-, test-, workflow- of hostingcode gewijzigd; geen merge of publicatie uitgevoerd.
