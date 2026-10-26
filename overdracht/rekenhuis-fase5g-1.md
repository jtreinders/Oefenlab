# Rekenhuis fase 5G-1 — levels en verzamelalbum

24 oktober 2026. Werkkaart: **Ter controle**. Branch `feature/rekenhuis-fase5g-1`.
Basis: actuele main `afdab62ad38952c2e5b7464efe6a610e73f26eae`.
Geen merge of publicatie. Deze oplevering implementeert de uitdrukkelijk
gevraagde technische basis, niet de gehele economische uitrol van 5F.

## Voorbereiding en samenloop

AGENTS.md, ontwikkelafspraken, overdrachten 5D/5E/5F en de bijbehorende
balans-/bouwvoortgang-/voortgangsmodellen zijn als basis gebruikt. Productieregels
blijven leidend. De declaratieve 5F-definities worden met een automatische
vergelijking tegen de onderzoeksdefinities bewaakt.

Main is opgehaald en onafhankelijk via GitHub gecontroleerd. Open PR's #162
(homepagevoorstel) en #171 (SEO) bevatten geen parallelle Rekenhuis-implementatie.
Alle acht gevonden Rekenhuis-branches zijn afzonderlijk tegen main vergeleken:
docs/fase4d, feature/fase1, fase2, fase4, fase4d-tuin, visual-quality,
rekenlab-rekenhuis-fase5a en test/fase5b. Alle acht hebben **nul commits vóór
main** en bevatten dus geen nieuwe concurrerende wijzigingen.

## Wat werkt

- `progression-config.mjs`: twintig levels, XP-grens `8 × L × (L−1)`, tachtig
  geadministreerde rechten, tien exact gedefinieerde sets (definitieversie 1).
  Toekomstige artikelnamen zijn alleen beschrijvende previewgegevens.
- `progression.mjs`: aparte XP en bewijshistorie per unieke beloond ontvangen
  sessie. Alleen een gevalideerde afgeronde reeks met passend/hoger aanbod
  geeft XP: juiste passende/hogere basisantwoordmunten plus afronding/perfect.
  Hints blijven voor XP meetellen. Start-, beheersings-, booster- en
  onder-niveau-antwoordmunten geven geen nieuwe XP.
- Zelfstandigheid: bestaand eerste-beheersingsfeit of vier unieke goede eerste
  antwoorden zonder hulp op passend/hoger niveau, in één vaardigheid en in
  minstens twee reeksen en varianten. Ook vraag-ID's worden ontdubbeld.
  Bewijzen worden afgeleid uit blijvend bewaarde feiten; geen nieuwe beheersing
  of engineadvies wordt teruggeschreven.
- Level 1–8 vraagt geen bewijs, 9–11 één vaardigheid, 12–14 twee, 15–17 drie,
  18–20 vier. Basisbouwrechten volgen alleen XP. XP, eenmaal behaalde levels,
  rechten en bewijsfeiten verdwijnen niet bij uitgaven of herhaaladvies.
- Eigen inventaris bepaalt compleetheid. Voorbeelden, stijl, positie,
  betaalbaarheid en duplicaten leveren geen extra claim. Een opgeslagen claim
  bevat set-/regelversie, vaste claim-ID, volgorde en inventarisverwijzingen.
  Claims ontstaan automatisch binnen dezelfde vergrendelde opslagtransactie;
  een claim geeft **nul extra munten**. Opbergen behoudt de claim.
- `album-ui.mjs`, `album.html`/`album-page.mjs`, lokale HTML/CSS: een aparte
  overzichtspagina en hetzelfde uitklapbare overzicht in het huis met level, XP,
  ontbrekende bewijzen, verzamelde sets, ontbrekende artikelen, toekomstige
  artikelen en nog vergrendelde rechten. Bestaand bouwlevel wordt apart
  benoemd en de bestaande bouwinterface blijft intact. Permanente multiplier
  staat expliciet als **toekomstig, nog niet actief** vermeld.

## Opslag en migratie

Schema 5, onder dezelfde sleutel `rekenhuis_v1` en dezelfde Web Lock. Eerst
wordt het oorspronkelijke schema 1/2/3/4 gevalideerd en via de bestaande route
naar 4 gebracht. Pas na geldige wereld-, inventaris- en economische controles
volgt 4→5. Saldo, verdiend/uitgegeven, voorraad, actieve booster, exemplaren,
plaatsing, huis, kavels, betaalde fasen, camera's en oorspronkelijke bonnen
worden daarbij niet gewijzigd. Onbekende versies/beschadiging worden geweigerd;
de bestaande raw save blijft staan. Een mislukte bevestiging wordt niet als
succes gemeld. Browsermodules zijn opnieuw gegenereerd met `bouw-browser.py`.

Geldige oude saves krijgen de 60 eerder beschikbare artikel-/bouwrechten.
Complete oude sets worden meteen erkend (negen bestaande sets; Muziekkamer is
nog toekomstige inhoud). Ook later compleet gemaakte bestaande sets krijgen
bij een legacyprofiel deze vrijstelling, conform erkenning van oude rechten.

Historische XP is eenmaal `answers + completion + perfect` per bon met de
bestaande afrondingsbonus. Geen extra/mastery, geen oude abortbetaling, geen
verzonnen hint- of zelfstandig antwoordbewijs. Oude bonnen missen relatiedetails;
onder-niveau-aandelen zijn dus bewust onderdeel van deze compatibiliteitsbaseline.
Nieuwe sessies volgen de striktere nieuwe XP-regel.

Import verenigt sessies en claims op stabiele ID's; XP-totalen worden nooit
opgeteld. Tegenstrijdige bonnen, antwoorden of exemplaaridentiteiten worden
geweigerd. Bij een oude en nieuwe registratie van dezelfde sessie worden de
nieuwe bewijsdetails behouden; een rechtmatige historische baseline blijft
als maximum erkend. Een herhaalde import kan geen tweede baseline opleveren.

De backup bepaalt de herstelde indeling. Latere lokale meubelaankopen die niet
in die backup staan blijven **opgeborgen** aanwezig, zodat ze niet verdwijnen
of buiten een teruggezette kamer/kavel komen te staan. De uitgegeven teller
behoudt het hoogste geregistreerde bedrag; ontvangen reeksen blijven eenmaal
betaald. Bestaande claims blijven geldig bij herstel van een oudere indeling.
Imports zijn nog steeds een bewuste herstelactie voor de indeling, geen
algemene samenvoegfunctie voor twee onafhankelijk verbouwde werelden.

Opgeslagen nieuwe antwoordfeiten gebruiken compacte vaste velden. Export is
compacte JSON (de inhoud blijft compleet), zodat lange saves niet onnodig
tegen de bestaande 5 MB-importgrens lopen. Die grens en de bestaande
browserquota blijven gelden. Lokale opslag/JSON is niet fraudebestendig.

## Nog niet geactiveerd uit 5F / buiten deze fase

1. Permanente multiplier, keuze/uitrol van bonusmodel C, plafonds,
   vermenigvuldiging van antwoordmunten en afrondingsrest/financiële bonusketen.
2. Aankoopsloten op nieuwe levelrechten. **Ook nieuwe profielen houden alle
   huidige koop- en bouwmogelijkheden.** Een albumsloot beperkt uitsluitend
   het claimmoment van nieuwe profielen, niet het kopen van artikelen.
3. De tien 5E-interieurvoorstellen: alleen previews; geen nieuwe producten,
   koopprijzen, afbeeldingen of plaatsingsregels. Daardoor kan Muziekkamer
   nog niet compleet worden gemaakt.
4. Andere productieprijzen, muntbeloningen, boosterduur/-prijs/-werking,
   bouwfasen, gefaseerde huisbetalingen en snellere bouwscenario's uit 5D/5E.
5. Vervanging van het bestaande informatieve bouwlevel, nieuwe rekenvragen,
   wijzigingen in corrector, planner, adaptatie, beheersingscriteria of opslag
   van Rekenlab. De rekenenginebestanden zijn niet gewijzigd.
6. Volledige visuele albumpresentatie met nieuwe icoonfamilie en leerlingproef.

## Controle en grenzen van de oplevering

Zie `rekenhuis-fase5g-1-tests.txt` voor commando's en resultaten. Automatische
modeltests omvatten migratie 1–4, negen erkende oude sets, tuinplaatsing,
actieve booster, XP-/bewijsgrenzen tot level 20, dubbele sessies/vragen,
imports in beide volgorden, blijvende claims, foutieve gegevens en tablocks.
De nieuwe tests zijn ook opgenomen in het bestaande modeltest-entrypoint.

Browserbeelden: `rekenhuis-fase5g-1-beelden/album-{390,768,1280}.png` en
`legacy-{390,768,1280}.png`, plus `overzicht-{390,768,1280}.png`
van de zelfstandige albumpagina. Op deze breedtes geen horizontale overloop,
geen ontbrekende bestanden, externe verzoeken of JavaScript-fouten in de
nieuwe leerlingroute. Toetsenbord opent het album; standaard details/summary,
koppen en gewone lijsten blijven beschikbaar voor hulptechnologie.

Geen fysieke tablet-, Safari/WebKit-, schermlezer- of leerlingproef uitgevoerd.
Geen hosting/publicatie of merge uitgevoerd. Een latere economische activatie
vraagt een afzonderlijke fase en controle van de bonusadministratie.

## Herstel PR #172 — verouderde browsertestverwachtingen

De opslagimplementatie en bovenstaande migratieroute gebruiken terecht schema 5.
De algemene browsercontrole en de visuele proef verwachtten nog schema 4.
Beide controles volgen nu de versie van `newGame()` uit de bestaande opslagmodule;
er is geen gedeelde schemaconstante en voor deze testreparatie is de productiecode
niet gewijzigd. De specifieke 5G-migratietest controleert expliciet dat elk schema
1–4 versie 5 oplevert, met behoud van gegevens en een stabiele export/import.
Historische fixtureversies en ongeldige versie 999 blijven bewust hardgecodeerd.
De overige opslagversie-asserties zijn gecontroleerd; geen verouderde verwachting
van versie 4 meer gevonden. Ook de oude schema-4-testnaam is bijgewerkt.

De PR-branch is zonder conflicten bijgewerkt met main `7f3dc08`, zodat de echte
Rekenlab-koppeling wordt gecontroleerd met de inmiddels gemergde fase 3A.
Open PR's #162, #171 en #175 bevatten geen noodzakelijke Rekenhuis-voorganger.
De actuele gebruikersopdracht voor deze reparatie vervangt de eerdere beperking
“geen merge”; merge blijft afhankelijk van alle geslaagde controles.

De volledige browserrun ontdekte daarnaast een oude boomproeffixture die
rechtstreeks meubels kocht, buiten de browsertransacties om. Die fixture werkt
nu vóór het openen de albumclaims bij via de bestaande `refreshProgression`;
de verwachte leessetclaim wordt expliciet gecontroleerd. De volledige vergelijking
van opgeslagen gegevens blijft behouden. Dit is uitsluitend testvoorbereiding.
De aansluitende tuinproef verwachtte bij herstel nog dat latere aankopen
verdwijnen. De schema-5-import bewaart die volgens het gedocumenteerde contract
opgeborgen en houdt de uitgaven vast. De test controleert nu expliciet de oude
indeling plus alle behouden, betaalde aankopen; de volledige savevergelijking
blijft ook hier behouden.
