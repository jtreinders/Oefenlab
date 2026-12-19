# Ideeënregister Techniek — animatiegerichte labs

De [beoordeling van sessie 5](KWALITEITSRAPPORT-SESSIE-5.md) legt voor #1290 vast waar bediening, aflezen met het beeld en vakinhoudelijke toetsing nog tekortschieten. De tweede techniekronde is meegenomen in het advies. Bestaande werkissues houden het vervolg bij, waaronder [#1398](https://github.com/jtreinders/Oefenlab/issues/1398) voor Pompen en [#1406](https://github.com/jtreinders/Oefenlab/issues/1406) voor overlap tussen installaties, warmtepompen en transformatoren.

Datum: 2026-11-22. Status: **ideeën, geen bouwopdrachten**. Doelgroepen: vmbo, mbo en hbo (per module nader bepalen). Dit register is aanvullend op `overdracht/ideeenregister-nieuwe-labs.md`. Bestaande labs en open PR's moeten vóór uitvoering op overlap worden gecontroleerd.

Bijgewerkt voor [werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290).
**Gerealiseerd** betekent hier gebouwd en gemerged als onderwijsmodel. **Deels** verwijst naar de geleverde proef met een beperktere reikwijdte. De bijbehorende tegels staan als **In ontwikkeling** in de catalogus. De publicatiestatus staat in het werkplan.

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
| T-002 | Viertakt-benzinemotor | [Proef](../site/techniek/motorenlab/index.html?motor=viercilinder) · Gerealiseerd in Motorenlab. Uitgebreid met vier cilinders en ontstekingsvolgorde 1–3–4–2. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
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
| T-016 | Stappenmotor | [Proef](../site/techniek/mechanismenlab/#actuator/vrij) · In ontwikkeling. Stappenmotor en gemiste stappen bij tegenkracht. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-017 | Hybride aandrijflijn | Gerealiseerd · [Elektrische-voertuigenlab](../site/techniek/elektrische-voertuigenlab/#hybride/vrij) · [#1305](https://github.com/jtreinders/Oefenlab/pull/1305). |
| T-018 | Regeneratief remmen | Gerealiseerd · [Elektrische-voertuigenlab](../site/techniek/elektrische-voertuigenlab/#regen/vrij) · [#1305](https://github.com/jtreinders/Oefenlab/pull/1305). |

### Overbrengingen en mechanica

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-019 | Tandwielpaar | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-020 | Planetaire tandwielkast | Deels · [Fietstechnieklab](../site/techniek/fietstechnieklab/#naaf/vrij) · [#1307](https://github.com/jtreinders/Oefenlab/pull/1307). |
| T-021 | Handgeschakelde versnellingsbak | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-022 | Automatische transmissie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-023 | Differentieel | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-024 | Koppeling | [Proef](../site/techniek/mechanismenlab/#koppeling/vrij) · In ontwikkeling. Plaatkoppeling met slip, synchronisatie en warmte. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-025 | CVT-transmissie | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-026 | Kettingen en riemen | Deels · [Fietstechnieklab](../site/techniek/fietstechnieklab/#ketting/vrij) · [#1307](https://github.com/jtreinders/Oefenlab/pull/1307). |
| T-027 | Nokkenas en klepbediening | [Proef](../site/techniek/motorenlab/index.html?motor=viercilinder) · Gerealiseerd in Motorenlab. De viercilinderproef vergelijkt twee kleptimingen. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-028 | Kruk-drijfstangmechanisme | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-029 | Vierstangenmechanisme | [Proef](../site/techniek/mechanismenlab/#vierstang/vrij) · In ontwikkeling. Vierstang met montagetak, lengtes en schommelhoek. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-030 | Cardankoppeling | [Proef](../site/techniek/mechanismenlab/#cardan/vrij) · In ontwikkeling. Cardankoppeling met knikhoek en snelheidsvariatie. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-031 | Lagers en smering | [Proef](../site/techniek/mechanismenlab/#lager/vrij) · In ontwikkeling. Kogellager met smeerfilm, belasting en periodieke buitenringfout. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-032 | Vliegwiel | [Proef](../site/techniek/mechanismenlab/#vliegwiel/vrij) · In ontwikkeling. Vliegwiel met draai-energie en variatie in toerental. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-033 | Remschijf en remklauw | Gerealiseerd · [Autotechnieklab](../site/techniek/autotechnieklab/#schijfrem/vrij) · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298). |
| T-034 | Trommelrem | Gerealiseerd · [Autotechnieklab](../site/techniek/autotechnieklab/#trommelrem/vrij) · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298). |
| T-035 | Vering en schokdemper | Gerealiseerd · [Autotechnieklab](../site/techniek/autotechnieklab/#vering/vrij) · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298). |
| T-036 | Trillingen en resonantie | Deels · [Autotechnieklab](../site/techniek/autotechnieklab/#vering/vrij) · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298). |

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
| T-045 | Soldeerprocessen | [Proef](../site/techniek/fabricagelab/#verbinden/vrij) · In ontwikkeling. Capillaire bevochtiging en afkoeling bij zachtsolderen. Hardsolderen staat open. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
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
| T-074 | Airconditioning | Gerealiseerd · [Installatietechnieklab](../site/techniek/installatietechnieklab/#airco/vrij) · [#1297](https://github.com/jtreinders/Oefenlab/pull/1297). |
| T-075 | CV-ketel | Gerealiseerd · [Installatietechnieklab](../site/techniek/installatietechnieklab/#cv/vrij) · [#1297](https://github.com/jtreinders/Oefenlab/pull/1297). |
| T-076 | Warmtewisselaar | Gerealiseerd · [Installatietechnieklab](../site/techniek/installatietechnieklab/#wisselaar/vrij) · [#1297](https://github.com/jtreinders/Oefenlab/pull/1297). |
| T-077 | Warmtenet | Gerealiseerd · [Installatietechnieklab](../site/techniek/installatietechnieklab/#warmtenet/vrij) · [#1297](https://github.com/jtreinders/Oefenlab/pull/1297). |
| T-078 | Zonneboiler | Gerealiseerd · [Installatietechnieklab](../site/techniek/installatietechnieklab/#zonneboiler/vrij) · [#1297](https://github.com/jtreinders/Oefenlab/pull/1297). |
| T-079 | Zonnepaneel en omvormer | Gerealiseerd · [Duurzame-energielab](../site/techniek/duurzame-energielab/#zonnepanelen/vrij) · [#1301](https://github.com/jtreinders/Oefenlab/pull/1301). |
| T-080 | Windturbine | Gerealiseerd · [Duurzame-energielab](../site/techniek/duurzame-energielab/#windenergie/vrij) · [#1301](https://github.com/jtreinders/Oefenlab/pull/1301). |
| T-081 | Waterkrachtcentrale | [Proefversie](../site/techniek/turbinelab/#centrales/vrij). Zie [Turbinelab](turbinelab.md). |
| T-082 | Gasturbinecentrale | [Proefversie](../site/techniek/turbinelab/#centrales/vrij). Zie [Turbinelab](turbinelab.md). |
| T-083 | Stoomcyclus Rankine | [Deels, vaste Rankine-referentiekring](../site/techniek/turbinelab/#centrales/vrij). Zie [Turbinelab](turbinelab.md). |
| T-084 | WKK-installatie | [Proef](../site/techniek/turbinelab/#wkk/vrij) · In ontwikkeling. Warmtewisselaar, warmtevraag en nuttige energiebalans. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-085 | Waterstofelektrolyser | Gerealiseerd · [Duurzame-energielab](../site/techniek/duurzame-energielab/#elektrolyse/vrij) · [#1301](https://github.com/jtreinders/Oefenlab/pull/1301). |
| T-086 | Brandstofcel | Deels · [Duurzame-energielab](../site/techniek/duurzame-energielab/#energieopslag/vrij) · [#1301](https://github.com/jtreinders/Oefenlab/pull/1301). |
| T-087 | Accu en batterijmanagement | Gerealiseerd · [Elektrische-voertuigenlab](../site/techniek/elektrische-voertuigenlab/#bms/vrij) · [#1305](https://github.com/jtreinders/Oefenlab/pull/1305). |
| T-088 | Transformator | Gerealiseerd · [Elektriciteitsnetlab](../site/natuurkunde/elektriciteitsnetlab/#transformator/vrij) · [#1299](https://github.com/jtreinders/Oefenlab/pull/1299). |
| T-089 | Driefasennet | Gerealiseerd · [Elektriciteitsnetlab](../site/natuurkunde/elektriciteitsnetlab/#driefasen/vrij) · [#1299](https://github.com/jtreinders/Oefenlab/pull/1299). |
| T-090 | Laadpaal | Gerealiseerd · [Elektriciteitsnetlab](../site/natuurkunde/elektriciteitsnetlab/#laadpalen/vrij) · [#1299](https://github.com/jtreinders/Oefenlab/pull/1299). |
| T-091 | Netbalancering | Gerealiseerd · [Elektriciteitsnetlab](../site/natuurkunde/elektriciteitsnetlab/#netbalancering/vrij) · [#1299](https://github.com/jtreinders/Oefenlab/pull/1299). |

### Elektrotechniek en elektronica

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-092 | Relais en contactor | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-093 | Ster-driehoekschakeling | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-094 | Frequentieregelaar | Gerealiseerd · [Vermogenselektronicalab](../site/techniek/vermogenselektronicalab/#frequentieregelaar/vrij) · [#1302](https://github.com/jtreinders/Oefenlab/pull/1302). |
| T-095 | Gelijkrichter | Gerealiseerd · [Vermogenselektronicalab](../site/techniek/vermogenselektronicalab/#brug/vrij) · [#1302](https://github.com/jtreinders/Oefenlab/pull/1302). |
| T-096 | H-brug | Gerealiseerd · [Vermogenselektronicalab](../site/techniek/vermogenselektronicalab/#h-brug/vrij) · [#1302](https://github.com/jtreinders/Oefenlab/pull/1302). |
| T-097 | PWM-motorregeling | Gerealiseerd · [Vermogenselektronicalab](../site/techniek/vermogenselektronicalab/#pwm/vrij) · [#1302](https://github.com/jtreinders/Oefenlab/pull/1302). |
| T-098 | Schakelende voeding | Gerealiseerd · [Vermogenselektronicalab](../site/techniek/vermogenselektronicalab/#converters/vrij) · [#1302](https://github.com/jtreinders/Oefenlab/pull/1302). |
| T-099 | Sensoren inductief capacitief optisch | Gerealiseerd · [Positie en sensoren](../site/techniek/industriele-meettechniek/index.html#positie/vrij) · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342). |
| T-100 | PLC-ladderlogica | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-101 | PID-regeling | [In ontwikkeling, PID met begrenzing en afzonderlijke bijdragen](../site/techniek/regeltechnieklab/#pid/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). |
| T-102 | Encoder en toerentalmeting | Gerealiseerd · [Encoders](../site/techniek/industriele-meettechniek/index.html#encoders/vrij) · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342). |
| T-103 | Oscilloscoop | Gerealiseerd · [Tweekanaalsoscilloscoop](../site/techniek/industriele-meettechniek/index.html#scope/vrij) · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342). Eerdere werkplaats: Deels · [Vermogenselektronicalab](../site/techniek/vermogenselektronicalab/#brug/vrij) · [#1302](https://github.com/jtreinders/Oefenlab/pull/1302). |
| T-104 | Aardlekschakelaar | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-105 | Zekering en automaat | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |
| T-106 | Elektrische foutdiagnose | Bewegende componenten, doorsnede, procesverloop en relevante grootheden; exacte modelscope bij intake. |

### Bouw en civiele techniek

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-107 | Krachten in vakwerkbrug | Gerealiseerd · [Bouwtechnieklab](../site/techniek/bouwtechnieklab/#vakwerk/vrij) · [#1304](https://github.com/jtreinders/Oefenlab/pull/1304). |
| T-108 | Boogbrug | Gerealiseerd · [Bouwtechnieklab](../site/techniek/bouwtechnieklab/#brug/vrij) · [#1304](https://github.com/jtreinders/Oefenlab/pull/1304). |
| T-109 | Hangbrug | Gerealiseerd · [Bouwtechnieklab](../site/techniek/bouwtechnieklab/#brug/vrij) · [#1304](https://github.com/jtreinders/Oefenlab/pull/1304). |
| T-110 | Betonwapening | Gerealiseerd · [Bouwtechnieklab](../site/techniek/bouwtechnieklab/#beton/vrij) · [#1304](https://github.com/jtreinders/Oefenlab/pull/1304). |
| T-111 | Voorgespannen beton | Gerealiseerd · [Bouwtechnieklab](../site/techniek/bouwtechnieklab/#voorspanning/vrij) · [#1304](https://github.com/jtreinders/Oefenlab/pull/1304). |
| T-112 | Fundering en paalbelasting | Gerealiseerd · [Bouwtechnieklab](../site/techniek/bouwtechnieklab/#fundering/vrij) · [#1304](https://github.com/jtreinders/Oefenlab/pull/1304). |
| T-113 | Hijskraan en stabiliteit | Gerealiseerd · [Hijstechnieklab](../site/techniek/hijstechnieklab/#tower/vrij) · [#1303](https://github.com/jtreinders/Oefenlab/pull/1303). |
| T-114 | Katrollen en takels | Gerealiseerd · [Hijstechnieklab](../site/techniek/hijstechnieklab/#hoist/vrij) · [#1303](https://github.com/jtreinders/Oefenlab/pull/1303). |
| T-115 | Bouwlift | Gerealiseerd · [Hijstechnieklab](../site/techniek/hijstechnieklab/#lift/vrij) · [#1303](https://github.com/jtreinders/Oefenlab/pull/1303). |
| T-116 | Ventilatiesysteem | Gerealiseerd · [Gebouwinstallatielab](../site/techniek/gebouwinstallatielab/#ventilatie/vrij) · [#1306](https://github.com/jtreinders/Oefenlab/pull/1306). |
| T-117 | Riolering en sifon | Gerealiseerd · [Gebouwinstallatielab](../site/techniek/gebouwinstallatielab/#riolering/vrij) · [#1306](https://github.com/jtreinders/Oefenlab/pull/1306). |
| T-118 | Waterzuivering | Gerealiseerd · [Waterbouwlab](../site/aardrijkskunde/waterbouwlab/#zuivering/vrij) · [#1300](https://github.com/jtreinders/Oefenlab/pull/1300). |
| T-119 | Sluiswerking | Gerealiseerd · [Waterbouwlab](../site/aardrijkskunde/waterbouwlab/#sluis/vrij) · [#1300](https://github.com/jtreinders/Oefenlab/pull/1300). |
| T-120 | Dijk en grondwater | Gerealiseerd · [Waterbouwlab](../site/aardrijkskunde/waterbouwlab/#dijk/vrij) · [#1300](https://github.com/jtreinders/Oefenlab/pull/1300). |
| T-121 | Isolatie en koudebrug | Gerealiseerd · [Gebouwinstallatielab](../site/techniek/gebouwinstallatielab/#isolatie/vrij) · [#1306](https://github.com/jtreinders/Oefenlab/pull/1306). |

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
| T-131 | Lasergraveren | [Proef](../site/techniek/fabricagelab/#straalsnijden/vrij) · In ontwikkeling. Lasergraveren, lasersnijden en abrasief waterstraalsnijden. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-132 | Digitale tweeling productielijn  [Deels, virtuele lijnbouwer](../site/techniek/productielab/#lijnbouwer/vrij). Zie [Productielab](productielab.md). |
| T-133 | OEE en bottlenecks  [In ontwikkeling](../site/techniek/productielab/#knelpunten/vrij). Zie [Productielab](productielab.md). |
| T-134 | Machineveiligheid | [Deels, virtuele zones en botsingscontrole](../site/techniek/roboticalab/#robotcel/vrij). Zie [Roboticalab](roboticalab.md). [Proef](../site/techniek/productielab/#sorteercel/vrij) · Aanvullend in ontwikkeling. Hek, noodstop, vergrendelde reset en start van de sorteercel. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |
| T-135 | Predictief onderhoud | [Deels, diagnose op conditiegegevens zonder levensduurvoorspelling](../site/techniek/storingsdiagnoselab/#thermografie/vrij). Zie [Storingsdiagnoselab](storingsdiagnoselab.md). [Proef](../site/techniek/mechanismenlab/#conditie/vrij) · Aanvullend in ontwikkeling. Schatting uit conditiemetingen met instelbaar meetinterval en uitlijning. · [#1392](https://github.com/jtreinders/Oefenlab/pull/1392) |

### Voertuigen en mobiliteit

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-136 | Stuurbekrachtiging | Gerealiseerd · [Autotechnieklab](../site/techniek/autotechnieklab/#sturen/vrij) · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298). |
| T-137 | ABS-remsysteem | Gerealiseerd · [Autotechnieklab](../site/techniek/autotechnieklab/#abs/vrij) · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298). |
| T-138 | ESP-stabiliteitsregeling | Gerealiseerd · [Autotechnieklab](../site/techniek/autotechnieklab/#esp/vrij) · [#1298](https://github.com/jtreinders/Oefenlab/pull/1298). |
| T-139 | Elektrische auto aandrijving | Gerealiseerd · [Elektrische-voertuigenlab](../site/techniek/elektrische-voertuigenlab/#aandrijving/vrij) · [#1305](https://github.com/jtreinders/Oefenlab/pull/1305). |
| T-140 | Fietsversnellingen | Gerealiseerd · [Fietstechnieklab](../site/techniek/fietstechnieklab/#derailleur/vrij) · [#1307](https://github.com/jtreinders/Oefenlab/pull/1307). |
| T-141 | Fietsremmen | Gerealiseerd · [Fietstechnieklab](../site/techniek/fietstechnieklab/#remmen/vrij) · [#1307](https://github.com/jtreinders/Oefenlab/pull/1307). |
| T-142 | Treintractie | Gerealiseerd · [Spoorwegtechnieklab](../site/techniek/spoorwegtechnieklab/#elektrische-tractie/vrij) · [#1307](https://github.com/jtreinders/Oefenlab/pull/1307). |
| T-143 | Luchtrem trein | Gerealiseerd · [Spoorwegtechnieklab](../site/techniek/spoorwegtechnieklab/#luchtrem/vrij) · [#1307](https://github.com/jtreinders/Oefenlab/pull/1307). |
| T-144 | Scheepsschroef | Gerealiseerd · [Scheepvaarttechnieklab](../site/techniek/scheepvaarttechnieklab/#scheepsschroef/vrij) · [#1311](https://github.com/jtreinders/Oefenlab/pull/1311). |
| T-145 | Roerwerking | Gerealiseerd · [Scheepvaarttechnieklab](../site/techniek/scheepvaarttechnieklab/#roeren/vrij) · [#1311](https://github.com/jtreinders/Oefenlab/pull/1311). |
| T-146 | Vliegtuigvleugel lift | Gerealiseerd · [Luchtvaarttechnieklab](../site/techniek/luchtvaarttechnieklab/#vleugelprofielen/vrij) · [#1311](https://github.com/jtreinders/Oefenlab/pull/1311). |
| T-147 | Landingsgestel | Gerealiseerd · [Luchtvaarttechnieklab](../site/techniek/luchtvaarttechnieklab/#landingsgestellen/vrij) · [#1311](https://github.com/jtreinders/Oefenlab/pull/1311). |

### Procesindustrie en meettechniek

| ID | Module | Zichtbaar / te onderzoeken |
|---|---|---|
| T-148 | Destillatiekolom | Gerealiseerd · [Procesindustrielab](../site/techniek/procesindustrielab/#destillatie/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). |
| T-149 | Verdamper en condensor | Deels · [Procesindustrielab](../site/techniek/procesindustrielab/#indampen/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). |
| T-150 | Centrifugaalpomp | [Proefversie](../site/techniek/pompenlab/#centrifugaalpomp/vrij). Zie [Pompenlab](pompenlab.md). |
| T-151 | Cavitatie | [Proefversie](../site/techniek/pompenlab/#cavitatie/vrij). Zie [Pompenlab](pompenlab.md). Ook toegepast · [Scheepvaarttechnieklab](../site/techniek/scheepvaarttechnieklab/#cavitatie/vrij) · [#1311](https://github.com/jtreinders/Oefenlab/pull/1311). De pompproef blijft beschikbaar. |
| T-152 | Mengreactor | Gerealiseerd · [Procesindustrielab](../site/techniek/procesindustrielab/#mengreactor/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). |
| T-153 | Filtratie | Gerealiseerd · [Procesindustrielab](../site/techniek/procesindustrielab/#filtratie/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). |
| T-154 | Centrifuge | Gerealiseerd · [Procesindustrielab](../site/techniek/procesindustrielab/#centrifuge/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). |
| T-155 | Warmtebalans | [Deels, thermische balans van één ruimte](../site/techniek/regeltechnieklab/#temperatuur/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). |
| T-156 | Debietmeting | Gerealiseerd · [Vijf debietmeetprincipes](../site/techniek/industriele-meettechniek/index.html#debiet/vrij) · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342). Eerdere werkplaats: [Deels, virtuele debietmetingen in hydrauliek en pneumatiek](../site/techniek/storingsdiagnoselab/#hydraulisch/vrij). Zie [Storingsdiagnoselab](storingsdiagnoselab.md). Deels · [Procesindustrielab](../site/techniek/procesindustrielab/#fabriek/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). De proef toont een vaste FT-meting. Zelf instrumenten kiezen valt onder werkpakket O. |
| T-157 | Niveauregeling | [In ontwikkeling, tank met massabalans](../site/techniek/regeltechnieklab/#niveau/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). Deels · [Procesindustrielab](../site/techniek/procesindustrielab/#fabriek/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). |
| T-158 | Drukregeling | [Deels, vaste drukregelaar in persluchtbehandeling](../site/techniek/pneumatieklab/#persluchtbehandeling/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-159 | Processtoringen | Aanvullende toepassing · [Meetfouten en instrumentuitval](../site/techniek/industriele-meettechniek/index.html#pid/vrij) · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342). Eerdere werkplaats: [Deels, zes pneumatische storingen](../site/techniek/pneumatieklab/#diagnose/vrij). Zie [Pneumatieklab](pneumatieklab.md). Ook [Deels, systematische diagnose en herhaalmeting](../site/techniek/storingsdiagnoselab/#systematisch/vrij). Zie [Storingsdiagnoselab](storingsdiagnoselab.md). Deels · [Procesindustrielab](../site/techniek/procesindustrielab/#fabriek/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). |
| T-160 | P&ID lezen | Gerealiseerd · [P&ID met werkende regelkring](../site/techniek/industriele-meettechniek/index.html#pid/vrij) · [#1342](https://github.com/jtreinders/Oefenlab/pull/1342). Eerdere werkplaats: Deels · [Procesindustrielab](../site/techniek/procesindustrielab/#fabriek/vrij) · [#1312](https://github.com/jtreinders/Oefenlab/pull/1312). Eén vast stroomschema als inleiding. |
| T-161 | Regelkring afstellen | [In ontwikkeling, drie praktijkprocessen en tweede-ordebenchmark](../site/techniek/regeltechnieklab/#tuners/vrij). Zie [Regeltechnieklab](regeltechnieklab.md). |


## Intake en kwaliteitscriteria

Per module vastleggen: doelgroep en niveau, leerdoelen, onderdelen en bewegingsfasen, minimaal drie zinvolle instelbare parameters (waar fysisch mogelijk), relevante meetwaarden/grafieken, aannames en modelgrenzen, veiligheidscontext, animatietechniek (SVG/Canvas/WebGL), bronverwijzingen, toetsvragen, toegankelijkheid, mobiel ontwerp en mogelijke herbruikbare engine.

## Prioritering

**P1:** Motorenlab (tweetakt/viertakt), Stoommachinelab, Laslab, Hydraulieklab, Transmissielab. **P2:** Warmtepomp, elektromotoren, PLC, productie, energietechniek. **P3:** specialistische mbo/hbo-modules na validatie van de animatie-engine. Eerst één hoogwaardige technische doorsnede als kwaliteitsproef; voorkom tientallen oppervlakkige labs.
