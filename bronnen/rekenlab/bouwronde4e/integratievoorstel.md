# Voorwaardelijk integratieontwerp 4E

Dit document bereidt de vervolgstap voor. Het activeert niets. Een afzonderlijke
integratiebranch en concept-PR mogen volgens deze opdracht pas na geslaagde merge
van #276 worden aangemaakt. Tot die tijd blijft dit ontwerp binnen de bron-PR.
Definitieve integratieselectie: acht IDs volgens acceptatie.md. .001/.010 zijn
als afgebakende bron hersteld, maar blijven buiten deze activering; .002 afzonderlijk.
Productie blijft 52 vaardigheden, versie 2.7.0 en resultaatcontract 1.0.

## Pakketten en volgorde

1. .003/.004/.005: samenhangend pakket lineaire maatconversies, 52→55.
2. .006/.007: dimensionele maten en literbrug, 55→57.
3. .021: tijdseenheden en klokduur, 57→58.
4. .024/.025: drie onbekenden en samengestelde eenheden, 58→60.

Een activatie-PR kiest één concrete set en één geteste nieuwe versie. Bij meerdere
releases krijgt elk nieuw cohort zijn eigen versie en bevroren compatibiliteit.
Niet tussentijds vaardigheden onder dezelfde versie bijplaatsen. .001/.010
kunnen pas na nieuwe acceptatie naar maximaal 62 leiden. Geen claim op 63 door
.002 stilzwijgend mee te tellen. .v.008 blijft inactief.

## Bestanden en registratie

- De bronmakers in bronnen/rekenlab/bouwronde4e blijven canoniek. Ontwerp een
  runtime.mjs als adapter naar het bestaande productiecontract, naast de makers;
  vermijd een parallelle reken- of antwoordengine.
- De latere bronbouw moet uitsluitend de geselecteerde makers, gemeenschappelijke
  functies en adapter naar site/wiskunde/rekenlab/meten4e spiegelen. Productie
  importeert niet de ontwerpfaçade index.mjs met alle elf IDs.
- skills.mjs registreert alleen de vrijgegeven IDs, varianten, primaire bewijscode
  en coveragePolicies. Beslis over een meetmodule via de bestaande modulekeuze;
  controleer alle modulefilters, vrije oefening en adaptieve selectie. Een module
  mag geen generatorroute afvangen die voor bestaande V/G/D-vaardigheden geldt.
- generators.mjs dispatcht de geselecteerde maatmakers expliciet vóór de algemene
  V-route voor .024/.025. De bestaande centrale random-menging en exacte corrector
  blijven leidend. Exporteer geen oplossingen, foutpatronen of hints vóór hulpvraag.
- app.mjs/antwoordpresentatie gebruikt bestaande number/choice-vormen, worker,
  session.mjs, mastery en recovery. Nieuwe details blijven op de eigen app gericht.
- bouwronde1a/bouw.py en bouw-browser.py zouden voor integratie moeten worden
  uitgebreid. Deze beschermde bouwbestanden zijn in deze voorbereidingsopdracht
  niet gewijzigd; neem hun noodzakelijke aanpassing expliciet op in de latere scope.

## Vijf tiers en bewijsstructuren

Neem de acht afzonderlijke tierbeoordelingen uit acceptatie.md over. Verplicht
geen hogere tier uitsluitend op basis van grotere getallen. Voor .021 zijn de
klokvragen in T5 inhoudelijk niet moeilijker dan T4; communiceer de descriptor
per taakfamilie. .025 krijgt een begrensd label “Prijzen per maat”.

| ID | Vereiste primaire spreiding vanaf tier 3 | Concrete aanvullende dekking |
|---|---|---|
| .003 | invullen/fout-herstellen × omzetten/samenvoegen/verschil | factor >1 én <1, relatie m/km |
| .004 | dezelfde zes combinaties | factor 1000 beide richtingen, ton/kg én g/kg |
| .005 | dezelfde zes combinaties | factor 10 en 1000, groter/kleiner |
| .006 | dezelfde zes combinaties | factor 100 en meerdere kwadraatstappen; ha↔m² apart |
| .007 | dezelfde zes combinaties | kubieke factor, literbrug, groter/kleiner |
| .021 | twee varianten × eenheden/uurgrens/middernacht | tijdseenheden beide richtingen, duur én eindtijd |
| .024 | afstand/reistijd/snelheid × km-min/m-min/m-s | alle negen combinaties |
| .025 | kosten/hoeveelheid/tarief × massa/inhoud/lengte | alle negen combinaties; omzetting werkelijk nodig |

Start voor het ontwerp met bestaande G2-grenzen: tier≥3, venster 20,
minstens 12 eerste antwoorden, ≥85% correct en ≥70% zelfstandig, plus minstens
zes verschillende inhoudscasussen en alle verplichte structuren. Deze aantallen
zijn een te toetsen voorstel, geen kalibratieresultaat. Aanvullende richtings- en
relatiedekking moet als echte inhoudsdimensie in bewijs/planner worden vastgelegd;
één coverageKey mag geen toevallig niet gestelde deelhandeling bewijzen.

Vóór activatie moet een plannerproef aantonen dat alle eisen binnen venster 20
bereikbaar zijn, zonder expliciete testforcing en zonder extra hints. Als dit
niet lukt, eerst het pakket/protocol herontwerpen; geen bestaande G2-grenzen
verlagen. Honderd contextwissels tellen nog steeds als één inhoudscasus.

Maak voor de adapter een canonieke inhoudssleutel van primaire ID + genormaliseerde
opgavegegevens en eenheidsrelatie. Verwijder tier, contextzin, seed, optiepositie
en taakvariant als kunstmatige onderscheiders. Bij invullen/fout-herstellen is de
voorgestelde foute uitkomst geen nieuw rekengeval. Handeling blijft apart via
coverageKey vereist. Geen extra evidenceSkills voor voorkennis of conversiestap.

G1 blijft eerste oriëntatie volgens het bestaande contract; G2 gebruikt de
verplichte structuren; G3 herhaalt na de bestaande wachttijd met nieuwe echte
inhoud en zelfstandig eerste antwoord. Historische mastery nooit achteraf
herwaarderen door nieuwe sleutels of nieuwe beleidsregels.

## Mobiele antwoorden, hulp en verbeterpogingen

- Vast eenheidslabel direct naast het getalveld, programmatisch gekoppeld aan de
  toegankelijke naam/beschrijving. Toon m²/m³ met leesbare naam en km/uur,
  euro/kg, euro/l, euro/m zonder te vereisen dat een leerling symbolen typt.
- inputmode=decimal waar passend; exacte breuk mag nodig zijn bij tijdconversie.
  Zorg voor bestaande breukinvoer/toetsenbordroute op telefoon; nooit op een
  eindeloze decimale benadering laten gokken. Komma zichtbaar, punt geaccepteerd.
- Alleen getal in vast veld; suffix geeft gerichte feedback zonder stilzwijgend
  omrekenen. Controleer lege invoer, fout, hint, goed, verbetering en Volgende
  met schermtoetsenbord en Enter. Klokeindtijd gebruikt bestaande keuzevorm.
- Hint 1 strategie, hint 2 concrete relatie, hint 3 uitgewerkte uitkomst. De adapter
  verplaatst bronhints naar de bestaande private answer.hints-route. Niet via een
  openbare data-property lekken. Verbetering verandert het eerste antwoord niet.
- Bewaar bestaande foutcodes/notatieafhandeling. Feedback noemt passende eenheid
  en volgende rekenstap; geen foutoordeel uitsluitend op kleur. De suffixfeedback
  uit de bronfaçade moet in de echte UI-route aantoonbaar behouden blijven.

## Historische compatibiliteit: vrijgave vóór versieaanpassing

1. Op ongewijzigde 52-doelen-main 2.7.0: leg v27-baseline vast, inclusief alle
   actieve varianten × 5 tiers × 500 gemengde seeds en 52 hervatbare saves met hulp.
   Neem volledige modelhash, cohort-ID-lijst, broncommit, generatorversie en fixture-
   bestandhash op. Schrijf met weigering bij bestaand bestand of verkeerde bank.
2. Verifieer herkomst in een schone worktree op die maincommit. De huidige v1,
   v2, v21–v26-fixtures blijven bytegelijk; geen nieuwe verwachte uitkomst afleiden
   uit gewijzigde productiegeneratoren. Een baseline is geen rekenorakel.
3. Vóór nieuwe registratie v27Variants bevriezen; expliciete dispatch en
   session-/recovery-cohortselectie voor 2.7.0 toevoegen. Let op: generators.mjs
   ondersteunt 2.7.0 nu via de actuele versie; alleen het versienummer ophogen
   zou oude saves en de toegestane IDs onjuist behandelen.
4. Alle ondersteunde versies 1.0.0 t/m 2.7.0 exact regenereren, inclusief features,
   vraag-ID, antwoorden, hints, historische coverage en hervatten na elk antwoord.
   Controleer resultaatcontract 1.0 en herhaald indienen van hetzelfde antwoord.
5. Pas na die poort een vrije nieuwe versie kiezen (2.7.0 blijft historisch
   ondersteund), nieuwe cohortset vastleggen en alle regressies herhalen.

## Rekenhuis en beloningen

Geen catalogus, muntbedrag, spelbeloning of opslagschema wijzigen. Behoud bestaande
transport-/resultaatvalidator 1.0 en beheersingsbonroute. Eén primair ID per vraag;
een conversie in .024 geeft geen tweede .003/.021-bon. Hints, verbeteringen,
vrije oefening, herhaalde import, meerdere tabs en hervatten leveren geen extra
betaling. Test echte tienvragenreeksen, G2→herbeheersing en G3 met de bestaande
bonregels. Bekijk de actuele reward-/ID-toelating: een nieuwe allowlist mag pas
met de gekozen cohortversie worden uitgebreid, zonder bestaande labels/bonnen
te herschrijven. Geen Meetlab-import of gedeelde beheersingsbonus toevoegen.

Parallelle Rekenhuis-PR #277 bevat optionele boomweergave, geen afhankelijkheid
voor dit ontwerp. Zijn branch, beelden, winkel en spelbeloningen blijven ongemoeid.
PR #272 raakt publicatie; geen afhankelijkheid en hier geen workflowwijziging.

## Technische acceptatie voor de latere integratie-PR

- Bronmerge #276 geverifieerd; actuele main, open PR's en diff opnieuw gelezen.
- Alleen geaccepteerde IDs geregistreerd; actieve telling exact 52 + gekozen set;
  .001/.002/.010/.v.008 niet via alle-vragen, worker of handmatige parameters bereikbaar.
- Alle vijf tiers/varianten/structuren in bron én runtime met onafhankelijk
  tekstorakel, grenswaarden, foutpatronen en equivalente notaties gecontroleerd.
  Productieadapter mag geen private makeruitkomst als verwacht antwoord gebruiken.
- Tests voor dezelfde inhoud met andere context/tier/keuzevolgorde/variant;
  geen tweede inhoudscredit, wel volledige handelingendekking. Gevarieerde
  adaptieve reeks, onbereikbare dekking en geen onterechte G1/G2/G3-overgang.
- V27-baseline plus alle oudere fixtures exact; reële saves met lopende vraag,
  fout eerste antwoord, hint, verbeterpoging, al voltooide reeks en opslagblokkade.
- Chromium én WebKit: 375/390/430/768/1280 px; alle nieuwe IDs, vijf tiers en elke
  antwoordvorm. Controleer geen horizontale scroll, zichtbare focus, namen/labels,
  toetsenbord, lange prompts, eenheden, Enter/Volgende en aanklikbare keuzes.
- Per engine ten minste één volledige zelfstandige reeks per nieuw ID en één
  geholpen/foute reeks per antwoordvorm; herladen op elke antwoordtoestand,
  worker-/MIME-route, twee tabs, export/import en herhaalde Rekenhuis-ontvangst.
- Bestaande browser.cjs, browser-mobile.cjs (inclusief 4B/4C/4D), language,
  decimals en zes Rekenhuis-suites groen; geen engine/suite stilzwijgend skippen.
- Repositorycontrole, beide Rekenlab-bouwcontroles, Rekenhuis-bouwcontrole,
  modeltests, bronregressies en diff --check groen. Geen fixturevernieuwing om
  een regressie te maskeren. Concrete loglinks en exacte commit in overdracht.
- Vereiste GitHub Actions op de definitieve PR-head werkelijk success; skipped,
  ontbrekend, alleen lokaal groen of een oude head is geen merge-GO.

Fysieke Safari-/Android-/schermlezerproeven zijn niet hetzelfde als WebKit-emulatie;
rapporteer die beperkingen zonder een formele toegankelijkheidsclaim.
