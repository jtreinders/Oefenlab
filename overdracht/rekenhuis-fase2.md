# Rekenhuis v1.0 — fase 2

## Opdracht en actuele basis

De expliciete fase-2-opdracht omvat twee visueel ingerichte, werkelijk bewerkbare voorbeeldkamers, een visuele winkel en verbeterde tabletbediening. Branch: `feature/rekenhuis-fase2`, doelbranch: `main`. Niet automatisch samenvoegen of publiceren.

Vooraf zijn `AGENTS.md`, `ONTWIKKELAFSPRAKEN.md`, alle bestaande Rekenhuis-modules, bronproeven en overdrachten gelezen. GitHub is opnieuw opgehaald: actuele main is `3865f9b701cf83728d14f6d89643ad8a73190f15` (Rekenlab G1, PR #50). De oorspronkelijke fase 1 (#48) is samengevoegd. De afsluitende controle en focuscorrectie staan in de nog open [PR #51](https://github.com/jtreinders/Oefenlab/pull/51), met vier geslaagde workflows op `73f902c`. Deze branch bouwt op die gecontroleerde afronding voort en bevat die wijziging ook zolang #51 niet is samengevoegd. Er is geen PR namens de eigenaar gemerged.

Het historische `rekenhuis-fase2-voorstel.md` is vervangen door de expliciete gebruikersopdracht met twee collecties. Vooraf aangekondigde structuur: afzonderlijke renderer, gestures en presets naast de bestaande domeinmodules, lokale assets, bijbehorende generator en tests onder `bronnen/rekenhuis/`. Andere apps en gedeelde sitebestanden blijven buiten de wijziging.

## Wat is gebouwd

- Twee kamers van 6 × 6 tegels met ieder tien geplaatste, bewerkbare voorwerpen. Vloerplanken met houtnerf, afgewerkte wanden, raam met landschap, plinten, schaduwen en selectie. Het raster verschijnt alleen tijdens meubelkeuze/plaatsing.
- Cozy & Nature: houten bed, zachte bank, bureau, bureaustoel, boekenkast, staande lamp, plant, geweven vloerkleed, bijzettafel en botanische wanddecoratie.
- Hardcore Gaming: gamingbureau, gamingstoel, pc, meerdere monitoren, headsethouder, gamingkast, LED-verlichting, simracecockpit, gamingbank en e-sports-wanddecoratie. Antraciet, staal, dieprood en koud wit; Neon & Cyber blijft een afzonderlijke toekomstige collectie. De website-interface blijft licht.
- Twintig artikelen met tachtig eigen lokale SVG-aanzichten. Alle afbeeldingen zijn reproduceerbaar met de bron-generator; de statische site heeft geen bouwstap nodig.
- Winkel en inventaris met grote afbeeldingen, stijl- en categoriefilters, prijzen, aantallen in bezit, productvoorbeeld en afzonderlijke koop-/plaatsacties. De lijst kan per 24 items worden uitgebreid.
- Selecteren, slepen, geldig neerzetten, draaien, verplaatsen en opbergen. Ongeldige drops bewaren de vorige positie. Muis, pointer-touch, tweevingerzoom, cameraverschuiving en zoomknoppen. Een expliciete cameramodus voorkomt meubelverplaatsing tijdens navigeren.
- Toetsenbordselectie met Enter/spatie, tegelnavigatie met pijltjes, plaatsen via rij/kolom, zichtbare focus en grote knoppen. Het docententestlab is ingeklapt en gescheiden van de bouwinterface.
- Verlichting aan/uit, een korte opwarmanimatie, pauzeknop, stilstand bij reduced motion en pauze in een verborgen tabblad.
- Opslagschema 2 met verliesvrije migratie van fase 1, export/import en afzonderlijk opgeslagen voorbeeldindelingen en camera's.

## Voorbeeldmeubels en eigen voortgang

Een nieuw profiel opent Cozy & Nature als voorbeeld. Beide voorbeelden hebben een geleende inventaris met alle twintig meubels; tien zijn vooraf geplaatst. Leerlingen kunnen dus direct beide stijlen bewerken en combineren. Dit wijzigt geen muntensaldo, verdiende munten, bonnen of eigen gekochte meubels. De interface noemt dit expliciet.

`Jouw eigen kamer` gebruikt uitsluitend de werkelijk gekochte inventaris. Aankopen komen altijd daar terecht, ook wanneer een voorbeeldkamer openstaat. Voorbeelden zijn geen gratis weg te sluizen inventaris. Een fase-1-save opent automatisch de eigen kamer met de bestaande indeling.

## Architectuur en gegevensmodel

| Bestand | Verantwoordelijkheid |
| --- | --- |
| `config.mjs` | Centrale muntregels, boosters, catalogus, collecties, categorieën en beeldmetadata |
| `results.mjs`, `rewards.mjs`, `boosters.mjs`, `shop.mjs` | Bestaande onafhankelijke rekenresultaten, unieke beloning, boosters en aankopen |
| `world.mjs` | Logische voetafdruk, geldigheid, botsingen, plaatsen, draaien en opbergen |
| `renderer.mjs` | Kameromhulsel, projectie naar SVG, generieke afbeeldingen, tekenvolgorde, selectie en plaatsingsvoorbeeld |
| `gestures.mjs` | Muis-/touchgebaren, begrensde camera en één actie per touchknop |
| `presets.mjs` | Twee bewerkbare voorbeelden en keuze tussen voorbeeld/eigen inventaris |
| `storage.mjs` | Validatie, migratie, lokale opslag, export en import |
| `app.mjs`, `index.html`, `style.css` | Leerlinginterface, toegankelijk alternatief en docententestlab |
| `assets/` | Twintig illustraties in vier aanzichten; manifest `illustrations.json` |
| `bronnen/rekenhuis/assets/` | Reproduceerbare SVG-generator en toelichting |

Catalogusrecord: stabiele `id`, `style`, `category`, `price`, `width`, `depth`, `rotations`, `layer`, `height`, `variants`, `assetVersion` en `visual`. `visual` bevat `views`, `size`, `anchor` en optionele `animation`. De renderer ondersteunt een framepad als metadata-ingang; er is nog geen algemene sprite-afspeelklok. De huidige betekenisvolle lichtanimatie gebruikt CSS. Er zijn elf stijl-ID's gereserveerd, waarvan twee uitgewerkt. Nieuwe afbeeldingen veranderen geen botsingsregels. Er staan geen specifieke meubelvormen in de plaatsingsengine; die horen uitsluitend in de illustratiebron.

De projectie gebruikt 80 × 40 per tegel. De tekenvolgorde volgt een gedeeltelijke dieptevolgorde van logische voetafdrukken. Wanddecoratie, vloerkleden en meubels zijn aparte lagen: een kleed mag onder meubels liggen; twee meubels mogen elkaar niet bezetten. Wanddecoratie staat uitsluitend aan een passende achterwand en gebruikt aanzichten 0 en 3. Die beperking voorkomt dat het object van de muur af draait. Niet ieder wandobject heeft daarom vier plaatsbare draaiingen.

Inventarisinstantie: `{id,catalogId,placement,powered?,variant?}`. Plaatsing blijft `{roomId,x,y,rotation}`. Opslag behoudt de sleutel `rekenhuis_v1`; `schemaVersion` wordt 2. `design` voegt `mode`, `style`, `paused`, `examples` en `cameras` toe. Geen financieel veld of bestaande object-ID wordt hernoemd. De zes oorspronkelijke prijzen en voetafdrukken blijven behouden. Import valideert saldo, bonnen, botsingen, lagen en camera vóór vervanging. Bij geblokkeerde/beschadigde opslag blijft spelen/export mogelijk en wordt de oude opslag niet overschreven. Een tweede tabblad blokkeert overschrijven totdat de pagina is herladen.

Muntregels blijven centraal in `rules`: goed onder niveau 1, passend 2, hoger 3; fout 0; tien afgerond +5; tien goed +5; eerste beheersing +20. ×2/×3 vermenigvuldigen alleen goede passende/hogere antwoorden. Maximaal één actieve booster, duur één geschikte reeks, geen vermenigvuldiging van bonussen. Startmunten 25 tellen niet als verdiend. De beloningsengine ontvangt de relatie van de rekengenerator en bepaalt deze niet zelf.

## Controles

De reproduceerbare proeven staan in `bronnen/rekenhuis/tests/`. `model.test.mjs` voert ook `phase2.test.mjs` uit. De Rekenhuis-workflow voert model- en browserproeven uit.

| Controle | Resultaat |
| --- | --- |
| Rekenhuis-modelproeven | 19 groepen geslaagd: 99 muntcombinaties, dubbele sessies, boosters, aankopen, plaatsing, lagen, rotaties, migratie, opslagschade, voorbeelden en beeldmetadata |
| Rekenlab-model/G1 | 24 unieke groepen geslaagd, inclusief 20.000 gegenereerde opgaven; de losse G1-suite is daarnaast apart geslaagd |
| Gerichte browserproef | Volledig geslaagd op 390/768/1280 px: kopen, plaatsen, draaien, slepen, ongeldige drop, opbergen, toetsenbord, touch/pinch, filters, gemengde stijlen, herladen, exportdownload/import, fase-1-JSON via opslag én import, actieve booster, geblokkeerde opslag en tabbladconflict |
| `python tools/controleer.py` | 35 onderdelen, 75 HTML-bestanden, Alles in orde |
| `python bronnen/tests/audit-controles.py` | Geslaagd: controle wijst nieuwe stijlovertreding en onbekend onderwerp af |
| Algemene `tools/browsertest.py` | 60 pagina's in orde; uitsluitend de twee al bekende horizontale-overloopwaarschuwingen bij Schakelingenlab en practicum |
| Prestatie | 36 geplaatste meubels × 10 renders: lokaal 32 ms (grens in de proef: 2.000 ms) |
| Netwerk/console/layout | Geen JavaScript-fouten, mislukte/ontbrekende bronnen of externe verzoeken; geen horizontale pagina-overloop op de drie geteste breedtes |
| `git diff --check` | Geslaagd |

De browserproef gebruikt echte browserinput: muis of Chromium-touchinput (inclusief twee contacten voor pinch), geen directe aanroep van de plaatsingsfunctie. Telefoon 390, tablet 768 en desktop 1280 px. De lokale runner gebruikt geïnstalleerde Edge/Chromium; de algemene repositorytest zelf is ongewijzigd. Bij parallel uitvoeren trad lokaal een bronlaadtime-out op; daarom wordt de gerichte eindcontrole afzonderlijk uitgevoerd. Dit blijft als testgeschiedenis vermeld.

## Grenzen en vervolg

Fysieke iPad/Android-tablets, Safari, Firefox, schermlezers en klassentest zijn niet getest. De browseremulatie vervangt die apparaatcontrole niet. Het prestatiegetal hieronder is een lokale indicatie, geen garantie voor oudere tablets.

Geen automatische livekoppeling met Rekenlab toegevoegd: het bestaande gebeurteniscontract en resultaatimport blijven beschikbaar. Geen volledige catalogus, extra verdiepingen/kavels, dieren, stadion, zwembad, dierentuin, helikopterplatform of landgoed gebouwd. Ook nog geen volledige kleurvarianteninterface, spriteproductiepipeline, algemene wandbouw of willekeurige voorwerpstapeling op bureaus. Gamingapparatuur staat op eigen plaatsbare voeten/standaards.

Vervolg na beoordeling: klassentest van herkenbaarheid en touch, fysieke tabletcontrole, eventueel verdere assetverfijning en daarna pas een afzonderlijk goedgekeurde volgende fase. Geen sitebrede voorstellen in deze wijziging.

## Beelden

![Cozy & Nature](rekenhuis-fase2-beelden/cozy-nature.png)

![Hardcore Gaming](rekenhuis-fase2-beelden/hardcore-gaming.png)

![Winkel](rekenhuis-fase2-beelden/winkel.png)
