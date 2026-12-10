# Storingsdiagnoselab — ronde 2C

[Leerlingingang](../site/techniek/storingsdiagnoselab/). Catalogusstatus *In ontwikkeling*. Basis start met herkenbare klachten en een begrensd aantal meetpunten. Gevorderd onderscheidt vergelijkbare hypotheses. Verdieping onderbouwt uitsluiting, kiest een kort meetpad en controleert het herstel. Elke module bevat acht reproduceerbare casussen.

| Module | Onderzoek | Ideeënregister |
|---|---|---|
| S1 Elektrische storingen | Virtuele 24 V-kring, meters voor spanning en stroom, defect contact, relais, draad, voeding en belasting. | T-159 |
| S2 Elektromotorstoringen | Onderscheid voeding, opdracht, mechanische last, overbrenging, koeling en encoder met onafhankelijke metingen. | T-259, T-268 |
| S3 Pneumatische storingen | Meet toevoerdruk en cilinderdruk, debiet, ventielstand en fysiek en elektrisch eindpunt. | T-159, T-269 |
| S4 Hydraulische storingen | Lokaliseer verliezen, blokkades en lekkage met druk- en debietmetingen. | T-156, T-270 |
| S5 Sensorstoringen | Vergelijk zeven sensortypen en een echte procesafwijking met een onafhankelijke referentie. | T-259 |
| S6 PLC-storingen | Onderzoek ingangsbeeld, contactplan, TON, uitgang, veldrelais en actuator. | T-213, T-214 |
| S7 Warmtepompstoringen | Combineer druk, temperatuursensor, luchtstroom en COP in een virtuele kringloop. | T-271 |
| S8 Lagers en trillingsdiagnose | Onderzoek een roterende machine met tijdsignaal, frequentiespectrum en mechanische metingen. | T-272 |
| S9 Thermografie | Combineer een virtueel warmtebeeld met contacttemperatuur, stroom, trilling en belasting. | T-135, T-273, T-274 |
| S10 Systematisch storingzoeken | Volg de meetketen van product naar sensor, PLC, ventiel, actuator en eindstand. | T-159, T-267, T-276 |

## Scenario- en meetarchitectuur

`../site/techniek/mechatronica/diagnose.js` bewaart de normaaltoestand, verborgen fout, meetpunten, storingswaarden, hypothese, feedback, virtuele herstelactie en moeilijkheid. `scenarios.js` definieert systemen en casussen. Dezelfde klacht kan bij verschillende oorzaken horen. De leerling krijgt een neutraal systeembeeld en opent de meetpunten zelf. Geldige metingen verschijnen met normaalreferentie in het logboek. Uitsluiten vraagt een strijdige meting. De juiste diagnose vraagt onderscheidend bewijs. De score omvat onderbouwing, noteren van hypothese, uitsluiten van alternatief, meetbudget en herhaalmeting. Observeerbaar gedrag in het beeld, zoals het uitblijven van een beweging, kan de leerling wel richting een meetlocatie helpen.

## Modellen, eenheden en grenzen

- **Elektrisch.** Serieschakeling met I = V / ΣR en Uᵢ = I × Rᵢ. Open contacten hebben een zeer hoge modelweerstand. De waarden bij een begrensde voeding zijn een gemodelleerd werkpunt. Meetstanden zijn virtuele functies, steeds bij voorgeschreven punten.
- **Motor en sensoren.** Stationaire representatieve meetsets met een mechanische en elektrische oorzaak. Snelheid en meetfrequentie komen uit dezelfde casus. De waarden zijn kwalitatief afgestemd en geen motorkarakteristiek.
- **Pneumatisch en hydraulisch.** De eerste zes casussen hergebruiken de foutdata en cilinderslag uit [Pneumatieklab](pneumatieklab.md). Druk is overdruk, luchtdebiet is NL/min. Hydrauliek gebruikt bestaande Oefenlab-functies voor F = p × A en v = Q/A bij een cilinder van 50 mm. Verliezen en instabiele casussen gebruiken representatieve werkpunten.
- **PLC.** De bestaande Oefenlab-scan voert een klein contactplan uit. Gebruik 50 ms scantijd en een TON van 0,8 s in de standaardtoestand. Het contactplan is een uitleesinstrument. De getoonde afschermingsvoorwaarde geeft lescontext en is geen schema voor echte veiligheidsbesturing.
- **Warmtepomp.** Verzadigingsdrukken van R290 in bar absoluut komen uit het Warmtepomplab. De COP is thermische afgifte gedeeld door opgenomen elektrisch vermogen. Thermische vermogens zijn representatieve leswaarden. Er is geen dynamisch koudemiddelkringloopmodel. Herstel gebeurt volledig virtueel.
- **Trillingen.** Synthetische sinussen zijn bemonsterd op 512 Hz. Eén seconde, Hann-venster en discrete Fouriertransformatie. De amplitude is gekalibreerd voor componenten midden in een frequentiebin. Spectrum tot 160 Hz, trillingssnelheid in mm/s. 1× en 2× zijn voorbeelden voor patroonherkenning en zijn in echte machines zelden volledig onderscheidend.
- **Thermografie.** Procedureel warmtebeeld en kunstmatige temperatuurvelden met onafhankelijke meetwaarden. Stralingsreflectie en emissiviteit zijn in één tegenvoorbeeld verwerkt. Absolute temperaturen zijn casusdata.

## Beeld, bronnen en controle

Interactieve schema’s en technische SVG’s met lokale contrasten, armatuur, genummerde meetlocaties, instrumentdisplay, vloeistof- en luchtstroming, actuatorbeweging, warmtebeeld en contactplan. De tegel is een uitsnede van de hydraulische installatie. Bronnen zijn de primaire vakmodellen in [PLC-lab](../site/techniek/plclab/), [Elektromotorlab](../site/techniek/elektromotorlab/), [Hydraulieklab](../site/techniek/hydraulieklab/), [Pneumatieklab](../site/techniek/pneumatieklab/) en [Warmtepomplab](../site/techniek/warmtepomplab/), plus fysische balansen en de standaard DFT-formule. De animaties en casussen zijn uitsluitend voor onderwijs.

[Modelcontroles](../bronnen/tests/mechatronica.test.mjs) doorlopen alle 80 casussen, meten onderscheidbaarheid, toetsen herstel en analyseren een spectrum met bekende componenten. [Browsercontrole](../bronnen/tests/mechatronica-browser.py) doorloopt alle tien modules op drie schermbreedtes. De elektrische casus is ook getest van verkeerde meetstand tot bevestigde reparatie. Praktijkvalidatie met leerlingen is nog open.
