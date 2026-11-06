# Nulmeting ronde 5

Basis: actuele main `3b9049f`, inclusief ronde 4, PR #359 (`c985fd4`). Open PR's #348/#349/#350 betreffen Rekenlab en #308/#309/#310 Weerlab; geen noodzakelijke voorgangers. Eigen branch `feature/rekenhuis-urban-ronde5-visueel`.

De beelden in [voor](voor/) zijn echte lokale Chromium-screenshots van deze basis, DPR 1, viewporthoogte 1000, touch aan. Beide oorspronkelijke routes zijn op 390/768/1280 vastgelegd, ook in het huisoverzicht. Negen objectkaarten tonen ieder vier SVG-aanzichten, op een gelijke detailuitsnede vóór/na, met 320×320 per vak. Bij de poster zijn alleen 0 en 3 plaatsbaar. Alle 36 bronaanzichten zijn op grenzen gecontroleerd met `getBBox()`; geen overschrijding gevonden.

| Prioriteit | Aspect | Nulmeting ronde 4 | Soort / ingreep |
|---|---|---|---|
| P1 | Vorm en verhoudingen | Bank, matras en kussen zijn rechthoekige dozen; stoelrug nauwelijks gestoffeerd | Visueel: afgeronde lokale contouren, vormlicht, naden |
| P1 | Materiaalherkenbaarheid | Hout en stof vooral vlakke kleur met gelijke lijnen | Visueel: rustige verlopen, onregelmatige nerven, minder lijnherhaling |
| P1 | Licht en schaduwen | Rechthoekige schaduwvlakjes hebben dezelfde hardheid; weinig contact onder poten | Visueel: twee lichte contouren, afzonderlijk pootcontact; kleed bijna schaduwloos |
| P2 | Detaillering | Boeken alleen onderin; bureauconstructie summier | Visueel: verspreide boekgroepen, dozen/liggend boek, stalen verbindingen |
| P2 | Architectuur | Baksteentinten en voegen herhalen; vloer heeft twee lagen regelmatige nerf | Visueel/performance: deterministische variatie, één planklaag; raamdiepte |
| P2 | Isometrische correctheid | Projectie/ankers en plaatsing consistent; raam/deur afgeschermd | Geen aangetoonde contractfout: behouden; alle rotaties opnieuw beoordelen |
| P2 | Samenhang | Petrol, warm hout/baksteen en staal vormen herkenbare familie | Behouden; daglicht hoofdlicht, lamp warm accent |
| P2 | Mobiele leesbaarheid | Grote meubels herkenbaar; skateboard zeer klein; geen paginaoverloop | Silhouet/contact versterken; bestaande inventariskeuze blijft nodig |
| P1 | Gewenste kwaliteitsstandaard | Duidelijk eenvoudiger dan het goedgekeurde, schilderachtige concept | Vorm en materiaal verbeteren; resterende kloof eerlijk benoemen |

Er is bij de nulmeting geen technische spel-, opslag- of plaatsingsfout vastgesteld. De constante schaduwverschuiving in schermruimte is een illustratietechnische tekortkoming: de nieuwe schaduwcontour wordt vóór projectie in lokale objectruimte verschoven en draait daardoor mee.

De bestaande 6×6-jongerenkamer bundelt bed/studie/ontspanning. Het 6×8-atelier heeft een lege werk-/loopzone en de rustplek vooraan. De vaste negen meubels beperken de creatieve identiteit (geen atelierwerkbank of materialenrek). Bestaande saves worden niet herschikt: voor deze visuele ronde wegen vrije deur/raam, bewezen plaatsing en opslagbehoud zwaarder dan een nieuwe demo-variant.
