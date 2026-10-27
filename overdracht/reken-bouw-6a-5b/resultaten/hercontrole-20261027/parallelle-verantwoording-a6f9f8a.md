# Testverantwoording 6A-5B

Uitvoering: 27 oktober 2026. Productcode op `b85b9a2`, gebaseerd op main
`b13870e`; aanvullende tests en bijgewerkte beelden volgen in dezelfde PR #238.
Geen historische fixtures vernieuwd. Geen handmatige publicatie.

## Vastgestelde uitslagen

| Controle | Resultaat |
| --- | --- |
| `python3 tools/controleer.py` | Groen: 113 HTML-bestanden, geen fouten |
| `python3 bronnen/rekenlab/bouw-browser.py --check` | Groen: 50 modules |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | Groen: 39 modules |
| `python3 bronnen/rekenlab/bouwronde1a/bouw.py --check` | Groen: 32 bestanden |
| `node --test bronnen/rekenlab/tests/model.test.mjs` | Groen: 255/255 |
| `node --test bronnen/rekenhuis/tests/model.test.mjs` | Groen: 82/82 |
| `python3 tools/browsertest.py` | Groen: 97 pagina's; uitsluitend de twee bekende horizontale Schakelingenlab-uitzonderingen |
| `node overdracht/reken-bouw-6a-5b/toegankelijkheid.cjs` | Groen: vijf routes × 320/390/760/1280 px; axe op navigatie/header, toetsenbordfocus en toegankelijkheidsboom |
| Volledige Chromium-navigatiematrix | Groen op `b85b9a2`; nieuwe aanvullende proeven worden hieronder afzonderlijk verantwoord |
| `node bronnen/rekenhuis/tests/browser-phase5a.cjs` | Groen: volledige echte leerlingroute, ontvangst, beheersing en fout-/herstelroutes |
| `node bronnen/rekenhuis/tests/browser-phase5b.cjs` | Groen: zichtbare antwoorden, hervatten, kopen/plaatsen en opslag-/retryproeven |
| `node bronnen/rekenhuis/tests/browser-phase5g.cjs` | Groen: album, migratie, export/import, tabbladen en herladen op 390/768/1280 px |
| Aanvullende Chromium-toegankelijkheid | Groen: 200%/400% reflow, landscape, verkleinde toetsenbordviewport, Ctrl-klik, labels en focus |

De modellen controleren ook historische rekenversies, adaptatie, beheersing,
munten, XP, bonusrest, claims, migraties, transacties en import/export. De
diffcontrole bevestigt dat hun implementaties en fixtures ongewijzigd zijn.

## Browserregressies en vrijgave

De volledige bestaande browseringangen en de complete navigatiematrix in
Chromium én WebKit worden opnieuw uitgevoerd. De implementatie is gereed voor
de bestaande CI; merge is pas vrijgegeven bij volledig groene controles en
voltooide acceptatieproeven. De definitieve uitslagen en runlinks worden bijgehouden
bij [PR #238](https://github.com/jtreinders/Oefenlab/pull/238) en zijn
[controles](https://github.com/jtreinders/Oefenlab/pull/238/checks).
De lokale logs met commando, broncommit, duur en exitcode staan in de blijvende
testwerkmap buiten de repository (`/workspace/oefenlab-nav-runtime/logs/`).

De nieuwe matrix gebruikt echte pagina's, workers, opslagsleutels en de bestaande
koop-/ontvangstroutes. Zij controleert alle 25 bestemmingcombinaties, negen
breedtes inclusief 759/760, actuele bestemming, hulp/focus, lopende
start/hint/antwoord/Volgende/koop/ontvangst, de grens na het tiende antwoord,
invoervormen, native herladen/terug, mislukte opslag, stale opslag, dezelfde
sessiesnapshot na terugkeer en kopen/plaatsen/opbergen/geschiedenis.

## Omgeving en beperkingen

Node 20.20.2; lokale tijdelijke Playwright-/axe-installatie buiten de repository.
De eerste WebKit-build 2336 crashte ook op een lege pagina. Build 2311
(Playwright 1.61.0) start na lokaal uitpakken van ontbrekende Debian-bibliotheken,
maar crasht eveneens op echte pagina's. Een afzonderlijke, ongewijzigde kopie van
main `b13870e` vertoont dezelfde crash op Start en Rekenlab als de implementatie.
Deze lokale WebKit-runs tellen niet als geslaagd. Een geïsoleerde officiële
Ubuntu/Playwright 1.47.0-omgeving en de bestaande CI moeten WebKit verifiëren.
Deze inrichting wijzigt geen website, workflow of systeeminstallatie. De bestaande
CI gebruikt ongewijzigd Playwright 1.47.0 op Ubuntu.

De eerste homepageproef bevatte een screenshot-time-out. Een volgende poging
vond geen draaiende lokale server; na herstel daarvan trad onder gelijktijdige
browserbelasting een laadtime-out op. Deze pogingen tellen niet als geslaagd.
Een volledige herhaling zonder die belasting is nog nodig; er worden geen
homepagebestanden of testverwachtingen aangepast om dit te omzeilen.

De twintig PNG's in `beelden/` zijn synthetische screenshots. De afzonderlijke
axe-proef bestrijkt de nieuwe header/navigatie, geen volledige WCAG-audit van
alle bestaande spelinhoud. Toegankelijkheidsboom en toetsenbord zijn onderzocht;
een fysieke schermlezer, fysieke iOS-telefoon en leerlingacceptatie zijn niet
uitgevoerd. Verkleinde viewport simuleert ruimteverlies door een schermtoetsenbord,
geen echte OS-toetsenbordinteractie. Reflow op 640/320 CSS-pixels vertegenwoordigt
200%/400% bij een uitgangsbreedte van 1280 CSS-pixels.

Losse invoer kan na expliciet bevestigd vertrek verdwijnen: dit is de
goedgekeurde grens zonder nieuw conceptopslagmodel. Annuleren en hulp moeten
die invoer behouden. Meerdere oefentabs krijgen geen nieuw schrijfslot; de
bestaande huis-/winkelvergrendeling en stale-tabcontrole blijven behouden.
