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

Geen nieuwe werkende album-HTML gemaakt; dus geen claim dat het nieuwe ontwerp
al keyboard-, schermlezer-, contrast-, reflow- of fysieke apparaattests doorstaat.
Geen leerlingproef uitgevoerd. Het plan voor die acceptatie staat concreet in
het ontwerp, inclusief moeilijke opslag-/herstelstaten en volledige behoudmatrix.

De bestaande model- en algemene browsertests geven informatie over de huidige
applicatiebasis. Zij bewijzen niet dat een toekomstige implementatie van de
tekeningen correct is. Geen nieuwe beloningsmechanismen geïmplementeerd.

Oplevering als zelfstandige ontwerpbranch en concept-PR naar main. Geen merge,
‘ready for review’, handmatige publicatie of uitvoering van nog niet goedgekeurde
ontwerpkeuzes. Geen wijziging aan de rest van de site voorgesteld in deze PR.
