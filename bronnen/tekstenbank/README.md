# Oefenlab Tekstenbank Nederlands · voorselectie v1

Dit is een zelfstandige tekstenbank voor meerdere labs. De bank combineert authentieke bronnen, duidelijk gemarkeerde moderniseringen en aparte, originele oefenteksten. Bij een modernisering is de bijbehorende oorspronkelijke passage bewaard. Originele oefenteksten worden niet als brontekst gepresenteerd. Titels van fragmenten, onderwijslabels, motivatie en metadata zijn redactioneel toegevoegd. Onderzoekssuggesties staan los van de database.

## Werken in de repository

- `teksten.jsonl` is de centrale bron, één UTF-8 JSON-record per regel. `kandidaten.json` is alleen voor toekomstige verwerving en komt niet in de site-export.
- Bouw met `python3 bronnen/tekstenbank/bouw.py`. Controleer met hetzelfde commando plus `--check`. De statische export staat in `site/nederlands/tekstenbank/data/tekstenbank.json`. De scholierenpagina heeft geen serverlogica.
- Bewerk nooit alleen de export. Voeg bij een taalbewerking een aparte rij toe met `herkomst: bewerkt`, `variant_van` en `origineel_tekst`. Het origineel moet exact met de opgenomen passage overeenstemmen; spelling en zinsbouw wijzig je alleen in de bewerkte versie.
- IDs blijven vast. Meerdere fragmenten kunnen één brondocument delen. Koppel latere oefeningen via ID; verander bij tekstwijziging ook `tekst_sha256`. De controles valideren alle links naar originerijen, woordtelling, licentiemetadata en afbeeldingspaden.

## Rechten en naamsvermelding

Licenties gelden **per record**, niet voor de hele bundel. De rechtenbeoordeling is gebaseerd op het bronmateriaal voor deze Nederlandse collectie; controleer rechten opnieuw bij vertaling, nieuwe editie of nieuwe beelden.

- **CC0**: Rijksoverheid, gecontroleerd op de CC0-metadata van de betreffende pagina. Alleen geselecteerde hoofdtekst; geen foto's, video's, bijlagen of losse blokcitaten. Vermeld uit zorgvuldigheid steeds de bron. Presenteer de opname niet als instemming van de overheid met Oefenlab. [Copyright Rijksoverheid](https://www.rijksoverheid.nl/service/copyright)
- **CC BY-SA 4.0**: Wiki-fragmenten houden dezelfde licentie. Toon titel, bijdragers (via de bewerkingsgeschiedenis), permanente bronversie, licentie en de opgave van wijzigingen. Laat die velden bij export zichtbaar. De software en losstaande open teksten hoeven niet onder deze licentie te vallen enkel doordat ze samen in deze collectie staan. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.nl) · [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)
- **Publiek domein**: oorspronkelijke literaire tekst van lang overleden auteurs, of collectiestuk met rechtenvermelding op de objectpagina. Geen moderne inleiding, vertaling of afbeeldingen uit de boeken. Voor Kees de jongen en Afke’s tiental is alleen de oorspronkelijke tekst uit de diplomatische DBNL-weergave opgenomen; de auteursgegevens en verantwoording van de editie ondersteunen die beoordeling. De datum in de metadata is waar mogelijk het eerste publicatiejaar van het werk; oudere gebruikte edities kunnen daarvan afwijken. De Project Gutenberg-teksten bevatten geen PG-licentieblok, inleiding of logo. De korte teksten bij de affiches zijn transcripties van de uiting, geen kopie van museumteksten. [DBNL/KB](https://www.kb.nl/onderzoeken-vinden/datasets/dbnl-dataset) · [Public Domain Mark](https://creativecommons.org/publicdomain/mark/1.0/)
- **Buiten de bank**: NC/ND, twijfelgevallen, commerciële reclame zonder hergebruikbewijs en louter citaatrecht. `kandidaten-niet-exporteren.json` bevat alleen bronmetadata en vervolgacties, geen onzekere teksten. Geen complete bulkdump van DBNL of Delpher. Voor Delpher is de open dataset een groeibron; OCR vraagt controle tegen de scan. [Open krantenarchief](https://www.kb.nl/onderzoeken-vinden/datasets/delpher-kranten)

## Wat nog door een docent beoordeeld wordt

- Primair en secundair tekstdoel zijn **voorstellen op fragmentniveau**. Een persbericht over een campagne informeert; de oproep zelf kan activeren. Historische reclame met weinig woorden moet met het beeld beoordeeld worden. Een toespraak, advertentie of essay heeft niet altijd één toetsbaar antwoord.
- Een fragment is geen doorlopend verhaal en ook geen examenitem. Geef zo nodig context voordat een leerling leest. Originele spelling is bewaard. Bij twaalf taalbewerkingen staat het oorspronkelijke fragment apart; de overige historische verhaalfragmenten staan alleen in het bronarchief. Enkele onderwerpen bevatten gedateerde of gevoelige (historische) formuleringen. Instructies en nieuws zijn bronmateriaal, geen actueel advies.
- Referentieniveau, moeilijkheid en doelgroep blijven leeg waar ze niet verantwoord konden worden bepaald. Waar een 1F–2F-inschatting staat, is die voorlopig; een langere tekst is niet automatisch moeilijker. Voeg gevalideerde niveaus en vragen pas toe na docentcontrole.
- Bewaar bij spellingmodernisering authentiek origineel en bewerkte versie apart, met een `variant_van`-koppeling, verantwoordelijke en datum. Verwar `herkomst=authentiek` niet met letterlijk gereproduceerde pagina-opmaak: selecties en opmaakwijzigingen staan in de metadata.
- Gebruik als eerste oefenpool enkele duidelijke voorbeelden per doel, laat een docent twee redelijke interpretaties beoordelen en zet daarna pas automatisch nakijken aan.

## Uitbreiding

Begin met authentieke, open reclame, oproepen en betogen. Selecteer losse Delpher-fragmenten en controleer de OCR tegen de scan. Een volgende tranche uit de bronbibliotheken vraagt inhoudelijke selectie; aantallen zijn geen vervanging voor docentcontrole.

### Tweede selectie

De extra publieksoproepen komen van Kom veilig Thuis, Denk vooruit en Zet ook de knop om. Hun eigen redactionele teksten vallen onder de CC0-verklaring van elke site. Die verklaring is per record gelinkt; campagnelogo's, foto's, citaten van geïnterviewden en externe bijlagen zijn niet meegeleverd. Bij de historische Rijksmuseum-advertenties staat de afzonderlijke objectpagina als rechtenbewijs. Een uitsnede hoort bij de bijbehorende advertentie op het drukvel, niet bij de andere advertenties op dezelfde pagina.


### Verhalen en betogen in hedendaags Nederlands

Naast gemoderniseerde fragmenten uit het publieke domein bevat de derde selectie Nederlandse vertalingen uit het [Global African Storybook Project](https://global-asp.github.io/stories/). Alleen verhalen met **CC BY 3.0** zijn opgenomen; de auteursvermelding noemt ook de vertaler. De illustraties zijn weggelaten, de dia’s samengevoegd en enkele taal- of tikfouten gecorrigeerd. Er zijn tevens nieuwe originele hedendaagse betogen van publieke afzenders (CC0). Alle teksten staan centraal; er zijn geen extra kopieën in een lab.

### Leesvoer en oefenmateriaal voor leerjaar 1

De 30 informerende instapteksten staan in de centrale tekstenbank. Ze zijn speciaal voor Oefenlab geschreven in 4–6 alinea’s met een begin en een slot. De websites die bij deze teksten staan zijn **feitenbronnen**, geen leveranciers van de bewoording. De originele oefenteksten worden door Oefenlab aangeboden onder [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/); die verklaring geldt niet voor de geraadpleegde sites of hun andere materiaal. In de webbank is de groep te openen via `?selectie=leerjaar-1-informatief`.

De andere 97 informerende webteksten zijn ingeschaald op de gepubliceerde fragmenten: 9 × 1F, 50 × 2F, 38 × 3F. De indicatie gaat over de tekst, niet over een leerling of een toets. Gelet is op woordenschat, zinsbouw, tekstopbouw, informatiedichtheid en voorkennis; lengte alleen bepaalt het niveau niet. De [SLO-kijkwijzer zakelijke teksten](https://www.slo.nl/publish/pages/2930/kijkwijzers-beter-zicht-op-referentiekader-taal.pdf#page=12) is als kader gebruikt. Dit is geen officiële niveaumeting. De afzonderlijke leerjaar-1-selectie sorteert niet automatisch alle 1F–2F-teksten uit de algemene bank naar het lab.

`leerjaar-1/` bevat alleen herbruikbare oefendata, geen kopie van de informerende leesteksten. Bouw eerst `bronnen/tekstenbank/bouw.py` en vervolgens `bronnen/tekstenbank/leerjaar-1/bouw.py`. Met `--check` controleer je de reproduceerbaarheid van beide exports. Lezen en Taal herkennen kunnen `site/nederlands/tekstenbank/data/leerjaar-1.json` inlezen. `leestekst_ids` verwijst naar de canonieke teksten in `tekstenbank.json`. Toon antwoorden, aanwijzingen en uitleg pas nadat een leerling geantwoord heeft. Houd de vijf leerjaar-1-tekstdoelen aan: informeren, overtuigen, instrueren, amuseren en activeren. Geen beschouwing als antwoordoptie. De bestaande, bredere archiefbank verandert niet van reikwijdte. Er zijn geen recepten, toespraken of beschouwingen aan deze lesselectie toegevoegd.

### Leesniveau in de algemene bank

Leesniveau staat naast Tekstdoel en kan met `?niveau=1F` (of 2F, 3F, 4F) worden vooringesteld. De inschatting geldt voor precies de getoonde tekst of transcriptie, niet voor het volledige werk, een posterafbeelding, de leerling of de opdracht. Let bij de redactie vooral op woordenschat, zinsbouw, tekstopbouw, impliciete verbanden en vereiste voorkennis. Een korte tekst kan vaktaal of oude spelling bevatten; een lange tekst met korte zinnen en heldere stappen kan goed leesbaar zijn. Niveauaanduidingen blijven voorlopige, niet genormeerde selectietips; docentreview verandert niet. Gedichten zijn niet op deze schaal beoordeeld.

`?niveau=op-weg-1f` verzamelt de twee routes met woordsteun (bronfragmenten en geschreven oefeningen). De bestaande afzonderlijke selecties en deeplinks blijven werken. Dit is bewust geen waarde in `referentieniveau_inschatting`.

Voor het affiche *Nijmegen Vooruit* bevestigt de [cultuurhistorische verkenning Park Rusthoff, p. 36](https://parkrusthoff.nl/wp-content/uploads/2025/01/CHO-Rusthoff-Sassenheim-2024-11-05-def.pdf#page=36) de levensjaren 1869–1940. De objectpagina van het Rijksmuseum blijft het afzonderlijke hergebruikbewijs.

### Korte 1F-teksten en op weg naar 1F

Gebruik `?selectie=korte-1f` voor twaalf korte, authentieke WikiKids-fragmenten op voorlopig 1F. Gebruik `?selectie=op-weg-1f` voor tien bronpassages met herkenbare onderwerpen en, waar nodig, uitklapbare woordsteun. Deze laatste selectie is een **leesroute, geen officieel referentieniveau**. Per passage horen bronlocatie, hergebruik, auteursvermelding en zo nodig de vaste WikiKids-revisie en bewerkersgeschiedenis erbij. WikiKids deelt tekst onder CC BY-SA **3.0**, apart van de 4.0-licentie die voor andere Wiki-bronnen kan gelden. Beelden zijn niet uit deze bronnen overgenomen. Deze 22 korte fragmenten staan naast, niet in de plaats van, de dertig langere informatieve 1F–2F-teksten.

### Leerjaar 1: gebruik na de redactieronde

- De 30 geschreven informatieve oefenteksten houden hun vaste ID en alinea’s. `tussenkopjes[i]` hoort vóór alinea `i`; `null` betekent geen kopje. Toon deze kopjes bij oriënterend lezen. De 22 `authentieke_leestekst_ids` verwijzen naar de bestaande bronfragmenten (korte 1F en Op weg naar 1F), niet naar door AI geschreven teksten.
- De 40 woordraad- en 40 tekstdoelkaarten blijven herkenbaar als geschreven oefenmateriaal. In `taal_herkennen.items` staan acht nieuwe oefenbetogen met een standpunt, controleerbaar feit in een fictieve situatie en twee à drie argumenten. Verder acht registerparen (`paar_id` verbindt formeel en informeel) en zestig vaste formuleringen, verdeeld over dertig uitdrukkingen en dertig spreekwoorden.
- Gebruik voor leerjaar 1 uitsluitend `taal_herkennen.items`. Eerdere echte bronvoorbeelden blijven met hun originele ID’s in `taal_herkennen.verdieping`; deze zijn niet nodig voor de instaproute.
- `redactiestatus: inhoud_gecontroleerd` betekent dat inhoud en voorbeelden redactioneel zijn nagelopen. `docentreview_nodig: true` blijft staan tot een docent de moeilijkheid, didactiek en nakijkvorm heeft beoordeeld. Dit is geen vrijgavevoorwaarde voor de proefversie.

### Vertaalde klassieke kinderboeken

`?selectie=klassieke-kinderboeken` biedt 45 nieuwe korte fragmenten uit elf oorspronkelijke brontalen, op ingeschat niveau 1F–2F. Het zijn nieuwe vertalingen naar Nederlands van nu, geen integrale boeken, geen hergebruik van bestaande Nederlandse vertalingen en geen losse verzonnen verhalen. De metadata scheiden eerste publicatie en gebruikte broneditie. Elke tekst heeft een vindplaats in die editie en een afzonderlijke bron voor het sterfjaar. De markering Publiek domein slaat op het oorspronkelijke werk voor Nederland, niet op eventuele moderne bewerkingen en illustraties in de gelinkte digitale bibliotheek. De vertalingen vormen een aparte selectie naast de tien recente uit het Engels vertaalde teksten.

Gebruik **Meer filters → Brontaal van vertaling** om klassieke teksten per taal te kiezen, bijvoorbeeld met `?selectie=klassieke-kinderboeken&brontaal=ar` (Arabisch), `zh` (Chinees) of `ja` (Japans). De brontaal is de taal van de rechtstreeks geraadpleegde editie, niet noodzakelijk de taal waarin een overgeleverd verhaal ooit ontstond. Brontitels in andere schriften blijven behouden. Voor een aantoonbaar anonieme historische uitgave wordt een bron voor de publicatiedatering vermeld in plaats van een onbekend sterfjaar.

### Taal herkennen: aanvulling voor leerjaar 1

De bestaande bron `leerjaar-1/taal-herkennen.json` behoudt de oorspronkelijke IDs.
De bouwstap voegt `leerjaar-1/taal-herkennen-aanvulling.json` samen in
`site/nederlands/tekstenbank/data/leerjaar-1.json` onder `taal_herkennen`.
Er is geen wijziging aan het lab of de Nederlandse leestekstencatalogus.

- `items`: 20 betogen, 20 formele en 20 informele teksten, 60 vaste formuleringen.
  De 12 nieuwe betogen hebben `mening_geen_argument` naast `standpunt`,
  `argumenten` en `feit` (bij fictieve situaties: controleerbaar binnen
  die situatie). De 24 nieuwe registerteksten hebben per tekst de
  `markeringen` `aanhef`, `aanspreekvorm`, `afsluiting`, `woordkeuze`.
  De acht oude paren hebben ook `markeringen` (3 of 4 fragmenten; niet elke
  oude tekst heeft een aanspreekvorm of afsluiting, en een waarde mag een lijst
  zijn, zoals twee keer `woordkeuze`). De acht oude betogen hebben geen
  `mening_geen_argument`. Elke zin van een betoog heeft een rol (#1523): een
  conclusie na het feit staat bij `argumenten`; een zin die een argument verder
  uitlegt staat in `toelichting` (lijst). In het lab telt een toelichting ook
  goed als de leerling een argument zoekt.
- Vaste formuleringen: `opdracht.modelantwoord` is de juiste betekenis;
  `afleiders` bevat drie foute betekenissen (`tekst`, `soort`), waaronder
  de letterlijke lezing. Hussel de vier opties in het lab, want de bron
  heeft een vaste volgorde.
- `letterlijke_zinnen`: twintig zinnen met een letterlijke lezing en
  `lemma_id`. Combineer ze voor een keuze-oefening met figuurlijke voorbeelden
  uit `items`, in plaats van twintig keer hetzelfde juiste antwoord te geven.
- `feit_of_mening`: twintig controleerbare beweringen en twintig meningen.
  Gebruik in instructie bij voorkeur **controleerbare bewering of mening?**:
  `antwoord: "feit"` betekent toetsbaarheid van de bewering, terwijl `waar`
  aangeeft of die klopt; een onware bewering is niet ineens een mening.
  `controlebron` is bewijs om te controleren, niet automatisch de tekstbron.
  Elke mening heeft een `signaalwoord` (letterlijk, één keer in de zin). Feiten
  over de schrijver zelf ("Ik heb gisteren twee uur getraind.") hebben geen
  `controlebron` maar een veld `controle`.
- Zoek markeringen hoofdlettergevoelig in de onbewerkte `tekst`, vóór
  het toevoegen van opmaak. De bouwstap controleert exacte enkelvoudigheid
  en wijst elkaar overlappende fragmenten af. Gebruik de exacte waarden,
  niet het lemma of een gecorrigeerde schrijfwijze.
- `herkomst` onderscheidt authentieke, bewerkte, vertaalde en gegenereerde
  tekst. Een echt bronvoorbeeld als basis maakt een oefentekst geen authentiek
  citaat. Docentreview blijft nodig; de inhoudelijke en technische controle
  is geen vrijgave van het lab.

Bronselectie: Nederlandse overheidsvoorlichting leverde drie authentieke
zinnen; het voorbeeld van een burgerbrief van CommunicatieRijk (CC0) is
bewerkt tot één registerpaar. Twee losse zinnen zijn uit eigen USGS-materiaal
vertaald. Nederlandse historische betogen (DBNL), Engelstalige
public-domainvoorbeelden (Project Gutenberg) en hedendaagse Britse
overheidsvoorlichting zijn bekeken; hun lengte, taalniveau of inhoud paste
niet tegelijk bij de gemarkeerde rollen. Daarom zijn de twaalf betogen,
de overige elf registerparen en de resterende zinnen eigen oefenteksten.
Geen beeldmateriaal of volledige bronpublicaties overgenomen.

### Hoofd- en bijzaken en tekstverbanden (leerjaar 1)

De inhoud staat in `leerjaar-1/hoofd-bijzaken.json`. De gebruikelijke
bouwstap levert die in `site/nederlands/tekstenbank/data/leerjaar-1.json`
onder `hoofd_bijzaken` (schema 1); bestaande velden en teksten veranderen niet.
Dit zijn oorspronkelijke AI-ondersteunde oefeningen op ingeschat niveau
1F–2F, geen authentieke citaten. Docentreview staat open. Deze datawijziging
bouwt nog geen leerlingscherm.

- `teksten`: 16 teksten met één hoofdzaak en twee gekozen bijzaken. Gebruik
  alleen de zinnen onder `markeringen` als klikbare antwoordopties. Een andere
  zin kan noodzakelijke uitleg, een argument of context zijn, en is dus niet
  automatisch een bijzaak. `onderwerp` benoemt waarover de tekst gaat, niet wat
  de schrijver daarover vooral zegt. Toon markeringen en feedback pas na controle.
- `verbanden`: 6 herkenfragmenten per type. `signaalwoord` is de letterlijke
  kliktekst; het kan uit meerdere woorden bestaan. Kies het verband van het
  gemarkeerde signaal in deze context, niet het verband van de hele tekst en ook
  niet op basis van een vaste woordenlijst. Combineer gelijke `contrastpaar`-IDs
  voor 6 oefenparen: een oorzaak en gevolg tegenover een reden voor iemands
  keuze, voorkeur of uitspraak. In de eerste set staat bijvoorbeeld *daardoor*,
  in de tweede *want*; dat zijn aanwijzingen, geen universele indeling.
- `signaalwoorden_invullen`: 2 open invulfragmenten per type. Toon het gevraagde
  verband, vervang precies één `___` door een invoerveld en vergelijk na
  NFC-normalisatie, omzetten naar kleine letters en samenvoegen van witruimte met
  `antwoorden`. Dit zijn vooraf beoordeelde mogelijkheden, geen uitputtende
  woordenlijst; geef bij een onbekende invoer het `modelantwoord` en feedback,
  zonder te suggereren dat geen andere formulering kan kloppen.

De 10 labels van deze set staan in `verbandtypen`. Een samenvatting herhaalt de
kern; een conclusie leidt een uitspraak af uit de gegeven informatie.

### Gedichten uit het publiek domein

De selectie `?selectie=gedichten` leest aparte canonieke databestanden
`site/nederlands/tekstenbank/data/gedichten-*.json`. De algemene export
`tekstenbank.json` en bestaande lesselecties blijven ongewijzigd. Daar waar
een gedicht linkt naar de bundelinhoud staat ook de pagina of het versnummer
bij de vindplaats. Deel-links blijven stabiel via het gedicht-ID.

- DBNL: uitsluitend edities met een expliciete vrijmelding, gelinkt op
  bundelniveau. Alleen de door DBNL gemarkeerde verzen overgenomen.
- Project Gutenberg: uit de historische drukken van [Gezelle](https://www.gutenberg.org/ebooks/29289),
  [Perk](https://www.gutenberg.org/ebooks/24090) en [Van Alphen](https://www.gutenberg.org/ebooks/17080).
  Hun sterfjaren zijn respectievelijk 1899, 1881 en 1803. Neem de teksten
  over, geen voor- en nawoorden, redactionele noten, illustraties of e-booklicentie.
- Wikisource: gebruik als het kan een tekst uit de gecontroleerde of
  proefgelezen transcriptie van een historische druk en verwijs naar de scan
  of naar een tweede instelling die de auteursrechtelijke termijn staaft.

Geen AI-tekst, vertaling of modernisering in deze canonieke bestanden.
Moderne spelling staat apart in `data/gedichten-spelling.json`: alleen voor de
strofen die het lab *Stijlfiguren in gedichten* gebruikt, per gedicht-ID en
strofenummer, en alleen de spelling (zoo > zo, tusschen > tussen). Dat bestand
wordt gemaakt door `bronnen/gedichtenlab/bouw.py`; het origineel blijft de bron.
Regels en strofen blijven
gescheiden; titels van naamloze verzen krijgen de eerste regel als zoekingang.
De opmaak is tekstueel: inspringing wordt waar beschikbaar benaderd,
typografie en redactionele tekens niet volledig nagebootst. Dit is een
historische bronnenverzameling, geen leerlingroute of niveau-indeling. Gebruik
in een les pas na selectie op taal, vorm en leeftijdsgeschiktheid. Het label
`amuseren` groepeert literaire teksten; bij een afzonderlijk gedicht kan het
precieze communicatieve doel verschillen.

Van beschermde poëzie wordt geen tekst in deze selectie opgeslagen. Een
vooraf rechtmatig openbaar gemaakt gedicht kan onder [artikel 15a Auteurswet](https://wetten.overheid.nl/BWBR0001886/#HoofdstukI_Paragraaf6_Artikel15a)
soms functioneel worden geciteerd: alleen zoveel als nodig voor een concrete
bespreking, met maker en bron. Op zichzelf staande lesteksten of illustratieve
citaten zijn niet op die grond vrij. Zie [uitleg over citeren](https://www.auteursrecht.nl/Ik-wil-jouw-werk-gebruiken/Citeren).

### Oefenfragmenten sessie 21

De 150 regels in `sessie-21/*.txt` zijn speciaal voor Oefenlab geschreven
oefenteksten met AI-ondersteuning. Situaties, personen, brieven, metingen en
berichten zijn fictief; er is geen externe tekst overgenomen. Oefenlab biedt
de teksten en bijbehorende opdrachten aan onder
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). De bestaande
authentieke bronnen, vertalingen en bewerkingen houden hun eigen herkomst en
licentie. Het getoonde niveau is een didactische inschatting. Op weg naar 1F
is een leesroute met optionele woordsteun.

De teksten staan per leesroute in losse bronbestanden die de gewone
`bouw.py` meeneemt. Verander bestaande titels in deze bron alleen als een
nieuwe tekst-ID wenselijk is. Bij een inhoudelijke correctie zonder nieuwe
titel blijft de deellink geldig. Leerlingen vergelijken zelf hun antwoord
met een voorbeeldantwoord. De opdrachten zijn niet bedoeld voor automatische
beoordeling van vrije tekst.
