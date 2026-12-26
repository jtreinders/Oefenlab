# Homepage en vaknavigatie meten

Vergeleken met de homepage uit `e35dfdb3`, die de uitgelichte vakrij al bevat. Dezelfde catalogus, afbeeldingen, HTTP-cache-instellingen en meetmachine zijn in beide varianten gebruikt. De lokale HTTP-server bood ETag-revalidatie voor dezelfde bestandstypen als productie. Er was geen compressie. De productiemeting van `versie.json` staat apart, omdat dit bestand op de gepubliceerde site wordt aangemaakt.

- Chromium 156. Mobiel is 390 × 844 px met 85 ms vertraging, 1,6 Mbit/s download en CPU ×4 vertraagd. Desktop is 1280 × 900 px zonder vertraging of CPU-vertraging.
- Drie afwisselende koude metingen per route, telkens in een nieuw profiel. De warme meting herlaadde meteen in hetzelfde profiel. De tabel gebruikt de mediaan en telt afgeronde downloads tot kort na `load`; de requestkolom telt ook gestarte aanvragen. Bij trage verbindingen lopen sommige overdrachten dan nog door.
- De zoekproef typt `kracht` letter voor letter. De navigatieproef kiest Natuurkunde vanaf de startpagina. De interactiemeting loopt tot de tweede browserframecallback na de handeling. Een afzonderlijke proef meet de synchrone verwerking van zes zoekstappen en de vaktegel zonder afzonderlijke frames.

## Start en herladen

| Profiel | Route | Koud tot DOM gereed | Koude requests | Koud ontvangen | Warm ontvangen |
| --- | --- | ---: | ---: | ---: | ---: |
| Mobiel | Homepage | 3062 → 3675 ms | 46 → 45 | 439 → 441 KiB | 218 → 12 KiB |
| Mobiel | Scheikunde | 3074 → 4088 ms | 45 → 44 | 671 → 430 KiB | 12 → 12 KiB |
| Mobiel | Natuurkunde | 3341 → 4281 ms | 45 → 44 | 714 → 473 KiB | 12 → 37 KiB |
| Mobiel | Alle vakken | 3411 → 4200 ms | 353 → 44 | 1.210 → 433 KiB | 676 → 12 KiB |
| Desktop | Homepage | 792 → 495 ms | 56 → 51 | 986 → 647 KiB | 254 → 12 KiB |
| Desktop | Scheikunde | 1266 → 511 ms | 81 → 50 | 1.400 → 699 KiB | 353 → 37 KiB |
| Desktop | Natuurkunde | 589 → 536 ms | 90 → 50 | 1.599 → 585 KiB | 356 → 37 KiB |
| Desktop | Alle vakken | 586 → 499 ms | 353 → 53 | 7.086 → 596 KiB | 254 → 37 KiB |

### Herhaling van de koude mobiele proef

Dezelfde vier routes zijn nogmaals elk drie keer gemeten zonder gelijktijdige lokale tests. De koude DOM-tijd wisselde tussen meetreeksen. Het grootste zichtbare element verscheen in deze tweede reeks op alle vier routes eerder.

| Route | DOM gereed | Grootste zichtbare element |
| --- | ---: | ---: |
| Homepage | 3.128 → 2.964 ms | 1.592 → 1.288 ms |
| Scheikunde | 3.189 → 2.922 ms | 1.784 → 1.468 ms |
| Natuurkunde | 3.113 → 3.176 ms | 1.940 → 1.796 ms |
| Alle vakken | 3.005 → 3.191 ms | 1.740 → 1.728 ms |

## Zoeken en navigeren

| Profiel | Zoekreeks tot frame | Vaktegel tot frame | Synchrone zoekverwerking | Synchrone vakwissel |
| --- | ---: | ---: | ---: | ---: |
| Mobiel | 1579 → 741 ms | 296 → 302 ms | 823 → 575 ms | 303 → 409 ms |
| Desktop | 304 → 185 ms | 40 → 50 ms | 199 → 190 ms | 77 → 147 ms |

De zoekkolom tot frame telt de volledige reeks van zes toetsaanslagen. De synchrone proef heeft zeven herhalingen per profiel. De interactietijden schommelden sterker dan de netwerkmetingen. De koude DOM-tijd op mobiel verschilde per meetreeks. De bedientijd van de vaktegel daalde niet aantoonbaar. De netwerkmetingen tonen minder dataverkeer bij de vakoverzichten.

## Wat de browser deed

- Bij de oude homepage zette JavaScript de afbeeldings-URL vóór `loading="lazy"`. Daardoor waren ook buiten beeld veel downloads al gestart. Nu staan laadwijze, afmetingen en `decoding="async"` vóór de URL. Een losse Chromium-trace op Alle vakken vond op 390 px 324 → 1 volledig geladen kaartafbeeldingen en op 1280 px 324 → 10, kort na het openen zonder scrollen. De browser decodeerde in beide situaties vooral afbeeldingen die hij ging tonen. De trace liet geen betekenisvolle daling in gemeten decodeertijd zien.
- Het overzicht met 248.239 bytes logboekdata werd eerder bij elk vak en elke start meteen aangevraagd. Nu haalt alleen de startweergave die data op zodra de lezer bij het nieuws komt. Binnenkomend nieuws vervangt de bestaande kaarten niet en laat hun toetsenbordfocus staan.
- De releasecode wordt pas bij de footer opgevraagd. De Plesk-server gaf voor de oude aanvraag het volledige bestand van ruim 5,4 MB. De gemeten aanvraag met bytebereik gaf HTTP 206 met 512 bytes. Dezelfde releasecode verscheen in beide browsertests. De versievraag is nog steeds `no-store`. Vakoverzichten en zoeken vragen geen versie op zolang de footer buiten bereik blijft.
- In het koudestartvenster troffen we per afzonderlijke weergave geen herhaalde HTTP-verzoeken met exact dezelfde URL aan. Wel werden veel unieke miniaturen te vroeg opgevraagd. De homepage gebruikt voor zoeken dezelfde catalogus, groepeert die vooraf per vak, normaliseert zoekvelden één keer en hergebruikt kaarten die bij de volgende zoekterm in de resultaten blijven.
- Op productie sturen HTML, JavaScript, CSS en JSON `Cache-Control: no-cache` met validators. Voor `onderdelen.js`, `homepage.js`, het Reactielab-kaartbeeld en het Atkinson-lettertype is een conditionele live GET met HTTP 304 geverifieerd. De wijziging laat het webserverbeleid en de HTTP-cache van de browser zoals ze zijn.

## Controle

Toetsenbord, focus, contrast en reflow zijn gecontroleerd op 320, 390 en 1280 px. Ook gecontroleerd zijn browser-terug en de teruglink in Reactievergelijkingen, herstel van de gekozen vaktegel, zoekterm en schooltype, navigatie vanuit een submap en de normale beeldvervanging als een afbeelding ontbreekt. Axe meldde op de gecontroleerde zoek- en vakweergaven geen tekstcontrastproblemen.

Zie de [afzonderlijke inventarisatie van trage leerlingroutes](trage-leerlingroutes.md) voor de metingen in de labs.
