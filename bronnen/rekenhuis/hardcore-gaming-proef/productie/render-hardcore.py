import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
R=Random(32)
sample=55
RES=570
ids=('gaming-sofa','gaming-bed','gaming-chair','gaming-desk','gaming-pc','gaming-cabinet','gaming-monitors','gaming-headset','gaming-led','gaming-rig','gaming-rug','gaming-wall-art')
outroot=here/'out'
def render(kind):
 s=setup();s.cycles.samples=sample;s.cycles.adaptive_threshold=.055;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Warm geolied eiken',(.59,.325,.125),.43,0,.18)
 nodes=oak.node_tree.nodes;L=oak.node_tree.links.new;t=nodes.new('ShaderNodeTexCoordinate') if False else nodes.new('ShaderNodeTexCoord')
 mapping=nodes.new('ShaderNodeMapping');mapping.inputs['Scale'].default_value=(2,22,10)
 nz=nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.6;nz.inputs['Detail'].default_value=4;nz.inputs['Roughness'].default_value=.65
 L(t.outputs['Object'],mapping.inputs['Vector']);L(mapping.outputs[0],nz.inputs[0]); ramp=nodes.new('ShaderNodeValToRGB')
 ramp.color_ramp.elements[0].position=.16;ramp.color_ramp.elements[0].color=(.022,.031,.036,1)
 ramp.color_ramp.elements[1].position=.92;ramp.color_ramp.elements[1].color=(.069,.080,.092,1)
 L(nz.outputs['Fac'],ramp.inputs[0]);L(ramp.outputs[0],nodes['Principled BSDF'].inputs['Base Color'])
 def fabric(name,c,rough=.72):
    m=mat(name,c,rough); p=m.node_tree.nodes['Principled BSDF'];p.inputs['Sheen Weight'].default_value=.27
    n=m.node_tree.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=178;n.inputs['Detail'].default_value=2.0
    bump=m.node_tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.25;bump.inputs['Distance'].default_value=.009
    m.node_tree.links.new(n.outputs['Fac'],bump.inputs['Height']);m.node_tree.links.new(bump.outputs[0],p.inputs['Normal']);return m
 linen=fabric('Antraciet textiel',(.069,.077,.089)); cream=fabric('Donkergrijs textiel',(.145,.168,.188))
 moss=fabric('Donker mat leer',(.016,.020,.025));rust=fabric('Dieprode bekleding',(.49,.018,.024))
 dark=mat('Grafiet metaal',(.017,.023,.030),.53,.24)
 clay=mat('Aardewerk',(.54,.154,.064),.51,.0,.10)
 clay2=mat('Geelbruine keramiek',(.53,.331,.13),.44,0,.20)
 brass=mat('Geborsteld titanium',(.26,.26,.29),.38,.68)
 def emiss(name,color,weight):
    m=mat(name,color,.34);p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Emission Color'].default_value=(*color,1);p.inputs['Emission Strength'].default_value=weight
    return m
 glow=emiss('Rood licht',(.92,.013,.013),1.2)
 blue=emiss('Diepblauw pixelscherm',(.009,.058,.34),.75)
 whiteblue=emiss('Lichtblauwe pixeltekening',(.101,.36,.83),1.25)
 soil=mat('Aarde',(.055,.022,.009),.91)
 greens=[mat(f'Botanisch groen {i}',c,.45,0,.15) for i,c in enumerate([(.041,.125,.032),(.085,.186,.035),(.138,.244,.046),(.203,.31,.069)])]
 def finish(o,m):
    o.parent=root;o.data.materials.append(m)
    for p in getattr(o.data,'polygons',[]):p.use_smooth=True
    return o
 def box(name,dim,pos,m,bevel=.014,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
      b=o.modifiers.new('Ronding','BEVEL');b.width=bevel;b.segments=4;o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL')
    if rot:o.rotation_euler=rot
    return finish(o,m)
 def cyl(name,a,b,h,p,m,be=.009):
    bpy.ops.mesh.primitive_cone_add(vertices=40,radius1=a,radius2=b,depth=h,location=p);o=bpy.context.object;o.name=name
    if be:
      w=o.modifiers.new('Rand','BEVEL');w.width=be;w.segments=4;o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return finish(o,m)
 def ball(name,dim,p,rot,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=32,ring_count=18,location=p);o=bpy.context.object;o.name=name;o.scale=dim;o.rotation_euler=rot;return finish(o,m)
 def line(name,points,r,m,loop=False):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
    sp=c.splines.new('POLY');sp.points.add(len(points)-1);sp.use_cyclic_u=loop
    for p,v in zip(sp.points,points):p.co=(*v,1)
    o=bpy.data.objects.new(name,c);s.collection.objects.link(o);return finish(o,m)
 def rod(p,q,rr,m):
    a,b=Vector(p),Vector(q);v=b-a
    o=cyl('Steun',rr,rr,v.length,(a+b)/2,m,min(.003,rr/3));o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
    return o
 def ring(name,c,d,r,m):
    x,y,z=c;a,b=d
    return line(name,[(x+a*math.copysign(abs(math.cos(j*2*math.pi/88))**.45,math.cos(j*2*math.pi/88)),y+b*math.copysign(abs(math.sin(j*2*math.pi/88))**.45,math.sin(j*2*math.pi/88)),z) for j in range(88)],r,m,True)
 def soft(name,dim,loc,m,puff=.55,tilt=0):
    a,b,d=[v/2 for v in dim];verts=[];faces=[];n=56;k=28
    def sp(x,p):return math.copysign(abs(x)**p,x)
    for i in range(1,k):
      h=math.pi*(i/k-.5);ch=sp(math.cos(h),puff)
      for j in range(n):
        t=2*math.pi*j/n;x=a*ch*sp(math.cos(t),puff);y=b*ch*sp(math.sin(t),puff);z=d*sp(math.sin(h),puff)
        verts.append((x,y+tilt*z,z+.008*math.cos(10*x+6*y)*(1-min(1,abs(x/a)))))
    ii=len(verts);verts += [(0,-tilt*d,-d),(0,tilt*d,d)]
    for j in range(n):
      nj=(j+1)%n;faces.append((ii,nj,j))
      for i in range(k-2):f=i*n;faces.append((f+j,f+nj,f+n+nj,f+n+j))
      f=(k-2)*n;faces.append((ii+1,f+j,f+nj))
    me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
    o=bpy.data.objects.new(name,me);s.collection.objects.link(o);o.location=loc;return finish(o,m)
 def feet_at(points,h=.16,r=.035,m=None):
    for x,y in points:
      cyl('Vlakke steun',r,r*.88,h,(x,y,h/2),m or oak);feet.append((x,y,0.))
 def pot(x,y,z,sc=1):
    cyl('Terracotta pot',.131*sc,.176*sc,.24*sc,(x,y,z+.12*sc),clay,.013*sc)
    cyl('Terracotta rand',.177*sc,.180*sc,.045*sc,(x,y,z+.231*sc),clay2,.007)
    cyl('Donkere aarde',.156*sc,.158*sc,.017,(x,y,z+.246*sc),soil,.003)
    for j in range(13):
        a=2*math.pi*j/13;jj=j%4;ratio=.245+.055*math.cos(j*3.1)
        p0=(x,y,z+.24*sc)
        height=(.49+.172*jj)*sc;px=x+ratio*sc*math.cos(a);py=y+ratio*sc*math.sin(a);pz=z+height
        rod(p0,(px,py,pz),.007*sc,greens[1]);ball('Helder groen blad',(.135*sc,.052*sc,.011*sc),(px,py,pz),(0,.3+.11*jj,a),greens[jj])
 def books(x,y,z,n=5):
    for i in range(n):
        h=.19+.109*R.random();m=[moss,rust,linen,clay2,greens[0]][i%5]
        box('Boek',(.076,.19,h),(x+i*.092,y,z+h/2),m,.004)
        box('Goudaccentje',(.048,.003,.013),(x+i*.092,y-.096,z+.059),brass,.001)
 foot={'gaming-sofa':(2,1),'gaming-bed':(1,2),'gaming-desk':(2,1),'gaming-cabinet':(2,1),'gaming-rug':(3,2),'gaming-wall-art':(2,1),'gaming-rig':(2,2),'gaming-monitors':(2,1)}.get(kind,(1,1))
 feet=[]
 if kind=='gaming-sofa':
    feet_at([(-.80,-.32),(.80,-.32),(-.80,.32),(.80,.32)],.11,.041)
    box('Eiken plint',(1.90,.89,.075),(0,0,.147),oak,.027)
    soft('Basis met zachte stoffering',(1.87,.90,.25),(0,0,.267),linen,.43)
    soft('Gevulde rug',(1.85,.29,.67),(0,.303,.593),moss,.47,.12)
    for x in (-.81,.81):
       soft('Ronde arm',(.30,.87,.49),(x,-.01,.459),moss,.58)
    for x in (-.36,.36):
       soft('Zitting',(.703,.66,.23),(x,-.097,.414),moss,.52)
       ring('Koordnaad',(x,-.097,.410),(.350,.327),.005,linen)
       soft('Los achterkussen',(.73,.252,.493),(x,.198,.658),moss,.57,.23)
    soft('Terracotta sierkussen',(.32,.147,.311),(-.43,-.035,.651),rust,.7,.21)
    soft('Linnen sierkussen',(.326,.145,.264),(.40,-.021,.631),cream,.65,.16)
 if kind=='gaming-bed':
    feet_at([(-.37,-.81),(.37,-.81),(-.37,.81),(.37,.81)],.15,.048)
    box('Eiken bedframe',(.953,1.90,.21),(0,0,.246),oak,.047)
    box('Eiken hoofdbord',(.95,.11,.73),(0,.894,.536),oak,.045)
    soft('Linnen matras',(.901,1.73,.266),(0,-.015,.405),cream,.39)
    soft('Dik saliegroen dekbed',(.932,1.235,.195),(0,-.278,.577),moss,.51)
    for k in range(4):
      yy=-.734+k*.217
      line('Zachte quiltnaad',[(-.421+i*.039,yy+.018*math.sin(1.7*i),.666-.009*math.cos(i*1.1)) for i in range(23)],.0037,linen)
    soft('Omgeslagen omslag',(.912,.213,.094),(0,.289,.656),linen,.45)
    for x in (-.226,.226):
       soft('Los hoofdkussen',(.428,.342,.185),(x,.619,.599),cream,.65,.12)
    soft('Rustige terracotta plaid',(.883,.244,.061),(0,-.712,.671),rust,.39)
 if kind=='gaming-desk':
    feet_at([(-.810,-.32),(.810,-.32),(-.810,.32),(.810,.32)],.95,.044,dark)
    box('Grafiet werkblad',(1.90,.90,.075),(0,0,.998),dark,.033)
    box('Rode voorrand',(1.80,.027,.049),(0,-.441,.992),rust,.009)
    box('Asymmetrisch ladeblok',(.359,.66,.68),(.65,.023,.47),dark,.025)
    for k in range(3):
      box('Rood ladefront',(.319,.037,.170),(.65,-.323,.26+k*.223),rust,.011)
      box('Metalen trekker',(.089,.021,.022),(.65,-.351,.26+k*.223),brass,.005)
    box('Kabelgoot',(.78,.115,.063),(-.26,.322,.903),dark,.009)
 if kind=='gaming-chair':
    # Fysieke leren kuip, rugbolsters en lage voet met vijf wielen.
    cyl('Gasveer',.065,.044,.364,(0,0,.335),brass)
    cyl('Sterkern',.103,.101,.082,(0,0,.154),dark)
    for k in range(5):
      a=k*2*math.pi/5
      x=.327*math.cos(a);y=.327*math.sin(a)
      rod((0,0,.16),(x,y,.102),.027,dark)
      ball('Rubberen wiel',(.056,.053,.064),(x,y,.064),(0,0,a),moss);feet.append((x,y,0.))
    soft('Dik leren zitvlak',(.652,.659,.189),(0,-.034,.528),moss,.47)
    back=soft('Hoge rugsteun',(.64,.243,.731),(0,.224,.941),moss,.49,.21)
    for side in (-1,1):
      x=side*.275
      soft('Rode zittingbolster',(.119,.574,.115),(x,-.041,.589),rust,.57)
      soft('Rode rugwangen',(.104,.183,.621),(x,.164,.962),rust,.60,.21)
      rod((x,.035,.525),(x,-.051,.755),.029,dark)
      soft('Armsteun',(.109,.313,.068),(x,-.092,.76),moss,.40)
    soft('Hoofdkussen',(.329,.199,.158),(0,.173,1.251),dark,.59,.19)
    soft('Lendensteun',(.321,.178,.134),(0,.083,.695),moss,.56,.15)
 if kind=='gaming-pc':
    feet_at([(-.121,-.305),(.121,-.305),(-.121,.305),(.121,.305)],.074,.042,dark)
    box('Zwarte pc-behuizing',(.390,.729,1.065),(0,0,.59),dark,.034)
    box('Smal aluminium front',(.338,.038,1.011),(0,-.376,.577),moss,.023)
    box('Getinte harde zijwand',(.024,.644,.942),(.199,.008,.592),mat('Getint venster',(.023,.037,.046),.23,.42),.012)
    for i in range(3):
      z=.262+.282*i
      o=cyl('Frontventilator',.120,.121,.023,(0,-.402,z),dark,.005);o.rotation_euler.x=math.pi/2
      line('Rood ventilatorlicht',[(.112*math.cos(j*2*math.pi/68),-.418,z+.112*math.sin(j*2*math.pi/68)) for j in range(68)],.014,glow,True)
      for k in range(6):
        a=k*math.pi/3;blade=box('Ventilatorblad',(.056,.009,.019),(.048*math.cos(a),-.418,z+.048*math.sin(a)),brass,.005,(0,a,0))
    line('Verlichte zijlijn',[(.214,-.300,.155),(.214,-.300,1.03),(.214,.291,1.03)],.009,glow)
    box('Achterrooster',(.211,.018,.58),(0,.374,.786),moss,.009)
    for i in range(8):box('Koelopeningen',(.168,.009,.014),(0,.387,.58+i*.052),brass,.002)
 if kind=='gaming-cabinet':
    feet_at([(-.78,-.31),(.78,-.31),(-.78,.31),(.78,.31)],.072,.043,dark)
    for x in (-.86,.86):
      box('Staand zijpaneel',(.092,.718,1.227),(x,0,.66),dark,.018)
      line('Rode verticale trim',[(x,-.367,.123),(x,-.367,1.230)],.015,rust)
    box('Grafiet achterplaat',(1.762,.06,1.235),(0,.321,.652),dark,.012)
    for z in (.092,.471,.876,1.285):
      box('Zwarte legplaat',(1.810,.718,.061),(0,0,z),moss,.019)
    box('Rode locker',(.659,.048,.329),(-.468,-.347,.265),rust,.014)
    for i,x in enumerate((-.52,-.092,.352)):
       box('Controller met kleuraccent',(.28,.164,.097),(x,-.074,.939),dark,.019)
       for k in range(3):ball('Knop',(.013,.013,.008),(x-.02+k*.025,-.091,.990),(0,0,0),[glow,cream,rust][k])
    box('Opslagkist',(.580,.332,.234),(.30,-.025,.617),moss,.024)
    box('Metalen sluiting',(.080,.017,.041),(.30,-.198,.639),brass,.007)
 if kind=='gaming-led':
    cyl('Zware staande voet',.164,.147,.072,(0,0,.036),dark)
    box('Donkere verticale rail',(.072,.078,1.426),(0,0,.736),dark,.022)
    box('Staande zachte rode lichtbaan',(.056,.016,1.36),(0,-.046,.737),glow,.010)
    feet=[(0,0,0)]
 if kind=='gaming-rig':
    feet_at([(-.790,-.75),(.790,-.75),(-.790,.75),(.790,.75)],.11,.048,dark)
    for x in (-.744,.744):box('Simrig chassis',(.109,1.660,.113),(x,0,.151),dark,.021)
    for y in (-.740,.741):box('Draagbalk',(1.491,.095,.123),(0,y,.141),dark,.010)
    box('Pedaalvlak',(.79,.239,.066),(0,-.622,.259),dark,.015,(.381,0,0))
    for k in range(3):box('Metallic pedaal',(.095,.126,.024),(-.245+k*.241,-.627,.298),brass,.006,(.381,0,0))
    box('Stoelsteun',(.691,.63,.227),(0,.403,.296),dark,.020)
    soft('Leren zitdeel',(.724,.622,.221),(0,.402,.446),moss,.47)
    soft('Console racestoel',(.726,.234,.703),(0,.656,.741),moss,.49,.166)
    for x in (-.275,.275):soft('Rode racestoelsteun',(.107,.246,.517),(x,.604,.736),rust,.49,.16)
    for x in (-.62,.62):rod((x,-.293,.162),(x,-.387,.777),.041,dark)
    box('Stuurarm',(1.244,.151,.093),(0,-.395,.780),dark,.021)
    box('Direct drive basis',(.229,.199,.166),(0,-.396,.874),dark,.026)
    line('Afgerond stuur',[(.164*math.cos(j*2*math.pi/64),-.264+.026*math.sin(j*2*math.pi/64),.884+.155*math.sin(j*2*math.pi/64)) for j in range(64)],.024,moss,True)
    box('Stuurspaken',(.285,.034,.030),(0,-.263,.881),brass,.008)
    box('Rode centreermarkering',(.023,.033,.027),(0,-.264,1.032),rust,.007)
 if kind=='gaming-monitors':
    for k in range(3):
      x=(k-1)*.551;tilt=(k-1)*.23
      box('Monitorvoet',(.282,.202,.036),(x,.134,.024),dark,.014)
      box('Monitorstandaard',(.061,.078,.199),(x,.179,.146),dark,.014)
      box('Schermbehuizing',(.542,.096,.337),(x,.164,.365),dark,.016,(0,0,tilt))
      box('Koelblauw scherm',(.498,.012,.291),(x,.106,.365),blue,.014,(0,0,tilt))
      line('Verlichte rode schermrand',[(x-.208,.093,.233),(x+.204,.093,.233)],.009,glow)
      for sign in (-1,1):line('Abstract pixelsymbool',[(x+sign*.007,.092,.348),(x+sign*.102,.090,.397),(x+sign*.137,.093,.441)],.012,whiteblue)
    box('Toetsenbord',(.628,.251,.041),(.0,-.245,.027),dark,.014)
    for k in range(12):
      for j in range(3):box('Lichte toetsen',(.032,.030,.013),(-.278+.05*k,-.310+j*.058,.052),rust if (j+k)%4 else brass,.003)
 if kind=='gaming-headset':
    cyl('Verzwaarde zwarte voet',.091,.086,.029,(0,0,.015),dark)
    rod((0,0,.015),(0,0,.430),.018,dark)
    line('Koptelefoonbeugel',[(.118*math.cos(j*math.pi/44),-.034,.332+.114*math.sin(j*math.pi/44)) for j in range(45)],.021,moss)
    for side in (-1,1):
      soft('Gestoffeerde rode oorschelp',(.074,.131,.142),(side*.119,-.034,.286),rust,.48)
      soft('Rubberen rand',(.023,.122,.136),(side*.155,-.034,.286),dark,.48)
    feet=[(0,0,0)]
 if kind=='gaming-rug':
    m=fabric('Donker geperst vilt',(.044,.045,.051))
    box('Afgerond geweven jute kleed',(2.86,1.90,.021),(0,0,.012),m,.010)
    for j in range(7):
      ring('Geweven concentrische draad',(0,0,.024),(1.31-j*.094,.845-j*.069),.008, cream if j%3!=0 else linen)
    ring('Rode smalle kant',(0,0,.025),(1.309,.843),.012,rust)
    for side in (-1,1):
      for j in range(32):
         y=-.82+j*.053
         line('Jutefranje',[(side*1.385,y,.014),(side*(1.465+.016*math.sin(j)),y+.012,.007)],.0038,linen)
 if kind=='gaming-wall-art':
    for i in (-1,1):
      x=i*.451
      box('Zwart frame',(.797,.086,.640),(x,.394,1.576),dark,.028)
      box('Grafiet postergrond',(.707,.016,.548),(x,.342,1.577),moss,.014)
      if i==-1:
        points=[(-.20,1.53),(-.142,1.43),(-.082,1.52),(.092,1.52),(.153,1.43),(.213,1.53),(.172,1.70),(-.162,1.70)]
        line('Rood contour van controller',[(x+dx,.326,z) for dx,z in points],.012,glow,True)
        for dx,z in ((.09,1.593),(.143,1.627),(.045,1.627),(.09,1.659)):
          ball('Knop op paneel',(.012,.006,.012),(x+dx,.326,z),(0,0,0),glow)
        line('Kruistoets',[(x-.13,.326,1.608),(x-.048,.326,1.608)],.007,glow)
        line('Kruistoets',[(x-.089,.326,1.57),(x-.089,.326,1.65)],.007,glow)
      else:
        line('Rood abstract race-embleem',[(x+dx,.326,z) for dx,z in [(-.22,1.56),(-.065,1.71),(.067,1.62),(.20,1.715),(.21,1.47),(.03,1.45),(-.08,1.53),(-.22,1.50)]],.013,glow,True)
 setup_light(s)
 for lamp in [o for o in s.objects if o.type=='LIGHT']:lamp.data.energy *= .72
 s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.31
 tar=Vector((.4,-.54,.64 if kind=='gaming-wall-art' else .43))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=5.0 if kind=='gaming-rug' else 3.65
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=outroot/kind;out.mkdir(exist_ok=True,parents=True)
 for r in range(4):
    w,d=foot if not r%2 else foot[::-1]
    root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,((4-r) if kind=='gaming-wall-art' else r)*math.pi/2);bpy.context.view_layer.update()
    contact=[]
    for f in feet:
        q=root.matrix_world@Vector(f);assert abs(q.z)<1e-6 and 0<q.x<w and 0<-q.y<d
        contact.append([q.x,-q.y])
    meta.append(dict(rotation=r,footprint=[w,d],origin=o,gameX=vx,gameY=vy,contact_points_tiles=contact))
    s.render.filepath=str(out/f'{kind}-{r}.png');bpy.ops.render.render(write_still=True)
    if r==0:bpy.ops.wm.save_as_mainfile(filepath=str(out/f'{kind}.blend'),compress=True)
 (out/'meta.json').write_text(json.dumps(meta,indent=2))
if '--' in sys.argv and len(sys.argv)>sys.argv.index('--')+1: ids=tuple(sys.argv[sys.argv.index('--')+1:])
for kind in ids:render(kind)
