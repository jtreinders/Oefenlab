# Ronde 6 — drie vervolgrichtingen (niet gebouwd)

Onderzoek na de visuele ronde 5. Urban blijft een optionele proef met negen losse artikelen. Prijzen, IDs, opslagversie 6 en actieve collecties Cozy/Gaming zijn in ronde 5 niet veranderd. De onderstaande doorlooptijden zijn ramingen voor één ontwikkelaar, inclusief illustraties, review en regressie; geen toezegging of implementatieopdracht.

| Richting | Visuele meerwaarde | Technische complexiteit | Raming | Regressierisico | Meerwaarde voor leerlingen |
|---|---|---|---|---|---|
| A. Kledingrek en plant in betonnen pot | Hoog: kleding maakt jongerenkamer persoonlijk; groen breekt steen/staal en geeft atelier leven | Laag–middel: twee losse modellen, acht aanzichten, catalogus/raakvlak en plaatsing beoordelen | 2–4 werkdagen | Beperkt zolang proef, bestaande IDs en saves behouden blijven | Meer keuze en herkenning; kopen, ruimtelijk plannen en draaien met verschillende silhouetten |
| B. Urban volwaardige collectie | Middel: bestaand werk vindbaar zonder proeflink, weinig nieuw beeld | Hoog: collectie- en voorbeeldopslag, validatie/migratie, winkel, presentatie en terugkeer grijpen in elkaar | 4–7 werkdagen | Hoog: oude saves kunnen ongeldig worden door alleen een collectie toe te voegen | Groot bereik: leerlingen kunnen Urban zelfstandig kiezen naast Cozy/Gaming |
| C. Scandinavisch/Japandi | Hoog: rustige lichte kamer met hout, linnen en organische vormen | Middel–hoog: eerst bron-/materiaalkaart, proefschil en representatieve meubels, daarna pas volledige collectie | 5–8 werkdagen voor beperkte proef | Middel als volledig afgeschermde proef; hoog bij directe activering | Extra identificatie en rustige visuele keuze; minder gericht op streetcultuur |

## A — begrensde uitbreiding

Onderzoek een open kledingrek (circa 2×1) en een plant in betonnen pot (circa 1×1). Dit zijn ontwerpmaten, geen vastgesteld plaatsingscontract. Bepaal product-ID's en prijzen pas bij aparte scopegoedkeuring. Maak silhouetproeven op 390 px vóór volledige detaillering. Het rek moet duidelijk verschillen van de kast: hangende stof en open bovenruimte. De plant vraagt geloofwaardige organische bladeren, geen groene bol op een stok. Modelleer schaduwen in dezelfde projectie en houd bladeren binnen vastgestelde SVG-marges.

Behoud de negen bestaande objecten. Voeg niets automatisch toe aan opgeslagen kamers; gebruik een expliciet nieuw voorbeeld of optionele reset met heldere uitleg. Laat de bestaande atelier- en jongerenkamersleutels intact. Aanvullende acceptatie: kopen, saldo, vier rotaties, botsing, raakvlak, overlap met kleed, export/import, kleine schermen en overzicht.

## B — eerst een opslagontwerp

Actuele bronplaatsen:

- `config.mjs`: `collections` bevat alleen Cozy/Gaming. `catalogCollections` kent Urban al als proeflabel; de negen artikelen bestaan al. Alleen de eerste constante uitbreiden is onveilig.
- `storage.mjs:validateDesign()`: valideert voor **iedere actieve collectie** een voorbeeldinventaris en camera. Een oude save mist Urban-sleutels. De migraties voor schema 1–5 gebruiken eveneens de actuele collectiekaart; deze mogen historische saves niet afwijzen voordat aanvulling plaatsvindt.
- `presets.mjs:newDesign()`: maakt voorbeelden/camera's uit de eigen `layouts`-kaart (nu alleen Cozy/Gaming); `exampleInventory()` selecteert via `collections`. Beide kaarten moeten samen worden ontworpen. Maak nieuwspelinitialisatie en oude-save-migratie expliciet compatibel. Stel vóór implementatie vast of een nieuwe opslagversie nodig is; voeg geen impliciete verplichte velden toe aan versie 6.
- `app.mjs`: filtert Urban uit de winkel zonder `urbanproef=1`, hernoemt Cozy uitsluitend in de proef en kiest twee aparte demosleutels. Volwaardige Urban heeft eigen stijlselectie/presentatie nodig zonder Cozy te vervangen. Onderzoek `room-style`, `room-mode`, filters, navigatie, camera en huisoverzicht samen.
- `room-shell.mjs:presentationRoom()` en `visual-resolver.mjs`: proefpresentatie mag niet de permanente bron van een volwaardige Urban-kamer worden. Houd gewone Cozy/Gaming-afbeeldingen gelijk.

Maak migratiefixtures van schema 1–6, inclusief aangepaste voorbeelden, camera's, Urban-bezit uit de proef, beschadigde opslag en geblokkeerde writes. Bewijs import/export heen en terug, geen dataverlies, behoud munten/bonnen/bonus/bouwbewijs, en meerdere tabbladen. Beslis expliciet wat de twee demos worden; kopieer ze niet automatisch naar het gewone spel. Herhaal de volledige browserregressie en 5A/5B. Het eerdere herstel van ongeldige saves in PR #324 is een concrete waarschuwing tegen alleen `collections` uitbreiden.

## C — eerst een beperkte visuele proef

De historische labels `scandinavisch` en `japandi` staan in `styles`, maar zijn geen actieve collecties of vastgestelde catalogus. Stel eerst een materiaalkaart op: licht eiken, warm linnen, matte kalk, beperkt groen, zachte vormen en helder daglicht. Begin met één representatieve kamer en drie losse silhouetten (bed, lage kast/bureau, stoel), vergelijk met het goedgekeurde Rekenhuis-concept. Geen kopie van Cozy met minder verzadiging. Houd dezelfde isometrie, contactschaduwen en mobiele leesbaarheid aan. Prijzen/IDs/activering vragen aparte besluiten.

## Aanbeveling

**Kies A als eerstvolgende bouwronde**, na visuele beoordeling van ronde 5. Twee onderscheidende objecten vergroten de eigen identiteit van beide kamers met beperkte opslag- en regressierisico's. Maak parallel daaraan alleen een concreet migratieontwerp voor B, zonder de collectie al te activeren. Neem B daarna als afzonderlijke technische ronde met oude-save-bewijs. Bewaar C als volgende ontwerpproef zodra Urban voldoende kwaliteit en stabiliteit heeft; drie stijlen tegelijk uitwerken verspreidt de aandacht te veel.

De conceptkwaliteit is nog niet bereikt: vooral organische vormen, werkelijk zachte stofplooien en schilderachtige materiaalvariatie ontbreken. Als de visuele review die kloof zwaarder vindt dan extra keuze, gaat een kleine materiaal-/vormcorrectie vóór A. Geen ronde-6-code, nieuwe artikelen, prijzen of migraties toegevoegd.
