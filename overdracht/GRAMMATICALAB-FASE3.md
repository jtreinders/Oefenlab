> Actuele vervolgoplevering: [fase 4 — drie kwaliteitsniveaus, veiligheid en onafhankelijke AI-beoordeling](GRAMMATICALAB-FASE4.md). Nul-productieclaims hieronder beschrijven de historische fase-3-situatie.

# Grammaticlab fase 3 — zinnenbank en meldsysteem

Opgeleverd op de bestaande branch `feat/nederlands-grammaticalab`, bij concept-PR
[#420](https://github.com/jtreinders/Oefenlab/pull/420). Startcommit:
`c5858bffd61ccc9cf79df5bc09c19f008d6d3677`. Onderzoek en productie gestart
8 november 2026; afronding 9 november. Geen merge, publicatie, workflowwijziging
of browser uitgevoerd. Beginsituatie: [vastlegging](../bronnen/grammaticalab/bank/beginsituatie.md).

## Resultaat en toelatingsgrens

| Onderdeel | Gemeten resultaat |
| --- | --- |
| Woordenbank | 223 naamwoorden, 66 hoofdwerkwoorden, 103 adjectieven; bestaande interne vorm-/schemacontroles behouden |
| Andere woordsoorten | 27 voornaamwoordrecords / 17 vormen, 15 bijwoorden, 30 voorzetsels / slechts 1 actief, 3 lidwoorden |
| Productie | 80.120 voorstellen, 10.000 opgeslagen unieke kandidaten |
| Selectie van voorstellen | 3.472 exacte duplicaten en 825 fingerprintvoorstellen geweigerd; 65.823 voorstellen niet gekozen door spreiding |
| Automatische validatie | 10.000 geslaagd binnen het gesloten model, 0 gekozen kandidaten afgewezen; negatieve tests bewijzen dat controles ook falen bij geïnjecteerde fouten |
| Inhoudelijk goedgekeurd | **0**; geen menselijke goedkeuring geclaimd |
| Productiebank | **0**, uitsluitend individueel goedgekeurde zinnen toegelaten |
| Eerste reviewset | 270 afzonderlijke zinnen; 90 per niveau; minstens 10 geschikte kandidaten per onderwerp/niveau |
| Constructies | Alle 60 configuraties, zeven families; 1F 3.334, 2F 3.333, 3F 3.333 kandidaten |
| Variatie | 0 exacte duplicaten; 1.157 extra records delen een fingerprint met een eerder record (11,57%); lengte 2–18 woorden |
| Browser | Niet uitgevoerd conform AGENTS.md §3/§9; DOM-simulaties bewijzen geen browserlayout of toegankelijkheid |

[Volledige dekking](../bronnen/grammaticalab/bank/dekking.md) toont alle
27 combinaties. Kandidaatdekking is voldoende voor de eerste beoordeling;
**productiedekking ontbreekt overal**. Alle reekslengten 5/10/15/20/30 zijn in de
werkelijke productiebank onbeschikbaar. Dit is zichtbaar in de leerlinginterface.
De bestaande negen onderwerpen, drie niveaus, werkvormen, tokenselectie,
tussenstappen, adaptieve hulp en voortgangslabels blijven geïmplementeerd en getest.
Oefenreeksen kunnen pas weer starten nadat voldoende individuele goedkeuringen
zijn geïmporteerd en geëxporteerd. Er is geen verborgen generatorfallback.

## Architectuur en bestanden

De engine blijft als productiemiddel bestaan. `catalog.mjs` bevat onderwerpnamen
en seeded random; de engine exporteert die nog onder dezelfde namen. Daardoor
hoeft de leerlingcontroller geen lexicon of generator meer te laden. Uitleg
gebruikt een vooraf vastgelegd voorbeeld, met dezelfde bestaande theorie.

1. **Productie:** `bank/model.mjs` roept de bestaande engine aan. Een voorstelpool
   spreidt constructie, hoofdwerkwoord, zelfstandige naamwoorden, adjectieven en
   domein. Bestaande gebruiksaantallen tellen bij aanvullen mee. De niveaus krijgen
   evenveel kandidaten; binnen een niveau verschillen constructieaantallen hoogstens
   één. Hoofdwerkwoorden komen 56–560 keer voor: valentiequota maken zes
   ontvangerwerkwoorden vaker nodig. Dit is geen uniforme woordverdeling.
2. **Controle:** `bank/validate.mjs` toetst vormen, congruentie, lidwoorden,
   meervoud, adjectiefverbuiging, werkwoordvolgorde, persoonsvormpositie, alle
   gezegdedelen, zinsdeelgroepen, voorwerpen, woordsoorten, tokenverwijzingen en
   antwoordsets. De bestaande onafhankelijke interne referentietests blijven staan.
3. **Opslag:** `bank/kandidaten.json.gz` is gecomprimeerde JSON buiten `site/`;
   de kleinere gewone JSON-reviewset is direct in de lokale reviewer te openen.
   `bank.schema.json` beschrijft het vormcontract; code controleert aanvullende
   invarianten. Elk record bewaart tekst, tokens, woordsoorten, deelzinnen,
   antwoordsets, niveau, constructie, kenmerken, categorieën, versies, batchdatum,
   controles, status, afkeurreden, opmerkingen, meldingen en auditlog.
4. **Leerlingomgeving:** `production.mjs` bevat uitsluitend individueel
   goedgekeurde oefeningen. `bank-runtime.mjs` valideert de exportvorm, selecteert
   oefeningen en beheert meldingen. `app.mjs` bewaart de bestaande bediening.

Zins-ID's gebruiken een SHA-256-afleiding van schema-, generator- en
lexiconversie plus NFC-genormaliseerde tekst (128 bits in het ID). Token-ID's
zijn zins-ID plus tokenindex. De lexiconversie is een inhoudshash. Exact dezelfde
tekst wordt slechts één keer opgeslagen, met meerdere antwoordmodellen. Alleen
het in het huidige gesloten model ondersteunde niveau wordt geregistreerd.
Bij een latere model-/versiewijziging is migratie met hercontrole noodzakelijk;
onbekende versies worden geweigerd. Goedkeuring is gebonden aan een inhoudshash.

Statusovergangen bewaren actor/proces, datum en reden: candidate → validated
is uitsluitend automatische controle. approved vereist een afzonderlijke
beoordeling van ieder ondersteund antwoord. rejected, flagged en retired worden
niet door hercontrole gewist. Een afgekeurde zin kan expliciet terug naar
candidate; retired is definitief. Individuele goedkeuring, beoordeelde constructie
en uitsluitend automatische validatie zijn afzonderlijke kwaliteitslagen.
Alleen de eerste laag geeft exportrecht. Constructiebeoordeling is voorbereid
als lokaal ontwikkelaarsrecord en geeft bewust geen bulkgoedkeuring.

De export is deterministisch op ID gesorteerd. Zij bevat alleen zintekst,
noodzakelijke tokens/deelzinnen, antwoordsets en selectiemetadata. Auditlogs,
beoordelaars, meldingen, opmerkingen, seed en controledetails blijven buiten de
website. De huidige minimale export vereist geen opsplitsing of externe API.
Bij grootschalige menselijke goedkeuring is opsplitsing per niveau een volgende
optimalisatie; nu wordt geen kandidaatcorpus op mobiele apparaten geladen.

## Beoordeling en dashboard

[Lokale beoordelingsomgeving](../bronnen/grammaticalab/bank/beoordelen.html):
start een webserver met uitsluitend localhost-binding volgens de README.
Laad `beoordelingsset.json`; filters werken op onderwerp, niveau, constructie en
status. Bekijk alle gemarkeerde antwoorden, controleuitslagen en risico's.
Goedkeuren vraagt per onderwerp een vinkje en een inhoudelijke opmerking.
Afkeuren, nader onderzoek, losse opmerkingen en volgende zin zijn beschikbaar.
Geen bulkgoedkeuring; import maximaal 500 afzonderlijke besluiten per bestand.
Besluiten worden gedownload en met de CLI in de hoofdbank verwerkt. Een ongeldige
besluitenimport slaat geen gedeeltelijke wijzigingen op. Een hash voorkomt dat
een besluit na een inhoudswijziging onopgemerkt geldig blijft.

Het dashboard leest `kwaliteit.json` en toont alle statussen, gemelde zinnen,
individuele/constructie/automatische dekking per onderwerp en niveau, verdeling
per constructie, foutcategorieën, productie en reekscapaciteit. Er is geen
misleidend percentage waarin automatische controle menselijke review vervangt.

De interface gebruikt geen accounts of externe diensten. De lokale actor is
herkomstmetadata, geen cryptografisch bewezen identiteit. Een ontwikkelaar moet
beoordelingsbestanden vertrouwen en de diff inspecteren. Niet-opgeslagen
reviewbesluiten gaan verloren bij sluiten; download ze vóór sluiten.

## Meldingen en scorebehoud

Onder een oefenzin staat “Zin klopt niet?”. De leerling kiest onlogisch,
taalfout, onjuist antwoord, onduidelijke opdracht of anders; maximaal 300 tekens
vrije toelichting. Het scherm vermeldt dat meldingen lokaal blijven en niet
vanzelf bij de beheerder komen. Een exportknop staat onder Voor de docent.

Melden bewaart stabiel zins-ID, generatorversie, type, toelichting, tijdstip,
willekeurige meldings-ID en lokale installatiecode. Geen naam, IP, apparaat,
URL of e-mailadres wordt toegevoegd. Leerlingen worden gevraagd geen
persoonsgegevens in vrije tekst te schrijven; volledige automatische
anonimisering van vrije tekst wordt niet geclaimd.

Vervanging gebruikt hetzelfde onderwerp/niveau, weigert alle zinnen uit de
reeks, lokale meldingen en maximaal 150 recente zinnen/fingerprints. Een
losgeraakte knop met het oude zins-ID en lokale deduplicatie voorkomen dubbele
meldingen. Maximaal 30 vervangingen per reeks. Bij uitputting wordt een heldere
melding getoond en de bestaande voortgang bewaard. Score, resultaten, index,
hulpstand, streak en beheersingslabels veranderen niet; hints/fouten van de
vervallen opgave tellen niet mee. Ook herladen en andere werkvormen laten eerder
gemelde zinnen niet opnieuw als actieve oefening zien.

CLI-import weigert ongeldige/gemanipuleerde schema's, typen, ID's, te grote
bestanden en opmerkingen. Herhaalde export en meerdere meldingen uit dezelfde
installatie gelden niet als onafhankelijke melders voor hetzelfde probleem.
Wissen van browserdata kan de installatiecode wijzigen; zonder accounts kan
het systeem geen personen tellen of een gecoördineerde aanval uitsluiten.

Ernstige meldingen zetten `needsReview`, controleren opnieuw en rapporteren
verwante constructies. De melding bewijst geen taalfout. Configureerbare hold:
standaard maximaal 10 zinnen en voor goedgekeurde zinnen tevens maximaal 10%
van de beoordeelde populatie. Geen collectieve constructieblokkade. Boven het
plafond blijven ernstige meldingen pending voor menselijke beoordeling; dit is
een bewuste afweging tegen leegmelding van de bank. Een ontwikkelaar moet die
wachtrij opvolgen. Eerder afgekeurde/ingetrokken zinnen komen nooit terug door
meldingenverwerking. Meldingen gaan niet automatisch de repository in.

## Onderhoud en toekomstige agents

[README met daadwerkelijke commando's](../bronnen/grammaticalab/README.md)
beschrijft generate, validate, review, reports, report, export en maintain.
`maintain` vult aan, dedupliceert, valideert, maakt risico-/reviewbestanden,
verwerkt optionele meldingen, berekent dekking en exporteert toegelaten zinnen.
Er is geen Action toegevoegd, geen automatische goedkeuring en geen publicatie.
Bestaande banken kunnen alleen met expliciete append of replace worden gewijzigd
door generate; gebruik geen replace op werkelijk beoordeelde gegevens.

Een volgende agent leest eerst actuele AGENTS.md en overdracht, controleert de
branch/PR-head en behoudt bestaande oordelen. Gebruik een nieuwe seed en actuele
batchdatum. Controleer de diff van de kandidaatbank, alle automatische fouten,
risicocategorieën, dekkingsgaten en variatie. Laat individuele zinnen inclusief
alle ondersteunde antwoordsets inhoudelijk beoordelen. Importeer besluiten,
verwerk meldingen, herhaal relevante tests en exporteer pas daarna. Neem
synthetische testgoedkeuringen nooit over in echte gegevens. Een latere planning
mag deze CLI aanroepen, maar publicatie en goedkeuring blijven aparte stappen.

## Didactische kwesties voor menselijke beoordeling

Alle negen theorieonderwerpen en hun antwoordscope zijn opnieuw nagekeken.
Geen aantoonbare nieuwe fout in de bestaande theorie/reference-analyses gevonden;
de theorie is behouden. Zinsdelen gelden voor de expliciet genoemde hoofdzin;
woordsoorten voor de hele zin. Bij nevenschikking wordt de bedoelde hoofdzin
geciteerd. WG bevat PV plus andere werkwoorden van dezelfde deelzin, ook wanneer
ze niet naast elkaar staan. Lege LV-/MV-selecties zijn vanaf 2F toegestaan;
1F oefent die doelen alleen met aanwezige voorwerpen. BN/VN vereisen een
werkelijk aanwezig voorbeeld. Onderwerp en gezegde hebben aparte antwoordvakken.

Menselijke aandacht blijft nodig voor:

- Natuurlijke betekeniscombinaties binnen brede categorieën; categorieconsistentie
  bewijst geen gebruikelijke Nederlandse zin.
- Temporele aansluiting van nadat/terwijl, modaliteit en voltooide tijden.
- Verwijzing van persoonlijke/bezittelijke voornaamwoorden, herhaalde personen
  en mogelijke contextuele dubbelzinnigheid.
- Plaatsbepalingen, meerledige adjectieven en de didactische geschiktheid van de
  interne niveaulabels (geen officiële referentieniveaudiagnose).
- Het verschil tussen woordsoorten, persoonsvorm als werkwoordsvorm en overige
  zinsdelen in de gebruikte schoolmethode.

De validator onderscheidt grammaticale/technische fouten, semantische
onlogica, mogelijke onnatuurlijkheid, dubbelzinnigheid en onvoldoende modelsteun.
Natuurlijkheid blijft altijd een expliciet onbeslist menselijk aandachtspunt,
zonder verzonnen zekerheidsscore. Meer complexe grammatica blijft uitgesloten:
lijdende vorm, naamwoordelijk gezegde, scheidbare/wederkerende werkwoorden,
voorzetselvoorwerpen, ambigue aan/voor-groepen en ingebedde/betrekkelijke bijzinnen.

## Verbetercycli en testbewijs

Eerste cyclus: strikte export en statushistorie, scorevrije vervanging en
negatieve import-/modeltests. Tweede cyclus: begrensde ernstige-meldingenhold,
kleine-bankenbescherming, behoud van bestaande spreiding bij aanvullen en checks
op herhaalde klikken/herladen. Derde cyclus: de eerste reviewset bleek 129/128/13
per niveau; aangepast naar 90/90/90 met constructiespreiding. Eén ongebruikt
adjectief (`verlaten`) leidde tot een aangepaste voorstelkeuze. Nu zijn alle
223 naamwoorden, 66 hoofdwerkwoorden en 103 adjectieven daadwerkelijk gebruikt.

De hogere woordenschatstreefgetallen 400/120/150 zijn bewust **niet gehaald**.
De rapportage toont geen kandidaatdekkingsgat dat die uitbreiding nu noodzakelijk
maakt; de grootste kwaliteitsbeperking is nul menselijke goedkeuring. Er zijn
geen ongetoetste lemma's toegevoegd om aantallen te vullen. Slechts één voorzetsel
wordt daadwerkelijk gebruikt; uitbreiding daarvan vereist afzonderlijke
betekenis-/valentiecontrole en nieuwe onafhankelijke referenties.

Uitgevoerde controles:

- **105 model-/banktests geslaagd**: 81 bestaande en 24 nieuwe, inclusief CLI-import
  en atomair weigeren van ongeldige besluiten, versies, statusovergangen, echte
  kandidaatbank, goedkeuringsbeleid, antwoordmodellen, opslagfouten, meldingen,
  selectie, historie, uitputting, vervanging en scorebehoud.
- **101.250 volumegevallen geslaagd**, alle 60 constructies; 0 exacte of
  fingerprint-herhalingen binnen de bestaande 3.375 gegenereerde reeksen.
  Dit is behoud van de enginecapaciteit, geen claim over menselijke goedkeuring.
- **DOM-simulatie leerlingomgeving geslaagd**: 27 combinaties, twee vakken,
  adaptatie, volledige ronde, tabs, stoppen/hervatten, herladen, opslagweigering,
  meldknop, export, dubbele klik, scorebehoud en lege werkelijke productie.
- **DOM-simulatie reviewer/dashboard geslaagd**: individuele antwoordvinkjes,
  besluitdownload, ongeldige import en alle 27 dashboardcombinaties.
- **Geïsoleerde onderhoudsroute geslaagd**: 30 + 12 kandidaten, review-, risico-,
  kwaliteits- en exportartefacten; nul automatische goedkeuringen.
- **Volledige reproductie** met vaste seed/batchdatum vergeleken: alle 10.000
  records inclusief tokens, antwoorden, controles en auditlog identiek.
- `python3 tools/controleer.py`: **Alles in orde**. `git diff --check`: geslaagd.

Nog nodig vóór breed onderwijsgebruik: individuele inhoudelijke beoordeling en
apart toegestane browser-/toegankelijkheidscontrole op telefoon, Safari, tablet,
laptop en digibord. Geen echte browserfocus, schermlezer, layout of netwerkgedrag
geclaimd. Geen automatische nachtcontrole of publicatie verondersteld.
