# Verhalenlab: Verhalen lezen

Bron van `site/nederlands/verhalen-lezen/data.js`.

- `fragmenten.py`: korte verhaalfragmenten (3 tot 8 zinnen), allemaal geschreven voor Oefenlab, met de vragen.
  Een zin die begint met `¶` begint een nieuwe alinea. Zinnen tellen vanaf 0.
- `bouw.py`: controleert de fragmenten en schrijft `data.js`. `--check` controleert alleen of `data.js` actueel is.

Onderdelen: `soort` (fictie of non-fictie, genre), `verteller` (ik- of hij/zij-verteller, hoofdpersoon en bijfiguur),
`tijd` (setting, sfeer, flashback en flashforward, chronologisch, verhaallijnen, vooruitwijzing en cliffhanger, dystopie).
Een vraag heeft `opties` en `goed`, of is een klikvraag met `goed` = lijst met zinnummers.
Met `controle='ik'` controleert `bouw.py` dat precies de goede zinnen buiten de dialoog *ik/mij/me/mijn* bevatten.

    python3 bronnen/verhalenlab/bouw.py
    python3 bronnen/verhalenlab/bouw.py --check
