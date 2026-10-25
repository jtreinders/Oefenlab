# Weerlab — stijlgids (concept ter goedkeuring)

Status: ontwerpvoorstel fase 2b stap 2. Geen productiecode gewijzigd. Gebaseerd op de drie stijlproeven uit PR #177 en de visuele route in `09-visuele-route.md`.

## Besluit over de stijl
- **B (Canvas)** is de hoofdweergave: een rijk, natuurgetrouw maar didactisch leesbaar landschap.
- **A (SVG)** levert de scherpe aanduidingen en de toegankelijke interactieve laag.
- **C (Three.js)** blijft een optionele tweede kijkstand in een latere fase, niet de standaard.
- De huidige stijlproef is **niet** het eindniveau. Het referentiebeeld blijft het kwaliteitsdoel; inhoudelijke fouten worden niet overgenomen.
- Alle zichtbare procesuitkomsten komen uit de bestaande rekenkern. Decoratieve elementen worden expliciet niet als modeluitkomst gepresenteerd.

## Kleur en licht
| Functie | Richtkleur | Gebruik |
| --- | --- | --- |
| Water en neerslag | #267CA8 | Stroming, regen, infiltratie en grondwater |
| Vegetatie | #367A54 | Vegetatie en verdamping door planten |
| Energie en zon | #CF8134 | Zonnestraling en energieprocessen |
| Lucht | #A8CEDC | Luchtverloop en atmosfeer |
| Terrein | #879477 | Begroeide hellingen, aangevuld met variatie in helderheid |
| Ondergrond | #897C69 | Verschillende gesteentelagen |
| Tekst | #17383B | Labels en waarden op lichte achtergrond |

Deze kleuren zijn **voorlopige ontwerpwaarden**, niet automatisch voldoende toegankelijk. Controleer contrast van tekst minimaal 4,5:1 en onderscheid processen óók met lijnstijl, symbolen en tekst, niet uitsluitend met kleur.

- Lichtbron visueel linksboven; subtiele, consistente slagschaduwen.
- Luchtperspectief en nevel alleen als decor; mogen wolkenbasis, regen of sneeuwgrens niet verhullen.
- Geen statische achtergrondbergen die het berekende hoogteprofiel tegenspreken.

## Landschap en materialen
- Zee: zachte kleurverlopen, bescheiden golfstructuur; kustlijn herkenbaar.
- Bergen: meerdere schaalniveaus in textuur, belichte en beschaduwde helling, beperkte erosie-/rotsdetails; geen storende herhalingspatronen.
- Vegetatie: meerdere herkenbare boom- en struikvormen met variatie in grootte, zonder de neerslagzone te bedekken.
- Wolken: samenhangende wolkmassa's met zachte volumewerking, **geen losse bolletjes**. Wolken bestaan uit druppeltjes en/of ijskristallen; waterdamp is onzichtbaar.
- Neerslag: regen valt naar beneden, met duidelijke plaatsing aan de loefzijde; sneeuwsymbolen alleen volgens de beschikbare modelindicatie, zonder te doen alsof sneeuwvoorraad wordt berekend.
- Ondergrond: duidelijke horizontale of gebogen gesteentelagen en een afzonderlijke grondwaterzone; stromingspijlen niet presenteren als volledig berekende hydrologie.
- Rivier: volgt schematisch het reliëf richting zee; geen opwaartse afvoer.

## Procespijlen en labels
- Water: blauwe doorgetrokken pijlen; planten: groene pijlen; energie: oranje gestippelde of stralende pijlen.
- Luchtbeweging is afzonderlijk van faseovergangen te tonen; een opstijgende luchtpijl is niet hetzelfde als verdamping.
- Richting altijd consistent met het getoonde proces. Niet méér dan één procesgroep standaard actief.
- Startbeeld rustig: weinig labels, geen permanent volle laag met pijlen.
- Labels als contrastrijke kaartjes buiten drukke delen van de scène, waar mogelijk verbonden met een dunne aanwijslijn.
- Minimale tikdoelen 44 × 44 CSS-pixels; bediening ook met toetsenbord, duidelijke focus en semantische HTML.

## Opbouw en prestaties
- Canvas voor het landschap, HTML/SVG voor bediening, labels en toegankelijke aanklikgebieden.
- Statische scène alleen hertekenen bij veranderde modeluitkomst, afmeting of laagkeuze; bewegende pijlen in aparte laag.
- Schaalbare compositie voor 1280 px digibord en 390 px telefoon; labels en modelwaarden blijven leesbaar buiten de afbeelding.
- Verminderde beweging respecteren; bij ontbrekend Canvas of renderproblemen tekstuele modelwaarden en toegankelijke uitleg behouden.
- Three.js pas als optionele 3D-stand in fase 5; 2D blijft volwaardig.

## Didactische afbakening
- De bestaande tabbladen Uitleg · Oefenen · Vrij proberen blijven.
- Dezelfde modelwaarden in alle visuele standen.
- Duidelijk onderscheid tussen **berekend**, **schematisch** en **decoratief**.
- Bij meer detail komen begrippen gefaseerd in beeld, passend bij het onderwijsniveau.

## Acceptatie voor stap 3
1. Een overzichtspagina met losse bouwstenen: minstens drie boomvarianten, wolktypen, regen/sneeuw, golf, rivier, sneeuwaccent, gesteentelaag, huis en akker.
2. Beelden op 1280 en 390 px, inclusief vergelijking met referentie en eerdere stijl B.
3. Correcte neerslag, luchtbeweging en grondwateraanduiding; geen visuele claims die het model niet ondersteunt.
4. Toetsenbord, focus, contrast, reduced motion en basisprestaties controleren.
5. Geen aanpassing aan `site/` of de rekenkern vóór een afzonderlijk bouwakkoord.

## Open beslispunten
- De definitieve kleurtinten pas vastzetten na contrasttest in werkelijke scènes.
- Wolkvormen en bergtexturen eerst visueel toetsen op digibordafstand.
- Besluiten of de latere 3D-kijkstand dezelfde materiaalstijl krijgt of bewust een soberder technisch model blijft.
