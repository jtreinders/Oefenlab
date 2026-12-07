# Oefenlab Tekstenbank Nederlands · voorselectie v1

Dit is een zelfstandige tekstenbank voor meerdere labs. De teksten komen uit authentieke bronnen. Twaalf fragmenten uit oudere boeken zijn redactioneel gemoderniseerd, met het bijbehorende origineel. Er staan geen verzonnen bronteksten in. Titels van fragmenten, onderwijslabels, motivatie en metadata zijn redactioneel toegevoegd. Onderzoekssuggesties staan los van de database.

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
