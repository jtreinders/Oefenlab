import json,os
BX,BY=231500,580500
OX,OY=233500,582500
X0,X1,Y0,Y1=-11000,11000,-14000,9000
_d='/home/claude/ring/'
RING={tuple(q) for v in json.load(open(_d+'delen.json')).values() for q in v}
KERN={tuple(q) for q in json.load(open(_d+'kern.json'))}
VAK=RING|KERN
def _b(V):return lambda x,y,m=15:all((int((x+a+OX-BX)//500),int((y+b+OY-BY)//500)) in V for a in(-m,m) for b in(-m,m))
binnen=_b(VAK);inkern=_b(KERN)
