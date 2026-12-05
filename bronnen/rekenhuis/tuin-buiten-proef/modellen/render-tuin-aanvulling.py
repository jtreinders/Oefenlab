"""Verantwoord doorbouwen: bewaar 4C/4D, bouw de acht overige artikelen."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from random import Random
here=Path(__file__).resolve().parent
sample=42
RES=570
ids={'garden-table':(2,2),'garden-swing':(3,2),'garden-trampoline':(3,3),'garden-fountain':(2,2),'garden-shed':(3,3),'garden-light':(1,1),'garden-vegetables':(2,2),'garden-path':(1,1)}
def render(kind,width,depth):
 s=setup();s.cycles.samples=sample;s.cycles.adaptive_threshold=.055;s.render.resolution_x=s.render.resolution_y=RES
 root=bpy.data.objects.new(kind,None);s.collection.objects.link(root)
 oak=mat('Weerbestendig tuin- en cederhout',(.42,.188,.064),.51,0,.13);texture(oak,'walnoot.png')
 dark=mat('Verouderd staal',(.048,.074,.070),.52,.40)
 white=mat('Warm kalksteen',(.56,.513,.38),.65)
 deep=mat('Aarde',(.078,.039,.015),.85)
 net=mat('Antraciet springmat',(.048,.051,.054),.85)
 petrol=mat('Verweerd zeilblauw',(.054,.283,.329),.52)
 roof=mat('Mosgroene daklei',(.129,.250,.097),.62)
 yellow=mat('Warm lampglas',(.79,.49,.138),.35)
 q=yellow.node_tree.nodes['Principled BSDF'];q.inputs['Emission Color'].default_value=(.85,.45,.085,1);q.inputs['Emission Strength'].default_value=.5
 water=mat('Opaalblauw vijverwater',(.055,.315,.38),.17,.23,.25)
 green=[mat(f'Gewasblad {i}',c,.46) for i,c in enumerate([(.041,.20,.035),(.109,.324,.057),(.23,.41,.062),(.333,.482,.07)])]
 red=mat('Rode groente',(.60,.065,.028),.53)
 grass=mat('Donkergroene padvoegen',(.141,.224,.059),.89)
 rng=Random(71)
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
 if kind=='garden-table':
    for x in (-.64,.64):
      for y in (-.55,.55):box('Hardhouten poot',(.123,.123,1.001),(x,y,.5005),oak,.015);feet.append((x,y,0.))
    for j in range(7):
      box('Lat', (1.80,.214,.088),(0,-.685+.228*j,1.028),oak,.020)
    for x in (-.50,.50):
      box('Lange verbindingsrail',(.10,1.48,.093),(x,0,.890),dark,.012)
    cyl('Keramische buitenkom',.129,.151,.093,(.16,.037,1.115),white,.012)
    for j in range(5):ball('Ronde vruchten',(.032,.032,.029),(.16+.064*math.cos(j*1.4),.037+.064*math.sin(j*1.4),1.166),(0,0,j),red)
 if kind=='garden-swing':
    for x in (-1.196,1.196):
      for y in (-.719,.719):
        rod((x,y,.065),(x,0,2.185),.083,oak)
        box('Grondplaat',(.218,.194,.073),(x,y,.0365),dark,.014);feet.append((x,y,0.))
      rod((x,-.532,.798),(x,.532,.798),.052,dark)
    rod((-1.333,0,2.238),(1.333,0,2.238),.088,oak)
    for x in (-.65,.65):
      for dx in (-.225,.225):rod((x+dx,0,2.20),(x+dx,-.083,.643),.014,dark)
      box('Schommelzit',(.561,.368,.067),(x,-.087,.633),petrol,.027)
 if kind=='garden-trampoline':
    for k in range(4):
      a=(k+.5)*math.pi/2;x0=1.006*math.cos(a);y0=1.006*math.sin(a)
      cyl('Stalen veerpoot',.049,.049,.551,(x0,y0,.2755),dark);feet.append((x0,y0,0.))
    cyl('Zachte zwarte springmat',1.148,1.148,.051,(0,0,.570),net,.014)
    ring('Blauwe veiligheidsrand',(0,0,.576),1.195,.078,petrol)
    ring('Metalen veerring',(0,0,.531),1.222,.022,dark)
    for k in range(16):
      a=k*math.pi/8;rod((math.cos(a)*1.13,math.sin(a)*1.13,.561),(math.cos(a)*1.21,math.sin(a)*1.21,.565),.010,white)
 if kind=='garden-fountain':
    cyl('Lage kalkstenen voet',.712,.671,.119,(0,0,.0595),white,.024);feet=[(0,0,0)]
    cyl('Kalkstenen fonteinbasin',.668,.726,.217,(0,0,.198),white,.034)
    cyl('Watervlak',.639,.651,.036,(0,0,.302),water,.007)
    ring('Natte kalkrand',(0,0,.330),.673,.039,white)
    cyl('Gebeeldhouwde middenzuil',.159,.104,.451,(0,0,.466),white,.036)
    cyl('Oude stenen bovenkom',.152,.318,.119,(0,0,.686),white,.025)
    cyl('Spuitkop',.048,.038,.125,(0,0,.796),dark,.005)
    for k in range(7):
      a=k*2*math.pi/7
      line('Gebogen waterstraal',[(math.cos(a)*j*.039,math.sin(a)*j*.039,.831+.11*math.sin(j*math.pi/15)-.36*(j/15)**2) for j in range(17)],.010,water)
 if kind=='garden-shed':
    box('Tuinberging donkere fundering',(2.55,2.11,.110),(0,0,.055),dark,.034)
    box('Volledige houten constructie',(2.44,2.04,1.655),(0,0,.899),oak,.048);feet=[(0,0,0)]
    for x in [-1.12,-.891,-.66,-.43,-.20,.03,.26,.49,.72,.95,1.14]:
      line('Plankgroef op voorwand',[(x,-1.03,.168),(x,-1.03,1.718)],.006,deep)
    for y in [-.819,-.56,-.30,-.04,.22,.48,.74,.98]:
      line('Plankgroef op zijwand',[(1.225,y,.168),(1.225,y,1.715)],.005,deep)
    for side in (-1,1):
      box('Mosgroen afwaterend leiendak',(1.473,2.330,.125),(side*.651,0,1.785),roof,.031,(0,side*.18,0))
    box('Donker hout van deur',(.731,.049,1.224),(-.437,-1.050,.741),deep,.019)
    box('Voorlat deur',(.636,.028,1.110),(-.437,-1.082,.741),oak,.016)
    box('Deurklink',(.082,.045,.049),(-.196,-1.106,.788),dark,.005)
    box('Ivoren raamkozijn',(.667,.067,.597),(.490,-1.052,1.111),white,.023)
    box('Donkergroen raamglas',(.542,.013,.476),(.49,-1.09,1.111),water,.012)
    box('Raamstijl',(.031,.013,.492),(.49,-1.101,1.111),white,.008)
    box('Raamdorpel',(.675,.095,.075),(.49,-1.108,.818),white,.008)
 if kind=='garden-light':
    cyl('Smeedijzeren lampvoet',.181,.153,.104,(0,0,.052),dark);feet=[(0,0,0)]
    cyl('Lantaarnzuil',.043,.034,1.424,(0,0,.765),dark)
    box('Lantaarnonderstel',(.25,.25,.056),(0,0,1.474),dark,.012)
    box('Glazen lampkern',(.182,.182,.238),(0,0,1.61),yellow,.014)
    for x in (-.10,.10):
      for y in (-.10,.10):box('Lantaarnhoekstijl',(.022,.022,.253),(x,y,1.607),dark,.004)
    cyl('Lantaarnkap',.194,.036,.129,(0,0,1.780),dark,.012)
 if kind=='garden-vegetables':
    box('Aarde in de moestuinbak',(1.741,1.740,.238),(0,0,.121),deep,.025);feet=[(0,0,0)]
    for side in (-1,1):
      box('Lange houten rand',(1.88,.104,.277),(0,side*.89,.140),oak,.018)
      box('Korte houten rand',(.104,1.88,.277),(side*.89,0,.140),oak,.018)
    for j in range(12):
      x=-.59+.40*(j%4);y=-.59+.52*(j//4)
      for k in range(7):
         a=k*.89+j*1.29;x1=x+.052*math.cos(a);y1=y+.067*math.sin(a)
         ball('Moestuinblad',(.128,.047,.021),(x1,y1,.305+.032*math.sin(k)),(0,.27,a),green[(j+k)%4])
      if j%3==0:ball('Kleine rode groente',(.044,.045,.042),(x,y,.299),(0,0,0),red)
 if kind=='garden-path':
    box('Mossige ondergrond',(.987,.987,.026),(0,0,.013),grass,.009)
    for j in range(4):
      for k in range(4):
         x=-.35+.234*j;y=-.35+.234*k
         color=mat('Geleefde natuursteen',(.35+.16*rng.random(),.316+.12*rng.random(),.22+.15*rng.random()),.72)
         box('Losse tegel',(.212+rng.random()*.01,.211,.028),(x,y,.035),color,.012,(0,0,rng.uniform(-.026,.026)))
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=5.8 if max(width,depth)>1 else 3.2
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
for kind,(w,d) in ids.items():render(kind,w,d)
