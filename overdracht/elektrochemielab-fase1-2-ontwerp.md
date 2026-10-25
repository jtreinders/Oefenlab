# Elektrochemielab 6 vwo — ontwerpbesluit fase 1 en referentiemodule fase 2

**Status:** ontwerp ter inhoudelijke acceptatie; **nog geen toestemming voor implementatie**.  
**Werknaam:** Elektrochemielab (voorlopig).  
**Bron:** *Chemie Overal*, 5e editie, 6 vwo, H18 *Accu’s en brandstofcellen*, boekpagina’s 110–145, met H17 *Buffers en enzymen* als beperkte voorkennis.  
**Voorganger:** `Oefenlab_H18_werkdocument.md` (extern werkdocument van 25-10-2026; niet aanwezig in deze branch).  
**Bestaande richtlijnen:** `overdracht/ONTWIKKELAFSPRAKEN.md`, `overdracht/ONTWERPSTANDAARD.md`; vormgeving `site/gedeeld/oefenlab.css`.

## 1. Scope en toetsbare leerdoelen

Het lab bevat zes opeenvolgende onderdelen, met **Uitleg → Oefenen → Vrij proberen**, waarvan de volgorde vrij te wisselen is; voortgang en invoer blijven bij wisseling bewaard.

| Module | Inhoud | Expliciete boekdoelen (zie hieronder) |
|---|---|---|
| A Redox naar stroom | oxidatie/reductie, twee halfreacties, elektronenbalans en totaalreactie | BD01, BD02, BD05 |
| B Bouw een elektrochemische cel | elektroden/polen, Daniellcel, zoutbrug, ionen, massa- en concentratieverandering | BD01–BD03 |
| C Reken de bronspanning | standaardelektrodepotentialen en bronspanning | BD04 |
| D Accu en brandstofcel | werking van wegwerpbatterij, opladen/elektrolyse, brandstofcel | BD05–BD08 |
| E Energie en rendement | energiedichtheid per massa/volume, eenheden, kwaliteitsbegrip, rendementsreeks | BD09–BD11 |
| F Energietransitie | elektriciteitscentrale/STEG, CO₂-reductie, beargumenteerde keuzes | BD10, BD12–BD14 |

**Boekdoelen, geparafraseerd (geen letterlijke citaattekst):**  
BD01 elektrochemische cel verklaren; BD02 elektrodepolen/oxidator/reductor en beweging van elektronen en ionen aanwijzen; BD03 zoutbrug/membraan verklaren; BD04 bronspanning berekenen; BD05 batterijreacties op deeltjesniveau; BD06 oplaadbaar/niet-oplaadbaar vergelijken; BD07 elektrolyse bij opladen uitleggen; BD08 brandstofcel uitleggen; BD09 energiedichtheid berekenen; BD10 factoren bij energiedragerkeuze afwegen; BD11 kwaliteit van energie verklaren; BD12 elektriciteitscentrale beschrijven; BD13 CO₂-reductiemethoden verklaren; BD14 energietransitie beargumenteren.

**Afbakening:** geen Nernstvergelijking, geen schijnpreciese spanningssimulatie buiten standaardvoorwaarden, geen volledige batterijdegradatiemodellen en geen actuele politieke energiemix als vaste lesstof. De aanvullende vaardigheden uit eindopgaven komen in een aparte examencasus.

## 2. Interactieve referentiemodule B: Daniellcel

### 2.1 Leerlingervaring / scherm

**Titel:** Bouw een elektrochemische cel.  
**Eerste scherm:** korte context, tekening van twee bekerglazen en een uitwendige draad; losse onderdelen in een tray; actie `Bouw de cel`.  
**Middelste gebied:** grote, schaalbare SVG-cel met links Zn(s) in Zn²⁺(aq), rechts Cu(s) in Cu²⁺(aq), verbindende zoutbrug en voltmeter; altijd tekstuele legenda naast de tekening.  
**Onder:** voorspelvraag, genummerde redeneerstappen, feedback direct bij antwoord, `Controleer`, `Hint`, `Opnieuw`, `Volgende`.  
**Mobiel:** horizontaal scrollen is niet toegestaan; onderdelen stapelen en labels blijven leesbaar.  
**Animatie:** afspelen/pauzeren/opnieuw; verlaagde-bewegingsinstelling toont statische eindtoestand en verklarende tekst.

De referentiemodule moet zowel **onderzoekbaar** als **exact** zijn: de elektronenstroom in de draad is een model, niet een natuurgetrouwe animatie van individuele elektronen; de zoutbrug transporteert ionen, niet elektronen. Materie- en ladingsbalans zijn altijd correct. Geen zichtbare atomen die uit niets ontstaan of verdwijnen.

### 2.2 Uitleg als stap-voor-stapscenario

1. **Bouw:** plaats zink- en koperelektrode in hun eigen oplossingen. De cel levert nog geen stroom zolang het ionenpad ontbreekt.
2. **Sluit de zoutbrug aan:** laat zien dat hiermee ladingsophoping wordt voorkomen (geen elektronen door de brug).
3. **Bepaal halfreacties:** Zn(s) → Zn²⁺(aq) + 2 e⁻ en Cu²⁺(aq) + 2 e⁻ → Cu(s).
4. **Wijs anode/kathode aan:** voor deze stroomleverende cel Zn = anode/negatief/oxidatie, Cu = kathode/positief/reductie.
5. **Voorspel elektronenstroom:** van Zn via de draad en voltmeter naar Cu. Maak afzonderlijk onderscheid met conventionele stroomrichting.
6. **Voorspel ionenverplaatsing:** bij voorbeeldzoutbrug met KCl migreren Cl⁻-ionen naar de zinkhalfcel en K⁺-ionen naar de koperhalfcel. Toets verklaring via toenemende Zn²⁺ en afnemende Cu²⁺.
7. **Voorspel verandering:** Zn-elektrode verliest massa, Cu-elektrode wint massa, Cu²⁺-concentratie neemt af; kleurintensiteit is een kwalitatief model en hangt van de omstandigheden af.
8. **Bereken spanning (doorverwijzing C):** met standaardreductiepotentialen E°(Cu²⁺/Cu) = +0,34 V en E°(Zn²⁺/Zn) = −0,76 V volgt E°cel = 0,34 − (−0,76) = 1,10 V onder standaardomstandigheden.
9. **Samenvatting:** koppeling halfreacties ↔ iontransport ↔ elektronentransport ↔ spanning. Maak na de uitleg één nieuwe voorspelvraag om werkelijk begrip te toetsen.

**Bron in het boek:** §18.1, boek p. 112–117, in het bijzonder het voorbeeld ‘De daniellcel’ en de figuur van de twee halfcellen.

### 2.3 Oefenen

Aparte, controleerbare deelhandelingen:
- selecteer wie oxideert en reduceert;
- schrijf of kies beide halfreacties (vorm, lading en elektronen checken);
- plaats de labels `anode`, `kathode`, `+` en `−`;
- teken de richting van e⁻ in uitwendige stroomkring;
- voorspel de netto migratierichting van kationen en anionen in zoutbrug;
- voorspel relatieve massa van beide elektroden;
- verantwoord waarom zonder zoutbrug de stroom snel stopt.

**Feedback moet oorzakelijk zijn:** verwisselde plus/min veroorzaakt niet automatisch dat de oxidatiehalfreactie fout is. Maak onderscheid tussen `elektronen in de zoutbrug`, `ionen in de draad`, `kathode = oxidatie` en `ladingstoename niet gecompenseerd`. Bij elke fout kan de leerling dezelfde stap opnieuw uitvoeren. `Toon uitwerking` pas na aantoonbare pogingen; hulp geleidelijk afbouwen.

**Antwoordcontrole:** geen uitsluitend letterlijke stringvergelijking voor halfreacties. De chemische validator controleert links/rechts op atoom- en ladingsbehoud, correcte elektronenlocatie, toestand en betekenis van de gekozen koppels. Correcte equivalenten zijn toelaatbaar; onmogelijke halfreacties niet. De algemene beoordelingslogica moet onafhankelijk van de tekenlaag getest worden.

### 2.4 Vrij proberen

Leerling mag opbouwen en afbreken, losse labels aan/uit zetten, stroomrichting voorspellen en animatie pauzeren. Bij wijzigen keert de simulatie terug naar een consistente toestand. **Geen concentratieknop die een schijnbaar exacte spanning suggereert.** Een elektrodeselector voor extra redoxkoppels is een optionele uitbreiding **na** goedkeuring van redoxdata en valide koppelselectie; niet in de MVP.

### 2.5 Simulatiestatus (ontwerpcontract)

Een expliciete toestand voorkomt animatiefouten:

```js
{
  electrodeLeft: "Zn", electrodeRight: "Cu",
  halfCellLeft: "Zn2+", halfCellRight: "Cu2+",
  saltBridge: "KCl", bridgeConnected: false,
  wireConnected: false, mode: "discharge",
  explanationStep: 0, playing: false
}
```

Het model heeft gescheiden data voor **chemie** (reacties, lading, potentialen en validatie), **weergave** (SVG/animatiesnelheid, kleur en labels) en **leerroute** (opdracht, hulp, feedback, voortgang). De animatie moet alleen vooraf gevalideerde processen visualiseren. Schakelvoorwaarden: alleen bij gesloten externe kring en aangesloten zoutbrug een doorgaand celproces; een statische illustratie mag wel altijd getoond worden.

### 2.6 Acceptatiecriteria voor fase 2

- Beide halfreacties en de totaalreactie kloppen op atomen en lading.
- e⁻ beweegt uitsluitend door de uitwendige kring; zoutbrug bevat uitsluitend ionen.
- KCl-richtingen in bovenstaande situatie kloppen.
- Zn-massa omlaag, Cu-massa omhoog, veranderingen in Cu²⁺ en Zn²⁺ verklaard.
- Bronspanning onder standaardvoorwaarden 1,10 V, geen ongefundeerde tijdafhankelijkheid.
- Anode/kathode altijd op chemische definitie gebaseerd, **niet** op vaste polariteitslabels voor alle toestanden (belangrijk bij toekomstige elektrolyse).
- Alle interacties via toetsenbord/touch en minimaal 44 × 44 px; toegankelijke SVG-omschrijving en tekstuele alternatieven.
- Uitleg-, oefen- en vrij-proberenstatus blijven bij navigeren bewaard.
- Reduced-motion, pauze/herstart en mobiel Safari gecontroleerd.
- Gegevens-/acceptatietests draaien lokaal en in CI, zonder externe afhankelijkheden.

## 3. Reeds aanwezige code en beelden — verkenning 25-10-2026

| Bron | Reëel hergebruik | Niet zonder aanpassing hergebruiken |
|---|---|---|
| `site/gedeeld/oefenlab.css`, `site/gedeeld/lettertypen.css` | kleuren (scheikunde paars), typografie, knoppen, focus, responsieve basis | losstaand nieuw stijlsysteem |
| `site/gedeeld/animatie-bediening.js`, `site/gedeeld/uitleg-animatie.js` | bedieningspatronen, pauzeren en duidelijke stapwissel | afhankelijkheden uit andere simulaties blind kopiëren |
| `bronnen/stoffenlab/src/core.js`, `rekenen.js`, `stap.js` | adaptieve stappen, formatteren, significante cijfers, grafische overgangen | vmbo-afhankelijke vragenbanken en gedeelde globale namen |
| `site/scheikunde/reactielab.html` + `overdracht/reactielab.md` | behoud van atomen, 2D-weergave en antwoordfeedback als voorbeeld | volledige reactie-engine kopiëren zonder redox- en ladingsvalidatie |
| `site/scheikunde/formulelab.html` + `overdracht/formulelab.md` | ionnotatie en stap-voor-stapbehandeling | 3D als verplichte afhankelijkheid |
| `site/scheikunde/massalab.html` + `overdracht/massalab.md` | massa-eenheden, redeneren vanuit massa | VMBO-standaardresultaten als VWO-norm |
| `site/img/catalogus/afbeeldingen.json`, `site/afbeeldingen/bibliotheek.js` | centraal beeldbeheer en veilige selectie | er zijn geen goedgekeurde Daniellcel-, accu- of brandstofcelbeelden gevonden |

**Beeldvoorstel:** de chemisch essentiële kern (halfcel, zoutbrug, ionen, elektronen) als eigen SVG, niet als fotorealistische AI-afbeelding. Voor contextbeelden (batterij, accu, elektrische auto, waterstofinstallatie, centrale) pas nieuwe foto's maken of kiezen na afzonderlijke inhoudelijke controle; geen niet-goedgekeurde catalogusbeelden inzetten.

## 4. Bouwvolgorde na acceptatie

**Fase 3 — onafhankelijke redoxkern.** Getypeerde databank voor redoxkoppels, halfreactiecontrole, elektronenbalans, celpolen en E° onder standaardvoorwaarden; eerst tests, daarna UI.  
**Fase 4 — Daniellcel-MVP.** SVG, stappen, interactiviteit, foutfeedback, drie modi en tests.  
**Fase 5 — andere batterij- en brandstofceltypen.** Echte elektrolyse-/ontladingsmodi en chemisch gespecificeerde brandstofcelreacties.  
**Fase 6 — energie en energietransitie.** Rekenmodellen met eenheden, rendement, centrale/CO₂-vergelijking en argumentatierubric.  
**Fase 7 — eindcontrole en oplevering.** Leerdoelenmatrix, vwo6-vakcontrole, browser/device/CI-tests en vrijgave per PR.

**Voorgestelde nieuwe paden:** `bronnen/elektrochemielab/`, `site/scheikunde/elektrochemielab.html`, `overdracht/elektrochemielab.md`. Nog niet aanmaken in dit ontwerptraject. De definitieve naam en de publicatieplek blijven apart te beslissen.

## 5. Open ontwerpbesluiten vóór implementatie

1. Werknaam **Elektrochemielab** en de zes modules: inhoudelijk akkoord?
2. Referentiemodule Daniellcel: akkoord op chemie, beginscherm, negen uitlegstappen en toegestane vrij-proberen-instellingen?
3. Waar leggen we de drempel tussen een juiste **halfreactie** en een nog onvoldoende verklaring (automatische controle van tussenstappen versus docentbeoordeling)?
4. Moeten leerlingen bronspanning opzoeken in hun eigen Binas of komt een navigeerbare selectie van de relevante tabelwaarden in de applicatie?
5. Wat is de gewenste beheersingsgrens voor het vwo6-leerpad? Niet stilzwijgend 5/6 of 8/10 overnemen.

**Geen websitebestanden, bestaande labs, gedeelde CSS of leerlingafbeeldingen in deze fase gewijzigd.**
