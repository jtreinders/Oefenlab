> Historisch blokkerapport. De werkboom en alle bewijzen zijn hersteld; de lokale eindacceptatie is nu groen. Zie [de actuele overdracht](overdracht.md) en PR #288 voor de werkelijke CI- en mergestatus.

# Overdracht na uitval uitvoeromgeving — 29 oktober 2026

## Fasestatus

| Fase | Status |
|---|---|
| 1 — repository, matrix, overdrachten en voorwaarden | Afgerond; actuele main 52 / 2.7.0 bevestigd |
| 2 — Rekenhuis-browserblokkade | Afgerond en afzonderlijk gemergd in #284 |
| 3 — volledige mobiele regressie van de uitgangsbasis | Afgerond op 52 / 2.7.0, complete ingang exit 0 in 588,294 s; hertest van de kandidaat nog vereist |
| 4 — twee didactische NO-GO's | Afgerond als bronherstel; .001/.010 blijven inactief |
| 5 — bron-PR #276 | Afgerond en gemergd na werkelijke groene CI |
| 6 — integratie acht vaardigheden | Geïmplementeerde, geteste concept-PR #288; niet vrijgegeven |
| 7 — historische compatibiliteit en Rekenhuis | Model-, historische browser- en beloningsproeven afgerond; laatste bewijsbestanden nog veiligstellen |
| 8 — nieuwe browseracceptatie | Niet volledig afgerond; volledige meetmatrix en samengestelde mobiele hertest ontbreken als gecontroleerd totaal |
| 9 — oplevering | Concept met NO-GO en herstelplan; geen volledige vrijgave, ontbrekende uploads/CI blijven blokkeren |

---

Deze concept-PR integreert precies acht meetvaardigheden in de bestaande Rekenlab-engine: **rk.m.003/.004/.005/.006/.007/.021 en rk.v.024/.025**. De kandidaat bevat **60 vaardigheden / 2.8.0**. Main is afzonderlijk gecontroleerd op `26061e9`: **52 / 2.7.0**. Geen merge of publicatie van deze integratie.

**NO-GO voor activering. De uitvoeromgeving is op 29 oktober onbeschikbaar geworden.** De resterende browsertests en de laatste lokale bewijsbestanden kunnen daardoor niet worden afgerond of veilig overgebracht. Deze PR blijft draft. Het laatste uitvoerbare codecheckpoint is `5ddcd44653fc33393b4126b558ab45492eb52242`; daarna is uitsluitend dit statusdocument via GitHub toegevoegd; hieronder staat expliciet welke latere bewijzen alleen lokaal zijn vastgelegd.

## Afgeronde voorgangers

- [#284](https://github.com/jtreinders/Oefenlab/pull/284), afzonderlijk Rekenhuis-herstel, gemergd als `a439e1ced65644898e200c712fc0f65a29cabfb9`. De intermitterende Playwright-networkidle-wacht faalde terwijl de echte netwerk- en opslagactiviteiten afgerond waren. Alleen de aantoonbaar ongeschikte synchronisatie is vervangen door controles op zichtbare toestand en werkelijk gedecodeerde tuinbeelden; alle 31 oorspronkelijke assertions zijn behouden. Normale, geblokkeerde en beschadigde opslag: 30 gevallen in beide engines/vijf breedtes groen. Werkelijke CI groen: [Controle en zip](https://github.com/jtreinders/Oefenlab/actions/runs/40756681537), [Rekenhuis](https://github.com/jtreinders/Oefenlab/actions/runs/40756681553).
- [#276](https://github.com/jtreinders/Oefenlab/pull/276), volledige bronacceptatie, gemergd als `19ce85ec9f9a96b92204504962086542fcf20e49`. .001 en .010 zijn inhoudelijk hersteld en uitsluitend als bron geaccepteerd; geen activering. Alle elf makers opnieuw onafhankelijk beoordeeld. Werkelijke CI groen: [Rekenlab](https://github.com/jtreinders/Oefenlab/actions/runs/40762769704), [Controle en zip](https://github.com/jtreinders/Oefenlab/actions/runs/40762769782). De volledige samengestelde mobiele proef op de 52-basis eindigde werkelijk met exit 0 in 588,294 seconden.

## Wijzigingen in deze kandidaat

De acht canonieke makers worden via één private adapter naar `meten4e/` en de statische browsermodules gebouwd. Geen import van de elf-doelenontwerpfaçade en geen tweede engine/corrector. Meten krijgt module M; snelheid en prijzen blijven in V. Getalvelden tonen de vaste eenheid, een uitgesproken eenheidsnaam, een knop voor breukinvoer en behoud van losse invoer bij dezelfde vraag.

G2 behoudt de bestaande drempels en vraagt daarnaast de noodzakelijke primaire structuren en concrete eenheidsrelaties. De gewone planner verzamelt dit bewijs binnen de werkelijke tier. T5 van de vijf maatconversies consolideert ook eerdere eenheidsrelaties met honderdsten; de standaard bronfaçade en oude versies blijven ongewijzigd. Inhoudssleutels voorkomen dat context/taakvariant als nieuw rekengeval telt. Alleen de primaire vaardigheid krijgt beheersingscredit. G3, resultaatcontract 1.0 en Rekenhuis-economie blijven behouden.

## Werkelijk afgeronde controles

| Controle | Vastgesteld resultaat |
|---|---|
| Elf 4E-bronmakers | 234375 gevallen; 11/11 tests groen |
| Bestaande bronnen 4A–4D opnieuw op integratie | 397/397 groen; volledige log nog alleen lokaal |
| Gezamenlijke Rekenlab-/Rekenhuis-modelingang | 382/382 groen, 0 skipped; log gepusht |
| Nieuwe runtime, eerste gepushte matrix | 45000 vragen plus natuurlijke G2/G3 en negatieve bewijscontroles groen |
| Later uitgebreide runtime-matrix | 168750 vragen: alle 270 tier/variant/structuurcellen met elk 625 gevallen; alle opties, foutpatronen, notaties en eenheden; 18/18 groen; nieuwe testuitbreiding/log nog alleen lokaal |
| Natuurlijke planner, 20 starts per vaardigheid | 160 trajecten; steeds binnen 30 gewone antwoorden volledige G2-dekking; geen vraag- of tierforcing |
| Nieuwe beloningen | 8/8 groen: eenmalige eigen beheersingsbonus, permanente en tijdelijke bonus, export/import en herwinnen zonder tweede betaling |
| Bevroren historie | 1507500 oudere modellen/179 hervatte saves plus 307500 modellen/52 saves voor 2.7.0 exact; historische fixtures bytegelijk |
| Historische browsermatrix op integratie | 120 gevallen en 24 volledige oude reeksen, versies 1.0.0–2.7.0, beide engines en vijf breedtes; exit 0; laatste log nog alleen lokaal |
| Nieuwe toetsenbord-/opslagmatrix | 48/48 groen: alle acht IDs, beide engines, normaal/geblokkeerd/beschadigd, fout/hint/verbetering/Volgende/hervatten |
| Nieuwe notaties/eenheden | 32 scenario's groen; definitieve uitbreiding daarnaast vier exact getypte niet-eindige tijdsbreuken met herladen/controle. 68 screenshots lokaal gegenereerd; laatste log en beelden nog niet gepusht |
| Bestaande algemene Rekenlab-browseringang | Volledig groen: 407 plus 60 gevallen; volledige log nog alleen lokaal |
| Rekenhuis-browseringangen | Hoofdingang plus 5A, 5B, 5C, permanente bonus en 5G: alle zes werkelijk exit 0; laatste logs nog alleen lokaal |
| Bouw/repository | 57 bronbestanden, 75 browsermodules en repositorycontrole groen; geen diff in beloningen, gedeelde bestanden, historische fixtures of workflows |

De modelingang is inmiddels uitgebreid met de afzonderlijk groene belonings- en seedproeven. De uitgebreide 168750-vragenversie en laatste screenshotproef moeten bij herstel nog uit de werkboom worden veiliggesteld en gepusht. Een fout in een aanvullende screenshotselector en een testfixture die dezelfde vraag-ID voor andere inhoud hergebruikte zijn in de proef hersteld; er was daarvoor geen wijziging van de applicatie-opslag nodig. Eerdere foutlogs blijven bewaard en gelden niet als succes.

De werkelijk gebruikte omgeving: Node 24.19.0, Python 3.12.14, Playwright 1.62.1, Chromium 154 via `/usr/bin/chromium` en echte Playwright-WebKit 26.5 v2336 onder `/workspace/.oefenlab-browsers`. Zowel `REKENLAB_BROWSER` als `REKENHUIS_BROWSER` was ingesteld. WebKit-bibliotheken zijn lokaal uitgepakt. Linux-viewportproeven, geen fysieke iPhone/Safari-app of echte schermlezer.

## Exacte resterende blokkades

1. **De volledige nieuwe meetbrowseringang is niet bevestigd afgerond.** Chromium/vijf breedtes was afgerond en WebKit was tot de 768px-matrix gevorderd. Het totaal van 900 gevallen heeft geen gecontroleerd eindresultaat. De al doorlopen reeksen en losse groene regels vervangen geen groen totaal.
2. De bestaande `browser-language.cjs`-ingang had zijn 80 eigen gevallen doorlopen, maar de verplichte 4A-kindmatrix was nog niet bevestigd afgelopen. De aanvullende decimale ingang was nog niet bevestigd gestart. Geen groen totaal geclaimd.
3. De **volledige samengestelde mobiele ingang op de 60-kandidaat moet nog worden uitgevoerd**, inclusief antwoordtoestanden, gedeelde Rekenhuis-navigatie en volledige 4B/4C/4D-kinderen. Uitvoeren met een echte tijdmeting op een rustige machine; een afgebroken ingang telt niet.
4. Laatste lokale logs, de 68 definitieve screenshots, de actieve matrix en verdere documentatie zijn nog niet allemaal op GitHub veiliggesteld. Hun aanwezigheid moet na herstel opnieuw worden gecontroleerd; onvoltooide logs zonder exitbestand tellen niet.
5. De huidige Actions op deze draft zijn **skipped**, dus geen geldige vrijgave: [Rekenlab 40824719437](https://github.com/jtreinders/Oefenlab/actions/runs/40824719437) en [Controle en zip 40824719442](https://github.com/jtreinders/Oefenlab/actions/runs/40824719442). Pas na volledige lokale acceptatie gereed zetten en werkelijke groene vereiste checks afwachten.

## Volgende uitvoerbare stap

Herstel toegang tot de bestaande werkboom `/workspace/Oefenlab-4e-integratie`, controleer eerst `git status` en bewaar alle ongepushte wijzigingen en logs; **geen reset, force-push of overschrijven**. Vergelijk met `5ddcd44`. Controleer eindcodes onder `overdracht/rekenlab-bouwronde4e-integratie/resultaten/`; archiveer onvoltooide uitvoer als diagnose. Stel `beelden-definitief/`, de uitgebreide runtimeproef en documentatie veilig. Als de werkboom ontbreekt: begin een nieuwe eigen checkout vanaf de gepushte branch en reconstrueer alleen de ontbrekende test-/bewijsaanvullingen.

Voer vervolgens ontbrekende ingangen volledig uit, in het bijzonder `browser-meten.cjs`, de complete taal/4A- en decimale regressie en tenslotte `browser-mobile.cjs` met alle kinderen. Werk acceptatie en beelden bij, controleer actuele main/open PR's opnieuw, push zonder force en zet pas daarna gereed voor werkelijke CI. Merge uitsluitend volgens AGENTS.md.

[Reeds gepushte overdracht](https://github.com/jtreinders/Oefenlab/blob/codex/rekenlab-4e-integratie-60/overdracht/rekenlab-bouwronde4e-integratie/overdracht.md) · [vaardighedencontract](https://github.com/jtreinders/Oefenlab/blob/codex/rekenlab-4e-integratie-60/overdracht/rekenlab-bouwronde4e-integratie/vaardighedencontract.md) · [omgeving](https://github.com/jtreinders/Oefenlab/blob/codex/rekenlab-4e-integratie-60/overdracht/rekenlab-bouwronde4e-integratie/omgeving.txt). Deze bijgewerkte PR-beschrijving is leidend voor de blokkadestatus.

**Grenzen behouden:** rk.m.001/.002/.010 en rk.v.008 inactief; geen verwijderde sessies, gewijzigde beloningen, andere labs, hosting, secrets of workflows. Nachtpublicatie blijft uitgeschakeld zoals in #272; geen handmatige publicatie. Open andere PR's #277 en #287 zijn geïnventariseerd en niet gewijzigd.
