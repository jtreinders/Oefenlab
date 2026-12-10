# Turbinelab

Route [Turbinelab](../site/techniek/turbinelab/) · status **Proefversie**.

Vmbo en mbo 2–3 herkennen onderdelen en volgen de weg van stoom, lucht of water. Mbo 4 en havo/vwo vergelijken voortstuwing, vermogen en geschikte turbinetypen. Hbo analyseert enthalpiedaling, absolute druk, impuls en thermodynamische kringlopen. Alle zes modules hebben acht opgaven en een extra rekenvraag met variabele gegevens.

| Module | Leerdoel en gebruikte relatie | Modelgrens |
|---|---|---|
| T1 Stoomturbine | Volg vier trappen, expansie en asarbeid. P = ṁcₚΔT. Vergelijk waar druk daalt in impuls- en reactietrappen. | Oververhitte stoom als gas met constant cₚ en γ. De verdeling over de trappen volgt aflopende drukverhoudingen. Geen model van faseovergang, schoepkrachten of fabrikantprofiel. |
| T2 Gasturbine | Gebruik de drukverhouding om de ideale temperatuurverhouding te berekenen. De werkelijke compressor en turbine hebben vaste isentrope rendementen. Netto asvermogen = turbine − compressor. | Luchtstandaard-Brayton, constant cₚ en γ, geen drukval in de brander. Het T-s-diagram verbindt toestandspunten, zonder continue integratie van de deelprocessen. |
| T3 Straalmotor | Splits totale massastroom in kern en bypass met ṁₖ = ṁₜ/(1+B). Kinetisch vermogen bepaalt de uitstroomsnelheden. Stuwkracht volgt uit netto impulsstroom. | Het aangenomen deel van de chemische energie dat naar de uitlaat gaat is constant. Aangepaste uitlaatdruk, geen compressor- of nozzlekaart. Bij vaste massastroom verandert omgeving de berekende dichtheid. Een veranderende druk- of temperatuurcapaciteit van de motor is buiten scope. |
| T4 Turboprop | Volg de reductiekast en vergelijk stuwkracht van propeller en uitlaat. Het propellerdeel gebruikt de ideale actuator­schijf P = 2ρA vᵢ(V+vᵢ)². | Constante schijfdiameter en verdeling van bruikbaar vermogen. Geen bladtipverliezen of variabele bladhoek. |
| T5 Waterturbines | Vergelijk tangentieel Pelton, radiaal-axiaal Francis en axiaal Kaplan. Pₕ = ρgQH, Pₘ = ηPₕ. Kies een type bij verval, debiet en belasting. | Generieke rendementsfactoren rond één voorbeeldverval per type, zonder fabrikantkaart. De schoepinstelling van Francis stuurt de leidschoepen. Voor Kaplan is de instelling een gezamenlijke openingsfactor. |
| T6 Centrales | Volg stoom-, gas-, combinatie- en waterkrachtcentrale. Rangschik energie in Sankey. Rankine gebruikt h per toestand. De tweede kringloop krijgt 76% van de restwarmte uit de Braytonkring. | Eén Rankine-referentiekring met afgeronde enthalpieën, temperatuur- en entropiepunten. Geen stoomtabellenoplosser, drukverliezen, deellast of aparte koelkring. De combinatiecentrale toont afzonderlijke T-s-diagrammen voor de gas- en stoomkring, met hun vermogensbijdragen. |

Het ontwerp sluit aan op de stoomcentrale-les van [Stoomlab](../site/techniek/stoomlab/) en het zichtbaar maken van energiestromen in [Warmtepomplab](../site/techniek/warmtepomplab/). Het behoudt die afzonderlijke lessen. Hydraulieklab levert de valversnelling. `model.js` en `beeld.js` zijn gescheiden. Het meetblad en de SVG-primitieven zijn gedeeld met Pompenlab en Pneumatieklab. Het kaartbeeld is een rasteruitsnede van de interactieve turbofan.

Gerichte tests controleren Braytonrendement, arbeid en warmtebalans, verdeling van kern- en bypasslucht, werking bij stilstand, hydraulisch vermogen en eindige modeluitkomsten bij grensinstellingen. Chromium is gebruikt voor alle zes modules op desktop en mobiel, inclusief keuze van motor en waterloper en de Sankey-weergave.

Verder uit te werken zijn gekarakteriseerde compressor- en turbinemappen, een stoomtabellenmodel, belaste generatortraagheid, een parametrische volledige Rankinekring en gekoppelde weergave van beide T-s-diagrammen. De proefversie gebruikt onderwijsmodellen.

## Bronnen

- Algemene impulsbalans voor stuwkracht. [NASA Glenn, General Thrust Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/thrust-force/).
- Deelprocessen bij gasturbines. [MIT Unified Engineering, Brayton Cycle](https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node28.html).
- Waterlopertypen en inzet. [U.S. Department of Energy, Types of Hydropower Turbines](https://www.energy.gov/cmei/water/types-hydropower-turbines).
- Referentie voor eigenschappen van water en stoom. [IAPWS Industrial Formulation IF97](https://iapws.org/relguide/IF97-Rev.html).
