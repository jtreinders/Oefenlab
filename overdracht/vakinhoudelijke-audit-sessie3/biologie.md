# Vakinhoudelijke audit biologie · sessie 3

Startbasis: `main` op `0ffae7616`. Getest na integratie met `ebb771e99`. Herstel en testcode staan in [PR #1807](https://github.com/jtreinders/Oefenlab/pull/1807). Gebruikt bij de inventarisatie: overdracht Biologie-uitbreidingsronde, Bloedsomloop, Spijsverteringslab, Fotosynthese-beeldronde, de recente beeld-PR’s #1750 en #1751 en het bestaande testpakket Biologieproeven.

## Bevindingen en herstel

| Ernst | App en model | Oude situatie | Nieuwe situatie en bewijs |
| --- | --- | --- | --- |
| P1 | Osmose, dierlijke cel na lysis | De membraanstand bleef een intact selectief membraan met waterkanaal en twee stromingen tonen. | De stand toont de gebarsten cel zonder osmosepijlen. Een test opent de beeldfunctie direct bij volumes net onder en op de zwelgrens. |
| P2 | Osmose, richting en evenwicht | De animatie, uitlezing en het rekenmodel gebruikten verschillende grenzen. Uitleg over concentratieverschil liet het effect van tegendruk impliciet. | Model en beeld hanteren dezelfde marge van 0,1 mOsm/L. De animatie eindigt bij een stationaire stap. Bij gelijke druk geldt de concentratieregel. Bij een plant kan turgor de netto waterstroom compenseren. |
| P1 | Fotosynthese, blad en dag/nachtvergelijking | Alleen daglicht werd als voorwaarde gegeven voor netto CO₂-opname. Het grafiekmodel liet bij zwak licht al het omgekeerde zien. | Tekst, figuurbijschrift en opgave noemen voldoende licht. De regressietest controleert aan beide kanten van het compensatiepunt dat de plant fotosynthetiseert en in één geval toch netto CO₂ afgeeft. |

**Testresultaat.** 62 lokale tests geslaagd. `python3 tools/controleer.py` geeft nul fouten en dezelfde melding over het ontbrekende Uitleg-tabblad in Topografie als op de basis.

## Modellen en bronnen

- **Osmose.** De geteste gevallen omvatten isotone oplossing, zuiver water, de zwelgrens, hypertoon bad, herstel van plasmolyse, behoud van interne osmolen en waterpotentiaal. 300 mOsm/L geeft bij 20 °C in het ideale model circa −0,731 MPa. Een dierlijke cel met 300 relatieve beginosmolen komt in 600 mOsm/L uit op ongeveer de helft van het volume. Vmbo gebruikt de badvergelijking. Havo/vwo werkt ook met mOsm/L en ψ. [CvTE Biologie vwo 2027](https://www.examenblad.nl/2027/vwo/documenten/syllabus-biologie-vwo-2027) [OpenStax Biology 2e, Passive Transport](https://openstax.org/books/biology-2e/pages/5-2-passive-transport)
- **Fotosynthese.** De tests dekken donker, compensatiepunt, verzadiging, beperkende factoren en de belletjesproef. In de basisstand staan reactie, blad en huidmondjes centraal. De verdieping bevat een responsdiagram met gescheiden bruto fotosynthese, celademhaling en netto CO₂-uitwisseling. Belletjestellingen zijn een indicatie met aannamen over temperatuur, afstand en beschikbaar CO₂. [OpenStax Biology 2e, Overview of Photosynthesis](https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis)
- **Ademhaling, temperatuurregeling, training en voortplanting.** De bestaande modeltests bestrijken onder meer partiële druk, dode ruimte, diffusie, Hb-verzadiging, warmtebalans, verdamping en trainingszones. De beeldtests bestrijken onder meer de anatomische zijdoorsnede en de voorstellingen bij menstruatiemiddelen en voortplanting. Die tests controleren contracten van de bronbestanden. [OpenStax A&P, Gas Exchange](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange)
- **Hart en bloedsomloop.** Broninspectie bevestigde de richting naar de longen via de longslagader en terug via de longader. Zuurstofarm menselijk bloed wordt in de uitleg donkerrood genoemd. Blauw is de legenda in het schema. Een beoordeling van alle klepanimaties en anatomische illustraties op beeldniveau resteert.

## Grenzen en vragen voor JT

- [#1690](https://github.com/jtreinders/Oefenlab/issues/1690). JT kan bepalen of diffusie als voorafgaande lesstap wordt opgenomen. De huidige osmosecorrectie behoudt de bestaande leerroute.
- [#1693](https://github.com/jtreinders/Oefenlab/issues/1693). Het membraanbeeld gebruikt een schematische dierlijke cel. De vraag naar een echte rode bloedcel hoort bij de aparte beeldronde.
- Bij Cellen, Spijsvertering en Ecosystemen resteert een volledige beeld- en inhoudscontrole. Ook de samenhang met enzymwerking, proeven, trainingsfysiologie en toetsbanken is nog niet over alle pagina’s gecontroleerd. De lopende Cellen-PR [#1799](https://github.com/jtreinders/Oefenlab/pull/1799) raakt andere bestanden.
- Deze ronde heeft binnen de genoemde controles geen P0 vastgesteld.
