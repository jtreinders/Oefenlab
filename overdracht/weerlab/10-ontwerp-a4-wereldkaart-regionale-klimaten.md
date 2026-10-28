# Weerlab A4 — wereldkaart en regionale klimaatonderzoeken

**Status:** ontwerpbesluit goedgekeurd door JT, 28 oktober 2026. **Nog niet geïmplementeerd.**  
**Prioriteit:** na A3 (interactieve lokale waterkringloop) volgt **A4 wereld/regio**; moleculaire schaal komt pas daarna, bij voorkeur via hergebruik uit bestaande Oefenlab-apps.

## 1. Hoofdconcept
De **wereldkaart is het centrale navigatiepunt**. De leerling ziet Köppen-klimaatzones en selecteert een **opgelichte onderzoekslocatie** per hoofdklimaat. Van daaruit opent een regionale waterkringloopsimulatie, gebaseerd op het **huidige geïllustreerde Weerlab-landschap** (A2/A3). Terugkeer naar de wereldkaart en vergelijken van regio's zijn kernfuncties.

**Één herbruikbare regionale scène**, niet vijf los gebouwde apps: dezelfde bediening, animatie- en modelarchitectuur; klimaatprofiel, reliëf, vegetatie, water, bodem, seizoenen en leeropdrachten verschillen per locatie.

## 2. Wereldkaart
- Interactieve, hoogwaardige **2D-wereldkaart**, geen draaiende globe.
- Schakelbare lagen: **Köppen-klimaatzones**, **mondiale windsystemen**, **gemiddelde neerslag**. Later eventueel temperatuur/seizoenen.
- Minimaal één duidelijk opgelichte en selecteerbare voorbeeldlocatie voor elk hoofdklimaat **A, B, C, D, E**. Niet-geselecteerde locaties blijven herkenbaar.
- Selectie toont klimaattype, regio, karakteristieke waterkringloop, overheersende wind en knop **Onderzoek deze regio**.
- Gebruik echte geografische posities; verklaar dat één locatie niet alle variatie binnen een hoofdgroep vertegenwoordigt.
- Visueel aansluiten op de actuele Oefenlab/Weerlab-stijl; toegankelijk, toetsenbordbedienbaar en mobiel bruikbaar.

## 3. Eerste vijf onderzoekslocaties (voorbeeldprofielen, nog geografisch/modelmatig te valideren)
| Köppen | Startregio | Onderzoek |
|---|---|---|
| A tropisch | Amazonegebied, Brazilië | Sterke verdamping, convectie, neerslag, ITCZ |
| B droog | Sahara, Noord-Afrika | Dalende lucht, beperkte neerslag, potentiële vs werkelijke verdamping |
| C gematigd | Middellandse Zeegebied, Griekenland | Droge zomers, nattere winters, seizoensverschuiving druk- en windsystemen |
| D continentaal | Binnenland Canada | Temperatuurverschillen, sneeuwopslag, dooi, afvoer |
| E polair | Groenland | Sneeuw/ijs, beperkte verdamping, smeltwater |

**Nuance:** Köppen C omvat veel meer dan het mediterrane klimaat; behandel de Griekse locatie als voorbeeld van een subtype, niet als representatief voor alle C-klimaten. Voor A/B/D/E geldt hetzelfde. Later meerdere locaties/subtypen per hoofdgroep mogelijk.

## 4. Regionale scènegenerator
Bouw voort op de bestaande Weerlab A2/A3-scène en bronarchitectuur; **niet opnieuw tekenen of als afzonderlijke apps kopiëren**.
- Verwisselbare illustratielagen: lucht, kust/zee, reliëf, vegetatie, rivier/meer, bodem, sneeuw/ijs.
- Klimaatprofielen leveren beginsituatie en geldige instelbereiken; modeluitkomsten sturen wolken, wind, neerslag, verdamping en afstroming voor zover daadwerkelijk berekend.
- Leerlingen kunnen variabelen onderzoeken, zoals windrichting, temperatuur en vocht. Geen schijnschuiven.
- Scheid consequent **berekend**, **klimaatgemiddelde** en **schematisch**. Mondiale circulatie is geen opschaling van het lokale stuwingsregenmodel; nieuwe modellen vereisen expliciete aannames, verificatie en tests.
- Behoud proefmodus en bestaande normale Weerlab-route totdat JT de nieuwe weergave goedkeurt.
- Vergelijkingsfunctie: bijvoorbeeld Sahara versus Amazone; vergelijk wind, waterbeschikbaarheid en neerslag met uitleg van verschillen in schaal en seizoen.

## 5. Didactiek
- Leerlingroute: **wereldkaart → klimaatzone/locatie → regionale scène → variabelen onderzoeken → verklaren → regio's vergelijken → wereldkaart**.
- Niveaus **Basis, Gevorderd, Verdieping**; passend voor basisschool t/m vwo bovenbouw, zonder vaste leerjaarlabels in de app.
- Aansluiten op de Oefenlab-tabstructuur Uitleg, Oefenen, Vrij proberen en opvraagbaar Hoe leer ik dit?
- Vakinhoud: luchtcirculatie, ITCZ, passaten, westenwinden, drukgordels, regenschaduw, waterbalans en seizoenen waar passend.
- Geen zichtbare waterdamp als witte pluim; geen water dat omhoog stroomt; geen onjuiste voorstelling van mondiale processen.

## 6. Gefaseerde uitvoering
**A4a — Wereldkaart en navigatie:** kaartontwerp, lagen, vijf hotspots, klimaatinformatie, route naar bestaande regionale proefscène; nog geen fictief mondiaal model. Visuele beoordeling door JT vóór verdere uitbouw.

**A4b — Regionale scènegenerator:** bestaande A2/A3-lagen parametriseren, klimaatprofielen, herbruikbare componenten en landschapsvarianten. A3 nu al zo ontwikkelen dat scène en model later te hergebruiken zijn.

**A4c — Geografische modellen en didactiek:** wetenschappelijk onderbouwde wind-/druksystemen, seizoens- en neerslagpatronen, regionale vergelijking, opdrachten en feedback.

**A5 — Moleculaire schaal:** pas na A4; inventariseer en hergebruik bestaande Oefenlab-visualisaties voordat nieuwe animaties worden gebouwd.

## 7. Randvoorwaarden en acceptatie
- Werk volgens `AGENTS.md` en `overdracht/weerlab/OVERDRACHT.md`; bron in `bronnen/weerlab/`, build naar `site/`.
- Behoud huidige rekenkern, bestaande functionaliteit, toegankelijkheid, privacy en mobiele werking.
- Ontwikkel op afzonderlijke branches/PR's; voorkom conflicten met A3 en ander parallel werk.
- Visuele kwaliteitslat: rijk geïllustreerd landschap en verzorgde atlasachtige wereldkaart, geen generieke vlakke geometrie.
- Test bron/site-pariteit, model, geografische correctheid, kaartlagen, hotspotnavigatie, regiovergelijking, toetsenbord en 390/768/1280 px.
- **Dit document legt het ontwerp vast en geeft géén opdracht tot onmiddellijke implementatie of publicatie.**
