# Oefenlab — ontwerpwerkregister

Bijgewerkt: 23 oktober 2026. Basis: actuele GitHub-main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`, ook lokaal aanwezig. Werkbranch: `design/homepage-b-productie`. De nog niet gemergede documentatie uit PR #106 is bewust als basis meegenomen; opdracht 2 autoriseert de implementatie op deze afzonderlijke branch, geen merge of publicatie. Dit register beschrijft uitvoering; alleen [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md) legt de actuele ontwerpafspraken vast.

## Vaste statussen

Elk werkpunt heeft precies één status: **Afgesproken**, **In ontwikkeling**, **Gereed voor controle**, **Getest**, **Gepubliceerd** of **Open besluit**. De kolom bereik vermeldt afzonderlijk of iets in productiecode, proefcode of alleen documentatie staat. Getest betekent alleen de genoemde testdekking. Gepubliceerd vereist bewijs van de hosting; een merge naar main is daarvoor niet voldoende.

## Actuele werkpunten

| ID | Werkpunt | Status | Bereik en bewijs | Vervolg |
|---|---|---|---|---|
| D1 | Centrale ontwerpstandaard | Gereed voor controle | Documentatie in deze PR; afspraken van eigenaar geconsolideerd | Eigenaar controleert document |
| H1 | Homepage B als richting | Gereed voor controle | Nieuwe `site/index.html` op werkbranch, nog niet op main of live | Visuele acceptatie en afzonderlijke vrijgave |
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

**Productiecode versus publicatie:** `site/index.html` op deze werkbranch bevat homepage B, inclusief zoeken, filters, fonts en bronvermeldingen. De catalogus registreert Rekenen zelfstandig. Dit is nog niet gemerged en niet gepubliceerd. De bestaande online website blijft staan. Geen werkpunt krijgt status Gepubliceerd zonder hostingbewijs.

## Actuele PR-controle en samenwerking

Via GitHub gecontroleerd op 23 oktober 2026 (UTC):

| PR | Actuele status | Mergecommit | Betekenis |
|---|---|---|---|
| [#85](https://github.com/jtreinders/Oefenlab/pull/85) | Gemerged 07:05:50 | `6a8e19e` | Ontwerpstudie op main |
| [#93](https://github.com/jtreinders/Oefenlab/pull/93) | Gemerged 09:08:26 | `1b7070a` | Deelbare vaklinks in proef |
| [#102](https://github.com/jtreinders/Oefenlab/pull/102) | Gemerged 13:13:31 | `ca6d274` | Navigatieherstel, fonts, beeldenfallback en gerichte tests in proef |
| [#103](https://github.com/jtreinders/Oefenlab/pull/103) | Merge aangetroffen op actuele main | `689fd74` | Latere Reactielab-wijziging behouden; deze opdracht wijzigt die niet |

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
