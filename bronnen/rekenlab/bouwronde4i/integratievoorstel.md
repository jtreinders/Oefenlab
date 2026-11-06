# Integratievoorstel na 4H en 4I — geen vrijgave

Dit ontwerp verandert niets aan productie: 60 vaardigheden, generator 2.8.0,
resultaatcontract 1.0. A en B zijn zelfstandige bronkandidaten. De open-
antwoordproef C bouwt op het kleine versielogboek uit B. Geen hosting, workflows,
secrets, economie of historische fixtures wijzigen.

## Wat kan beoordeeld worden?

| Onderdeel | Automatisch controleerbaar | Menselijk oordeel / beperking |
|---|---|---|
| .010 T1 | schaalstap plus pijlwaarde exact | visuele toegankelijkheid en echte leerlingafleesproef; geen fysieke instrumentbediening |
| .010 T2 | correctie, aangrenzende stappen en afronding | geen bewijs van significante notatie of waargenomen strategie |
| .010 T3 | interval, breedte en toetswaarde | geen kans-/standaardonzekerheidsclaim |
| .010 T4 | gecombineerde grenzen, open bovengrens en inverse budget | alleen expliciete deterministische foutmodellen |
| .010 T5 | extremen, verschilbesluit en instrumentbudgetten | vrij beargumenteerd betoog valt buiten automatische bronclaim |
| .001 T1–T3 | bestaande 4G-herkenning, omrekening en selectie | geen echte instrumentbediening; bestaande inhoud behouden |
| .001 T4 | marges, bereik, resolutie, verzameling en snelste keuzes | vrije toelichting niet automatisch beoordeeld |
| .001 T5 | controleberekening apart | eigen methode en alle zeven rubriccriteria vereisen docent |
| .002 open schatten | eenheidsdimensie, taakband, referentiecoherentie | referentiekeuze, andere aannamen en argumentatie vereisen docent |

Een juist getal is nooit automatisch het bewijs voor een volledig open plan.
Bij .010 moet de vrijgave expliciet besluiten of het beoogde T5-doel de huidige
begrensde numerieke onderbouwing omvat. Als een eigen vrij betoog noodzakelijk
blijft, krijgt ook die T5 een docentroute en geen automatische volledige GO.

## Presentatie en antwoordcontract

Nieuwe bronvormen: SVG-schaal, meerledige getalvelden met afzonderlijke beslissingen,
instrumentkaarten, planrubric en lokaal antwoorddossier. Productie heeft nog geen
centrale bundelcorrector of presentatie voor deze vormen. Integreer later één
samengesteld antwoordtype in de bestaande centrale corrector en worker. Geen
parallelle productie-engine. Elk deel krijgt specifieke feedback; de primaire
juistheid is een EN-voorwaarde voor alle vereiste delen. Gebruik native velden
met labels, vaste eenheid en exacte rationale invoer. Houd weergavegetallen en
interne antwoordmodellen gescheiden zoals in `publicQuestion`.

Bewaar eerste ingediende antwoord, hulpstatus op dat moment en latere versies
apart. Het tonen van antwoordgevende controledata is hulp voor latere versies.
Een latere goedgekeurde verbetering herschrijft de eerste zelfstandige prestatie
niet. Een onbeoordeeld plan is geen fout en geen goed antwoord: resultaat 1.0
kent geen pending-waarde. Dus geen fictieve boolean exporteren. Houd het plan
buiten productieresultaten totdat een expliciet sessieontwerp beoordeling vóór
finale resultaatvorming ondersteunt. Deze bronronde beslist dat ontwerp niet.
Een eventueel apart lokaal dossier is geen geldig resultaat-1.0-bestand.

Docentfeedback in het prototype is een lokale notitie, geen geauthenticeerde
identiteit. Er is geen externe leerlingdataverwerking nodig. Voor productie moet
wel worden besloten hoe een docent op hetzelfde apparaat een concrete versie
beoordeelt, hoe wijzigingen zichtbaar blijven en wanneer dat primaire credit
mag opleveren. Niet vervangen door een ingevuld-vinkje of AI-tekstbeoordelaar.

## G1/G2/G3 en compatibiliteit

Behoud G1-promotie en recente prestatie op de actuele tier. Voeg het afzonderlijk
geteste signaalregister uit `bewijsvoorstel.mjs` alleen na inhoudelijk besluit toe.
Ondersteunings- en consolidatievragen op een lagere signaaltier mogen het register
bijwerken, maar geen hogere-tierpromotie leveren. Definieer per signaal de primaire
vaardigheid, minimale inhoudstier, inhoudsidentiteit, onafhankelijke eerstestatus,
vervaltermijn en eventuele docentbeslissing. Metadata alleen zijn geen bewijs:
vragen moeten die handelingen zichtbaar vereisen.

G3 heeft eigen na-startbewijs nodig. Bij verouderde basis-signalen moet de planner
ze opnieuw bereikbaar aanbieden, zonder de huidige tien-beurtenreeks als bewijs
van volledige dekking voor te stellen. Test wachttijd, afbreken, hervatten,
herhaling, hulp en meerdere geselecteerde doelen. De zuivere bronmodeltests tonen
het gewenste gedrag, geen al voltooide plannerintegratie.

De huidige 60 IDs, histories, eerste-beheersingsledger, plannerstatus en resultaat-
1.0-ontvanger blijven behouden. Nieuwe productieversie pas bij latere vrijgave.
Voor alleen .010 ligt **2.9.0** voor de hand; .001 later **2.10.0**, of beide in
2.9.0 als alle onafhankelijke poorten tegelijk gereed zijn. Geen versienummer
vannacht wijzigen. Nieuwe cohort-/varianttabellen en herstelregistratie toevoegen;
actieve 2.8.0-sessies blijven hun eigen generator gebruiken. Bevries de 2.8.0-
baseline vóór integratie, zonder historische makers/fixtures te herschrijven.
Onbekende prototypeversies nooit als productiesessie inlezen.

## Verplichte vrijgavecontroles

1. Afzonderlijke docent-/leerlingbeoordeling van alle vormen, tegenvoorbeelden en
   primaire bewijsclaims; leesbaarheid op echte apparaten. Geen zelfreview als
   onafhankelijke didactische vrijgave opvoeren.
2. Niet-visuele route voor schaalvragen inhoudelijk ontwerpen en met een
   schermlezer beoordelen; een tekst die het aflezen voorrekent telt niet als
   visueel bewijs. Label zulke alternatieve bewijsroutes expliciet.
3. Centrale bundelcorrector, workerprojectie, hints, eerste antwoord, verbeteringen,
   conceptinvoer, geblokkeerde opslag en herstel testen. Geen verborgen oplossingen
   in publieke vraagmodellen of opslag.
4. Gerichte Chromium én echte WebKit op 390/1280, later de bestaande relevante
   375/430/768-breedtes binnen bestaande limieten. Toetsenbord, focusvolgorde,
   schermlezer, contrast, labels, schaalgrootte, afkapping, lange feedback,
   invoerbaarheid, eenheden en afwezigheid van externe verzoeken. Een Chromium-
   screenshot alleen bewijst dit niet allemaal.
5. Snelle modellen, beide `--check`-bouwcontroles en repositorycontrole. Bij de
   uiteindelijke geïntegreerde kandidaat één aparte volledige bestaande
   Rekenlab-workflow, inclusief historische compatibiliteit en relevante browsers.
   Ontbrekende/skipped checks zijn geen groen bewijs. Geen limieten verhogen.

De bestaande workflow `rekenlab.yml` heeft `workflow_dispatch` en kan dus op een
branch volledig draaien. De drie bron-PR's vormen nog geen geïntegreerde kandidaat;
een zware volledige productie-/browserrun nu zou de nieuwe prototypepresentaties
niet automatisch dekken. Daarom hier geen volledige workflow gestart en geen
publicatieworkflow aangeroepen. Nieuwe modeltests zijn wel aan de bestaande
modelingang toegevoegd; `(volledig)`-tests worden in de snelle set overgeslagen.

## Volgorde naar 61 en 62

Eerst .010 als kandidaat voor 61: didactische doelbegrenzing T5 bevestigen,
T1-toegankelijkheid oplossen, onafhankelijke vrijgave verkrijgen, samengestelde
invoer en signaalbehoud integreren, 2.8.0-behoud en vereiste groene checks aantonen.
Geen automatische activering op grond van dit bron-GO.

Daarna .001 voor 62: T4 onafhankelijk accepteren, een concrete docentroute voor
T5 inclusief eerste antwoord en hulpstatus vrijgeven en de sessie-/exportgrens
voor onbeoordeelde plannen oplossen. Alternatief is een expliciet inhoudelijk
besluit om het doel te versmallen; dat mag niet stilzwijgend gebeuren. .002 blijft
voorlopig een apart open prototype en is geen verborgen 63e vaardigheid.
