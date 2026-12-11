# Biologie, cluster C van #1290

## Plaatsing

| Idee of issue | Status in deze PR | Route | Opbouw |
| --- | --- | --- | --- |
| I-009 Osmose | Gerealiseerd op de PR-branch | `biologie/osmose/osmoselab.html` | Zelfstandig lab naast Cellen. Van membraan en watertransport naar turgor en plasmolyse. |
| I-011 Fotosynthese | Gerealiseerd op de PR-branch | `biologie/fotosynthese/fotosyntheselab.html` | Zelfstandig lab op bladniveau. Linkt door naar Ecosystemen voor het effect van licht op populaties en stofstromen. |
| #685 Temperatuurregeling | Gerealiseerd op de PR-branch | `biologie/ademhaling/temperatuurregeling.html` | Verdieping bij Ademhaling over hypothalamus, spieren, huid en warmtebalans. |
| #687 Ademhaling vwo | Gerealiseerd op de PR-branch | `biologie/ademhaling/ademhaling-vwo.html` | Verdieping bij Ademhaling over ventilatie, diffusie en het Bohr-effect. |

[PR #1296](https://github.com/jtreinders/Oefenlab/pull/1296) · [Werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290) · [Temperatuurregeling #685](https://github.com/jtreinders/Oefenlab/issues/685) · [Ademhaling vwo #687](https://github.com/jtreinders/Oefenlab/issues/687)

Cellen behandelt de bouw van cellen en het gebruik van de microscoop. De nieuwe ingangen voegen processen en vergelijkende proeven toe. De fotosyntheseberekening in Ecosystemen zit op het niveau van producenten in een voedselweb en rekent netto groei. Het nieuwe lab laat op bladniveau afzonderlijk zien hoe de bruto vastlegging en ademhaling bijdragen aan netto CO₂-opname. De bestaande uitleg over Ademhaling, de tekening met strotklepje en strottenhoofd, de 3D-luchtwegen en de oefenroute behouden hun eigen ingang en gegevens. De recente verbeteringen in Voortplanting zitten in de basis van de branch.

Bij de inventarisatie zijn de ideeënregisters, de overdracht van Ecosystemen, de bronverantwoording van Ademhaling en de PR-overdrachten van Cellen (#1178, #1208) en de bijgewerkte anatomische Tekening (#1126) geraadpleegd. De open PR's hadden geen inhoudelijke overlap. Elk nieuw onderdeel heeft een eigen vrije proef, twee uitgewerkte voorbeelden van drie stappen en een oefenronde van zes vragen met adaptieve hints en feedback. Instellingen en de oefenstand blijven per onderdeel lokaal beschikbaar. Via `#uitleg`, `#vrij` of `#oefenen` kan een docent een werkvorm direct openen.

## Modellen en beelden

- **Osmose.** De hoeveelheid opgesloten opgeloste stof blijft constant tot de cel barst. De concentratie binnen verandert met het volume. In het plantmodel geeft de celwand tegendruk bij zwelling en laat de celinhoud de wand los bij plasmolyse. De gelijke of ongelijke pijlen tonen de twee richtingen van watertransport. De membraanzoom toont fosfolipiden en een waterkanaal. De microscoopstand bevat waterpest met turgor en Tradescantia na plasmolyse. Volume, wanddruk en lysisgrens zijn vereenvoudigd.
- **Fotosynthese.** De drie instelbare factoren beïnvloeden de bruto snelheid. De netto curve trekt ademhaling af en kan onder nul komen. De grafiek kan tegen een bewaarde netto curve worden afgezet. De chloroplastdoorsnede en de waterpestfoto verbinden de grafiek met de cel. De minimumregel en gekozen snelheden illustreren het principe bij een representatief blad.
- **Temperatuurregeling.** De kern slaat het verschil tussen productie en afgifte op. Rillen, vaatvernauwing, vaatverwijding en zweten volgen de afwijking van 37 °C. Het huiddetail, de twee warmtebalken en het temperatuurverloop tonen de reactie en de uitkomst. Eén warmtecompartiment staat voor het hele lichaam. Het model bevat onder meer geen aparte huidtemperatuur of kleding.
- **Ademhaling vwo.** Dode ruimte en alveolaire ventilatie bepalen de geschatte alveolaire drukken. Voor een afzonderlijk longblaasje naderen O₂ en CO₂ in het bloed hun eigen evenwichtsdruk met regelbare barrièredikte en contacttijd. De Hb-curve vergelijkt CO₂/pH-scenario's bij dezelfde pO₂ en geeft ook zuurstofinhoud. Het model heeft een constante CO₂-productie en eenvoudige Hill- en diffusiecurves. CO₂/pH bij Hb is een apart scenario.

De modellen staan in afzonderlijke modules naast de pagina's. Elk lab bevat bij *Voor de docent* de modelgrenzen en bronlinks. De microscoopfoto van waterpest is de bestaande uitsnede van M. Aderholt (CC BY 4.0). De nieuwe plasmolysefoto is van Mnolf (CC BY-SA 3.0) en is verkleind en omgezet naar WebP. De overige nieuwe beelden zijn lokale modeltekeningen. De twee nieuwe tegelbeelden zijn uitsneden uit die tekeningen. Alle bestaande beeldbestanden blijven behouden.

## Registratievoorstellen voor de integratie-PR

Voeg twee tegels toe onder Biologie → Cellen. Beide zijn direct bereikbaar vanaf Cellen, ook vóór catalogusregistratie.

```js
{
  vak: "biologie", onderwerp: "cellen",
  titel: "Osmoselab",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Laat cellen zwellen of krimpen en ontdek hoe osmose, turgor en plasmolyse werken.",
  zoektekst: "Verander de concentratie buiten een plantencel of dierlijke cel. Volg watertransport en vergelijk turgor en plasmolyse met microscoopbeelden. Instap vanaf vmbo-t en havo, met verdieping over waterpotentiaal.",
  plaatje: "img/osmoselab.jpg",
  bestand: "biologie/osmose/osmoselab.html"
},
{
  vak: "biologie", onderwerp: "cellen",
  titel: "Fotosyntheselab",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Verander licht, CO₂ en temperatuur en ontdek welke factor fotosynthese beperkt.",
  zoektekst: "Onderzoek chloroplasten, bruto en netto fotosynthese en beperkende factoren. Vergelijk responscurves voor licht, CO₂ en bladtemperatuur.",
  plaatje: "img/fotosyntheselab.jpg",
  bestand: "biologie/fotosynthese/fotosyntheselab.html"
}
```

Voeg bij de bestaande tegel *Ademhaling* in `zoektekst` toe: “Met temperatuurregeling en vwo-verdieping over ventilatie, diffusie, partiële druk en hemoglobine.” Zet `bouw` op `"beide"` als ook de bovenbouw via het filter de verdieping moet kunnen vinden. De twee verdiepingen vallen binnen de bestaande tegel. Voeg bij de centrale sitemap-integratie de vier routes met hun canonical toe. De vindbaarheidscontrole verwacht sitemap en canonical samen.

## Gerichte controles

```sh
node --test bronnen/biologie-proeven/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
# In een tweede terminal met Playwright beschikbaar
node bronnen/biologie-proeven/browser.cjs
```

Voor de browserproef mogen `PLAYWRIGHT_MODULE` en `CHROMIUM` naar een lokaal geïnstalleerde module en Chromium-binary wijzen. Er is geen bouwstap voor deze labs.

Negen modeltests behandelen transport, evenwicht, omkeerbare plasmolyse, lysis, bruto en netto fotosynthese, beperkende factoren, warmtebalans, ventilatie, drukgradiënten en Hb-verzadiging. De Chromium-proeven openen elk onderdeel op 1280, 390 en 320 px en lopen de instellingen, uitleg, de volledige oefenronde, herkansen, toetsenbord en hervatten door. De automatische WCAG-controle van de vier vrije proefstanden gaf geen ernstige meldingen. De bestaande Tekening (strotklepje en strottenhoofd), 3D-luchtwegen en virtuele microscoop zijn afzonderlijk gecontroleerd. Met geblokkeerde lokale opslag zijn de routes vanuit Cellen en Ademhaling bereikbaar en is oefenen mogelijk. De basiscontrole heeft één bestaande waarschuwing over de pauzeknop in Stereolab.

## Resterende risico's

Klasgebruik, VoiceOver/NVDA en Safari/iPad zijn nog niet in de praktijk beproefd. De parameters dienen voor vergelijkende lesproeven. In het bijzonder bepalen luchtvochtigheid, kleding en inspanning in werkelijkheid samen de warmtebalans en verschillen diffusie en gaswisseling tussen longgebieden. De bestaande issues #1290, #685 en #687 dragen de inhoudelijke review en integratie.
