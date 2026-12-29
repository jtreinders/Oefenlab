# blokvol.sh <map> <g|u|a>
cd /home/claude/$1; rm -f h_GT.npy
[ $1 = gr ] && [ -f uit/net2.json ] && cp uit/net2.json app2/net2.json
python3 blok3.py $(python3 -c "import json;print(*['%d_%d'%tuple(q) for q in json.load(open('poort.json'))])") > /tmp/kijk/blok_$1.log 2>&1; echo "blok $1 $?" >> /tmp/kijk/vol.log
bash /tmp/kijk/pakstad.sh $2 poort.json > /tmp/kijk/pak_$1.log 2>&1; echo "pak $1 $?" >> /tmp/kijk/vol.log
