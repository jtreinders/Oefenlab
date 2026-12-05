import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
rng=Random(27)
def render(kind):
 s=setup();s.cycles.samples=60;root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 wood=mat('Notenfineer',(.15,.06,.02),.4,0,.2);texture(wood,'../decor/walnoot.png')
 teal=mat('Petrol lak',(.009,.058,.052),.34,.10,.26)
 dark=mat('Zwartgroen metaal',(.022,.031,.026),.43,.34)
 red=mat('Oker-rode bekleding',(.47,.077,.037),.49,0,.1)
 coral=mat('Koraallak',(.64,.15,.063),.38,.05)
 amber=mat('Okeraccent',(.76,.38,.064),.43)
 brass=mat('Messing',(.80,.51,.19),.30,.72)
 cream=mat('Ivoor',(.85,.66,.42),.50)
 wht=mat('Warm ceramiek',(.75,.59,.37),.42,0,.24)
 clay=mat('Terracotta',(.53,.163,.069),.48)
 earth=mat('Potgrond',(.037,.022,.010),.9)
 leaf=[mat(f'Bladkleur {i}',c,.43,0,.13) for i,c in enumerate([(.041,.125,.032),(.085,.186,.035),(.138,.244,.046),(.203,.31,.069)])]
 def glow(n,c,e):
    y=mat(n,c,.45);p=y.node_tree.nodes['Principled BSDF']
    p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=e
    return y
 goldlight=glow('Warm oranje randlicht',(.97,.33,.06),1.2)
 pix=[glow('Waterblauwe pixels',(.08,.58,.56),1),glow('Abrikooskleurige pixels',(.92,.24,.14),.7),glow('Gele pixels',(.96,.61,.18),.8)]
 screen=mat('Donker schermglas',(.022,.052,.059),.31,.24)
 def fin(o,m):
    o.parent=root;o.data.materials.append(m)
    for p in getattr(o.data,'polygons',[]):p.use_smooth=True
    return o
 def box(name,dim,pos,m,bevel=.012,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
      b=o.modifiers.new('Ronding','BEVEL');b.width=bevel;b.segments=4
      o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL')
    if rot:o.rotation_euler=rot
    return fin(o,m)
 def cyl(name,scale,p,m,axis='z',be=.012):
    a,b,h=scale;bpy.ops.mesh.primitive_cone_add(vertices=40,radius1=a,radius2=b,depth=h,location=p);o=bpy.context.object;o.name=name
    if axis=='y':o.rotation_euler.x=math.pi/2
    if be:
      v=o.modifiers.new('Randen','BEVEL');v.width=be;v.segments=4
      o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return fin(o,m)
 def ball(name,dim,p,rot,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=26,ring_count=14,location=p);o=bpy.context.object;o.name=name;o.scale=dim;o.rotation_euler=rot;return fin(o,m)
 def line(name,points,r,m,loop=False):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
    sp=c.splines.new('POLY');sp.points.add(len(points)-1);sp.use_cyclic_u=loop
    for p,v in zip(sp.points,points):p.co=(*v,1)
    o=bpy.data.objects.new(name,c);s.collection.objects.link(o);return fin(o,m)
 def tube(name,p,q,r,m):
    a,b=Vector(p),Vector(q);v=b-a;o=cyl(name,(r,r,v.length),(a+b)/2,m,be=min(.004,r/3));o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
    return o
 def loop(name,cx,cy,z,r,th,m):
    return line(name,[(cx+r*math.cos(2*math.pi*j/72),cy+r*math.sin(2*math.pi*j/72),z) for j in range(72)],th,m,True)
 def pots(cx,cy,z,scale=.65,trailing=False):
    m=clay if trailing else wht
    cyl('Keramische pot',(.09*scale,.127*scale,.16*scale),(cx,cy,z+.08*scale),m)
    cyl('Potgrond',(.111*scale,.111*scale,.013),(cx,cy,z+.158*scale),earth,be=.002)
    oz=z+.15*scale
    for j in range(8):
        theta=2*math.pi*j/8
        pos=(cx+(.14+.034*(j%3))*math.cos(theta)*scale,cy+(.14+.02*(j%3))*math.sin(theta)*scale,oz+(.14+.046*(j%3))*scale)
        tube('Steeltje',(cx,cy,oz),pos,.0038,leaf[1])
        ball('Blad',(.097*scale,.038*scale,.007),pos,(0,.38,theta),leaf[j%4])
    if trailing:
      for j in range(7):
        pos=(cx-.038+.041*math.sin(j*.6),cy-.17*scale-.015*j,oz-.052*j)
        ball('Hangend blad',(.051,.026,.008),pos,(-.2,.43,(-1)**j*.6),leaf[j%4])
 def radio(cx,cy,z,sc=.9):
    box('Houten radio',(.41*sc,.176*sc,.205*sc),(cx,cy,z+.105*sc),wood,.015)
    box('Stoffen radiodoek',(.34*sc,.018*sc,.149*sc),(cx,cy-.090*sc,z+.109*sc),cream,.006)
    for k in range(7):
        box('Radiosleuf',(.016*sc,.006,.094*sc),(cx+(-.112+k*.023)*sc,cy-.103*sc,z+.112*sc),dark,.002)
    for q in (-.039,.030):
        cyl('Radioknop',(.017,.017,.024),(cx+.125*sc,cy-.112*sc,z+.097*sc+q*sc),brass,'y',.004)
 def books(x,y,z,n=5,t=.085):
    for j in range(n):
        h=.222+.061*rng.random();m=[teal,coral,cream,amber,red][j%5]
        box('Boek',(.064,.16,h),(x+j*t,y,z+h/2),m,.004)
        box('Fijn boekbanddetail',(.044,.004,.014),(x+j*t,y-.082,z+h*.66),brass,.001)
 foot=(1,1);feet=[]
 if kind=='arcade':
    # Profiel uit de arcadeplaat: brede bediening, terugliggend scherm en verlichte kap.
    yz=[(-.34,.03),(.32,.03),(.32,1.71),(.19,1.82),(-.29,1.82),(-.35,1.66),(-.27,1.20),(-.437,.98),(-.437,.83),(-.34,.78)]
    def body(a,name,m):
      v=[(x,y,z) for x in (-a,a) for y,z in yz];n=len(yz)
      faces=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
      me=bpy.data.meshes.new(name);me.from_pydata(v,[],faces);me.update()
      o=bpy.data.objects.new(name,me);s.collection.objects.link(o)
      be=o.modifiers.new('Gelakte randen','BEVEL');be.width=.017;be.segments=4
      o.modifiers.new('Normals','WEIGHTED_NORMAL');return fin(o,m)
    body(.354,'Arcadekast in donker petrol',teal)
    for sign in (-1,1):
      x=sign*.356
      for ix,(color,radius) in enumerate(((red,.55),(coral,.47),(amber,.38))):
        line('Gebogen zijdecoratie',[(x,-.34+radius*(1-math.cos(a)),.28+radius*math.sin(a)) for a in [i*math.pi/70 for i in range(48)]],.027,color)
      line('Messing kader',[(sign*.348,y-.006,z) for y,z in yz],.008,brass,True)
    box('Schermbezel',(.577,.060,.412),(0,-.309,1.339),dark,.031,(-.158,0,0))
    box('Schermglas',(.478,.019,.329),(0,-.345,1.340),screen,.017,(-.158,0,0))
    # Eigen pixelwereld: geen bestaande merkbeelden.
    for j,run in enumerate([(0,2,7),(1,3,6),(2,4,5),(3,3,6),(4,2,7)]):
      rr,lo,hi=run
      for k in range(lo,hi+1):
        if rr==3 and k in (4,5):continue
        z=1.274+rr*.026;y=-.358+(.158*(z-1.34));x=-.159+k*.034
        box('Pixelmotief',(.030,.003,.021),(x,y,z),pix[(rr//2)%3],.0004,(-.158,0,0))
    for k in range(8):
        x=rng.uniform(-.17,.17);z=rng.uniform(1.40,1.46);y=-.358+.158*(z-1.34)
        box('Sterpunt',(.009,.003,.010),(x,y,z),pix[k%3],.001)
    box('Bovenkap',(.590,.050,.164),(0,-.326,1.700),coral,.020)
    box('Lichtbak',(.536,.016,.119),(0,-.355,1.701),goldlight,.015)
    for k in range(5):box('Straalmotief',(.018,.006,.067),(k*.079-.157,-.368,1.707),cream,.004,(0,(k-2)*.28,0))
    box('Bedieningspaneel',(.609,.245,.068),(0,-.320,1.025),wood,.016,(.22,0,0))
    tube('Pook',(-.181,-.355,1.05),(-.181,-.355,1.12),.016,metal if False else brass)
    ball('Rode pookknop',(.033,.033,.033),(-.181,-.355,1.131),(0,0,0),red)
    for j in range(5):
      x=(j%3)*.07+.020;y=-.344-(j//3)*.057
      cyl('Spelknop',(.023,.024,.016),(x,y,1.059),[coral,amber,cream,red,teal][j],be=.005)
    box('Muntluik',(.199,.027,.207),(0,-.350,.49),dark,.012)
    for i in (-1,1):box('Sleuf bij muntluik',(.026,.011,.036),(i*.046,-.368,.513),brass,.002)
    box('Onderste rooster',(.316,.019,.116),(0,.330,.34),dark,.008)
    for i in range(6):box('Ventilatiesleuf',(.238,.007,.008),(0,.344,.302+i*.015),brass,.002)
    for x in (-.257,.257):
      for y in (-.260,.249):
          o=cyl('Vlak pootje',(.039,.039,.037),(x,y,.0185),dark,be=.005);feet.append((x,y,0.))
 if kind=='kruk':
    cyl('Voetschijf',(.222,.189,.067),(0,0,.0335),brass)
    cyl('Centrale stang',(.049,.042,.565),(0,0,.336),brass)
    loop('Messing voetenring',0,0,.237,.157,.012,brass)
    tube('Steun voetenring',(-.15,0,.237),(.15,0,.237),.010,brass)
    cyl('Zittingrand',(.241,.242,.051),(0,0,.634),brass)
    ball('Bol koraalrood zitvlak',(.241,.241,.077),(0,0,.684),(0,0,0),red)
    loop('Fijne crèmepaspel',0,0,.676,.241,.005,cream);feet=[(0,0,0.)]
 if kind=='stelling':
    M=.405
    for x in (-M,M):
      for y in (-.220,.220):
        tube('Messing staander',(x,y,.011),(x,y,1.579),.016,brass);feet.append((x,y,0.))
        o=cyl('Staandervoetje',(.028,.028,.027),(x,y,.0135),dark,be=.003)
    for z in (.120,.565,.998,1.520):
        box('Donkerhouten legplank',(.876,.505,.042),(0,0,z),wood,.011)
    box('Opbergbox',(.57,.376,.27),(0,-.022,.278),teal,.021)
    for x in (-.18,.18):box('Messing sluiting',(.059,.016,.043),(x,-.22,.321),brass,.004)
    books(-.324,0,.592,5)
    radio(.18,-.032,1.02,.58)
    books(-.34,.077,1.02,3)
    pots(.234,.025,1.545,.80,True)
 if kind=='plank':
    foot=(2,1)
    for z in (1.43,1.86):
      for x in (-.78,.78):
        line('Gebogen messing planksteun',[(x,.405,z-.16),(x,.405,z+.159),(x,.371,z+.199),(x,.302,z+.183),(x,.283,z+.071)],.014,brass)
      box('Wandplank in notenhout',(1.76,.287,.047),(0,.293,z),wood,.014)
    books(-.496,.273,1.457,7,.097)
    radio(.475,.315,1.457,.8)
    pots(-.585,.301,1.887,.70,True)
    cyl('Lichte keramieken vaas',(.082,.083,.162),(.045,.296,1.966),wht,be=.026)
    cyl('Keramieken vaasvoet',(.087,.091,.050),(.045,.296,1.910),cream)
    cyl('Keramieken vaasring',(.100,.093,.052),(.045,.296,2.004),cream)
    cyl('Klein amber armatuurlampje',(.068,.040,.093),(.548,.292,1.927),brass)
    ball('Glazen lampkop',(.072,.072,.077),(.548,.292,2.020),(0,0,0),goldlight)
 if kind=='voetstuk':
    cyl('Ivory tulipvoet onder',(.242,.162,.26),(0,0,.13),wht,be=.036)
    cyl('Ivory tulipvoet boven',(.162,.091,.238),(0,0,.365),wht,be=.031)
    cyl('Afgerond crèmetablet',(.263,.277,.072),(0,0,.503),cream,be=.019)
    pots(0,0,.54,1.,True);feet=[(0,0,0.)]
 if kind=='schermset':
    box('Voetplaat scherm',(.43,.198,.038),(-.085,.14,.025),dark,.016)
    box('Korte poot',(.072,.080,.125),(-.085,.168,.103),wht,.018)
    box('Retro schermbehuizing',(.55,.149,.397),(-.085,.16,.330),cream,.031,(-.085,0,0))
    box('Donkere rand',(.492,.026,.328),(-.085,.080,.337),dark,.020,(-.085,0,0))
    box('Beeldbuis',(.432,.013,.274),(-.085,.063,.335),screen,.018,(-.085,0,0))
    for k in range(11):
      for j in range(1+((k+1)//2)%5):
        box('Kleurrijke pixels',(.027,.002,.023),(-.241+k*.030,.055+j*.0015,.235+j*.025),pix[(j//2)%3],.0005)
    box('Crème toetsenbord',(.55,.207,.037),(-.055,-.211,.022),cream,.010)
    for k in range(10):
      for j in range(3):box('Toets',(.032,.030,.012),(-.277+.049*k,-.255+.041*j,.046),wht if (j+k)%4 else brass,.002)
    ball('Muis',(.049,.070,.035),(.304,-.212,.029),(0,0,0),cream)
    m=brass
    cyl('Lampvoet',(.071,.061,.027),(.302,.163,.014),m,be=.005)
    tube('Lampstaander',(.302,.163,.023),(.302,.163,.444),.014,m)
    tube('Knikarm',(.302,.163,.444),(.197,.077,.496),.013,m)
    ball('Messing kap',(.103,.111,.075),(.170,.056,.467),(0,.25,0),m)
    ball('Warm lamplicht',(.076,.070,.011),(.161,.041,.417),(0,.23,0),goldlight)
 setup_light(s)
 tar=Vector((.5,-.5,.75 if kind not in ('plank','schermset') else (.98 if kind=='plank' else .23)))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=3.35 if kind in ('arcade','stelling','plank') else 2.45
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[]
 for r in range(4):
    w,d=foot if not r%2 else foot[::-1]
    root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,r*math.pi/2);bpy.context.view_layer.update()
    contact=[]
    for f in feet:
        q=root.matrix_world@Vector(f);assert abs(q.z)<1e-6 and 0<q.x<w and 0<-q.y<d
        contact.append([q.x,-q.y])
    meta.append(dict(rotation=r,footprint=[w,d],origin=o,gameX=vx,gameY=vy,contact_points_tiles=contact))
    s.render.filepath=str(here/kind/f'{kind}-{r}.png');bpy.ops.render.render(write_still=True)
    if r==0:bpy.ops.wm.save_as_mainfile(filepath=str(here/kind/f'{kind}.blend'),compress=True)
 (here/kind/'meta.json').write_text(json.dumps(meta,indent=2))
for kind in ['arcade','kruk','stelling','plank','voetstuk','schermset']:render(kind)
