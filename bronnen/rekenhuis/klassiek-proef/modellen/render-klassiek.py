"""Klassiek: walnoot, gestikt leer, messing en linnen."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
here=Path(__file__).resolve().parent
sample=42
RES=560
from math import sin,cos
ids={'bed':(1,2),'desk':(2,1),'chair':(1,1),'cabinet':(1,1),'lamp':(1,1),'table':(1,1),'rug':(3,2),'wall-art':(1,1),'plant':(1,1)}
def render(kind,width,depth):
 s=setup();s.cycles.samples=42 if kind=='bed' else 28;s.cycles.use_denoising=False;s.cycles.adaptive_threshold=.069;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Oud eikenhout',(.195,.090,.042),.50,0,.1)
 warm=mat('Afgerond donker eiken',(.087,.043,.023),.50)
 dark=mat('Diep wijnrode stof',(.118,.027,.033),.72)
 soft=mat('Olijfgroen gestikt leer',(.106,.150,.053),.83)
 creamy=mat('Warm perkament en roomlinnen',(.784,.670,.455),.83)
 thread=mat('Verouderd goud',(.51,.255,.079),.30,.72)
 matte=mat('Mat donker aardewerk met patina',(.166,.098,.053),.51)
 black=mat('Gebronsd ijzer',(.058,.046,.078),.46,.44)
 green=[mat('Schaduwgroen blad '+str(i),c,.44) for i,c in enumerate([(.041,.122,.070),(.065,.205,.117),(.129,.257,.131),(.230,.312,.156)])]
 washi=mat('Amber lampglas',(.76,.56,.27),.48)
 crystal=mat('Amethist van schemering',(.268,.041,.405),.24,.19,.28)
 crystal2=mat('Roze facetlicht',(.625,.092,.524),.20,.12,.25)
 for m,c,p in [(washi,(1,.56,.14),.62),(crystal,(.207,.034,.72),.42),(crystal2,(.66,.08,.54),.65)]:
   bs=m.node_tree.nodes['Principled BSDF'];bs.inputs['Emission Color'].default_value=(*c,1);bs.inputs['Emission Strength'].default_value=p
 def grain(m,t,L):
   n=m.node_tree.nodes;l=m.node_tree.links;bc=n['Principled BSDF'];tc=n.new('ShaderNodeTexCoord')
   mp=n.new('ShaderNodeVectorMath');mp.operation='MULTIPLY';mp.inputs[1].default_value=t;l.new(tc.outputs['Generated'],mp.inputs[0])
   ns=n.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=5;ns.inputs['Detail'].default_value=3;l.new(mp.outputs[0],ns.inputs['Vector'])
   r=n.new('ShaderNodeValToRGB');base=tuple(bc.inputs['Base Color'].default_value[:3]);r.color_ramp.elements[0].position=.22;r.color_ramp.elements[0].color=(*[x*.64 for x in base],1);r.color_ramp.elements[1].position=.70;r.color_ramp.elements[1].color=(*[x*1.17 for x in base],1)
   l.new(ns.outputs['Fac'],r.inputs[0]);l.new(r.outputs[0],bc.inputs['Base Color'])
   bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.28;bump.inputs['Distance'].default_value=L;l.new(ns.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],bc.inputs['Normal'])
 for m,axes,length in [(oak,(3.4,.29,5.3),.015),(warm,(4.1,.34,4.7),.015),(soft,(19.3,25,22),.010),(creamy,(22,29,25),.008),(washi,(19,18,8),.007),(matte,(7,8,7),.011)]:grain(m,axes,length)
 def f(o,m):
    o.parent=root;o.data.materials.append(m)
    for p in getattr(o.data,'polygons',[]):p.use_smooth=True
    return o
 def box(name,dim,pos,m,bevel=.014,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
      b=o.modifiers.new('Ronding','BEVEL');b.width=bevel;b.segments=4;o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL')
    if rot:o.rotation_euler=rot
    return f(o,m)
 def cyl(name,a,b,h,p,m,be=.013):
    bpy.ops.mesh.primitive_cone_add(vertices=44,radius1=a,radius2=b,depth=h,location=p);o=bpy.context.object;o.name=name
    if be:
      w=o.modifiers.new('Rand','BEVEL');w.width=be;w.segments=4;o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return f(o,m)
 def ball(name,dim,p,rot,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=22,ring_count=15,location=p);o=bpy.context.object;o.name=name;o.scale=dim;o.rotation_euler=rot;return f(o,m)
 def line(name,points,r,m,loop=False):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
    sp=c.splines.new('POLY');sp.points.add(len(points)-1);sp.use_cyclic_u=loop
    for p,v in zip(sp.points,points):p.co=(*v,1)
    o=bpy.data.objects.new(name,c);s.collection.objects.link(o);return f(o,m)
 def ring(name,c,d,r,m):
    return line(name,[(c[0]+d*math.cos(j*2*math.pi/88),c[1]+d*math.sin(j*2*math.pi/88),c[2]) for j in range(88)],r,m,True)
 def rod(p,q,rr,m):
    a,b=Vector(p),Vector(q);v=b-a
    o=cyl('Steun',rr,rr,v.length,(a+b)/2,m,min(.003,rr/3));o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
    return o
 feet=[]
 def legs(dx,dy,top,m,rad=.037):
   for x in (-dx,dx):
      for y in (-dy,dy):
        box('Poot',(2*rad,2*rad,top),(x,y,top/2),m,.010);feet.append((x,y,0.))
 def square_strip(x1,x2,y,z,rad,m):line('Houten verbinding',[(x1,y,z),(x2,y,z)],rad,m)
 def seedleaf(a,b,w,m):
   a=Vector(a);b=Vector(b);d=b-a;cross=d.cross(Vector((0,0,1))).normalized()
   if cross.length<.05:cross=Vector((1,0,0))
   coords=[];ns=18
   for j in range(ns+1):
    t=j/ns;c=a.lerp(b,t)+Vector((0,0,.067*math.sin(math.pi*t)))
    rr=w*math.sin(math.pi*t)**.66
    coords.extend([c-cross*rr,c+Vector((0,0,rr*.21)),c+cross*rr])
   fs=[]
   for j in range(ns):
    i=3*j;fs.extend([(i,i+3,i+4,i+1),(i+1,i+4,i+5,i+2)])
   mesh=bpy.data.meshes.new('Gebogen blad');mesh.from_pydata(coords,[],fs);mesh.update();o=bpy.data.objects.new('Vijgenblad',mesh);s.collection.objects.link(o);f(o,m)
   mod=o.modifiers.new('Bladdikte','SOLIDIFY');mod.thickness=.0035
   line('Lichte hoofdnerf',[(a.lerp(b,j/18)+Vector((0,0,.083*math.sin(math.pi*j/18)))) for j in range(19)],.0038,green[3])
 def jewel(p,w,h):
   coords=[(p[0],p[1],p[2]+h),(p[0],p[1],p[2]-h*.47)]
   coords +=[(p[0]+w*cos(j*math.pi/3),p[1]+w*sin(j*math.pi/3),p[2]+.012*sin(j)) for j in range(6)]
   faces=[(0,j+2,(j+1)%6+2) for j in range(6)]+[(1,(j+1)%6+2,j+2) for j in range(6)]
   mesh=bpy.data.meshes.new('Asymmetrisch helder facet');mesh.from_pydata(coords,[],faces);mesh.update()
   o=bpy.data.objects.new('Amethist in los facet',mesh);s.collection.objects.link(o);o.parent=root;o.data.materials.append(crystal);o.data.materials.append(crystal2)
   for i,face in enumerate(o.data.polygons):face.material_index=int(i%4==0)
 def star(cx,y,z,r,m):
   return line('Geborduurde sterrenlijn',[(cx+r*(1 if i%2==0 else .45)*sin(i*math.pi/5),y,z+r*(1 if i%2==0 else .45)*cos(i*math.pi/5)) for i in range(10)],.009,m,True)
 if kind=='bed':
   legs(.352,.802,.169,warm,.058)
   box('Dik afgerond oud eiken frame',(.932,1.90,.202),(0,0,.234),oak,.045)
   box('Romige matras',(.817,1.73,.178),(0,-.013,.355),creamy,.071)
   for x in (-.406,.406):
    cyl('Draaibankstijl',.061,.042,.82,(x,.863,.551),warm,.018)
    ball('Messing knop op bedstijl',(.072,.070,.075),(x,.858,.991),(0,0,.2),thread)
   box('Reliëf hoofdplank',(.806,.107,.415),(0,.876,.648),oak,.043)
   line('Gebogen hoofdplank met messing inleg',[(x,.811,.784+.073*cos(x*4.9)) for x in [j*.032 for j in range(-12,13)]],.018,thread)
   line('Golvende kern van het gesneden bedloof',[(x,.809,.668+.029*cos(18*x)) for x in [j*.019 for j in range(-16,17)]],.009,thread)
   for x in [-.315,.315]:
    line('Golvend houtsnijwerk',[(x+.025*sin(i*.36),.812,.445+i*.021) for i in range(16)],.009,warm)
   from stoffering import install
   install(s,root,mat,soft,creamy,dark)
 if kind=='desk':
   legs(.783,.298,.961,warm,.051)
   box('Geolied afgerond notenhouten blad',(1.864,.750,.101),(0,0,.981),oak,.053)
   for x in [-.58,.58]:
    box('Verzonken messing greeplade',(.53,.032,.249),(x,-.338,.822),warm,.031)
    rod((x-.079,-.364,.833),(x+.078,-.364,.833),.015,thread)
   box('Donker leren boekband',(.47,.35,.035),(-.143,-.067,1.042),dark,.020,(0,0,-.13))
   for sign in (-1,1):
    for j in range(5):box('Golvende bladen van open boek',(.215,.317,.011),(-.143+sign*.106,-.063,1.065+j*.007),creamy,.008,(0,-sign*.12-j*.007,-.13))
   cyl('Antieke inktpot van groen glas',.057,.069,.104,(.548,.107,1.077),green[0],.014)
   cyl('Messing dop',.036,.034,.027,(.548,.107,1.141),thread,.006)
   rod((.388,-.091,1.046),(.687,-.061,1.049),.014,warm)
 if kind=='chair':
   legs(.315,.30,.195,warm,.050)
   leather_dark=mat('Donker olijfgroen leer',(.085,.116,.039),.69)
   box('Dik leren onderstel',(.833,.775,.284),(0,0,.303),leather_dark,.099)
   box('Los zitkussen met gebolde rand',(.670,.656,.134),(0,-.078,.460),soft,.065)
   for sign in (-1,1):
    box('Volle leren arm',(.193,.708,.303),(sign*.355,-.035,.535),soft,.095)
    ball('Omgeslagen arm',(.107,.111,.094),(sign*.355,-.345,.619),(0,0,0),soft)
   nx,nz=50,56
   pts=[];fs=[]
   def padded(u,v):
    x=.382*u*(1-.12*abs(v)**14)
    z=.816+.383*v-.042*abs(u)**3
    d1=abs(sin(math.pi*(u*2.35+v*2.6)))
    d2=abs(sin(math.pi*(u*2.35-v*2.6)))
    return(x,.249+.056*v-.054*(1-u*u)-.015*(d1*d2)**.6,z)
   for j in range(nz+1):
    for i in range(nx+1):pts.append(padded(2*i/nx-1,2*j/nz-1))
   for j in range(nz):
    for i in range(nx):
     q=j*(nx+1)+i;fs.append((q,q+1,q+nx+2,q+nx+1))
   box('Achterkant getuft leer',(.800,.177,.797),(0,.288,.780),leather_dark,.082,(.121,0,0))
   mesh=bpy.data.meshes.new('Ruitgestikt leer');mesh.from_pydata(pts,[],fs);mesh.update()
   o=bpy.data.objects.new('Capitons met diagonale plooien',mesh);s.collection.objects.link(o);f(o,soft);o.modifiers.new('Leerlaag','SOLIDIFY').thickness=.021
   for a in range(-4,5):
    for b in range(-4,5):
     u=(a+b)/4.7;v=(a-b)/5.2
     if abs(u)<.84 and abs(v)<.86:
      x,y,z=padded(u,v);ball('Knoop in leren plooi',(.022,.016,.022),(x,y-.008,z),(0,0,0),dark)
   for u in (-.96,.96):line('Bies langs de rug',[padded(u,j/20) for j in range(-19,20)],.011,creamy)
 if kind=='cabinet':
   legs(.297,.266,.117,warm,.048)
   box('Achterwand van diepe open boekenkast',(.773,.07,1.737),(0,.302,.961),warm,.033)
   for sign in [-1,1]:
    box('Sierlijke eiken kaststijl',(.083,.65,1.79),(sign*.362,0,1.001),oak,.037)
   rng=Random(81)
   for j,z in enumerate([.21,.66,1.11,1.56,1.87]):
    box('Teakhouten boekenplank',(.704,.596,.07),(0,-.024,z),oak,.020)
    if j<4:
     x=-.290
     for k in range(8):
      bw=.040+rng.random()*.018; hh=.154+rng.random()*.173
      book=[soft,warm,creamy,matte,green[0],dark][(j+k*3)%6]
      box('Versleten rug van oud boek',(bw,.266,hh),(x,-.022,z+.036+hh/2),book,.012,(0,.037*sin(j*3+k),0))
      if k%2==0:box('Messing rugband',(bw*.81,.017,.024),(x,-.162,z+.011+hh*.72),thread,.004)
      x+=bw+.018
 if kind=='lamp':
   cyl('Voet in geolied walnoot',.226,.202,.078,(0,0,.039),oak,.018);feet.append((0,0,0.))
   cyl('Gesatineerde messingsteel',.029,.025,1.42,(0,0,.788),thread,.007)
   for z,r,h in [(.102,.132,.048),(.192,.067,.140),(1.396,.065,.115),(1.754,.031,.087)]:
    cyl('Draaibankprofiel in de steel',r,r*.75,h,(0,0,z),thread,.013)
   pts=[];fs=[];n=160
   for z,r in [(1.409,.281),(1.715,.167)]:
    for j in range(n):
     a=j*math.tau/n;rr=r+.011*sin(40*a);pts.append((rr*cos(a),rr*sin(a),z))
   for j in range(n):fs.append((j,(j+1)%n,n+(j+1)%n,n+j))
   mesh=bpy.data.meshes.new('Gewoven plissee');mesh.from_pydata(pts,[],fs);mesh.update()
   o=bpy.data.objects.new('Warme linnen plissékap',mesh);s.collection.objects.link(o);f(o,washi);o.modifiers.new('Dubbelgevouwen papier','SOLIDIFY').thickness=.006
   ring('Messing onderbies',(0,0,1.410),.284,.010,thread);ring('Messing bovenbies',(0,0,1.716),.168,.008,thread)
 if kind=='table':
   cyl('Gedraaide middenpoot in walnoot',.082,.064,.526,(0,0,.324),warm,.018)
   for a in range(3):
    th=math.tau*a/3;x=.265*cos(th);y=.265*sin(th)
    line('Gebogen uitlopende klauwpoot',[(x,y,.039),(.68*x,.68*y,.076),(.40*x,.40*y,.161),(.32*x,.32*y,.248)],.046,oak)
    feet.append((x,y,0.))
   cyl('Walnoten tafelblad',.345,.344,.090,(0,0,.612),oak,.024)
   ring('Fijne messing band',(0,0,.633),.332,.007,thread)
   porcelain=mat('Blauwgeglazuurd porselein',(.094,.191,.243),.39,0,.12)
   cyl('Porseleinen schoteltje',.105,.116,.018,(-.082,-.036,.667),creamy,.007)
   cyl('Kopje',.057,.072,.089,(-.082,-.036,.713),porcelain,.009)
   line('Handvat van porselein',[(-.022+.046*cos(j*.24),-.036,.720+.034*sin(j*.24)) for j in range(-6,7)],.011,porcelain)
   box('Opengeslagen notitieboek',(.257,.182,.027),(.138,.013,.674),soft,.008,(0,0,-.23))
 if kind=='plant':
   cyl('Donkere handgevormde kleipot',.197,.242,.339,(0,0,.1695),matte,.029);feet.append((0,0,0.))
   ring('Rond afgeronde rand',(0,0,.328),.232,.013,thread)
   for j in range(10):
    t=j*2*math.pi/10; r=.215+.041*sin(j*2.7); z=.58+.24*cos(j*2.6)**2
    mid=(r*.65*cos(t),r*.65*sin(t),z);end=((r+.16)*cos(t),(r+.16)*sin(t),z-.06)
    rod((0,0,.30),mid,.010,green[0])
    seedleaf(mid,end,.093,green[j%4])
 if kind=='rug':
   box('Zacht vloerkleed van purperkleurige wol',(2.79,1.822,.043),(0,0,.022),dark,.093)
   for t in (1,.92):
    line('Goud geweven zoom',[(x*t,y*t,.048) for x,y in [(-1.325,-.825),(1.325,-.825),(1.325,.825),(-1.325,.825)]],.012,thread,True)
   ring('Gevlochten cirkel in het vloerkleed',(0,0,.051),.472,.010,thread)
   ring('Fijnere kring',(0,0,.052),.431,.007,thread)
   for k in range(12):
    a=k*math.pi/6
    petals=[]
    for i in range(31):
     t=math.tau*i/30;r=.254+.112*cos(t);ang=a+.119*sin(t);petals.append((r*cos(ang),r*sin(ang),.052))
    line('Ingeweven blad van het medaillon',petals,.009,thread,True)
   for sy in (-1,1):
    for k in range(-13,14):
     x=k*.095;y=sy*.677
     line('Goudblad langs de rand',[(x-.030,y,.049),(x,y+.048,.050),(x+.030,y,.049),(x,y-.048,.050)],.008,thread,True)
   for x in (-1.005,1.005):
    line('Tafelloper-achtig geweven ruitje',[(x-.13,0,.052),(x,.16,.052),(x+.13,0,.052),(x,-.16,.052)],.011,thread,True)
 if kind=='wall-art':
   box('Gesneden houten schilderijlijst',(.949,.064,.619),(0,.420,1.811),warm,.021)
   for w,h,r,m in [(.923,.585,.018,thread),(.851,.503,.012,oak),(.798,.448,.008,thread)]:
    line('Vergulde lijst met verschillende profielen',[(-w/2,.378,1.811-h/2),(w/2,.378,1.811-h/2),(w/2,.378,1.811+h/2),(-w/2,.378,1.811+h/2)],r,m,True)
   pts=[(-.395,.382,1.588),(.395,.382,1.588),(.395,.382,2.035),(-.395,.382,2.035)]
   mesh=bpy.data.meshes.new('Doek met landschap');mesh.from_pydata(pts,[],[(0,1,2,3)]);mesh.update()
   uv=mesh.uv_layers.new()
   for i,v in enumerate([(0,0),(1,0),(1,1),(0,1)]):uv.data[i].uv=v
   art=mat('Olieverf: landschap aan de rivier',(.51,.43,.28),.92)
   n=art.node_tree.nodes;l=art.node_tree.links;im=n.new('ShaderNodeTexImage');im.image=bpy.data.images.load(str(here/'landschap.png'));im.image.pack()
   l.new(im.outputs['Color'],n['Principled BSDF'].inputs['Base Color'])
   o=bpy.data.objects.new('Geschilderd rivierlandschap',mesh);s.collection.objects.link(o);f(o,art)
   for o in root.children:o.location.z+=1.02
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=6.1 if kind=='wall-art' else 4.9 if kind in ('lamp','plant','cabinet') else (5.8 if max(width,depth)>1 else 3.2)
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=here/'out'/kind;out.mkdir(exist_ok=True,parents=True)
 for r in range(1 if kind=='wall-art' else 4):
    w,d=(width,depth) if not r%2 else (depth,width)
    root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,r*math.pi/2);bpy.context.view_layer.update()
    contact=[]
    for f0 in feet:
        q=root.matrix_world@Vector(f0);assert abs(q.z)<1e-6 and 0<q.x<w and 0<-q.y<d
        contact.append([q.x,-q.y])
    meta.append(dict(rotation=r,footprint=[w,d],origin=o,gameX=vx,gameY=vy,contact_points_tiles=contact))
    s.render.filepath=str(out/f'{kind}-{r}.png');bpy.ops.render.render(write_still=True)
    if r==0:bpy.ops.wm.save_as_mainfile(filepath=str(out/f'{kind}.blend'),compress=True)
 (out/'meta.json').write_text(json.dumps(meta,indent=2))
for kind,(w,d) in ids.items():
 if "--" not in sys.argv or kind in sys.argv[sys.argv.index("--")+1:]:render(kind,w,d)
