# netbij.py <werkmap/net2.json> <doel net.bin>: nieuwe hoogtes in het verkeersnet zetten
import json,gzip,sys
F=json.loads(gzip.open(sys.argv[2]).read());Z=json.load(open(sys.argv[1]));n=0
for a,b in zip(F['wegen'],Z['wegen']):
  assert a['p']==b['p']
  for k in('zz','tu'):
    if a.get(k)!=b.get(k):
      n+=1
      if k in b:a[k]=b[k]
      else:a.pop(k,None)
sys.path.insert(0,'/tmp/kijk')
from splits import splits
if 'amsterdam' in sys.argv[2] and not any(len(k)>4 and abs(k[0]-2606.4)<.3 and abs(k[1]-3607.1)<.3 for k in F['knopen'][-3:]):print('splitsingen',splits(F,'ams'))
open(sys.argv[2],'wb').write(gzip.compress(json.dumps(F,separators=(',',':'),ensure_ascii=False).encode(),9));print(n,'velden anders')
