# Oefenlab — ontwerpwerkregister

Bijgewerkt: 23 oktober 2026. Basis: actuele GitHub-main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`, ook lokaal aanwezig. Werkbranch: `design/standaard-en-implementatieplan`. Dit register beschrijft uitvoering; alleen [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md) legt de actuele ontwerpafspraken vast.

## Vaste statussen

Elk werkpunt heeft precies één status: **Afgesproken**, **In ontwikkeling**, **Gereed voor controle**, **Getest**, **Gepubliceerd** of **Open besluit**. De kolom bereik vermeldt afzonderlijk of iets in productiecode, proefcode of alleen documentatie staat. Getest betekent alleen de genoemde testdekking. Gepubliceerd vereist bewijs van de hosting; een merge naar main is daarvoor niet voldoende.

## Actuele werkpunten

| ID | Werkpunt | Status | Bereik en bewijs | Vervolg |
|---|---|---|---|---|
| D1 | Centrale ontwerpstandaard | Gereed voor controle | Documentatie in deze PR; afspraken van eigenaar geconsolideerd | Eigenaar controleert document |
| H1 | Homepage B als richting | Afgesproken | Alleen `site/ontwerp/`; `site/index.html` is de bestaande homepage | Fase 2 uitvoeren volgens implementatieplan |
| H2 | Licht ruitjespapier, bestaande vakkleuren en kaartbeelden | Getest | Productiebron heeft deze kenmerken al; B eveneens; alle 37 B-beelden laden lokaal | Na release ook live verifiëren |
| H3 | Bricolage-koppen en Atkinson-tekst/bediening | Getest | B werkelijk geladen met lokale fonts; productiehomepage gebruikt systeemfonts | Gericht implementeren op nieuwe homepage |
| H4 | Zelfstandig vak Rekenen | Afgesproken | Proefadapter deelt twee Wiskunde/rekenen-items in; geen echte VAKKEN-registratie | Catalogusmigratie, paden behouden |
| H5 | Vaknavigatie, zoeken, typefilter, letterlijke niveaulabels | Getest | Alleen proef; 18/18 gerichte controlegroepen met actuele catalogus | Productie-inbouw en niveauverbetering |
| H6 | Oude/nieuwe fragmenten, geschiedenis, reset en variantlinks | Getest | Alleen proef; alle 40 unieke hoofd-/variantbestemmingen lokaal bereikbaar | Rootpaden en bestaande teruglinks opnieuw toetsen |
| H7 | Betekenisvolle niveaugegevens | In ontwikkeling | Voorbereidend model beschreven; 9 niet-lege vrije labels, 13 registraties zonder label; geen cataloguswijziging | Inhoudelijk inventariseren, daarna gestructureerd filter |
| H8 | B responsive en toetsenbord | Getest | Chromium: 9 breedtes 375–1920px, labels/focus/44px-doelen; geen fysieke iPhone | Safari/iPhone, Android, schermlezer, 320px en echte zoom nog accepteren |
| H9 | Productie-inbouw inclusief SITE-naam/footer/bronvermeldingen | Afgesproken | Alleen technische lijst; proef mist deze onderdelen en onderwerpsecties | Behoud inventariseren en gericht inbouwen |
| H10 | Homepage-B-implementatieplan fase 2 | Gereed voor controle | [Concrete lijst](HOMEPAGE-B-IMPLEMENTATIEPLAN.md), geen vervanging homepage | Afzonderlijke fase-2-branch en concept-PR |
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

**Productie versus publicatie:** `site/index.html` bevat ruitjespapier, vakkleuren, kaartbeelden, niveaulabels, varianten en bronvermeldingen. Zoeken, B-fonts, zelfstandig Rekenen en B-navigatie staan alleen in de proefcode. Deze opdracht stelt geen nieuwe visuele keuze als live gepubliceerd vast; daarom heeft geen werkpunt ten onrechte status Gepubliceerd.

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

## Controles van deze documentatieronde

- `python3 tools/controleer.py --rapport controlerapport.json`: geslaagd, 84 HTML-bestanden, 37 onderdelen in 8 catalogusgroepen; geen fouten. Rapport wordt als documentatiebewijs onder `overdracht/controles-ontwerpstandaard/` bewaard.
- `python3 bronnen/tests/audit-controles.py`: geslaagd.
- Bestaande `site/ontwerp/tests/homepage-b.cjs`: **18/18 controlegroepen geslaagd**, systeem-Chromium 154.0.8037.57 en lokale HTTP-server. Playwright geladen uit de aanwezige Python-driver; alleen tijdelijke launcher buiten repository gebruikt om `/usr/bin/chromium` te selecteren. Testcode en website niet aangepast.
- Alle 37 beelden laden, inclusief Waterlab; 40 unieke hoofd-/variantbestemmingen bereikbaar. Alle lokale fontfaces geladen; geen onverwachte HTTP-fouten, externe verzoeken of JavaScript-fouten. Een geforceerde afbeeldingsfout is apart getest en herstelt naar leesbare fallback.
- Zoek-/filtercombinaties, oude/nieuwe/ongeldige fragmenten, terug/vooruit, reset, focus, contrast, negen breedtes en beperkte regressie van A en labdemo slagen. Dit bewijst geen volledige WCAG-conformiteit of inhoudelijke werking van de individuele labs.
- SEO-broninventarisatie: 84 HTML, 15 redirects, alle titels aanwezig, 36 ontbrekende beschrijvingen (21 bij niet-redirects), geen canonicals, geen sitemap.xml/robots.txt. Geen live-indexeringsmeting.
- Volledige `tools/browsertest.py`: geslaagd, 68 pagina’s in orde; twee bekende overloopwaarschuwingen op 390px bij Schakelingenlab (615px) en practicum (567px). Geen JS-fouten, externe verzoeken of ontbrekende bestanden. Standaardstart blokkeerde eerst op sandboxserver en daarna ontbrekende standaard Playwright-browser; heruitvoering met lokale server buiten sandbox en aanwezige systeem-Chromium, zonder repositorycode te wijzigen.
- Handmatig: fysieke iPhone/Safari, Android, schermlezer, docent-/leerlingacceptatie en live hosting nog niet uitgevoerd. Die blijven vrijgavevoorwaarden.
