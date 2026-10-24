# Oefenlab — ontwerpwerkregister

## Actuele nulmeting — 24 oktober 2026

Statusvaststelling op onderzoeks-main `4b40b0466d582608af96e8a6038f05166190783e`, werkbranch `controle/fase1-nulmeting-20261024`. Live manifest: `2b2a4622c5655c951f3df214b05ad36eded1216a`, gepubliceerd 23 oktober 21:39:39 UTC. **901/901 manifestbestanden via HTTP bereikbaar en SHA-256 correct**; geen bewijs van releasevermenging. Main loopt voor op hosting. Volledig onderzoek, reproducties, testgrenzen en prioriteiten: [FASE1-NULMETING-20261024.md](FASE1-NULMETING-20261024.md).

Deze actuele vaststelling gaat voor de historische statuszinnen hieronder, zoals “#108 open”, “niet live”, “Waterlab 404” en “nog geen sitemap”. De historische tekst blijft integraal behouden. Een status Gepubliceerd geldt alleen voor de genoemde live inhoud, niet automatisch voor latere mainwijzigingen. Voor deze nulmeting wordt **Geblokkeerd** toegevoegd: een noodzakelijke controle of functie kan binnen de huidige opdracht/omgeving niet worden voltooid. Andere statussen behouden hun eerdere betekenis.

| ID | Werkpunt | Status | Actueel bewijs / bereik | Vervolg |
|---|---|---|---|---|
| D1 | Ontwerpstandaard | Gereed voor controle | #106/#108 gemerged; document bevat historische formulering dat homepage nog niet vervangen is | Eigenaar beoordeelt; nieuwe B2-opdracht baseert zich op bestaande B |
| H1 | Homepage B als richting/productie | Gepubliceerd | B op live `2b2a462`; #105/#108 gemerged, #113 gesloten zonder merge | Geen nieuwe vervanging op basis van oude proef |
| H2 | Licht ruitjespapier, vakkleuren, beelden | Gepubliceerd | Live 37/37 beelden gedecodeerd op vijf breedtes; main 38/38 lokaal | Nieuw Weerlab na toegestane release opnieuw controleren |
| H3 | Bricolage / Atkinson | Getest | Lokale font-/typografietest groen; live fonttest en visuele inspectie groen | Fysieke apparaten blijven open |
| H4 | Zelfstandig Rekenen | Gepubliceerd | Eigen tegel; Rekenhuis en Rekenmachinehelpdesk, bestaande URL’s behouden | Inhoudelijke acceptatie |
| H5 | Zoeken, vak, niveau, type | Getest | 24/24 lokale regressiegroepen; live filters afzonderlijk met live catalogus getest | Inhoudelijke niveauvalidatie apart |
| H6 | Fragmenten, reset, varianten, terugnavigatie | Getest | Lokale regressie groen; live reset/focus/vakkeuze en 40 hoofd-/variantbestemmingen getest | Behoud in B2; geen URL-wijziging |
| H7 | Niveaugegevens | Open besluit | 13 ontbrekende niveaus; nieuw Weerlab-label Onderbouw niet gemapt, issue #139 | Expliciete inhoudelijke indeling, niet raden |
| H8 | Responsive/toetsenbord | Getest | Chromium lokaal/live: 375/390/768/1280/1920 zonder overloop; focus 3px; springlink/Tab/Enter/reset getest | WebKit geblokkeerd door bibliotheken; echte iPhone/Safari/Android/schermlezer niet getest |
| H9 | Homepagefooter/bronvermeldingen | Gepubliceerd | Live copyright, disclaimer, contact en bronvermelding; geen versienummer. Nieuwe infolinks alleen op main | Gedeelde labfooter en vindbaarheid apart beoordelen |
| H10 | Implementatieplan | Gereed voor controle | Historische voorbereiding; implementatie #108 inmiddels gemerged en B live | B2 opnieuw afbakenen op actuele main |
| H11 | Merge/publicatie homepage B | Gepubliceerd | #108 gemerged; live HTTP/hash/browserbewijs. Dit is geen nieuwe toestemming of afsluiting | Fase 1 expliciet laten goedkeuren |
| S1 | SEO-nulmeting/Search Console | Gereed voor controle | Actuele nulmeting gereed; geen Search Console-toegang/indexeringsmeting | Eigenaar beoordeelt en regelt toegang |
| S2 | Technische SEO-basis | Gepubliceerd | #120 gemerged; robots/sitemap/canonical live; 40 sitemapdoelen 200 | Waterlab toevoegen voorstellen; www-consolidatie en appmetadata open |
| S3 | Nieuwe informatie-/vakpagina’s | Gereed voor controle | #131/#132/#133/#142 gemerged; negen pagina’s lokaal aanwezig, live 404 | Na release live testen; #134/#136/#137 overlappen met #142 |
| S4 | Vakinfo-links homepage | Gereed voor controle | #141 open concept, niet op onderzoeks-main of live | Review na #142; geen overlap overschrijven |
| F1 | Disclaimer | Gepubliceerd | Live oudere tekst; #130-aanvulling nog niet live | Bedoelde release kiezen en na akkoord nacontroleren |
| F2 | Privacy-inventarisatie | Open besluit | Privacytekst voorlopig; gerichte reeks zonder externe requests is geen volledige audit | Browseropslag/cookies/diensten/hostingbeleid onderzoeken |
| F3 | Footer in afzonderlijke labs | Gereed voor controle | Afspraak #99 nog onvolledig; gedeeld terugscript maakt geen disclaimerfooter, Waterlab mist disclaimerlink | Afzonderlijk voorstel; beschermde labs respecteren |
| F4 | Siteversie | Geblokkeerd | Manifestmakers schrijven geen siteversie; live footer leeg | Afzonderlijke goedgekeurde script/workflowwijziging nodig |
| F5 | Waterlab | Gepubliceerd | Beeld/app 200, hashes gelijk aan main; werkvormen/fase/3D live bediend | Oude 404-vermelding achterhaald; sitemapaanvulling voorstellen |
| F6 | Straling-codeveld | Getest | Main gemaskeerd/neutraal; live nog oude vraag. Ongeldige code geweigerd | #130 nog niet gepubliceerd; geen labwijziging in nulmeting |
| F7 | Straling-afscherming | Open besluit | Hoog risico: antwoord in live LEESMIJ; directe HTML 200; browser zonder code gaat terug naar ingang | Besluit Plesk-beveiliging/nieuwe code; geen toegangscode in rapport |
| F8 | Betrouwbare publicatienacontrole | Gereed voor controle | SFTP per bestand gecontroleerd, geen release-atomiciteit/publieke HTTP-gate; aanbevelingen in nulmeting | Aparte scope/goedkeuring; workflows ongewijzigd |
| F9 | Afsluiting fase 1 | Open besluit | Advies: eerst hoge risico’s/herstel en acceptatiepunten beoordelen | Wacht op expliciete goedkeuring; geen herstel/afsluiting uitgevoerd |

L1–L6 en O1–O3 blijven inhoudelijk de bestaande afspraken/besluiten; deze nulmeting voert geen labmigratie, hernoeming of fontvervanging uit. De neutrale opdrachtkaart en behoud van voortgang zijn geen sitebreed getest resultaat.

Validatie: repositorycontrole 96 HTML/38 onderdelen/9 groepen groen; audit-controleregels en SEO-controle groen; lokale homepage 24/24; volledige sitebrowser 80 pagina’s in orde met twee bekende Schakelingenlab-overloopwaarschuwingen. Live vergelijking tegen main: 11/24 groen, 13/24 rood, verklaard/afgebakend als releaseverschil en vervolgteststaat; aparte live filters/beelden/bediening slagen. Geen claim van live/main-gelijkheid of echte Safari/iPhone-test.

## Historische registerinhoud — ongewijzigd bewaard

# Oefenlab — ontwerpwerkregister

Bijgewerkt: 23 oktober 2026. Basis: actuele GitHub-main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`, ook lokaal aanwezig. Werkbranch: `design/homepage-b-productie`. De nog niet gemergede documentatie uit PR #106 is bewust als basis meegenomen; opdracht 2 autoriseert de implementatie op deze afzonderlijke branch, geen merge of publicatie. Dit register beschrijft uitvoering; alleen [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md) legt de actuele ontwerpafspraken vast.

## Vaste statussen

Elk werkpunt heeft precies één status: **Afgesproken**, **In ontwikkeling**, **Gereed voor controle**, **Getest**, **Gepubliceerd** of **Open besluit**. De kolom bereik vermeldt afzonderlijk of iets in productiecode, proefcode of alleen documentatie staat. Getest betekent alleen de genoemde testdekking. Gepubliceerd vereist bewijs van de hosting; een merge naar main is daarvoor niet voldoende.

## Actuele werkpunten

| ID | Werkpunt | Status | Bereik en bewijs | Vervolg |
|---|---|---|---|---|
| D1 | Centrale ontwerpstandaard | Gereed voor controle | Documentatie in deze PR; afspraken van eigenaar geconsolideerd | Eigenaar controleert document |
| H1 | Homepage B als richting | Gereed voor controle | Eerste versie (#105) staat op main, nog niet live; deze branch vervangt die door de versie van #108 | Visuele acceptatie en afzonderlijke vrijgave |
| H2 | Licht ruitjespapier, bestaande vakkleuren en kaartbeelden | Getest | Voorgestelde productiehomepage; alle originele beelden laden | Na toegestane release ook live controleren |
| H3 | Bricolage-koppen en Atkinson-tekst/bediening | Getest | Werkelijk lokaal geladen in nieuwe `site/index.html` | Fysieke apparaten accepteren |
| H4 | Zelfstandig vak Rekenen | Getest | Echte VAKKEN-registratie; twee items heringedeeld, app-URL’s behouden | Samen met nieuwe homepage vrijgeven |
| H5 | Vaknavigatie, zoeken, type- en niveaufilters | Getest | Nieuwe homepage; exacte labels én school-/leerjaargroepen; onbekenden blijven zichtbaar in brede filters | Inhoudelijke en gebruiksacceptatie |
| H6 | Oude/nieuwe fragmenten, geschiedenis, reset en variantlinks | Getest | Nieuwe homepage en gedeelde teruglinks; oude #wiskunde omvat ook voormalig rekenaanbod | Na release live controleren |
| H7 | Betekenisvolle niveaugegevens | Getest | Expliciete vertaling van bestaande labels in `homepage-niveaus.js`; geen leerjaren of niveaus geraden | Ontbrekende gegevens later inhoudelijk beoordelen |
| H8 | B responsive en toetsenbord | Getest | Chromium: 11 breedtes 320–1920px, alle vakken; touch, landscape, labels, focus en contrast | Echte Safari/iPhone, Android, schermlezer en zoom open |
| H9 | Productie-inbouw inclusief SITE-naam/footer/bronvermeldingen | Getest | Nieuwe homepage behoudt deze velden, onderwerpsecties, varianten, beelden en vraaglabels | Eigenaar beoordeelt voorgestelde homepage |
| H10 | Homepage-B-implementatieplan fase 2 | Gereed voor controle | Implementatie op afzonderlijke branch; testbewijs en grenzen hieronder | Concept-PR beoordelen |
| H11 | Merge/publicatie nieuwe homepage | Open besluit | Geen releaseakkoord; geen hostingpublicatie uitgevoerd of vastgesteld | Expliciete toestemming vereist |
| L1 | Uitleg → Oefenen → Vrij proberen en werkvormkleuren | Afgesproken | Labdemo aanwezig; gedeelde CSS gebruikt nog vakkleur voor actieve tabs | Per lab analyseren; geen automatische toepassing |
| L2 | Korte beschrijving, Hulp en feedback | Afgesproken | Demo; geen bewijs van sitebrede toepassing | Per goedgekeurd lab inhoud en toegankelijkheid toetsen |
| L3 | Behoud invoer en voortgang bij wisselen | Getest | Demo bewaart antwoord/feedback; dit bewijst geen gedrag van alle labs | Per lab testen, ook vrije invoer en voortgang |
| L4 | Neutrale opdrachtkaarten | Afgesproken | Demo wijkt af: `.content-o` gebruikt groene achtergrond | Voor pilot corrigeren binnen goedgekeurde scope |
| L5 | NaSk Startlab als eerste analysekandidaat | Afgesproken | Geen labcode gewijzigd | Actuele bronnen lezen, voorstel en afzonderlijk scope-akkoord |
| L6 | Beschermde en referentieapps behouden | Afgesproken | Straling/Reflections onaangeroerd; Stoffenlab/Formulelab/Reactielab niet gewijzigd | Referenties niet restylen zonder aparte toestemming |
| O1 | Naam Oefenlab en achtervoegsel -lab | Open besluit | Alleen onderzoek, geen hernoeming | Leerlingbegrip, herkenbaarheid en vindbaarheid onderzoeken |
| O2 | Atkinson Hyperlegible Next | Open besluit | Geen vervanging doorgevoerd | Alleen met echte fonts apart beoordelen |
| O3 | Nieuwe vakken zonder aanbod | Open besluit | Geen lege Nederlands-ingang toegevoegd | Eerst inhoudelijk aanbod |
| S1 | SEO-nulmeting en Search Console-voorbereiding | Gereed voor controle | [SEO-PLAN.md](SEO-PLAN.md); uitsluitend documentatie | Voorkeurs-URL’s en hostingbeleid vaststellen |
| S2 | Sitemap, robots, canonical, metadata en onderwerpstartpagina’s | Afgesproken | Aanbevolen vervolg; niets publiek toegevoegd | Afzonderlijke scope en vrijgave; beschermde apps uitsluiten |

**Productiecode versus publicatie:** `site/index.html` op deze werkbranch bevat homepage B, inclusief zoeken, filters, fonts en bronvermeldingen. De catalogus registreert Rekenen zelfstandig. Op main staat sinds 14:53 UTC de eerste versie uit #105; deze branch vervangt die. Niets hiervan is al gepubliceerd. De bestaande online website blijft staan. Geen werkpunt krijgt status Gepubliceerd zonder hostingbewijs.

## Actuele PR-controle en samenwerking

Via GitHub gecontroleerd op 23 oktober 2026 (UTC):

| PR | Actuele status | Mergecommit | Betekenis |
|---|---|---|---|
| [#85](https://github.com/jtreinders/Oefenlab/pull/85) | Gemerged 07:05:50 | `6a8e19e` | Ontwerpstudie op main |
| [#93](https://github.com/jtreinders/Oefenlab/pull/93) | Gemerged 09:08:26 | `1b7070a` | Deelbare vaklinks in proef |
| [#102](https://github.com/jtreinders/Oefenlab/pull/102) | Gemerged 13:13:31 | `ca6d274` | Navigatieherstel, fonts, beeldenfallback en gerichte tests in proef |
| [#103](https://github.com/jtreinders/Oefenlab/pull/103) | Merge aangetroffen op actuele main | `689fd74` | Latere Reactielab-wijziging behouden; deze opdracht wijzigt die niet |
| [#97](https://github.com/jtreinders/Oefenlab/pull/97) | Gemerged 14:19:58 | `e89018d` | Rekenlab-overdracht; geen overlap |
| [#104](https://github.com/jtreinders/Oefenlab/pull/104) | Gemerged 14:53:05 | `e253866` | Zo leer je dit; geen overlap met de homepage |
| [#105](https://github.com/jtreinders/Oefenlab/pull/105) | **Gemerged 14:53:44** | `0cfae86` | Homepage B (eerste versie) op main, nog niet gepubliceerd. **Wordt door #108 vervangen** (zie Mergestatus hieronder) |
| [#106](https://github.com/jtreinders/Oefenlab/pull/106) | Open | — | Ontwerpdocumentatie; volledig opgenomen in #108 |
| [#107](https://github.com/jtreinders/Oefenlab/pull/107) | Gemerged 14:54:30 | `9a657f3` | Formulelab; geen overlap |
| [#108](https://github.com/jtreinders/Oefenlab/pull/108) | Open, conflicten met main opgelost | — | Opvolger van #105: homepage B met zelfstandig Rekenen en leerjaarfilters |

De lokaal verouderde `origin/main` wees nog naar een oudere commit; `git fetch` kon de proxy niet bereiken. Daarom GitHub-main via connector gecontroleerd en vergeleken met lokale HEAD. Branch en concept-PR worden via de connector op de gecontroleerde basis gezet. De publicatiemarkering `gepubliceerd` wees bij controle op `ed464013c5c2061b6c11b518e9c668fc92ebf1ec` (merge PR #94), niet op actuele main. Dit is workflowbewijs, geen live visuele controle. Geen werk van Claude of andere sessies teruggedraaid; auteurschap is niet uit bestandsnamen afgeleid.

## Tegenstrijdigheden opgelost of afgebakend

- Oud register zei “PR #102 niet gemerged”: inmiddels wel gemerged. Dat bewijst geen vervanging van de homepage of hostingpublicatie.
- Oud toetsplan zei mock-ups zonder cataloguskoppeling en verlies van demo-invoer: actuele code leest ONDERDELEN/VAKKEN en bewaart demoantwoord/feedback.
- Voorstel vroeg nog A/B en zelfstandig Rekenen te kiezen: B en zelfstandig Rekenen zijn nu afspraken.
- AGENTS.md noemt de eerdere tabvolgorde; de nieuwe standaard legt de expliciete opdracht vast zonder bestaande apps automatisch te wijzigen.
- Lettertypen staan lokaal, maar de productiehomepage gebruikt systeemfonts; aanwezigheid is geen toepassing.
- Letterlijke niveaulabels werken technisch, maar zijn geen genormaliseerde niveau-indeling.
- De demo-opdracht is groen; de afgesproken opdrachtkaart is neutraal. Geen stilzwijgende CSS-migratie.

De vorige registerinhoud, inclusief uitvoeringen G/H/I en CI-bewijs van PR #102, staat ongewijzigd onder een historisch voorblad in [ONTWERP-WERKREGISTER-HISTORISCH-20261023.md](ONTWERP-WERKREGISTER-HISTORISCH-20261023.md). Voorstel en oorspronkelijk toetsplan zijn eveneens als historisch gemarkeerd. Zij zijn geen tweede bron van actuele afspraken.

## Historisch bewijs — documentatieronde fase 1

- `python3 tools/controleer.py --rapport controlerapport.json`: geslaagd, 84 HTML-bestanden, 37 onderdelen in 8 catalogusgroepen; geen fouten. Rapport wordt als documentatiebewijs onder `overdracht/controles-ontwerpstandaard/` bewaard.
- `python3 bronnen/tests/audit-controles.py`: geslaagd.
- Bestaande `site/ontwerp/tests/homepage-b.cjs`: **18/18 controlegroepen geslaagd**, systeem-Chromium 154.0.8037.57 en lokale HTTP-server. Playwright geladen uit de aanwezige Python-driver; alleen tijdelijke launcher buiten repository gebruikt om `/usr/bin/chromium` te selecteren. Testcode en website niet aangepast.
- Alle 37 beelden laden, inclusief Waterlab; 40 unieke hoofd-/variantbestemmingen bereikbaar. Alle lokale fontfaces geladen; geen onverwachte HTTP-fouten, externe verzoeken of JavaScript-fouten. Een geforceerde afbeeldingsfout is apart getest en herstelt naar leesbare fallback.
- Zoek-/filtercombinaties, oude/nieuwe/ongeldige fragmenten, terug/vooruit, reset, focus, contrast, negen breedtes en beperkte regressie van A en labdemo slagen. Dit bewijst geen volledige WCAG-conformiteit of inhoudelijke werking van de individuele labs.
- SEO-broninventarisatie: 84 HTML, 15 redirects, alle titels aanwezig, 36 ontbrekende beschrijvingen (21 bij niet-redirects), geen canonicals, geen sitemap.xml/robots.txt. Geen live-indexeringsmeting.
- Volledige `tools/browsertest.py`: geslaagd, 68 pagina’s in orde; twee bekende overloopwaarschuwingen op 390px bij Schakelingenlab (615px) en practicum (567px). Geen JS-fouten, externe verzoeken of ontbrekende bestanden. Standaardstart blokkeerde eerst op sandboxserver en daarna ontbrekende standaard Playwright-browser; heruitvoering met lokale server buiten sandbox en aanwezige systeem-Chromium, zonder repositorycode te wijzigen.
- Handmatig: fysieke iPhone/Safari, Android, schermlezer, docent-/leerlingacceptatie en live hosting nog niet uitgevoerd. Die blijven vrijgavevoorwaarden.

## Implementatieronde fase 2 — opdracht 2

### Basis en samenwerking

- Actuele main bij start: `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`.
- Tijdens eindcontrole is #97 gemerged; main staat nu op `e89018dac6b50f69bd62f54cfab874fff3d9aaec`. Alleen een nieuw Rekenlab-overdrachtsdocument, ongewijzigd meegenomen; geen sitecodeverschil.
- Open PR’s bij start gecontroleerd: #97 (Rekenlab-documentatie), #104 (leeromgeving), #105 (overlappende homepage-implementatie) en #106 (ontwerpconsolidatie). Branchlijst eveneens gecontroleerd.
- #106 is niet gemerged: de nieuwe branch bevat diens vastgepinde documentatieboom `39001bd097091744221e6beaa238588439fb1dcc` / remote commit `3aad452d239979c605351573b1d19b38aea99bb4`. Er wordt niet stilzwijgend vanaf alleen oude main gewerkt.
- Bestaande homepagecode uit #105 op `c71f9999c182761090a0d997833ccfe9ac7eaa47` gelezen en gericht hergebruikt. Dit voorkomt het opnieuw bouwen van reeds uitgewerkte navigatie, onderwerpkaarten, fonts en tests. De huidige ronde voegt de echte Rekenen-catalogusregistratie, gedeelde teruglinkcorrectie, gestructureerde leerjaren en bredere regressiecontrole toe.
- Geen bestaande branch of PR aangepast, gesloten of gemerged. #105 blijft een overlappend alternatief en moet niet daarnaast ongecontroleerd worden gemerged. #106 kan eerst worden beoordeeld/gemerged; deze opvolg-PR bevat zijn documentatie als voorouder en actualiseert dit register.

### Geïmplementeerd

- Nieuwe homepage in `site/index.html`, met aparte `homepage.css`, `homepage.js` en `homepage-niveaus.js`. Geen proefteksten of vergelijkingslinks op de productiehomepage.
- Echte Rekenen-registratie in `onderdelen.js`; uitsluitend Rekenhuis en rekenmachinehelpdesk heringedeeld. Geen appbestand of afbeelding verplaatst/hernoemd. Scheikundig rekenen blijft Scheikunde.
- Onderwerpsecties, alle hoofd-/variantlinks, oorspronkelijke kaartteksten en niveaulabels, vraagmarkering en SITE-titel/bronvermeldingen behouden. Alle oude vakkleuren gelijk; Rekenen gebruikt de bestaande proefkleur #0e7490.
- De gedeelde `terug.js` koppelt alleen de twee bestaande rekenpaden aan #rekenen. Alle overige routes houden hun eerdere gedrag. Individuele labs, Straling/Reflections, referentieapps, gedeelde CSS, tools en workflows zijn niet gewijzigd.
- Oude #wiskunde-links behouden ook het voormalige rekenaanbod; nieuwe #vak-wiskunde-links kiezen uitsluitend Wiskunde. Andere oude vakfragmenten en nieuwe #vak-varianten blijven werken. Fout gecodeerde fragmenten blokkeren de homepage niet.
- Niveaus zijn expliciet uit bestaande labels vertaald naar gekoppelde doelgroepen met onderwijssoort en, uitsluitend waar genoemd, leerjaar/leerweg. Havo-vwo krijgt geen verzonnen leerjaar; gemengde labels bewaren hun koppeling. Voorkennis is geen schoolniveau. Nieuwe/onbekende labels blijven onbekend. Onderdelen zonder gegevens blijven in school-/leerjaarfilters zichtbaar met eerlijke kaartlabels; exacte labelfilters selecteren alleen dat label.
- Geen accounts, trackers, externe bronnen of opslag toegevoegd. Filters worden alleen in de browsergeschiedenis bewaard.

### Testresultaten en grenzen

Actuele rapporten: [homepage-b-implementatie/LEESMIJ.md](homepage-b-implementatie/LEESMIJ.md). De oorspronkelijke fase-1-rapporten blijven historisch bewaard. Definitieve resultaten: homepage **24/24**, proef B **18/18**, alle 37 originele kaartbeelden geladen en 40 unieke bestemmingen bereikbaar. Repositorycontrole en auditcontroles geslaagd. Volledige sitebrowsertest: 68 pagina’s in orde met alleen de twee bekende mobiele overloopwaarschuwingen. Elf homepagebreedtes 320–1920px, toetsenbord, labels/focus/contrast, touch/landscape-emulatie, geblokkeerde opslag, submap en teruglinkroutes slagen. Screenshots lokaal bekeken. Geen fysieke iPhone/Safari/Android, andere engine, schermlezer, echte zoom of docent-/leerlingacceptatie uitgevoerd; geen volledige WCAG-conformiteit geclaimd.

Release blijft een **Open besluit**: geen merge, workflowpublicatie of hostingupload uitgevoerd. Eerst beoordeling van deze concept-PR en afzonderlijke expliciete toestemming voor vrijgave.

## Mergestatus en conflictoplossing — 23 oktober 2026

- #105 is om 14:53:44 UTC naar main gemerged, terwijl #108 als opvolger nog open stond. Daardoor gaf #108 conflicten in `site/index.html`, `site/homepage.js`, `site/homepage-niveaus.js`, `site/ontwerp/tests/homepage-b.cjs`, `site/ontwerp/tests/LEESMIJ.md` en dit register.
- Op aanwijzing van de eigenaar is #108 leidend: main is in #108 samengevoegd en bij de vijf sitebestanden is de versie van #108 behouden. `site/homepage.css` was in beide gelijk.
- Vooraf vergeleken: #108 bevat alles uit #105 (foutmelding bij ontbrekende catalogus, oude #wiskunde-links, uitleg bij het niveaufilter, breedtecontrole). De homepagetest van #108 is uitgebreider (11 breedtes 320–1920 px in plaats van 9).
- Werkregister: de nieuwe opzet van #108 is behouden. De oude afsprakentabel van main is vervallen; die afspraken staan nu in [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md). Het afrondingsverslag van #105 staat hieronder als historisch deel.
- Publicatie: online staat `ed46401`. Na een merge van #108 publiceert de nachtcontrole om 23:00 de homepage van #108, maar alleen als alle controles slagen. Zonder merge van #108 gaat om 23:00 de homepage van #105 online.

## Historisch: J. Afronding homepage B (#105) — 23 oktober 2026

Dit deel komt uit PR #105 (gemerged om 14:53:44 UTC) en is ongewijzigd overgenomen. De homepagecode uit #105 is vervangen door die van #108; de bevindingen hieronder blijven als bewijs bewaard.

- Nieuwe eigen branch `design/homepage-b-afronden-20261023` vanaf actuele main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`. PR #93 en #102 allebei gesloten en gemerged; eerdere vermelding van #102 als open gecorrigeerd. Alleen PR #97 stond nog open, zonder overlap. Main opnieuw gecontroleerd vóór de wijzigingscommit; ongewijzigd.
- Op opdracht van de eigenaar is **de voorgestelde definitieve B in `site/index.html` voorbereid op de aparte branch**. Dit is geen publicatie of merge. Nieuwe `site/homepage.css`, `site/homepage.js` en `site/homepage-niveaus.js`; geen wijziging aan labs, catalogus, gedeelde bestanden of workflows.
- Vergelijking met de oude homepage uitgevoerd: merknaam/favicon, `SITE`-teksten en bronvermeldingen, onderwerpgroepen, kaartafbeeldingen, hoofd- en variantlinks, soort/niveau, Straling-label, oude vakfragmenten en Alles behouden. Oud `#wiskunde` behoudt ook Rekenen. Nieuwe Wiskunde- en Rekenen-keuze zijn apart zonder bestanden te verplaatsen. Bricolage-koppen, Atkinson-tekst/bediening, ruitjespapier en bestaande vakkleuren behouden.
- Niveau-indeling: brede groepen Vmbo, Havo/vwo, Voorkennis en Zonder ingedeeld niveau, naast alle letterlijke cataloguslabels. Gemengde labels hebben meerdere groepen. Ontbrekende of nieuwe labels blijven zichtbaar in brede groepen. Geen verzonnen leerjaar en geen catalogusmigratie. Uitleg staat bij het veld.
- **Waterlab-404 verklaard:** live `versie.json` draait commit `ed46401` (11:28:09 Europe/Amsterdam), waarin Waterlab nog niet voorkomt. Beeld en app ontbreken in die Git-tree en dat manifest; actuele main heeft beide. Naam, hoofdletters en cataloguspad zijn correct. Zip- en SFTP-code nemen alle sitebestanden mee. Er is geen aantoonbare codefout om met een padwijziging te herstellen. Herstel van de daadwerkelijke publicatieachterstand vereist expliciet releaseakkoord en is niet uitgevoerd.
- **Browsercontrole: 20/21 groepen geslaagd in Edge 155**, enige rode groep: origineel Waterlab-beeld lokaal niet beschikbaar. Alle 37 registraties en 40 unieke bestemmingen behouden; exacte/brede filters, geschiedenis, reset, toetsenbord, focus, fonts, bronvermeldingen en negen breedtes getest. 36 beelden geladen met 2:1-uitsnede. Geen JavaScript-fouten of externe verzoeken; alleen lokale Waterlab-404. Screenshots op 390/1280 en desktopkaartgroep bekeken. Foutafhandeling zonder catalogus/JavaScript getest; proef A en labdemo werken nog.
- Syntaxcontroles geslaagd. Algemene repositorycontrole op de **gedeeltelijke snapshot**: exitcode 1 met 98 ontbrekend-bestandsmeldingen, alle paden bestaan op actuele GitHub-main; geen fout voor de nieuwe `index.html`. Git-aanmelding voor volledige checkout is niet beschikbaar. Geen volledige sitebrowsertest of nieuwe groene CI geclaimd. Concept-PR houdt de bestaande CI-beperking in stand.
- **Open vóór vrijgave:** originele Waterlab-afbeelding in volledige checkout laden en groene beeldtest; volledige repositorycontrole/CI; andere browserengine en echte iPhone/Android-/schermlezeracceptatie. Daarna expliciet besluit over merge en publicatie. Geen labs gewijzigd, geen URL hernoemd, geen workflow gestart, niets gepubliceerd.

Volledige vergelijking, niveaukeuzes, herstelstappen en verificatiegrenzen: [afrondingsverslag](homepage-b-afronding/LEESMIJ.md). Ruwe [browserresultaten](homepage-b-afronding/results.json), [broncontrole](homepage-b-afronding/broncontrole.json) en screenshots staan erbij. De eerdere groene CI van #102 is geen vrijgave van deze wijziging.


## SEO fase 3A — technische basis, 23 oktober 2026

Status: **Ter controle**, branch `seo/fase-3a`, basis actuele main `ced58de05d7d215d4fde8902e293b9daaed98c96`. Uitvoering expliciet opgedragen; geen merge of publicatie.

- Sitemap (40 live gecontroleerde openbare URL’s), robots.txt, vijf canonicals, homepage-metadata en noindex voor de drie ontwerp-proeven voorbereid.
- Voorkeur `https://jtreinders.nl/`; HTTP → HTTPS werkt, www-consolidatie vraagt nog hostingwerk na vrijgave.
- Live catalogus 39/40 bereikbaar: Waterlab geeft 404 door publicatieachterstand en blijft voorlopig buiten de sitemap. Lokale catalogus en paden behouden.
- Bestaande redirects behouden en gecontroleerd. Straling/Reflections onaangeroerd; bewust niet-indexeerbare/beschermde inhoud uitgesloten.
- Lichte controle herkent nu een eigen canonical als metadata; negatieve regressies bewaken externe scripts/stylesheets.

Alle gewijzigde bestanden, exacte testresultaten, live bewijs en resterende vrijgavepunten: [SEO fase 3A](seo-fase3a/LEESMIJ.md). Dit sluit de technische onderdelen van S2 voor deze scope af als Ter controle; onderwerpstartpagina’s en verdere appmetadata blijven vervolgwerk.

## Publicatie: disclaimer, footer en toegang Straling — 24 oktober 2026

Status: **Gereed voor controle**, branch `herstel/disclaimer-straling-toegang`, basis main `2b2a462`. Geen merge, publicatie of hostingwijziging.

| ID | Werkpunt | Status | Bereik en bewijs | Vervolg |
|---|---|---|---|---|
| P1 | Disclaimerpagina | Gereed voor controle | Op main en gepubliceerd (`gepubliceerd` = `2b2a462`); dubbele terug-link weg, Straling-tekst volgens #99 | Live controleren |
| P2 | Footer homepage | Gepubliceerd | Aanwezig, maar ruim 10 (desktop) tot 20 (telefoon) schermen onder de catalogus | Zichtbaarheid: zie P3 |
| P3 | Footer in alle labs (#99) | Open besluit | Niet uitgevoerd; raakt alle labs via `terug.js` | Besluit JT, aparte PR |
| P4 | Siteversie in footer | Open besluit | `versie.json` bevat geen `siteversie`; footer toont niets | Publicatiescript aanpassen, aparte PR (#99 §5, #100) |
| P5 | Straling: neutraal gemaskeerd codeveld | Gereed voor controle | Code behouden; antwoord uit openbare `LEESMIJ.txt` verwijderd | Accepteren |
| P6 | Straling: afscherming op de server | Open besluit | Alleen JavaScript-drempel; `animatie.html` direct op te halen | Plesk-wachtwoord, zie [straling-toegang.md](straling-toegang.md) |
| P7 | Straling: nieuwe toegangscode | Open besluit | Huidige code kort en raadbaar | JT kiest code via `#maak=` |
