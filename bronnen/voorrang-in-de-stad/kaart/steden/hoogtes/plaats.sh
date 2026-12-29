# plaats.sh <letter> <map van de stad> <bordmap>
cd /tmp/kijk; timeout 80 python3 wegdek.py $1 $2/net.bin $2/wegdek.bin || exit 1; rm -rf $2/wegwijzer; mkdir $2/wegwijzer; python3 -c "
import gzip,json,shutil,sys
U=json.loads(gzip.decompress(open('$2/wegdek.bin','rb').read()));I={w[0] for w in U['w']}
for i in I:shutil.copy(f'$3/{i}.webp','$2/wegwijzer/')
print(len(I),'borden')"; du -sh $2/wegwijzer
[ $1 = g ] && python3 /tmp/kijk/stationsweg.py $2/wegdek.bin
