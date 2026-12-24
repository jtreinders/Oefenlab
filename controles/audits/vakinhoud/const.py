import re,os,sys,collections
labs={}
for vak in ['natuurkunde','scheikunde']:
    for n in sorted(os.listdir('site/'+vak)):
        labs[vak+'/'+n]='site/'+vak+'/'+n
labs['techniek/elektromotorlab']='site/techniek/elektromotorlab'
pats={
 'g':r'(?<![\w.,])(9[.,]8\d?|10)(?=\s*(?:N/kg|m/s²|m/s2|N per kg))|\bg\s*[=:]\s*(9[.,]8\d*|10)\b',
 'c':r'(2[.,]99\d*|3[.,]0+)\s*(?:[·×x*]\s*10\s*(?:\^|<sup>|\*\*)?\s*⁸|e8|E8|[·×]\s*10⁸)',
 'h':r'6[.,]6\d*\s*(?:[·×x*]\s*10\s*⁻³⁴|e-34)',
 'NA':r'6[.,]0\d*\s*(?:[·×x*]\s*10\s*²³|e23)',
 'R':r'\b8[.,]31\d*',
 'G':r'6[.,]67\d*\s*(?:[·×x*]\s*10\s*⁻¹¹|e-11)',
 'e':r'1[.,]60\d*\s*(?:[·×x*]\s*10\s*⁻¹⁹|e-19)',
 'Vm':r'\b(22[.,]4|24[.,]0|24[.,]5|24)\s*(?:dm³|L|dm3)?\s*(?:/|per)\s*mol|\bVm\s*[=:]\s*([\d.,]+)',
 'cwater':r'\b(4[.,]18\d*|4[.,]2|4180|4186|4200)\b(?=[^\n]{0,25}(?:J|kJ))',
 'vgeluid':r'\b(34[03]|33[0-2])\s*m/s',
 'F':r'9[.,]6[45]\d*\s*(?:[·×x*]\s*10\s*⁴|e4)|\b96\s?485\b|\b96\s?500\b',
 'u':r'1[.,]66\d*\s*(?:[·×x*]\s*10\s*⁻²⁷|e-27)',
 'sigma':r'5[.,]67\d*\s*(?:[·×x*]\s*10\s*⁻⁸|e-8)',
 'wien':r'2[.,]89\d*\s*(?:[·×x*]\s*10\s*⁻³|e-3)',
 'kelvin':r'\b273(?:[.,]15)?\b',
}
for lab,p in labs.items():
    txt=''
    fl=[p] if os.path.isfile(p) else [os.path.join(r,f) for r,d,fs in os.walk(p) for f in fs if f.endswith(('.js','.mjs','.html','.json')) and '.min.' not in f]
    for f in fl:
        s=open(f,encoding='utf8',errors='ignore').read()
        s=re.sub(r'base64,[A-Za-z0-9+/=]+','',s); txt+=s
    row=[]
    for k,pt in pats.items():
        c=collections.Counter(m.group(0).strip().replace(' ','') for m in re.finditer(pt,txt))
        if len(c)>=1: row.append(k+':'+','.join(f'{v}×{n}' for v,n in c.most_common(6)))
    if row: print(lab,'|',' | '.join(row))
