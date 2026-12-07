# Geluidlab: tekening van het oor

`oor-bron.svg` is de bron voor de oortekening in `site/natuurkunde/geluidlab.html`.

- **Tekening:** Lars Chittka en Axel Brockmann, *Perception Space—The Final Frontier*, PLoS Biology 3(4): e137 (2005), doi:10.1371/journal.pbio.0030137, gevectoriseerd door Inductiveload.
- **Bestand:** Wikimedia Commons, *Anatomy of the Human Ear cs.svg* (Tsjechische vertaling van *Anatomy of the Human Ear.svg*).
- **Licentie:** CC BY 2.5 (https://creativecommons.org/licenses/by/2.5/). Naamsvermelding staat in het lab bij *Voor de docent* en in de Uitleg.
- **Aanpassingen:** de Tsjechische labels en pijlen zijn verwijderd; het lab zet zelf Nederlandse namen, oplichtende delen en animatie op de tekening.

Bouwen na een wijziging aan de bron of aan de lijst met delen:

```
python3 bronnen/geluidlab/maak_oor.py          # bouwt de tekening in het lab
python3 bronnen/geluidlab/maak_oor.py --check  # controleert of het lab actueel is
```

Niet gebruikt: *Human ear mk.svg* (licentie niet te controleren) en *Cochlea inner ear.svg* (licentie niet te controleren; bovendien staan 20 Hz en 20 kHz omgedraaid: hoge tonen horen bij de basis van het slakkenhuis, lage tonen bij de top).
