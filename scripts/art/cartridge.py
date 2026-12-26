"""Original K-01 cartridge shell. Render once and apply real game labels in HTML.

blender -b --factory-startup -P scripts/art/cartridge.py -- /tmp/cart 900 72 grain
"""
import bpy
import json
import os
import sys
from math import cos, sin, pi, radians
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from studio import (
    area, back, black, box, carrot, ctx, cyl, finish, ink, inset, ivory,
    label, line, mat, objmesh, orange, output, paper, red, rgb, rim, rounded,
    scene, screw, top, width,
)

scene.render.resolution_y=int(width)
contacts=mat('Contacts','e3aa55',.25,.78)
board=mat('Board','33463a',.47,.12)
edge=mat('Edge','bcb8a7',.42,0,.44)
shell=mat('Cartridge','ebe7d7',.35,0,.47)
stamp=mat('Stamped','b3ad9c',.49)
pewter=mat('Pewter','888478',.39,0,.46)

def extrude(name, points, z, height, material, bevel=0):
    n=len(points)
    vs=[(x,y,z+e*height) for e in (0,1) for x,y in points]
    fs=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    fs+=[tuple(range(n))[::-1],tuple(range(n,2*n))]
    return finish(objmesh(name,vs,fs,material),bevel,4,True)

def plate(name,loc,w,h,r,d,material,b=.008):
    x,y,z=loc
    return extrude(name,[(x+u,y+v) for u,v in rounded(w,h,r,9)],z,d,material,b)

def frame(name,loc,w,h,r,bead,m):
    x,y,z=loc
    coords=[(x+u,y+v,z) for u,v in rounded(w,h,r,12)]
    line(name,coords+[coords[0]],bead,m,False)

# Bottom connector bay and its keyed guides.
plate('Back',(0,0,.03),3.94,3.82,.18,.236,edge,.048)
plate('Dark seam',(0,0,.262),3.925,3.8,.18,.03,pewter,.009)
box('Connector recess',(0,-1.78,.29),(3.58,.38,.054),black,.023)
box('Board',(0,-1.872,.315),(3.25,.255,.032),board,.012)
for i in range(32):
    box('Edge pin',(-1.55+i*.1,-1.893,.334),(.072,.182,.012),contacts,.005)
for s in (-1,1):
    box('Guide',(s*1.834,-1.84,.27),(.27,.33,.43),edge,.044)
    box('Keyway',(s*1.83,-1.99,.232),(.15,.035,.14),rim,.014)
    box('Undercut',(s*1.946,.06,.384),(.063,2.19,.236),back,.02)

plate('Front shell',(0,.095,.284),3.96,3.65,.18,.265,shell,.051)
plate('Top bumper',(0,1.694,.495),3.93,.473,.155,.124,ivory,.042)
for i in range(5):
    y=1.495+i*.086
    plate('Grip',(0,y,.61),3.774,.058,.028,.04,shell,.013)
plate('Make recess',(0,1.66,.58),1.744,.458,.2,.081,edge,.013)
plate('Maker',(0,1.66,.622),1.71,.404,.18,.06,shell,.017)
for i,m in enumerate([red,carrot,orange]):
    box('Mark',(-.526+i*.084,1.663,.685),(.062,.176,.006),m,.002,(0,0,-.22))
label('KNOTZ',(-.275,1.66,.685),.327,ink,rot=top,shear=.16,spacing=.922)
# Main label pocket. The glassine sticker itself is set by the web page.
plate('Border shadow',(0,.135,.546),3.508,2.398,.125,.014,pewter,.006)
plate('Border',(0,.135,.55),3.46,2.355,.119,.015,edge,.006)
plate('Label base',(0,.135,.562),3.351,2.257,.088,.009,rim,.004)
frame('Bevel',(0,.135,.548),3.55,2.437,.146,.016,ivory)
for x in (-1.86,1.86):
    for i in range(3):
        xx=x+(i-1)*.069
        plate('Grip slot',(xx,.13,.535),.037,1.82,.018,.017,inset,.006)
        plate('Grip ridge',(xx-.011,.137,.548),.024,1.8,.012,.022,shell,.006)
for s in (-1,1):
    screw(s*1.66,-1.405,.549,True,1.93)
    for i in range(3):
        plate('Guide relief',(s*1.263+i*.076,-1.397,.53),.046,.29,.023,.021,edge,.007)
plate('Thumb tab',(0,-1.407,.54),1.802,.397,.155,.013,edge,.006)
plate('Thumb tab face',(0,-1.4,.548),1.79,.36,.144,.014,ivory,.006)
extrude('Arrow',[(-.157,-1.312),(0,-1.509),(.157,-1.312)],.56,.017,carrot,.004)
label('K-01',(-.49,-1.407,.566),.141,pewter,'CENTER',rot=top,style='LiberationMono-Bold',spacing=1.15)
label('ROM',(.49,-1.407,.566),.141,pewter,'CENTER',rot=top,style='LiberationMono-Bold',spacing=1.15)

world=bpy.data.worlds.new('Overcast')
scene.world=world
world.use_nodes=True
bg=world.node_tree.nodes.get('Background')
bg.inputs['Color'].default_value=rgb('fffcf4')
bg.inputs['Strength'].default_value=.20
area('Window',(-3,4.5,7),(0,0,.3),4.32,623,'fff7eb',.62)
area('Horizon',(3.8,1,4.7),(0,0,.4),3.45,125,'ffd9a5',.34)
area('Fill',(-1,-5.3,4.7),(0,0,.15),3.55,68,'eef4ff',.79)
camdata=bpy.data.cameras.new('Cartridge')
cam=bpy.data.objects.new('Camera',camdata)
ctx.collection.objects.link(cam)
scene.camera=cam
camdata.type='ORTHO'
camdata.ortho_scale=4.184
target=Vector((0,-.043,.395))
cam.location=target+Vector((0,-2.3,9.32))
cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
ctx.view_layer.update()
def project(p):
    s=world_to_camera_view(scene,cam,Vector(p))
    return [round(s.x*100,4),round((1-s.y)*100,4)]
with open(output+'.json','w') as f:
    json.dump([project((-1.678,1.268,.571)),project((1.678,-.996,.571))],f)
bpy.ops.render.render(write_still=True)
