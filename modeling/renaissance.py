"""Blender model for a fictional Renaissance loggia. Run: blender -b --python modeling/renaissance.py"""
import bpy, math, os
from mathutils import Vector
from math import pi, cos, sin
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(n,c,rough=.55,metal=0):
 m=bpy.data.materials.new(n);m.use_nodes=True
 b=m.node_tree.nodes.get('Principled BSDF')
 b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
 return m
ivory=mat('Cream limestone',(.65,.47,.29))
trim=mat('Warm marble edges',(.85,.72,.52))
red=mat('Florentine terracotta',(.47,.16,.09))
ochre=mat('Ocher brick',(.62,.27,.16))
soil=mat('Umber joint',(.18,.095,.062))
gold=mat('Brass',(.65,.37,.13),.30,.63)
blue=mat('Lapis',(.047,.18,.20))
white=mat('Ivory paving',(.7,.55,.39))
brown=mat('Terracotta paving',(.32,.13,.08))
objects=[]
def add(obj,name,material):
 obj.name=name;obj.data.materials.append(material);objects.append(obj);return obj
def box(name,x,y,z,a,b,c,m,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=bpy.context.object;o.dimensions=(a,b,c)
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if bevel:
  mod=o.modifiers.new('Carved edge','BEVEL');mod.width=bevel;mod.segments=2
  o.modifiers.new('Weighted stone normals','WEIGHTED_NORMAL')
 return add(o,name,m)
def cyl(name,x,y,z,r1,r2,h,m):
 bpy.ops.mesh.primitive_cone_add(vertices=28,radius1=r1,radius2=r2,depth=h,location=(x,y,z));o=bpy.context.object
 for f in o.data.polygons:f.use_smooth=len(f.vertices)==4
 return add(o,name,m)
def stone(n,x,y,z,theta0,theta1,r0,r1,d,m):
 vx=[(x+r*cos(t),y+dy,z+r*sin(t)) for dy in [-d/2,d/2] for t,r in [(theta0,r0),(theta0,r1),(theta1,r1),(theta1,r0)]]
 mesh=bpy.data.meshes.new(n);mesh.from_pydata(vx,[],[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]);mesh.update()
 o=bpy.data.objects.new(n,mesh);bpy.context.collection.objects.link(o);return add(o,n,m)
for yi,y in enumerate([0.25,3.1,5.95,8.8]):
 for x in [-3.15,-1.05,1.05,3.15]:
  box('Square plinth',x,y,.13,.52,.55,.24,ivory,.018)
  cyl('Rounded foot',x,y,.30,.27,.24,.15,trim)
  cyl('Tapered shaft',x,y,1.38,.18,.149,2.04,ivory)
  cyl('Capital',x,y,2.39,.19,.26,.23,trim)
  box('Capital tablet',x,y,2.53,.51,.48,.10,trim,.021)
 for x in [-2.1,0,2.1]:
  for j in range(15):
   a=j*pi/15;b=(j+1)*pi/15
   stone('Masonry voussoir',x,y,2.58,a+.004,b-.004,1.00,1.19,.42,ochre if j%3 else red)
   stone('Arch bead',x,y-.242,2.58,a,b,1.005,1.045,.06,trim)
   stone('Outer arch molding',x,y-.250,2.58,a,b,1.17,1.216,.09,trim)
 box('Cornice crosspiece',0,y,3.95,6.9,.45,.17,ivory,.03)
 box('Frieze',0,y-.15,3.78,6.9,.13,.11,trim,.018)
 for x in [-2.62,-1.58,-.52,.52,1.58,2.62]:
  disk=cyl('Glazed terracotta roundel',x,y-.265,3.24,.141,.141,.08,blue)
  disk.rotation_euler.x=pi/2
  ring=cyl('Roundel surround',x,y-.216,3.24,.172,.172,.07,trim);ring.rotation_euler.x=pi/2
for x in [-3.45,3.45]:
 box('Flanking wall',x,4.5,2.0,.24,10.4,4.0,soil)
 box('Side wall dado',x,4.5,.64,.29,10.4,.13,ivory)
 for j,y in enumerate([.27,3.12,5.97,8.82]):
  box('Upper wall pier',x,y,2.1,.41,.50,3.89,ivory)
for y in [-3.5+i*.62 for i in range(23)]:
 for j in range(11):
  x=(j-5)*.62
  m=white if (int(round((y+3.5)/.62))+j)%2==0 else brown
  box('Paving tile',x,y,-.055,.61,.61,.09,m)
for i in range(3):box('Terminating stair',0,9.05+i*.47,.07+i*.08,3.7-i*.64,.55,.14+i*.14,ivory)
cyl('Central pedestal',0,9.75,.55,.37,.35,.75,trim)
for h,r in [(.24,.53),(.88,.51),(1,.37)]:cyl('Pedestal molding',0,9.75,h,r,r,.13,ivory)
# Apply bevels and batch static stones by material to limit browser draw calls.
bpy.ops.object.select_all(action='DESELECT')
for o in objects: o.select_set(True)
bpy.context.view_layer.objects.active=objects[0]
bpy.ops.object.convert(target='MESH')
batches={}
for o in list(bpy.context.scene.objects):
 if o.type=='MESH' and o.data.materials:
  batches.setdefault(o.data.materials[0].name,[]).append(o)
for k,items in batches.items():
 bpy.ops.object.select_all(action='DESELECT')
 for o in items:o.select_set(True)
 bpy.context.view_layer.objects.active=items[0]
 if len(items)>1:bpy.ops.object.join()
 bpy.context.object.name='Model / '+k
bpy.ops.export_scene.gltf(filepath=os.path.abspath('dist/models/renaissance-loggia.glb'),export_format='GLB',export_apply=True,export_animations=False)
