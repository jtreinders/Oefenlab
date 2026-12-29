cd /home/claude; for s in ${@:-gr ut2 ams}; do python3 /tmp/kijk/z2patch.py $s || exit; (cd $s; SNEL=/tmp/kijk/zn_$s.json timeout 580 python3 z3.py > /tmp/kijk/z3_$s.log 2>&1 || tail -3 /tmp/kijk/z3_$s.log;python3 /tmp/kijk/hoogtest.py x /tmp/kijk/zn_$s.json > /tmp/kijk/htn_$s.txt;python3 /tmp/kijk/kruishoogte.py /tmp/kijk/zn_$s.json /tmp/kijk/krn_$s.json) & done; wait
cd /tmp/kijk; for n in ${@:-gr ut2 ams}; do o=${n:0:1}; [ $o = g ] && o=; grep "knopen >=\|^steil" htn_$n.txt; grep "^knoop" z3_$n.log | cut -c1-170; python3 - $n "$o" <<'P'
import json,sys
a=json.load(open(f'krn_{sys.argv[1]}.json'));o={(q[8],q[9]):q for q in json.load(open('kr_%s.json'%sys.argv[2]))}
print('NIEUW KRAP');[print('  ',*q) for q in a if (q[8],q[9]) not in o]
P
done