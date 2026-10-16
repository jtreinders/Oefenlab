"""Bouw de actuele Ecosysteemlab-versie inclusief Weide en sloot.

De losse modelbestanden in deze map zijn historische bronnen.
De actuele uitvoer komt in bron/dist/biologie/ecosysteemlab.html.
"""
from pathlib import Path
import runpy

if __name__ == '__main__':
    runpy.run_path(str(Path(__file__).resolve().parent / 'bron/build.py'), run_name='__main__')
