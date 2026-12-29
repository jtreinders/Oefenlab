# Leest gebied.json in de werkmap. Blokken zijn 500 x 500 m en genummerd vanaf (BX,BY); het spel rekent in meters vanaf het nulpunt (OX,OY).
import json
_g=json.load(open('gebied.json'))
OX,OY=_g['nulpunt'];_gx,_gy=_g.get('gridlokalehoek',[-2000,-2000]);BX,BY=OX+_gx,OY+_gy
_i,_j=(_g['x']-BX)//500,(_g['y']-BY)//500
VAK={(_i+a,_j+b) for a in range(_g['breed']) for b in range(_g['hoog'])}
X0,Y0=_g['x']-OX,_g['y']-OY;X1,Y1=X0+500*_g['breed'],Y0+500*_g['hoog']
def binnen(x,y,m=15):return all((int((x+a+OX-BX)//500),int((y+b+OY-BY)//500)) in VAK for a in(-m,m) for b in(-m,m))
