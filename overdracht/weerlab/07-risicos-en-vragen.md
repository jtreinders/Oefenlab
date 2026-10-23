# 7. Risicoanalyse en open ontwerpvragen

## 7.1 Risico's

| Risico | Kans | Gevolg | Wat we eraan doen |
|---|---|---|---|
| **Scope groeit** (wereldbol, 3D, weersystemen tegelijk) | Groot | Nooit een bruikbare versie | Fasen met eigen akkoord; versie 1.0 is één landschap |
| **Beeld laat iets zien wat het model niet rekent** | Middel | Leerlingen leren iets onjuists | Elk getal heeft een soort (berekend / klimaat / schematisch); geen 3D-landschap tot de kern het ondersteunt |
| **Schijnnauwkeurigheid** (getallen met decimalen die niets betekenen) | Middel | Vertrouwen in onjuiste waarden | Regen in g/kg alleen op Verdieping; woorden op Basis en Gevorderd; afronden op 0,1 °C |
| **Schuiven die niets doen** | Middel | Misvatting "dit maakt niet uit" | Alleen schuiven die het model echt gebruikt (daarom geen windsnelheid in 1.0) |
| **Misvattingen versterkt** (wolk = damp, bos = regen) | Middel | Leerdoel gemist | Bewuste teksten en feedback (deel 4.5) |
| **Te druk op telefoon** | Groot | Onbruikbaar op 390 px | Labels naar lijst onder het beeld, zoom onder het landschap, vergelijken onder elkaar |
| **Moleculaire zoom te zwaar** | Klein | Haperen op oude telefoons | ≤ 60 moleculen, SVG, 3D pas laden op verzoek, pauze buiten beeld |
| **Afwijking van schoolboekwaarden** | Middel | Leerling ziet ander getal dan in boek | Verdieping toont model én vuistregel en legt het verschil uit (open vraag B4) |
| **Klimaatwaarden zonder goede bron** | Middel | Onjuiste gebieden | Alleen gemeten normalen met bron; test weigert data zonder bron |
| **Conflict met lopend werk** | Klein | Mergeconflicten | Alles in nieuwe mappen; alleen bij fase 2 één blok in `onderdelen.js` en een nieuw onderwerp in `VAKKEN`. Op 23 okt geen overlap met open PR's #120 en #121 |
| **Rechten op beelden** | Klein | Bronprobleem zoals bij de 3D-torso | Alleen eigen SVG-tekeningen; wereldkaart eigen of aantoonbaar publiek domein |

## 7.2 Beslissingen

*Alle beslissingen B1–B9 zijn op 23 oktober genomen volgens het advies hieronder (B2 en B4 met de keuze van JT).*

**B1. Doelgroep.** ChatGPT noemt groep 6–8 tot vwo 6. Oefenlab is volgens AGENTS.md voor het voortgezet onderwijs. Een aparte basisschoolstand kost extra teksten en tests.
*Advies:* vmbo 1 – vwo 6. Basis is eenvoudig genoeg voor groep 8, maar we schrijven er niet apart voor.

**B2. Tabbladvolgorde.** *Besloten op 23 oktober:* de nieuwste volgorde uit de ontwerpstandaard, **Uitleg · Oefenen · Vrij proberen**. AGENTS.md §6 noemt nog de oude volgorde; gelijktrekken is een aparte wijziging die alleen JT kan vragen.

**B3. Niveaunamen.** ChatGPT: Basis · Voortgezet · Verdieping. "Voortgezet" is verwarrend op een site voor het voortgezet onderwijs.
*Advies:* **Basis · Gevorderd · Verdieping**.

**B4. Natadiabatische afkoeling.** *Besloten op 23 oktober:* de gangbare schoolwaarde **0,5 °C per 100 m** (droog: 1 °C per 100 m) in alle teksten en opdrachten. Het model rekent met de echte, temperatuurafhankelijke waarde (± 0,4 bij 20 °C, ± 0,65 bij 0 °C). Waar een leerling zelf rekent (Verdieping), noemt de opdracht de vuistregel en legt de app het kleine verschil met het model uit.

**B5. 3D-landschap in versie 1.0?**
*Advies:* nee. Alleen 3D bij de moleculen. Zie LEESMIJ punt 5.

**B6. Wereldbol of kaart?**
*Advies:* eerst een vlakke kaart met vier gebieden (fase 5). Een bol kan later.

**B7. Naam, vak, plek.**
*Advies:* "Weerlab" (de eerste versie is eerlijk gezegd een waterkringloop- en klimaatlab; de naam groeit mee met latere fasen). Aardrijkskunde, `site/aardrijkskunde/weerlab/`, nieuw onderwerp "Weer en klimaat". Let op: de naam "-lab" is nog een open besluit (O1 in het werkregister); deze app volgt gewoon de huidige gewoonte.

**B8. Volgorde: rekenkern vóór scherm?**
*Advies:* ja. Zie [deel 6](06-ontwikkelplan.md).

**B9. Opbouw van het landschap.** Achtergrondafbeelding (ChatGPT: optie A of combinatie) of losse elementen (optie B)?
*Advies:* optie B in SVG met vier lagen; de berg wordt uit het terreinprofiel van het model getekend. Zie [deel 8](08-visuele-referentie.md).

## 7.3 Open ontwerpvragen voor later (geen besluit nu nodig)

1. **Landschap aanpassen.** Alleen de berghoogte (versie 1.0), of later een editor? Een editor vraagt een kern die met elk terrein overweg kan. Pas na versie 1.0 bekijken.
2. **Regen in millimeters.** Kan met een aanname voor luchtstroom en tijdsduur, of met klimaatnormalen. Fase 5 beslissen.
3. **Seizoenen.** Nodig voor moesson (Himalaya) en het Nederlandse neerslagjaar. Hoort bij de module Weersystemen.
4. **Ijsfase in de kern.** Kleine invloed op de temperatuur; wel belangrijk voor sneeuw-uitleg. Samen met de sneeuw-zoom.
5. **Koppeling met Toetslab.** Een vragenbank "Weer en klimaat" en daarna "Zo leer je dit". Na versie 1.0.
6. **Methodekoppeling.** Welke hoofdstukken uit jouw methodes passen? Niet in de app (methode-onafhankelijk), wel in de overdracht.
