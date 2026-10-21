# Rekenhuis v1.0 – technisch voorstel fase 2

Historisch voorstel uit fase 1. De eigenaar heeft daarna expliciet fase 2 met twee collecties en twintig objecten opgedragen. De actuele uitvoering, afbakening en controles staan in [rekenhuis-fase2.md](rekenhuis-fase2.md). Onderstaande tekst bewaart de oorspronkelijke voorstelstatus.

**Voorstel, niet uitgevoerd.** Doel: één volledig ingerichte voorbeeldkamer waarmee de visuele kwaliteit en bediening beoordeeld kunnen worden. De huidige blokmeubels en het raster zijn tijdelijke testbeelden en geen stijlbepaling.

## Afgebakend resultaat

Eén kamer van 6 × 6 tegels, met herkenbaar bed, bureau, stoel, kledingkast, boekenkast, vloerkleed, plant, lamp en enkele kleine accessoires. Een samenhangende vloer, twee wanden, plinten, raam en rustige schaduwen maken er één herkenbare leef-/studeerkamer van voor groep 5 t/m 8. De definitieve visuele richting wordt eerst aan de eigenaar voorgelegd; de bestaande Oefenlab-bediening en gedeelde opmaak blijven herkenbaar.

De kamer opent ingericht als aparte voorbeeldpreset. Bestaande leerlingvoortgang wordt niet overschreven. Meubels blijven selecteerbaar, plaatsbaar, draaibaar, verplaatsbaar en opbergbaar; het raster verschijnt alleen als plaatsingshulp. Geen extra kamers, volledige catalogus, dieren, grote bouwprojecten of nieuwe muntbalans in deze fase.

## Technische aanpak

1. **Assets als data.** Per catalogus-ID een afzonderlijk visueel record: vier rotatieaanzichten, lokaal relatief bestandspad, intrinsieke pixelmaat, vloeranker, laag en optionele animatieframes met frame-duur en stilstaand alternatief. Transparante WebP/PNG voor schilderachtige beelden, SVG waar vectorwerk beter past. Eén vaste isometrische projectie/lichtinval, heldere silhouetten en gelijke schaal. Geen kleurwissels van hetzelfde blok als definitief meubel.
2. **Renderer uitbreiden.** Een afzonderlijke `renderer.mjs` beheert beeldladen/cache, objectweergave, vloer/wandlagen en tekenvolgorde; `art.mjs` kan als noodweergave blijven bestaan. Koppeling: product-ID + `{roomId,x,y,rotation}` → geprojecteerd vloeranker → beeld. Afbeeldingspixels bepalen de botsing niet. `world.mjs` blijft de autoriteit voor voetafdrukken en bezetting. Eerst occlusie testen met kast achter bed, stoel bij bureau en een hoog object op de voorste rij; de huidige eenvoudige x+y-volgorde zo nodig in de renderer verfijnen.
3. **Vloer en wanden.** Een vast kameromhulsel met decoratieve afwerkingen en afzonderlijke tekenlagen. Wanden zijn in dit voorbeeld geen vrij plaatsbare bouwelementen; er komt nog geen algemene wandbouwengine. Decoratie mag visueel over een tegel uitsteken zonder dat de klikroute of selectie onbereikbaar wordt.
4. **Twee kleine, betekenisvolle animaties.** Bijvoorbeeld een lamp aan-/uitzetten en een bureaulade openen/sluiten na een expliciete tik of toetsenbordactie. Animatie verandert geen positie, voetafdruk of muntbeloning. Eén rendererklok, pauzeknop, stilstaand beeld bij `prefers-reduced-motion` en pauze bij een verborgen tabblad. Geen noodzakelijke informatie uitsluitend in een animatie.
5. **Opslag en levering.** Eerst een expliciete preset importeren in een leeg voorbeeldslot, niet automatisch bijwerken van bestaande saves. Bestaande itemmaten/ID's behouden waar mogelijk. Alleen bij nieuwe opgeslagen objectstatussen of veranderde maten een beschreven schemamigratie toevoegen. Gewone lokale HTML/CSS/JS, geen framework, externe geladen bronnen of backend.

## Goedkeurings- en acceptatiemomenten

Eerst een stilstaand kamerbeeld en twee uitgewerkte meubelvoorbeelden ter beoordeling. Pas na goedkeuring de begrensde set assets, renderer en twee interactieanimaties realiseren. Geen brede uitwerking van elf stijlen of circa 375 artikelen.

Acceptatie: de kamer is volledig ingericht en meubels zijn zonder labels herkenbaar; ieder meubel staat in vier draaiingen op hetzelfde bedoelde vloeranker; correcte overlap/occlusie; scherpe weergave op 390/768/1280 px; dezelfde plaatsings- en muntregressies blijven slagen. De hele route werkt met muis, toetsenbord en echte touch. Pauze/reduced motion en herladen/export/import worden getest. Geen wijziging van verdiende munten door visuele acties, geen externe netwerkverzoeken en geen overschrijven van bestaande voortgang.

De opdracht voor fase 2 moet de gekozen beeldrichting, begrensde objectlijst en het gewenste gedrag van de voorbeeldpreset expliciet bevestigen. Dit document start die uitvoering niet.
