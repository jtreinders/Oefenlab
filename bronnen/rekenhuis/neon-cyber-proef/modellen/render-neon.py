"""Neon & Cyber, originele proefvormen met een vaste 2:1-spelcamera."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
here=Path(__file__).resolve().parent
sample=42
RES=570
ids={'bed':(1,2),'desk':(2,1),'chair':(1,1),'pc':(1,1),'cabinet':(1,1),'lamp':(1,1),'plant':(1,1),'rug':(3,2),'wall-art':(1,1)}
def render(kind,width,depth):
 s=setup();s.cycles.samples=60 if kind=='bed' else 45;s.cycles.adaptive_threshold=.044;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 dark=mat('Satin graphite',(.028,.039,.078),.34,.42,.18)
 carbon=mat('Mat indigo polymeer',(.040,.034,.093),.48,.20,.16)
 black=mat('Diepblauw metaal',(.012,.026,.057),.31,.45,.18)
 blue=mat('Pruimkleurig fluweel',(.092,.050,.149),.73)
 white=mat('Ijslila katoenen vezel',(.46,.51,.73),.76)
 frame=mat('Geanodiseerd nachtblauw',(.055,.107,.194),.32,.56,.14)
 glass=mat('Getint transparant glas',(.057,.19,.28),.19,.31,.23)
 bs=glass.node_tree.nodes['Principled BSDF'];bs.inputs['Alpha'].default_value=.31
 cyan=mat('IJsblauwe LED-inleg',(.019,.37,.77),.28)
 pink=mat('Magenta LED-inleg',(.58,.029,.45),.33)
 violet=mat('Gedempt violet licht',(.21,.045,.53),.36)
 for m,c,p in [(cyan,(.025,.42,1),2.1),(pink,(.94,.035,.43),2.0),(violet,(.33,.073,.79),1.25)]:
   bs=m.node_tree.nodes['Principled BSDF'];bs.inputs['Emission Color'].default_value=(*c,1);bs.inputs['Emission Strength'].default_value=p
 navy=mat('Polssteun donker textiel',(.019,.025,.049),.77)
 green=[mat('Plantblad '+str(i),c,.46) for i,c in enumerate([(.054,.22,.104),(.10,.36,.15),(.18,.37,.14),(.083,.30,.23)])]
 def bump(m,scale,amt):
   n=m.node_tree.nodes;l=m.node_tree.links
   tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=scale;tex.inputs['Detail'].default_value=3
   b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=amt;b.inputs['Distance'].default_value=.012
   l.new(tex.outputs['Fac'],b.inputs['Height']);l.new(b.outputs['Normal'],n['Principled BSDF'].inputs['Normal'])
 for m,scale in [(blue,148),(white,170),(navy,181),(carbon,91)]:bump(m,scale,.23)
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
 def strap(x0,x1,y,z,m):line('Dunne bies',[(x0,y,z),(x1,y,z)],.013,m)
 def screen_material():
   m=mat('Abstract blauw-magenta OLED-beeld',(.012,.046,.183),.3);n=m.node_tree.nodes;l=m.node_tree.links
   noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=4.8;noise.inputs['Detail'].default_value=5
   r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.28;r.color_ramp.elements[0].color=(.009,.030,.143,1);r.color_ramp.elements[1].position=.78;r.color_ramp.elements[1].color=(.65,.016,.43,1);q=r.color_ramp.elements.new(.49);q.color=(.041,.217,.62,1)
   l.new(noise.outputs['Fac'],r.inputs[0]);bs=n['Principled BSDF'];l.new(r.outputs[0],bs.inputs['Base Color']);l.new(r.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=.76
   return m
 def curved_display(cx,y,z,w,h,m):
   def sweep(n,d,coating,margin):
    N=46; verts=[];faces=[]
    for j in range(N+1):
     t=j/N-.5;xx=cx+(w-margin)*t;yy=y-.106*(2*t)**2+d
     verts.extend([(xx,yy,z-(h-margin)/2),(xx,yy,z+(h-margin)/2)])
    for j in range(N):a=j*2;faces.append((a,a+2,a+3,a+1))
    mesh=bpy.data.meshes.new(n);mesh.from_pydata(verts,[],faces);mesh.update()
    o=bpy.data.objects.new(n,mesh);s.collection.objects.link(o);f(o,coating)
    if d==0:mod=o.modifiers.new('Dunne schermrug','SOLIDIFY');mod.thickness=.025;mod.offset=-.5
   sweep('Gebogen doorlopende diepblauwe OLED-rug',0,dark,0)
   sweep('Doorlopend glanzend OLED-beeld',-.019,m,.03)
   rod((cx,y,.13+1.04),(cx,y,z-.06),.027,frame)
 if kind=='bed':
   for x in [-.218,.218]:
     for y in [-.68,.68]:box('Verzonken onzichtbare steun',(.157,.17,.126),(x,y,.063),black,.026);feet.append((x,y,0.))
   box('Zwevend basalt bedframe',(.928,1.886,.235),(0,0,.203),black,.094)
   box('Afgeschuinde antraciet rand',(.90,1.88,.059),(0,0,.295),frame,.062)
   line('Cyaan bezel aan voeteneinde',[(-.386,-.907,.168),(-.364,-.947,.218),(.366,-.947,.218),(.390,-.915,.169)],.014,cyan)
   for x in [-.43,.43]: line('Magenta licht onder bed',[(x,y,.112) for y in [-.76,.70]],.012,pink)
   box('Donker geweven tijk',(.817,1.73,.178),(0,-.013,.355),carbon,.071)
   box('Afgerond diep hoofddeel',(.928,.158,.64),(0,.875,.513),dark,.063)
   for x in [-.25,0,.25]:
     box('Fluwelen hoofdkussenpaneel',(.227,.10,.46),(x,.788,.553),blue,.041)
   from stoffering import install
   install(s,root,mat,blue,white,navy)
 if kind=='desk':
   legs(.785,.28,.96,black,.046)
   box('Breed afgeschuind werkblad',(1.90,.84,.105),(0,0,1.047),dark,.075)
   strap(-.81,.81,-.414,1.05,cyan)
   for x in [-.78,.78]:
    box('Geanodiseerd zijpaneel',(.277,.633,.78),(x,.012,.559),black,.043)
    for j in range(3):
     box('Vlakke fluorescerende lade',(.213,.055,.178),(x,-.317,.33+j*.212),frame,.025)
     strap(x-.054,x+.054,-.346,.345+j*.212,cyan if x>0 else violet)
   m=screen_material();curved_display(-.43,.238,1.553,.79,.51,m);curved_display(.40,.255,1.563,.78,.51,m)
   for x in [-.43,.40]:box('Afgeschuinde schermvoet',(.225,.282,.041),(x,.231,1.115),frame,.019)
   box('Geweven toetsenbordmat',(.786,.33,.019),(-.13,-.199,1.111),navy,.034)
   box('Laag mechanisch toetsenbord',(.510,.175,.038),(-.238,-.172,1.136),black,.018)
   for i in range(16):
    for j in range(5):box('Gebogen toets',(.022,.021,.012),(-.463+.029*i,-.229+.027*j,1.160),cyan if (i+j*3)%11==0 else frame,.002)
   ball('Getextureerde muis',(.058,.093,.027),(.222,-.191,1.125),(0,0,.09),carbon)
 if kind=='chair':
   cyl('Staander',.055,.046,.49,(0,0,.322),frame)
   for j in range(5):
    q=j*2*math.pi/5;x=.376*math.cos(q);y=.376*math.sin(q)
    rod((0,0,.12),(x,y,.061),.040,black)
    ball('Zwenkwiel',(.061,.039,.056),(x,y,.058),(0,0,q),navy);feet.append((x,y,0.))
   box('Gevormde slanke zitkuip',(.696,.635,.157),(0,-.038,.572),carbon,.066)
   ball('Fluwelen ingesleten zitting',(.305,.288,.099),(0,-.064,.617),(-.08,0,0),blue)
   h=box('Doorlopende cellenrug',(.490,.170,.719),(0,.22,1.007),dark,.080,(.199,0,0))
   ball('Warm gevoerd rugpaneel',(.189,.117,.273),(0,.143,.998),(.21,0,0),blue)
   box('Lila neksteun',(.249,.149,.138),(0,.254,1.328),white,.053,(.224,0,0))
   for x in (-.247,.247):
    line('Cyaan doorlopend rugstiksel',[(x*(.79+.18*math.sin(j*.14)),.178+.095*j/24,.705+.561*j/24) for j in range(25)],.009,cyan)
    rod((x*1.12,-.09,.55),(x*1.27,-.10,.81),.026,frame)
    box('Ovale polssteun',(.088,.219,.048),(x*1.27,-.111,.819),black,.024)
 if kind=='pc':
   box('Basalt computerchassis',(.614,.72,1.315),(0,0,.702),dark,.057)
   legs(.227,.282,.072,black,.034)
   box('Halfmat koelplateau',(.543,.639,.029),(0,0,1.359),black,.032)
   for i in range(7):
    box('Verzonken bovensleuf',(.389,.028,.010),(0,-.224+.073*i,1.375),navy,.006)
   strap(-.21,.21,.286,1.38,cyan)
   box('Verzonken zwarte frontplaat',(.51,.037,1.169),(0,-.368,.704),black,.033)
   for i in range(3):
    z=.37+i*.321
    line('Achterlicht ventilator',[(.154*math.cos(j*2*math.pi/48),-.398,z+.14*math.sin(j*2*math.pi/48)) for j in range(48)],.013,cyan,True)
    for j in range(8):
     t=j*math.pi/4
     box('Gebogen ventilatorblad',(.084,.019,.031),(.082*math.cos(t),-.393,z+.077*math.sin(t)),glass,.009,(0,-t,0))
    ball('Metalen naaf',(.036,.017,.041),(0,-.409,z),(0,0,0),frame)
   box('Doorkijk met schuine kabelbaan',(.024,.61,1.071),(.313,.011,.72),glass,.024)
   line('Binnenin bedrading',[(.32,-.249,.86),(.32,.213,.52),(.32,.224,.32)],.018,violet)
   for p in [(-.252,.282,.132),(.252,.282,.132)]:
    box('Kleine koelgleuf',(.10,.11,.08),p,frame,.025)
 if kind=='cabinet':
   legs(.309,.287,.086,black,.04)
   box('Geperforeerde boogkast',(.807,.729,1.509),(0,0,.82),dark,.055)
   box('Halfmat doorlopend kastblad',(.746,.648,.024),(0,0,1.576),carbon,.033)
   box('Asymmetrische boveninleg',(.563,.527,.012),(-.012,-.012,1.591),black,.029)
   line('Subtiele markering op kastblad',[(-.263,.182,1.605),(-.061,.182,1.605),(.017,.258,1.605),(.258,.258,1.605)],.006,violet)
   for j in range(3):
    box('Opbergvak met getinte fronten',(.641,.06,.403),(0,-.366,.318+.461*j),glass if j==2 else frame,.031)
    strap(-.282,.282,-.401,.169+.461*j,violet if j<2 else cyan)
    for k in range(7):
     box('Kleine metaalperforatie',(.038,.013,.027),(-.239+k*.079,-.403,.328+.461*j),black,.006)
 if kind=='lamp':
   box('Hoekig nachtkast-pedestal',(.643,.643,.397),(0,0,.202),carbon,.082);feet.append((0,0,0.))
   box('Matte cyaan lichtkubus',(.567,.562,.474),(0,0,.607),glass,.056)
   for sign in (-1,1):
    for x in (-.268,.268):
     line('Gedeelde randverlichting',[(x,sign*.256,.391),(x,sign*.256,.812)],.015,cyan if x>0 else pink)
   box('Basalt inlegdekplaat',(.570,.557,.069),(0,0,.86),black,.024)
   box('Getinte matte glasplaat',(.484,.473,.015),(0,0,.898),carbon,.021)
   line('Verzonken lichtlijn boven', [(-.189,-.163,.910),(-.075,-.163,.910),(-.042,-.13,.91),(.189,-.13,.91),(.189,.16,.91),(-.189,.16,.91),(-.189,-.163,.91)],.007,cyan)
   
 if kind=='plant':
   cyl('Glasgecoate grafietpot',.211,.288,.295,(0,0,.148),dark,.034);feet.append((0,0,0.))
   ring('Kleine lichtkraag',(0,0,.28),.267,.012,cyan)
   cyl('Donkere aarde',.263,.268,.025,(0,0,.294),navy)
   rng=Random(280)
   for i in range(14):
    a=2*math.pi*i/14+rng.uniform(-.17,.17);r=.09+.3*rng.random();z=.66+.62*rng.random()
    tip=(r*math.cos(a),r*math.sin(a),z);src=(tip[0]*.23,tip[1]*.23,.29)
    rod(src,tip,.01,green[i%4])
    obj=ball('Lang gewelfd plantblad',(.086,.042,.252),tip,(0,.6,a),green[i%4])
    obj.rotation_euler=Vector((.37*math.cos(a),.37*math.sin(a),.62)).to_track_quat('Z','Y').to_euler()
 if kind=='rug':
   box('Geweven zwartblauw circuitkleed',(2.82,1.83,.039),(0,0,.021),navy,.048)
   for sign in (-1,1):
    for j in range(6):
     t=.081*j; y=.158*j-.40
     path=[(sign*(1.28-t),-.76,.047),(sign*(1.28-t),y,.047),(sign*(.88-t),y+.21,.047),(sign*(.49-t),y+.21,.047),(sign*(.29-t),y+.424,.047)]
     line('Ingeweven circuitbaan',path,.009,cyan if j%3==0 else violet if j%2 else pink)
     p=path[-1];ring('Geborduurd aansluitpunt',p,.034,.009,pink if j%2 else violet)
   line('Fijne lichtblauwe sierzoom',[(-1.34,-.846,.046),(1.34,-.846,.046),(1.34,.846,.046),(-1.34,.846,.046)],.011,frame,True)
 if kind=='wall-art':
   for i,(x,z) in enumerate([(-.207,1.325),(.12,1.47),(-.207,1.66),(.12,1.812),(-.207,1.987)]):
    pts=[(x+.177*math.cos(i*math.pi/3),.40,z+.175*math.sin(i*math.pi/3)) for i in range(6)]
    line('Grafietdrager zeshoek',pts,.031,dark,True)
    line('Zwevende zeshoek met LED',[(a,.368,c) for a,b,c in pts],.018,[cyan,pink,pink,violet,cyan][i],True)
 setup_light(s)
 for o in s.objects:
    if o.type=='LIGHT':
     if o.location.x>0:o.data.color=(.50,.73,1.0)
     elif o.location.y>0:o.data.color=(.83,.50,1.0)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.8 if kind=='wall-art' else (5.8 if max(width,depth)>1 else 3.2)
 bpy.context.view_layer.update()
 def xy(v):
    q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=here/'out'/kind;out.mkdir(exist_ok=True,parents=True)
 for r in range(4):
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
