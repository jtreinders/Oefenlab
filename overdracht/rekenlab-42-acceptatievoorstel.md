# Voorstel leerlingacceptatie: 42 vaardigheden / generator 2.5.0

26 oktober 2026. **Voorstel, geen uitgevoerde leerlingacceptatie.** Basis main
`c73e1ba5a199466b771c2b07cb9963a78db7d755`, inclusief #181, #187, #190 en #216.
Dit document staat los van het historische pakket van [concept-PR #191](https://github.com/jtreinders/Oefenlab/pull/191).
De branch en artefacten van die PR blijven ongewijzigd.

## Versies en bewijsmateriaal

Bewaar het gesloten pakket van 40 vaardigheden / 2.4.0 met de bijbehorende
checkout en hashes. Het acceptatiescript van #191 eist expliciet 2.4.0 en precies
die 40 doelen. Op de huidige engine hoort het te weigeren. Alleen aantallen
vervangen door 42 zou de historische acceptatie ongeldig maken.

Maak een nieuwe ingang `bronnen/rekenlab/fase3a-42/acceptatie.mjs` en een nieuwe
uitvoermap `overdracht/rekenlab-fase3a-42/`. Dit is een voorstel voor vervolgwerk;
deze bestanden zijn nog niet gebouwd. Laat de ingang de exacte versie 2.5.0,
de oorspronkelijke 40 IDs plus uitsluitend `rk.v.005` en `rk.v.007` eisen.
`rk.v.008` blijft uitgeschakeld; `rk.v.006` blijft mapping naar `b.quantity`.
Gebruik bestaande onafhankelijke orakels en lees zichtbare vragen en labels.
Laat productieantwoorden nooit het verwachte antwoord bepalen. Historische
fixtures worden uitsluitend gelezen, niet opnieuw vastgelegd.

Het pakket moet een docentprotocol, anoniem observatieformulier, corpus met alle
42 doelen × vijf tiers × varianten, synthetische adaptieve routes, hashes,
browserbeelden en een gedateerde vergelijking met de daadwerkelijk gebruikte
live versie bevatten. Rapporteer synthetische en leerlingwaarnemingen apart.

## Extra inhoudelijke beoordeling van 4B

| Doel | Te observeren handelingen | Vereist onderscheid |
| --- | --- | --- |
| rk.v.005 | Evenredig herkennen én een relatie verklaren; constante factor, vaste startkosten en veranderende factor | Een lineair verband met startkosten is niet rechtstreeks evenredig. Zes bewijsstructuren bereikbaar; alleen het juiste keuzelabel is geen bewijs van vrije uitleg. |
| rk.v.007 | Geheel terugvinden en ontbrekend deel aanvullen, met eenheidsbreuk en niet-eenheidsbreuk | Leerling benoemt welk deel gegeven is en welk geheel gezocht wordt. Aantallen, geld en maten zijn contexten, geen extra bewijsstructuren. |

Observeer beide doelen op alle vijf tiers in het corpus; noteer bij leerlingen
welke tiers werkelijk voorkwamen. Controleer drie hints, concrete foutfeedback,
verbeteren, hervatten en het verschil tussen geholpen succes en zelfstandig
eerste-antwoordbewijs. G1/G2/G3 en resultaatcontract 1.0 blijven uitgangspunt.

## Nog open: D01–D07

| ID | Open beoordelingspunt |
| --- | --- |
| D01 | Algemene tabel-/grafiekhints noemen soms een formule of aswaarden die niet bij de getoonde handeling aansluiten. |
| D02 | Een exacte breuk accepteren bij breuk→decimaal bewijst waarde-inzicht, maar niet de gevraagde decimale schrijfhandeling. Beslis over de beheersingsclaim. |
| D03 | Het woord ‘schat’ bij nauwkeurig productafronden kan een andere strategie suggereren. |
| D04 | Tabel, schaal, punten en lijn vormen samen een zware grafiektaak; rekenen en bediening afzonderlijk observeren. |
| D05 | Overlap tussen tiers betekent dat niet iedere volgende vraag moeilijker is; geen officiële leerjaar- of niveauclaim. |
| D06 | Bij rk.v.001 kan ‘de tweede groep is de referentie’ in hint drie onduidelijk zijn als het geheel uit alle kleuren bestaat. |
| D07 | Factor versus tabelwaarde, twee invoervelden en omgekeerde eenheden bij rk.v.003/.004 afzonderlijk beoordelen. |

Bronnen: [bestaande bevindingen](rekenlab-fase3a/bevindingen.md) en
[versiegebonden bevindingen van #191](https://github.com/jtreinders/Oefenlab/blob/9760bbd2252859538d3cf75bab6da63d2d8a15b0/overdracht/rekenlab-fase3a-40/bevindingen.md).
Deze ronde sluit geen van deze punten inhoudelijk af.

## Voorgestelde beslispoorten

1. Eerst alle technische controles groen op de definitieve revisie. Bij een
   publieke proef moeten live commit én uitgevoerde appbestanden overeenkomen.
   Een technische GO is geen didactische GO.
2. Kleine begeleide proef met tijdelijk profiel; bestaande voortgang nooit wissen.
   Minstens vijf anonieme observaties, waaronder twee passende PO- en twee
   vmbo-routes, een snelle route en twee fysieke touchapparaten. Beide nieuwe
   doelen moeten werkelijk geobserveerd zijn; niet bereikte doelen blijven OPEN.
3. Neem de expliciete criteria van #191 over in het nieuwe pakket: minimaal 4/5
   begrijpen opgave/invoer en resultaat/beloning, hints bieden minimaal 4/5 een
   vervolgstap. Een terugkerend probleem bij twee leerlingen vereist beoordeling
   en hertest. Observeer duur; acht minuten voor tien vragen is een streefwaarde,
   geen technische afkeur van langzaam rekenen.
4. Controleer saldo, XP, blijvende bonus, inventaris en sessie na herladen en
   import/export. Dezelfde reeks betaalt eenmaal. Munten en XP zijn geen bewijs
   van rekenbeheersing. Hulp telt niet als zelfstandig eerste antwoord.
5. Stop bij een invoerblokkade, voortgangsverlies, foutieve betaling of onbekende
   regressie; leg doel/tier/variant/seed en apparaat vast zonder leerlinggegevens
   in GitHub. Geen automatische retries tot een route toevallig slaagt.

Docent tekent datum, versie, bereikte doelen, apparaten, maatregelen en resterende
punten af. Tot die beoordeling: **NO-GO voor brede didactische leerlingacceptatie
van 42 vaardigheden**. Geen activering van .008, publicatie of gegevensverzameling
door dit voorstel.
