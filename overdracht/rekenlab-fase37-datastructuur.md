# Fase 37 — ontwerp voor een centrale vaardighedencatalogus

**Alleen een voorstel.** Dit document maakt geen bankbestanden voor de runtime, importeert geen nieuwe vaardigheden en wijzigt geen opgeslagen leerlinggegevens. Zie het [analyseverslag](rekenlab-fase37-centrale-vaardighedenbank.md) voor bronnen, ontbrekende gegevens en bouwvolgorde, en de [CSV-matrix](rekenlab-fase37-vaardighedenmatrix.csv) voor de twintig bestaande IDs.

## 1. Houd zes soorten gegevens uit elkaar

| Entiteit | Identiteit en inhoud | Belangrijkste relaties en validatie |
|---|---|---|
| Brondocument | Bron-ID, titel, eigenaar/auteur, vindplaats, versie/datum, bestandsdigest, rechten en exacte pagina/paragraaf/recordverwijzing | Een bron kan een aangeleverd plan, gecontroleerde dataset of bestaande code zijn. Een codebron bewijst implementatie, niet automatisch een onderwijsnorm |
| Centrale vaardigheid | Onveranderlijke bron-ID of later goedgekeurde stabiele ID; exacte brontekst plus eventuele apart beoordeelde korte omschrijving; wat valt er wel/niet onder; domeinrelaties; status | Scopevoorbeelden/niet-voorbeelden, voorkennis, generatorbindings en bewijsprofiel verwijzen naar versieerbare records. Nog niet gevonden brongegevens blijven afwezig, niet verzonnen |
| Leerjaardoel | Eigen oorspronkelijke doel-ID en tekst, bron, onderwijsfase, jaar/leerroute voor zover werkelijk vermeld, betekenis zoals aanbod/herhaling/beoogde beheersing | Veel-op-veel met centrale vaardigheden. Groep 5–8 en vmbo 1–4 zijn de doelgroep van het project, niet automatisch acht gelijksoortige normniveaus of verplichte jaarplaatsingen |
| Inhoudelijke generatorfamilie | Familie-ID/naam uit de nog te leveren catalogus, wiskundig model, grenzen, varianten, antwoordvormen en bron | Niet hetzelfde als technische module A/B/C of een skillId. Eén familie kan meerdere primaire vaardigheden bedienen; één vaardigheid kan meerdere families nodig hebben |
| Technische generatorbinding | Verwijzing naar familie én runtime-generator-ID/versie, ondersteunde primaire vaardigheid, variant-/tier-/featurevoorwaarden, antwoord- en presentatietype | Elke concrete vraag houdt één primaire skillId. Ondersteunende vaardigheden leveren geen automatische beheersingscredit. Dezelfde seed en oude versie blijven reproduceerbaar |
| Koppel-/reviewrecord | Lokale ID, kandidaat- of bevestigde centrale relatie, bronankers, relatieprecisie, reviewer, besluitdatum en toepasselijke versies | Een kandidaatmatch is geen runtime-alias, een bewezen gelijkwaardigheid of een migratieopdracht. Leerjaardoel- en familieverbindingen krijgen eveneens een expliciete bron/status |

Bronrecord en menselijke beoordeling horen bij een versieerbare inhoudelijke catalogus, niet bij individuele leerlingvoortgang. Die voortgang blijft apart per bestaande skillId, met de actuele status, het historische eerste feit en de G3-herhalingscontrole. Cataloguswijzigingen mogen die drie registraties niet impliciet herschrijven.

## 2. Voorstel voor velden en statussen

De onderstaande namen zijn **ontwerpvelden**, geen nieuw geactiveerd contract. Zij moeten vóór implementatie worden afgestemd op de werkelijk ontvangen bronnen.

| Record | Voorgestelde minimale velden |
|---|---|
| Catalogusmanifest | `catalogueSchemaVersion`, `bankVersion`, `status`, `sourceRefs`, `declaredCounts`, `verifiedCounts`, `domains`, `reviewedBy`, `reviewedAt` |
| Vaardigheid | `id`, `sourceText`, `displayLabel`, `scopeIncludes`, `scopeExcludes`, `examples`, `counterexamples`, `domainRefs`, `prerequisiteRefs`, `generatorBindingRefs`, `difficultyDescriptorRef`, `evidenceProfileRef`, `status`, `sourceRefs` |
| Leerjaardoel | `id`, `sourceText`, `educationPhase`, `yearLabel`, `trackLabel`, `placementMeaning`, `sourceRefs`, `status` |
| Vaardigheid-doelrelatie | `skillRef`, `gradeGoalRef`, `relation` (bijvoorbeeld deel/geheel/overlap), `sourceRefs`, `reviewStatus` |
| Familie | `id`, `sourceName`, `mathematicalModel`, `scopeIncludes`, `scopeExcludes`, `variantDefinitions`, `answerKinds`, `domainRefs`, `sourceRefs`, `status` |
| Generatorbinding | `familyRef`, `skillRef`, `runtimeGeneratorId`, `generatorVersion`, `allowedVariants`, `tierFeatureConditions`, `presentationKinds`, `answerKinds`, `evidenceProfileRef`, `testRefs` |
| Mapping | `localSkillId`, `centralLinks`, `gradeGoalLinks`, `mappingVersion`, `evidenceTransferPolicy`, `reviewedBy`, `reviewedAt`, `sourceRefs` |
| Link | `targetRef`, `relation`, `reviewStatus`, `sourceRefs`, `rationale` |
| Voorkennis-edge | `skillRef`, `prerequisiteRef`, `kind`, `conditionDescription`, `diagnosticTrigger`, `sourceRefs`, `reviewStatus` |

Voorstel voor eenduidige reviewstatussen: `confirmed` = bevestigd op basis van bronmateriaal en inhoudelijke beoordeling; `provisional` = kandidaat, nog te valideren; `unresolved` = ontbrekend/niet te bepalen. Gebruik daarnaast een afzonderlijke implementatiestatus, zoals `notImplemented` of `implementedPrototype`. Zo is “het bestaat in code” niet hetzelfde als “het is curriculumgevalideerd”.

De aantallen uit het plan horen in `declaredCounts`; aantoonbaar gelezen en beoordeelde records in `verifiedCounts`. Die mogen verschillen. Het manifest is geen opdracht om precies 157 bijna gelijke records of 348 willekeurige jaarlabels te produceren. Het doel is brongetrouwe inhoud, niet een vooraf dichtgetimmerde telling.

Dit is het type leeg, niet-uitvoerbaar inventarisoverzicht dat bij de huidige bronpositie past:

```json
{
  "status": "unresolved",
  "declaredCounts": {
    "centralSkills": 157,
    "gradeGoals": 348,
    "generatorFamilies": 35
  },
  "verifiedCounts": {
    "centralSkillRecordsAvailable": 0,
    "gradeGoalRecordsAvailable": 0,
    "plannedFamilyRecordsAvailable": 0,
    "implementedLocalSkills": 20
  },
  "centralSkills": [],
  "gradeGoals": [],
  "plannedFamilies": []
}
```

Er komen dus geen 157 lege vaardigheidsrecords met verzonnen IDs. De bekende domeinnamen kunnen als projectindeling worden beschreven; hun exacte relaties met ontbrekende centrale records blijven oningevuld.

## 3. Voorkennis heeft een type en een voorwaarde

- `necessary`: een inhoudelijk noodzakelijke basis voor de begrensde taak. Een edge kan uitsluitend gelden voor bepaalde varianten of features. Zij is geen stilzwijgende algemene toegangsblokkade tot de hele vaardigheid.
- `supporting`: helpt bij een strategie of uitvoering; ontbrekende beheersing sluit andere geldige oplossingsroutes niet uit.
- `diagnostic`: een te toetsen hypothese met een passende vervolgvraag, bij een herhaald foutpatroon. Leg vast welke inhoud bevraagd wordt, wat succes/falen wel/niet betekent en hoe terugkeer plaatsvindt.

Een `conditionDescription` is voorlopig beoordeelde tekst. De selectie van een eventuele declaratieve technische conditievorm is een latere ontwerpbeslissing; dit document introduceert geen uitvoerbare expressietaal of tweede moeilijkheidsengine. De uiteindelijke uitvoering moet de bestaande `features` gebruiken, geen concurrerende leerlingniveauscore.

De huidige `prerequisites`-lijsten mogen niet automatisch als `necessary` worden geïmporteerd. Het onderscheid tussen lijst en `prerequisiteFor()` staat per lokale vaardigheid in de CSV. Een noodzakelijkheidsdiagram moet op blokkadecycli worden gecontroleerd; ondersteunende/diagnostische edges krijgen eigen regels. Ongeacht de bron blijven G1’s begrenzing, terugkeer, wachttijd en gemengde reeksen noodzakelijke runtime-invarianten.

## 4. Moeilijkheid, bewijs en jaarplaatsing zijn aparte assen

Behoud de vijf bestaande tiers per vaardigheid. Beschrijf per toegelaten variant-tier-combinatie het getalgebied, noodzakelijke bewerkingen, procedurestappen, strategieaanbod, conceptuele structuur, representatie, context en voorkennis. Leg vast welke combinaties niet zijn toegestaan. Eerst moeten onder andere de in de analyse genoemde verschillen bij b.equivalent/b.simplify tussen descriptor en code worden beoordeeld.

`difficultyDescriptorRef` beschrijft de taak. `evidenceProfileRef` verwijst naar de passende inhoudsdekking en bestaande configuratie van zelfstandig bewijs. `gradeGoalLinks` beschrijft een onderbouwde curriculumrelatie. Geen van deze drie mag uit de andere worden afgeleid zonder bron en besluit. Een hogere tier betekent niet automatisch een hoger leerjaar, 1F/1S/2F of bewijs voor alle onderliggende doelen.

De huidige G2-dekking gebruikt `contentKey` en `coverageKey`. Het bankontwerp moet daarom per vaardigheid benoemen wat een essentieel verschil is en wat alleen presentatie is. Een ander verhaal, een omgewisselde onbekend-positie of een tweede schrijfwijze kan niet vanzelf de bewijseis invullen. Inhouds-/herhalingsdrempels blijven experimentele engineconfiguratie, geen in de bron verzonnen onderwijsnormen.

## 5. Mapping zonder hernoemen of voortgang kopiëren

Een voorbeeld van de **huidige onbekende koppeling**, niet van een centrale definitie:

```json
{
  "localSkillId": "a.mul",
  "centralLinks": [],
  "gradeGoalLinks": [],
  "reviewStatus": "unresolved",
  "candidateConceptStatus": "provisional",
  "evidenceTransferPolicy": "none",
  "reviewedBy": null
}
```

Een latere bevestigde link moet onderscheid maken tussen equivalent, beperkter, breder en gedeeltelijk overlappend. Meerdere links kunnen ieder een andere relatie en zekerheid hebben. Een één-op-één-ID-koppeling is niet hetzelfde als bewezen overdraagbaarheid van historische beheersing.

Behoud bestaande lokale IDs als runtime-identiteit voor bestaande opgaven, scores, eerste feiten en herhalingscontroles. Een centrale verwijzing kan later eerst alleen catalogusmetadata zijn. Beoordeel vóór introductie van een nieuwe runtime-ID of daarmee niet dezelfde bevestigde vaardigheid dubbel wordt geregistreerd/aangeboden. Voor de twintig bestaande IDs wordt geen vervangende sleutel aangemaakt.

Bij splitsing van bijvoorbeeld c.graph of a.remainder blijft oud bewijs onder de oorspronkelijke samengestelde vaardigheid staan. Nieuwe subvaardigheden beginnen zonder verzonnen historische mastery. De vier grafiekcomponentoordelen kunnen later aanvullende informatie zijn, maar zijn zonder aparte bewijseis geen twaalf zelfstandige antwoorden of eerste-beheersingsfeiten voor c.point/c.formula.

Nieuwe mappings moeten idempotent en versiegebonden zijn. Herhaald toepassen mag geen nieuwe sessie-, vraag-, antwoord- of eerste-beheersingsgebeurtenissen creëren. Historische exports en hun betekenis blijven gelijk. Beperk toekomstig metadata-/adapterwerk tot een afzonderlijk goedgekeurde stap; een mogelijke wijziging aan resultaatcontract 1.0 vraagt eerst een apart impactbesluit. Rekenhuis wordt niet gewijzigd.

## 6. Toelatingscriteria vóór technische implementatie

1. **Bron:** ieder record heeft een vindbare bron, versie, exacte omschrijving en eigenaar/reviewer. Een doel heeft geen verzonnen jaar/leerroute. Onopgeloste records zijn niet actief in de oefenselectie.
2. **Identiteit:** IDs zijn uniek, stabiel en niet afgeleid van een veranderlijk label/tier/leerjaar. Verwijzingen bestaan; verwijderen of hergebruiken van een historisch ID is niet toegestaan.
3. **Afbakening:** voorbeelden/niet-voorbeelden en overlapbesluiten zijn beoordeeld. Twee labels voor dezelfde inhoud worden geen dubbele beloonbare vaardigheden. Brede samengestelde doelen krijgen expliciete scope.
4. **Voorkennis:** iedere edge heeft soort, motivatie en zo nodig taakvoorwaarde/fouttrigger. Noodzakelijke cycli worden afgewezen of eerst inhoudelijk opgelost. Geen automatisch slot uit een oude fallbacklijst.
5. **Generatoren:** de catalogus verklaart hoe de 35 inhoudelijke families zich verhouden tot concrete technische fabrieken. Iedere toegelaten binding levert exact één primaire skillId, passende features en een gedeelde corrector.
6. **Bewijs:** iedere vaardigheid heeft beoordeelde inhoudsvariatie; cosmetiek telt niet als conceptdekking. Actuele beheersing, historisch eerste feit en G3-herhaling blijven gescheiden.
7. **Compatibiliteit:** de bestaande twintig IDs, oude generatorversies, opgeslagen G1/G2/G3-sessies, routes, controle-referentietiers, events en exports blijven bruikbaar. De huidige herstel-whitelist moet nieuwe toegelaten IDs kennen voordat zij in voortgang kunnen verschijnen.
8. **Tests:** onafhankelijke wiskundige orakels en grensgevallen, reproducibiliteit, nieuwe bindings-/voorwaardetests, foutdiagnose, idempotente mappings, geen onbewezen kindmastery, alle G1/G2/G3-regressies, contract 1.0 en passende browser/toegankelijkheidsproeven.
9. **Besluit:** eigenaar beoordeelt de inhoudelijke bank én de beperkte technische implementatiescope. Publicatie/merge is een afzonderlijke toestemming. Dit document levert geen van beide toestemmingen.

## 7. Voorstel voor een latere, kleine invoeringsroute

Eerst de aangeleverde brondatasets versieerbaar onder `bronnen/` beheren en uitsluitend valideren; een eventuele bestandsindeling wordt later besloten. Daarna een beperkte bevestigde selectie als catalogusmetadata aan de twintig bestaande IDs koppelen, zonder historische sleutelwijziging. Controleer met echte snapshots dat toevoegen van metadata geen voortgang verwijdert of beloning verdubbelt. Pas vervolgens per goedgekeurde bouwronde inhoud en bindings toevoegen, met eigen tests en PR.

Dit is geen voorstel voor een tweede parallelle adaptieve engine, automatische bankgeneratie, nieuwe server of verborgen uitrol. Er worden in fase 37 alleen dit ontwerp, de analyse en de matrix opgeleverd. Na beoordeling wacht de uitvoering op expliciet akkoord voor de volgende stap.
