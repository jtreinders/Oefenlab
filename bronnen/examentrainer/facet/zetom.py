#!/usr/bin/env python3
"""Zet digitale KB-examens (QTI 3.0, uit de openbare oefenomgeving) om naar de Examentrainer in Facet-stijl.

Gebruik:  python3 zetom.py <bronmap> <site/examentrainer/facet>
<bronmap> bevat per examen een map (bijv. 2025-1) met d.json (alle items) en media/, en een map teken/ met de
schermafdruk (2x) van elke tekenvraag. Die bronmap staat bewust niet in deze repository.
Nodig: lxml, Pillow. Zie bronnen/examentrainer/README.md.
"""
import json,re,sys,os,html,glob,shutil,hashlib
from lxml import etree
from PIL import Image
BRON,UIT=sys.argv[1:3]
F=.5/.64   # schermafdruk (2x) -> tekenvlak (dat toont op 0,64 x), zodat 1 cm op de meetlat klopt
MED=''; EX=''; gebruikt={}; inhoud={}
def bewaar(im,naam,verliesvrij=False):
    naam=re.sub(r'[^a-z0-9.-]+','-',naam.lower()); os.makedirs(f'{UIT}/media/{EX}',exist_ok=True)
    im=im.convert('RGBA' if im.mode in('RGBA','LA','P') else 'RGB'); im.save(f'{UIT}/media/{EX}/{naam}.webp','WEBP',quality=85,method=6,lossless=verliesvrij)
    return f'{EX}/{naam}.webp'
def lees_media(pad):
    n=pad.split('/')[-1]
    if (EX,n) in gebruikt: return gebruikt[EX,n]
    kort,ext=os.path.splitext(re.sub(r'^[0-9a-f]{64}_(?:img_|video_)?','',n)); bron=os.path.join(MED,n)
    merk=hashlib.sha256(open(bron,'rb').read()).hexdigest()
    if merk in inhoud: gebruikt[EX,n]=inhoud[merk]; return inhoud[merk]   # zelfde beeld in een ander examen
    slug=lambda k: re.sub(r'[^a-z0-9.-]+','-',k.lower())
    if any(r.rsplit('.',1)[0]==EX+'/'+slug(kort) for r in gebruikt.values()): kort+='-'+n[:4]   # zelfde naam, ander bestand
    if ext.lower()=='.webm':
        r=EX+'/'+slug(kort)+'.webm'; os.makedirs(f'{UIT}/media/{EX}',exist_ok=True); shutil.copy(bron,f'{UIT}/media/{r}')
    else: r=bewaar(Image.open(bron),kort,ext.lower() in('.png','.gif'))
    assert r not in gebruikt.values(),r
    gebruikt[EX,n]=inhoud[merk]=r; return r
# ---- tekenvragen: per nummer hoe de leerling antwoordt ----
SCHAKEL={'1107a','3214','9131','9367','9403','9020','9505','9132','9648','9360'}
DIAGRAM={'9022','9024','7014','9365','9406','9407','9508','3112'}
PIJL={'9016':140,'7010':114,'2821':112,'8003':114,'9410':112,'9509':114,'9018':140,'9652':114,'9134':114}   # bovenrand onder de knoppenbalk
SCOOP={'9504':(1,4.2),'9362':(3,5.2),'9017':(2.4,2.5),'9647':(2,2)}   # hoogte in hokjes, aantal trillingen
def eigen(nr):
    if nr in SCOOP: return {'t':'scoop','a0':SCOOP[nr][0],'n0':SCOOP[nr][1]}
    if nr=='6053': return {'t':'geluid'}
    if nr=='1062': return {'t':'isolatie'}
    if nr=='9651': return {'t':'teken','src':wensballon(),'breed':726,'hoog':600,'start':'punt'}
    if nr in('9015','9021','9019','9412','9646'): return BIJZONDER[nr]()
    im=Image.open(glob.glob(f'{BRON}/teken/{EX}__{nr}*.png')[0])
    if nr in SCHAKEL: vak=(33,454,898,1104)
    elif nr in DIAGRAM: vak=(20,170,im.width-6,im.height-8)
    else: vak=(8,PIJL[nr],im.width-8,im.height-8)
    im=im.crop(vak); im=im.resize((round(im.width*F),round(im.height*F)),Image.LANCZOS)
    o={'t':'teken','src':bewaar(im,'teken-'+nr,True),'breed':im.width,'hoog':im.height,'start':'symbool' if nr in SCHAKEL else 'punt' if nr in DIAGRAM else 'pijl'}
    if nr in SCHAKEL: o.update(schakel=True,raster=True,cel=108*F)
    return o
def wensballon():   # dit diagram wordt in Facet door een script getekend; hier hetzelfde lege assenstelsel (verticale as zelf indelen)
    from PIL import ImageDraw,ImageFont
    im=Image.new('RGB',(726,600),'white'); d=ImageDraw.Draw(im); X,Y,S=170,40,81; B=[f'/usr/share/fonts/truetype/liberation/LiberationSans-{k}.ttf' for k in ('Regular','Italic')]
    f,fi=[ImageFont.truetype(x,20) for x in B]
    for i in range(31):
        k='#999' if i%5==0 else '#ddd'; q=round(i*S/5); d.line((X+q,Y,X+q,Y+5*S),k,2 if i%5==0 else 1)
        if i<26: d.line((X,Y+q,X+6*S,Y+q),k,2 if i%5==0 else 1)
    d.line((X,Y,X,Y+5*S),'#222',2); d.line((X,Y+5*S,X+6*S,Y+5*S),'#222',2)
    for i in range(7): d.text((X+i*S,Y+5*S+12),str(50*i),'black',f,'mt')
    d.text((X-16,Y+5*S),'0','black',f,'rm')
    for i in range(5): d.rounded_rectangle((X-88,Y+i*S-16,X-16,Y+i*S+16),4,outline='#555',width=2)
    d.line((X+290,Y+5*S+70,X+370,Y+5*S+70),'black',2); d.polygon([(X+384,Y+5*S+70),(X+368,Y+5*S+64),(X+368,Y+5*S+76)],'black'); d.text((X+396,Y+5*S+70),'tijd','black',fi,'lm'); d.text((X+440,Y+5*S+70),'(s)','black',f,'lm')
    z=Image.new('RGB',(280,34),'white'); e=ImageDraw.Draw(z); e.line((4,17,84,17),'black',2); e.polygon([(98,17),(82,11),(82,23)],'black'); e.text((110,17),'hoogte','black',fi,'lm'); e.text((184,17),'(m)','black',f,'lm'); im.paste(z.rotate(90,expand=True),(24,Y-10))
    return bewaar(im,'diagram-wensballon',True)
def los(naam,uit,maat=None):
    im=Image.open(f'{BRON}/los/{naam}')
    if maat: im.thumbnail(maat,Image.LANCZOS)
    return bewaar(im,uit,naam.endswith('png'))
def afval():
    P=[('A','9015_0.png','plastic fles'),('B','9015_1.png','spaarlamp'),('C','9015_2.png','wijnfles'),('D','9015_3.png','blikje'),('E','9015_4.jpeg','fruitresten')]
    return {'t':'sleep','beeld':True,'op':[[i,'<img data-m="%s" height="70" alt="%s">'%(los(f,'afval-'+n.replace(' ','-'),(140,140)),n)] for i,f,n in P],
      'gaten':['G1','G2','G3','G4','G5','G6'],'bakken':['GFT','Metaal','Hout','Kunststof','Glas','KCA']}
def veerunsters():
    im=Image.open(f'{BRON}/los/9412_0.png'); op=[]
    for i,(x,n) in enumerate([(0,'1 N'),(105,'3 N'),(212,'5 N'),(323,'10 N')]): op.append(['ABCD'[i],'<img data-m="%s" width="76" alt="veerunster tot %s">'%(bewaar(im.crop((x,0,x+90 if i<3 else im.width,im.height)),'veerunster-'+n[:-2],True),n)])
    return {'t':'mk','op':op,'meer':False}
BIJZONDER={'9015':afval,'9412':veerunsters,
 '9019':lambda:{'t':'meter','src':los('9019_1.jpeg','ampèremeter'.replace('è','e')),'src2':los('9019_0.jpeg','aansluitingen')},
 '9021':lambda:{'t':'batterij','houders':los('9021_8.png','batterijhouders'),'bat':los('9021_0.png','batterij',(150,60))},
 '9646':lambda:{'t':'kompas','achter':svg('media_background.svg','spoel'),'naald':svg('media_needle.svg','kompasnaald')}}
def svg(n,uit):
    os.makedirs(f'{UIT}/media/{EX}',exist_ok=True); shutil.copy(glob.glob(f'{BRON}/teken/{EX}__9646*/{n}')[0],f'{UIT}/media/{EX}/{uit}.svg'); return f'{EX}/{uit}.svg'
# extra nakijkregels voor tekenvragen waarvan het correctievoorschrift één uitkomst heeft
EXTRA={('2023-2','9015'):{'goed':['A G4','B G6','C G5','D G2','E G1'],'rp':{'aantal':{'5':2,'4':1}}},
       ('2024-2','9412'):{'goed':['C'],'rp':'match_correct.xml'},
       ('2024-2','9019'):{'goed':[],'rp':{'meter':1}}}
# aanpassing aan ons tekenvlak: bij Facet staat de grootte op de pijl, hier meet je met een krachtenschaal
TOEVOEGING={('2022-2','2821'):'<p>De krachtenschaal is 1 cm ≙ 5.000 N. Gebruik de meetlat.</p>'}
L=lambda e: etree.QName(e).localname if isinstance(e.tag,str) else ''
HOUD={'p','div','span','strong','b','em','i','sub','sup','table','tbody','tr','td','ul','ol','li'}
def css_van(x):
    r={}
    for h in re.findall(r'stylesheet href="/mediaopenbaar/([^"]*generated[^"]*)"',x):
        for sel,body in re.findall(r'([^{}]+)\{([^{}]*)\}',open(os.path.join(MED,h),encoding='utf-8').read()):
            p={k.lower():v.replace('!important','').strip().lower() for k,v in re.findall(r'([\w-]+)\s*:\s*([^;]+)',body)}
            for c in re.findall(r'\.(cito_genclass[\w-]+)',sel): r.setdefault(c,{}).update(p)
    return r
def stijl(klassen,css):   # alleen wat de betekenis raakt: uitlijning, vet, cursief en randen van tabellen
    p={}
    for c in klassen: p.update(css.get(c,{}))
    u=[f'{k}:{p[k]}' for k in ('text-align','font-weight','font-style','vertical-align','text-decoration') if k in p]
    for z in ('left','top','right','bottom'):
        if '1px solid' in p.get('border-'+z,p.get('border','')) and p.get(f'border-{z}-width')!='0': u.append(f'border-{z}:1px solid #333')
    return ';'.join(u)
def picto_naam(p):
    n=re.sub(r'\.\w+$','',p.split('/')[-1]).lower(); n=re.sub(r'^.*picto(?:gram)?[-_]','',n); n=re.sub(r'(?:_s|[-_]v\d+|\d+)$','',n); return {'ontvlamb':'ontvlambaar','gevaar':'gevaar (uitroepteken)'}.get(n,n).replace('-',' ').replace('_',' ').strip()
class Item:
    def __init__(s,x): s.css=css_van(x); s.velden={}; s.stand=[]
    def kind(s,e): return html.escape(e.text or '',False)+''.join(s.el(c)+html.escape(c.tail or '',False) for c in e)
    def el(s,e):
        t=L(e)
        if t in('','break','param','col','colgroup','qti-rubric-block'): return ''
        if t=='br': return '<br>'
        if t=='img':
            return '<img class="fq-img" data-m="%s" width="%s" alt="%s">'%(lees_media(e.get('src')),e.get('width'),html.escape((not re.search(r'\.(?:png|jpe?g)$',e.get('alt') or '',re.I) and (e.get('alt') or '').strip()) or ('pictogram '+picto_naam(e.get('src')) if 'picto' in e.get('src').lower() else 'Afbeelding bij de vraag')))
        if t in HOUD:
            st=stijl((e.get('class') or '').split(),s.css)
            sp=' colspan="%s"'%e.get('colspan') if e.get('colspan') else ''
            return '<%s%s%s>%s</%s>'%(t,' style="%s"'%st if st else '',sp,s.kind(e),t)
        rid=e.get('response-identifier')
        if t=='qti-inline-choice-interaction':
            op=[[c.get('identifier'),''.join(c.itertext()).strip()] for c in e if L(c)=='qti-inline-choice']
            s.velden[rid]={'t':'kl','op':op}; return '<span data-v="%s"></span>'%rid
        if t=='qti-text-entry-interaction':
            s.velden[rid]={'t':'in','n':int(e.get('expected-length') or 15),'mask':e.get('pattern-mask') or ''}; return '<span data-v="%s"></span>'%rid
        if t=='qti-extended-text-interaction':
            hg=re.search(r'height-lines-(\d+)',e.get('class') or ''); s.velden[rid]={'t':'txt','reken':e.get('id')=='toolbox','r':int(hg.group(1)) if hg else 3}; return '<div data-v="%s"></div>'%rid
        if t=='qti-choice-interaction':
            op=[[c.get('identifier'),s.kind(c)] for c in e.iter() if L(c)=='qti-simple-choice']
            s.velden[rid]={'t':'mk','op':op,'meer':e.get('max-choices') not in (None,'1')}
            voor=''.join(s.kind(c) for c in e if L(c)=='qti-prompt'); return voor+'<div data-v="%s"></div>'%rid
        if t=='qti-gap-match-interaction':
            op=[[c.get('identifier'),s.kind(c)] for c in e if L(c)=='qti-gap-text']; g=[c.get('identifier') for c in e.iter() if L(c)=='qti-gap']
            s.velden[rid]={'t':'sleep','op':op,'gaten':g}; s.stand.append(rid)
            r=''.join(s.el(c)+html.escape(c.tail or '',False) for c in e if L(c)!='qti-gap-text'); s.stand.pop()
            return '<div class="fq-sleep">'+r+'<div data-v="%s"></div></div>'%rid
        if t=='qti-match-interaction':
            sets=[[[c.get('identifier'),schoon(s.kind(c))] for c in m if L(c)=='qti-simple-associable-choice'] for m in e if L(m)=='qti-simple-match-set']
            s.velden[rid]={'t':'kruis','rij':sets[0],'kol':sets[1]}; return '<div data-v="%s"></div>'%rid
        if t=='qti-gap': return '<span class="fq-gat" data-gat="%s" data-bij="%s"></span>'%(e.get('identifier'),s.stand[-1])
        if t=='qti-graphic-gap-match-interaction':
            o=[c for c in e if L(c)=='object'][0]; op=[]; g=[]; pos=''
            for c in e:
                if L(c)=='qti-gap-img': op.append([c.get('identifier'),'<img data-m="%s" width="%s" alt="%s">'%(lees_media(c[0].get('data')),c[0].get('width'),picto_naam(c[0].get('data')))])
                if L(c)=='qti-associable-hotspot':
                    x1,y1,x2,y2=map(float,c.get('coords').split(',')); g.append(c.get('identifier'))
                    pos+='<span class="fq-gat fq-plek" data-gat="%s" data-bij="%s" style="left:%gpx;top:%gpx;width:%gpx;height:%gpx"></span>'%(g[-1],rid,x1,y1,x2-x1,y2-y1)
            s.velden[rid]={'t':'sleep','op':op,'gaten':g,'beeld':True}
            return '<div class="fq-sleep"><div class="fq-kaart" style="width:%spx;height:%spx"><img data-m="%s" width="%s" alt="Afbeelding met lege vakken om naartoe te slepen">%s</div><div data-v="%s"></div></div>'%(o.get('width'),o.get('height'),lees_media(o.get('data')),o.get('width'),pos,rid)
        if t=='qti-media-interaction':
            o=[c for c in e if L(c)=='object'][0]; return '<video class="fq-film" controls preload="metadata" width="%s" data-m="%s"></video>'%(o.get('width'),lees_media(o.get('data')))
        if t=='qti-custom-interaction':
            o=[c for c in e if L(c)=='object'][0]; s.velden[rid]=eigen(re.search(r'ref_(\w+?)[-_]',o.get('data')).group(1)); return '<div data-v="%s"></div>'%rid
        if t in('sub',) or 'synthesis' in e.tag or t.startswith('qti-'): 
            if t.startswith('qti-'): raise SystemExit('onbekend: '+t)
            return s.kind(e)
        raise SystemExit('onbekend element '+t)
# ssml:sub heeft dezelfde lokale naam als html sub: eerst uitpakken
def pak_ssml(root):
    for e in list(root.iter()):
        if isinstance(e.tag,str) and 'synthesis' in e.tag: e.tag='SSML'
_oud=Item.el
def el(s,e):
    if e.tag=='SSML': return s.kind(e)
    return _oud(s,e)
Item.el=el
def regel(e):   # nakijkregels als kleine boom
    return [L(e),{k:v for k,v in e.attrib.items()},[regel(c) for c in e if L(c)],(e.text or '').strip()]
def schoon(h):
    h=re.sub(r'[ \t\r\n]+',' ',h)   # harde spaties blijven: die lijnen soms kolommen uit
    for _ in range(4): h=re.sub(r'<(p|div|span)( style="[^"]*")?>(\s|\xa0)*</\1>','',h)
    return h.strip()
def rubriek(it,b):
    regels=[];rest=[]
    for tr in b.iter():
        if L(tr)!='tr' or any(L(x)=='table' for x in tr.iter()): continue
        td=[c for c in tr if L(c)=='td']; tx=[''.join(c.itertext()).replace('\xa0',' ').strip() for c in td]
        if len(td)>=2 and re.fullmatch(r'\d+',tx[-1]): regels.append({'h':schoon(''.join(it.kind(c) for c in td[:-1])),'p':int(tx[-1])})
        else:
            h=schoon(''.join(it.kind(c) for c in td))
            if h: rest.append(h)
    if not any(L(x)=='table' for x in b.iter()): rest.append(schoon(it.kind(b)))
    return {'regels':regels,'rest':''.join('<div class="fq-cv">%s</div>'%h for h in rest)}

EXAMENS=['2021-1','2021-2','2022-2','2023-2','2024-1','2024-2','2025-1','2025-2','2026-1','2026-2']
examens={}; vragen=[]; meld=[]
for EX in EXAMENS:
    D=json.load(open(f'{BRON}/{EX}/d.json')); MED=f'{BRON}/{EX}/media'; nr=0; bronverm=''; altijd={}; ids=[]; jaar,variant=EX.split('-')
    exid='DIG-KB-'+EX
    for iid,v in D['all'].items():
        root=etree.fromstring(v['itemXml'].encode()); pak_ssml(root); it=Item(v['itemXml']); info=D['items'][iid]
        body=[c for c in root if L(c)=='qti-item-body'][0]
        if info['maxScore']==0:
            if 'bronvermelding' in iid: bronverm=schoon(it.kind(body))
            if 'onvolkomenheden' in iid:
                for tr in body.iter():
                    if L(tr)=='tr':
                        td=[re.sub(r'\s+',' ',''.join(c.itertext())).strip() for c in tr if L(c)=='td']
                        if td and td[0].isdigit(): altijd[int(td[0])]=td[1].replace('I n de','In de').replace('.Toelichting','. Toelichting')
            continue
        nr+=1; kol=[e for e in body.iter() if (e.get('class') or '')=='qti-layout-col6']
        if not kol:   # één kolom: de inleiding komt links, de rest rechts
            blok=[e for e in body.iter() if (e.get('class') or '')=='qti-layout-col12'][0]; bronh=it.kind(blok[0]); vraagh=''.join(it.el(c) for c in blok[1:])
        else:
            assert len(kol)==2,(iid,len(kol)); bronh,vraagh=it.kind(kol[0]),it.kind(kol[1])
        qid='%s-%02d'%(exid,nr); ids.append(qid); m=re.search(r'ref_(\w+?)[-_]',v['itemXml']); ci=m and m.group(1)
        f={'bron':schoon(bronh),'vraag':schoon(vraagh),'v':it.velden}
        if (EX,ci) in TOEVOEGING: f['vraag']=f['vraag'].replace('<div data-v=',TOEVOEGING[EX,ci]+'<div data-v=',1)
        f['vraag'],f['bron']=[re.sub(r'(<img[^>]*>)(?:\xa0 ?){14,}',r'\1<br>',h) for h in (f['vraag'],f['bron'])]   # bijschrift onder het plaatje
        if ci=='1062':   # tabellen van één brede pagina: hier onder elkaar, met vier vakken in volgorde
            rest=it.velden['RESPONSE2']; rest['bakken']=['1 (beste isolatie)','2','3','4 (minste isolatie)']; assert len(rest['gaten'])==4
            f['bron']='<p><strong>Geluidsisolatie</strong></p>'+''.join(re.findall(r'<p[^>]*>(?:Geluid kan|Je ziet).*?</p>',f['bron']))+'<div data-v="RESPONSE"></div>'
            f['vraag']=re.search(r'<p>.*?Onderzoek.*?</p>',f['vraag']).group(0).replace('op de lijnen','naar de vakken')+'<div data-v="RESPONSE2"></div>'
        f['decl']={}
        for r in root:
            if L(r)=='qti-response-declaration' and r.get('identifier') in it.velden:
                mp={x.get('map-key'):float(x.get('mapped-value')) for x in r.iter() if L(x)=='qti-map-entry'}
                f['decl'][r.get('identifier')]={'goed':[x.text for c in r if L(c)=='qti-correct-response' for x in c],'meer':r.get('cardinality')!='single',**({'map':mp} if mp else {})}
            if L(r)=='qti-outcome-declaration':
                t=[[float(x.get('source-value')),float(x.get('target-value'))] for x in r.iter() if L(x)=='qti-interpolation-table-entry']
                if t: f.setdefault('tabel',{})[r.get('identifier')]=t
        rp=[c for c in root if L(c)=='qti-response-processing']
        if info['scoreType']=='AUTOMATISCH': f['rp']=rp[0].get('template').split('/')[-1] if rp[0].get('template') else [regel(c) for c in rp[0]]
        else:
            f['rub']={'regels':[],'rest':''}
            for b in body.iter():
                if L(b)=='qti-rubric-block' and b.get('use')=='scoring':
                    r=rubriek(it,b[0]); f['rub']['regels']+=r['regels']; f['rub']['rest']+=r['rest']
            rg=f['rub']['regels']
            if len(rg)==1 and rg[0]['h'].find('per juist antwoord')>=0: f['rub']['regels']=rg=[{'h':'%s juist antwoord'%w,'p':rg[0]['p']} for w in ('eerste','tweede','derde','vierde')[:int(info['maxScore']/rg[0]['p'])]]
            som=sum(r['p'] for r in rg); pt=int(info['maxScore'])
            if som!=info['maxScore']: meld.append((qid,'som regels',som,'max',info['maxScore'],[re.sub('<[^>]+>','',r['h'])[:50] for r in f['rub']['regels']],re.sub('<[^>]+>',' ',f['rub']['rest'])[:200]))
            if som>pt and som%pt==0 and (EX,ci)!=('2021-1','9021') and not any('indien' in r['h'] for r in rg):   # meer manieren om te rekenen
                k=0
                for r in rg: r['m']=k//pt+1; k+=r['p']
            elif som>pt: f['rub']['enkel']=True
        if (EX,ci) in EXTRA:
            x=EXTRA[EX,ci]; f['rp']=x['rp']; f['decl']['RESPONSE']={'goed':x['goed'],'meer':len(x['goed'])>1}
        lat=re.search(r'<dep:dep-rule>.*?</dep:dep-rule>',v['itemXml'],re.S); lat=lat and [float(re.search(r'<dep:dep-%s>([\d.]+)<'%k,lat.group(0)).group(1)) for k in ('end','stepSize','step')]
        if lat and lat[1] and (lat[2]!=1 or 'meetlat' in v['itemXml']) and (EX,ci) not in TOEVOEGING: f['lat']=lat   # schaal van de meetlat bij deze vraag
        if nr in altijd: f['altijd']=altijd[nr]
        if set(f['v'])!=set(f['decl']): meld.append((qid,'velden',set(f['v'])^set(f['decl'])))
        vragen.append({'id':qid,'ex':exid,'nr':str(nr),'ctx':None,'ld':[],'tekst':'','cv':'','p':int(info['maxScore']),'soort':'','vorm':'facet','medium':'','niv':1,'vg':None,'f':f})
    examens[exid]={'titel':f'KB NaSk1 {jaar} digitaal, examenvariant {variant}','jaar':int(jaar),'tijdvak':int(variant),'digitaal':True,'duur':90,'hulpmiddelen':'Binas vmbo-kgt',
      'bron':f'digitaal examen vmbo-kb natuur- en scheikunde 1, {jaar}, examenvariant {variant}','beeldbronnen':bronverm,'vragen':ids}
    print(EX,nr,'vragen',sum(q['p'] for q in vragen if q['ex']==exid),'punten')
for m in meld: print('LET OP',m)
json.dump({'examens':examens,'vragen':vragen},open(f'{UIT}/nask1-kb.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
