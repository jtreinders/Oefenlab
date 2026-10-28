# Beeldproductie A1.2 — uitvoerbare opdrachten

## Vast kader

De originele referentie `wide_high_resolution_illustrated_landscape_scene.png` ontbreekt. Niet reconstrueren en vervolgens als goedgekeurd origineel benoemen. De nieuwe lucht en wolk zijn zelfstandige gegenereerde onderdelen, geen vervangende referentie. Een complete samenhangende landschapillustratie is hiermee niet gerealiseerd.

Maak een gelaagd schilderbestand op 1600 × 900, sRGB, licht linksboven, verfijnde 2D/2,5D-illustratie met natuurlijke materialen en diepte. Exporteer PNG/WebP met echte alfa, identieke canvasregistratie en ongewijzigde oorsprong; geen automatisch bijsnijden van volledige lagen. Bewaar het bewerkbare masterbestand. Geen woorden, pijlen, zichtbare waterdamp, permanent weer, sneeuwvoorraad of achtergrondbergen. Geen eenvoudige SVG-geometrie als vervanging van schilderwerk.

## Productieopdrachten per bestand

| Export | Concrete tekenopdracht | Status |
| --- | --- | --- |
| `assets/lucht.webp` | Wolkenloze blauwe atmosfeer, lichte horizon, fijne schildertextuur; volledig dekkend, zonder zonneschijf, water of terrein. | Gemaakt; 1600 × 900 |
| `assets/zee-kust.webp` | Gedetailleerd zeewater links met golfribbels, ondiepten en zachte zand-/rotsrand. Laat zeespiegel bij y=650 aansluiten op kust x=384. Geen rechthoek als zeeillustratie; natuurlijke diepte, licht en kustdetails. Rechts van de kust transparant. Geen bergen of weer. | Ontbreekt |
| `assets/relief-500.webp`, `assets/relief-3000.webp` | Twee afzonderlijk geschilderde reliëflagen, belichte rotsvlakken, erosie en natuurlijke materiaalovergangen. Contour uit bijgeleverd profiel, geen driehoekige vervanging. Neem geen bomen, rivier of neerslag mee. Houd vaste onderrand y=650; bergkam x=832, y=570 respectievelijk y=170. Verhoog de lage variant niet om hem indrukwekkender te maken. | Ontbreken |
| `assets/water-500.webp`, `assets/water-3000.webp` | Transparante meanderende rivier en zijwater, met oevers, reflectie en afnemende hoogte naar de monding x=384/y=650. Dezelfde monding en dalrichting in beide varianten, maar hoogte van bovenstroomse waterloop passend bij het reliëf. Geen opwaartse afvoer of kwantitatieve hydrologie. | Ontbreken |
| `assets/vegetatie-500.webp`, `assets/vegetatie-3000.webp` | Afzonderlijke bossen, struiken, akkers en bescheiden bebouwing in dezelfde schilderstijl. Voeten aansluiten op de juiste hellingen. Houd rivier vrij. Geen boomkronen of decoratieve pieken die een andere berg suggereren. | Ontbreken |
| `assets/bodem.webp` | Doorlopende doorsnede onder y=650 tot y=900: organische toplaag, zand/klei, verweerde steen, rots en bescheiden grondwaterzone. Natuurlijke texturen en gescheiden materialen; geen blauwe stromingsbanen, pijlen of berekende watervoorraad. | Ontbreekt |
| `assets/wolk.webp` | Eén volumetrische geschilderde wolkmassa, zachte natuurlijke rand, transparante achtergrond, zonder regen of landschap. Omvang is illustratief. | Gemaakt; 480 × 240, geplaatst als 160 × 80 scène-eenheden |
| `assets/regen.webp` | Los transparant groepje fijne verticale druppelstrepen, blauwe grijstinten, geen wolk of landschap, ruime vrije rand. Lever 64 × 96 en beoordeel leesbaarheid bij plaatsing op modelpunten; geen berekende intensiteit claimen. | Ontbreekt; technische streepmarkeringen blijven |
| `assets/sneeuw.webp` | Los transparant groepje rustige sneeuwvlokken, lichte kern met blauwgrijze rand, geen sneeuwdek, wolk of berg. Lever 64 × 96; leesbaar tegen lucht en steen. | Ontbreekt; technische kruismarkeringen blijven |

## Ruimtelijke registratie en varianten

`assets/profielen.json` bevat alle 201 kernprofielpunten per hoogte, inclusief kilometers, meters en scènecoördinaten. Dit is een productiehulp, geen getekend vervangend landschap. Projectie: x=km×32; y=650−hoogte×0,16. Neem kust en kam exact over. Eis voor de actieve zichtbare contour: maximaal 2 scènepixels afwijking op alle profielankers (alfa-overgang meten op de uiteindelijke export). Geen decoratieve bergen boven of naast dit contour. De lage berg is 80 pixels hoog; de hoge 480 pixels, beide op dezelfde schaal.

Een rivier en vegetatie op de helling kunnen niet tegelijk vast blijven en op beide profielen aansluiten. Lever daarom de genoemde twee exports met dezelfde geografische ankers. Breid bij ontvangst `assetVoorLaag` ook voor deze twee lagen uit met hoogtevarianten; koppel niet alvast fictieve bestanden. Vaste zee, lucht, monding en bodem veranderen niet bij scenarioselectie. Binnen dezelfde hoogte moeten de landschapbestanden identiek blijven bij droog/vochtig; alleen weer en waarden veranderen. Het model bepaalt geen dalvorm in het vlak: de geïllustreerde meanders blijven schematisch.

## Controle vóór aanvaarding

1. Vergelijk stijl en detaillering met het alsnog aangeleverde originele panorama; archiveer het origineel ongewijzigd met herkomst, rechten, afmetingen en SHA-256. Tot die tijd geen uitspraak dat de referentiekwaliteit is gehaald.
2. Controleer elk exportkanaal afzonderlijk tegen dambord en op wit/blauw; geen onbedoelde matte, randhalo of weer in terrein.
3. Controleer beide silhouetten tegen `profielen.json`, en de rivier-/vegetatieaansluiting voor beide hoogtes. Een metadataveld is geen contourcontrole.
4. Controleer vier scenario’s op 1280 en 390 px, alle lagen afzonderlijk, vaste ankers en alle focuskeuzes. Bodem moet via eigen focus bereikbaar blijven.
5. Wolk uitsluitend bij modelcondensatie; regen/sneeuw uitsluitend op modelneerslagpunten. Fase komt uit de adapter, niet uit het schilderbestand. De kern heeft geen ijsfase of sneeuwvoorraad.
6. Beoordeel een panorama zonder labels als zelfstandige illustratie. Technisch slagen heft het visuele NO-GO niet op.
