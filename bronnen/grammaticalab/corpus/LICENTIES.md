# Licenties van het zinnencorpus

*Nagegaan op 9 november 2026. Dit is geen juridisch advies.*

Alle zinnen in `data/` mogen opgeslagen, aangepast en opnieuw verspreid worden, ook in deze (privé) repository en later op
jtreinders.nl, **mits de naamsvermelding klopt**. Wij passen de zinnen niet aan; we voegen alleen een ontleding toe. Dat geldt als
bewerking, dus vermeld dat er iets is toegevoegd.

| Bron | Licentie | Bron van de licentie | Voorwaarden |
|---|---|---|---|
| UD Dutch-Alpino | CC BY-SA 4.0 | `LICENSE.txt` en `README.txt` in github.com/UniversalDependencies/UD_Dutch-Alpino | Naamsvermelding, link naar de licentie, wijzigingen vermelden, **gelijk delen**: een bewerking die je verspreidt, valt ook onder CC BY-SA 4.0. |
| UD Dutch-LassySmall | CC BY-SA 4.0 | `LICENSE.txt` in github.com/UniversalDependencies/UD_Dutch-LassySmall | Als hierboven. **Let op:** in dat bestand staat CC BY-SA 4.0, maar de links eronder wijzen naar BY-**NC**-SA (niet-commercieel). Voor een gratis schoolsite maakt dat geen verschil; voor commercieel gebruik eerst nagaan. |
| Tatoeba | CC BY 2.0 FR | tatoeba.org → Downloads | Naamsvermelding: "zinnen uit Tatoeba", link naar tatoeba.org en naar de licentie. Zin-id en bijdrager staan per zin in `herkomst`. |
| Tatoeba, 50 zinnen in het bronbestand (33 in `data/`) | CC0 1.0 | `nld_sentences_CC0.tsv` | Geen voorwaarden. |

**Gevolg van "gelijk delen":** als zinnen uit de treebanks online komen, valt de zinnenlijst van het Grammaticalab onder
CC BY-SA 4.0. De code van het lab niet. CC BY-zinnen (Tatoeba) mogen in een CC BY-SA-verzameling.

## Naamsvermelding voor *Voor de docent*

> Een deel van de oefenzinnen komt uit Tatoeba (tatoeba.org), licentie CC BY 2.0 FR
> (creativecommons.org/licenses/by/2.0/fr/), en uit de Alpino Treebank en Lassy Small (Universal Dependencies, Nederlands;
> G. Bouma, G. van Noord e.a.), licentie CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0/).
> Wij hebben aan de zinnen een ontleding toegevoegd; de ontleding is door AI nagekeken en nog niet door een docent.
> De zinnenlijst van het Grammaticalab valt onder CC BY-SA 4.0.

## Niet in deze repository

De zinnen uit de lesmethode *Grammatica theorie* en *Grammatica opdrachten* vallen onder het auteursrecht van de uitgever.
Ze staan niet in deze repository en komen niet online zonder toestemming van de uitgever.


## Aantekening kwaliteitsronde 1

- CC0: het bronbestand `nld_sentences_CC0.tsv` bevat 50 zinnen; `data/` bevat er 33 (`tatoeba.py` markeert CC0 op zin-id na filtering). De 17 ontbrekende zinnen zijn vermoedelijk weggefilterd; dit is niet individueel nagegaan (open).
- De oorspronkelijke tekst "een docent heeft ze beoordeeld" was onjuist voor de ontleding: de docent beoordeelde de logica, de 1.545 nagekeken zinnen zijn door AI gecontroleerd.
