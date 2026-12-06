#!/usr/bin/env python3
"""Bouw uitsluitend Amfolyten; --check vergelijkt zonder te schrijven.

Bewaar bestaande .mjs-URL's en publiceer .js-varianten voor Plesk-servers die
.mjs zonder een JavaScript Content-Type aanbieden. Bron/Node-tests blijven .mjs.
"""
from pathlib import Path
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
import sys
ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/'bronnen/amfolyten'
TARGET=ROOT/'site/scheikunde/amfolyten'
FILES=['index.html','app.mjs','stelsels.mjs','leerpad.mjs','leerpad-ui.mjs','uitleg-walk.mjs','zuurbasisch-ui.mjs','casus-ui.mjs','casussen.mjs','fosfaat-model.mjs','fosfaat-ui.mjs','proton-animatie.mjs','reken-ui.mjs','rekenen.mjs','voortgang.mjs']
def uitvoer():
    out={name:(SOURCE/name).read_bytes() for name in FILES}
    out['index.html']=over_onderdeel('scheikunde/amfolyten/index.html',out['index.html'].decode('utf-8')).encode('utf-8')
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
