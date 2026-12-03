#!/usr/bin/env python3
"""Bouw uitsluitend Amfolyten; --check vergelijkt zonder te schrijven.

Bewaar bestaande .mjs-URL's en publiceer .js-varianten voor Plesk-servers die
.mjs zonder een JavaScript Content-Type aanbieden. Bron/Node-tests blijven .mjs.
"""
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/'bronnen/amfolyten'
TARGET=ROOT/'site/scheikunde/amfolyten'
FILES=['index.html','app.mjs','stelsels.mjs','leerpad.mjs','leerpad-ui.mjs','uitleg-walk.mjs','zuurbasisch-ui.mjs','casus-ui.mjs','casussen.mjs','fosfaat-model.mjs','fosfaat-ui.mjs','proton-animatie.mjs','reken-ui.mjs','rekenen.mjs','voortgang.mjs']
def uitvoer():
    out={name:(SOURCE/name).read_bytes() for name in FILES}
    for name in FILES:
        if name.endswith('.mjs'):
            out[name.replace('.mjs','.js')]=out[name].decode().replace(".mjs'",".js'").encode()
    return out

def main():
    errors=[]
    for name,data in uitvoer().items():
        dst=TARGET/name
        if '--check' in sys.argv:
            if not dst.is_file() or data!=dst.read_bytes():errors.append(name)
        else:
            dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(data)
    if errors:raise SystemExit('Bron/site verschillen: '+', '.join(errors))
    print('OK: volledige app '+('identiek aan bron' if '--check' in sys.argv else 'gebouwd')+' (inclusief .js voor hosting)')
if __name__=='__main__':main()
