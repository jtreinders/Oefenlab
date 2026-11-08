> Hercontrole 6 november 2026: zie [fase-1-review](../fase1-review/LEESMIJ.md). Deze herstelbranch gebruikt `local-review-2`, met taakversie, hulplog en ongeverifieerde importnotities. De oudere testtellingen hieronder beschrijven de oorspronkelijke oplevering. Geen productie- of mergevrijgave.

# Open antwoorden — lokaal antwoorddossier

Zelfstandige verbetering op het schattingsprototype uit #289. Deze PR bouwt op
4I: alleen het kleine lokale versielogboek, plancontract en presentatie-CSS
worden hergebruikt. Schattingsinhoud, exacte eenheden en taakgebonden toleranties
komen ongewijzigd uit `schatten-prototype/`. Geen grote generieke antwoordengine.

Open vanaf een lokale repositoryserver `/bronnen/rekenlab/open-antwoorden/`.
De vijf schattingstaken en het eigen meetplan delen versiegebonden docentfeedback,
hulpregistratie en lokale download/inleesfunctie. Getallen, eenheden,
referentiematen en aannamen blijven taakinhoud; een plan wordt geen schatting.
Er zijn twee kleine formulierroutes, geen automatisch gekozen tekstrubric.

## Zelfstandig bruikbaar

Een leerling vult eigen maatgetal, eenheid, referentie met maatgetal en aantal,
en onderbouwing in. Equivalent correcte eenheden krijgen dezelfde exacte
modelbeoordeling. Een eigen referentie of waarde buiten een taakband blijft
beoordeelbaar door de docent. Geen universeel tolerantiepercentage en geen
koppeling tussen extra decimalen en nauwkeurigheid. Voor het meetplan zijn
methode, bereik, resolutie, uitvoering, aannamen, foutgrenzen en conclusie vrij.

Elke indiening bewaart een nieuwe versie. De eerste versie en toenmalige hulpstatus
blijven behouden; hints gelden voor volgende indieningen. Taakwissels bewaren
ook nog niet ingediende invoer in het tabblad. Docentnotities hangen aan een
gekozen antwoordversie en blijven zichtbaar. Geautomatiseerde deelcontrole en
docentoordeel staan apart; nooit automatisch volledig beheersingsbewijs.

Download een JSON-dossier op het eigen apparaat en lees het later lokaal in.
Geen accounts, database, externe server of automatische verzending. Herladen
zonder download wist deze proef. Inlezen overschrijft geen bestaand lokaal
antwoorddossier van dezelfde taak. De bestandsgrootte, structuur, taak-ID,
versie-IDs, tekstlengten, hulpstatus en notitiekoppelingen worden begrensd en
gecontroleerd. Meegeleverde automatische beoordelingen worden niet overgenomen;
de interface berekent de deelcontrole opnieuw uit het antwoord en het taakmodel.
De gegevens blijven met `textContent` tekst, ook als een antwoord HTML bevat.

Dit is een formatief lokaal dossier, geen bewijs van bestandsauthenticiteit,
geauthenticeerde docentidentiteit, beveiligde toets, resultaatcontract 1.0 of
Rekenhuis-beloning. Een lokaal bestand kan door de gebruiker gewijzigd zijn.
Er is geen AI-tekstbeoordelaar. De docent leest de eigen onderbouwing en kan
meerdere verdedigbare aannamen accepteren.

## Antwoordcontracten

- Schatting behoudt `estimate-prototype-1`: `estimate`, `reference`, `explanation`.
  Taakbanden, dimensies, referentiemodellen en coherentie komen uit #289.
- Meetplan heeft zeven vrije tekstvelden. Geen automatische inhoudsscore.
- `local-review-2` is het kleine 4I-logboek: taak-ID, hulpstatus, antwoordversies
  en versiegebonden docentnotities. Het is nadrukkelijk geen resultaat 1.0.
- Archivelezing vertrouwt geen `correct`- of `evidenceEligible:true`-claim uit een
  bestand. Alle reviewnotities blijven niet-geautoriseerde formatieve feedback.

Gerichte tests:
`node --test bronnen/rekenlab/open-antwoorden/tests/contract.test.mjs`.
De tests zijn ook aangesloten op de bestaande Rekenlab-modelingang. Ze controleren
eenheidsequivalentie, andere aannamen, overdracht, eerste antwoord, hulpstatus,
verkeerde contracten, onjuiste versie-ID en losgeraakte docentfeedback.

Voor latere integratie: gebruik één centrale getal-/eenhedencontrole waar de
inhoud overeenkomt, plus één klein versielogboek. Houd schattingsbanden en
planrubric apart. Een docentoordeel vraagt een expliciete sessiegrens vóór
resultaatvorming; geen nog-onbeoordeeld antwoord als goed/fout exporteren.
Zie het integratievoorstel in 4I. Productie blijft 60 / 2.8.0.

## Uitgevoerde controles en visuele beoordeling

Snelle Rekenlab-set met 4I en open antwoorden: **190/190 in 57,87 s**. De twee
contracttests zijn na de leesbare docentpreview en gedeelde hulpstatusverbetering
opnieuw gericht geslaagd. Beide bestaande bouwcontroles: 57 bronbestanden en
75 browsermodules in orde. Repositorycontrole: geen fouten, bestaand Meetlab-
aandachtspunt ongewijzigd. Geen volledige historische regressie gedraaid.

Binnen de ene gerichte bronbrowsercampagne is dit onderdeel op 390/1280 px
gecontroleerd: eigen invoer en eenheid, Enter, docentfeedback per versie,
lokale download, herladen en terug inlezen, herberekende deelcontrole en behoud
van conceptinvoer bij taakwissels. Na werkelijke beeldinspectie is de technische
preview vervangen door leesbare tekst; alleen de gewijzigde docentweergaven
zijn gericht bijgewerkt. Geen fouten, externe verzoeken of horizontale overloop.
Geen brede browsermatrix herhaald. Geen WebKit-/schermlezer-/leerlingacceptatie.

[Mobiele weergave](beelden/open-schatting-390.png) en
[desktopweergave](beelden/open-schatting-1280.png) zijn werkelijk bekeken,
ook vergroot. Feedback en docentnotitie blijven leesbaar; invoervelden passen.
Langere tekstvakken kunnen intern scrollen; het antwoord blijft volledig in
het dossier en de docentpreview. De hele mobiele rubric vraagt verticaal scrollen.
De compacte overzichtsafbeelding staat in 4H. De testscripts en compacte
browseruitkomsten staan eveneens bij 4H; deze PR hangt alleen inhoudelijk van
4I af. Alle drie PR's blijven concept. Skipped CI is geen groen bewijs.
