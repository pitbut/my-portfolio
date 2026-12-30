"""Просмотр частей в Cycles: render(parts, out, views). part = dict(V,F,mat)"""
import bpy, numpy as np, math
from mathutils import Vector
COL = {0: (.62, .56, .45), 1: (.75, .5, .16), 2: (.32, .06, .05), 3: (.12, .09, .07), 4: (.4, .8, 1), 5: (.45, .42, .4), 6: (.2, .13, .08), 7: (.3, .18, .09)}
def mesh(name, V, F):
    m = bpy.data.meshes.new(name); f = [[int(i) for i in dict.fromkeys(q)] for q in F]; m.from_pydata([tuple(map(float, (v[0], -v[2], v[1]))) for v in V], [], [q for q in f if len(q) > 2]); m.update(); return m
def render(parts, out, views=(25,), res=500, zoom=None, samples=24, at=None):
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; mats = {}
    P = np.concatenate([p['V'] for p in parts]); h = P[:, 1].max(); n = len(views)
    for p in parts:
        k = p.get('mat', 0); me = mesh('p', p['V'], p['F'])
        if k not in mats:
            mt = bpy.data.materials.new(str(k)); mt.use_nodes = True; b = mt.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*COL[k], 1); b.inputs['Roughness'].default_value = .35 if k in (1, 5) else .7; b.inputs['Metallic'].default_value = .9 if k in (1, 5) else 0; mats[k] = mt
        me.materials.append(mats[k])
        for q in me.polygons: q.use_smooth = p.get('smooth', True)
        for i, a in enumerate(views):
            o = bpy.data.objects.new('o', me); S.collection.objects.link(o); o.rotation_euler = (0, 0, math.radians(a)); o.location = (i * (zoom or h * 1.05), 0, 0)
    z = zoom or h * 1.05; at = h / 2 if at is None else at
    cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); S.collection.objects.link(co); S.camera = co; cam.type = 'ORTHO'; cam.ortho_scale = z * n if n > 1 else z; c = Vector(((n - 1) * z / 2, 0, at)); co.location = c + Vector((0, -8, 1.2)); co.rotation_euler = (c - co.location).to_track_quat('-Z', 'Y').to_euler()
    for e, r, col in ((3.2, (.9, .2, -.7), (1, .9, .75)), (1.2, (1.1, 0, 2.4), (.6, .7, 1))):
        l = bpy.data.lights.new('l', 'SUN'); l.energy = e; l.color = col; l.angle = .1; lo = bpy.data.objects.new('l', l); S.collection.objects.link(lo); lo.rotation_euler = r
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.3, .33, .4, 1)
    S.render.engine = 'CYCLES'; S.cycles.samples = samples; S.cycles.use_denoising = False; S.view_settings.view_transform = 'AgX'; S.render.resolution_x = res * n; S.render.resolution_y = res; S.render.filepath = out; bpy.ops.render.render(write_still=True)
