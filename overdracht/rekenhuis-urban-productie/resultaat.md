# Urban & Street — complete speelbare kamer

Negen bestaande artikelen, met rijker verweerd hout, staal en zachte petrolkleurige bekleding. De bestaande lichte beton-/baksteenarchitectuur en de goede grafische decoratie uit ronde 5 blijven behouden. Geen Gaming-kopie, nieuwe artikelen, prijzen, saveversie of wijzigingen aan gewone saves.

## Openen en vergelijken

Branch `production/rekenhuis-urban-compleet-20261108`. Start `python3 -m http.server 8000 --directory site` en open **http://localhost:8000/wiskunde/rekenhuis/urban-room.html**. Kies een meubel, draai, sleep of plaats via tegel/kolom/rij; berg op en plaats terug. Herladen, bestandsexport/import en vergelijken met de bestaande beelden werken in dezelfde fixture. Eigen sleutel `rekenhuis_productie_urban-street_v1`; gewone saves worden niet gelezen of geschreven door de proefloader.

| ID | Productiebesluit |
|---|---|
| urban-desk | Direct AI-beeld: reclaimed hout, staal, bestaande laptop als onderdeel van bureau |
| urban-shelf | Direct AI-beeld: hout, staal, boeken en dozen |
| urban-sofa | Direct AI-beeld: zachte petrolkussens, stofdetail en metaal |
| urban-bed | Direct AI-beeld: stalen eenpersoonsbed, hout, natuurlijke dekbedplooien |
| urban-chair | Direct AI-beeld: afgeronde petrolbekleding en stalen poten |
| urban-floor-lamp | Direct AI-beeld: verweerd zwart metaal en warme binnenkap |
| urban-rug | Goede bestaande grafische vector uit ronde 5 behouden |
| urban-skateboard | Goede bestaande streetdecoratie uit ronde 5 behouden |
| urban-sport-poster | Bestaande sportposter behouden, raamvrij volgens bestaande regels |

## Voor/na en bronnen

| Breedte | Voor | Na |
|---|---|---|
| 390 | [Kamer](../../bronnen/rekenhuis/productie/urban-street/screenshots/voor-390.png) | [Kamer](../../bronnen/rekenhuis/productie/urban-street/screenshots/na-390.png) |
| 768 | [Kamer](../../bronnen/rekenhuis/productie/urban-street/screenshots/voor-768.png) | [Kamer](../../bronnen/rekenhuis/productie/urban-street/screenshots/na-768.png) |
| 1280 | [Kamer](../../bronnen/rekenhuis/productie/urban-street/screenshots/voor-1280.png) | [Kamer](../../bronnen/rekenhuis/productie/urban-street/screenshots/na-1280.png) |

Werkelijke browserbeelden, dezelfde fixture en camera. De negen artikelen staan ook met vier beelden onder de kamer. De rijke versie van de bestaande Urban-ronde-5-kamer is de stijlreferentie; geen nieuw algemeen conceptonderzoek.

[Originele generatie](../../bronnen/rekenhuis/productie/urban-street/voor-achter-bron.png), [gekozen alpha-bron](../../bronnen/rekenhuis/productie/urban-street/voor-achter-alpha.png), [prompt](../../bronnen/rekenhuis/productie/urban-street/prompt.txt), [alphacorrectie](../../bronnen/rekenhuis/productie/urban-street/alpha-prompt.txt), [specificatie](../../bronnen/rekenhuis/productie/urban-street/spec.json), [manifest](../../site/wiskunde/rekenhuis/assets/urban-production/manifest.json). De eerste bron had een witte achtergrond met alpha 186–252 en werd automatisch afgewezen. Eén gerichte image_gen-correctie maakte transparantie bruikbaar; de export normaliseert zwakke buitenalpha en behoudt de objectpixels. Geen Blender of handmatig vervangen door een vlak vectorbeeld. Voor-/achterbron plus verantwoorde spiegeling.

## Techniek, verificatie en grenzen

Gedeelde proefkamercomponenten zijn identiek aan de Cozy-PR en op deze branch meegenomen, zodat iedere stijl afzonderlijk kan worden beoordeeld en gemergd. De renderer accepteert optioneel een alternatieve beeldresolver; reguliere gebruikers krijgen dezelfde bestaande resolver. Het opgeslagen kamerstijlcontract blijft Cozy, zoals de bestaande Urban-proef; alleen de presentatie krijgt Urban. Validatie is niet versoepeld.

Chromium 156 op 390/768/1280: alle negen artikelen geplaatst, geselecteerd, in alle toegestane richtingen gedraaid, opgeborgen/teruggeplaatst, herladen en echt geëxporteerd/geïmporteerd. Gewone save bytegelijk; geen pagina-/HTTP-fouten, externe verzoeken of overloop. Beschadigde/geblokkeerde opslag blijft intact met speelbare vensterproef. [Machinebewijs](../../bronnen/rekenhuis/productie/urban-street/browser-results.json). Herhaal met `STYLE=urban-street node bronnen/rekenhuis/productie/acceptance.cjs` bij draaiende lokale server.

Kleine materiaal-/lichtverschillen tussen AI-richtingen blijven; spiegeling behoudt de bronlichtzijde. Zachte vaste contactschaduwen zijn spelpresentatie. De oorspronkelijke ronde-5-architectuur houdt beton en baksteen herkenbaar en vrij licht. Geen fysiek toestel of Safari getest. Eén gerichte visuele correctieronde voor alpha; klaar voor gebruikersbeoordeling, niet gemergd of gepubliceerd.

Definitief: 103/103 modeltests (101 bestaande + twee gedeelde fixture-/opslagregressies) groen; 24 lossless WebP’s en metadata bytegelijk bij herexport; 46 browsermodules actueel; algemene sitecontrole Alles in orde.


Laatste samenloopcontrole: alle vijf stijlkandidaten combineren zonder conflicten met actuele main `21595e06`; 116 modeltests groen, 60 browsermodules actueel, sitecontrole Alles in orde. Dezelfde gedeelde renderer is in Gaming/Cozy/Urban/Retro opgenomen. Een aanvullende korte-klikfout door pointercapture is opgelost; definitieve browseracceptatie op 390/768/1280 bevestigt ook echte muis-/aanraakselectie per artikel naast toetsenbordselectie. Zie [centraal opleverrapport](https://github.com/jtreinders/Oefenlab/blob/production/rekenhuis-pipeline-inventaris-20261108/overdracht/rekenhuis-productie/oplevering.md).
