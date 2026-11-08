"""Real Cycles shadow-catcher renders from saved desk, separate from object alpha."""
import bpy, math, json, time
from pathlib import Path
P=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(P/'renders/retro-arcade-desk.blend'))
s=bpy.context.scene;s.cycles.samples=16;s.cycles.adaptive_threshold=.06
root=bpy.data.objects['DESK: rigid one-object assembly']
for o in root.children:o.visible_camera=False
bpy.ops.mesh.primitive_plane_add(size=12,location=(1,-1,-.001));floor=bpy.context.object;floor.name='Real ground shadow catcher';floor.is_shadow_catcher=True
m=bpy.data.materials.new('Neutral receiver');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.5,.5,.5,1);floor.data.materials.append(m)
times=[]
for r in range(4):
 w,d=(2,1) if r%2==0 else (1,2);root.rotation_euler.z=-r*math.pi/2;root.location=(w/2,-d/2,0)
 s.render.filepath=str(P/f'renders/shadow-{r}-1280.png');t=time.perf_counter();bpy.ops.render.render(write_still=True);times.append(time.perf_counter()-t)
(P/'measurements/shadow-runs.json').write_text(json.dumps({'seconds':times,'method':'Cycles true shadow catcher, camera-hidden rigid desk, fixed lighting/camera. No painted ellipse.'},indent=2))
