import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
R=Random(32)
sample=58
RES=570
ids=('sofa','bed','chair','desk','cabinet','side-table','plant','lamp','rug','wall-art')
outroot=here/'out'
def render(kind):
 s=setup();s.cycles.samples=sample;s.cycles.adaptive_threshold=.055;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Warm geolied eiken',(.59,.325,.125),.43,0,.18)
 nodes=oak.node_tree.nodes;L=oak.node_tree.links.new;t=nodes.new('ShaderNodeTexCoordinate') if False else nodes.new('ShaderNodeTexCoord')
 mapping=nodes.new('ShaderNodeMapping');mapping.inputs['Scale'].default_value=(2,22,10)
 nz=nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.6;nz.inputs['Detail'].default_value=4;nz.inputs['Roughness'].default_value=.65
 L(t.outputs['Object'],mapping.inputs['Vector']);L(mapping.outputs[0],nz.inputs[0]); ramp=nodes.new('ShaderNodeValToRGB')
 ramp.color_ramp.elements[0].position=.16;ramp.color_ramp.elements[0].color=(.27,.125,.043,1)
 ramp.color_ramp.elements[1].position=.92;ramp.color_ramp.elements[1].color=(.68,.383,.164,1)
 L(nz.outputs['Fac'],ramp.inputs[0]);L(ramp.outputs[0],nodes['Principled BSDF'].inputs['Base Color'])
 def fabric(name,c,rough=.72):
    m=mat(name,c,rough); p=m.node_tree.nodes['Principled BSDF'];p.inputs['Sheen Weight'].default_value=.27
    n=m.node_tree.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=178;n.inputs['Detail'].default_value=2.0
    bump=m.node_tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.25;bump.inputs['Distance'].default_value=.009
    m.node_tree.links.new(n.outputs['Fac'],bump.inputs['Height']);m.node_tree.links.new(bump.outputs[0],p.inputs['Normal']);return m
 linen=fabric('Zandkleurig linnen',(.68,.53,.35)); cream=fabric('Warm ivoor',(.82,.716,.53))
 moss=fabric('Verzadigd saliegroen',(.16,.244,.079));rust=fabric('Terracotta stof',(.64,.156,.073))
 dark=mat('Donker hout',(.14,.059,.022),.54)
 clay=mat('Aardewerk',(.54,.154,.064),.51,.0,.10)
 clay2=mat('Geelbruine keramiek',(.53,.331,.13),.44,0,.20)
 brass=mat('Oud messing',(.67,.393,.123),.35,.67)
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
 foot={'sofa':(2,1),'bed':(1,2),'desk':(2,1),'cabinet':(2,1),'rug':(3,2),'wall-art':(2,1)}.get(kind,(1,1))
 feet=[]
 if kind=='sofa':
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
 if kind=='bed':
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
 if kind=='desk':
    feet_at([(-.798,-.317),(.798,-.317),(-.798,.317),(.798,.317)],1.009,.048)
    box('Eiken bureaublad',(1.9,.86,.099),(0,0,1.042),oak,.036)
    box('Bureaula',(.75,.49,.176),(0,-.154,.875),oak,.014)
    box('Messing handgreep',(.112,.029,.030),(0,-.410,.875),brass,.007)
    box('Notitieboek',(.296,.219,.031),(.29,.067,1.107),moss,.009,(0,0,.19))
    box('Vel papier',(.238,.168,.006),(.289,.048,1.125),cream,.004,(0,0,.19))
    rod((.10,.01,1.132),(.298,.001,1.132),.008,rust)
    cyl('Keramische kop',.039,.050,.088,(-.37,.133,1.137),clay)
 if kind=='chair':
    feet_at([(-.26,-.242),(.26,-.242),(-.26,.242),(.26,.242)],.454,.034)
    box('Eiken zitframe',(.644,.661,.092),(0,0,.464),oak,.04)
    soft('Groene zitting',(.615,.635,.132),(0,-.025,.548),moss,.48)
    for x in (-.244,.244):rod((x,.253,.46),(x,.304,.982),.042,oak)
    soft('Stoffen rugleuning',(.601,.172,.31),(0,.287,.887),moss,.49,.08)
 if kind=='cabinet':
    feet_at([(-.817,-.288),(.817,-.288),(-.817,.288),(.817,.288)],.097,.041)
    for x in (-.871,.871):box('Open eiken zijpaneel',(.092,.663,1.63),(x,0,.908),oak,.018)
    box('Achterwand', (1.758,.048,1.62),(0,.314,.913),dark,.015)
    for t0 in (.112,.491,.935,1.371,1.739):box('Vol eiken plank',(1.82,.665,.070),(0,0,t0),oak,.018)
    for x in (-.445,.445):
       box('Onderste opbergdeurtje',(.836,.091,.314),(x,-.317,.303),oak,.015)
       box('Messing knop',(.07,.025,.032),(x,-.369,.333),brass,.007)
    books(-.72,0,.527,7);books(.015,.016,.969,6);books(-.72,0,1.409,4)
    cyl('Keramische vaas',.102,.067,.261,(.607,.007,1.541),clay)
    pot(-.49,.017,.962,.38)
 if kind=='side-table':
    feet_at([(-.243,-.215),(.243,-.215),(-.243,.215),(.243,.215)],.402,.047)
    cyl('Rond eiken bijzetblad',.382,.391,.091,(0,0,.419),oak,.024)
    cyl('Keramiekschaal',.106,.160,.071,(0,0,.491),clay2,.018)
    for j in range(4):ball('Siersteen',(.034,.031,.023),(.056*math.cos(j*1.7),.056*math.sin(j*1.7),.551),(0,.2,j),cream)
 if kind=='plant':
    pot(0,0,.0,1.28);feet=[(0,0,0)]
 if kind=='lamp':
    cyl('Ronde lampvoet',.212,.189,.061,(0,0,.0305),oak,.013);feet=[(0,0,0)]
    cyl('Staande messing stijl',.028,.026,1.25,(0,0,.645),brass)
    shade=mat('Warme linnen kap',(.83,.63,.36),.79)
    sh=shade.node_tree.nodes['Principled BSDF'];sh.inputs['Emission Color'].default_value=(.55,.28,.09,1);sh.inputs['Emission Strength'].default_value=.31
    cyl('Linnen kap',.286,.169,.359,(0,0,1.291),shade,.012)
    for z,rr in ((1.116,.282),(1.468,.171)):
      line('Donkere kaprand',[(rr*math.cos(j*2*math.pi/88),rr*math.sin(j*2*math.pi/88),z) for j in range(88)],.008,linen,True)
 if kind=='rug':
    m=fabric('Geweven jute onderlaag',(.59,.444,.261))
    box('Afgerond geweven jute kleed',(2.86,1.90,.021),(0,0,.012),m,.010)
    for j in range(7):
      ring('Geweven concentrische draad',(0,0,.024),(1.31-j*.094,.845-j*.069),.008, cream if j%3!=0 else linen)
    ring('Groene smalle kant',(0,0,.025),(1.309,.843),.010,moss)
    for side in (-1,1):
      for j in range(32):
         y=-.82+j*.053
         line('Jutefranje',[(side*1.385,y,.014),(side*(1.465+.016*math.sin(j)),y+.012,.007)],.0038,linen)
 if kind=='wall-art':
    for i in (-1,1):
      x=i*.451
      box('Eiken kader',(.797,.086,.640),(x,.394,1.576),oak,.028)
      box('Handgeschept beige papier',(.707,.016,.548),(x,.342,1.577),cream,.014)
      line('Botanische stengel',[(x-.068,.328,1.354),(x-.046,.328,1.501),(x+.043,.328,1.638),(x+.127,.328,1.777)],.008,greens[0])
      for j in range(7):
        a=(-1)**j;z=1.401+j*.048;X=x-.043+(z-1.40)*.40+a*.041
        ball('Botanisch blad',(.079,.007,.024),(X,.326,z),(0,a*(.47+.042*j),0),greens[j%3])
 setup_light(s)
 tar=Vector((.4,-.54,.64 if kind=='wall-art' else .43))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=5.0 if kind=='rug' else 3.65
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=outroot/kind;out.mkdir(exist_ok=True,parents=True)
 for r in range(4):
    w,d=foot if not r%2 else foot[::-1]
    root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,((4-r) if kind=='wall-art' else r)*math.pi/2);bpy.context.view_layer.update()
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
