# Ontwikkelmarathon · sessie 22

Werkpakket U bij [#1290](https://github.com/jtreinders/Oefenlab/issues/1290), met [het technische register in #790](https://github.com/jtreinders/Oefenlab/issues/790) en de [uitbreiding van Motorenlab in #678](https://github.com/jtreinders/Oefenlab/issues/678). De [audit per idee-ID](dekking.md) geeft de inhoudelijke dekking op main en wat deze sessie toevoegt. Sessie 16 [#1342](https://github.com/jtreinders/Oefenlab/pull/1342) is in de eindmeting meegerekend. De registratie uit [#1343](https://github.com/jtreinders/Oefenlab/pull/1343) is meegenomen bij de rebase. De overige open PR’s raken de hier gebouwde proeven niet.

## Veertien interactieve proeven

| Leerlingroute | Uitwerking |
|---|---|
| [Mechanismenlab](../../site/techniek/mechanismenlab/index.html) | Acht proeven voor vmbo, mbo en hbo. Kogellager met smeerfilm en buitenringfout. Droge koppeling met slip en warmte. Vliegwiel met wisselkoppel. Vierstang met instelbare geometrie. Cardankoppeling met toerentalrimpel. Lineaire as met stappenmotor en servovergelijking. Lagerconditie met trendprognose. Wisselende asbuiging met S–N-kromme. |
| [Viercilinder-benzinemotor](../../site/techniek/motorenlab/index.html?motor=viercilinder) | Eén krukas met vier fasen en volgorde 1–3–4–2. Instelbare compressie en kleptiming, een uitgeschakelde bougie, hoekstap naar het volgende vonkmoment en gasdrukkoppel met gezonde referentie. De proef is opgenomen in Uitleg en de krukhoekoefeningen. |
| [Laser en waterstraal](../../site/techniek/fabricagelab/#straalsnijden/vrij) en [Verbindingen](../../site/techniek/fabricagelab/#verbinden/vrij) | Doorsnede, bovenaanzicht en snijvenster voor lasersnijden, waterstraalsnijden en lasergraveren. Vier overlapverbindingen met voorspanning, klinkkopvorming, uitharding of capillaire bevochtiging. Een afschuifproef toont de grens voor slip of loslaten. |
| [Sorteercel](../../site/techniek/productielab/#sorteercel/vrij) en [Machine vision](../../site/techniek/productielab/#camera/vrij) | Afzonderlijke processtappen, veiligheidsstop, reset, startpuls en time-out. De camera rekent met een grijswaardenraster, drempelmasker en grootste verbonden gebied om smalle en brede producten te onderscheiden. |
| [Warmte-krachtkoppeling](../../site/techniek/turbinelab/#wkk/vrij) | Gasturbine- en warmtenetdoorsnede. De bestaande Braytonkern geeft het elektrisch vermogen. De warmtewisselaar levert naar vraag en capaciteit. Vervuiling en retourtemperatuur veranderen de warmtebalans. |

Alle proeven gebruiken de bestaande drie werkvormen. Onderzoeksopdrachten staan bij Vrij proberen of in de afsluitende uitlegstap. De dertien modules in de machinewerkplaats gebruiken de bestaande invoer, pauze, stapbediening, opslag en niveaugebonden oefeningen. De viercilinder gebruikt de bestaande doorsnede en oefenmotor van Motorenlab.

De getoonde snelheden zijn didactisch vertraagd. Het viercilindermodel berekent gasdrukkoppel zonder massa-, aandrijf- en wrijvingsdynamica. De sportieve klepvensters zijn illustratief. De prognose en S–N-krommen gebruiken voorbeeldmateriaal en fictieve meetdata. De camera gebruikt een zelf berekend raster. De afname- en verbindingsmodellen gebruiken voorbeelden voor vergelijking. De sorteercel bevriest beweging direct bij een stop en biedt een vaste procesvolgorde om te onderzoeken. De bronverwijzingen en modelscope staan in *Voor de docent* bij elk lab.

## Verificatie

- 33 modeltests op actuele main, waarvan 15 nieuwe en 18 bestaande voor Motorenlab en Overbrengingen. De nieuwe tests controleren onder meer de ontstekingsfasen, gasdrukkoppel, koppelingswarmte, kinematica, lagerpassage, S–N-kromme, stop/reset/start, beelddrempel en energiebalans.
- [Gerichte Chromium-proef](../../bronnen/sessie-22-techniek/browser.py) op 1280, 390 en 320 px. Controle op werkvormen, stapbediening, toetsenbord voor krukhoek, modelinstellingen, toestand na herladen, console en HTTP-fouten in vijf labs.
- [Screenshots](../../bronnen/sessie-22-techniek/beelden) voor vijf representatieve situaties op desktop en mobiel.
- Basiscontrole met tools/controleer.py en diffcontrole. Stereolab geeft de bestaande waarschuwing over de pauzeknop.
- Vakdocentreview, praktijkvalidatie, een handmatige schermlezertest en een Safari-proef staan open.

## Registratie

De afzonderlijke integratiestap vermeldt Mechanismenlab bij **Techniek → Motoren en aandrijving**, met de status **In ontwikkeling**, doelgroep vmbo/mbo/havo/vwo en hoger onderwijs. Hij voegt de tegel, canonical en sitemap-URL toe en actualiseert vindtermen bij de vier bestaande labs. De leerlingroutes staan bij de implementatie.

Gebruik de kolom **Na** in [de audit](dekking.md) voor de zestien veranderde IDs. T-002 en T-027 houden hun bestaande inhoudelijke status en krijgen de uitbreiding als aanvullende verwijzing. T-272 houdt zijn bestaande spectrale diagnosedekking. De meetproeven uit #1342 hebben een eigen herkomst en tellen mee op main. De audit blijft per ID leesbaar naast de centrale registers.

De openbare logboekconcepten zijn sessie22-mechanismenlab, sessie22-viercilinder, sessie22-fabricage, sessie22-productie en sessie22-wkk. Bevestig de publicatiedatum op basis van de live gecontroleerde versie.

## Resterende dekking

De audit laat alle open en gedeeltelijk uitgewerkte onderwerpen zien. Voor de gevraagde zoekrichtingen blijven vooral turbolading, Wankel, automatische/CVT-transmissie, compoundstoom, een vrij parametreerbare Rankinekring, de gespecialiseerde lasprocessen, hardsolderen, een programmeerbare sequentiegrafiek en economische optimalisatie van onderhoud over. Het bestaande warmtevat, de koelkring, compressor, energieterugwinning, remmen, differentieel en robotkinematica zijn al bruikbaar en worden per idee in de audit onderbouwd.
