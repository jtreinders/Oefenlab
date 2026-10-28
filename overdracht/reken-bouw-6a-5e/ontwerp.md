# Reken & Bouw 6A-5E — verzamelalbum en spelvoortgang

**Voorstel klaar, ter goedkeuring. Alleen ontwerp; geen implementatie of merge.**
Onderzoek 26 oktober, uitgewerkt en gecontroleerd 27 oktober 2026. Zelfstandige branch `ontwerp/reken-bouw-6a-5e-verzamelalbum`.
Onderzoeksbasis GitHub-main `b13870e8aaf70ce49d56935455955116973d41ac`.

## 1. Aanbevolen ontwerp en afbakening

Maak een **licht, visueel verzamelboek** met herkenbare hoofdstukken, grote
artikelbeelden en één duidelijke volgende stap. Zet bovenaan verzamellevel,
XP, zelfstandig bewijs en de werkelijk verdiende muntfactor. Toon de tien
bestaande sets als verzamelpagina's, met per artikel een naam en bezitstatus.
Een vaste stempel maakt een blijvend erkende set herkenbaar.

Dit ontwerp verandert uitsluitend de voorgestelde presentatie. Geen nieuwe
punten, prijzen, beloningen, artikelen, claimknoppen, aankoopsloten, wachttijden,
opslagvelden of spelregels. Ook het openen van een categorie of bekijken van
een ontbrekend artikel levert niets op. De bestaande automatische erkenning
blijft de enige claimroute. De huidige code en 5G-2 gaan boven oudere
onderzoeksvoorstellen uit 5D/5E/5F.

De schermschetsen zijn concrete compositievoorstellen met bestaande
artikelbeelden, geen geïmplementeerde schermen en geen definitieve nieuwe
illustraties. Voorbeelden bevatten verzonnen, onderling consistente statussen;
ze lezen of schrijven geen leerlinggegevens.

- [Desktop: hoofdstuk en setpagina](schermen/album-desktop.svg)
- [Mobiel: overzicht en open set](schermen/album-mobiel.svg)
- [Voortgang en bonusuitleg](schermen/voortgang-bonus.svg)
- [Controleverslag en onderzoeksbasis](verificatie.md)

### Aanvulling 27 oktober — klikbare eerste proef

Na de opdracht ‘Ga verder’ is de eerste aanbevolen stap uitgewerkt als
[los klikbaar ontwerpvoorbeeld](prototype.html), uitsluitend in deze
overdrachtsmap. Eén Leeshoek-kaart, XP-/bewijsblok en vaste stempel kunnen
worden bekeken in zeven fictieve situaties. Muziekkamer heeft een afzonderlijk
toekomstvoorbeeld. Er is geen verbinding met de spelcontroller of spelopslag,
geen aankoopactie en geen beloningsuitkering. Dit is nog geen implementatie
van het volledige album en geen goedkeuring van de voorgestelde keuzes.

Open via een lokale HTTP-server vanaf de repositoryroot:

```sh
python3 -m http.server 8000 --directory .
# http://localhost:8000/overdracht/reken-bouw-6a-5e/prototype.html
```

De testbare verschillen zijn: nog ontbrekend bezit, compleet maar albumrecht
later, blijvend verdiend, XP bereikt zonder zelfstandig bewijs, erkenning na
herstel met onvolledig huidig bezit, het hoogste level en toekomstige inhoud.
Open/sluit de artikelen en de twee korte uitlegblokken met toetsenbord of touch.
Herlaad om naar het eerste fictieve voorbeeld terug te keren; er wordt niets
bewaard. De voorbeelddefinities zijn tegen de bestaande productieregels getest.

Beelden van deze beperkte proef: [390 px](prototype-390.png) en
[1280 px](prototype-1280.png). Dit zijn echte Chromium-screenshots van het
ontwerpvoorbeeld. De drie SVG's blijven compositieschetsen voor het volledige
boek. De proef hergebruikt bestaande assets; definitieve illustraties en
fysieke apparaat-/leerlingacceptatie blijven later te beoordelen.

## 2. Gelezen bronnen en actuele samenloop

Gelezen: volledige `AGENTS.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`,
Rekenhuis-overdrachten 5A–5G-2, de onderdelen over levels, sets, interface en
bewaren uit 5F, `REKENHUIS-VISUELE-STANDAARD.md` inclusief goedgekeurde 4C-eisen,
`bronnen/rekenhuis/visueel/LEESMIJ.md`, de oorspronkelijke goedgekeurde
conceptafbeelding, 6A-5A en het navigatievoorstel 6A-5B. De eerdere onderzoeken
blijven historische bronnen; hun voorgestelde prijzen of opslagvormen worden
niet als actuele regels overgenomen.

De actuele modules `album-ui`, `album-page`, `progression-config`, `progression`,
`permanent-bonus`, `rewards`, `boosters`, `config`, `storage`, `transactions`,
`visual-resolver` en `visual-assets` zijn bekeken, naast album-HTML, huisintegratie,
CSS en bestaande model-/browserproeven. Paden hieronder zijn vanaf de repositoryroot.

GitHub-main is gecontroleerd via de GitHub-koppeling. De oorspronkelijke lokale
basis `dad972f` liep één merge achter; de volledige GitHub-vergelijking met
`b13870e` bevat uitsluitend Buffers-bestanden. Alle onderzochte instructies,
overdrachten, Rekenhuis- en Rekenlab-bestanden waren dus gelijk. Git fetch
faalde eerst binnen de netwerksandbox; met toegestane netwerktoegang is
`origin/main` alsnog opgehaald. De eigen lokale branch is zonder eigen commits
fast-forward bijgewerkt naar `b13870e`. Ontwerp en concept-PR gebruiken daardoor
ook lokaal exact dezelfde actuele main-basis.

**Navigatie is nog geen vaste implementatiebasis.** Main bevat de terugdraaiing
van #235 via #243 (`9e93c7a`); `site/rekenen/navigatie.js` en `.css` ontbreken
op de onderzochte main. Open concept-PR #238 (`8385594`) werkt verder aan
navigatie en raakt onder andere huis-app en browsertests. Het oude 6A-5B-document
en de beschrijving van #238 zijn daarom geen bewijs dat de balk al actief is.
Dit albumontwerp blijft bruikbaar via het bestaande `album.html` en de link
vanuit Huis. Vóór implementatie eerst de definitieve navigatiekeuze controleren;
geen balk uit #238 kopiëren en geen tweede hoofdnavigatie maken.

Open #246/#248 betreffen toekomstige procentvaardigheden, #247 het
niveau-/statusregister. Dit ontwerp neemt geen 47 actieve vaardigheden aan en
wijzigt geen leerdoelen. Overige open PR's (#240/#241/#244/#237) betreffen andere
onderwerpen. Geen andere branch aangepast. Een nieuwe inventarisatie blijft
nodig vóór een latere implementatie.

## 3. Bestaande spelregels die het scherm moet uitleggen

### XP, bewijs en twee soorten level

| Gegeven | Bestaande regel en consequentie voor het ontwerp |
| --- | --- |
| Verzamellevel | 1–20; grens `8 × L × (L−1)` XP. Voorbeelden: 4=96, 8=448, 10=720, 15=1680, 20=3040. Niet herverdelen |
| Zelfstandig bewijs | Level 1–8: 0 vaardigheden; 9–11: 1; 12–14: 2; 15–17: 3; 18–20: 4. XP alleen is vanaf 9 niet genoeg |
| Bewijsbron | Bestaande eerste beheersing óf vier verschillende goede eerste antwoorden zonder hulp, passend/hoger, in dezelfde vaardigheid, over minstens twee reeksen én twee varianten. Vraag-ID's tellen eenmaal |
| Nieuwe XP | Alleen na tien afgeronde opgaven met minstens één passende/hogere opgave. Goede passende/hogere basisantwoordmunten + afronding + eventueel foutloos. Hints sluiten XP niet uit |
| Geen XP | Startmunten, onder-niveau-antwoorden, beheersingsbonus, permanente extra en tijdelijke extra. Volledig onder-niveau geeft 0 XP; bestaande muntbetaling blijft |
| Bouwlevel | Apart: `1 + floor(earnedCoins / 800)`, informatief. Saldo en uitgaven verlagen dit niet. Het kan hoger dan 20 zijn |
| Rechten | 80 bijgehouden rechten: 46 artikelen inclusief 10 previews, 10 sets, 5 bouw-/grondrechten, 19 sportfasen. Bouwrechten volgen XP, andere rechten verzamellevel; huidige aankopen worden hierdoor niet geblokkeerd |
| Oude voortgang | Legacy-XP/rechten blijven volgens de bestaande migratie erkend; geen nieuwe zelfstandige antwoorden verzinnen en geen historische XP opnieuw berekenen |

De configwaarde `masteryNeed` is geen extra actieve leveleis:
`progressValues` gebruikt XP en `proofSkills`. Het ontwerp introduceert dus
geen extra eis van 28 of 42 beheerste vaardigheden.

### Sets en blijvende claims

Een artikel telt bij eigen `inventory.catalogId`, ongeacht kamer, stijl,
aanzicht of plaatsing. Opgeborgen bezit telt ook. Geleende voorbeelden tellen
niet. Duplicaten geven geen extra vinkje; hetzelfde artikel mag in meerdere
sets meetellen. Niet optellen tot een schijnbaar uniek totaal aan artikelen.

`setOverview` levert ontbrekend bezit, `eligible` en `awarded`. Een claim
ontstaat automatisch in `refreshProgression` zodra bezit én albumrecht kloppen.
Claims blijven bestaan, ook als een oudere indeling wordt hersteld; huidig bezit
is dus niet de bron voor de verdiende factor. Oude geldige profielen krijgen
de bestaande vrijstelling voor negen bestaande sets, ook bij later completeren;
Muziekkamer valt daarbuiten. Geen knop ‘Claim bonus’ toevoegen.

| Hoofdstuk (alleen presentatie) | Bestaande set-ID / naam | Ongewijzigde artikel-ID's | Albumlevel nieuw profiel |
| --- | --- | --- | --- |
| Wonen | `reading` / Leeshoek | chair, lamp, cabinet, side-table, rug | 4 |
| Wonen | `bedroom` / Slaapkamer | bed, plant, wall-art, cabinet, rug | 10 |
| Wonen | `lounge` / Woonhoek | sofa, side-table, rug, lamp, wall-art | 13 |
| Gaming | `gaming` / Gaminghoek | gaming-desk, gaming-chair, gaming-pc, gaming-monitors, gaming-headset | 11 |
| Gaming | `gaming-studio` / Gamingstudio | gaming-cabinet, gaming-led, gaming-rig, gaming-sofa, gaming-wall-art | 13 |
| Tuin & buiten | `garden` / Basistuin | garden-tree, garden-shrub, garden-flowers, garden-bench, garden-path | 14 |
| Tuin & buiten | `terrace` / Terras | garden-table, garden-umbrella, garden-lounger, garden-light, garden-fence | 18 |
| Tuin & buiten | `play` / Buitenspelen | garden-swing, garden-trampoline, garden-vegetables | 16 |
| Tuin & buiten | `water` / Watertuin | garden-pond, garden-fountain, garden-shed | 17 |
| Later | `music` / Muziekkamer | music-console, grand-piano, reading-armchair, low-display | 19 |

‘Later’ is een boekhoofdstuk met een beschikbaarheidsmelding, geen nieuwe
setdefinitie of planning. Alle tien voorstellen in `proposals` blijven uitsluitend
preview. De zes voorstellen die niet in Muziekkamer zitten staan onder
‘Voortgang → Toekomstige artikelen’, niet in een verzonnen elfde set.
Huis, grond en sportfasen staan onder ‘Voortgang → Bouwrechten’; er bestaan
geen sportsets. Gebruik voor artikeldetails de bestaande cataloguscategorieën
(bijvoorbeeld Zitten, Verlichting) als extra label, niet als nieuwe bonusgroepen.

### Muntbonus, tijdelijke boosters en grenzen

| Blijvend erkende sets | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Permanente factor | ×1 | ×1,15 | ×1,30 | ×1,45 | ×1,60 | ×1,675 | ×1,75 | ×1,825 | ×1,90 | ×1,95 | ×2 |

De volgorde van **verdiende claims** bepaalt de stap, niet de naam of vaste
boekpositie van de set. Toon dus geen ‘Leeshoek geeft altijd +0,15’.
De eerste vier claims geven ieder +0,15, de volgende vier +0,075, de laatste
twee +0,05. Maximum in de regels ×2; momenteel zijn negen sets daadwerkelijk
haalbaar (×1,95). Muziekkamer is niet compleet te maken. Dit blijft zichtbaar,
zonder de tiende set uit de noemer of het plafond uit de regels te schrappen.

Start 25; goed eerste antwoord onder/passend/hoger 1/2/3; fout 0;
afronden +5; foutloos +5; eerste beheersing +20 eenmaal. Alleen passende/hogere
goede antwoorden krijgen permanente en tijdelijke extra; hints veranderen die
grondslag niet. Boosters ×2/×3 kosten 12/24 en werken één geschikte afgeronde
reeks, ook als alle geschikte antwoorden fout zijn. Eén booster tegelijk;
geen verbruik bij volledig onder-niveau of afbreken. Geen boosterkoop in Album.

De extra's worden onafhankelijk bij dezelfde basis opgeteld. Voorbeeld voor
‘Hoe werkt mijn bonus?’: tien passende antwoorden goed, drie verdiende sets
(×1,45), actieve tijdelijke ×2, geen eerste beheersing, rest vooraf 0:
**20 basis + 9 permanent + 20 tijdelijk + 5 afronden + 5 foutloos = 59 munten;
30 XP.** Dit is uitleg, geen verwachte opbrengst voor iedere reeks.
Zonder booster: 39 munten en dezelfde 30 XP.

Delen van munten blijven exact bewaard in basispunten; nooit per antwoord
afronden of voor de UI afronden op twee decimalen (×1,675 moet exact blijven).
Nieuwe claims werken vanaf de volgende nieuwe ontvangst. Een oude bon houdt
zijn oorspronkelijke factor en bedragen. Setvoltooiing geeft geen losse munt-
of XP-uitkering en vermenigvuldigt geen beheersings-/reeksbonus of XP.
De factor wordt bij ontvangst gekozen, vóór XP en nieuwe claims uit diezelfde
reeks. Een al gestarte, nog niet ontvangen reeks krijgt dus de factor die bij
zijn eerste ontvangst geldt. ‘Volgende reeks’ betekent hier geen nieuwe
startvoorwaarde of herberekening van al ontvangen reeksen.

## 4. Boekopbouw, beelden en schermschetsen

### Visuele richting

Een lichte boekspread met een bescheiden ruglijn en afgeronde tabvormen geeft
het album karakter. Witte leesvlakken blijven rustig. Geen tekst op een
houttextuur of over een druk kamerbeeld. Bestaande Oefenlab-tokens en Atkinson
Hyperlegible blijven leidend; geen nieuw lettertype, donkere interface of
andere stijlfamilie. Blauw markeert bediening; groen plus vinkje bezit; een
ingetogen goudaccent plus het woord ‘Verdiend’ blijvende erkenning. Contrast
blijft ook zonder die kleuren voldoende.

Objecten volgen het goedgekeurde semi-realistische bouwspel: 2:1-projectie,
licht linksboven, stof/hout/staal herkenbaar en rijke contact-/eigen schaduw.
Hoofdstukbeelden tonen een klein gegroepeerd stilleven van bestaande objecten;
geen nieuwe koopbare scènes of bundels. Artikelen staan afzonderlijk op een
licht vlak. Ontbrekend bezit houdt een leesbare contour én de naam; geen vaag
vraagteken. Een label ‘Nog niet in bezit’ maakt de status expliciet.

Visuele bron: [goedgekeurd concept](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg)
en [vastgelegde beeldstandaard](../REKENHUIS-VISUELE-STANDAARD.md).

Hergebruik aanvankelijk de actuele catalogusbeelden via het bestaande
resolutiepad. Niet stil de opt-in tuinproef activeren of alle vectorbeelden
als definitief referentieniveau presenteren. Eén albumkaart met lamp, stoel
en vloerkleed plus één icoonfamilie eerst afzonderlijk beoordelen op
96–140 px en op tablet. De referentiefoto is geen nieuwe albumachtergrond.

### A. Desktop (vanaf circa 1000 px)

![Desktopcompositie: boekhoofdstuk en Leeshoek met blijvende erkenning](schermen/album-desktop.svg)

Zie [de uitgewerkte compositie](schermen/album-desktop.svg). De linkerpagina
bevat hoofdstukken en setkaarten; de rechterpagina de geselecteerde set met
alle artikelen. Eén paginascroll, geen eigen scrollvak in iedere pagina.
Selecteren vervangt het detail, verplaatst focus niet onverwacht en laat de
hoofdstukkeuze staan. Zonder selectie verschijnt het hoofdstukoverzicht;
de gebruiker kiest zelf een set, geen automatisch ‘bijna klaar’-advies.

```text
Verzamelalbum                                    Terug naar je huis
Verzamellevel 8/20 | 600 XP | naar 9: XP klaar; 1 vaardigheid nodig
1/10 sets verdiend | Muntbonus ×1,15              [Hoe werkt dit?]
------------------------------------------------------------------
[Wonen] [Gaming] [Tuin & buiten] [Later]           [Voortgang]
Toon: [Alle sets] [Nog bezig] [Verdiend]
------------------------------------------------------------------
Wonen · 1 van 3 verdiend       | Leeshoek · 4/5 nu in bezit
[Leeshoek: ✓ Verdiend]        | ✓ Bureaustoel    ✓ Staande lamp
[Slaapkamer: 3/5]             | ✓ Boekenkast    ○ Bijzettafel
[Woonhoek: 3/5]               | ✓ Vloerkleed
                             | ✓ Blijvend verdiend
                             | Je bonus blijft na herstel behouden.
```

De SVG toont de gewone staat zonder ontbrekend bezit bij de verdiende Leeshoek.
De tekstschets hierboven toont bewust de uitzonderingsstaat na herstel:
4/5 huidig bezit én claim blijven afzonderlijk waar. Geen ‘koop opnieuw om je
bonus te houden’. Aantallen op kaarten zijn huidig uniek bezit per set;
hoofdstukaantallen bovenaan zijn verdiende sets en heten ook zo.

### B. Mobiel en tablet

![Twee mobiele weergaven: hoofdstukoverzicht en geopende Slaapkamer](schermen/album-mobiel.svg)

Zie [twee mobiele schermen](schermen/album-mobiel.svg). Onder circa 1000 px
wordt het boek één kolom; geen gekrompen dubbele pagina. Op 768 px kunnen
setkaarten twee kolommen krijgen; op 390 px één ruime setkaart per rij en
twee artikelvakken per rij in de setpagina. Bij 320 px of grote tekst valt
het artikelraster terug op één kolom. Namen mogen doorlopen.

Hoofdstukken staan als vier gelabelde knoppen in een ombrekend raster,
geen horizontaal swipe-lint. Een geselecteerde set opent een detailsectie
binnen dezelfde pagina met ‘Terug naar Wonen’. Focus gaat na de bewuste
openactie naar de detailkop, bij terugkeer naar dezelfde setknop; scrollpositie
en filter blijven tijdens deze paginasessie bewaard. Geen modaal venster,
hover-only informatie, swipeplicht of nieuwe permanente spelopslag.

De compacte voortgangskop blijft in gewone documentstroom; zij bedekt geen
artikel. Een toekomstige definitieve spelbalk krijgt apart ruimte onderaan,
inclusief safe area. Tot die balk is goedgekeurd blijft de bestaande huislink.
Geen navigatie-elementen uit een ingetrokken implementatie intekenen als feit.

### C. Voortgang en uitleg op aanvraag

![Afzonderlijke XP- en bewijsdoelen en uitleg van de bestaande muntbonus](schermen/voortgang-bonus.svg)

De knop ‘Voortgang’ opent een sectie met twee afzonderlijke doelen:

```text
Verzamellevel 8 van 20                     600 XP totaal
Naar level 9: [XP bereikt ✓] [Zelfstandig bewijs 0 van 1]
Laat nog 1 andere vaardigheid zelfstandig lukken.
[Wat telt als zelfstandig?]

Bouwlevel 3 · gebaseerd op 1600 verdiende munten
Je XP en levels blijven staan als je munten uitgeeft.
[Bijgehouden bouwrechten] [Verzamelrechten] [Toekomstige artikelen]
```

Een XP-balk vergelijkt de totale XP met de grens van het eerstvolgende
verzamellevel, zoals nu; het tekstlabel noemt beide absolute waarden.
Bijvoorbeeld `560 / 576 XP voor level 9`, niet ‘560 van 128 in dit level’.
Bij XP boven de grens vult de balk tot 100%, met de werkelijk hogere XP
ernaast. Bewijs krijgt een eigen teller. Bij level 20 vervalt ‘volgend level’;
totaal XP, bewijs en bouwlevel blijven zichtbaar. Geen fictief level 21.

‘Wat telt als zelfstandig?’ opent een korte uitleg met de bestaande definitie
en een voorbeeld. Noem dit geen nieuwe toets of volledige beheersing.
De categorie ‘Bouwrechten’ groepeert sportfasen per bestaand project, zodat
vier zwembadfasen niet vier zwembaden lijken. Toon expliciet: ‘Deze rechten
worden bijgehouden. Ze blokkeren je huidige aankopen niet.’ Verwar
`unlockedRights` niet met ‘al gekocht’ of ‘al gebouwd’.

De bonuskop toont altijd actuele factor en erkende setclaims. Uitklappen toont
de volledige factorladder, behaalde claimvolgorde (`order`), bovenstaand
rekenvoorbeeld en één korte zin over restmunten. Actieve booster en resterende
duur komen uitsluitend uit bestaande staat. Toegepaste factor van de laatste
bon heet ‘Bij je laatste reeks’; die kan verschillen van de huidige factor.
Geen voorspelde volgende betaling of automatische boosteractivatie.

## 5. Componenten, statusmodel en bediening

Dit zijn voorgestelde UI-componenten, geen nieuwe architectuurverplichting of
framework. Kleine functies en gewone HTML/CSS/modules volstaan.

| Component | Inhoud / databron | Interactie en toegankelijke vorm |
| --- | --- | --- |
| Voortgangskop | `xpHighWater`, `levelHighWater`, `levels`, `proofSkills`; bouwlevel uit `earnedCoins` | Gelabelde `<progress>` plus zichtbare cijfers; aparte bewijsteller; uitleg met `<details>` |
| Bonusstrook | Aantal `setAwards`, `multiplierBps`, `factorText` | Exacte factor, geen afgeronde schijnfactor; gewone knop naar bonussectie |
| Hoofdstukkeuze | UI-mapping van bestaande set-ID's | `<nav aria-label="Albumhoofdstukken">`; gewone knoppen met `aria-pressed`, ombrekend; geen verwarring met app-tabbladen Oefenen/Vrij proberen/Uitleg |
| Setkaart | Naam, grote preview, bezit `n/m`, claimstatus | Eén knop ‘Bekijk Leeshoek, 5 van 5, blijvend verdiend’; geen knop in knop; selectie ook met tekst aangegeven |
| Setpagina | Alle `set.ids`, catalogusnaam/categorie/beeld, inventarisstatus | `<section>` met kop en `<ul>` artikelen; tekst/vink/contour; geen onnodige tabstops voor statische artikelen |
| Artikeluitleg | Eigen bezit en plaatsing, ontbrekend of toekomstig | Op aanvraag details; bestaande winkellink voor verkrijgbaar artikel, geen directe aankoop en geen nieuw levelslot |
| Claimstempel | Alleen `awarded`, nooit afgeleid van kaartpercentage | ‘✓ Blijvend verdiend’; statisch, geen inwisselactie |
| Voortgangssectie | Bestaande rechten, previewvlaggen en levelgrenzen | Gegroepeerde lijsten in details; huidige aankopen blijven vrij, previews duidelijk onverkrijgbaar |
| Opslagstatus | Bestaande `load`-/transactiestatus en `storage`-event | Status boven boek; fout duidelijk zichtbaar en voorgelezen; herladen via normale knop, geen stille write/retry |

### Toestanden die niet tot één percentage samengevoegd mogen worden

| Claim / bezit / recht | Primaire tekst en uiterlijk | Volgende stap |
| --- | --- | --- |
| Niet verdiend, deel ontbreekt, recht beschikbaar | ‘3 van 5 in bezit’, ontbrekende vakken met contour | ‘Bekijk ontbrekende artikelen’; zo gewenst bestaande winkel openen |
| Niet verdiend, deel ontbreekt, recht later | Zelfde zicht op alle artikelen, daarnaast ‘Albumrecht vanaf verzamellevel X’ | Bezit en recht apart tonen; kopen niet blokkeren |
| Niet verdiend, alles in bezit, recht later | ‘Alle artikelen in bezit. Erkenning vanaf verzamellevel X’ | Verwijs naar ontbrekende XP/bewijs, niet naar opnieuw kopen |
| Legacy, bestaand setrecht vrijgesteld | Normale bezit-/claimstaat; korte melding ‘Je eerdere rechten tellen mee’ | Geen rood slot toevoegen op basis van `rights` alleen; `eligible` is leidend |
| Compleet en recht beschikbaar, write loopt | ‘Verzameling wordt gecontroleerd…’ | Geen nieuwe successtempel voordat bestaande transactie bevestigd is |
| Bevestigd verdiend | Vast stempel ‘✓ Blijvend verdiend’ en gewone artikelvakken | Factor uit echte ledger; geen nieuwe bonusclaim |
| Verdiend, huidig bezit onvolledig na herstel | Stempel blijft; ‘4 van 5 nu in bezit. Je verdiende bonus blijft’ | Geen alarmerend ‘set kwijt’ en geen tweede claim |
| Muziekkamer / previewartikelen | ‘Toekomstige inhoud · nog niet te koop’ op set en vakken | Geen koopknop, spaartijd of belofte ‘nog één reeks’ |
| Leeg hoofdstukfilter | ‘Hier zijn nog geen verdiende sets’ | ‘Toon alle sets’ bereikbaar |
| Opslag ongeldig/geblokkeerd of readback faalt | Bestaande foutmelding; getoonde nieuwe status heet niet opgeslagen | Geen munt-/claimsucces, raw save behouden; bestaande herstelroute bereikbaar |
| Andere tab gewijzigd | ‘Je voortgang is veranderd. Herlaad voor het nieuwste album’ | Geen verdere schrijf- of automatische beloningsactie |

Voor nog niet verdiende sets heet het filter ‘Nog bezig’, inclusief toekomstige
inhoud met expliciet label. Filters geven aantallen **sets**, geen percentages
over overlappende artikelen. Standaard ‘Alle sets’; ‘Later’ blijft vindbaar.

### Visuele erkenning van voltooiing

Na een bevestigde aankoop/ontvangst die een nieuwe claim oplevert verschijnt
in de bestaande feedbackplek een compacte kaart: ‘Leeshoek compleet — blijvend
verdiend. Je muntbonus is nu ×1,15. Geldt bij je volgende nieuwe reeksbeloning.’ Bij meerdere
claims één samengevoegde melding met de namen en definitieve factor.
Het verschil van `awardId` vóór/na dezelfde geslaagde transactie bepaalt of dit
nieuw is; album opnieuw openen of import/herladen geeft geen feestmelding.
Een bestaande claim krijgt uitsluitend zijn vaste stempel.

Bij eerste opening mogen geldige, al opgeslagen claims direct herkenbaar zijn.
Nieuwe claims die alleen in een gemigreerde of ververste werkkopie bestaan,
krijgen pas na de bestaande bevestigde initialisatietransactie hun
successtatus. Zonder die bevestiging geen nieuwe ‘blijvend verdiend’-belofte.

De visuele beloning is deze stempel, een rijker getoonde setpreview en de
bevestiging van de bestaande factor. Geen confetti, geluid, modaal scherm,
bewegende munten, extra valuta, cadeau-object of nieuwe opslag voor ‘gezien’.
Dit volgt ook AGENTS' verbod op decoratieve animatie. Eén rustige `role=status`
meldt succes; focus en de lopende taak blijven staan. De UI mag succes pas
na readback/fence-bevestiging tonen; een claim in een onbevestigde werkkopie
is geen beloonbaar voltooiingsmoment.

### Toegankelijkheid en korte taal

17 px basis, regelafstand 1,5, 44 × 44 px aanraakdoelen, focus 3 px en
WCAG 2.2 AA (tekst ≥4,5:1, bediening/randen waar relevant ≥3:1).
SVG's in deze overdracht zijn tekeningen; deze waarden zijn eisen voor de
uiteindelijke HTML, geen bewezen toegankelijkheid van de schetsen.
Gebruik gedeelde fonts/tokens zonder ze te overschrijven. Bij 200%/400%
zoom blijft de documentvolgorde logisch en is geen horizontale paginascroll nodig.

Tab/Shift+Tab bereiken alle acties; Enter/spatie selecteren knoppen;
native details werken met toetsenbord. Geen drag/drop voor albumvakken,
geen verplichte pijltoetswidget. Lezen van een statisch artikel vraagt geen klik.
De naam en status naast het beeld maken een herhalende thumbnail decoratief
(`alt=""`); een zelfstandig betekenisvol beeld krijgt een passende alt.
Kopniveaus blijven logisch in zowel huispaneel als zelfstandige albumpagina.
Live regio's lezen niet bij elke filterklik het volledige album voor.

Primair maximaal één statuszin en één actie per kaart. Complexe definities
staan onder ‘Hoe werkt dit?’ of ‘Wat telt als zelfstandig?’; nooit essentiële
slot-/toekomst-/opslagstatus achter die uitleg verbergen. Leg ‘XP’ eenmaal uit
als ‘punten voor je verzamellevel; je kunt ze niet uitgeven’. Geen tijdsdruk,
dagelijkse reeks, ranglijst of schuldtekst bij ontbrekend bezit.

## 6. Betrokken bestanden bij latere uitvoering

**In deze branch verandert uitsluitend `overdracht/reken-bouw-6a-5e/`.**
Onderstaande lijst is een implementatievoorstel na akkoord.

| Bestand(en) | Voorgestelde rol / grens |
| --- | --- |
| `site/wiskunde/rekenhuis/album-ui.mjs` | Pure presentatie van dezelfde staat; gedeelde set-/level-/bonuscomponenten; geen claimberekening of spelmutatie |
| `album-page.mjs`, `album.html` in dezelfde map | Selectie, terugkeer/focus/filter, bestaande initialisatietransactie en status behouden; boekstructuur en koppen |
| `style.css` in dezelfde map | Lokaal begrensde albumselectors; dubbele/enkele pagina, kaarten, focus en reflow; geen effect op wereld of gedeelde stijlen |
| `app.mjs`, `index.html` in dezelfde map | Huispaneel compact met dezelfde cijfers/bron en volledige albumlink; setfeedback alleen na bestaande bevestigde transactie; geen tweede rendering met eigen regels |
| `visual-resolver.mjs`, `art.mjs`, bestaande assets | Lezen/hergebruiken voor thumbnail; geen proefprofiel globaal activeren. Alleen na afzonderlijk beeldakkoord nieuwe lokale albumiconen onder eigen assetmap |
| `site/wiskunde/rekenhuis/browser/{album-ui,album-page,app}.js` en eventueel nieuwe UI-spiegels | Alleen genereren met bestaande `bronnen/rekenhuis/bouw-browser.py`; geen handmatige afwijkende regels |
| `bronnen/rekenhuis/tests/browser-phase5g.cjs`, `browser-permanent-bonus.cjs`, eventuele album-UI-proef | Layout, statussen, keyboard, behoud; bestaande modeltestingang en historische fixtures intact |
| `progression-config`, `progression`, `permanent-bonus`, `config`, `estate-config`, `rewards`, `boosters`, `storage`, `storage-fence`, `transactions` | Alleen lezen als autoritatieve bronnen; geen wijziging nodig voor dit ontwerp |

Geen wijziging aan Rekenlab-engine, generatoren, planner, hints, adaptatie,
sessiecontract, algemene homepage, `terug.js`, `site/gedeeld/`, workflows,
hosting of buildtools. Als de uiteindelijke navigatie opnieuw wordt ingevoerd,
sluit het album daarop aan via die fase; deze fase ontwerpt geen tweede balk.
Huispaneel en volledige pagina mogen geen dubbele DOM-ID's of twee zichtbare
uitlegblokken voor dezelfde bonus krijgen.

## 7. Behoudmatrix

| Bestaand contract | Behoud / acceptatiebewijs na implementatie |
| --- | --- |
| Alle 20 XP-levels en 80 rechten | Definities bytegelijk; grenswaarden direct onder/op/boven elke XP- en bewijsgrens; geen koopslot |
| XP per reeks, historische baseline | `entries`, bewijzen, XP en sessie-ID's gelijk voor/na alleen albumgebruik; hints/onder-niveau/dubbelen volgens huidige tests |
| Tien sets en claims | ID's, ids-volgorde, definitieversie 1, `awardId`, claimvolgorde en evidence bytegelijk; overlap/duplicaten tellen correct |
| Legacyrechten | Bestaande vrijstelling voor negen sets; Muziekkamer niet vrijgesteld; geen nieuwe drempel of verzonnen bewijs |
| Muntfactor en bonusgrondslag | Tabel 0–10 exact; huidige max haalbaar 9 zichtbaar; geen extra betaling bij kaart/selectie/voltooiing |
| Bonnen en afrondingsrest | `receipts`, `permanentBonus.sessions/remainder` identiek bij albuminteractie; geen herberekening van oude bon; tijdelijke extra onafhankelijk |
| Saldo, verdiend, uitgegeven, prijzen | Geen wijziging door UI; bestaande aankoop/ontvangst precies eenmaal; bouwlevel blijft apart |
| Boosters | Voorraad, actieve type/remaining en prijzen/duur identiek; uitleg verbruikt/activeert niets |
| Inventaris, huis, tuin en sport | Exemplaar-ID's, plaatsingen, afwerking, camera's, betaalde fasen en bouwbonnen blijven exact; alle oude bediening bereikbaar |
| Opslag en herstel | Schema 6, `rekenhuis_v1`, Web Lock, expected/readback en fence ongewijzigd; imports houden claims/latere aankopen en weigeren vertakte bonusketens |
| Oude routes en huisalbum | Direct `album.html`, huispaneel en huislink blijven; geen redirect of hernoeming; geen route naar opt-in proefstaat |
| Rekenlab | Leerinhoud, actieve reeks, eerste antwoorden/hulp en adaptatie ongewijzigd; album stuurt geen leerfeiten terug |

Bij zuiver lezen vergelijken tests volledige genormaliseerde export vóór/na.
De bestaande albumpagina heeft al een init-`updateGame` (migratie/refresh);
een legitieme oorspronkelijke migratie of eerste automatische erkenning mag
daarbij niet als nieuwe UI-mutatie worden bestempeld. Leg eerst die bevestigde
baseline vast, vergelijk daarna selectie/filter/terug/herladen. Er komt geen
nieuwe read-only opslagroute die deze bestaande controles omzeilt.

## 8. Risico's en testplan

| Risico | Gerichte controle / vereist resultaat |
| --- | --- |
| Mooie volle balk suggereert automatisch level | Synthetisch level 8, 560 XP, 0 bewijs: level blijft 8; 16 XP én 1 vaardigheid nodig. Met 600 XP blijft bewijs nodig, balk 100%; met bewijs level volgt bestaande berekening |
| Claim verward met huidig bezit | Onvolledig, compleet-recht-later, verdiend en verdiend-na-ouder-herstel testen; factor volgt ledger, niet aantal vinkjes |
| Toekomstige belofte | Muziekkamer en alle tien previewartikelen nooit koopbaar maken; 9/10 en ×1,95 eerlijk; ×2 heet regelplafond, geen direct haalbaar doel |
| Dubbele beloning / misleidend succes | Dubbele sessie, dubbelklik, album opnieuw openen, import, write/quota/readback-fout en twee tabs: nul nieuwe feestmelding of betaling zonder bevestiging |
| Verkeerde stapbonus | Sets in andere koopvolgorde voltooien; +0,15/+0,075/+0,05 volgen claimorder; factoren met drie decimalen blijven exact |
| Zware of afwijkende beelden | Eerst bestaande assets, voor/na bytes/requests en renderkosten meten; 36 echte artikelen eenmaal laden/cachebaar; geen 3D-wereld voor ieder vak renderen |
| Verborgen bediening op telefoon | 320/390/768/1280/1920, landschap, 200%/400%, langste namen, keyboard en eventuele navigatie/safe-area: laatste vak en terugknop bereikbaar, geen paginabrede overloop |
| Schermlezer verdrinkt in het boek | Logische koppen/lijsten, selectieknop met naam/status, focus terug op kaart, één succesmelding, geen volledige live herlezing |
| Samenloop #238 / andere 6A-stappen | Nieuwe main-/PR-inventaris; album werkt zonder balk; definitieve balk apart integratietesten, teruggedraaide #235 niet terugplaatsen |

Na goedkeuring, in deze volgorde testen:

1. Scopecontrole: geen spelregel-/opslag-/engine-diff. `python3 tools/controleer.py`
   en `python3 bronnen/rekenhuis/bouw-browser.py --check`; gegenereerde code gelijk.
2. `node --test bronnen/rekenhuis/tests/model.test.mjs` (omvat 5G en permanente
   bonus); bij navigatie-/huisintegratie ook bestaande Rekenlab-modelsuite.
   Geen fixtures wijzigen om afwijkingen te verbergen.
3. Gerichte browsermatrix met nieuwe, legacy en herstelde schema-6-saves:
   leeg, gedeeltelijk, compleet-wachtend, verdiend, negen sets, preview, level 20,
   vol XP/ontbrekend bewijs, drie-decimalenfactor, actieve booster en opslagfouten.
   Beide albumingangen hebben dezelfde cijfers. Vergelijk exports na baseline.
4. Echte route: tien opgaven via zichtbare UI → bevestigde ontvangst → ontbrekend
   artikel kopen → automatische set → album → opbergen → herladen → oudere
   backup importeren. Eén claim/betaling, correcte factor vanaf volgende nieuwe
   ontvangst; herontvangst gebruikt oorspronkelijke bon. Geen simulator als
   bewijs van een echt doorlopen leerlingroute presenteren.
5. Bestaande Rekenhuis `browser.cjs`, `browser-phase5g.cjs` en
   `browser-permanent-bonus.cjs`; relevante 5A/5B-routes en algemene
   `python3 tools/browsertest.py`. Geen nieuwe workflow.
6. Screenshots op genoemde breedtes, axe waar beschikbaar, handmatige Tab/
   Enter/spatie/zoom/forced-colors en schermlezer (NVDA of VoiceOver), fysieke
   telefoon/tablet. Geen consolefouten, 404 of externe requests.
7. Begeleide anonieme proef met circa vijf leerlingen met uiteenlopende
   lees-/rekenvaardigheid: vind één ontbrekend artikel; leg uit waarom XP vol
   kan zijn zonder nieuw level; wijs blijvende bonus aan na opbergen; leg uit
   waarom Muziekkamer nog niet kan. Noteer hulp en vastlopers zonder persoonsgegevens.
   Acceptatievoorstel: minstens vier van vijf voeren elke taak met hoogstens
   één korte aanwijzing uit; iedere misvatting over verloren of gratis munten
   eerst oplossen. Dit is een toekomstige proef, geen uitgevoerd resultaat.

Deze ontwerpoplevering valideert bronnen en bestaande modelregels; zij bewijst
nog geen bruikbaarheid, toegankelijkheid of browserwerking van het nieuwe boek.
Werkelijke uitgevoerde checks en beperkingen staan in `verificatie.md`.

## 9. Aanbevolen implementatievolgorde en open beslissingen

1. **Na ontwerpgoedkeuring:** actuele main/navigatie vaststellen; één albumkaart,
   stempel en XP-plus-bewijsblok als beperkte visuele proef. Geen hele assetfamilie
   uitwerken vóór beoordeling van leesbaarheid en materiaalstijl.
2. Bouw pure presentatie op bestaande selectors: eerst statussen/ledgerfactor,
   dan hoofdstukken en volledige artikelvakken. Houd huispaneel en albumpagina
   inhoudelijk gelijk. Geen aanpassingen aan economie of saves.
3. Maak enkele mobiele pagina, detail/terug/focus en korte uitleg. Controleer
   de lastige staten (recht later, legacy, herstel, Muziekkamer) vóór versiering.
4. Voeg vaste claimstempels en feedback bij daadwerkelijk bevestigde nieuwe
   claims toe. Integreer met bestaande koop-/ontvangstfeedback zonder dubbele
   succesmelding. Genereer browserspiegels met het bestaande script.
5. Voer behoud-/browser-/toegankelijkheidsmatrix en leerlingproef uit. Alleen
   daarna de goedgekeurde beeldrichting verbreden. Eén onderwerp-PR, eerst concept.

Te beoordelen keuzes: boekmetafoor en vier hoofdstukken; desktopspread versus
mobiele detailpagina; standaard alle sets met filters; zelfstandige XP- en
bewijstellers; statische stempel zonder extra beloning; beperkte eerste
beeldproef. Goedkeuring van dit document is niet automatisch een opdracht voor
nieuwe catalogusinhoud of andere 6A-ontwerpen.

**Afzonderlijke toekomstige uitbreidingen, buiten deze opdracht:** zoeken of
filteren op bestaande artikelcategorie, vrijwillig favoriet/spaardoel, nieuwe
inhoud waaronder de tien previews, of een album van bouwprojecten. Daarvoor
eerst eigen scope-/opslag-/balansontwerp; geen nieuwe set of beloning uit deze
suggesties afleiden. Geen seizoensprijzen, dagelijkse beloning, verkoop,
extra multiplier, streak of voortgangsreset voorstellen als onderdeel van dit album.

De huidige opdracht vraagt alleen ontwerp en concept-PR. Deze branch blijft
concept en wordt niet gemergd; applicatiebestanden blijven ongewijzigd.
