# Curriculumgestuurde uitbreiding Techniek — mbo en hbo

Datum: 2026-11-22. Status: **voorstellen, geen bouwopdrachten**. Aanvulling op `ideeenregister-techniek.md`; ID's T-162 en verder. Dit is een curriculumgestuurde ideeënvertaling, geen claim dat ieder genoemd onderwerp een verplicht vak is in elke opleiding. Controleer overlap en actuele versies vóór implementatie.

## Geraadpleegde primaire bronnen

- SBB Technicus engineering mbo 4: https://kwalificatie-mijn.s-bb.nl/Details/DownloadDocument/1963080
- SBB Technicus mechatronica: https://kwalificatie-mijn.s-bb.nl/Details/DownloadDocument/1963555
- SBB koude- en klimaatsystemen: https://kwalificatie-mijn.s-bb.nl/Details/DownloadDocument/1101068
- SBB elektrotechnische installaties: https://kwalificatie-mijn.s-bb.nl/kwalificatie/monteur-elektrotechnische-installaties/cmVzdWx0YWF0VHlwZT01O2t3YWxpZmljYXRpZUlkPTE2YWI4YWU5LWJlMmMtNDZkMi05YTAwLWVmZTk5ZWYwOTVkYQ%3D%3D
- HAN Werktuigbouwkunde: https://www.han.nl/opleidingen/hbo/werktuigbouwkunde/voltijd/dit-is-je-studie/
- HU Werktuigbouwkunde: https://www.hu.nl/voltijd-opleidingen/werktuigbouwkunde/tijdens-de-opleiding
- Hanze Elektrotechniek / Mechatronica: https://catalogue.hanze.nl/nl/Programme/print/2025/ECTSELVM19
- Hanze Energy & Power Electronics: https://catalogue.hanze.nl/nl/Programme/2026/ECTSELVE25
- HAN Technische Bedrijfskunde: https://www.han.nl/opleidingen/hbo/technische-bedrijfskunde/voltijd/dit-is-je-studie/
- Landelijk HBO Engineering BoKS: https://www.hbo-engineering.nl/thema-s/competentieprofielen

## Curriculumkoppeling

| Richting | Brononderwerpen | Voorgestelde simulatiefamilie |
|---|---|---|
| Mbo engineering | Ontwerp, materialen, technische tekeningen, kwaliteit | Constructie, tolerantie, assemblage |
| Mbo mechatronica | Installeren, afstellen, testen, storingen | Storingsdiagnose, PLC, sensoren |
| Mbo koude/klimaat | Koelkring, installatie, onderhoud | Warmtepompdiagnose, luchtbehandeling |
| Hbo werktuigbouwkunde | Statica, sterkteleer, dynamica, stromingsleer, thermodynamica | Mechanica, pompen, warmte |
| Hbo elektrotechniek/mechatronica | Netwerkanalyse, embedded, PLC, aandrijvingen, regeltechniek, robotica | Schakelingen, regeling, robotica |
| Hbo technische bedrijfskunde | Productietechniek, kwaliteit, Lean, logistiek | Productieproces, SPC, bottlenecks |

## Nieuwe modules

### Mechanica en sterkteleer

| ID | Module |
|---|---|
| T-162 | Vrijlichaamsdiagram bouwer |
| T-163 | Buigmomentenlijn en dwarskrachtenlijn |
| T-164 | Torsie van assen |
| T-165 | Knik van kolommen |
| T-166 | Spanningsconcentratie rond gaten |
| T-167 | Mohr-cirkel |
| T-168 | Vermoeiingsbreuk en S-N kromme |
| T-169 | Contactspanningen in lagers |
| T-170 | Thermische uitzettingsspanningen |
| T-171 | Trillingsisolatie ontwerp |
| T-172 | Eigenfrequentie van constructies |
| T-173 | Vereenvoudigde eindige-elementenanalyse |

### Stromingsleer en thermodynamica

| ID | Module |
|---|---|
| T-174 | Bernoulli langs een leiding |
| T-175 | Laminaire en turbulente stroming |
| T-176 | Reynoldsgetal in een kanaal |
| T-177 | Leidingnetwerk dimensioneren |
| T-178 | Pompkromme en systeemkromme. [Proefversie](../site/techniek/pompenlab/#pompkarakteristieken/vrij). Zie [Pompenlab](pompenlab.md). |
| T-179 | Waterslag in leidingen |
| T-180 | Cavitatie en NPSH. [Proefversie](../site/techniek/pompenlab/#cavitatie/vrij). Zie [Pompenlab](pompenlab.md). |
| T-181 | Ventilatorcurve en kanaalweerstand |
| T-182 | Warmtegeleiding door lagen |
| T-183 | Convectie en warmteoverdracht |
| T-184 | Stralingswarmte en emissiviteit |
| T-185 | Psychrometrisch diagram |
| T-186 | Vochtige lucht en condensatie. [Deels, vochtindex en druppelafscheiding](../site/techniek/pneumatieklab/#persluchtbehandeling/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-187 | Exergie en irreversibiliteit |

### Elektrotechnische analyse

| ID | Module |
|---|---|
| T-188 | Kirchhoff-netwerkoplosser |
| T-189 | Thevenin- en Norton-equivalent |
| T-190 | RC en RL staprespons |
| T-191 | RLC resonantie |
| T-192 | Faseverschuiving wisselstroom |
| T-193 | Arbeidsfactorcorrectie |
| T-194 | Operationele versterker simulatie |
| T-195 | Transistor als schakelaar |
| T-196 | MOSFET gate charge |
| T-197 | Diodekarakteristiek en temperatuur |
| T-198 | EMC en elektromagnetische storing |
| T-199 | Harmonischen in het net |
| T-200 | Isolatiefout en foutstroompad |
| T-201 | Selectiviteit van beveiligingen |

### Regeltechniek en automatisering

| ID | Module |
|---|---|
| T-202 | Open en gesloten regelkring |
| T-203 | PID-afsteller met overshoot |
| T-204 | Staprespons en tijdconstante |
| T-205 | Stabiliteit en oscillatie |
| T-206 | Bodeplot interactief |
| T-207 | Laplace blokdiagram bouwer |
| T-208 | Feedforward-regeling |
| T-209 | Anti-windup regeling |
| T-210 | Toestandsruimte simulatie |
| T-211 | Discrete regeling en sampletijd |
| T-212 | PLC sequentiële functiegrafiek |
| T-213 | PLC foutzoeken met I/O |
| T-214 | Veiligheidsinterlock logica |
| T-215 | Sensorruis en filtering |
| T-216 | Kalibratie en meetonzekerheid |

### Ontwerpen en vervaardigen

| ID | Module |
|---|---|
| T-217 | Tolerantieketen |
| T-218 | Passingen en speling |
| T-219 | Ruwheid en oppervlaktekwaliteit. [Deels, kwalitatieve ruwheid](../site/techniek/verspaningslab/#slijpen/vrij). Zie [Verspaningslab](verspaningslab.md). |
| T-220 | Verspaningskracht en snijsnelheid. [Deels, snijsnelheid en afname](../site/techniek/verspaningslab/#berekeningen/vrij). Zie [Verspaningslab](verspaningslab.md). |
| T-221 | Gereedschapsslijtage |
| T-222 | 3D-print oriëntatie en sterkte. [Deels, oriëntatie en relatieve belastingsrichting](../site/techniek/fabricagelab/#fdm/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-223 | Spuitgietmatrijs vulproces. [In ontwikkeling](../site/techniek/fabricagelab/#spuitgieten/vrij). Zie [Fabricagelab](fabricagelab.md). |
| T-224 | Lasvervorming en restspanningen |
| T-225 | Materiaalkeuzematrix |
| T-226 | Ontwerp voor assemblage |
| T-227 | Exploded view montagevolgorde |
| T-228 | CAD parametrisch ontwerp |

### Proces en bedrijfsvoering

| ID | Module |
|---|---|
| T-229 | Procesregelkring met storing |
| T-230 | P&ID naar werkende installatie |
| T-231 | Veiligheidsklep en overdrukscenario |
| T-232 | HAZOP scenario verkenner |
| T-233 | Batchreactor planning |
| T-234 | Warmte-integratie pinch concept |
| T-235 | Massa- en energiebalans. [Deels, energiebalans van centrales](../site/techniek/turbinelab/#centrales/vrij). Zie [Turbinelab](turbinelab.md). |
| T-236 | Kwaliteitscontrole steekproeven |
| T-237 | Statistische procesbeheersing SPC. [Deels, meetreeks met drift en controlekaart](../site/techniek/productielab/#oee/vrij). Zie [Productielab](productielab.md). |
| T-238 | OEE storingssimulator. [In ontwikkeling](../site/techniek/productielab/#oee/vrij). Zie [Productielab](productielab.md). |
| T-239 | Bottleneck en wachtrij. [In ontwikkeling](../site/techniek/productielab/#knelpunten/vrij). Zie [Productielab](productielab.md). |
| T-240 | Kanban productiestroom |
| T-241 | Voorraad en bestelpunt |
| T-242 | FMEA risicoprioritering |

### Bouw en infrastructuur

| ID | Module |
|---|---|
| T-243 | Grondspanning en zetting |
| T-244 | Stabiliteit talud |
| T-245 | Grondwaterstroming door dijk |
| T-246 | Belastingafdracht gebouw |
| T-247 | Bouwfysica vochttransport |
| T-248 | Dauwpunt in gevelconstructie |
| T-249 | Ventilatie en CO2 accumulatie |
| T-250 | Brand- en rookverspreiding gebouw |
| T-251 | Verkeerslichtregeling optimaliseren |
| T-252 | Verkeersstroom en filegolven |
| T-253 | Rioolstelsel bij piekbuien |
| T-254 | Waterberging en infiltratie |

### Robotica en embedded

| ID | Module |
|---|---|
| T-255 | Directe kinematica robotarm |
| T-256 | Inverse kinematica robotarm |
| T-257 | Robottraject met snelheidsprofiel |
| T-258 | Botsingsdetectie robotcel |
| T-259 | Encoder fout en homing |
| T-260 | Sensorfusie met IMU |
| T-261 | Kalmanfilter conceptueel |
| T-262 | Digitale communicatie CAN-bus |
| T-263 | UART SPI I2C signaalverloop |
| T-264 | Real-time taakplanning |
| T-265 | Embedded interrupt en timing |
| T-266 | Machine vision objectdetectie |

### Onderhoud en diagnose

| ID | Module |
|---|---|
| T-267 | Storingsboom analyse |
| T-268 | Foutzoeken elektrische aandrijving |
| T-269 | Foutzoeken pneumatische cilinder. [Proefversie](../site/techniek/pneumatieklab/#diagnose/vrij). Zie [Pneumatieklab](pneumatieklab.md). |
| T-270 | Foutzoeken hydraulisch ventiel |
| T-271 | Foutzoeken warmtepomp |
| T-272 | Trillingsdiagnose lager |
| T-273 | Thermografie foutdiagnose |
| T-274 | Conditiebewaking motor |
| T-275 | Onderhoudsinterval optimaliseren |
| T-276 | Root cause analysis simulator |


## Ontwikkelkeuze

Prioriteit: 1 Storingsdiagnoselab, 2 Sterkteleerlab, 3 Pompen- en leidingnetlab, 4 Robotkinematicalab, 5 Materiaalkundelab, 6 Regelsystemenlab, 7 Elektrotechnisch meetlab, 8 Procesveiligheidslab. Hergebruik bestaande labmodules waar mogelijk. Voor iedere bouwopdracht eerst curriculumdoelen en leerjaar concretiseren, bronvalidatie uitvoeren, modellen en hun grenzen expliciteren, veiligheidscontext opnemen en mobiel ontwerp toetsen.
