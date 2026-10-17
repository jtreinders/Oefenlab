# Kwaliteitsverbetering Oefenlab

Basis: GitHub-main 042e111, 17 oktober 2026. Uitvoering op eigen branch in kleine
onderwerpcommits. Geen wijzigingen aan main en geen websitepublicatie.

## Resultaat en projectstatus

Dit is een getest verbeterpakket met een sitebrede technische inventarisatie.
Het totale project is **gedeeltelijk afgerond**. De volledige methodebronnen
ontbreken en volledige vakinhoudelijke beoordeling van alle overige apps is
nog open. De audit maakt dat onderscheid per app; een laadtest is niet als
volledige inhoudelijke beoordeling gepresenteerd.

| Applicatie / onderwerp | Probleem | Oplossing | Testresultaat | Status |
|---|---|---|---|---|
| Stoffenonderzoekslab | Openbare hosting biedt .mjs zonder JavaScript MIME aan; lege shell | Extra .js-runtime, oude bestanden behouden; importfout wordt melding met herlaadknop | 226 schermen/vragen; model, animatie, 2D/3D, opslag, WebGL-fallback en nagebootste hosting-MIME geslaagd | Afgerond en getest |
| NaSk-startlab uitleg | Geen eigen begripcontrole per uitlegstap | 16 controles, feedback, herkansen en eigen lokale voortgang | Alle 16 leeg/fout/goed; herladen, mobiel, focus en opslagblokkade; bestaande volledige UI-test geslaagd | Afgerond en getest |
| NaSk-startlab starttegel | Bestaand kaartbeeld op verzoek vervangen | Nieuwe heldere practicumillustratie, 480 × 240 JPEG | Beeld bekeken en afmetingen gecontroleerd; bestaand pad behouden | Afgerond en getest |
| Beide nieuwe labs: hoofdkeuzes | Primaire activiteit onvoldoende opvallend | Opt-in gedeelde keuzekaarten; bij >6 opties gelabelde keuzelijst | Beide volledige labtests bedienen zichtbare kaarten; drie breedtes in audit | Afgerond en getest |
| Stoffenlab kooktraject | Mengsel bevatte één soort deeltjes | Tweede soort, legenda/toelichting; geen echte mengselmeetcurve geclaimd | 6 samenstellingen × 5 fasen: soorten/aantallen behouden, posities eindig | Afgerond en getest |
| Centrale catalogus | Licentiestatus en didactisch gebruik niet expliciet | Velden toegevoegd, ontbrekend bewijs als niet vastgelegd; harde 3D-atoomgrens | 96 regels/bestanden; selectie-, statusomzeilings- en afbeeldingsbrowsertests geslaagd | Afgerond en getest |
| Alle 33 geregistreerde apps | Ontbrekend gezamenlijk technisch overzicht | 99 schermen en tab-/keuzetoestanden onderzocht; resultaten per app vastgelegd | Geen pageerror, ontbrekende runtimebestanden of externe verzoeken in geregistreerde route | Gedeeltelijk afgerond |
| Scheikunde en overige vakken: volledige inhoud | Niet elk leerdoel, elke reactie, eenheid en leerlingroute onafhankelijk beoordeeld | Concrete grenzen en vervolgwerk in audit | Geen algemene inhoudelijke goedkeuring verleend | Nog openstaand |
| Sitebrede bediening buiten de twee nieuwe labs | Volledige uitrol nog niet app voor app beoordeeld | Herbruikbare opt-in infrastructuur beschikbaar | Geen automatische conversie van alle dropdowns | Gedeeltelijk afgerond |
| Schakelingenlab en practicum | Bekende horizontale tekenruimte op mobiel | Bestaande uitzondering behouden; herontwerp niet zonder inhoudelijke test | 390 px overloop bevestigd | Nog openstaand |
| Bron-/site-overeenkomst Stoffenlab-familie | Generator mist bestaande latere beeldkoppelingen | Alleen exact gewijzigd bronblok bijgewerkt in zes HTML-apps | Gerichte browsertest; volledige generatorcorrectie nog nodig | Gedeeltelijk afgerond |

## Faseverantwoording

1. **Inventarisatie:** alle 33 geregistreerde apps en de actuele main bekeken;
   machineleesbare browseruitkomst en tabel in `kwaliteitsaudit-oefenlab.md`.
2. **Functioneel herstel:** concrete hostingheaders vergeleken met .js op
   dezelfde server. Lokaal werkte .mjs vóór wijziging; de hostingvariant wordt
   expliciet door een regressietest nagebootst. Na publicatie moet de echte
   site opnieuw worden getest; er is niet naar de hosting geschreven.
3. **Bediening:** gedeelde component op expliciete hoofdkeuzes toegepast. Native
   knoppen ondersteunen aanraking en toetsenbord; actieve keuze heeft aria-pressed.
4. **Didactiek:** bestaande 16 NaSk-doelen hergebruikt, zonder nieuwe methodeclaims.
   Matrix staat in `nask-startlab-leerdoelenmatrix.md`. Bronnen ontbreken.
5. **Afbeeldingen:** 146 losse bestanden, 208 unieke base64-beelden en 96
   catalogusregels geïnventariseerd. Duplicaten niet verwijderd; geen status
   opgewaardeerd. Helium-3D ontbreekt als geschikt los bestand; 2D-fallback behouden.
6. **Deeltjes:** aantoonbare mengselfout hersteld; zuiver water blijft alleen water.
   Geen nieuwe claim over exacte destillatiesamenstelling of volledige reactiemodellen.
7. **Scheikundelabs:** technische route opgenomen in audit; inhoudelijke
   eindbeoordeling van alle modellen en leerdoelen staat nog open.
8. **Overige apps:** technische inventarisatie; Boerenlabs na Begin opnieuw
   getest. Volledige speljaren, toetsenbanken, toegankelijkheid en didactiek open.
9. **Automatisering:** nieuwe tests voor laadfouten, uitlegvragen en fasebehoud;
   extra CI-workflow. CI is lokaal voorbereid; pas een GitHub-run bewijst de CI-uitkomst.
10. **Overdracht:** audit, ruwe resultaten, beeldinventaris, leerdoelenmatrix en
    appdocumentatie bijgewerkt. Correct werkende oefenrondes, opslag, simulaties,
    goedkeuringsstatussen, terugnavigatie en publieke bestandsnamen zijn behouden.

## Daadwerkelijk uitgevoerde controles

- `python3 tools/controleer.py`: 72 HTML-bestanden, geen fouten.
- Bestaande `tools/browsertest.py`, met lokaal alleen de vrije poort en het aanwezige Chromium-pad ingesteld: 57 pagina’s op 1280/390 px in orde; alleen de twee bekende Schakelingenlab-overloopwaarschuwingen.
- `python3 bronnen/nask-startlab/build.py --check`: bron/site gelijk; 16 doelen,
  143 vragen en 500 rondeverdelingen geldig.
- `node bronnen/stoffenonderzoekslab/tests/model.mjs`: geslaagd, inclusief 909
  onderdompelposities met volumebehoud.
- Beide bestaande volledige labbrowsertests: geslaagd; echte Chromium en software-WebGL.
- Stoffenonderzoek `tests/loading.cjs` en `tests/animation.cjs`: geslaagd.
- NaSk `tests/uitlegcontroles.py`: geslaagd, alle 16 controles en opslaggedrag.
- `bronnen/tests/kooktraject-browser.py`: geslaagd, 30 modeltoestanden.
- Cataloguscontrole en `selectie.test.mjs`: geslaagd; ook foutief goedgekeurd zuurstof-3D geblokkeerd.
- `controles/afbeeldingen/browser.py`: geslaagd op 1280, 768 en 390 px; alle 96
  beeld-URL's, gekoppelde labs, fallback, keyboarddialoog en laadfoutafhandeling.
- `bronnen/tests/kwaliteitsaudit.py`: 33 apps × 3 breedtes; detailuitkomst bijgevoegd.

Geen fysieke telefoon, digibord, schermlezer of leerlingonderzoek uitgevoerd.
De site is niet gepubliceerd en de volledige projectacceptatie blijft open.
