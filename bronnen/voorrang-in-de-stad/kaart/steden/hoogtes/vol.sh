cd /home/claude/$1; [ -f wegz.u9.pkl ] || cp wegz.pkl wegz.u9.pkl; cp wegz.u9.pkl wegz.oud.pkl
python3 /tmp/kijk/z2patch.py $1; mkdir -p uit; python3 z3.py > /tmp/kijk/z3v_$1.log 2>&1; echo "z3 $1 $?" >> /tmp/kijk/vol.log
python3 /tmp/kijk/anders2.py /home/claude/$1 > /tmp/kijk/anders_$1.log 2>&1; echo "anders $1 $?" >> /tmp/kijk/vol.log
