# Ideeënregister Techniek — animatiegerichte labs

Datum: 2026-11-22. Status: **ideeën, geen bouwopdrachten**. Doelgroepen: vmbo, mbo en hbo (per module nader bepalen). Dit register is aanvullend op `overdracht/ideeenregister-nieuwe-labs.md`. Bestaande labs en open PR's moeten vóór uitvoering op overlap worden gecontroleerd.

## Ontwerpprincipes

- Voorkeur voor bewegende doorsneden, duidelijke materiaal-/energie-/krachtstromen, pauzeren, stap-voor-stap, vertraagd afspelen en zoom.
- Variabelen moeten werkelijk effect hebben op de animatie en op metingen/grafieken; geen decoratieve sliders.
- Modellen zijn didactische vereenvoudigingen: maak aannames, grenzen en veiligheidsrisico's zichtbaar.
- Mobiel: één duidelijke machinevisualisatie met uitklapbare bediening; desktop: daarnaast grafieken en componentinformatie.
- Geen gevaarlijke praktijkinstructies: las-, elektrische, druk- en machineveiligheid expliciet en onder toezicht.
- Werkvormen volgens Oefenlab: Vrij proberen, Uitleg en Oefenen; geen automatische publicatie op basis van dit register.

## Voorgestelde eerste ontwikkelclusters

1. **Motorenlab:** tweetakt, viertakt, diesel, Wankel; zuiger/klep/krukas, druk-volume, toerental en timing.
2. **Stoom- en thermodynamicalab:** stoommachine, Stirling, turbine, warmte en arbeid.
3. **Laslab:** MIG/MAG, TIG, BMBE, punt- en laserlassen; smeltbad, gas, warmte, defecten; uitsluitend simulatie.
4. **Hydraulieklab:** pompen, ventielen, cilinders, graafarm; druk, debiet, kracht.
5. **Transmissielab:** tandwielen, koppeling, differentieel, versnellingsbak; koppel, toerental.
6. **Warmtepomplab:** compressor, condensor, expansieventiel, verdamper; COP en energiestromen.
7. **Elektromotorlab:** DC, BLDC, inductie, regeling en magnetische velden.
8. **PLC- en automatiseringslab:** sensoren, actuatoren, logica, storingsdiagnose.

## Ideeëncatalogus

Elke regel is een mogelijke animatiemodule, niet automatisch een afzonderlijke websiteapp. IDs zijn stabiel binnen dit register. Kolom 'zichtbaar' geeft het primaire animatieobject; meetvariabelen worden bij uitwerking bepaald.

### Motoren en aandrijving

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-001 | Tweetakt-benzinemotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-002 | Viertakt-benzinemotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-003 | Viertakt-dieselmotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-004 | Wankelmotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-005 | Stirlingmotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-006 | Stoommachine met schuif | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-007 | Compound-stoommachine | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-008 | Stoomturbine | [Proefversie](../site/techniek/turbinelab/#stoomturbine/vrij). Zie [Turbinelab](turbinelab.md). |
| T-009 | Gasturbine | [Proefversie](../site/techniek/turbinelab/#gasturbine/vrij). Zie [Turbinelab](turbinelab.md). |
| T-010 | Straalmotor | [Proefversie](../site/techniek/turbinelab/#straalmotor/vrij). Zie [Turbinelab](turbinelab.md). |
| T-011 | Turbopropmotor | [Proefversie](../site/techniek/turbinelab/#turboprop/vrij). Zie [Turbinelab](turbinelab.md). |
| T-012 | Raketmotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-013 | Elektromotor DC | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-014 | Borstelloze DC-motor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-015 | Asynchrone draaistroommotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-016 | Stappenmotor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-017 | Hybride aandrijflijn | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-018 | Regeneratief remmen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Overbrengingen en mechanica

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-019 | Tandwielpaar | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-020 | Planetaire tandwielkast | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-021 | Handgeschakelde versnellingsbak | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-022 | Automatische transmissie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-023 | Differentieel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-024 | Koppeling | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-025 | CVT-transmissie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-026 | Kettingen en riemen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-027 | Nokkenas en klepbediening | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-028 | Kruk-drijfstangmechanisme | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-029 | Vierstangenmechanisme | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-030 | Cardankoppeling | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-031 | Lagers en smering | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-032 | Vliegwiel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-033 | Remschijf en remklauw | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-034 | Trommelrem | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-035 | Vering en schokdemper | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-036 | Trillingen en resonantie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Lassen en metaalbewerking

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-037 | MIG/MAG-lassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-038 | TIG-lassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-039 | BMBE-elektrodelassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-040 | Puntlassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-041 | Laserlassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-042 | Autogeen lassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-043 | Onderpoederlassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-044 | Wrijvingsroerlassen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-045 | Soldeerprocessen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-046 | Snijbranden | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-047 | Plasmasnijden | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-048 | Lasnaadfouten en inspectie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-049 | Draaibank  [In ontwikkeling](../site/techniek/verspaningslab/#draaibank/vrij). Zie [Verspaningslab](verspaningslab.md). |
| T-050 | Frezen  [In ontwikkeling](../site/techniek/verspaningslab/#freesmachine/vrij). Zie [Verspaningslab](verspaningslab.md). |
| T-051 | CNC-verspaning  [In ontwikkeling](../site/techniek/verspaningslab/#cnc/vrij). Zie [Verspaningslab](verspaningslab.md). |
| T-052 | Boren en tappen  [In ontwikkeling](../site/techniek/verspaningslab/#boren-tappen/vrij). Zie [Verspaningslab](verspaningslab.md). |
| T-053 | Plaatbuigen  [In ontwikkeling](../site/techniek/fabricagelab/#plaatbewerking/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-054 | Walsen  [In ontwikkeling](../site/techniek/fabricagelab/#walsen/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-055 | Gieten  [In ontwikkeling](../site/techniek/fabricagelab/#metaalgieten/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-056 | Smeden  [In ontwikkeling](../site/techniek/fabricagelab/#smeden/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-057 | Warmtebehandeling staal | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Hydrauliek en pneumatiek

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-058 | Hydraulische pers | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-059 | Hydraulische graafarm | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-060 | Hydraulische pomp | [Deels, tandwielpomp als verdringer](../site/techniek/pompenlab/#tandwielpomp/vrij). Zie [Pompenlab](pompenlab.md). |
| T-061 | Hydraulische motor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-062 | Drukbegrenzingsventiel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-063 | Richtingsventiel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-064 | Hydraulische rem | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-065 | Hydraulische lift | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-066 | Pneumatische cilinder | [Proefversie](../site/techniek/pneumatieklab/#cilinders/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-067 | Pneumatische logica | [Deels, handbediende schakelingen met eindstanduitlezing](../site/techniek/pneumatieklab/#schakelingen/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-068 | Compressor | [Proefversie](../site/techniek/pneumatieklab/#compressor/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-069 | Persluchtbehandeling | [Proefversie](../site/techniek/pneumatieklab/#persluchtbehandeling/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-070 | Vacuümgrijper | [Proefversie](../site/techniek/pneumatieklab/#vacuum/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-071 | Lekdetectie | [Deels, druk- en debietdiagnose in een lesgeval](../site/techniek/pneumatieklab/#diagnose/vrij). Zie [Pneumatieklab](pneumatieklab.md). |

### Energie en installaties

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-072 | Warmtepomp | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-073 | Koelkast | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-074 | Airconditioning | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-075 | CV-ketel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-076 | Warmtewisselaar | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-077 | Warmtenet | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-078 | Zonneboiler | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-079 | Zonnepaneel en omvormer | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-080 | Windturbine | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-081 | Waterkrachtcentrale | [Proefversie](../site/techniek/turbinelab/#centrales/vrij). Zie [Turbinelab](turbinelab.md). |
| T-082 | Gasturbinecentrale | [Proefversie](../site/techniek/turbinelab/#centrales/vrij). Zie [Turbinelab](turbinelab.md). |
| T-083 | Stoomcyclus Rankine | [Deels, vaste Rankine-referentiekring](../site/techniek/turbinelab/#centrales/vrij). Zie [Turbinelab](turbinelab.md). |
| T-084 | WKK-installatie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-085 | Waterstofelektrolyser | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-086 | Brandstofcel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-087 | Accu en batterijmanagement | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-088 | Transformator | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-089 | Driefasennet | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-090 | Laadpaal | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-091 | Netbalancering | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Elektrotechniek en elektronica

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-092 | Relais en contactor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-093 | Ster-driehoekschakeling | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-094 | Frequentieregelaar | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-095 | Gelijkrichter | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-096 | H-brug | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-097 | PWM-motorregeling | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-098 | Schakelende voeding | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-099 | Sensoren inductief capacitief optisch | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-100 | PLC-ladderlogica | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-101 | PID-regeling | [In ontwikkeling, PID met begrenzing en afzonderlijke bijdragen](../site/techniek/regeltechnieklab/#pid/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). |
| T-102 | Encoder en toerentalmeting | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-103 | Oscilloscoop | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-104 | Aardlekschakelaar | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-105 | Zekering en automaat | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-106 | Elektrische foutdiagnose | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Bouw en civiele techniek

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-107 | Krachten in vakwerkbrug | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-108 | Boogbrug | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-109 | Hangbrug | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-110 | Betonwapening | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-111 | Voorgespannen beton | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-112 | Fundering en paalbelasting | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-113 | Hijskraan en stabiliteit | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-114 | Katrollen en takels | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-115 | Bouwlift | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-116 | Ventilatiesysteem | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-117 | Riolering en sifon | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-118 | Waterzuivering | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-119 | Sluiswerking | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-120 | Dijk en grondwater | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-121 | Isolatie en koudebrug | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Productie en automatisering

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-122 | Industriële robotarm | [In ontwikkeling, bedienbare 3D-arm](../site/techniek/roboticalab/#bedienen/vrij). Zie [Roboticalab](roboticalab.md). |
| T-123 | Pick-and-place  [In ontwikkeling](../site/techniek/productielab/#pick-and-place/vrij). Zie [Productielab](productielab.md). |
| T-124 | Transportband  [In ontwikkeling](../site/techniek/productielab/#transportband/vrij). Zie [Productielab](productielab.md). |
| T-125 | Sorteermachine  [In ontwikkeling](../site/techniek/productielab/#sorteermachine/vrij). Zie [Productielab](productielab.md). |
| T-126 | Verpakkingslijn  [In ontwikkeling](../site/techniek/productielab/#verpakkingslijn/vrij). Zie [Productielab](productielab.md). |
| T-127 | 3D-printen FDM  [In ontwikkeling](../site/techniek/fabricagelab/#fdm/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-128 | 3D-printen resin  [In ontwikkeling](../site/techniek/fabricagelab/#sla-sls/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-129 | Spuitgieten  [In ontwikkeling](../site/techniek/fabricagelab/#spuitgieten/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-130 | Extrusie  [In ontwikkeling](../site/techniek/fabricagelab/#extrusie/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-131 | Lasergraveren | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-132 | Digitale tweeling productielijn  [Deels, virtuele lijnbouwer](../site/techniek/productielab/#lijnbouwer/vrij). Zie [Productielab](productielab.md). |
| T-133 | OEE en bottlenecks  [In ontwikkeling](../site/techniek/productielab/#knelpunten/vrij). Zie [Productielab](productielab.md). |
| T-134 | Machineveiligheid | [Deels, virtuele zones en botsingscontrole](../site/techniek/roboticalab/#robotcel/vrij). Zie [Roboticalab](roboticalab.md). |
| T-135 | Predictief onderhoud | [Deels, diagnose op conditiegegevens zonder levensduurvoorspelling](../site/techniek/storingsdiagnoselab/#thermografie/vrij). Zie [Storingsdiagnoselab](storingsdiagnoselab.md). |

### Voertuigen en mobiliteit

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-136 | Stuurbekrachtiging | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-137 | ABS-remsysteem | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-138 | ESP-stabiliteitsregeling | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-139 | Elektrische auto aandrijving | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-140 | Fietsversnellingen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-141 | Fietsremmen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-142 | Treintractie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-143 | Luchtrem trein | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-144 | Scheepsschroef | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-145 | Roerwerking | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-146 | Vliegtuigvleugel lift | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-147 | Landingsgestel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Procesindustrie en meettechniek

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-148 | Destillatiekolom | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-149 | Verdamper en condensor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-150 | Centrifugaalpomp | [Proefversie](../site/techniek/pompenlab/#centrifugaalpomp/vrij). Zie [Pompenlab](pompenlab.md). |
| T-151 | Cavitatie | [Proefversie](../site/techniek/pompenlab/#cavitatie/vrij). Zie [Pompenlab](pompenlab.md). |
| T-152 | Mengreactor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-153 | Filtratie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-154 | Centrifuge | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-155 | Warmtebalans | [Deels, thermische balans van één ruimte](../site/techniek/regeltechnieklab/#temperatuur/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). |
| T-156 | Debietmeting | [Deels, virtuele debietmetingen in hydrauliek en pneumatiek](../site/techniek/storingsdiagnoselab/#hydraulisch/vrij). Zie [Storingsdiagnoselab](storingsdiagnoselab.md). |
| T-157 | Niveauregeling | [In ontwikkeling, tank met massabalans](../site/techniek/regeltechnieklab/#niveau/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). |
| T-158 | Drukregeling | [Deels, vaste drukregelaar in persluchtbehandeling](../site/techniek/pneumatieklab/#persluchtbehandeling/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-159 | Processtoringen | [Deels, zes pneumatische storingen](../site/techniek/pneumatieklab/#diagnose/vrij). Zie [Pneumatieklab](pneumatieklab.md). Ook [Deels, systematische diagnose en herhaalmeting](../site/techniek/storingsdiagnoselab/#systematisch/vrij). Zie [Storingsdiagnoselab](storingsdiagnoselab.md). |
| T-160 | P&ID lezen | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-161 | Regelkring afstellen | [In ontwikkeling, drie praktijkprocessen en tweede-ordebenchmark](../site/techniek/regeltechnieklab/#tuners/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). |


## Intake en kwaliteitscriteria

Per module vastleggen: doelgroep en niveau, leerdoelen, onderdelen en bewegingsfasen, minimaal drie zinvolle instelbare parameters (waar fysisch mogelijk), relevante meetwaarden/grafieken, aannames en modelgrenzen, veiligheidscontext, animatietechniek (SVG/Canvas/WebGL), bronverwijzingen, toetsvragen, toegankelijkheid, mobiel ontwerp en mogelijke herbruikbare engine.

## Prioritering

**P1:** Motorenlab (tweetakt/viertakt), Stoommachinelab, Laslab, Hydraulieklab, Transmissielab. **P2:** Warmtepomp, elektromotoren, PLC, productie, energietechniek. **P3:** specialistische mbo/hbo-modules na validatie van de animatie-engine. Eerst één hoogwaardige technische doorsnede als kwaliteitsproef; voorkom tientallen oppervlakkige labs.
