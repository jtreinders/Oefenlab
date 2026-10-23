# Rekenhuis fase 5F — levels, verzamelsets en blijvende antwoordbonussen

23 oktober 2026 · Werkkaart **Voorstel klaar / ter controle**.
Branch `ontwerp/rekenhuis-fase5f`. Onderzoeksbasis: actuele main
[`b26f77e12227c43fa94a538dcaedc3a378c251d7`](https://github.com/jtreinders/Oefenlab/commit/b26f77e12227c43fa94a538dcaedc3a378c251d7),
inclusief samengevoegde PR #119 met fase 5E. Alleen onderzoek, offline
simulaties en een los prototype buiten `site/`. Geen wijzigingen aan
productieprijzen, spelregels, rekenengine of leerlingopslag. Geen publicatie.

## 1. Voorkeursmodel en wat het oplost

**Kies twintig verzamellevels, tien eenmalige verzamelsets en afnemende
permanente antwoordbonussen met maximaal ×2.** Bereken de permanente extra
alleen over goede **passende/hogere** antwoorden. Behoud gewone onder-niveau-
antwoordmunten. Vermenigvuldig reeksbonussen, beheersingsbonussen en tijdelijke
boosterextra's niet. Laat basisbouw via oefenvoortgang bereikbaar blijven en
vraag voor de latere verzamelinhoud bescheiden zelfstandigheidsbewijzen van
verschillende vaardigheden. Extra munten mogen het level niet extra versnellen.

Combineer dit bij voorkeur met **E3-bouwtotalen en de zichtbare bouwstappen
uit 5E**, als afzonderlijk economisch te beoordelen keuze. Met de huidige
A-prijzen blijft vooral sport voor weinig oefenende leerlingen veel te ver
weg; een setbonus alleen lost dat niet op. De referentie voor B/E2 blijft
beschikbaar wanneer een behoudender prijsproef gewenst is.

Bij vijf gemiddelde reeksen/week en het beschreven mixpad is in E3 de eerste
kamer rond week **4,8**, voetbal af rond **23,2**, de 46 artikelen verzameld
rond **45,6** en ×2 bereikt rond **42,4**. Dat is geen garantie voor kinderen.
Een leerling met veel hulp en drie reeksen/week heeft in hetzelfde ontwerp
ongeveer **69,7** actieve weken nodig voor voetbal en **135,3** voor alle
artikelen. Er blijft dus een duidelijke grens aan wat met vaste, ongewijzigde
beloningen én een beperkt bonusplafond in één schooljaar haalbaar is.

Een herhaald C-zwembad kost bij ×2 voor het gemiddelde profiel nog **71
reeksen**, zonder opnieuw grond te kopen. Het duurste project wordt daarmee
geen goedkope dagelijkse aankoop. Onbegrensd multiplicatief stapelen zou dat
bij latere catalogusuitbreidingen wel kunnen veroorzaken.

## 2. Gecontroleerde werkelijkheid: implementatie versus voorstel

Gelezen: actuele `AGENTS.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`, de
Rekenhuis-overdrachten 1–5E, de visuele standaard met 4C-aanvulling,
`config`, `estate-config`, `house`, `estate`, `world`, `shop`, `storage`,
`transactions`, `results`, `rewards`, `boosters`, relevante UI-/assetmodules,
Rekenlab `session`, `adaptive`, `skills` en de 5D/5E-simulaties en catalogi.
Main is opgehaald; PR #119 is gecontroleerd als samengevoegd. Die merge
maakt het voorstel niet tot geïmplementeerde spelwerking.

| Onderdeel | Daadwerkelijk op main | Nog voorstel |
| --- | --- | --- |
| Catalogus | 20 interieurartikelen + 16 tuinartikelen; twee boosters; zes sportprojecten | Tien 5E-interieurartikelen; in 5F geen extra nieuwe artikelen |
| Bouwlevel | `1 + floor(earnedCoins / 800)`, informatief, geen aankoopslot | Twintig verzamellevels met echte rechten en leerbewijzen |
| Bouwprijzen | Klein/groot/verdieping 800/1500/2000; kavel 1500; voetbal 3000, zwembad 5000 exclusief grond | B/C en E1/E2/E3; zichtbare kleine huis-/kavelstappen |
| Gratis basis | 25 munten, eigen 6 × 6-kamer, tuin 24 × 24, één ×2-booster | Geen nieuwe startuitkering of verplichte setbundel |
| Sets / blijvende factoren | Geen setadministratie en geen permanente multiplier | Alle set-/level-/bonusregels in dit rapport |
| Tijdelijke boosters | ×2 prijs 12, ×3 prijs 24; één geschikte afgeronde reeks; maximaal één actief; alleen passende/hogere goede antwoorden extra | Onafhankelijke combinatie met de nieuwe permanente extra |
| Opslag | Schema 4, sleutel `rekenhuis_v1`; Web Lock, ontvangstbewijzen, readback, export/import | 5E stelde schema 5 voor; dat bestaat nog niet. 5F moet de volgende versie expliciet afstemmen |
| Verkopen | Geen verkoop, restitutie of inkomen uit gebouwen gevonden | Geen verkoopfunctie toegevoegd of verondersteld |

De generator beoordeelt onafhankelijk moeilijkheidsrelatie, hintgebruik,
eerste antwoorden en beheersing. Beheersing is nu aanzienlijk strenger dan
“een paar sommen goed”: tier ≥3, recente zelfstandigheid, variatie en dekking.
Een verzamelbonus mag die beoordeling niet versoepelen, vervangen of herhalen.

## 3. Hoeveel levels past de aanwezige inhoud?

Er zijn **46 artikelen**, inclusief de tien afzonderlijk voorgestelde 5E-
artikelen, **tien sets**, **vijf huis-/grondrechten** en **negentien
sportfaserechten**. Dat zijn tachtig rechten: twintig regels van vier in
[het concrete leveloverzicht](rekenhuis-fase5f/levelgrenzen.md).
Iedere ID staat er precies één keer in; geen nieuwe stijlen, villa's,
dierentuin, muntenpakketten of verzonnen meubelvarianten als opvulling.

**Vier rechten zijn niet altijd vier geheel nieuwe producten.** Dertien
rechten zijn vervolgfasen van zes sportprojecten. Als die samen één heel
doel tellen, zijn er **67 hele doelen**: gemiddeld 3,35 per twintig levels.
Een zwembadniveau opent bijvoorbeeld vier betaalde bouwfasen van één project.
Toon dat in de interface als één bouwproject met vier stappen, niet als vier
nieuwe zwembadproducten. Het prototype groepeert die rechten daarom.

[Vergelijking 20/30/40](rekenhuis-fase5f/levelvarianten.md): met dezelfde
inhoud geven 30 levels gemiddeld 2,67 rechten en 40 gemiddeld twee. Voor
vier rechten per level ontbreken dan respectievelijk 40 en 80 rechten.
Vier à vijf **hele onafhankelijke** doelen per level kan zelfs bij twintig
niet overal zonder extra inhoud. Als dat strikt vereist is, past ongeveer
zestien levels beter; nieuwe artikelen daarvoor vereisen een afzonderlijk
voorstel. Voorkeur nu: twintig duidelijke mijlpalen, eerlijk benoemen wat
bouwdeel en wat nieuw voorwerp is, geen schijnvoorraad.

### Voorgestelde grenzen en zelfstandigheid

`XP(L) = 8 × L × (L−1)`; het eerste level vraagt nul. Volgende stappen kosten
steeds 16 punten meer. Level 4:96, 8:448, 10:720, 15:1680, 20:3040.
XP is een blijvende voortgangsteller, geen extra uitgeefbare munt.

- Alleen een afgeronde reeks met minstens één passende/hogere opgave telt.
- XP = gewone munten van goede passende/hogere antwoorden + de bestaande
  afrondings-/perfectbonus van die reeks. Antwoorden met hints blijven tellen.
- Startmunten, onder-niveau-antwoordmunten, beheersingsmunten, permanente
  extra's en tijdelijke extra's verhogen deze teller niet.
- Een volledig onder-niveau-reeks behoudt alle bestaande beloning, maar geeft
  geen nieuwe XP of zelfstandigheidsbewijs voor het verzamelpad.
- Uitgaven verlagen XP, verkregen rechten of een eenmaal bereikt level nooit.

Voor level 1–8 is geen extra bewijs nodig. Voor 9–11 één verschillende
vaardigheid, 12–14 twee, 15–17 drie, 18–20 vier. Een bewijs is óf een bestaand
rechtmatig eerste-beheersingsfeit, óf **vier verschillende goede eerste
antwoorden zonder hulp op passend/hoger niveau**, binnen dezelfde vaardigheid,
verspreid over minstens twee reeksen en twee varianten. Het tweede is een
**bescheiden zelfstandigheidsbewijs**, geen nieuwe claim van Rekenlab-beheersing.
Alleen reeds gevalideerde resultaten en unieke antwoord-/vraag-/sessie-ID's
tellen; het huis kiest geen opgaven of niveau.

Hints tijdens de voorafgaande oefening blijven mogelijk; er geldt geen 85%-
of tier3-eis voor dit lichte bewijs. Wie meer hulp nodig heeft kan daardoor
langzamer maar wel bij het verzamelpad komen. Vier verschillende vaardigheden
is een beperkte breedte-eis, geen eis om alle 28 actuele vaardigheden te beheersen. Een later herhaaladvies of een fout
trekt een eenmaal rechtmatig verkregen bewijs of level niet in; de engine
mag de actuele beheersing wel blijven herbeoordelen.
Zonder enig zelfstandig bewijs blijven de hoogste verzamellevels bewust dicht.
Dat spanningsveld kan niet eerlijk worden opgelost door veel herhaling
stilzwijgend “leren” te noemen.

**Basisbouwpad:** alle vijf huis-/grondrechten en zes sportprojecten met hun
fasen volgen hun XP-grens óók als het verzamellevel op een leerbewijs wacht.
Woonruimte, grond en sport blijven dus bereikbaar door oefenen. Alleen de
latere verzamelinhoud en albumrechten volgen beide voorwaarden. Toon apart
“Bouwen beschikbaar door oefenen” als een bouwrecht vóór het verzamellevel
beschikbaar wordt. Geen verborgen docentvrijstelling of aangepaste rekentoets.

### Vergelijking van drie levelgrondslagen

| Model | Sterk punt | Belangrijk bezwaar |
| --- | --- | --- |
| Totaal verdiende munten | Eenvoudig uit bestaande administratie; uitgeven heeft geen effect | Boosters en setbonussen versnellen ook levels; veel herhaling ontsluit alles zonder ontwikkeling |
| Alleen beheersing | Gebaseerd op onafhankelijke leerfeiten; weinig economisch terugkoppeleffect | Level 20 vraagt in de proef alle 28 vaardigheden; het hulp-profiel blijft zonder zulke feiten op 1 en zelfs gewone bouw kan blokkeren |
| Hybride, onvermengde XP + lichte breedte-eis | Scheidt koopkracht van leveltempo; later verzamelen vraagt zelfstandigheid op meerdere vaardigheden; basisbouw blijft open | Nieuwe bewijsadministratie en uitleg nodig; “bewijs” is nadrukkelijk geen beheersingsdiagnose |

De [levelmodelproef](rekenhuis-fase5f/levelmodellen.md) gebruikt in alle drie
modellen dezelfde prijs- en bonusregels. Bij nul nieuwe leerbewijzen blijft
hybride op level 8, ook bij 21 reeksen/week. Alle basisbouwrechten worden na
genoeg XP wel beschikbaar. Alleen munten levert die rem niet op.

### Didactische eerlijkheid en makkelijke herhaling

De engine bepaalt de relatie vóór het antwoord en kiest normaal het eigen
niveau of ondersteuning daaronder. Een sterke leerling krijgt niet vanzelf
3 munten per antwoord. Geen bonus koppelen aan een absoluut schoolniveau en
geen algoritme in het huis toevoegen dat zelf “moeilijke” opgaven uitkiest.
Hints verlagen de bestaande antwoordbeloning niet; betere tweede pogingen
blijven buiten de eerste-antwoordenbeloning zoals nu.

Onder-niveau-herhaling krijgt geen permanente extra, geen nieuwe XP en geen
nieuw licht bewijs. Zelfgekozen makkelijke herhaling kan daardoor niet alle
nieuwe verzamelrechten kopen. Tegelijk blijven de bestaande gewone munten
voor zulke antwoorden behouden. Een foutloze onder-niveau-reeks geeft nog
steeds 20 munten; dat kan meer zijn dan de 19,00 van het hulp-profiel bij M2.
**De financiële prikkel verdwijnt dus niet volledig.** De rem zit in geschikte
XP en onafhankelijke breedte, niet in een stil verlaagde beloning. Wie een
volledig muntneutraal verschil wil, moet later een andere beloningsopdracht
geven; dat hoort niet ongemerkt bij deze ontwerpfase.

De eerste acht verzamellevels vragen geen zelfstandigheidsbewijs. De hele
basisbouwroute blijft ook daarna via geschikte oefenreeksen toegankelijk.
Hulpgebruik mag zo niet alle grote bouwmogelijkheden afsluiten. De latere
bonus-/verzamelinhoud vraagt wel een beperkt zelfstandig resultaat op vier
verschillende vaardigheden. Beoordeel in de klas of vier per vaardigheid
haalbaar is; laat de enginebeoordeling intact en geef geen automatische
bewijsclaims na een aantal weken of een aantal gemaakte opgaven.

## 4. Exacte verzamelsets en eigendom

[Alle set-ID's, artikel-ID's, prijzen en albumlevels](rekenhuis-fase5f/sets.md)
zitten als uitvoerbare onderzoeksdefinities in `ontwerp.mjs`.

| Set | Exacte artikelen, ieder éénmaal |
| --- | --- |
| Leeshoek | Bureaustoel, staande lamp, boekenkast, bijzettafel, geweven vloerkleed |
| Slaapkamer | Houten bed, plant, botanische wanddecoratie, boekenkast, geweven vloerkleed |
| Gaminghoek | Gamingbureau, gamingstoel, gaming-pc, meerdere monitoren, headsethouder |
| Woonhoek | Zachte bank, bijzettafel, geweven vloerkleed, staande lamp, botanische wanddecoratie |
| Gamingstudio | Gamingkast, LED-verlichting, simracecockpit, gamingbank, e-sports-wanddecoratie |
| Basistuin | Boom, struik, bloemenperk, tuinbank, tuinpad |
| Terras | Tuintafel, parasol, ligstoel, buitenverlichting, hek |
| Buitenspelen | Schommel, trampoline, moestuin |
| Watertuin | Vijver, fontein, tuinhuisje |
| Muziekkamer | 5E-muziekmeubel, vleugelpiano, leesfauteuil, lage vitrinekast |

Een set wordt toegekend als het albumrecht beschikbaar is én ieder artikel
werkelijk in de eigen inventaris staat. Alleen “betaalbaar” of zichtbaar in
een geleende voorbeeldkamer telt niet. Alle kaarten mogen eerder als preview
in het album staan. Zijn de spullen al compleet maar ontbreekt het albumrecht,
toon **“Alle artikelen in bezit; bonus vanaf verzamellevel X”**. Dit ontwerp
stelt de bonus dus soms later beschikbaar dan de spullen; toets of dat bij
leerlingen begrijpelijk blijft. Bij oude saves geldt de erkenningsregel hieronder.

Duplicaten zijn toegestaan maar geven geen extra setbonus. Hetzelfde
exemplaar mag in verschillende sets meetellen: een echte boekenkast kan bij
leeshoek én slaapkamer horen. Geen verplichte tweede aankoop of fysieke
plaatsing in twee kamers. Kamerstijl, afwerking en vier aanzichten veranderen
het catalogus-ID niet. Overlap maakt vroege sets goedkoop: de drie Cozy-sets
vragen samen 78 verschillende muntkosten, geen som van drie bundelprijzen.
Hun albumrechten voorkomen drie onmiddellijke startbonussen bij nieuwe profielen.

Opbergen, draaien, verplaatsen, een andere kamer of stijl kiezen en het
wissen van een voorbeeldindeling trekken een verdiende bonus nooit in.
Er is nu geen verkoop; als die later afzonderlijk wordt ontworpen, blijft
een eenmaal toegekende setclaim staan. Verkopen en terugkopen mag geen nieuwe
claim maken. **Bonusrechten worden permanent opgeslagen, niet telkens opnieuw
uit de huidige kamer afgeleid.**

## 5. Drie permanente bonusmodellen en vier plafonds

Hier zijn A/B/C **bonusmodellen**; prijsvarianten A/B/C zijn een andere as.
Alle getallen zijn onderzoekshypothesen, geen nieuwe spelregels.

| Bonusmodel | Definitie na n sets | Na 4 sets | Na alle 10 sets zonder plafond |
| --- | --- | --- | --- |
| A additief | `1 + 0,15n` | ×1,60 | ×2,50 |
| B multiplicatief | `1,15^n` | ×1,7490 | ×4,0455 |
| C afnemend progressief | Eerste 4 +0,15; volgende 4 +0,075; daarna +0,05 | ×1,60 | ×2,00 |

Alle drie zijn doorgerekend met maximum 2, maximum 3, maximum 5 en zonder
maximum. [Volledige factortabel](rekenhuis-fase5f/multipliers.md).
Bij tien bestaande sets bereikt A het ×2-plafond bij set 7, B bij set 5;
B bereikt ×3 bij set 8. A bereikt ×3/×5 niet; B bereikt ×5 niet. C bereikt
×2 precies bij set 10, en ×3/×5 niet. “Maximum niet bereikt” kan dus betekenen
**onbereikbaar met deze tien sets**, niet alleen dat de leerling nog niet genoeg
weken heeft geoefend. De onbegrensde modellen hebben geen eindplafond.

Bij toekomstige uitbreiding naar veertig hypothetische sets zou A ×7,
B ongeveer ×267,86 en C zonder plafond ×3,5 geven. Dat is een stresstest van
de formule, **geen veertig ontworpen sets** of simulatie van hun beschikbaarheid.
B-groei is exponentieel in het aantal sets, niet vanzelf exponentieel in
kalenderweken: betaalbaarheid, levelrechten, leerbewijzen en eindige inhoud
begrenzen de daadwerkelijke trajecten.

C laat iedere van de tien echte sets nog iets bijdragen en vermijdt de
sprong waarbij de vijfde goedkope set al het eindplafond bereikt. Bij latere
sets moet hun beloning opnieuw worden ontworpen binnen het plafond; geen
automatische verhoging van het plafond omdat de catalogus groeit.

### Grondslag en tijdelijke boosters

Voorkeur: gewone goede passende/hogere antwoordbasis `E`, onder-basis `U`,
permanente factor `M`, tijdelijke factor `T`, bestaande bonussen `B`.

`betaling = U + E + floor((E × (M−1)) + bewaarde fractie) + E × (T−1) + B`

De fractie wordt exact in 1/10000 munt meegenomen naar de volgende reeks;
zie §9. Geen permanente extra over onder-niveau-antwoorden, reeksbonus,
beheersingsbonus of tijdelijke extra. Het geldige tijdelijke verbruik en de
prijzen 12/24 veranderen niet. Een set die na de reeks wordt gekocht,
verhoogt pas de **volgende** reeks. Er is geen terugwerkende herberekening.

Voor tien goede passende antwoorden bij M2 en tijdelijke ×3:
**20 basis + 20 permanent + 40 tijdelijk + 10 reeks = 90 bruto**, geen ×6.
Een gekochte ×3 kost 24, netto 66. Bij een eerste beheersing komt precies 20
extra, geen 40. Bij alle antwoorden fout is de gewone +5 nog steeds geldig;
de huidige geschikte tijdelijke booster kan daarbij verbruikt worden.

Gemiddeld zonder beheersing/booster geeft M2 **35,28/reeks** in plaats van
20,28; hulp 19,00 in plaats van 13,00; sterk 42,74 in plaats van 24,74.
Alleen antwoordmunten vermenigvuldigen verhoogt daardoor de totale opbrengst
minder dan de factor op het etiket. De gekozen uitsluiting van onder-niveau
voorkomt een extra setbeloning voor makkelijke herhaling; zij verlaagt de
bestaande onder-niveau-beloning niet.

[Grondslagvergelijking](rekenhuis-fase5f/bonusgrondslag.md) rekent ook alle
antwoordmunten, reeksbonussen, beheersing en volledig samengestelde boosters
door. [Boostertrajecten](rekenhuis-fase5f/boosters.md) kopen telkens werkelijk
vooraf een booster als daar geld voor is. Samengesteld stapelen versnelt de
sterke profielen extra en maakt verliesgevende keuzes voor hulp minder
zichtbaar. Onafhankelijke extra's houden het tijdelijke rendement zoals het nu
is: netto extra ×2 `E−12`, ×3 `2E−24`. Hulp heeft gemiddeld E 6 en verliest
daarbij respectievelijk 6/12 per gekocht gebruik. Boosters zijn daarom geen
vereiste route naar dure bouwdoelen.

## 6. Simulatiemethode, circulaire aankopen en leerhypothesen

De hoofdmatrix bevat **1296** trajecten: drie bonusmodellen × vier plafonds ×
drie bouwprijslijsten × drie antwoordprofielen × vier frequenties × drie
kooppaden. Ieder traject loopt minstens **52 actieve weken**; aankoop- en
levelmomenten worden daarna tot maximaal 520 weken gevolgd. Niet bereikt is
geen belofte dat iets nooit kan, behalve de expliciet onbereikbare plafonds.
Daarnaast: 432 referenties,36 levelmodelproeven,4 nul-groeiproeven,36
boosterproeven en **1152** gezaaide antwoordtrajecten van 52 weken.

| Antwoordprofiel | Kans goed / onder-passend aanbod | Basis zonder nieuwe beheersing | Extern aangenomen zelfstandigheid / beheersing |
| --- | --- | --- | --- |
| Veel hulp | 50%;4 onder,6 passend | 13,0049/reeks;6 passende antwoordmunten | Eén verschillend licht bewijs per 12 actieve weken; geen nieuwe beheersingen |
| Gemiddeld | 75%;alle 10 passend | 20,2816/reeks;15 passende antwoordmunten | Eén verschillend bewijs en beheersing per 8 actieve weken |
| Sterk | 90%;alle 10 passend | 24,7434/reeks;18 passende antwoordmunten | Licht bewijs per 5 weken, beheersing per 4; dezelfde vaardigheden, dus niet optellen |

Ieder profiel rekent afzonderlijk met **3, 5, 10 en 21 reeksen/week**;21 betekent
bijvoorbeeld drie per dag en is een stressprofiel, geen norm voor kinderen.
Kans op goed blijft constant om volume en de bonusregel te isoleren.
Variantie, leren, vermoeidheid en hints verlopen in werkelijkheid anders.

De leerschema's zijn **aannames van buiten het muntmodel**, geen meetgegevens
en geen voorspelling uit het aantal sommen. Ze worden nooit als regel in de
app ingevoerd. Er is **geen kalenderwachttijd** voor een bewijs: een leerling
kan het in twee echte sessies al tonen. Bij snelle oefenfrequenties bepalen de
hier veronderstelde leerweken soms de voltooiingsdatum. De nul-groeiproef laat
zien wat zonder enig nieuw bewijs gebeurt; de uitsluitend-beheersingsproef
laat het uitsluitingsrisico zien. Echte leerbewijssnelheid moet later in de
klas worden vastgesteld. De 28 bestaande vaardigheden vormen het maximum
voor de hier aangenomen eenmalige beheersingen (+20 elk).

Hoofduitkomsten gebruiken verwachte antwoordinkomsten als continue
rekenwaarde; aankopen gebeuren uitsluitend na hele afgeronde reeksen zodra
het verwachte saldo de prijs dekt. Dat is geen exacte gemiddelde aankoopdatum
van een willekeurig kind en geen fractioneel saldo in de productieapp.
De afzonderlijke gezaaide proef genereert werkelijke goed/foutpatronen,
gehele uitbetalingen en fractieoverdracht met 32 herhaalbare seeds per geval.
Kwantielen zijn gevoeligheidsuitkomsten, geen representatieve klassenmeting.

De volgorde in iedere reeks is strikt: tijdelijke booster betalen indien
gekozen en betaalbaar → met de **al bestaande** factor antwoorden belonen →
nieuw leerfeit/XP verwerken → beschikbare rechten vaststellen → artikelen of
bouw werkelijk betalen → complete toegankelijke sets éénmaal erkennen → factor
voor de volgende reeks bepalen. Saldo wordt steeds gecontroleerd tegen
`25 + earned − spent`. Geen voorfinanciering, geen bonus voor een set die
nog alleen gewenst is, en geen simulatiedoel dat zijn eigen aankoop betaalt.

### Drie expliciete kooppaden

- **Album:** koop alleen artikelen, eerst onderdelen van de goedkoopste volledig
  ontgrendelde afmaakbare set, daarna de goedkoopste losse keuze. Geen gebouwen.
- **Bouw:** leeshoek 33, kleine kamer, volledige sportgrond en volledig voetbal;
  daarna andere artikelen. Tijdens lang sparen wordt nauwelijks verzameld.
- **Mix:** dezelfde bouwroute, maar tijdens bouwen hoogstens 25% van werkelijk
  verdiende inkomsten plus start 25 aan artikelen; na voetbal vervalt dat budget.
  Dit zijn alleen administratieve keuzes in het onderzoeksmodel, geen nieuwe
  geldpotten, automatische aankopen of verplicht budget in de leerlingapp.

Na de 46 artikelen koopt bouw/mix ook één grote kamer, verdieping, extra
tuinkavel en de overige vijf sportprojecten. **“Hele catalogus” betekent één
exemplaar van elk van 36 of 46 artikelen**, in bezit, niet allemaal geplaatst.
**“Alle inhoud éénmaal”** omvat daarnaast kleine én grote kamer, verdieping,
een extra tuin- en sportkavel en alle zes sportprojecten. Geen eindige
“volledige” verzameling van boosters of onbeperkte herhaalaankopen verondersteld.
Eén vrije 24 × 24-sportkavel biedt geometrisch ruimte voor alle zes eindfootprints;
de onderzoekscontrole heeft alle zes tegelijk met de huidige `fitsOutdoor`-functie
op één kavel passend bevonden. Dit bewijst ruimte voor de eindfootprints, geen
automatisch ingerichte wereld. Het economische model is geen volledige
plaatsingssimulator.

## 7. Uitkomsten over 52 weken en daarna

Alle combinaties: [CSV](rekenhuis-fase5f/simulaties.csv) en
[JSON](rekenhuis-fase5f/resultaten.json). Zie ook
[voorkeursmodel per profiel/frequentie](rekenhuis-fase5f/voorkeursmodel.md) en
[eerste level-/setmomenten](rekenhuis-fase5f/tijdlijnen.md). Alle drie
kamertypen, beide kavels en de start-/eindfasen van alle zes sportprojecten
hebben bovendien een [afzonderlijke tijdtabel](rekenhuis-fase5f/bouwmomenten.md)
en [CSV](rekenhuis-fase5f/bouwmomenten.csv). Dat zijn betaalde momenten op het
beschreven kooppad, geen universele vroegste aankoopdata.

### C-bonus max 2, mixpad, vijf reeksen/week

| Prijslijst | Profiel | Level/setaantal na 52 wk | Kamer wk | Voetbal af wk | Alle46 wk | ×2 wk |
| --- | --- | --- | --- | --- | --- | --- |
| A/E1 | Hulp | 19 / 6 | 13,6 | 82,2 | 110,8 | 105 |
| A/E1 | Gemiddeld | 20 / 9 | 8,2 | 46 | 61,4 | 58,2 |
| A/E1 | Sterk | 20 / 10 | 6,8 | 37,2 | 49,6 | 47 |
| B/E2 | Hulp | 19 / 6 | 10,6 | 75,8 | 105,4 | 99,6 |
| B/E2 | Gemiddeld | 20 / 9 | 6,6 | 42,6 | 58,4 | 55,4 |
| B/E2 | Sterk | 20 / 10 | 5,4 | 33,6 | 47,2 | 44,6 |
| C/E3 | Hulp | 19 / 8 | 7,6 | 43,4 | 81,4 | 75,6 |
| C/E3 | Gemiddeld | 20 / 10 | 4,8 | 23,2 | 45,6 | 42,4 |
| C/E3 | Sterk | 20 / 10 | 3,8 | 19,4 | 36,6 | 34,2 |

In E3 bij drie/vijf/tien/21 reeksen/week bereikt gemiddeld het volledige
voetbalveld rond **39,3/23,2/11,8/5,9 weken** en alle artikelen rond
**74/45,6/32/32**. De gelijke 32 bij hoge frequenties komt uit de veronderstelde
vier leerbewijzen per acht weken, niet uit een wachttimer in het ontwerp.
Hulp bij drie reeksen bereikt na 52 weken level 15 en zes sets; sport komt
later. Een hoger level is dus nadrukkelijk niet hetzelfde als alles bezitten.

### Bonusmodellen bij dezelfde E3-prijzen, gemiddeld vijf/week, mixpad

| Bonusmodel / plafond | M na tien sets | Voetbal wk | Alle46 wk | Alle inhoud éénmaal wk |
| --- | --- | --- | --- | --- |
| A max 2 | 2 | 22,6 | 44,2 | 91,6 |
| A vrij (ook max 3/max 5) | 2,5 | 22,6 | 42,4 | 81,6 |
| B max 2 | 2 | 22,2 | 43,6 | 90,8 |
| B max 3 | 3 | 21,4 | 38 | 71,4 |
| B vrij (ook max 5) | 4,0455 | 21,4 | 37 | 62,6 |
| C max 2 | 2 | 23,2 | 45,6 | 93 |

De verschillen zijn op de eerste bouwstappen klein: er zijn dan nog weinig
sets. Het grote verschil ontstaat later. C bewaart een duidelijk langere
spaartijd voor de rest van het huis en de sportwereld zonder ×2 pas bij een
onbereikbaar aantal nieuwe sets te beloven.

### Zelfversterking en betekenisvolle einddoelen

[Zelfversterkingscontrole](rekenhuis-fase5f/zelfversterking.md) vergelijkt
hetzelfde level-/leer-/koopmodel met en zonder permanente uitbetaling.
Daarmee is zichtbaar hoeveel sneller bonusgeld volgende sets koopt, los
van het toevoegen van levels. Caps zetten een einde aan die financiële
terugkoppeling, maar niet aan het verzamelen of verbouwen.

[Einddoelen vanaf nul saldo](rekenhuis-fase5f/einddoelen.md): bij M2 kost
een gemiddelde herhaalde C-kamer 400 nog 12 reeksen, een tuinhuisje 750 nog 22,
C-voetbal 1500 nog 43 en C-zwembad 2500 nog 71. Bij vijf/week zijn dat 2,4/4,4/8,6/
14,2 weken. Dit zijn losse doelen na ontgrendeling en zonder nieuwe grond,
geen opnieuw uitgegeven start 25. Zelfs een foutloos passend profiel verdient
bij M2 zonder tijdelijke booster 50/reeks: C-zwembad blijft 50 reeksen.

Natuurlijk kan een leerling die al een groot saldo heeft opgespaard meteen
iets kopen. Het ontwerp garandeert geen wachttijd per aankoop en hoort geen
kunstmatige bouwtimer toe te voegen. Bij 21 reeksen/week kan veel inhoud binnen
één jaar op zijn; een eindige catalogus kan niet onbeperkt nieuwe doelen
bieden. Herhaalde kamers, tuinen en projecten blijven bestaand bouwmateriaal;
nieuwe inhoud en decoratieve setbeloningen vragen later een aparte scope.

![Muntengroei over 52 actieve weken](rekenhuis-fase5f/muntengroei.svg)

Dit is **totaal verdiend**, niet het resterende saldo. De E1-referentie heeft
geen nieuwe levels of setbonus; A/B/C hebben het voorgestelde levelpad. De
rechtstreekse financiële feedbackcontrole gebruikt wél gelijke levelregels.

![Bouwvoortgang bij verschillende frequenties](rekenhuis-fase5f/bouwvoortgang.svg)

De vier stappen zijn kamer af, grond betaald, eerste voetbalgrondwerk en voetbal af;
de lijn toont de hele-route-mijlpalen, niet de nog niet gebouwde kleine5E-
beeldstappen. [Stochastische52-weekproef](rekenhuis-fase5f/stochastisch.md)
toont spreiding en aantallen afgeronde doelen in 32 trajecten per geval.

### Vergelijking met5D en 5E

De [referentietabel](rekenhuis-fase5f/baselines.md) bewaart zowel36 oude als46
5E-artikelen. A/B/C en E1/E2/E3 hebben per overeenkomstige variant **identieke
bouwtotalen**; E verandert de koopmomenten en voegt tien interieurkeuzes toe.
De hoofdbouwproef betaalt voor een hele kavel en bestaande grove sportfasen:
kleinere E-stappen kunnen eerder iets zichtbaars opleveren, maar veranderen
de datum van hetzelfde volledig betaalde eindproject niet.

De historische5D-route koopt Cozy 90 + tuin 195 vóór kamer, grond en voetbal.
Die blijft gemiddeld bij vijf/week zonder beheersingen/boosters exact
**55/50/28,8 weken** voor A/B/C. De5F-mixroute begint met leeshoek 33 en
verzamelt onderweg extra artikelen: haar23,2 weken is daarom **geen zuivere
5F-winst ten opzichte van 28,8**. Vergelijk voor causaliteit gelijke
kooppaden in de referentietabel en in de feedbackcontrole. De oorspronkelijke
scripts blijven ongewijzigd en zijn opnieuw gecontroleerd.

## 8. Interface en afzonderlijke beeldopdracht

Open [het lokale prototype](rekenhuis-fase5f/prototype.html) via een HTTP-server
in de repositoryroot:

```sh
python3 -m http.server 8000 --directory .
# http://localhost:8000/overdracht/rekenhuis-fase5f/prototype.html
```

Drie verzonnen voorbeelden tonen een eerste set, een level dat op een
leerbewijs wacht, en het eindlevel. Geen leerlingdossiers: de pagina leest of
schrijft geen localStorage en koopt niets. Filter, voorbeeld- en boosterkeuze
wijzigen alleen het voorbeeld. Geen productie-interface gewijzigd.

| Schermdeel | Concreet gedrag na latere implementatie |
| --- | --- |
| Levelbalk | “Level 11 van 20 — 1200 punten; volgend level 1056, nog één andere vaardigheid zelfstandig laten lukken”. Volle XP verbergt het ontbrekende bewijs niet |
| Volgende beloning | Eén gegroepeerde vooruitblik; de bouwfasen van één project niet als meerdere nieuwe producten presenteren |
| Winkel | Naam/prijs zichtbaar bij vergrendeling, “Vanaf level X” plus reden. Bezit blijft bruikbaar. Filters Beschikbaar/Vergrendeld/In bezit; betaalbaarheid apart van beschikbaarheid |
| Verzamelalbum | Ieder artikel afvinken op eigen bezit; geen koopbundel. Ontbrekend, compleet maar albumrecht later, of “Bonus blijvend verdiend” |
| Bonussen | Verdiende setnamen, bijdragen en totaal ×1,xx met plafond; claim blijft na opbergen of latere verkoop |
| Boosteruitleg | Voorbeeld met basis, permanent extra, tijdelijk extra en gewone reeksbonus; bruto en eventuele koopprijs onderscheiden |
| Spaardoel | Saldo en ontbrekend bedrag, geen automatische reservering of aankoop |

Lichte Oefenlab-panelen, bestaande fonts/variabelen/vakkleur, 17px-tekst,
44px-bediening, 3px-focus en tekst naast kleur. Geen donkere modus,
verkoopdruk, countdown of decoratieve animatie. Het prototype hergebruikt
bestaande catalogusbeelden als voorbeelden. De5E-artikelen tonen tijdelijk
“Illustratie volgt”; dat is geen afgeronde Rekenhuis-illustratie.

[Telefoon](rekenhuis-fase5f/prototype-390.png),
[tablet](rekenhuis-fase5f/prototype-768.png),
[desktop](rekenhuis-fase5f/prototype-1280.png).
Chromium-layoutvoorbeelden, geen echte tablet- of schermlezertest.

Voor latere beelden blijft [de beeldstandaard](REKENHUIS-VISUELE-STANDAARD.md)
leidend: 2:1-projectie, echte kwartslagen, vaste vloerankers, linksbovenlicht,
rijke materialen, fris groen en gelaagde schaduw. Eerst een afzonderlijke
proef van één albumkaart, één level-/bonusicoonfamilie en één in de echte
wereld geplaatste 5E-set. Lever gelijke schaal, winkelbeeld en 390/768/1280,
bronregistratie, bytes en renderkosten. Geen willekeurige nieuwe internetstijl.
Pas na beoordeling bredere illustraties uitwerken. Akkoord op rekenen is geen
automatisch akkoord op alle nieuwe beelden.

## 9. Opslag, migratie en veilige bonusclaims

Dit is een **technisch ontwerp**, geen werkende migratie. Eerst de bestaande
migraties 1→2→3→4 en validatie uitvoeren. Bij gezamenlijke E/F-uitvoering kan
één expliciete 4→5-migratie beide veldgroepen toevoegen. Als E zelfstandig
schema 5 gebruikt, krijgt F een volgende versie. Geen twee onverenigbare
schema 5's. Sleutel `rekenhuis_v1`, huidige lock en financiële velden behouden.

Voorgestelde nieuwe gegevensgroep, conceptueel:

```text
progression:
  rulesVersion, legacyXpReceiptIds, xpHighWater, levelHighWater
  unlockedRights, legacyRights
  skillProofs[skillId]: evidenceKind, answerIds, questionIds, sessionIds, variants
  setAwards[setId@definitionVersion]: awardId, acquisitionOrder, evidenceIds
  permanentRemainder: integer 0..9999
```

Bewaar geen vrije multiplier zoals “×99”: leid de factor af uit unieke
rechtmatige claims met regelversie. Oude setdefinities blijven geldig bij
catalogusgroei; geen nieuw verplicht item toevoegen aan een al verdiende set.
Historische rechten mogen geldig blijven zonder huidig bezit van elk onderdeel.

### Oud bezit en terugwerkende erkenning

- Geen nieuwe prijs voor bestaande kamers, kavels of betaalde sportfasen;
  historische bonnen en geometrie exact behouden volgens 5E.
- Geef geldige oude profielen blijvende **legacyrechten op de 60 al beschikbare
  rechten**: 36 artikelen, 5 huis-/grondrechten en 19 sportfasen. Ook een nog
  niet gekochte bestaande mogelijkheid verdwijnt zo niet achter een level.
  Nieuwe profielen volgen het nieuwe levelpad.
- Erken complete bestaande sets éénmaal op gevalideerd eigen bezit. Bij oude
  profielen geldt voor de negen bestaande-artikelsets geen uitgestelde
  albumdrempel. Geen geleende voorbeelden of wenslijstjes laten meetellen.
- Een complete Cozy-collectie geeft drie claims, in C ×1,45; alle 36 oude
  artikelen geven negen claims, ×1,95. Muziekkamer vraagt vier werkelijk
  gekochte 5E-artikelen. Geen retroactieve muntuitkering: hogere factor alleen
  voor volgende nieuwe reeksen.
- Start-/verdiende/uitgegeven munten, bonnen, lopende boosters, voorraad,
  instanties, plaatsing, stijl en camera's behouden. Geen verzonnen
  antwoordgeschiedenis voor lichte bewijzen; bestaande beheersingsfeiten tellen wel.

Oude verzamelaars en nieuwe profielen beginnen daardoor verschillend; dat is
bewuste erkenning van bestaand bezit en eerder vrije rechten. Toon beide
situaties in een uitrolproef. Huidige inventaris heeft niet per meubel een
historische koopbon: accepteer wat geldige oude opslag als bezit erkent en
verzin geen strengere bewijsvoorwaarde achteraf. Lokale JSON wordt hiermee
niet fraudebestendig.

### XP en bestaande informatieve bouwlevels

Oude bonnen bewaren `answers`, maar niet alle oorspronkelijke relaties of
hintdetails. Eenmalig legacy-XP: `answers + completion + perfect` van
historisch afgeronde reeksen, zonder `extra` of `mastery`. Bewaar gedekte
sessie-/bon-ID's om een tweede baseline bij import te voorkomen. Onder-niveau-
delen zijn oud niet terug te halen: expliciet compatibiliteitsverschil,
geen wijziging van nieuwe XP-regels. Oude abortbetalingen behouden geld maar
krijgen geen baseline-XP als hun afrondingsbonus ontbreekt.

Oud **bouwlevel** en nieuw **verzamellevel** zijn verschillende schalen.
Bewaar/toon de oude maat apart, zeker boven 20. Noem een oud bouwlevel 40 niet
plots level 20 alsof voortgang is afgenomen. Nieuwe XP, levels en rechten
blijven hoogwaterwaarden. Uitgaven kunnen ze nooit verminderen.

### Exacte berekening en ontvangst

Nieuwe bonnen houden de huidige betekenis van `answers` en tijdelijke `extra`.
Onder een nieuwe regelversie toevoegen: `permanentExtra`, factor in
basispunten, snapshot van setclaims, XP en fractie vóór/na. Nieuw totaal:
`answers + extra + permanentExtra + completion + perfect + mastery`.
Oude bonnen houden hun oorspronkelijke velden/totaal. Herontvangst geeft de
oude bon terug, geen herberekening met nieuwe sets. Ook
`earnedCoins = som(receipt.total)` blijft geldig.

Gehele/BigInt-berekening voor E geschikte antwoordmunten:
`numerator = E × (bps−10000) + remainder`;
`permanentExtra = numerator div10000`, nieuwe rest `numerator mod10000`.
De rest is nog geen besteedbare munt en blijft profielgebonden bewaard.
Twintig ontvangsten van één geschikte antwoordmunt bij ×1,15 geven precies 3
extra munten, geen 20 keer nul of 20 keer één. Geen rente of afronding omhoog
per antwoord. Het saldo toont hele munten.

De **bestaande zelfde Web Lock** omvat: laatste save lezen → resultaat
valideren/ontdubbelen → oude factor vastleggen → betaling+rest+bon berekenen
→ XP/leerfeiten bijwerken → nieuwe sets bepalen → volledige kopie valideren
→ één JSON schrijven en teruglezen. Een aankoop erkent sets pas na echte
betaling en voorraadmutatie. Beide paden gebruiken unieke `setId@version`-
claims. Twee tabs of herhaald klikken kunnen geen tweede bonus geven.
Schrijf-/quota-/readbackfout: geen succes melden. Rest en factor staan samen
met de bon in één record. Behoud expected-tekstcontrole; oude tabbladen moeten
onbekend schema weigeren en herladen. Geen aparte lock alleen voor sets.

### Import, export en beschadigde opslag

Export bevat rechten, claims, bewijsverwijzingen, bonversies, hoogwaterwaarden
en rest. Geldige ontbrekende legacyvelden via migratie aanvullen; onbekende
of tegenstrijdige claims vóór vervanging weigeren. Geen stille reparatie die
bonussen wist. Bestaande opslag blijft staan; export-/herstelmelding zoals nu.
Zonder veilige opslag geen bevestigd succes op echte voortgang.

Oudere backup van **hetzelfde profiel**: unie van lokale reeds erkende claims,
leerbewijzen en rechten op stabiele ID's; beloningshistorie groeit zoals 5A.
XP per sessie eenmaal tellen, nooit twee XP-totalen blind optellen. Hoogwater
is het maximum van rechtmatig bereikte waarden; factor volgt unieke claims.
Geen tweede legacybaseline omdat een oude backup de marker nog mist.

**Afrondingsresten niet optellen of het maximum nemen.** Bij een bekende
oudere backup de lokale laatste rechtmatige rest behouden; bij langere
inkomende geschiedenis de inkomende rest, na controle op dezelfde bonketen.
Bij uiteenlopende geschiedenis of strijdige restketens import blokkeren en
export van beide versies/hersteladvies aanbieden. Vertakte restgeschiedenis
wordt niet automatisch gecombineerd; daarvoor is een afzonderlijk herstelontwerp
nodig. Geen gratis munt uit twee 0,75-resten maken. Bonversies/fractievelden
moeten herkenning van een oudere of langere lineaire keten controleerbaar maken.

Een ander profiel niet stil met permanente claims vermengen. Toon dat andere
voortgang wordt gekozen en bied eerst export/annuleren. Wereld/inventaris
blijven volgens de bestaande importbetekenis uit het gekozen bestand komen;
geen conflicterende huizen automatisch samenvoegen. Waarschuw bij een oudere
wereld. Een behouden claim van hetzelfde profiel hoeft na zo'n herstel niet
opnieuw bewezen te worden met aanwezige meubels.

Op een leeg apparaat of na browserdata wissen kan een oude backup latere,
nergens bewaarde claims/fracties niet terughalen. Geen server of account
introduceren om dat te verhullen. Dit voorkomt ongelukkige herhaling/verlies,
geen cryptografische bescherming tegen het aanpassen van lokale JSON.

## 10. Implementatieplan — kleine afzonderlijk toetsbare fasen

Elke stap vraagt later scope-akkoord. Deze PR implementeert geen stap.
Geen workflows, gedeelde sitebestanden of referentielabs wijzigen.

| Stap | Afgebakende wijziging / bronnen | Afzonderlijke acceptatie |
| --- | --- | --- |
| 1 Definities | Nieuwe `progression-config.mjs`/`sets.mjs`: schalen, set-ID's,80 rechten, XP en grondslag vastzetten; nog geen UI | Unieke IDs en claims; alleen bestaande/5E-inhoud; bouwfasen als zodanig benoemd |
| 2 Erkenning | Setledger en oude voorraad eenmaal erkennen; `storage.mjs`/migratie; nog geen extra munten | Schema 1–4-fixtures behouden saldo/boosters/bezit/positie/bonnen; voorbeelden tellen niet; verplaatsen/opbergen behoudt claim |
| 3 XP/rechten | Nieuw `progression.mjs`, resultaatadapter en opslag | Uitgaven verlagen niets; alleen geschikte XP; hintmunten behouden; geen enginebeheersing terugschrijven; basisbouw zonder bewijs blijft bereikbaar |
| 4 Uitbetaling | C max 2, integer rest en snapshot; `rewards.mjs`, `transactions.mjs`, validator | Exacte totalen/rest; alle fout/foutloos/onder/hints; oude bon niet herrekenen; dubbele ontvangst/tabs/quota; boosterprijs/duur gelijk |
| 5 Winkel/album | `app`, `shop`, huis-/landgoed-UI, lokale CSS/HTML | Legacybezit/rechten bruikbaar; ontbrekende XP én bewijs duidelijk; toetsenbord/touch; geen automatische koop |
| 6 E-bouw | Alleen indien E goedgekeurd: kleine betaalde stappen aansluiten op huis/landgoed/bouwplaatsen/renderers | Alle oude delen betaald; geen dubbele stapbon; geometrie/overlap/deuren/trap geldig; level maakt betaald werk nooit onbruikbaar |
| 7 Import/herstel | `transactions`, `storage`, import-UI: unie van claims, XP per bon en restketen | Beide importvolgorden, oude/nieuwe mix, twee tabs, strijdige bon/rest geweigerd, ander profiel expliciet |
| 8 Beeld-/leerlingproef | Eén set/icoonfamilie en bestaande 5C-docentproef | Begrip van slot, bewijs, set en booster; bonus na opbergen; fysieke tablet/schermlezer; bron-/performanceverslag |

Na bronwijzigingen de bestaande `bouw-browser.py` gebruiken voor de `.js`-
spiegel; geen serverbouwstap of framework. Rekenlab `adaptive`, generatoren,
relaties en beheersingscriteria blijven onafhankelijk. Een nieuwe
Rekenhuis-interpretatie van resultaten mag alleen verzamelrechten geven,
geen leerfeiten in Rekenlab wijzigen.

Observeer anoniem: waarom blijft de XP-balk vol maar het level dicht;
begrijpt een leerling het lichte bewijs; voelt “spullen compleet, albumrecht
later” eerlijk; helpt verzamelen zonder boosters; blijven kamer en sport
naast het album aantrekkelijk? Bestaande docentnotities, geen tracking.
Bij onbegrip eerst interface/grenzen herzien, niet de multiplier verhogen.

## 11. Reproduceren, controles en beoordelingsscope

Onderzoeksbestanden in `bronnen/rekenhuis/voortgang/` worden niet door de app
geladen. `ontwerp.mjs` importeert huidige prijzen en definieert hypotheses;
`simuleer.mjs` maakt tabellen/grafieken/JSON/CSV/prototypegegevens.
`--check` schrijft niets en vergelijkt byte voor byte.
`controleer-prototype.cjs` test alleen het lokale voorbeeld.

```sh
node bronnen/rekenhuis/voortgang/simuleer.mjs
node bronnen/rekenhuis/voortgang/simuleer.mjs --check
node bronnen/rekenhuis/balans/simuleer.mjs --check
node bronnen/rekenhuis/balans/bouwvoortgang.mjs --check
python3 tools/controleer.py
python3 bronnen/rekenhuis/bouw-browser.py --check
node bronnen/rekenhuis/tests/model.test.mjs
node bronnen/rekenlab/tests/model.test.mjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/voortgang/controleer-prototype.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5c.cjs
python3 tools/browsertest.py
```

[Controleverslag](rekenhuis-fase5f/controles.md): daadwerkelijk uitgevoerde
checks en grenzen. Huidige regressietests bewijzen geen toekomstige migratie;
setmodelcontroles zijn geen productie-implementatie. Geen echte leerlingen,
fysieke apparaten, Firefox/Safari of schermlezers opnieuw getest.

Te beoordelen: twintig levels met onderscheid hele doelen/bouwdelen; hybride
basisbouwpad; lichte bewijsdefinitie; tien sets en albumrechten; C max 2 op
alleen geschikte antwoordbasis; onafhankelijk stapelen van boosters; erkenning
oude profielen; gezamenlijke schema-uitbreiding; E3-prijzen als aparte keuze;
daarna de afzonderlijke implementatiefasen. Geen uitvoerings-/releaseakkoord.
Niet automatisch samenvoegen of publiceren.
