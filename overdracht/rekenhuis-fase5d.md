# Rekenhuis fase 5D — spelbalans en voortgang

23 oktober 2026 · Werkkaart: **Voorstel klaar / ter controle**.
Branch `onderzoek/rekenhuis-fase5d`. Onderzoeksbasis: actuele main
[`5956f1498b06d20491337522319618f42c05beba`](https://github.com/jtreinders/Oefenlab/commit/5956f1498b06d20491337522319618f42c05beba).
Alleen onderzoek, berekeningen en documentatie. Geen wijziging in `site/`,
spelregels, generatoren, leerlingopslag of interface. Geen merge of publicatie.

## Advies voor de volgende bouwfase

**Behoud voorlopig de economie en toets eerst de overgang van inrichten naar bouwen met leerlingen.**
De eerste beloning komt snel genoeg: alle twintig interieurartikelen zijn
individueel al met het startsaldo te koop. De zwakke plek is de sprong naar
kamers en sportgrond, gevolgd door dure middenfasen. Een algemene verhoging
van inkomsten zou de toch al goedkope meubels nog sneller uitputten.

Werk na afzonderlijk akkoord scenario B uit als beperkte prijsproef voor de
eerste bouwstappen. B helpt de gemiddelde leerling aan een kleine kamer in
5,8 in plaats van 7,8 weken, maar lost langdurig sparen voor sport niet op.
Kies C alleen als een groter sportproject binnen een schoolhalfjaar het doel
is. Ook C is voor het hulp-profiel nog te traag: de volledige route vraagt
ongeveer 75 actieve oefenweken. Een ondersteuningsdoel van maximaal acht weken
voor de eerste kamer zou voor dat profiel een prijs van hoogstens ongeveer
337 munten vereisen, vóór andere uitgaven (25 + 8 × 39,01). Dit is een
ontwerpgrens, geen vierde scenario of uitvoeringsvoorstel.

## Bronnen en gecontroleerde werkelijkheid

Gelezen: `AGENTS.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`, Rekenhuis-overdrachten
fase 1, 2, 3, 4, 5A, 5B en 5C, de economische afspraken in
`REKENHUIS-VISUELE-STANDAARD.md`, Rekenlab-LEESMIJ en actuele bronmodules.
Leidend zijn `config.mjs`, `estate-config.mjs`, `rewards.mjs`, `boosters.mjs`,
`results.mjs`, `shop.mjs`, `storage.mjs`, `house.mjs`, `estate.mjs` en
Rekenlab `session.mjs`, `adaptive.mjs` en `skills.mjs` op bovenstaande main.
De main is met fetch en onafhankelijk via GitHub gecontroleerd. Conceptbeelden
bevatten andere tuinprijzen; die zijn niet gebruikt.

| Regel | Actueel gedrag |
| --- | --- |
| Start | 25 munten, lege eigen kamer 6 × 6, gratis tuin 24 × 24, één gratis ×2 |
| Goed onder / passend / boven niveau | 1 / 2 / 3 munten; fout 0 |
| Reeks | Alleen tien afgeronde eerste antwoorden: +5; tien goed nog +5 |
| Hint / verbetering | Hint verlaagt antwoordbeloning niet; achteraf verbeteren verandert eerste antwoord niet |
| Eerste beheersing | +20 eenmaal per vaardigheid; ook gebeurtenis-ID ontdubbeld |
| Afbreken / vrij proberen | Geen Rekenhuis-beloning; de oudere fase-1-tekst over abort-beloning is door 5A achterhaald |
| Bouwlevel | 1 + floor(verdiend / 800); informatief, geen aankoopblokkade; boosters tellen via verdiende munten mee |
| Kleine / grote kamer / verdieping | 800 / 1500 / 2000, direct gebouwd; geen betaalde tussenfasen |
| Buitengrond | Extra tuin- of sportkavel 1500; sportproject past uitsluitend op sportgrond |
| Grenzen | 8 verdiepingen, 12 kamers per verdieping, 16 kavels inclusief start, 40 sportprojecten, 1000 inventarisobjecten |

Een starttuin is dus gratis; een sportveld op die tuin bouwen kan niet.
Geen tijdslot, dagelijkse muntlimiet, rente, inkomsten uit gebouwen,
terugkerende onderhoudskosten of automatische verkoopopbrengst aangetroffen.
Geld is beschikbaar na bevestigde lokale ontvangst van het resultaat.

## Methode en expliciete aannames

Dit is een economisch scenario-onderzoek, geen meting aan leerlingen en geen
voorspelling van de adaptieve leerontwikkeling. De vijf profielen staan in
[de profielentabel](rekenhuis-fase5d/profielen.md).

- Veel hulp: kans op goed eerste antwoord 50%, vier onder-niveau- en zes
  passende opgaven per reeks, drie volledige reeksen per week, 20 minuten per reeks.
- Gemiddeld: 75% goed, alle tien passend, vijf reeksen per week, 12 minuten per reeks.
- Sterk: 90% goed, alle tien passend, vijf reeksen per week, 8 minuten per reeks.
- Dagelijks tien / dertig: gemiddeld antwoordprofiel, zeven dagen per week,
  één / drie reeksen per dag, respectievelijk 12 / 36 minuten per dag.
- De dagelijkse profielen hebben hetzelfde niveau, zodat het effect van volume
  apart zichtbaar is. De andere drie combineren niveau en oefenfrequentie.
  Voor een zuivere niveauvergelijking kan men munten/reeks met dezelfde
  frequentie vermenigvuldigen.
- Antwoorden zijn onafhankelijk met een vaste kans op correctheid. In de klas
  zijn fouten gecorreleerd; oefenen, adaptatie, vermoeidheid en vakanties
  veranderen de opbrengst. Geen boven-niveau-opgaven in de hoofdscenario's:
  `Practice.next()` kiest normaal het huidige tier of een lager ondersteuningstier.
  Een sterke leerling krijgt daardoor niet vanzelf 3 munten per goed antwoord.
- Geen boosters, geen nieuwe beheersingsfeiten en geen afgebroken reeksen in de
  hoofdtabel. Dat maakt blijvende voortgang zonder booster zichtbaar. Bij hulp
  mogen correcte antwoorden met hints meetellen; beheersing vraagt zelfstandig bewijs.
- Alle bedragen komen uit imports van de actuele configuratie. Het script
  rekent voor elk profiel alle 1024 goed/foutpatronen door met de echte
  `reward()` en controleert die tegen de verwachtingsformule.

Verwachting per reeks = p × (onder × 1 + passend × 2) + 5 + 5 × p^10.
Gemiddeld is dat 15 + 5 + 0,2816 = **20,2816** munten. Een foutloze passende
reeks geeft 30, maar is geen realistisch gemiddelde bij 75% goed. Voor het
hulp-profiel is het 8 + 5 + 0,0049 = **13,0049**; sterk **24,7434**.

Benodigde reeksen = ceil(max(0, kosten − 25) / verwachte munten per reeks).
Weken = reeksen / reeksen per week. Dit is het tijdstip waarop de **verwachte
muntengroei** de prijs bereikt, niet de exacte verwachte eerste aankoopdatum
van een willekeurige leerling. Opbrengsten blijven gehele munten; gemiddelden
mogen decimalen hebben. Weken zijn actieve oefenweken. Bij drie schooldagen
per week betekent 1,67 weken vijf oefenmomenten, geen kalenderbelofte.
Dagelijkse tien-sommenleerlingen bereiken een doel na precies zoveel dagen
als reeksen; bij dertig per dag na ceil(reeksen / 3) dagen.

De [gevoeligheidstabel](rekenhuis-fase5d/gevoeligheid.md) varieert correctheid
van 30% tot 100% bij hetzelfde passende aanbod. Wie slechts 80% van gestarte
reeksen afrondt, heeft bij gelijk aantal starts ongeveer 25% meer tijd nodig;
dit geldt bij gelijkblijvende antwoordverdeling. De genoemde minuten zijn
planningaannames inclusief feedback, geen gemeten reactietijden.

## Voortgang met de bestaande economie (A)

Losse spaardoelen gebruiken elk opnieuw de 25 startmunten; ze mogen niet bij
elkaar worden opgeteld. De doorgaande route hieronder besteedt het startsaldo
**één keer** en telt alle eerdere aankopen mee.

| Leerling | Munten/reeks | Munten/week | Eerste aankoop | Kleine kamer los | Ingerichte kamer | Tuin met vijf objecten | Voetbal + grond los |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Veel hulp | 13,00 | 39,01 | Direct | 60 reeksen / 20 wk | 5 / 1,67 wk | 14 / 4,67 wk | 345 / 115 wk |
| Gemiddeld | 20,28 | 101,41 | Direct | 39 / 7,8 wk | 4 / 0,8 wk | 9 / 1,8 wk | 221 / 44,2 wk |
| Sterk | 24,74 | 123,72 | Direct | 32 / 6,4 wk | 3 / 0,6 wk | 7 / 1,4 wk | 181 / 36,2 wk |
| Dagelijks 10 | 20,28 | 141,97 | Direct | 39 / 5,57 wk | 4 / 0,57 wk | 9 / 1,29 wk | 221 / 31,57 wk |
| Dagelijks 30 | 20,28 | 425,91 | Direct | 39 / 1,86 wk | 4 / 0,19 wk | 9 / 0,43 wk | 221 / 10,52 wk |

De eerste plant kost 4; ook de duurste interieurkeuze (simracecockpit, 24)
is direct mogelijk. Een volgende plant na uitputting van het saldo is na één
voltooide reeks betaalbaar, zelfs met nul goede antwoorden (+5).

**Aantrekkelijke kamer** is hier concreet: alle tien Cozy & Nature-artikelen,
samen 90 munten: stoel 5, bureau 12, plant 4, bed 15, boekenkast 9, lamp 6,
bank 18, kleed 7, bijzettafel 6, wanddecoratie 8. Het is een inhoudelijk
compleet pakket in de bestaande startkamer, geen aankoop van een extra kamer.
Ruimtelijk plaatsen blijft nodig; een prijsberekening garandeert geen fraaie
indeling. De tien gamingartikelen kosten samen 155: eveneens een kort doel.

**Tuin met meerdere objecten**: boom 80 + bloemen 20 + struik 25 + tuinbank 60
+ één pad 10 = 195 op de gratis starttuin. Dit is een basisinrichting, geen
volledig betegelde tuin. Een langer pad kost 10 per tegel. **Groter sportproject**:
het complete voetbalveld, 3000, plus één verplichte sportkavel, 1500.
Een zwembad inclusief grond kost 6500; het gemiddelde profiel bereikt dat
los na 320 reeksen / 64 weken.

| Doorgaande route A | Kosten cumulatief | Hulp | Gemiddeld | Sterk | Dagelijks 10 | Dagelijks 30 |
| --- | --- | --- | --- | --- | --- | --- |
| Kamer + tuin | 285 | 6,67 wk | 2,6 wk | 2,2 wk | 1,86 wk | 0,62 wk |
| Daarna kleine kamer | 1085 | 27,33 wk | 10,6 wk | 8,6 wk | 7,57 wk | 2,52 wk |
| Daarna sportgrond + voetbal | 5585 | 142,67 wk | 55 wk | 45 wk | 39,29 wk | 13,1 wk |

Alle exacte reeksaantallen en kosten staan in [voortgang](rekenhuis-fase5d/voortgang.md),
ook als [CSV](rekenhuis-fase5d/voortgang.csv) en [JSON](rekenhuis-fase5d/resultaten.json).
De route koopt de kamer vóór sport, maar kamer + tuin vóór uitbreiding is een
expliciete planningskeuze. Andere volgorden veranderen de tussenmomenten,
niet de totaalprijs. Geen aanvullende meubels voor de nieuwe kamer gerekend.

![Muntengroei over 52 actieve weken](rekenhuis-fase5d/muntengroei.svg)

Dit is startsaldo + verdiende munten **zonder uitgaven**, geen resterend saldo
van een ingerichte wereld. De snelle dagelijkse dertig-route vraagt veel tijd
(252 minuten per week); dat mag geen impliciete norm voor kinderen worden.

## Catalogus, prijsverdeling en bouwfasen

[Volledige catalogus](rekenhuis-fase5d/catalogus.md): ieder van de 36 artikelen,
twee boosters, drie huisuitbreidingen, kavel, zes projecten en niet beschikbare
gebiedstypen. Per regel staan prijs, categorie, beschikbaarheid en benodigde
reeksen voor hulp/gemiddeld/sterk. De catalogustabel rekent vanaf **nul saldo**
om de inspanning van iedere herhaalaankoop te tonen. Bij projecten bevat het
reeksaantal de sportgrond; de prijs is de projectsom zonder grond. Voor een
tweede project op dezelfde vrije sportkavel hoeft grond niet opnieuw gekocht.

| Segment (artikelen, zonder boosters/grond/projecten) | Aantal | Beoordeling |
| --- | --- | --- |
| Tot en met 25 munten | 23 | Alle 20 interieuritems + pad, bloemen, struik; zeer ruime startkeuze |
| 26–100 | 6 | Hek, lamp buiten, bank, moestuin, boom, tafel; enkele reeksen per aankoop |
| 101–300 | 4 | Parasol, ligstoel, schommel, trampoline; bruikbare tussendoelen |
| Boven 300 | 3 | Vijver, fontein, tuinhuisje; langduriger tuindoelen |

Er ontbreken dus geen goedkope doelen. Er is wel weinig keuze in middelgrote
**interieurdoelen**: na maximaal 24 per item volgt 800 voor een kamer.
Alle twintig interieuritems samen kosten slechts 245. Vanaf startsaldo kost
die hele collectie het gemiddelde profiel 11 reeksen (2,2 weken), terwijl
extra ruimte alleen 39 reeksen vraagt. Binnen enkele weken verschuift het
spel daardoor sterk naar herinrichten, herhaalaankopen en tuin/sparen.
Negen geregistreerde stijlen zijn nog geen uitgewerkte koopcollecties;
dierentuin, stadion, villa, helipad, kasteel en ruimtevaart zijn gereserveerd,
geen beschikbare einddoelen. Er zijn geen betaalde stijl-, vloer- of wandafwerkingen.

[Alle projectfasen per scenario](rekenhuis-fase5d/projectfasen.md) toont
faseprijs, cumulatieve prijs inclusief grond, reeksen en wachttijd vanaf nul.
De sportkavel zelf vraagt gemiddeld 74 reeksen vanaf nul, 14,8 weken.
Daarna vraagt de voetbalfase van 1800 nog 89 reeksen / 17,8 weken. Voor het
zwembad is de aanlegfase 2600: 129 reeksen / 25,8 weken. Gefaseerd bouwen
maakt voortgang zichtbaar, maar overbrugt zulke pauzes niet. De start van
voetbal (grond + eerste fase = 2100) vraagt vanaf startsaldo al 103 reeksen /
20,6 weken; volledige voltooiing komt pas veel later.

## Motivatie en eerlijkheid

**Startbeloningen:** ruim voldoende snel. Eén reeks met alles fout geeft al
5 en een passende foutloze reeks 30; met startsaldo 55 is een groot deel van
een interieurpakket direct betaalbaar. Wel komt de oefenbeloning pas na tien
opgaven; bij veel hulp kan twintig minuten zonder tussentijdse muntbetaling
lang zijn. Hints worden financieel niet bestraft; de afrondingsbonus helpt.
Een kleinere reeks zou didactiek, contract en interface raken en valt buiten
deze opdracht. Eerst met de bestaande 5C-docenttest observeren of tien haalbaar is.

**Moeilijkheid:** 1/2/3 beloont relatieve uitdaging. Het is niet gekoppeld aan
absolute schoolgroep of tier. Een beginner en gevorderde met alle opgaven
passend krijgen bij gelijke correctheid hetzelfde. Boven-niveau-antwoorden
worden passend hoger beloond, maar zijn geen structurele inkomstenbron in de
huidige normale sessieplanner. Bij acht passende goede antwoorden is de
beloning 21; bij acht boven-niveau goede antwoorden 29. Onder-niveau oefenen
met tien goed geeft 20; passend met gemiddeld 50% goed slechts circa 15.
Makkelijke herhaling kan daardoor financieel aantrekkelijk zijn. De engine
bepaalt de relatie vóór antwoorden; het spel verandert de generator niet.
Beloon groei daarom niet door simpelweg elk hoog absoluut tier duurder te maken.

**Beheersing:** +20 is circa één gemiddelde reeks. Eerlijk als eenmalige
waardering voor aantoonbaar zelfstandig en gevarieerd kunnen; niet als
structurele compensatie voor veel hulp. De engine vraagt tier ≥3, ten minste
12 recente geschikte antwoorden, ≥85% goed, ≥70% goed zonder hulp, meerdere
varianten en inhoudsdekking; de tafels hebben aanvullende controle. Alleen
zelfstandige variatie telt voor de dekking. Wie correct is met hulp kan wel
antwoordmunten verdienen maar later beheersing krijgen. Bestaande beheersing
opnieuw aantonen levert niet telkens +20. Er zijn nu 28 vaardigheden, dus
een nieuw profiel kan over die huidige set maximaal 560 aan zulke bonussen
krijgen. Dat is geen gegarandeerde of onmiddellijk beschikbare opbrengst.

[Beheersingsgevoeligheid](rekenhuis-fase5d/beheersing.md) rekent eenmalig
0/1/5/28 bonussen toe als optimistische korting: voetbal + grond vraagt
44,2 / 44 / 43,2 / 38,8 weken voor het gemiddelde profiel. De datum waarop
men ze werkelijk verdient wordt niet gesimuleerd; het basisscenario blijft
nul. De meest gunstige volledige bonus verkort lang sparen maar lost het
probleem niet op. Geen verdienmodel op oneindig herhaalde beheersing gebouwd.

**Boosters:** nuttig als optionele keuze, maar niet altijd voordelig. Noem E
de basisantwoordmunten van goede passende/hogere antwoorden in de reeks.
Gekocht ×2 geeft netto E − 12; ×3 geeft 2E − 24. Positief vanaf E > 12,
bij alleen passende antwoorden dus minstens zeven goed. Zes goed is quitte.
De prijs van ×3 schaalt evenredig met het extra rendement; geen korting.

| Profiel | Zonder booster | Gekocht ×2 netto per reeks | Gekocht ×3 netto per reeks |
| --- | --- | --- | --- |
| Veel hulp | 13,00 | 7,00 | 1,00 |
| Gemiddeld | 20,28 | 23,28 | 26,28 |
| Sterk | 24,74 | 30,74 | 36,74 |

Dit veronderstelt telkens kopen en activeren vóór elke geschikte reeks en
voldoende werkkapitaal; het is een langetermijnopbrengst, geen aanbeveling.
Bij alle fouten verlies je met gekocht ×3 netto 19 munten (5 − 24).
Bij tien goed boven niveau geeft gekocht ×3 100 − 24 = 76 netto versus 40
zonder booster. Bij tien goed passend is het 70 − 24 = 46 versus 30.
Bonussen worden niet vermenigvuldigd. De engine verbruikt een geschikte
booster ook als de passende/hogere antwoorden allemaal fout zijn.

De gratis ×2 geeft eenmalig gemiddeld 6 / 15 / 18 extra voor hulp/gemiddeld/sterk;
geen aftrek van een koopprijs. Bij het gemiddelde voetbaldoel verlaagt direct
inzetten het aantal reeksen van 221 naar 220. Structureel gekochte ×3 zou
het gemiddelde langetermijntempo met circa 30% verhogen, maar zwakke
leerlingen verliezen juist geld. Daardoor kunnen boosters het verschil
vergroten; ze zijn geen oplossing voor toegankelijk bouwen. De hoofdtabellen
bewijzen dat zonder booster voortgang mogelijk is, maar bij lage frequentie
te traag voor grote projecten binnen een schooljaar.

### Afzonderlijke controle van de boosterduur

`config.mjs`: beide `series:1`. `activate()` zet `remaining` op die waarde;
`boosterFor()` verbruikt uitsluitend een afgeronde reeks met minstens één
passende/hogere opgave. `reward()` vermindert na de betaling precies één en
verwijdert de actieve booster bij nul. Een volledig onder-niveau- of onafgemaakte
reeks verbruikt niet; tijd verstrijkt niet; bewaren/herladen verandert de duur niet.
Maximaal één actief. Dit stemt overeen met de **expliciete voorlopige invulling**
in fase-1-overdracht §Gegevensmodel en fase-2-overdracht §Munten, plus de
ontwerpcontrole `REKENHUIS-VISUELE-STANDAARD.md` §6. Ook de oorspronkelijke fase-1-code `4c8d1c2` is gecontroleerd: beide
boosters stonden daarin al op `series:1`. Geen gedocumenteerde
minutenafspraak of andere duur gevonden. Een eerder mondeling ontwerp buiten
de repository kan dit onderzoek niet bevestigen. **Geen duurwijziging voorgesteld
of uitgevoerd**; een latere andere duur vraagt expliciet akkoord en nieuwe
nettorendementsberekening. Van één naar meerdere reeksen verlengen tegen
dezelfde prijs zou de economie veel sterker veranderen dan alleen de naam suggereert.

## Drie concrete keuzescenario's (uitsluitend rekenmodellen)

Alle scenario's behouden startmunten, antwoord- en reeksbeloningen,
beheersingsbonus, boosterprijs/duur, generator en catalogusartikelen. Het script
past uitsluitend onderzoeksprijzen in het geheugen toe, nooit de spelconfiguratie.

| Onderdeel | A behouden | B beperkte versnelling | C grotere herverdeling |
| --- | --- | --- | --- |
| Kleine kamer | 800 | 600 | 400 |
| Grote kamer | 1500 | 1500 | 900 |
| Extra verdieping | 2000 | 2000 | 1200 |
| Extra tuin- of sportkavel | 1500 | 1200 | 750 |
| Alle sportfasen | Ongewijzigd | Ongewijzigd | Elke fase 50% van huidige prijs |
| Voetbal inclusief grond | 4500 | 4200 | 2250 |
| Zwembad inclusief grond | 6500 | 6200 | 3250 |
| Startinrichting / tuinpakket | 90 / 195 | 90 / 195 | 90 / 195 |

C-projectprijzen: basketbal 600 (125/350/125), voetbal 1500 (300/900/300),
tennis 1250 (250/750/250), zwembad 2500 (200/1300/700/300), skate 900
(150/550/200), tribune 375 (75/225/75). Alle fasen blijven zichtbaar en betaald.
Deze lagere prijzen zijn geen complete langetermijnoplossing: nieuwe inhoud
blijft later nodig, maar vereist een afzonderlijk ontwerp en akkoord.

| Profiel | Kleine kamer A / B / C (weken) | Voetbal + grond A / B / C (weken) | Doorgaande route A / B / C (weken) |
| --- | --- | --- | --- |
| Veel hulp | 20 / 15 / 9,67 | 115 / 107,33 / 57,33 | 142,67 / 130 / 74,67 |
| Gemiddeld | 7,8 / 5,8 / 3,8 | 44,2 / 41,2 / 22 | 55 / 50 / 28,8 |
| Sterk | 6,4 / 4,8 / 3,2 | 36,2 / 33,8 / 18 | 45 / 41 / 23,6 |
| Dagelijks 10 | 5,57 / 4,14 / 2,71 | 31,57 / 29,43 / 15,71 | 39,29 / 35,71 / 20,57 |
| Dagelijks 30 | 1,86 / 1,38 / 0,90 | 10,52 / 9,81 / 5,24 | 13,1 / 11,9 / 6,86 |

De eerste aankoop en beide inrichtingspakketten duren in B/C even lang als
in A. B betekent hier snellere **eerste bouwvoortgang**, niet meer startgeld.
Gemiddeld vraagt de ongewijzigde voetbalfase van 1800 in A/B nog steeds
17,8 weken; C reduceert die fase tot 900, 9 weken. C halveert dus een lange
wachttijd zonder hem weg te nemen. Dagelijks dertig bereikt de hele C-route
al na 144 reeksen (48 dagen); aanvullende ingerichte kamers en andere projecten
kunnen daarna doelen zijn. Geen belofte van blijvende nieuwigheid zonder nieuwe inhoud.

![Aankoopmogelijkheden A B C](rekenhuis-fase5d/aankoopmogelijkheden.svg)

De horizontale lijnen tonen de totale prijs van kamer + tuin + kleine kamer
+ grond + voetbal. De snijpunten zijn continu; de tabellen ronden naar hele
reeksen af. Iedere route heeft zijn eigen totaal, geen stapeling van drie routes.

A heeft geen migratierisico en is geschikt voor de eerste meting; risico is
lang uitstel na de eerste weken. B is beperkt, maar verlaagt ook elke latere
kleine kamer en elke kavel (geen nieuwe eenmalige korting gemodelleerd).
C geeft meer bouwruimte, maar versnelt inhoudsverbruik bij veel oefenen en
kan eerdere kopers benadelen. Er is geen terugbetaling of migratieregel gemaakt.
Historische aankoopbewijzen bewaren prijzen; een implementatie moet het
beleid voor bestaande leerlingen en oude saves afzonderlijk toetsen.

## Beslissingen die akkoord van JT vragen

1. Kies A, B of C en bepaal het gewenste tijdpad: hoeveel actieve weken mag
   een leerling met drie/vijf reeksen per week sparen voor een kamer en sport?
   B is het beperkte vervolgadvies; C alleen bij ambitie voor sneller sportbouwen.
2. Keur vóór uitvoering de exacte prijsregels en doelgroep van een proef goed,
   inclusief of herhaalaankopen dezelfde korting krijgen en hoe eerdere kopers
   worden behandeld. Betrokken productiebronnen zouden `config.mjs` en
   `estate-config.mjs` zijn, met distributie en gerichte aankoop-/importtests.
   Dat is vervolgwerk, geen onderdeel van deze PR.
3. Bevestig dat de huidige boosterduur één geschikte reeks blijft. Alleen als
   een oorspronkelijke afspraak buiten de repository anders luidt, die eerst
   vastleggen; duur of bescherming bij onrendabele reeksen apart laten goedkeuren.
4. Geef apart scope-akkoord voor eventueel nieuwe middelgrote interieurdoelen,
   kleinere zichtbare sporttussenstappen of communicatie over boosterrendement.
   Geen nieuwe inhoud, generatoraanpassing of UI-werk stilzwijgend inplannen.

Voor de volgende fase: laat de bestaande 5C-proef ook vastleggen welke aankoop
leerlingen kiezen, of zij hun ontbrekende bedrag begrijpen, hoeveel complete
reeksen zij vrijwillig doen en of een week zonder aankoop als te lang voelt.
Gebruik anonieme docentobservaties, geen tracking of nieuwe opslag. Een
proef met enkele leerlingen geeft richting, geen representatief bewijs.
Beoordeel na twee en vier actieve weken of inrichten nog motiveert en pas
nadien de goedgekeurde bouwprijzen toe. Release/merge blijft afzonderlijk akkoord.

## Reproduceren en oplevering

Vanuit de repositoryroot, alleen Node 20+ en Python; geen npm-installatie:

```sh
node bronnen/rekenhuis/balans/simuleer.mjs
node bronnen/rekenhuis/balans/simuleer.mjs --check
python3 tools/controleer.py
python3 bronnen/rekenhuis/bouw-browser.py --check
node bronnen/rekenhuis/tests/model.test.mjs
```

Het script genereert tien afgeleide bestanden in `overdracht/rekenhuis-fase5d/`.
`--check` vergelijkt byte voor byte en schrijft niets. Bij latere spelwijzigingen
kunnen nieuwe cijfers ontstaan; de basisvermelding moet dan bewust worden
bijgewerkt. Het script gebruikt geen leerlingopslag, tijdstempels, netwerk,
random UUID in uitvoer of toevalssteekproef. De interne `newGame()`-ID heeft
geen invloed op berekeningen. De bron van regels blijft het spel zelf.
SVG-grafieken zijn zelfstandige bestanden, zonder externe fonts of scripts.

Bestanden: dit rapport; `bronnen/rekenhuis/balans/simuleer.mjs`; gegenereerde
profielen, catalogus, projectfasen, gevoeligheid, beheersing, voortgang in
Markdown/CSV/JSON en twee SVG-grafieken. Uitgevoerde verificatie staat in
[het testverslag](rekenhuis-fase5d/controles.md). Er is geen productiepagina
gewijzigd; bestaande browserproeven zijn uitsluitend regressiecontrole,
geen nieuwe toets van de motivatie bij echte leerlingen.
