# Centrale afbeeldingenbibliotheek voor Oefenlab

## Wat is veranderd

Gebouwd op de actuele `main` van 17 oktober 2026, commit `95b68f807f5ed9ec31614696790fbf123a4b11bf`. De GitHub-koppeling bevestigde dat de lokale commit hiermee overeenkwam. Eén onderwerpbranch: `chatgpt/centrale-afbeeldingenbibliotheek`.

Alle 96 aangeleverde afbeeldingen zijn geïnventariseerd en op inhoud bekeken. Alle bronpaden bestaan. Er zijn geen byte-identieke duplicaten; verschillende versies zijn behouden. Het startpakket bevatte geen afbeeldingen en een lege catalogus en is als concept gebruikt, niet blind overgenomen.

De 96 websitebeelden zijn WebP, maximaal 1280 pixels aan de langste zijde, met behoud van verhouding. Samen zijn ze 4.703.858 bytes, tegenover 142.341.713 bytes aan oorspronkelijke PNG/JPEG-bestanden (circa 96,7% kleiner). De ZIP-bronnen blijven het oorspronkelijke bronmateriaal; bronpaden en SHA-256-controlesommen staan in de catalogus. Bestaande kaartplaatjes en ingebedde stofbeelden blijven behouden.

## Bestanden en onderdelen

- `site/img/`: centrale beelden per categorie en weergavetype; `catalogus/afbeeldingen.json` is de enige catalogus.
- `site/afbeeldingen/bibliotheek.js`: centrale selectie, statusfilter, URL-opbouw, foutafhandeling en goedgekeurde 2D-fallback.
- `site/afbeeldingen/bibliotheek.css`: alleen opmaak voor de nieuwe beelden en browser, met bestaande Oefenlab-variabelen.
- `site/afbeeldingen/koppelingen.js`: koppelt expliciete afbeeldingsplekken, ook na het wisselen van een opgave of uitleg.
- `site/afbeeldingenbibliotheek.html` en `site/afbeeldingen/browser.js`: zoeken, filters, bestandsnaam/ID, gebruik per lab en vergroot voorbeeld; buiten leerlingnavigatie. Wel bereikbaar zonder login, met noindex.
- `bronnen/nask-startlab/src/`: dezelfde drie bronbestanden bijgewerkt en de app opnieuw gebouwd; de bron/site-overeenstemmingscontrole slaagt.
- `site/natuurkunde/nask-startlab/`: herkenningsbeelden bij acht beschikbare materialen in uitleg, practicumbank en materiaalvragen; persoonlijk beschermingsvoorbeeld bij veiligheid. De bestaande interactieve beelden blijven staan. Herkenningsvragen krijgen geen antwoord in alt-tekst of bijschrift.
- `site/scheikunde/stoffenlab.html`: beoordeelde stofvoorbeelden naast bestaande foto’s bij grote stofkaarten, waaronder het proefje Bekijk; suspensie en emulsie bij de juiste uitlegstappen. Stoffen zonder goedgekeurd nieuw beeld houden het bestaande beeld.
- `site/scheikunde/deeltjeslab.html`: uitklapbare vergelijking met de zes goedgekeurde losse atoombeelden; bestaande interactieve atoommodellen behouden.
- `site/scheikunde/scheidingslab.html`: lijntekeningen bij de uitlegstappen Filtreren en Indampen naast de bestaande animaties.
- `controles/afbeeldingen/`: broninventaris, controlescript, selectietests en gerichte browserproeven.
- `site/img/catalogus/LEESMIJ.md`: handleiding voor hergebruik, goedkeuring en uitbreiding.

Formulelab, Reactielab en Meetlab zijn geïnventariseerd maar niet gewijzigd: bestaande interactieve modellen, meetinstrumenten en oefeningen hebben voorrang. Formulelab en toekomstige labs kunnen dezelfde module importeren. Er is geen zinvol nieuw goedgekeurd beeld dat daar nu een afzonderlijke wijziging vereist. Geen herstructurering van labs, geen wijzigingen in leerlingnavigatie of gedeelde sitebestanden.

## Inhoudelijke correcties en beperkingen

- De bron `glas-vergelijking` toont kaarsvet; het nieuwe bestand en onderwerp heten kaarsvet.
- De bron `suspensie-vergelijking` toont glas; het nieuwe bestand en onderwerp heten glas.
- De bron `alcohol-wijn-vergelijking` toont een verwarmingsopstelling; niet leerlinggericht gebruikt.
- De bron `koolstof-vergelijking` toont een verwarmingsopstelling; niet als atoommodel gebruikt.
- De bron `neon-vergelijking` toont in de 2D-helft zes elektronen, passend bij koolstof. Niet als neon gebruikt.
- De bron `helium-vergelijking` toont in de 2D-helft tien elektronen, passend bij neon. Niet als helium gebruikt.
- De bron `zuurstof-vergelijking` toont twee elektronen, passend bij helium. Geen goedgekeurd zuurstofmodel of eenduidige helium-3D-versie.
- De bron `alcohol-vergelijking` combineert wijn en isopropanol. Geen voorstelling van één zuivere stof; niet gekoppeld.
- Koperbeelden bevatten ook een munt, ijzerbeelden ook erts en staal. De gekoppelde herkenningsvoorbeelden hebben daarom een expliciet bijschrift dat ze niet allemaal zuivere stof tonen.
- De beelden van rook, kopersulfaatoplossing en vast schuim geven onvoldoende zekerheid of combineren verschillende begrippen. Niet gekoppeld. Er is geen losse afbeelding van vloeibaar schuim.
- De veiligheidsfoto’s van ruiken en brander aansteken blijven te controleren. Alleen de beoordeelde foto van persoonlijke bescherming wordt gebruikt.
- Er zijn geen losse goedgekeurde nieuwe stofbeelden van water, kwik of alcohol. Hiervoor blijven de bestaande beelden in het lab behouden.

De vrijgave van overige herkenningsbeelden is een vastgelegde inhoudelijke beoordeling tijdens de integratie, geen verzonnen nieuwe docentgoedkeuring. De expliciete gebruikersgoedkeuring voor atoommodellen is apart vermeld. Een niet-beoordeeld beeld blijft standaard `controle_nodig`.

## Atoommodellen

Goedkeuringsregels voor de leerlingmodule:

- Los 2D: waterstof, helium en lithium, op basis van de gebruikersopdracht.
- Los 3D Rutherford: waterstof, lithium en stikstof (enige losse versie per element).
- Helium 3D is door de gebruiker als element goedgekeurd, maar een eenduidig passend los bestand ontbreekt. De module toont het beschikbare goedgekeurde 2D-model bij een 3D-aanvraag.
- De 2D-helften in samengestelde vergelijkingen zijn niet los uitgesneden. Het gehele beeld bevat ook een niet-goedgekeurde of verkeerd gelabelde 3D-helft en wordt niet leerlinggericht gebruikt.
- Overige losse 3D-versies worden niet gebruikt. Stikstof Bohr-3D is geen goedgekeurde Rutherford-versie. Geen model of deeltjesaantal aangepast.

## Werkende koppelingen

Onderstaande tabel beschrijft de daadwerkelijke koppelingen, geen lijst met alleen mogelijke toepassingen. Voorbeelden zijn soms pas zichtbaar na het kiezen van een materiaal, het klikken op Bekijk of het openen van de betreffende uitlegstap.

| Lab | Afbeeldings-ID | Onderwerp |
|---|---|---|
| stoffenlab | `aluminium-vergelijking` | aluminium |
| nask-startlab | `bekerglas-lijntekening` | bekerglas |
| stoffenlab | `benzine-vergelijking` | benzine |
| stoffenlab | `emulsie-vergelijking` | emulsie |
| nask-startlab | `erlenmeyer-lijntekening` | erlenmeyer |
| scheidingslab | `filtreren-lijntekening` | filtreren |
| nask-startlab | `gasbrander-lijntekening` | brander |
| stoffenlab | `glas-vergelijking` | kaarsvet |
| deeltjeslab | `helium-bohr-2d` | helium |
| stoffenlab | `ijzer-vergelijking-v2` | ijzer |
| scheidingslab | `indampen-lijntekening` | indampen |
| stoffenlab | `koper-vergelijking` | koper |
| nask-startlab | `leerling-labjas-veiligheidsbril` | persoonlijke-bescherming |
| deeltjeslab | `lithium-bohr-2d` | lithium |
| deeltjeslab | `lithium-rutherford-3d` | lithium |
| nask-startlab | `maatcilinder-vergelijking` | maatcilinder |
| stoffenlab | `olijfolie-vergelijking` | olijfolie |
| nask-startlab | `reageerbuisknijper-los` | knijper |
| nask-startlab | `reageerbuizen-lijntekening` | reageerbuis |
| nask-startlab | `rondbodemkolf-lijntekening` | kookkolf |
| nask-startlab | `statief-lijntekening` | statief |
| deeltjeslab | `stikstof-rutherford-3d-v1` | stikstof |
| stoffenlab | `suiker-vergelijking` | suiker |
| stoffenlab | `suspensie-bezinking-vergelijking` | suspensie |
| stoffenlab | `suspensie-vergelijking` | glas |
| deeltjeslab | `waterstof-bohr-2d` | waterstof |
| deeltjeslab | `waterstof-rutherford-3d` | waterstof |
| stoffenlab | `zand-vergelijking` | zand |
| stoffenlab | `zout-vergelijking` | zout |

## Volledige inventaris en inhoudelijke status

52 goedgekeurd binnen beschreven toepassing, 33 controle nodig en 11 afgekeurd. Alle bestanden blijven in de bibliotheek; alleen goedgekeurde beelden worden leerlinggericht geselecteerd.

| Bron-ID | Status | Opmerking |
|---|---|---|
| `alcohol-vergelijking` | controle_nodig | Rechts staan wijn en 70% isopropanol: verschillende stoffen/mengsels. Niet tonen als één zuivere stof alcohol. |
| `alcohol-wijn-vergelijking` | controle_nodig | Bronnaam alcohol-wijn klopt niet. Samenstelling van de vloeistof onbekend; mogelijk gevaarlijke verwarming. Niet leerlinggericht gebruiken. |
| `aluminium-vergelijking` | goedgekeurd | Een blikje kan een legering zijn; dit beeld bewijst geen zuiverheid. |
| `atoommodellen-overzicht-vergelijking` | controle_nodig | Samengesteld beeld bevat een niet afzonderlijk goedgekeurde 3D-helft. Goedkeuring van 2D geeft geen goedkeuring voor de hele vergelijking. |
| `bekerglas-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `bekerglas-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `benzine-vergelijking` | goedgekeurd | Benzine is een brandbaar mengsel. Alleen een herkenningsbeeld, geen practicum. |
| `centrifugeren-vergelijking` | controle_nodig | Centrifuge met open deksel en ogenschijnlijk bewegende rotor. Niet tonen als veilige werkwijze. |
| `destilleren-lijntekening` | controle_nodig | Koelwateraansluitingen, labels en open drukverbinding controleren voordat dit als practicumopstelling kan worden gebruikt. |
| `destilleren-vergelijking` | controle_nodig | Koelwateraansluitingen, labels en open drukverbinding controleren voordat dit als practicumopstelling kan worden gebruikt. |
| `docent-gasbrander-aansteken` | controle_nodig | Enkel stilstaand beeld van aansteken. Veilige volgorde, luchtregeling en omgeving niet eenduidig te beoordelen; niet als instructie tonen. |
| `driepoot-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `driepoot-met-gaasje-lijntekening-v1` | controle_nodig | Versie zonder duidelijke keramische kern. Versie v2 is herkenningsvoorbeeld; beide behouden. |
| `driepoot-met-gaasje-lijntekening-v2` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `driepoot-met-gaasje-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `emulsie-vergelijking` | goedgekeurd | Na staan kunnen twee vloeistoflagen ontstaan. Alleen het troebele linkerdeel is de emulsie. |
| `erlenmeyer-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `erlenmeyer-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `filtreren-lijntekening` | goedgekeurd | Schematische opstelling. Voer een proef alleen uit onder begeleiding volgens het practicumvoorschrift. |
| `filtreren-vergelijking-v1` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `filtreren-vergelijking-v2` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `gasbrander-doorsnede-lijntekening` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `gasbrander-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `gasbrander-vergelijking-blauwe-vlam` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `gasbrander-vergelijking-gele-vlam` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `gasbrander-vergelijking-oranje-vlam` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `glas-vergelijking` | goedgekeurd | Bronnaam glas was onjuist. Herclassificeerd als kaarsvet; geen glas. |
| `helium-bohr-2d` | goedgekeurd | Los 2D-model. Geen deeltjes aangepast. |
| `helium-vergelijking` | afgekeurd | Bronlabel helium klopt niet: 2D-helft heeft tien elektronen (2 + 8), passend bij neon. Geen helium-3D-goedkeuring aan ontlenen. |
| `ijzer-vergelijking` | controle_nodig | Oudere, niet identieke versie met erts en staal. De versie v2 is met een toelichting geselecteerd; dit bestand blijft bewaard. |
| `ijzer-vergelijking-v2` | goedgekeurd | Erts bevat ijzerverbindingen; spijkers en aambeeld zijn doorgaans staal. Geen voorstelling van uitsluitend zuiver ijzer. |
| `indampen-lijntekening` | goedgekeurd | Schematische opstelling. Voer een proef alleen uit onder begeleiding volgens het practicumvoorschrift. |
| `indampen-vergelijking` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `indampschaaltje-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `indampschaaltje-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `koolstof-bohr-3d-v1` | afgekeurd | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `koolstof-bohr-3d-v2` | afgekeurd | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `koolstof-vergelijking` | afgekeurd | Bronlabel koolstof klopt niet; toont een verwarmingsopstelling. Geen koolstofmodel. |
| `koper-kristalrooster-vergelijking` | controle_nodig | Niet goedgekeurd als correct kristalrooster van koper; roostergeometrie en aantallen controleren. |
| `koper-vergelijking` | goedgekeurd | De munt is geen zuiver koper. Het beeld toont koper en toepassingen, niet alleen zuivere stof. |
| `kroezentang-lijntekening` | controle_nodig | Afwijkende grijper met een buisklemvorm; juiste uitvoering niet vastgesteld. Gebruik de apart beoordeelde versie v2. |
| `kroezentang-lijntekening-v2` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `kroezentang-vergelijking` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `labjas-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `labjas-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `leerling-labjas-veiligheidsbril` | goedgekeurd | Herkenningsvoorbeeld van persoonlijke bescherming. Volg ook de aanwijzingen van je docent. |
| `leerling-veilig-ruiken` | controle_nodig | Wuifbeweging zichtbaar, maar buis dicht bij het gezicht. Veilige afstand en toestemming niet vast te stellen; niet tonen als veiligheidsinstructie. |
| `lithium-bohr-2d` | goedgekeurd | Los 2D-model. Geen deeltjes aangepast. |
| `lithium-rutherford-3d` | goedgekeurd | Alleen de goedgekeurde losse Rutherford-weergave. Statisch beeld, geen vervanging voor interactieve 3D. |
| `lithium-vergelijking` | controle_nodig | Samengesteld beeld bevat een niet afzonderlijk goedgekeurde 3D-helft. Goedkeuring van 2D geeft geen goedkeuring voor de hele vergelijking. |
| `lucifers-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `lucifers-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `maatcilinder-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `natrium-vergelijking` | controle_nodig | Samengesteld beeld bevat een niet afzonderlijk goedgekeurde 3D-helft. Goedkeuring van 2D geeft geen goedkeuring voor de hele vergelijking. |
| `neon-vergelijking` | afgekeurd | Bronlabel neon klopt niet: 2D-helft heeft zes elektronen (2 + 4), passend bij koolstof. Niet als neon tonen; 3D niet goedgekeurd. |
| `olijfolie-vergelijking` | goedgekeurd | Olijfolie is een mengsel. |
| `oplossing-kopersulfaat-vergelijking` | controle_nodig | De beker rechts lijkt helder/kleurloos naast blauwe kristallen. Niet automatisch als opgeloste kopersulfaatvoorstelling gebruiken. |
| `reageerbuisknijper-los` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `reageerbuisknijper-met-reageerbuis-vergelijking` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `reageerbuisknijper-vergelijking-v1` | controle_nodig | Meerdere verschillende uitvoeringen; geen goedkeuring afgeleid uit het versienummer. De losse knijper is geselecteerd. |
| `reageerbuisknijper-vergelijking-v2` | controle_nodig | Meerdere verschillende uitvoeringen; geen goedkeuring afgeleid uit het versienummer. De losse knijper is geselecteerd. |
| `reageerbuisknijper-vergelijking-v3` | controle_nodig | Meerdere verschillende uitvoeringen; geen goedkeuring afgeleid uit het versienummer. De losse knijper is geselecteerd. |
| `reageerbuizen-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `reageerbuizen-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `rondbodemkolf-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `rondbodemkolf-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `rook-vergelijking` | controle_nodig | Zichtbare witte slierten kunnen ook nevel zijn. Fase van de disperse deeltjes niet uit de afbeelding vast te stellen. |
| `statief-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `statief-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `stikstof-bohr-3d-v1` | controle_nodig | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `stikstof-bohr-3d-v2` | controle_nodig | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `stikstof-bohr-3d-v3` | controle_nodig | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `stikstof-rutherford-3d-v1` | goedgekeurd | Alleen de goedgekeurde losse Rutherford-weergave. Statisch beeld, geen vervanging voor interactieve 3D. |
| `stikstof-vergelijking` | controle_nodig | Samengesteld beeld bevat een niet afzonderlijk goedgekeurde 3D-helft. Goedkeuring van 2D geeft geen goedkeuring voor de hele vergelijking. |
| `suiker-vergelijking` | goedgekeurd | Alleen gebruiken als herkenningsvoorbeeld; kleur bewijst geen stofidentiteit. |
| `suspensie-bezinking-vergelijking` | goedgekeurd | Links zweven vaste deeltjes in vloeistof; rechts ligt bezinksel op de bodem. Geen exacte tijdschaal. |
| `suspensie-vergelijking` | goedgekeurd | Bronnaam suspensie was onjuist. Herclassificeerd als glas; geen suspensie. |
| `thermometer-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `thermometer-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `trechter-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `trechter-vergelijking` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `vast-schuim-puimsteen-vergelijking` | controle_nodig | Combineert puimsteen met een beker belletjes. Rechts is geen vast schuim. Niet als één wetenschappelijk correct mengseltype tonen. |
| `veiligheidsbril-lijntekening` | goedgekeurd | Geen nauwkeurige schaalmeting of uitvoeringsinstructie aan deze illustratie ontlenen. |
| `water-koken-lijntekening` | goedgekeurd | Schematische opstelling. Voer een proef alleen uit onder begeleiding volgens het practicumvoorschrift. |
| `water-koken-vergelijking-v2` | controle_nodig | Geen expliciete inhoudelijke goedkeuring. Niet zichtbaar in leerlingonderdelen. |
| `waterstof-bohr-2d` | goedgekeurd | Los 2D-model. Geen deeltjes aangepast. |
| `waterstof-rutherford-3d` | goedgekeurd | Alleen de goedgekeurde losse Rutherford-weergave. Statisch beeld, geen vervanging voor interactieve 3D. |
| `waterstof-vergelijking` | controle_nodig | Samengesteld beeld bevat een niet afzonderlijk goedgekeurde 3D-helft. Goedkeuring van 2D geeft geen goedkeuring voor de hele vergelijking. |
| `zand-vergelijking` | goedgekeurd | Zand is meestal een mengsel van mineralen, geen zuivere stof. |
| `zout-vergelijking` | goedgekeurd | Alleen gebruiken als herkenningsvoorbeeld; niet proeven in het lab. |
| `zuurstof-bohr-3d-v1` | afgekeurd | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `zuurstof-rutherford-3d-v1` | afgekeurd | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `zuurstof-rutherford-3d-v2` | afgekeurd | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `zuurstof-rutherford-3d-v3` | afgekeurd | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `zuurstof-rutherford-3d-v4` | afgekeurd | Geen gebruikersgoedkeuring voor deze 3D-weergave. Uitsluiten van leerlingtoepassingen; geen aantallen cosmetisch aanpassen. |
| `zuurstof-vergelijking` | afgekeurd | Bronlabel zuurstof klopt niet: twee elektronen en een kleine kern, passend bij helium. Geen goedgekeurd zuurstofmodel of eenduidig goedgekeurde helium-3D-versie. |

## Tests en oplevering

- `python3 bronnen/nask-startlab/build.py --check`: alle 16 leerdoelen gedekt, 143 vragen en 500 geldige rondes; bron en gebouwde site zijn bytegelijk.
- De bestaande `bronnen/nask-startlab/tests/browser.py`, met lokale server en Chromium: alle uitleg/activiteiten, 12 materialen in 2D/3D, brander, veiligheid, 6 meetinstrumenten, omrekenen, 5 volledige oefenrondes, hints, scores, herladen, animatiebediening en traag 3D-laden geslaagd. Ook WebGL-fallback, reduced motion en geblokkeerde opslag geslaagd; geen JavaScript-fouten, 404’s of externe verzoeken.
- `python3 tools/controleer.py`: 71 HTML-bestanden, 32 onderdelen; alles in orde.
- `python3 controles/afbeeldingen/controleer.py --git`: alle 96 catalogusregels, echte WebP-bestanden, statussen, bronverantwoording, paden en Git-opname in orde.
- `node controles/afbeeldingen/selectie.test.mjs`: juiste onderwerpen, naamcorrecties, goedkeuringsgrens, URL-validatie en 2D-fallback geslaagd.
- `python3 controles/afbeeldingen/browser.py`: geslaagd op 1280, 768 en 390 px. Alle 96 beeld-URL’s en werkelijke beeldmaten gecontroleerd; beheerfilters, zoekfunctie, vergroot voorbeeld, Escape/focusterugkeer, materiaalkeuze, bestaande 3D-bediening, stofvoorbeelden, mengsels, atoomfallback en scheidingsopstellingen werken. Geen JavaScript-fouten, externe aanvragen of horizontale overloop op de gewijzigde pagina’s. Getest onder de submap `/site/`.
- Aanvullend: herladen bewaart de NaSk-keuze; de gewijzigde pagina’s werken met geblokkeerde `localStorage`; een ontbrekende catalogus laat de bestaande uitleg werken; achterhaalde afbeeldingsaanvragen overschrijven de nieuwste keuze niet; de leerlingcomponent kan geen ongecontroleerde afbeelding vrijgeven via `alleenGoedgekeurd: false`.
- De ongewijzigde `tools/browsertest.py`, uitgevoerd via een tijdelijke wrapper met de geïnstalleerde `/usr/bin/chromium`: 56 pagina’s op 1280 en 390 px in orde; geen JavaScript-fouten, ontbrekende bestanden of externe bronnen. Alleen de twee al bekende waarschuwingen over horizontaal scrollen in Schakelingenlab en het practicum. Die onderdelen zijn niet gewijzigd.
- `git diff --check`: geen witruimtefouten. Het sitezip is geopend en gecontroleerd: alle 96 beelden zijn bytegelijk aan de gecontroleerde bestanden aanwezig; de pakketmaker controleert tevens alle bestandscontrolesommen.

Niet uitgevoerd: testen op fysieke telefoons/tablets, upload naar de live Plesk-hosting en volledige handmatige didactische/herbeoordeling door de docent. De 33 regels met `controle_nodig` en de afgekeurde modellen blijven daarom buiten leerlingtoepassingen. De browserproeven vervangen geen inhoudelijke docentcontrole van die beelden.

De site blijft statisch en heeft geen extra configuratiestap op de bestaande hosting. De Git-commit en het sitepakket moeten alle 96 WebP-bestanden bevatten.
