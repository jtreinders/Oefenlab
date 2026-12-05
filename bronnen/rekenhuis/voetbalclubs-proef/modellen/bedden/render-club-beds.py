"""Vier originele clubkleurbedden met dezelfde 2:1-spelprojectie als Rekenhuis."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from basis import *
from stoffering import install
from math import sin,cos,pi

CLUB={
 'groningen':dict(base_dark=(.019,.113,.048),base_light=(.055,.43,.20),eye=(.34,.66,.42),wood=(.36,.196,.093),accent=(.031,.247,.118),steel=(.093,.138,.093)),
 'heerenveen':dict(base_dark=(.018,.036,.16),base_light=(.057,.151,.510),eye=(.66,.018,.036),wood=(.50,.326,.191),accent=(.029,.110,.382),steel=(.072,.087,.150)),
 'ajax':dict(base_dark=(.22,.013,.024),base_light=(.64,.046,.078),eye=(.68,.084,.085),wood=(.53,.511,.459),accent=(.43,.040,.054),steel=(.124,.106,.093)),
 'feyenoord':dict(base_dark=(.24,.013,.024),base_light=(.61,.045,.054),eye=(.60,.045,.039),wood=(.10,.086,.073),accent=(.42,.022,.035),steel=(.061,.068,.071)),
}
RES=570

def render(club,c):
 s=setup();s.cycles.samples=52;s.cycles.adaptive_threshold=.055;s.cycles.use_denoising=False
 s.render.threads=2
 root=bpy.data.objects.new(f'Origineel clubkleurbed {club}',None);s.collection.objects.link(root)
 wood=mat('Hout met zichtbare nerf',c['wood'],.49,0,.14)
 accent=mat('Kleur van gevlochten hoofdsteun',c['accent'],.67)
 steel=mat('Satijnmetalen draagframe',c['steel'],.40,.43,.13)
 creamy=mat('Warm katoen om het matras',(.77,.74,.66),.78)
 pale=mat('Lichte randafwerking',(.66,.65,.59),.53,.18)
 def grain(m,t):
   n=m.node_tree.nodes;l=m.node_tree.links;bc=n['Principled BSDF'];tc=n.new('ShaderNodeTexCoord')
   mp=n.new('ShaderNodeVectorMath');mp.operation='MULTIPLY';mp.inputs[1].default_value=t;l.new(tc.outputs['Generated'],mp.inputs[0])
   ns=n.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=5;ns.inputs['Detail'].default_value=3;l.new(mp.outputs[0],ns.inputs['Vector'])
   r=n.new('ShaderNodeValToRGB');base=tuple(bc.inputs['Base Color'].default_value[:3]);r.color_ramp.elements[0].position=.22;r.color_ramp.elements[0].color=(*[x*.61 for x in base],1);r.color_ramp.elements[1].position=.74;r.color_ramp.elements[1].color=(*[x*1.14 for x in base],1)
   l.new(ns.outputs['Fac'],r.inputs[0]);l.new(r.outputs[0],bc.inputs['Base Color'])
   bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.21;bump.inputs['Distance'].default_value=.012;l.new(ns.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],bc.inputs['Normal'])
 grain(wood,(3.4,.28,5.6));grain(creamy,(21,23,26));grain(accent,(16,19,21))
 def put(o,m,name):
   o.name=name;o.parent=root;o.data.materials.append(m)
   for p in getattr(o.data,'polygons',[]):p.use_smooth=True
   return o
 def box(name,dim,pos,m,bevel=.014,rot=None):
   bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
   if bevel:
      b=o.modifiers.new('Ronding','BEVEL');b.width=bevel;b.segments=4;o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL')
   if rot:o.rotation_euler=rot
   return put(o,m,name)
 def cyl(name,w1,w2,h,p,m):
   bpy.ops.mesh.primitive_cone_add(vertices=40,radius1=w1,radius2=w2,depth=h,location=p);o=bpy.context.object
   b=o.modifiers.new('Lichte afronding','BEVEL');b.width=.011;b.segments=3;o.modifiers.new('Normaal','WEIGHTED_NORMAL')
   return put(o,m,name)
 def line(name,points,r,m,loop=False):
   c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
   sp=c.splines.new('POLY');sp.points.add(len(points)-1);sp.use_cyclic_u=loop
   for p,v in zip(sp.points,points):p.co=(*v,1)
   o=bpy.data.objects.new(name,c);s.collection.objects.link(o);o.parent=root;o.data.materials.append(m)
   return o
 contacts=[]
 for x in (-.338,.338):
  for y in (-.786,.786):
   if club=='groningen':cyl('Taps gedraaide essenhouten poot',.042,.059,.161,(x,y,.0805),wood)
   elif club=='heerenveen':box('Afgeronde korte poot uit eik',(.109,.13,.159),(x,y,.0795),wood,.017)
   elif club=='ajax':box('Strakke witte plintvoet',(.138,.112,.156),(x,y,.078),pale,.018)
   else:box('Zwarte korte staalvoet',(.107,.147,.165),(x,y,.0825),steel,.016)
   contacts.append((x,y,0.))
 frame=wood if club in ('groningen','heerenveen') else pale if club=='ajax' else steel
 box('Afgeronde draagbak',(.931,1.911,.196),(0,0,.218),frame,.044)
 box('Katoenen matras',(.817,1.73,.178),(0,-.013,.355),creamy,.071)
 if club=='groningen':
   for k in (-1,1):
    cyl('Dunne houten hoofdpaal',.042,.033,.801,(k*.412,.868,.587),wood)
    cyl('Zachte groene kop op de stijl',.038,.034,.081,(k*.412,.869,.999),accent)
   for j in range(10):
    xx=-.350+j*.077
    z=.86+.077*cos(xx*4)
    line('Afgeronde rij groene latten',[(xx,.865,.444),(xx,.87,.61),(xx,.873,z)],.021,accent if j%2==0 else wood)
   line('Rustig golvende bovenboog', [(x,.87,.876+.077*cos(x*4)) for x in [j*.024 for j in range(-17,18)]],.031,wood)
   line('Bleke ingelegde rand aan voet', [(-.394,-.950,.219),(.394,-.950,.219)],.010,pale)
 elif club=='heerenveen':
   box('Warmhoudende grenen hoofdplank',(.925,.138,.705),(0,.867,.615),wood,.054)
   for j in range(7):
    x=-.318+j*.105
    box('Verzonken linnen kussenstrook',(.086,.045,.491),(x,.786,.665),accent if j%2==0 else pale,.021)
   for x in (-.37,.37):line('Warme gebogen buitenzoom',[(x,.767,.413),(x,.766,.63),(x*.95,.768,.908)],.014,pale)
   line('Fijne blauwe houten voetrand',[(-.386,-.947,.215),(.386,-.947,.215)],.014,accent)
 elif club=='ajax':
   box('Licht teruggelegen modern frame',(.936,.152,.606),(0,.864,.613),pale,.068)
   box('Rode centraal gevoerde baan',(.282,.029,.527),(0,.771,.641),accent,.055)
   for x in (-.265,.265):
     box('Fluisterzachte roomwitte zijbanen',(.182,.033,.458),(x,.778,.628),creamy,.039)
   box('Geïntegreerde rood-wit-rode horizontale schaduwstrip',(.300,.017,.041),(0,-.949,.206),accent,.013)
 else:
   box('Diep antraciet rand van opstaande plank',(.932,.161,.724),(0,.862,.642),steel,.046)
   box('Geplooid rood half paneel',(.374,.039,.517),(-.20,.767,.709),accent,.034)
   box('Geplooid ivoor half paneel',(.374,.039,.517),(.20,.767,.709),creamy,.034)
   for x in (-.322,-.206,-.096,.096,.206,.322):line('Ingetogen verticaal stiksel',[(x,.741,.468),(x,.741,.902)],.005,steel if x<0 else pale)
   line('Warme messingrand in voet', [(-.407,-.949,.198),(.407,-.949,.198)],.010,pale)
 install(s,root,mat,club,c['base_dark'],c['base_light'],c['eye'])
 setup_light(s)
 tar=Vector((.45,-.54,.50))
 bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
 cam=bpy.context.object;s.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=5.8
 bpy.context.view_layer.update()
 def xy(v):
   q=world_to_camera_view(s,cam,Vector(v));return(q.x*RES,(1-q.y)*RES)
 o=xy((0,0,0));vx=[b-a for a,b in zip(o,xy((1,0,0)))];vy=[b-a for a,b in zip(o,xy((0,-1,0)))]
 assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
 meta=[];out=here/'out'/club;out.mkdir(exist_ok=True,parents=True)
 for r in range(4):
   w,d=(1,2) if not r%2 else (2,1)
   root.location=(w/2,-d/2,0);root.rotation_euler=(0,0,r*pi/2);bpy.context.view_layer.update()
   contact=[]
   for f0 in contacts:
     q=root.matrix_world@Vector(f0);assert abs(q.z)<1e-6 and 0<q.x<w and 0<-q.y<d
     contact.append([q.x,-q.y])
   meta.append(dict(rotation=r,footprint=[w,d],origin=o,gameX=vx,gameY=vy,contact_points_tiles=contact))
   s.render.filepath=str(out/f'bed-{r}.png');bpy.ops.render.render(write_still=True)
   if r==0:bpy.ops.wm.save_as_mainfile(filepath=str(out/f'{club}-bed.blend'),compress=True)
 (out/'meta.json').write_text(json.dumps(meta,indent=2))
for club,c in CLUB.items():
 if '--' not in sys.argv or club in sys.argv[sys.argv.index('--')+1:]:render(club,c)
