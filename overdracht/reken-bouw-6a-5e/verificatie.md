# Controle en oplevering — Reken & Bouw 6A-5E

27 oktober 2026. Alleen ontwerpdocumentatie; geen applicatie-implementatie.
Branch: `ontwerp/reken-bouw-6a-5e-verzamelalbum`, basis `b13870e`.

## Onderzoeksbasis en scope

- Volledige projectinstructies en ontwikkelafspraken gelezen. De relevante
  overdrachten en autoritatieve modules staan vermeld in `ontwerp.md`.
- Main via GitHub API én uiteindelijk via `git fetch origin` gecontroleerd.
  Netwerktoegang buiten de netwerksandbox was nodig voor fetch en lokale
  browserprocessen; de eerste sandboxpoging kon geen verbinding openen.
  De lokale ontwerpbranch is fast-forward bijgewerkt, zonder wijzigingen
  aan upstreamcode. Geen bestaande branch of voortgang overschreven.
- De vergelijking `dad972f…b13870e` bevat uitsluitend Buffers-bestanden.
  De onderzochte Rekenhuis-instructies, modules en overdrachten zijn gelijk.
  De algemene browserrun heeft de Buffers-pagina's pas na deze actualisatie
  bezocht (pagina 45–47; actualisatie bij circa pagina 38).
- Open PR's zijn op onderwerp gecontroleerd. #238 is een concept voor verdere
  navigatiecontroles; de teruggedraaide #235 is geen huidige albumbasis.
  Geen wijziging aan #238 of andere parallelle branches.
- Alleen nieuwe bestanden in deze overdrachtsmap. Geen runtimecode, oude
  overdracht, fixture, spelregel, gedeelde stijl, workflow of hosting gewijzigd.

## Uitgevoerde controles

| Controle | Resultaat |
| --- | --- |
| `python3 tools/controleer.py` | Geslaagd: 113 HTML-bestanden, 44 onderdelen in 9 vakken; ‘Alles in orde’ |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | Geslaagd: 39 browsermodules in orde; niets gegenereerd of gewijzigd |
| `node --test bronnen/rekenhuis/tests/model.test.mjs` | Exit 0, 1 entrypoint geslaagd, 0 failures/skipped, circa 50,2 s. Dit entrypoint importeert onder andere 5G-, bonus-, opslag-, huis- en assettests; runner rapporteert het als één bestand |
| Set- en factortabellen in het ontwerp | Alle 10 set-ID's, exacte artikel-ID's en albumlevels vergeleken met `progression-config.mjs`; alle 11 factoren met `factorText(multiplierBps(n))`; overeenkomend |
| Getallen in de schetsen | `calculateBonus(20,14500,0)` geeft 9 extra en rest 0; voorbeeldtotaal 59. `progressValues` houdt 600 XP zonder bewijs op level 8; XP-grens level 9 is 576 |
| Drie SVG-bestanden | XML geparseerd; geen scripts of externe afbeeldingsverwijzingen. Ingebedde SVG-beelden eveneens geparseerd |
| Visuele inspectie | Alle drie composities lokaal gerasterd met Sharp en bekeken; namen/statussen en factorladder gecontroleerd. Het zijn vaste tekeningen, geen bewezen responsive HTML |
| Algemene browsertest | Exit 0: 96 pagina's in orde, twee bekende Schakelingenlab-waarschuwingen over horizontaal scrollen op 390 px |
| Diffcontrole | Voor commit `git diff --cached --check`; uitsluitend nieuwe ontwerpbestanden. Geen applicatiediff tegenover de main-basis |

De factor- en voorbeeldcontrole gebruikt alleen bestaande functies en losse
synthetische geheugenobjecten. Er is geen echte save of leerlingbrowser gelezen,
geïmporteerd of veranderd. De 600-XP-controle is een rekentoets van de selector,
geen nieuw geldig beloningsbewijs en geen spelbestand.

### Algemene browsercontrole

De gewone opdracht `python3 tools/browsertest.py` kon eerst geen lokale socket
openen binnen de netwerksandbox. Buiten die sandbox bleek de door Playwright
verwachte gedownloade browser niet geïnstalleerd. Vervolgens is **het ongewijzigde
script** met een tijdelijke runner buiten de repository uitgevoerd. Die stelt
uitsluitend `BrowserType.launch(executable_path='/usr/bin/chromium')` in; alle
pagina's, breedtes, wachttijden en controles blijven die van het bestaande script.
Geen ontbrekende browser gedownload, test uitgezet of repo-tool gewijzigd.

Definitieve uitslag: **96 pagina's in orde**, exit 0. Geen JavaScript-fouten,
ontbrekende bestanden of externe verzoeken gemeld. Twee bekende waarschuwingen:
`natuurkunde/schakelingenlab/practicum.html` is 625 px breed op 390 px,
`natuurkunde/schakelingenlab/schakelingenlab.html` is 674 px breed. Deze staan
als bekende uitzondering in AGENTS §10; er is niets aan die apps veranderd.

## Herkomst van de schermschetsen

`schermen/album-desktop.svg`, `album-mobiel.svg` en `voortgang-bonus.svg` zijn
zelfstandige, statische ontwerptekeningen. Bewust geen werkend prototype,
localStorage, JavaScript, webfontdownload of nieuwe UI-route. De bron is de SVG
zelf; de bestanden zijn bewerkbaar. Tekst vraagt Atkinson Hyperlegible waar dat
beschikbaar is, met Arial/sans-serif als fallback voor afbeeldingviewers.

De objectbeelden zijn ongewijzigde ingebedde kopieën van bestaande lokale
`site/wiskunde/rekenhuis/assets/cozy-*-0.svg`: chair, lamp, cabinet, side-table,
rug, bed, plant, wall-art en sofa. Een SVG-viewer hoeft daarvoor geen bestanden
of externe URL's op te halen. Deze overname is alleen ontwerpmateriaal; geen
nieuwe catalogusasset of goedkeuring van het definitieve illustratieniveau.
Er zijn geen nieuwe internetbeelden of generaties gebruikt. De goedgekeurde
referentie is bekeken en blijft ongewijzigd op de oorspronkelijke plek.

De desktopcompositie is 1280 × 1000; de mobiele tekening toont twee afzonderlijke
390-px-schermen naast elkaar (850 × 1320 inclusief marge). De bonusschets is
1050 × 1120. De naast-elkaar-presentatie is geen 850-px-brede mobiele pagina.
De getallen en bezitsstatussen zijn fictief en als zodanig aangeduid.

## Beperkingen en vervolg

Het volledige nieuwe album is niet geïmplementeerd. Het hieronder beschreven
beperkte klikvoorbeeld heeft gerichte Chromium-proeven; dit is geen volledige
WCAG-audit, schermlezerproef, fysieke apparaattest of leerlingproef. Het plan
voor die acceptatie staat in het ontwerp, inclusief moeilijke opslag-/herstelstaten
en volledige behoudmatrix.

De bestaande model- en algemene browsertests geven informatie over de huidige
applicatiebasis. Zij bewijzen niet dat een toekomstige implementatie van de
tekeningen correct is. Geen nieuwe beloningsmechanismen geïmplementeerd.

Oplevering als zelfstandige ontwerpbranch en concept-PR naar main. Geen merge,
‘ready for review’, handmatige publicatie of uitvoering van nog niet goedgekeurde
ontwerpkeuzes. Geen wijziging aan de rest van de site voorgesteld in deze PR.

## Aanvulling na ‘Ga verder’ — beperkte klikbare ontwerpproef

PR #254 is op 27 oktober opnieuw gelezen: open, concept, geen review,
commentaar of vastgelegde goedkeuring. De vervolgstap blijft daarom binnen
ontwerp: `prototype.html` toont één setkaart, XP-/bewijsblok, statische stempel
en uitleg met vaste fictieve voorbeelden. Bestaande applicatiebestanden blijven
bytegelijk aan de basis; deze pagina staat niet onder `site/` en wordt niet
via de sitepublicatie aangeboden. Alleen deze overdrachtsmap is uitgebreid.

Het prototype gebruikt de bestaande lokale Oefenlab-CSS, lettertypen en
artikelbeelden via relatieve paden. Het importeert geen spelmodules, leest
geen echte save en gebruikt geen localStorage, sessionStorage, IndexedDB,
accounts, netwerk-API of externe bronnen. Er is geen aankoop-, claim- of
ontvangstactie. De scenarioselectie is alleen een hulpmiddel voor de beoordelaar.
Na herladen begint de proef opnieuw bij het eerste fictieve voorbeeld.

Reproduceren vanaf de repositoryroot:

```sh
python3 overdracht/reken-bouw-6a-5e/controleer-prototype.py
```

De runner start een tijdelijke lokale HTTP-server en Chromium in lege,
geïsoleerde browsercontexten. `ALBUM_BROWSER` kan een ander lokaal Chromium-pad
aanwijzen; standaard is `/usr/bin/chromium`. De test voert geen import of
mutatie uit in een leerlingprofiel. De gegenereerde schermafbeeldingen
`prototype-390.png` en `prototype-1280.png` bevatten uitsluitend fictieve gegevens.

Uitgevoerd en geslaagd, exit 0:

- 320, 390, 768 en 1280 px: alle zeven situaties zonder horizontale paginaoverloop;
  gedeeltelijk, compleet-wachtend, verdiend, ontbrekend bewijs, ouder herstel,
  hoogste level en toekomstige inhoud.
- Alle voorbeeldlevels, volgende XP-grenzen en factoren vergeleken met actuele
  `levels` en `multiplierBps`; beide getoonde setdefinities exact gelijk aan de
  productie-ID's. De runner leest daarvoor uitsluitend configuratie met Node.
- Artikelen openen met Enter, terug met spatie, focus op detailkop en terug op
  de setknop; native bonusuitleg met toetsenbord openen/sluiten.
- Ontbrekend bezit na herstel verlaagt de getoonde blijvende factor niet;
  ontbrekend albumrecht toont geen stempel; level 20 toont geen volgend level;
  toekomstige artikelen hebben geen koopactie.
- Herladen herstelt het beginvoorbeeld. Toegang tot alle drie opslag-API's is
  tijdens de browserproef geblokkeerd en geteld: **nul toegangspogingen**.
- Geen consolefouten, externe verzoeken of HTTP-fouten. De twee echte
  Chromium-screenshots zijn visueel bekeken.

Een eerste testassertie controleerde de zichtbaarheid van de kaartstempel
terwijl op mobiel juist de hele kaart voor het geopende detail wordt verborgen.
Die assertie is gecorrigeerd naar de eigen `hidden`-status van de stempel;
het mobiele detail toont de blijvende erkenning zelf ook met tekst en stempelvlak.
Geen productie-assertie of spelregel aangepast.

`python3 tools/controleer.py` is na toevoegen van de proef opnieuw geslaagd;
de diff blijft beperkt tot ontwerpbestanden. De eerdere volledige model- en
sitebrowseruitslagen hierboven betreffen de ongewijzigde applicatiebasis en
zijn niet als nieuwe proefresultaten herhaald. Fysieke apparaten, schermlezers,
volledige contrastaudit en begrip bij leerlingen blijven open acceptatiepunten.
