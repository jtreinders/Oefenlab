"""Retro-computer met goudkleurige knoppen, koraalrooster en echte zij- en achterdetails."""
import bpy,math,json,sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path
out=Path(sys.argv[sys.argv.index('--out')+1]) if '--out' in sys.argv else Path('renders')
out.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES';sc.cycles.samples=88;sc.cycles.use_denoising=False;sc.cycles.adaptive_threshold=.04
sc.render.threads_mode='FIXED';sc.render.threads=4
sc.render.film_transparent=True
res=520;sc.render.resolution_x=sc.render.resolution_y=res;sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
def mat(n,c,r=.44,m=.0,coat=.0):
    y=bpy.data.materials.new(n);y.use_nodes=True;s=y.node_tree.nodes['Principled BSDF']
    s.inputs['Base Color'].default_value=(*c,1);s.inputs['Metallic'].default_value=m;s.inputs['Roughness'].default_value=r;s.inputs['Coat Weight'].default_value=coat
    return y
teal=mat('Petrol emaille',(.008,.075,.069),.36,.10,.18)
cream=mat('Champagne emaille',(.83,.57,.30),.32,.19,.26)
lips=mat('Koraalkleurige roosterrand',(.68,.115,.044),.32,.22,.21)
gold=mat('Geborsteld messing',(.84,.55,.18),.24,.78)
dark=mat('Donker raster',(.019,.024,.021),.6,.15)
metal=mat('Componenten, verouderd metaal',(.22,.19,.14),.41,.7)
copper=mat('Zichtbare bedrading',(.43,.11,.044),.34,.66)
glass=mat('Getint venster',(.062,.043,.027),.21,.04,.16);s=glass.node_tree.nodes['Principled BSDF'];s.inputs['Transmission Weight'].default_value=.40;s.inputs['IOR'].default_value=1.44
gt=glass.node_tree; clear=gt.nodes.new('ShaderNodeBsdfTransparent')
clear.inputs['Color'].default_value=(.85,.78,.70,1)
mix=gt.nodes.new('ShaderNodeMixShader');mix.inputs[0].default_value=.73
gt.links.new(s.outputs[0],mix.inputs[1]);gt.links.new(clear.outputs[0],mix.inputs[2])
gt.links.new(mix.outputs[0],gt.nodes['Material Output'].inputs['Surface'])
root=bpy.data.objects.new('Retro-pc | pivot',None);sc.collection.objects.link(root)
parts=[]
def add(o,material):
    parts.append(o);o.parent=root;o.data.materials.append(material);return o
def box(n,d,p,material,bevel=.012):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object;o.name=n;o.scale=d
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new('Afgeronde vorm','BEVEL');b.width=bevel;b.segments=5
    for polygon in o.data.polygons:polygon.use_smooth=True
    o.modifiers.new('Vlakke vlakken','WEIGHTED_NORMAL')
    return add(o,material)
def cylinder(n,p,r,depth,material,axis='z'):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=depth,location=p);o=bpy.context.object;o.name=n
    if axis=='y':o.rotation_euler.x=math.pi/2
    b=o.modifiers.new('Afgeronde rand','BEVEL');b.width=.004;b.segments=4
    for f in o.data.polygons:f.use_smooth=True
    o.modifiers.new('Details','WEIGHTED_NORMAL')
    return add(o,material)
def cable(points):
    cr=bpy.data.curves.new('Koperen kabel','CURVE');cr.dimensions='3D';cr.bevel_depth=.012;cr.bevel_resolution=4
    sp=cr.splines.new('BEZIER');sp.bezier_points.add(len(points)-1)
    for p,co in zip(sp.bezier_points,points):
        p.co=co;p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new('Koperen kabel',cr);sc.collection.objects.link(o);add(o,copper)
# Compacte 1x1 kast. De glazen rechterwand is asymmetrisch en wordt nooit gespiegeld.
box('Dichte linkerschaal',(.117,.70,.99),(-.096,0,.573),teal,.052)
for y in (-.300,.300):
    box('Verticale afgeronde rand',(.31,.107,1.005),(0,y,.567),teal,.050)
for z in (.108,1.022):
    box('Afgerond boven- of onderpaneel',(.31,.70,.127),(0,0,z),teal,.053)
box('Donkere binnenplaat',(.026,.51,.745),(-.019,0,.570),dark,.016)
for y,z in [(-.115,.57),(.135,.74),(.10,.43)]:
    box('Component',(.064,.103,.119),(.016,y,z),metal,.009)
    for j in range(4):
        box('Koelrib in de behuizing',(.023,.126,.009),(.055,y,z+(j-1.5)*.021),gold,.003)
for y in (-.21,.22):
    cable([(.083,y,.89),(.094,y+.045,.76),(.097,y+.043,.60),(.093,y+.061,.50),(.084,y+.08,.31)])
box('Vensterrand achter',(.049,.047,.836),(.141,.280,.57),dark,.014)
box('Vensterrand voor',(.049,.047,.836),(.141,-.280,.57),dark,.014)
box('Zijruit, bruin getint',(.014,.54,.802),(.157,0,.572),glass,.006)
for z in (.22,.923):
    for y in (-.244,.244):
        box('Messing hoekdetail',(.022,.032,.032),(.166,y,z),gold,.004)
box('Crème controlepaneel',(.237,.032,.845),(0,-.353,.562),cream,.025)
for z in (.857,.702):
    cylinder('Draaiknop',(0,-.381,z),.055,.036,gold,'y')
    box('Inkeping draaiknop',(.006,.007,.033),(0,-.402,z+.012),dark,.002)
cylinder('Klein amber lampje',(0,-.378,.595),.017,.015,lips,'y')
for k in range(5):
    z=.232+k*.053
    box('Koraalvormige ventilatierand',(.177,.025,.038),(0,-.377,z),lips,.015)
    box('Donkere ventilatiesleuf',(.144,.010,.015),(0,-.391,z+.002),dark,.006)
box('Donker servicepaneel',(.231,.029,.809),(0,.353,.557),dark,.023)
for k in range(8):
    z=.56+k*.045
    box('Ventilatie achter',(.145,.013,.017),(0,.372,z),metal,.006)
for x,z,w in ((-.045,.404,.061),(.035,.404,.04),(.0,.245,.093)):
    box('Aansluitpoort', (w,.014,.042),(x,.377,z),metal,.006)
    box('Binnenkant poort',(w-.013,.012,.024),(x,.385,z),dark,.004)
feet=[]
for x in (-.099,.099):
    for y in (-.265,.265):
        cylinder('Vlak messing pootje',(x,y,.040),.036,.08,gold);feet.append((x,y,0.))
def light(p,pow,size,col):
    bpy.ops.object.light_add(type='AREA',location=p);o=bpy.context.object;o.data.energy=pow;o.data.size=size;o.data.color=col
    o.rotation_euler=(Vector((0,0,.53))-o.location).to_track_quat('-Z','Y').to_euler()
light((-3,-4.5,4.8),610,3.8,(1,.89,.76));light((3,-2,3.1),330,3.8,(.88,.96,1));light((-2,2,4),330,2.7,(1,.95,.85))
sc.world=bpy.data.worlds.new('Studio');sc.world.use_nodes=True
sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.49
tar=Vector((.5,-.5,.51)); bpy.ops.object.camera_add(location=tar+Vector((6,-6,6*math.sqrt(2)*math.tan(math.pi/6))))
cam=bpy.context.object;sc.camera=cam;cam.rotation_euler=(tar-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=2.40
bpy.context.view_layer.update()
def px(v):
    q=world_to_camera_view(sc,cam,Vector(v));return(q.x*res,(1-q.y)*res)
o=px((0,0,0)); xx=px((1,0,0)); yy=px((0,-1,0));vx=[b-a for a,b in zip(o,xx)];vy=[b-a for a,b in zip(o,yy)]
assert abs(vx[1]/vx[0]-.5)<1e-5 and abs(vy[1]/vy[0]+.5)<1e-5
data={'camera':{'type':'ORTHO','elevation':30,'azimuth':45,'scale':cam.data.ortho_scale},'views':[]}
for r in range(4):
    root.location=(.5,-.5,0);root.rotation_euler=(0,0,r*math.pi/2);bpy.context.view_layer.update()
    record={'rotation':r,'origin':o,'gameX':vx,'gameY':vy,'footprint':[1,1],'feet':[]}
    for v in feet:
        f=root.matrix_world@Vector(v);u=px(f)
        assert abs(f.z)<.00001 and 0<f.x<1 and 0<-f.y<1
        assert max(abs(u[k]-o[k]-f.x*vx[k]+f.y*vy[k]) for k in (0,1))<.001
        record['feet'].append({'xy':[f.x,-f.y],'screen':u,'z':f.z})
    for obj in parts:
        if obj.type!='MESH':continue
        ev=obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
        for v in ev.data.vertices:
            x,y,z=ev.matrix_world@v.co;assert -1e-5<=x<=1+1e-5 and -1-1e-5<=y<=1e-5 and z>=-1e-5
    data['views'].append(record)
    sc.render.filepath=str((out/f'pc-{r}.png').resolve());bpy.ops.render.render(write_still=True)
    if r==0:bpy.ops.wm.save_as_mainfile(filepath=str((out/'Retro-pc.blend').resolve()))
(out/'meta.json').write_text(json.dumps(data,indent=2))
