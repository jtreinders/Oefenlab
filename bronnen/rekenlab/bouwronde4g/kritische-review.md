# Kritische tweede beoordeling — 4G

## Onafhankelijkheid en status

Het rekenorakel is onafhankelijk van de makers: eigen BigInt-breuken en
semantische criteria; uitsluitend publieke tekst/opties als invoer; geen imports
van productie-rekenkern, makers, RNG, privéantwoord of maker-metadata. Het maakt
zelf de intervallen, afleesstappen, geschikte instrumentverzameling en conclusies.
Mutatietests tonen dat het verminkte privéantwoorden en onjuiste labels detecteert.

De tweede didactische lezing hieronder is door dezelfde uitvoerende agent gedaan,
met een expliciete poging de eigen makers te weerleggen. **Dit is geen review door
een onafhankelijke tweede persoon/agent.** Daarom blijft de PR concept tot een
onafhankelijke didactische beoordelaar de matrix en voorbeelden heeft beoordeeld.
Groene reken- en browserproeven vervangen die gevraagde review niet.

## rk.m.001

Gevonden en aangepakt bij de kritische lezing:

- Eenheidskeuze begon met het te kiezen symbool al in de opgave. Nu begint de
  leerling bij een concrete meetcontext, een maat in een andere eenheid en een
  expliciete getalband. De praktische eenheid wisselt tussen drie eenheden.
- Instrument A was steeds juist. Letters én presentatievolgorde wisselen nu;
  de onafhankelijk opgeloste goede letters beslaan A/B/C. Inhoudssleutels negeren
  die letters en volgorde, zodat geen extra beheersingsinhoud wordt verzonnen.
- De snelste geschikte keuze was altijd ook de fijnste. Nu wisselt de tijd
  onafhankelijk van de resolutie: ook de grovere geschikte schaal wint. Een
  aparte spreidingscontrole verwerpt de shortcut “altijd de fijnste”.
- “A en B” was steeds de equivalente combinatie. Nu komen ook factorfouten
  op A of B voor, met alle drie juiste combinaties. Twee correcte eenheden mogen
  samen correct zijn. Geen fysisch correcte keuze wordt als onbruikbaar benoemd.
- Open strategie en voorgedaan controlegeval stonden aanvankelijk samen.
  De openbare eerste fase toont nu uitsluitend het eigen meetplan. Het rekengeval
  verschijnt via een afzonderlijke fase, nadat de presentatie het plan heeft
  vastgelegd. Deze bron bevat zelf geen betrouwbare opslag of docentbeslissing.
- T5 miste een doelband en foutlimiet voor het eigen plan. Beide staan nu vóór
  het plan zichtbaar, naast bereik, resolutie en totale foutgrens per instrument.
- Fijne resolutie wordt niet als totale nauwkeurigheid verkocht. Het bereik van
  alle aflezingen, ook gecombineerde/volle/latere maten, is een rubriccriterium.

T1 classificeert en koppelt; T2 past een contextvoorwaarde toe; T3 toetst bereik
én resolutie; T4 vergelijkt een verzameling en optimaliseert; T5 ontwerpt een eigen
methode. De eerdere onbewezen hogere herkenningsvragen zijn daarmee vervangen.
De T5-controleberekeningen lijken op .010, maar zijn hier expliciet geen
beheersingsbewijs voor .001 of .010. Er is geen dubbele primaire registratie.

**Advies .001: GO als verbeterd bronmateriaal T1–T4 plus docentgestuurde T5-opgave;
NO-GO voor volledige automatische vijf-tieractivering.** Concrete blokkade:
een vrije strategie kan meerdere uitvoerbare oplossingen hebben. De bestaande
centrale corrector beoordeelt het open plan niet en deze bron bouwt geen tweede
corrector of adaptieve engine. Eerst docentbeoordeling/opslag/provenance in een
afzonderlijk goedgekeurd integratiecontract regelen, of een expliciet beperkter
leerdoel laten vaststellen. Een berekende foutgrens mag dat gat niet verhullen.

## rk.m.010

De belangrijkste 4F-afwijzing is opgelost: de eerste drie tiers doen
verschillende dingen, zonder schaalnormalisatie als tierargument. Bij dezelfde
resolutie kan T1 een stap laten lezen, T2 een referentiewaarde laten afronden en
T3 een al gegeven totale foutgrens laten interpreteren. T3 wordt niet opgedikt
met ongevraagde afrondfout.

T4 behoudt de goede combinatie en inverse budgethandeling, maar noemt beide
foutbronnen en de afrondconventie. De halve stap plus gesloten extra foutband
heeft een open bovengrens; die openheid wordt als echte afleider getoetst.
T5 behoudt verschilinterval en instrumentbudget. De instrumentalternatieven
wisselen tussen een fijnere schaal met een te grote aparte foutgrens en een
grovere schaal met juist een kleinere aparte foutgrens. Beide overschrijden het
totale verschilbudget; “fijnste schaal” en “kleinste aparte fout” zijn dus elk
onvoldoende als oplossingsregel. De aparte spreidingscontrole toetst dat. Nul als mogelijke ondergrens
is onvoldoende voor strikt groter; “niet aantoonbaar” is geen gelijkheidsclaim.
Alle combinaties van waarden uit de foutbanden zijn expliciet mogelijk. Zo
worden ook andere afhankelijkheden niet stilzwijgend aangenomen. Een
gemeenschappelijke offset is uitgesloten uit dit model en wordt in het
onafhankelijk orakel afzonderlijk als wegvallend tegenvoorbeeld gecontroleerd.

Getallen blijven realistisch: positieve absolute maten en foutgrenzen; negatieve
waarden uitsluitend als verschilondergrens. Stappen 0,1/0,2/0,5 voorkomen dat alle
afrondvragen eenvoudig “één decimaal” betekenen. T2 vereist nog steeds afronden,
maar de meetresolutie bepaalt het veelvoud; geen tweede credit op rk.g.038.
T5-instrumentkeuze voegt totale fout en twee metingen toe aan de bereik/
resolutiekeuze van .001; identieke vraaginhoud wordt niet dubbel aangeboden.

**Advies .010: voorlopig GO voor de vijf-tierbronkandidaat op rekenkundige en
inhoudelijke criteria; NO-GO voor vrijgave vóór onafhankelijke didactische review.**
Daarna kan een afzonderlijke integratie worden ontworpen. Dit is geen activering,
formeel niveauoordeel of bewijs van echte instrumentbediening.

## Nog te laten beoordelen

Een onafhankelijke beoordelaar moet vooral T1/T2-koppeling, leesbelasting van
instrumenttabellen, begrijpelijkheid van halfopen intervallen, de T5-ontwerprubric
en realistische klascontexten beoordelen. Een leerlingproef, fysieke telefoon,
Safari-app en schermlezer zijn niet uitgevoerd. De browserproef gebruikt een
minimale testpresentatie, geen nieuwe geïntegreerde leerlinginterface.
