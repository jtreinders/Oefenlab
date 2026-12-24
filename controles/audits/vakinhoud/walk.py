import re,sys,html
for f in sys.argv[1:]:
    s=open(f,encoding="utf8").read()
    s=re.sub(r"base64,[A-Za-z0-9+/=]+","",s)
    if len(s)>400000: print("-- te groot",f); continue
    m=re.finditer(r"\{\s*t:\s*(['\"`])(.*?)\1.*?\bp:\s*(['\"`])((?:\\.|(?!\3).)*)\3",s,flags=re.S)
    n=0
    for x in m:
        n+=1
        p=re.sub(r'<[^>]+>','',x.group(4)); p=re.sub(r'\s+',' ',p)
        print(f"[{n}] {x.group(2)}: {html.unescape(p)[:int(sys.argv[0] and 520)]}")
    if n: print('--',f,n)
