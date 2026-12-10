# Regeltechnieklab — ronde 2C

[Leerlingingang](../site/techniek/regeltechnieklab/). Catalogusstatus *In ontwikkeling*. Basis verkent proces, sensor en terugkoppeling. Gevorderd stelt regelaars af en interpreteert grafieken. Verdieping onderzoekt modellen, frequenties, bemonstering en prestatiecriteria. Alle modules blijven bereikbaar. Oefenen gebruikt acht inhoudelijk verschillende vragen per module, toegankelijke invoer, hints en vakinhoudelijke feedback.

| Module | Leerdoel en bediening | Ideeënregister |
|---|---|---|
| G1 Open en gesloten regelkring | Vergelijk vaste actie en terugkoppeling. Verander de verstoring in een herkenbaar proces. | T-202, T-229 |
| G2 Aan-uitregeling | Gebruik verwarmen, koelen en hysterese. Lees het aantal schakelingen en de temperatuurverandering af. | T-155 |
| G3 P-regeling | Verander Kp, meet de statische fout en vergelijk met vaste aansturing. | T-202 |
| G4 PI-regeling | Bekijk de I-term en vergelijk met P onder gelijke omstandigheden, met en zonder anti-windup. | T-203, T-209 |
| G5 PID-regeling | Meet P, I en D, verzadiging, invloed van meetruis en demping. | T-101, T-203, T-205, T-215 |
| G6 Niveauregeling | Ontwerp een tankregeling voor wisselende afvoer. Lees niveau en beide debieten af. | T-157, T-235 |
| G7 Temperatuurregeling | Varieer thermische massa, vermogen en warmteverlies. Vergelijk meerdere regelaars. | T-155, T-235 |
| G8 Toerentalregeling | Onderzoek een extra laststap. Volg stroom van mechanisch vermogen, koppel en toerental. | T-161, T-229 |
| G9 Staprespons | Vergelijk eerste en tweede orde met tijdconstante, vertraging, eigenfrequentie en demping. | T-204, T-205 |
| G10 Frequentierespons | Lees Bodeplots, sinusrespons, fasemarge en versterkingsmarge af. | T-206 |
| G11 Digitale regeling | Varieer de sampletijd, meetruis, het meetfilter en kwantisatie. Vergelijk een continue testsinus met de vastgehouden samples. | T-211, T-215 |
| G12 Regelaar ontwerpen | Vergelijk drie praktijkprocessen en een tweede-ordebenchmark. Gebruik anti-windup en feedforward. | T-161, T-208, T-209, T-229 |

## Formules, meeteenheden en modelgrenzen

- **Regelaar.** e = doel − meting, P = Kp × e, I(k) = I(k−1) + Ki × e × Ts, D = −Kd × Δmeting / Ts. Genormaliseerde actie na optellen en begrenzen. Afgeleide op de meting voorkomt een directe D-piek bij een doelstap. Anti-windup blokkeert I-opbouw wanneer die de verzadiging versterkt. De feedforward gebruikt het geschatte benodigde evenwichtsvermogen of -debiet. Een vaste stap van 0,02 s wordt gebruikt voor het proces. Digitale instellingen houden het signaal vast tot het eerstvolgende sample.
- **Tank.** A dh/dt = Qin − Qout. Qin = u × Qmax, Qout = Aeff × √(2gh) met een afvoerstap op 12 s. Alle debieten in m³/s in het model en L/s in het scherm. De tank is begrensd tussen leeg en 1,4 m. Overloop wordt niet apart gemodelleerd. Pompenergie wordt benaderd op basis van relatieve klepactie.
- **Warmte.** C dT/dt = u × Pmax − H(T − Tamb) − Qverstoring. Eén homogeen volume. τ = C/H. De toestand gebruikt de exacte oplossing per vaste tijdstap voor constante invoer.
- **Motor.** J dω/dt = Mmotor − Mlast − bω, met Mmotor = u × Mmax en Pas = Mmotor × ω. Omrekening n = 60ω / (2π). Ideale koppelbron met wrijving en één inertie. De simulatie stopt de rotatie bij nul als er meer tegenkoppel is dan aandrijving. Energie is mechanische asenergie. Motorelektronica en regeneratie zijn niet gemodelleerd.
- **Staprespons en Bode.** De eerste en de tweede orde gebruiken analytische stapresponsen, inclusief dode tijd. Het aparte Bode-model gebruikt L(jω) = K exp(−jωTd) / ((1 + jωτ)(1 + jωτ/3)). De kruisingen zijn numeriek bepaald. De sinusgrafiek toont stationaire in- en uitgang bij de gekozen frequentie. De marges gelden alleen voor dit open-lusvoorbeeld.
- **Regelaar ontwerpen.** Run van 60 s. Eén punt per criterium: gemiddelde absolute fout ≤ 18% van het doel, overshoot ≤ 12%, laatste intrede in de 2%-band uiterlijk op 45 s, eindfout ≤ 2% en inzet onder procesbudget. De eindfout telt mee als eindige indicatie van herstel na de laststap. Een eindige simulatie geeft geen formele stabiliteitsgarantie. Het genormaliseerde tweede-ordemodel gebruikt een inspanningsindex voor energie.

## Beeld, bronnen en controle

SVG-doorsneden van tank, ruimte en motor, plus grafieken met legenda en tekstuele meetkaarten. De tegel is een uitsnede van de niveauregeling. Bron voor terugkoppeling, PID, frequentierespons en sampling is [Åström en Murray, Feedback Systems](https://fbsbook.org/). Voor toepasbare motor- en ordevoorbeelden zie [CTMS, University of Michigan](https://ctms.engin.umich.edu/CTMS/index.php?example=MotorSpeed&section=SystemModeling). Dit zijn onderwijsmodellen zonder validering op echte apparaten.

[Modelcontroles](../bronnen/tests/mechatronica.test.mjs) toetsen de energie- en massabalans, staprespons, tijdconstanten, PID-termen, sample-hold, anti-windup, hysterese, marges en numerieke grensgevallen. [Browsercontrole](../bronnen/tests/mechatronica-browser.py) omvat alle twaalf modules op desktop, tablet en mobiel, een afgewerkte regelproef, behoud van simulatietoestand en antwoordfeedback. Praktijkvalidatie met leerlingen is nog open.
