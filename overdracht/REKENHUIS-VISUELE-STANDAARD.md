# Rekenhuis — visuele standaard en kwaliteitsaudit (fase 4B, aanvulling 4C)

Datum: 21 oktober 2026. Werkkaart: **Ter controle**. Branch: `feature/rekenhuis-visual-quality`, doel: `main`. De referentie is door de opdrachtgever goedgekeurd; de uitwerking van deze standaard en de beperkte proef worden met deze PR ter beoordeling aangeboden. Geen toestemming voor een volledige grafische vervanging, fase 5 of grote nieuwe gebieden.

## 1. Actuele technische basis

Vooronderzoek op GitHub-main **`88f3d64`**. Fase 4 is samengevoegd via PR #59; het definitieve rapport via #60. Alle vier workflows van de fase-4-rapportcommit `5f96cdd` zijn groen: Rekenhuis, Rekenlab, leerinhoud/laadherstel en algemene controle. Bij de start van 4B waren er geen open PR's. Main bevat inmiddels ook de afzonderlijke Rekenlab-ontwerpdocumentatie uit #61; die verandert de spelcode niet.

Gelezen: actuele app-/renderer-/opslag-/economieconfiguratie, eigen illustratiebronnen, `AGENTS.md`, `ONTWIKKELAFSPRAKEN.md` en de overdrachten van fase 1–4, inclusief het eerdere fase-2-voorstel. De expliciete 4B-opdracht geeft toestemming voor de audit, standaard en beperkte demonstratie. De algemene site, referentielabs en economie blijven buiten de wijziging.

Technisch is fase 4 een functionerend bouwspel met onafhankelijke plaatsing, kamers/verdiepingen, zes gefaseerde sportprojecten, zestien tuinartikelen en schema-4-opslag. De technische volwassenheid is geen bewijs van definitieve grafische kwaliteit. De fase-4-overdracht benoemt die visuele achterstand al.

## 2. Vastgelegde referentie

![Door opdrachtgever goedgekeurd concept](../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg)

- Originele aangeleverde afbeelding: **Foto 1.jpg**, in de werkomgeving `1-Foto-1.jpg`, 1280 × 853 pixels. Opdrachtgever omschrijft deze als gegenereerd concept en wijst haar in fase 4B aan als visueel doel.
- Ongewijzigde kopie: `bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg`.
- SHA-256: `7ac5fc23c71ab5e2b99a43e36668cb60392621883cf242d46a0cd1af19e1437a`.
- Geen vervangende internetreferentie gebruikt. Generatietool, maker van de onderliggende generatie en licentie zijn niet nader aangeleverd; daarover wordt geen claim toegevoegd. Gebruik hier: door opdrachtgever aangeleverde ontwerpreferentie. De afbeelding wordt geen spelachtergrond of catalogusasset.

**Visuele doelstelling:** krachtige, verzadigde kleuren; fris en duidelijk groen voor gras, bomen en beplanting; zichtbaar onderscheid tussen hout, steen, stof, staal, glas en water; gedetailleerde isometrische gebouwen en objecten; rijke schaduwen en diepte; een speelse, verzorgde game-interface; herkenbare voorwerpen op tabletformaat; één samenhangende wereld van huis, tuin en sport.

Fletse, kleurloze of schematische testvormgeving is geen definitieve grafische stijl. Een verzadigingsfilter over het hele scherm voldoet niet: materiaal, vorm, licht en herkenbaarheid moeten afzonderlijk kloppen. De schilderachtige rijkdom van het concept blijft het doel; de beperkte vectorproef hieronder is een tussenstap.

## 3. Visuele audit van de actuele standaardweergave

Beoordeeld vóór inschakelen van de proef, op dezelfde ingedeelde testwereld en bestaande voorbeeldkamers. Screenshots staan in `overdracht/rekenhuis-4b-beelden/voor-*.png`. Desktop 1440 px en tablet 768 px zijn bekeken; het betreft browserformaten, geen fysieke tablettest. De scores zijn een onderbouwde ontwerpbeoordeling, geen objectieve gebruikerstest.

Schaal: **1** schematisch/testbeeld; **2** herkenbaar maar ver van de referentie; **3** verzorgd prototype met duidelijke hiaten; **4** benadert de referentie op gebruiksformaat; **5** voldoet aan het goedgekeurde visuele doel op vergelijkbare schaal. Samenhang betreft zowel het onderdeel intern als de verbinding met de hele wereld.

| Onderdeel | Visuele kwaliteit | Kleurkracht | Detailniveau | Samenhang |
| --- | --- | --- | --- | --- |
| [Huis en kamers](rekenhuis-4b-beelden/voor-huis.png) | **2/5** — kamers zijn echte uitsneden, maar gevels blijven dunne vlakken zonder de bouwkundige rijkdom van het concept. | **2/5** — crème en grijs domineren; kozijnen, hout en vloer liggen dicht bij elkaar. | **2/5** — ramen, plinten en deuren bestaan; gevelreliëf, steenstructuur en uitgewerkte trappen ontbreken. | **3/5** — kamers sluiten geometrisch aan en meubels delen de projectie; het huis oogt veel lichter en vlakker dan tuin/sport. |
| [Cozy & Nature](rekenhuis-4b-beelden/voor-cozy.png) | **3/5** — bed, bank, kast, bureau en lamp zijn zonder labels herkenbaar. | **2/5** — salie, beige en lichtbruin hebben weinig kleurkracht tegenover het warme groene voorbeeld. | **3/5** — boeken, houtnerf, kussens en raam zijn zichtbaar; textiel en rondingen blijven eenvoudig. | **3/5** — hout en zachte kleuren vormen een familie; lichtval en materiaalniveau zijn nog niet overal gelijk. |
| [Hardcore Gaming](rekenhuis-4b-beelden/voor-gaming.png) | **3/5** — apparatuur, simracecockpit en gamingstoel zijn herkenbaar; losse apparatuur staat op eigen standaards. | **3/5** — antraciet en rode accenten onderscheiden deze kamer; zwart-grijze delen lopen op afstand samen. | **3/5** — monitoren, kastvakken en rode bekleding geven details; staal, glas en schermreflectie blijven vlak. | **3/5** — duidelijke eigen e-sports-stijl en dezelfde projectie; meubelvormen missen nog de robuuste afwerking van de referentie. |
| [Tuin en gras](rekenhuis-4b-beelden/voor-tuin.png) | **2/5** — het perceel is helder begrensd maar lijkt op een groot egaal speelvlak. | **1/5** — `#b7c999` oogt mat/olijfgroen naast het frisse gras in de referentie. | **1/5** — een herhaald sprietpatroon vervangt bodemvariatie; randbegroeiing en natuurlijke overgangen ontbreken. | **2/5** — tuin en huis delen coördinaten; er ontbreekt een overtuigende overgang van vloer/gevel naar paden en groen. |
| [Bomen en beplanting](rekenhuis-4b-beelden/voor-tuin.png) | **2/5** — stammen en bladergroepen zijn herkenbaar; kruinen blijven ronde gestapelde vormen. | **2/5** — groen is gedempt en soorten hebben weinig verschillende licht-/schaduwtinten. | **2/5** — takken, bladgroepjes en bloemen zijn aanwezig; organische silhouetten, soortkenmerken en bladschaduw zijn beperkt. | **2/5** — planten gebruiken dezelfde projectie, maar buitenbomen en kamerplanten verschillen sterk in detaillering en schaduw. |
| [Zwembad en water](rekenhuis-4b-beelden/voor-sport.png) | **2/5** — zwembad, ladder en eindfase met terras zijn leesbaar; het water blijft een vlak. | **2/5** — licht cyaan geeft te weinig verschil tussen diep water, rand en terras. | **2/5** — waterlijnen en trap bestaan; diepteverloop, rimpelreflecties, tegelrand en contactschaduw ontbreken grotendeels. | **3/5** — bouwfasen en terrasmeubilair sluiten aan op de wereld; het water is minder rijk dan het omliggende hout en groen. |
| [Sportvelden](rekenhuis-4b-beelden/voor-sport.png) | **3/5** — doelen, baskets, netten en lijnen maken alle sporttypen herkenbaar. | **2/5** — gras-/baanvlakken zijn zacht en weinig contrastrijk; witte lijnen zijn op overzichtschaal dun. | **2/5** — basislijnen en hekwerk bestaan; ondergrondtextuur, slijtplekken, stevige materiaalranden en gerichte schaduwen ontbreken. | **3/5** — zes voorzieningen gebruiken dezelfde maat/projectie; de stap van tuin naar sport oogt nog abrupt. |
| [Winkel](rekenhuis-4b-beelden/voor-winkel.png) en [inventaris](rekenhuis-4b-beelden/voor-inventaris.png) | **3/5** — afbeeldingen, prijzen, aantallen en kopen/plaatsen zijn duidelijk gescheiden. | **2/5** — witte kaarten zijn leesbaar, maar hun zachte assets hebben weinig visuele aantrekkingskracht. | **2/5** — productbeelden zijn verkleinde spelassets; materiaalstructuur verdwijnt en pictogrammen zijn beperkt. | **3/5** — winkel en wereld gebruiken dezelfde catalogusbeelden; de winkel mist nog de compacte, speelse collectiepresentatie van het concept. |
| [Navigatie, knoppen en kleur](rekenhuis-4b-beelden/voor-tuin.png) | **3/5** — duidelijke teksten, grote knoppen en zichtbare focus ondersteunen bediening; veel verticale panelen trekken aandacht weg van de wereld. | **3/5** — Oefenlab-blauw is krachtig en leesbaar; groen en materiaalaccenten worden in de bediening nauwelijks gebruikt. | **2/5** — verzorgde randen en groepen; weinig eigen pictogrammen, spelstatusaccenten of visuele hiërarchie zoals in de referentie. | **3/5** — consistent lichte Oefenlab-interface; de verbinding met de rijkere spelwereld is nog onvoldoende uitgewerkt. |

De grootste achterstand ligt bij gras, beplanting, bouwkundige materialen en schaduwen. De bestaande herkenbaarheid en toegankelijkheid zijn bruikbaar als technische basis; deze scores zijn geen voorstel om die te vervangen door een druk dashboard.

## 4. Voorgesteld herbruikbaar palet

![Voorgesteld palet voor wereld en bediening](../bronnen/rekenhuis/visueel/palet.svg)

De kleuren in `site/wiskunde/rekenhuis/visual-quality.mjs` zijn het uitvoerbare proefpalet. Kleuren voor de wereld mogen verzadigd zijn; tekst- en bedieningskleuren houden hun eigen contrastrijke rollen. Een kleur heeft één materiaal-/lichtrol en wordt niet als willekeurige schermfilter toegepast.

| Materiaal / rol | Licht | Basis | Schaduw |
| --- | --- | --- | --- |
| Fris gras | `#83cc45` | `#58ad32` | `#337c29` |
| Bladgroen | `#82bd42` | `#308937` | `#155e2c` |
| Warm eiken | `#edbd70` | `#b86e2c` | `#74411e` |
| Pleister / warme wand | `#fff0d0` | warm wit | `#d3b58b` |
| Steen | `#eee5cd` | `#aaa995` | `#666e60` |
| Water | `#71e1eb` | `#129ec9` | `#096d99` |
| Cozy-textiel | `#a5c76a` | `#67973e` | `#355e2c` |
| Terracotta | `#f2a365` | `#c35d32` | `#883c23` |
| Hardcore Gaming | koud wit `#eef7f5` | antraciet `#252b31` | dieprood accent `#bc2830` |
| Bediening | paneel `#ffffff` | tekst `#163345` | bestaande actieblauw `#1d4fd8` |

Tekstcombinaties worden met relatieve luminantie gecontroleerd op minimaal **4,5:1**: `#163345` op wit en op `#eff8df`; wit op `#1d4fd8`; `#23422d` op `#fffef1`. Focus/essentiële bedieningsranden vragen minimaal 3:1 tegen hun achtergrond. De proefrand `#669d3c` op wit haalt dit. De berekende tekstverhoudingen zijn respectievelijk **13,18:1**, **12,02:1**, **6,64:1** en **10,96:1**. Groen/geel/rood in de wereld zijn nooit de enige indicatie van geldige plaatsing: ✓/×, tekst en een contour blijven nodig. De donkere focus-/selectiecontour `#163345` op het nieuwe gras haalt circa **4,67:1**. Een lichte halo ondersteunt de contour bij donkere objectranden. ✓/× en de terugmelding blijven behouden. Niet iedere wereldkleur is geschikt als tekstkleur.

De bestaande `--ol-*`-variabelen, fonts en vakkleur blijven leidend voor de website. Geen gedeelde CSS-variabelen overschrijven. De donkere knoppenbalk uit de conceptplaat is geen opdracht voor een donkere website: behoud lichte panelen en geef spelaccenten lokaal vorm.

## 5. Grafische productiestandaard — ter goedkeuring

### Materialen en texturen

- Hout: warme basistint, zichtbare planken en doorlopende fijne nerf volgens het vlak. Kopshout, rand, poten en blad hebben verschillende helderheid; geen herhaald blokverloop dat op schaakbord of bakstenen lijkt.
- Steen/terras: grotere tegelvoegen op de grond, ruwe details op korte afstand, rustige vlakken in overzicht. Duidelijk donkerder contactrand onder muren, potten en zware objecten.
- Stof: zachte volumes, naden en subtiele weefstructuur. Details mogen bij tabletverkleining verdwijnen, de vorm en kleurvlakken niet.
- Bladeren: organische silhouetten en meerdere soorten bladgroepen. Licht boven/links, donkere overlap in de kruin, zichtbare stam-/takstructuur. Geen reeks identieke groene cirkels als definitieve boom.
- Water: rijk blauw/cyaan met diepteverloop, lichte randreflectie en enkele rustige rimpels. Vijver is natuurlijker en donkerder dan zwembad; tegels en ladder blijven scherp herkenbaar.
- Hardcore Gaming: antraciet, staal, dieprood, koud wit, mat/glans onderscheid. Neon & Cyber krijgt later een eigen palet en collectiesysteem; geen automatische roze/paarse/cyaan-neonlaag over Hardcore Gaming.

### Licht en schaduw

Eén gedeelde lichtbron van linksboven in het beeld. Bovenkanten zijn het lichtst, zijvlakken onderscheiden zich, holtes en contactpunten het donkerst. Grondschaduw valt naar rechtsonder, zacht aan de buitenrand en stevig onder voeten/wanden. Geen losse grijze zweefellips als enige dieptewerking. Raamlicht en lamplicht vullen de hoofdverlichting aan en maken tekst of selectie nooit onleesbaar. Materiaalbelichting blijft per oppervlak doorlopend, niet herhaald per klein patroonvak.

### Projectie, schaal en objectmaten

Behoud de bestaande spelprojectie: één tegel **80 × 40**; `screenX = 300 + (x-y)*40`, `screenY = 100 + (x+y)*20-z`. Dit is de gebruikelijke 2:1-spelprojectie (dimetrisch, diagonalen circa 26,565°); niet plots omzetten naar een 30°-projectie. Verticale lijnen blijven verticaal en er zijn geen perspectiefvluchtpunten.

Logische voetafdruk, laag en rotatie blijven onafhankelijk van de afbeelding. Voeten/onderrand moeten bij alle aanzichten hetzelfde vloeranker volgen. Objecten mogen geen buren of muren visueel doorsnijden; de afgebeelde draagvorm blijft binnen de gereserveerde voetafdruk. Overhang van blad, kap of kussen moet met hoogte, hitgebied en buren worden gecontroleerd. Wijzig een bestaande voetafdruk/ID nooit als louter grafische aanpassing.

Maak ieder hoofdobject op 768 px breed zonder naam herkenbaar. Controleer naast het kamerbeeld ook het winkelbeeld op circa 96–140 px. Een geheel perceel kan niet alle details tegelijk tonen: toon daar sterke silhouetten en bied een werkzone/zoom. Knoppen blijven minimaal 44 px en coördinatenplaatsing blijft als alternatief. Na goedkeuring: herkenningsproef met leerlingen op echte tablets; geen zelf toegekende 5/5 voor herkenbaarheid.

### SVG's, rasterbeelden, sprites en animaties

- Binnenassets behouden voorlopig bronmaat 320 × 320, vloeranker `(160,180)` en `viewBox="-160 -180 320 320"`; buitenassets 1024 × 768, anker `(512,240)` en `viewBox="-512 -240 1024 768"`. Andere bronmaten kunnen alleen met expliciete metadata en een gelijkblijvend logisch anker.
- Vier afzonderlijke aanzichten, 0–3 kwartslagen; oneven rotaties verwisselen breedte/diepte. Niet nogmaals een rechthoekige afbeelding draaien in CSS. Wandobjecten houden de bestaande toegestane rotaties.
- Lokale bestanden, transparante achtergrond, geen scripts/externe bronnen. ID, stijlcollectie, beeldpad, maat, laag, anker, varianten en animatiemetadata blijven bij de catalogus. Een illustratie mag SVG of later raster/spriteset zijn; de plaatsingsengine kent geen objectvorm.
- Geen eenvoudige blokken als definitieve hoofdvormgeving. De huidige vectorgeometrie is alleen een proefbasis voor kleur, materiaal en belichting. Uitgewerkte silhouetten, geveldetails en organische vormen vragen een volgende, afzonderlijk goedgekeurde productieronde.
- Betekenisvolle animaties zijn optioneel: licht inschakelen, water of een objectstatus. Geen noodzakelijke informatie uitsluitend in beweging. `prefers-reduced-motion`, pauze en verborgen-tabbladstilstand blijven verplicht. De 4B-proef voegt geen nieuwe animatie toe; huidige lichtbediening blijft functioneren. Algemene spriteafspeelklok en honderden sprites worden nog niet gebouwd.

### Knoppen, pictogrammen en panelen

Behoud grote klik-/touchvlakken, tekstlabels, 3px-focus en bestaande HTML-knoppen/links. Ontwerp na akkoord één lokale SVG-pictogramfamilie met gelijke lijndikte en helder silhouet; iconen vullen tekst aan. Verzamelen/kopen, inventaris en plaatsen blijven verschillende acties. Geen emoji als enige uitleg, verkoopdruk of willekeurige aanbiedingen.

De wereld krijgt het grootste aaneengesloten schermvlak. Filters en bouwplannen mogen in compacte zijpanelen/details; belangrijke objectacties blijven direct bereikbaar. Lichte panelen, herkenbaar Oefenlab-blauw en beperkt groen/goud voor wereld-/muntaccenten. Hardcore Gaming verduistert de website-interface niet. De 4B-demonstratie toont alleen een lokale proefbanner, rijkere wereldmaterialen en passende randen/productbeelden; geen volledige herindeling van de interface.

## 6. Afwijkingen en bestaande afspraken

| Controle | Bevinding en besluit |
| --- | --- |
| Elf oorspronkelijke stijlen | De eerste fase-1-code (`4c8d1c2`) registreerde `basis`, scandinavisch, industrieel, modern, klassiek, bohemian, landelijk, retro, japandi, hardcore-gaming, neon-cyber. Huidig: **cozy-nature vervangt basis**, de andere tien ID's zijn gelijk. Dit is een historische afwijking sinds fase 2, geen 4B-wijziging. Alleen Cozy & Nature en Hardcore Gaming zijn uitgewerkt; negen overige stijlen zijn gereserveerd. Voorstel: vóór catalogusuitbreiding de definitieve naam/alias van Basis bevestigen; nu geen ID wijzigen. |
| Hardcore Gaming / Neon & Cyber | Twee afzonderlijke ID's. Hardcore heeft antraciet/staal/rood/wit en een eigen collectie; Neon & Cyber is nog niet gebouwd. Geen afwijking of samenvoeging gevonden. De proef wijzigt geen gamingasset. |
| Boosterduur | ×2 én ×3 staan op `series:1`: één geschikte, afgeronde oefenreeks, geen minuten. Geschikt betekent minstens één passende/hogere opgave, ook als die fout is. Onder-niveau- en afgebroken reeksen verbruiken geen booster. Dit is de expliciete voorlopige fase-1-uitwerking; geen afwijking gevonden. Verdere balansbeoordeling blijft open. |
| Multiplier | Alleen goede antwoorden op passend/hoger niveau; geen vermenigvuldiging van reeks-/perfect-/beheersingsbonussen. Maximaal één actief. Koopprijs ×2 12 en ×3 24. Ongewijzigd. |
| Munten | Start 25; goed onder/passend/boven 1/2/3; fout 0; tien afgerond +5, tien goed +5, eerste beheersing +20; sessie éénmaal. Startmunten buiten bouwlevel. Ongewijzigd. |
| Bouwprijzen | Kleine kamer 800, grote kamer 1.500, verdieping 2.000, buitenkavel 1.500, tennis 2.500, zwembad 5.000, skatepark 1.800, voetbal 3.000. Basketbal 1.200 en tribune 750 zijn voorlopige fase-4-invulling. Geen afwijking van de vastgelegde configuratie. |
| Conceptprijzen versus spel | Concept: bloemen 60 / bank 90 / parasol 70 / ligstoel 120 / vijver 300 / hek 40. Configuratie: **20 / 60 / 150 / 180 / 450 / 30**. Boom 80 en struik 25 stemmen overeen. Dit is een verschil met de illustratieve beeldprijzen, geen grond om de afgesproken spelbalans stil te wijzigen. De huidige configuratie blijft leidend tot expliciet economisch akkoord. |
| Opslagcompatibiliteit | Schema 4 en sleutel `rekenhuis_v1` blijven gelijk. Fase 1 bewaarde nog geen interieurstijlkeuze; de oude Basis-placeholder veroorzaakte daarom geen verloren opgeslagen stijl bij migratie. Alle financiële velden, item-ID's, posities, kamer-/verdiepinggegevens en boosters blijven behouden. De proef bewaart geen grafisch profiel in de save; oude imports en terugkeer naar normaal blijven geldig. |
| Visuele afstand | Mat groen, eenvoudige silhouetten, beperkte gevelstructuur en schaduw halen de referentie nog niet. Dit is de belangrijkste openstaande kwaliteitsafwijking, niet opgelost verklaard door een kleurproef. |

4B wijzigt **geen** economieconfiguratie, generator, beloningsengine, catalogus-ID, voetafdruk, kamer-/projectmodel of opslagschema. Ook worden geen oorspronkelijke stijlen toegevoegd of geschrapt.

## 7. Geprioriteerd verbeterplan

| Prioriteit | Werk | Effect en acceptatie |
| --- | --- | --- |
| **P0 — nu ter beoordeling** | Referentie vastleggen, standaard, audit en beperkte materiaalproef op starttuin + Cozy-startkamer. | Voor/na op gelijke indeling, frisse kleurkracht, verschillende materialen, steviger contactschaduw; bediening/voortgang gelijk. Akkoord op richting vragen vóór verdere vervanging. |
| **P1 — na akkoord** | Gras, perceelranden, boom-/struiksilhouetten en gelaagde beplanting uitwerken. | Grootste schermoppervlak krijgt het grootste kwaliteitsverschil; organische vormen en fris groen blijven bij 768 px herkenbaar. Geen decoratieve achtergrond die echte objecten vervangt. |
| **P1 — na akkoord** | Gevels, kozijnen, plinten, ramen, houten vloeren en gedeelde licht-/schaduwtaal. | Huis en tuin krijgen hetzelfde detailniveau; muren/voeten sluiten aan, geen vlakke losstaande kamers. |
| **P2 — na akkoord** | Cozy-meubels afronden: volumineuze stoffering, beter hout, kleine herkenbare gebruiksdetails. | Tien objecten zonder naam herkennen op echte tablet; correcte vier aanzichten, geen wijziging van logische maten. |
| **P2 — na akkoord** | Vijver/zwembadwater, terrassen, sportondergrond, doelen/netten en randafwerking. | Diepte, materiaalcontrast en leesbare lijnen in werkzone én overzicht; bouwfasen blijven zichtbaar en consistent. |
| **P3 — na akkoord** | Hardcore Gaming-materialen, winkelkaarten, één pictogramfamilie en compactere paneelhiërarchie. | Robuuste rode e-sports-uitstraling, lichte website, duidelijk kopen versus plaatsen; geen vermenging met Neon & Cyber. |
| **P4 — afzonderlijke opdracht** | Meer stijlen/assets, rijkere sprites of betekenisvolle animaties. | Pas na goedkeuring en echte herkennings-/bedieningstest; geen dierentuin, nieuwe grote gebieden of volledige catalogus in 4B. |

## 8. Beperkte werkende demonstratie

Open `site/wiskunde/rekenhuis/?ontwerpproef=1` via de lokale HTTP-server. Ook bereikbaar via **Testlab · voor de docent → Open ontwerpproef 4B**. Een zichtbare banner biedt terugkeer naar de huidige vormgeving.

Voor een direct gevulde, losse beoordeling is [voorbeeld-tuin.json](../bronnen/rekenhuis/visueel/voorbeeld-tuin.json) toegevoegd: één kamer, één tuin en uitsluitend bestaande artikelen. Open daarvoor een apart privévenster, open de proef en importeer dit bestand via **Bewaren & meenemen**. Import vervangt de voortgang in dat venster; het is geen toevoeging aan de eigen leerlingvoortgang. De bron `example.mjs` verdient de testmunten via de bestaande engine en koopt/plaatst de artikelen; geen gratis-muntfunctie in de app. De uitgebreidere auditscreenshots gebruiken de bestaande fase-4-testwereld om ook de ongewijzigde gamingkamer en sportvoorzieningen te kunnen beoordelen.

- **Eén buitenkavel:** `garden-1`, de bestaande starttuin. Frisser gras met sprieten en lichtverloop; proefmaterialen voor boom, struik, bloemenperk, tuinbank, vijver, tuinhuisje, pad en moestuin. Andere kavels en sportprojecten houden hun bestaande beelden.
- **Eén kamertype/-slot:** de bestaande Cozy & Nature-startkamer `room-1`, inclusief het geleende Cozy-voorbeeld. Tien bestaande voorwerpen krijgen warmere materialen, textiel-/houtdetail en contactschaduw; vloer, wand en raamlicht sluiten daarop aan. Andere kamers en Hardcore Gaming blijven bij hun bestaande assets.
- **72 proefaanzichten:** achttien bestaande artikelen × vier rotaties; eigen oorspronkelijke SVG-geometrie blijft intact. Dit is een materiaal-/belichtingsproef, geen afgeronde hertekening van achttien definitieve objecten. Geen bestaand assetbestand wordt overschreven.
- Alle objecten blijven werkelijk selecteerbaar/plaatsbaar/draaibaar/verplaatsbaar/opbergbaar. Shop-/inventarisbeelden sluiten in de gekozen proefruimte aan op de proefassets. De opt-in staat uitsluitend in de URL; geen proefstaat, gratis inventaris of nieuwe schemaversie wordt opgeslagen.

`visual-quality.mjs` is een tijdelijke presentatielaag na het bestaande renderpad. Zij kleedt alleen geselecteerde SVG-oppervlakken en afbeeldingsverwijzingen aan; logische posities, sortering, hitgebieden en gebeurtenissen blijven bij de bestaande engine. De illustratiebron staat in `bronnen/rekenhuis/visueel/generate-trial.mjs`. Na goedkeuring hoort een definitieve uitwerking via expliciete catalogus-/rendererprofielen te lopen; de kleuradapter is geen verplicht langetermijnontwerp voor 375 assets.

### Voor / proef

![Huidige tuin op de losse beoordelingssave](rekenhuis-4b-beelden/voor-een-tuin.png)

![Beperkte tuinproef op dezelfde kavel](rekenhuis-4b-beelden/proef-een-tuin.png)

![Huidige Cozy-startkamer](rekenhuis-4b-beelden/voor-een-kamer.png)

![Cozy-materiaalproef op dezelfde kamer](rekenhuis-4b-beelden/proef-een-kamer.png)

## 9. Tests en oplevering

De model- en browserproeven voor de proef zijn gekoppeld aan de bestaande Rekenhuis-suite/PR-workflow. De vastgelegde resultaten staan in [rekenhuis-4b-tests.txt](rekenhuis-4b-tests.txt).

| Controle | Resultaat |
| --- | --- |
| Modelproeven | **116/116**: 46 Rekenhuis (41 bestaande + 5 voor 4B) en 70 Rekenlab; inclusief de bestaande 99 muntcombinaties en oude/nieuwe rekenopgaven |
| Nieuwe asset-/standaardproeven | Alle 72 proefaanzichten lokaal, bronmaat/anker/geometrie gelijk, interne SVG-verwijzingen geldig, bronreferentiehash gelijk, scope en contrast: geslaagd |
| Volledige Rekenhuis-browserproef | Alle fase-1/2/3/4-routes plus 4B op **390/768/1280 px**: touch/muis-slepen, draaien, toetsenbord, opbergen, camera, echte export/import, herladen en terugkeer naar normaal met gelijke save: geslaagd |
| Scope | Andere kamers, sportbeelden, Hardcore Gaming en andere kavelgrond blijven ongewijzigd; profiel wordt niet opgeslagen |
| Los beoordelingsbestand | Eén kamer/tuin, schema 4, tien binnenmeubels; echte browserbestandsimport, proefbeelden en terugkeer met identieke inventaris: geslaagd |
| `python tools/controleer.py` | 76 HTML-bestanden en 36 onderdelen in acht vakken: **Alles in orde** |
| `python bronnen/tests/audit-controles.py` | Geslaagd |
| `python tools/browsertest.py` | **61 pagina's in orde**; alleen twee bekende Schakelingenlab-scrollwaarschuwingen |
| Netwerk/console/layout | Geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken; geen pagina-overloop in de gerichte proef |
| Beschermde spelmodules | `config`, `estate-config`, `rewards`, `boosters`, `storage`, `world`, `house` en `estate` zijn inhoudelijk niet aangepast ten opzichte van de basis |
| `git diff --check` | Geslaagd |

De algemene browsercontrole gebruikt de lokaal geïnstalleerde Edge via een runner buiten de repository; de repositorytool blijft ongewijzigd. Modelproeven zijn gewone Node-tests; Playwright blijft uitsluitend ontwikkelgereedschap. De huidige renderprestaties in de grotere standaardwereld blijven in de bestaande proef ruim onder de testgrens (119 ms voor tien renders lokaal). Dit is geen benchmark van de proef op een fysiek tablet.

### Gewijzigde bestanden

- `bronnen/rekenhuis/visueel/`: originele referentie, bronregistratie, paletblad, generator, losse beoordelingssave en reproduceerbare captures.
- `overdracht/REKENHUIS-VISUELE-STANDAARD.md`, `rekenhuis-4b-tests.txt`, `rekenhuis-4b-beelden/`: audit, afwijkingen, standaard, verbeterplan en bewijs.
- `site/wiskunde/rekenhuis/visual-quality.mjs` en `assets/visual-quality/`: optionele presentatielaag en 72 afzonderlijke proefaanzichten.
- `app.mjs`, `index.html`, `style.css`: inschakelen via de URL/docentlink, proefbanner, lokale lichte aankleding en terugkeer.
- `bronnen/rekenhuis/tests/visual-quality.test.mjs`, `browser-visual-quality.cjs`, bestaande test-ingangen en `.github/workflows/rekenhuis.yml`: vijf modelgroepen, extra browserroutes en automatische PR-controle.

Geen bestaande assets overschreven. Geen gedeelde sitebestanden, referentielabs, andere apps of algemene controlegereedschappen gewijzigd. Visuele scores zijn gebaseerd op menselijke beoordeling van de screenshots; tests kunnen niet aantonen dat de illustraties het referentiebeeld evenaren.

Nog te beoordelen: voorgesteld palet, materiaal-/schaduwrichting, herkenbaarheid op fysieke tablets en de gewenste volgende groep grafische assets. Safari/Firefox, schermlezers en klassengebruik blijven aanvullende controles. De volledige grafische vervanging en toekomstige grote gebieden wachten op expliciete goedkeuring van deze standaard.

## 10. Goedgekeurde aanvulling fase 4C — detailniveau en kleurvariatie

Vastgelegd op 21 oktober 2026 op uitdrukkelijk verzoek van de opdrachtgever. **De onderstaande ontwerpwensen zijn goedgekeurd. De nieuwe voorbeeldboom is uitgewerkt als optionele demonstratie en wacht op visuele beoordeling.** Fase 4B is inmiddels samengevoegd via PR #62; de basis voor dit vooronderzoek is GitHub-main `1e2587503ce6ac4b49c5a67ed4b64d704a481d71`. Bij de eerste nulmeting waren er geen open PR's. De uitgewerkte boomproef is later gesynchroniseerd met main `2fdbe4b`, inclusief de inmiddels samengevoegde voorbereidende PR #64 en de niet geactiveerde ontwerpgeneratoren uit #65. De historische audit en resultaten van 4B hierboven blijven als nulmeting behouden.

De kleurkracht van 4B is een duidelijke verbetering. Het belangrijkste resterende verschil met het oorspronkelijke concept is **de hoeveelheid werkelijk getekend detail per object**. Een filter, vergroting of extra kleurverloop is geen voldoende verbetering.

### Verplichte illustratie-eisen

1. Gebruik meer kleurnuances per object. Een boomkruin bestaat niet uit slechts drie groentinten. Gebruik bijvoorbeeld **8–15 onderling afgestemde groentinten**, verdeeld over licht, halfschaduw, diepe schaduw en bladvariatie. Dit zijn bewust gekozen materiaal- en lichtkleuren; duizenden geïnterpoleerde pixels uit één verloop bewijzen geen rijker ontwerp.
2. Gebruik meerdere bruintinten voor stammen, vertakkingen, bast, lichte houtkanten en donkere groeven. Laat de bast de richting van stam en takken volgen.
3. Bouw de kruin op uit veel afzonderlijke, overlappende bladgroepen met **organische, gevarieerde silhouetten**. Vermijd grote uniforme cirkels. Wissel omvang, richting, dichtheid en openingen af. Takken blijven door enkele openingen herkenbaar.
4. Teken schaduwen als onderdeel van de illustratie: tussen bladeren, onder takken, aan de donkere zijde en op de grond. Combineer contactschaduw, eigen schaduw en slagschaduw volgens de bestaande lichtbron linksboven. Een losse ellipse onder de stam is onvoldoende.
5. Verhoog waar nodig de bronresolutie én de daadwerkelijke hoeveelheid getekende details. Onderzoek hoogwaardige rasterillustraties naast complexere SVG's. Kies het formaat op zichtbare kwaliteit en gemeten kosten, niet op bestandsextensie of een hoog getal voor de bronresolutie.
6. Behoud de bestaande 2:1-projectie, logische afmetingen en **vier echte kwartslagaanzichten**. Zelfde boom, vertakking en volume in alle vier; geen vlakke afbeelding draaien. Het vloeranker en de aansluiting op het raster blijven gelijk.
7. Behoud scherpe weergave op desktop en tablet zonder onnodig zware bestanden of trage rendering. Beoordeel winkelbeeld, werkzone en uitgezoomd perceel; test meerdere bomen samen.

### Afgebakende eerste demonstratie

Maak uitsluitend **één nieuwe zeer gedetailleerde boom**, met de vier vereiste aanzichten, als kwaliteitsreferentie. Gebruik zowel de afzonderlijk door de opdrachtgever aangeleverde boomafbeelding als het oorspronkelijke Rekenhuis-concept voor kleurvariatie, details en schaduw. Vervang een ontbrekende referentie niet door een willekeurig internetbeeld.

De oorspronkelijke conceptfoto is beschikbaar en blijft ongewijzigd. De afzonderlijke boomafbeelding ontbrak bij de eerste nulmeting en is daarna door de opdrachtgever aangeleverd. Zij is ongewijzigd vastgelegd als `bronnen/rekenhuis/visueel/referenties-4c/foto-1.jpg` (325 × 323, SHA-256 `71081f6ee756b4dfb0d0e470b03a2b41f892feac99dd035975fac99175d21544`). Deze boom en het oorspronkelijke concept zijn beide gebruikt bij het opnieuw illustreren. De extra tuin-/sport-/UI-foto’s en het Hardcore Gaming-bronpakket zijn geregistreerd in [REFERENTIES-4C.md](../bronnen/rekenhuis/visueel/REFERENTIES-4C.md), met originele bestanden en hashes. Ze geven geen opdracht tot een volledige grafische uitrol.

Vergelijk **fase 4 / fase 4B / fase 4C op dezelfde schaal**, bij gelijk vloeranker, camera, rotatie en zoom. Toon de boom afzonderlijk én daadwerkelijk geplaatst in dezelfde isometrische tuin. Verander niet per versie de uitsnede om een grotere boom indrukwekkender te laten lijken. Lever desktop- en tabletscreenshots; toon ook de vier rotaties en een grotere groep bomen. De nulmeting van de twee bestaande bomen staat in [het 4C-vooronderzoek](REKENHUIS-4C-VOORONDERZOEK.md).

Acceptatie vraagt een zichtbaar rijkere kleur, vorm, materiaal en schaduw. Vergelijk expliciet bladranden, volume-opbouw, kroonopeningen, vertakking, bast en schaduwlagen. Een groter bronbestand, hoger aantal elementen of kleuren is op zichzelf geen bewijs van goede illustratie. Herkenbaarheid met leerlingen en op een fysiek tablet blijft een afzonderlijke beoordeling; browseremulatie is geen klassentest.

### Formaatkeuze, schaal en toetsing

De bestaande boom is `garden-tree`, prijs 80, voetafdruk 2 × 2, hoogte 160 en rotaties 0–3. Buitenbeelden gebruiken 1024 × 768 en anker `(512,240)`. Die bronmaat is vooral transparante ruimte rond een veel kleinere getekende boom. Alleen exporteren op 2048 × 1536 voegt aan de huidige simpele vormen geen details toe. SVG heeft geen vaste pixelresolutie voor zijn vectorpaden; raster vraagt voldoende pixels voor de afgesproken maximale gebruiksschaal en schermdichtheid.

Onderzoeksrichting: teken organische bladgroepen, bast en schaduw in een bewerkbare bron. Vergelijk daarvan een zelfstandig SVG met een transparante, verliesloze PNG/WebP-export. Bij een schilderachtige rasterbron: bewaar de originele hoge resolutie en maak passende lokale spelvarianten. Bij SVG: beperk filters, vermijd scripts/externe verwijzingen en meet de kosten van complexe paden. Beide kunnen via de bestaande afbeeldingsmetadata worden geladen; de plaatsingslogica hoeft geen boomvorm of bestandsformaat te kennen. SVG kan ook als afbeelding in een SVG-`image` worden gebruikt; PNG/WebP zijn rasteropties met transparantie ([MDN-formaatgids](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types), [SVG als afbeelding](https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image)). Voor de afgebakende 4C-proef is transparant, verliesloos WebP gekozen: vier aanzichten uit één nieuw geïllustreerde rasterbron. De kleur- en alphawaarden van alle zichtbare pixels blijven behouden. Dit is geen universele keuze voor alle toekomstige objecten; zie de gemeten formaat-/rendervergelijking in [de 4C-overdracht](REKENHUIS-4C-BOOMPROEF.md).

Meet voor de **daadwerkelijke 4C-boom**: bytes per aanzicht en totaal; gedecodeerd rastergeheugen; laden/decoderen; eerste weergave; framekosten tijdens verschuiven en zoomen met bijvoorbeeld 1, 16 en 32 geplaatste bomen. Noteer browser, viewport, DPR, apparaat, meetmethode, opwarming, herhalingen en mediaan/p95. Meet met bestaande plaatsingsregels, vier afwisselende rotaties en gelijke scène; scheid cold-load en warm-render. Gebruik geen gemiddelde FPS van een stilstaand scherm als bewijs. Leg resultaten van bestaande bomen vast als nulmeting, niet als prestaties van de ontbrekende nieuwe illustratie.

Controleer ongewijzigde muntregels, boosters, aankopen, selecteren/plaatsen/draaien/verplaatsen/opbergen, touch/muis/toetsenbord, overlapdetectie, opslag en export/import. Geen nieuwe object-ID, prijs, hitbox of opslagschemaversie voor een illustratieproef.

**Goedkeuringsgrens:** pas na expliciete goedkeuring van deze voorbeeldboom dezelfde grafische werkwijze toepassen op struiken, bloemen, gras, gebouwen, meubels en andere objecten. Geen volledige grafische vervanging, nieuwe gebieden, dierentuin of economische wijzigingen in 4C. Lever de uiteindelijke demonstratie met screenshots, prestatiegegevens en een PR op; niet automatisch mergen of publiceren.


### Opgeleverde 4C-proef — ter visuele beoordeling

Open `wiskunde/rekenhuis/boomvergelijking.html` via HTTP: fase 4, 4B en 4C op dezelfde schaal, vier aanzichten en dezelfde tuin. De interactieve appvariant is `?boomproef=1`, ook bereikbaar via het docenttestlab. Die variant gebruikt 4B als materiaalbasis en vervangt alleen de boombeelden op de oorspronkelijke tuin. Andere kavels en objectgroepen krijgen geen nieuwe illustraties. Zonder proef-URL blijft de bestaande vormgeving actief.

De nieuwe bron toont honderden kleine blad-/twijgdetails, gevarieerde organische kroonranden, doorzichten, zichtbaar vertakkende stam, bastgroeven, wortelcontact en gelaagde eigen-/slagschaduw. Het is een nieuwe illustratie, geen filter over de negentien oude ellipsen. De rijkdom wordt op screenshots beoordeeld; een test kent geen automatische kwaliteitsgoedkeuring toe.

Twaalf bruikbare richtingkleuren voor dit rijkere bladpalet: `#132e16`, `#173c18`, `#224a19`, `#2e591a`, `#38681a`, `#4a781c`, `#5d8b20`, `#73a126`, `#8fb731`, `#a9c742`, `#c4d957`, `#dae782`. Voor bast: `#352216`, `#55321c`, `#784721`, `#9b602b`, `#bb823d`, `#dfad60`. Dit zijn werkstalen voor donker/licht/bladvariatie, geen claim dat de gegenereerde schildering exact tot deze RGB-kleuren beperkt is. De rasterbron heeft meer nuances en antialiasing. Licht blijft linksboven en de schaduw valt rechtsonder.

De primaire registraties zijn gelijk vloercontact `(0,40)`, kroonhoogte `-120`, logische voetafdruk 2 × 2 en hoogte 160; per broncel zijn afbeeldingmaat en anker expliciet geregistreerd. Een kleiner bijgesneden raster hoeft daarom niet de oude transparante canvas van 1024 × 768 te vullen. De generieke engine blijft haar oorspronkelijke maten en hitgebieden gebruiken; alleen de optionele presentatielaag vertaalt de afbeeldingmetadata. De vier geschilderde aanzichten zijn geen exact 3D-model: takcontinuïteit en silhouetsamenhang blijven onderdeel van de visuele beoordeling.

Zie [REKENHUIS-4C-BOOMPROEF.md](REKENHUIS-4C-BOOMPROEF.md) voor screenshots, bestandsgroottes, prestaties, beperkingen en tests. Geen volledige objectvervanging of uitbreiding naar andere collecties tot expliciet akkoord op deze voorbeeldboom.
