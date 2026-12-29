# pakstad.sh <g|a> <lijst.json> : tegels inpakken, bomen, hoogtes in het net, blokkenlijst, belijning
if [ $1 = g ]; then W=/home/claude/gr; B=app2/blok; U=g2; N=app2/net2.json; D=/tmp/site.AT8z/voorrang-in-de-stad; elif [ $1 = u ]; then W=/home/claude/ut2; B=uit/blok; U=uit/pak; N=uit/net2.json; D=/tmp/site.AT8z/voorrang-in-de-stad/utrecht; else W=/home/claude/ams; B=uit/blok; U=uit/pak; N=uit/net2.json; D=/tmp/site.AT8z/voorrang-in-de-stad/amsterdam; fi
cd $W; python3 -c "
import json,os
for x in json.load(open('$2')):
  f='$U/%d_%d.bin'%tuple(x)
  if os.path.exists(f):os.remove(f)"
python3 /home/claude/gr/pak.py $B $U 2>&1 | grep -v WARN | tail -1; python3 /home/claude/gr/bundel.py $U $D/kaart | tail -1
timeout 300 python3 /tmp/kijk/droog.py $D/kaart schrijf 2>&1 | tail -1
python3 /tmp/kijk/netbij.py $N $D/net.bin
python3 -c "
import json,gzip,os;f='$D/net.bin';D=json.loads(gzip.open(f).read());D['blok']=sorted(q[:-4] for q in os.listdir('$U'));print('blokken',len(D['blok']));open(f,'wb').write(gzip.compress(json.dumps(D,separators=(',',':'),ensure_ascii=False).encode(),9))"
bash /tmp/kijk/plaats.sh $1 $D /tmp/kijk/ww_$1 | tail -2; echo KLAAR
