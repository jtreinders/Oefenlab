#!/bin/bash
# Volgorde om alle stadsdata opnieuw te maken. De scripts verwachten deze map als /home/claude.
# Elke stap is los uitgevoerd; dit bestand als geheel is nog niet in een keer gedraaid.
# Nodig: Python 3 met numpy, opencv-python, shapely, mapbox_earcut, pyproj; Node 22. Ongeveer 8 GB geheugen.
set -e
cd /home/claude
mkdir -p stad ut/stad osm ut/osm ut/uit/blok app2/blok
python3 aanvullend.py kern; python3 aanvullend.py vaar
python3 haal2.py                      # luchtfoto, hoogtes, BGT en gebouwen per blok van 500 m
python3 aanvullend.py gebied
python3 extra2.py                     # wegen, borden, bomen Utrecht, lichten Utrecht, snelheden
python3 aanvullend.py groningen       # na extra2.py: die haalt deze drie lagen niet goed op
python3 aanvullend.py zebra
rm -f bgt.pkl h_*.npy ut/bgt.pkl ut/h_*.npy
# Groningen
python3 net.py; python3 z.py; python3 snelheid.py app2/net.json; python3 water.py groningen; python3 blok3.py
rm -rf g2; python3 pak.py app2/blok g2; python3 bundel.py g2 app2/kaart
# Utrecht
(cd ut; python3 vorm.py; python3 net.py; python3 z.py; python3 snelheid.py uit/net.json; python3 tram.py)
python3 aanvullend.py labels; python3 water.py utrecht; (cd ut; python3 blok3.py)
rm -rf u2; python3 pak.py ut/uit/blok u2; python3 bundel.py u2 ut/uit/kaart
python3 aanvullend.py bin
