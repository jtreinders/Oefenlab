import csv,sys,json,re;sys.path.insert(0,'/tmp/kijk')
from wwimg import *
R=[r for r in csv.reader(open('/tmp/kijk/bw/wwxy.csv'))][1:]
B={'g':(228400,574900,239100,586100),'u':(127900,450400,141600,463100)}
for s,b in B.items():
  kn={r[0] for r in R if r[1] and b[0]<float(r[1])<b[2] and b[1]<float(r[2])<b[3]}
  L=alles(kn);json.dump(L,open(f'/tmp/kijk/bw/lijst_{s}.json','w'));print(s,len(kn),len(L),flush=True)
