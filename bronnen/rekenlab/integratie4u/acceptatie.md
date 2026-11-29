# Rekenlab 4U · vrijgave 2.19.0 op main

De zeven vrijgegeven bronkandidaten uit [#703](https://github.com/jtreinders/Oefenlab/issues/703)
komen uit [pakket A](../bouwronde4u-a/acceptatiematrix.md) en
[pakket B](../bouwronde4u-b/acceptatiematrix.md), gemerged via
[#704](https://github.com/jtreinders/Oefenlab/pull/704) en
[#705](https://github.com/jtreinders/Oefenlab/pull/705).

| Domein | Vaardigheden |
| --- | --- |
| Getallen | Bewerkingsvolgorde en bewerking bij een situatie |
| Verhoudingen | Recepten en mengverhoudingen |
| Meten en maten | Kubusuitslagen en blokken bouwen |
| Verbanden | Tabelwaarden, verwachte aantallen en opbrengst, conclusiebereik |

De versie telt 109 actieve vaardigheden. Binnen de 162 ontwerpdoelen
zijn 66 doelen volledig gedekt volgens het broncontract. De
[reproduceerbare matrix](../inventarisatie/LEESMIJ.md) geeft de telling per status.

De leerling kiest de eerste stap en rekent de tussenuitkomst uit. Bij een
situatie beoordeelt de corrector het model, de uitkomst en de eenheid apart.
Bij het bouwen reageren de stapels op de ingevulde hoogten. G2 vraagt
zelfstandig bewijs per handeling. Een gedraaide of gespiegelde versie van
hetzelfde stel kubusnetten levert dezelfde inhoudssleutel op. Voor G3 moet de
leerling het bewijs opnieuw verzamelen binnen de herhaling.

Het [ijkpunt 2.18.0](../historie/v218-baseline.json) legt 72.000 modellen en
102 hervatbare sessies vast. De productieproef doorloopt beide vormen per
vaardigheid in Chromium en WebKit op 390 en 1280 px. De proef controleert ook
modulekeuze, hulp en verbeteren, hervatten, JSON-export volgens contract 1.0
en een eenmalige beloning in Rekenhuis.

De integratie is gemergd via [#762](https://github.com/jtreinders/Oefenlab/pull/762).
De [volledige regressie](https://github.com/jtreinders/Oefenlab/actions/runs/45894968179)
slaagde voor de modellen, de bouw en alle drie browsersuites. De geteste
Rekenlab- en Rekenhuisbestanden zijn gelijk aan die op main na
[#777](https://github.com/jtreinders/Oefenlab/pull/777). De tussentijdse
homepagewijziging is aanvullend getest met Chromium en WebKit via de
navigatie en bescherming van de lopende oefening.

Voor `rk.m.001` blijft zelfstandige activering geblokkeerd. Leg in [#584](https://github.com/jtreinders/Oefenlab/issues/584)
bewijs vast voor de zelfstandige keuze van grootheid en eenheid en koppel de
docentbeoordeling van het open meetplan aan de beoordeelde antwoordversie.
