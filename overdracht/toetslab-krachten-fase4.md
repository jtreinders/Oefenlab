# Toetslab — Krachten, fase 4

20 oktober 2026. Status: **ter controle**, geen releasegoedkeuring.
Opdracht van de eigenaar: “Start fase 4”, vervolgens “Ga verder”.
Branch: `codex/toetslab-krachten`, vanaf actuele GitHub-main
`16226f29fe64c8fca201430d4b16ca53a19151f5` (gemergde fase 3, PR #38).
Ter controle: [PR #39](https://github.com/jtreinders/Oefenlab/pull/39).
Geen merge of publicatie uitgevoerd.

## Inhoud en leerlijn

56 gegenereerde families binnen dezelfde Toetslab-app. TL, leerjaar 2–4:
24 families beschikbaar in klas 2 en alle 56 in klas 3 en 4. Iedere familie
heeft onderwerp, leerdoel, leerjaar, moeilijkheid 1–3, punten, RTTI,
vaardigheid, antwoordmodel en foutcategorie. RTTI: **R 12, T1 24, T2 12, I 8**.
Iedere familie levert minstens twintig verschillende opgavevarianten in de
herhaalde generatietest. Een nieuwe toets kiest nieuwe seeds; navigeren en
nakijken veranderen de opgave niet.

| Families | Inhoud |
|---|---|
| b01–b06 | Kracht verandert vorm/beweging; spier-, span-, normaal-, veer-, zwaarte-, wrijvings-, lucht-, magnetische, elektrische en opwaartse kracht; massa/eenheid; actie-reactie onderscheiden van evenwicht |
| m01–m04 | Krachtmeter aflezen, nulafwijking corrigeren, passend bereik kiezen en schaaldeel bepalen |
| p01–p06 | Zwaartepunt, contactpunt van normaalkracht, zwaarte-/spankracht tekenen, verzwaarde bol onder water, richting versus zin |
| s01–s04 | N per model-cm, kracht en pijllengte omrekenen, aflezen op modelrooster, schuine pijl tekenen |
| r01–r08 | Collineaire som en verschil, ontbinden in horizontale/verticale component, 2D-resultante, vrije vector, constante snelheid, compenserende kracht en krachtenkoppel |
| z01–z06 | Fz = mg met g en kg, massa berekenen, andere g, Fv = Cu, uitrekking versus totale lengte, veerconstante uit tabel |
| h01–h08 | M/F/loodrechte arm, schuine kracht via componenten/kruisproduct, draairichting, evenwicht, balkgewicht en kracht door D |
| k01–k06 | Ideale touwvoering met 1/2/3/4/6 dragende delen, trekkracht, touwverplaatsing, hijshoogte, arbeid en vaste katrol |
| d01–d05 | Druk, kracht, totale contactoppervlakte, twee voeten, m²/cm², Pa/N per cm² en grotere contactoppervlakte |
| c01–c03 | Last vóór hijsen versus trekkracht bij hijsen; moment + veeruitrekking; krachtenevenwicht + pijlschaal |

Er zijn 17 meerkeuzefamilies en 39 families met de vijf nieuwe invoertypen:
26 getal, 2 veldenreeksen, 2 componentvectoren, 3 aanwijs- en 6 pijlvragen.
Alle 56 samen zijn 73 punten. Open/gesloten en de bestaande rekenreserve
gebruiken de bestaande selectie; de bank zet expliciet `reken:true` waar passend.
Er worden geen ongekozen leerdoelen toegevoegd om een minimum te halen.

## Actuele bronnen en hergebruik

Op de opgehaalde GitHub-basis opnieuw gelezen: ontwikkelafspraken,
fase-1-ontwerp, Toetslab-bronnen/overdracht en de actuele natuurkunde-apps.
Historische ZIP-/reviewkopieën zijn geen bouwbasis.

- `site/natuurkunde/krachten/krachten-tekenen.html`: de 25 huidige
  situatie-krachtcombinaties en de modellen uit `bronnen/krachten/NATUURKUNDIGE-CONTROLE.md`.
  Overgenomen patronen: 32 SVG-eenheden per model-cm, krachtpijl met los
  begin-/punthandvat, Pointer Events/capture, één pointer, fijnregeling en
  toetsenbord. Toetslab krijgt een compact modelrooster, geen tweede geodriehoektool.
- `site/natuurkunde/krachten/krachten-samenstellen.html`: componentoptelling,
  kop-staart/parallellogram en loodrecht ontbinden. In Toetslab beoordeelt de
  vraag de resulterende pijl/componenten. De bestaande volledige hulplijn- en
  kloonconstructies worden niet opnieuw ingebouwd; oefenlinks verwijzen naar de app.
- `bronnen/hefbomen/hefbomen-work/model.js` en actuele hefboomapp: momenttekens,
  loodrechte arm, balkmassa, één doorlopend ideaal touw en vijf steunverhoudingen.
  De zuivere touwgeometrie is lokaal herwerkt; het aantal steunspanningen wordt
  uit aansluitpunten afgeleid. Geen lesbesturing of 3D-module geïmporteerd.
- `bronnen/druk/druk-work/app.js` en `site/natuurkunde/druk.html`: gemiddelde
  contactdruk, totale oppervlakte en SI-conversie. De 22 oude vaste vragen
  blijven in hun app; de nieuwe bank gebruikt wisselende gegevens.
- Bestaande Toetslab-algebrahelpers worden alleen voor veilige breukinvoer,
  escaping en seedgenerator hergebruikt. Geen globaal script uit een lesapp geladen.

Krachtmeter- en veermodellen zijn nieuwe inhoud: er was geen gelijkwaardige
Toetslab-beoordeling voor aflezen, nulcorrectie of een kracht-uitrekkingstabel.
Geen losse nieuwe toetsapp, startpaginategel, server, npm, account of externe bron.

## Natuurkundige aannames en geldigheid

- Gewoonlijk g = 10 N/kg, telkens genoemd waar nodig. Bij de andere-g-vraag
  blijft massa gelijk en verandert Fz. Een massa in gram wordt naar kg omgerekend.
- De zwaartekracht grijpt in Z aan. De normaalkracht krijgt alleen in expliciet
  symmetrische situaties één middenpunt op het contactvlak. De lamp hangt aan
  één verticaal snoer en staat stil; Fs = Fz is hier gerechtvaardigd.
- De verzwaarde bol is volledig onder water. De massaloze buitenwand en zware
  kern bepalen Z; het midden van het verplaatste water bepaalt de opwaartse
  kracht. Deze punten zijn niet stilzwijgend gelijkgesteld.
- Richting is de werklijn; de pijlpunt bepaalt de zin. Een tegengestelde pijl
  krijgt geen richtings-/zinpunt. Een nulvector heeft geen richting en wordt
  via begrip/componenten beoordeeld, niet als een te richten pijl.
- Somkracht nul kan constante snelheid betekenen. Volledig evenwicht bij een
  balk vereist ook momenten; tegengestelde krachten op verschillende werklijnen
  kunnen een koppel vormen. Een actie-reactiepaar werkt op verschillende voorwerpen.
- Veerkracht volgt de wet van Hooke binnen het genoemde lineaire gebied.
  Uitrekking = belaste lengte − onbelaste lengte. C staat expliciet in N/cm
  of N/m; de tabelcontrole gebruikt ook een tweede niet-nulpunt.
- Momentencontrole gebruikt rx·Fy − ry·Fx; bij rechte hefbomen zijn de armen
  loodrecht. De gelijkmatige balk heeft Z op de halve balklengte; zijn gewicht
  telt mee als D niet onder Z ligt. Een kracht door D geeft moment nul.
- Takels zijn massaloos en wrijvingsloos, met gelijke touwspanning, bij hijsen
  met constante snelheid. De tekening is één doorlopend touw. Het vrije stuk
  bij een vaste katrol draagt de last niet; het vrije stuk bij een losse katrol
  kan wel een dragend deel zijn. Ftrek = mg/n en stouw = n·h; geen arbeidswinst.
- Druk is gemiddelde contactdruk met de totale relevante oppervlakte. Bij twee
  voeten telt 2·Avoet. 1 m² = 10.000 cm²; 1 N/cm² = 10.000 Pa.
  In de combinatievraag geldt de grondcontactdruk uitdrukkelijk vóór het hijsen.

## Antwoorden, punten en bediening

Getalvragen: 1 punt voor juiste waarde binnen de absolute marge en passende
grootheid. Meestal maximaal 0,1% numerieke afwijking, ten minste 10⁻⁸;
afleesvragen gebruiken 0,1 schaaldeel, pijlmeting 0,1 model-cm × schaal.
De expliciete tweedecimalen-vragen gebruiken 0,01; de druk/totaaloppervlak-
vragen waar passend 0,1 Pa. Voor iedere instantie staat `tol` vast.

De invoer accepteert komma, punt, breuken, gewone/Unicode-min en exponentnotatie.
Geen duizendtalscheiding. Zonder herhaalde eenheid geldt de veldlabel-eenheid.
Gelijkwaardige maten zijn toegestaan: kN/N, g/kg, m/cm/mm, m²/cm²/mm²,
Pa/kPa/N per cm², N·m/Ncm, N/m/N per cm. Arbeid in J accepteert ook N·m.
Verkeerde grootheden, nulnoemers, NaN/Infinity, tekst en extreem grote invoer
worden afgewezen. Invoer is begrensd; er wordt geen code geëvalueerd.

Veldenreeksen: 1 punt per juist veld (2 of 3). Componenten: 1 punt voor Fx en
1 voor Fy, inclusief teken. Een nulcomponent en de nulvector zijn geldig.
Aanwijsvragen: 1 punt voor een punt binnen de semantische cirkelzone rond het
modelpunt, straal **0,2 model-cm**. De grotere handvatten vergroten die zone niet.

Pijlvragen hebben ieder 3 onafhankelijke punten:

1. Begin in de juiste zone (0,2 model-cm). Bij een vrije vector mag de pijl
   verschuiven, mits beide punten binnen het werkvlak vallen en de pijl niet leeg is.
2. Richting én zin binnen **4°**, inclusief een juiste pijlpuntkant.
3. Lengte binnen **0,1 model-cm** (1 model-mm).

Het werkvlak is x = 0…12 en y = 0…10 model-cm. Eén model-cm bestaat uit
32 SVG-eenheden, niet noodzakelijk één fysieke schermcentimeter. Toleranties
zijn modelmaten en veranderen niet door venstergrootte, zoom of scroll.
Een pijl met gelijke begin-/eindcoördinaten is leeg en krijgt geen punten.

Gelijkwaardige bedieningsroutes:

- Klik/tik om begin/pijlpunt of een aanwijsplek te kiezen. Alleen bij tikken
  wordt op het algemene 0,1-model-cm-rooster afgerond; nooit naar het goede antwoord.
- Groot vierkant beginhandvat voor verplaatsen van de hele pijl; rond handvat
  voor draaien/lengte. Handvatten zijn minimaal 44 schermpixels, ook bij zoomen.
- Begin met pijltjes verplaatsen per 0,1 cm; Shift 0,5 cm. Rond pijlhandvat:
  links/rechts 1° draaien, omhoog/omlaag 0,1 cm langer/korter; Shift vijfvoudig.
  Knoppen bieden dezelfde draai-/lengtestappen. Alle coördinaten kunnen getypt worden.
- Ongedaan maken (maximaal veertig lokale stappen) en wissen. Een tik op een
  handvat zonder daadwerkelijke sleepbeweging maakt geen antwoord aan.
- Normaal/150%/200% werkvlak, intern verschuifbaar zonder horizontale pagina-overloop.
- Eén actieve pointer, capture, opruimen bij up/cancel/lost capture, focusverlies,
  vraagwissel, stoppen en resultaat. Bij afbreken blijft de laatste geldige
  leerlingpositie behouden; met Ongedaan maken kan die worden teruggenomen.

De eerste weergave toont alleen de gegeven situatie/krachten en geparkeerde
handvatten, geen leerlingantwoord of oplossingspijl. Live lengte/kracht/hoek
worden uitsluitend uit de werkelijk gekozen pijl berekend. Het nakijkoverzicht
bewaart die pijl/het gekozen punt naast het model; niets wordt gecorrigeerd of
opnieuw gegenereerd. Toetsmodus toont beoordeling/model pas na inleveren.
Geschiedenis gebruikt de bestaande banksleutel `toetslab-hist-krachten`.
Zoals eerder worden scores na herladen bewaard, geen hervatbare volledige toets.

## Bestanden en risicoafbakening

- Nieuwe bank in `bronnen/toetslab/src/banken/krachten.vragen.js` en gebouwde kopie.
- `07-fysica.js`: getallen/eenheden en lokale SVG-/touwmodellen.
- `08-krachten-generatie.js`: alle 56 seedgestuurde families.
- `09-krachten-controle.js`: onafhankelijke herleiding en vijf scorers.
- `10-krachten-bediening.js`: invoer, pointer-/toetsenbordbediening en antwoordweergave.
- `engine.js`: vijf open typen en optionele opruimhook. De renderer-setter bewaart
  de vraagindex, zodat een oude actieve invoer niet naar een nieuwe vraag kan schrijven.
  Bestaande renderers hebben geen opruimhook nodig; scores blijven ongewijzigd.
- `style.css`: uitsluitend lokale fy-klassen en bediening binnen Toetslab.
- Tests, BOUWEN.md, bank-LEESMIJ en overdracht. `site/toetslab/toetslab.html`
  wordt uit bron gebouwd; geen gedeelde bestanden of natuurkunde-apps aangepast.

De generatorantwoordcontrole deelt alleen basisreken-/tekenfuncties, niet de
gekozen uitkomst als bewijs. Vectoren worden onafhankelijk per component
opgeteld; momenten met kruisproduct; druk in SI. Steunspanningen volgen uit
de geometrische aansluiting op het bewegende geheel, plus een arbeidscontrole.
De Node-test heeft daarnaast een los tekst-/SVG-orakel buiten de productberekeningen.
Bij takels leidt dit de steunverhouding af uit de verandering van totale getekende
touwlengte als het bewegende geheel verplaatst: virtuele arbeid. Krachtmeter-
antwoorden volgen uit de echte SVG-labels en aanwijzerpositie.

## Uitgevoerde kwaliteitscontrole

Reproduceerbare commando's staan in `bronnen/toetslab/BOUWEN.md`.

- **136.000** instanties over alle aangeboden jaren/niveaus, 1.000 reproduceerbare
  seeds per familie/jaar/niveau. **92.000** onafhankelijke tekst-/SVG-orakels voor
  reken- en tekenmodellen, daarnaast begripscontroles voor alle meerkeuzevragen.
- **7.168** extra minimum-/maximumcombinaties en **1.120** bewust onjuiste
  antwoordmodellen; alle afgewezen. Geen hergeneratie of reserveopgaven nodig.
- Minstens twintig verschillende varianten per familie, determinisme,
  passende eenheden en 2.112 selectie-/filtercombinaties gecontroleerd.
- Correct/fout/leeg/deelantwoorden; nulvector; nulnoemer en ongeldige invoer;
  gram/kg; kwadratische oppervlakteconversie; N/m versus N/cm; twee voeten;
  balkgewicht; nulmoment; tegengestelde zin; vrije vector; 1/2/3/4/6 dragende delen;
  grenswaarden net binnen/op/buiten 4°, 0,1 cm en 0,2 cm gecontroleerd.
- Browser: alle **56 families op 390, 768, 1280 en 1920 px**, inclusief vijf
  invoertypen, figuur/labelgrenzen, minimale handvatmaat, filters, maximale scores,
  toetsmodus, terugnavigatie, vaste vraagdata, eenheden, deelpunten, geschiedenis
  en gericht oefenen. Geen consolefouten, 404 of externe verzoeken.
- Echte Chromium muis-, touch- en pen-events: tikken/slepen, toetsenbord,
  zoom/scroll, tweede pointer, actieve touchcancel, focusverlies en vraagwissel
  tijdens capture. Late events veranderen geen antwoorden na opruimen.
- Geblokkeerde localStorage werkt zonder uitval. Mobiele pijlweergave visueel bekeken.
- Meetkunderegressie: **103.000** instanties, **72.000** tekstorakels,
  **720** foutmodellen, 1.344 filtercombinaties en 287 oude scoregevallen geslaagd.
- Algebraregressie: **110.000** instanties, **112.560** onafhankelijke tekstorakels
  inclusief 2.560 grensgevallen, **800** foutmodellen en 1.920 filters geslaagd.
- Browserregressies: 36 meetkundefamilies en 40 algebrafamilies op vier breedtes,
  plus **683 bestaande vragen per niveau**. Oude scores, formule-/eenhedencontrole,
  geschiedenis, navigatie en zelfbeoordeling geslaagd.
- `python3 tools/controleer.py`: 72 HTML-bestanden, alles in orde.
- Brede sitebrowsercontrole: **57 pagina's in orde**. Alleen twee bekende
  breedtewaarschuwingen in Schakelingenlab: practicum 567 px en lab 615 px bij
  390 px schermbreedte. Die bestanden zijn niet veranderd. Het ongewijzigde
  testscript is via een tijdelijke wrapper met `/usr/bin/chromium` gestart.

De gerichte krachtenbrowsercontrole is na de laatste ontbindvariant op alle
vier breedtes opnieuw geslaagd. De modeltest controleert bovendien beschadigde
veertabelcellen, gegeven pijlen en figuurlabels. Tijdelijke logs, JSON en
screenshots staan buiten de repository. De gebouwde sitebestanden zijn
bytegelijk aan de bronuitvoer; de tijdelijke out-map is verwijderd. Syntax-,
repository- en diffcontrole zijn geslaagd. De laatste GitHub-controle bevestigt
dezelfde main-basis `16226f2`; er zijn geen tussentijdse wijzigingen gemist.

## Beperkingen

Geen fysiek touchscreen, echte pen, Safari, Firefox, schermlezer of handmatige
leerling-/docentacceptatie getest. Touch/pen zijn Chromium-emulatie.
Geen vrije handschriftconstructies, geodriehoek, eigen takelontwerp, volledige
kop-staart-/parallellogramhulplijnbeoordeling, rotatiedynamica, materiaaleigenschappen,
PDF/export of vervanging van bestaande afbeeldingen toegevoegd. De bestaande
lesapps bieden de uitgebreide constructie-oefeningen. Deze fase wijzigt alleen
Toetslab; release vereist afzonderlijke expliciete goedkeuring van de eigenaar.


## Oplevering

De definitieve sitebuild is na de aangescherpte veertabel-/figuurcontrole nogmaals
via de volledige krachtenbrowsertest gecontroleerd: alle vier breedtes en de
extra touch-/pen-/cancel-/focus-/vraagwisselcontroles geslaagd. Een voorafgaande
extra startpoging bleef bij het aanvragen van lokale servertoegang hangen;
die poging telt niet mee als testresultaat. De daaropvolgende volledige run is
wel geslaagd. Branch en code staan in PR #39; overdracht en testuitslag zijn
bijgewerkt. Werkkaart: **Ter controle**. Alleen de eigenaar kan na afzonderlijk
releaseakkoord laten samenvoegen/publiceren.
