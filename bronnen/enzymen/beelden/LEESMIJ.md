# Eiwitbeelden voor het Enzymlab

`site/scheikunde/enzymen/img/` bevat eigen weergaven (bolletjes per atoom, zwarte contour) van structuren uit de Protein Data Bank:

| Bestand | PDB | Wat |
|---|---|---|
| `adenylaatkinase-open.png` | 4AKE (Müller e.a., *Structure* 1996) | open vorm, zonder substraat |
| `adenylaatkinase-gesloten.png` | 1AKE (Müller & Schulz, *J. Mol. Biol.* 1992) | gesloten vorm; het gebonden substraat (Ap5A) is niet getekend |
| `hiv-protease-remmer.png` | 1HVR (Lam e.a., *Science* 1994) | doorsnede met de remmer XK2 |

PDB-coördinaten zijn vrij te gebruiken (CC0). De beelden zijn met deze scripts gemaakt.

**Opnieuw maken** (niet nodig voor de site):
1. Haal de coördinaten op, bijvoorbeeld uit het pakket MDAnalysisTests (`pip download --no-deps MDAnalysisTests`; bestanden `adk_open.pdb`, `adk_closed.pdb`, `1hvr.pdb`) of van rcsb.org.
2. Zet ze in `mdt/mdanalysistests-*/MDAnalysisTests/data/` naast de scripts (of pas het pad `D` aan).
3. `python3 adk.py` en `python3 hvr.py` (numpy en Pillow nodig). Daarna bijsnijden en opslaan zoals beschreven in de pull request.
