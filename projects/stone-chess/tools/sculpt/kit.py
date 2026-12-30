"""Инструменты скульптора: сетки, вырезы, оболочки, канты, пряди, клинки, симуляция ткани."""
import numpy as np, bpy
from scipy.spatial import cKDTree
from body import nrm, rot, frame, smooth
STONE, METAL, CLOTH, LEATHER, GLOW, MAIL, HAIR, WOOD = range(8)
PI = np.pi

def tri(F):
    F = np.asarray(F); 
    if F.shape[1] == 3: return F
    T = np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]]); return T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]
def normals(V, F):
    F = tri(F); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V)
    for i in range(3): np.add.at(N, F[:, i], n)
    return nrm(N)
def edges(F):
    F = tri(F); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); return np.unique(np.sort(e, 1), axis=0)
def lap(V, F, it=5, k=.5, lock=None):
    e = edges(F); V = V.copy(); n = np.zeros(len(V)); np.add.at(n, e[:, 0], 1); np.add.at(n, e[:, 1], 1); n = np.maximum(n, 1)[:, None]
    for _ in range(it):
        s = np.zeros_like(V); np.add.at(s, e[:, 0], V[e[:, 1]]); np.add.at(s, e[:, 1], V[e[:, 0]]); d = (s / n - V) * k
        if lock is not None: d[lock] = 0
        V += d
    return V
def weld(V, F, eps=1e-6):
    q = np.round(V / eps).astype(np.int64); _, i, inv = np.unique(q, axis=0, return_index=True, return_inverse=True); return V[i], clean(inv.reshape(-1)[tri(F)])
def clean(F): return F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
def compact(V, F, *a):
    u, inv = np.unique(F, return_inverse=True); return (V[u], inv.reshape(F.shape), *[x[u] for x in a])
def subdiv(V, F, n=1, sm=True):
    """Подразделение треугольников со сглаживанием (Loop в упрощённом виде)"""
    F = tri(F)
    for _ in range(n):
        e = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, inv = np.unique(e, axis=0, return_inverse=True); inv = inv.reshape(-1) + len(V); m = len(F); a, b, c = inv[:m], inv[m:2 * m], inv[2 * m:]
        V2 = np.concatenate([V, V[u].mean(1)]); F = np.concatenate([np.stack([F[:, 0], a, c], 1), np.stack([a, F[:, 1], b], 1), np.stack([c, b, F[:, 2]], 1), np.stack([a, b, c], 1)])
        V = lap(V2, F, 1, .35, border(F)) if sm else V2
    return V, F
def border(F):
    F = tri(F); d = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); s = np.sort(d, 1); u, inv, c = np.unique(s, axis=0, return_inverse=True, return_counts=True); return np.unique(d[c[inv.reshape(-1)] == 1])
def loops(F):
    F = tri(F); d = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); s = np.sort(d, 1); _, inv, c = np.unique(s, axis=0, return_inverse=True, return_counts=True); b = d[c[inv.reshape(-1)] == 1]; nx = {}
    for x, y in b: nx.setdefault(int(x), []).append(int(y))
    out = []
    while nx:
        st = next(iter(nx)); L = [st]; cur = st
        while cur in nx:
            y = nx[cur].pop()
            if not nx[cur]: del nx[cur]
            if y == st: break
            L.append(y); cur = y
        if len(L) > 5: out.append(L)
    return out
def clip(V, F, f, *A):
    """Оставить часть, где f>0, с ровным краем"""
    F = tri(F); V = V.copy(); f = f.copy(); A = [a.copy() for a in A]; f[np.abs(f) < 1e-7] = 1e-7; pos = f > 0; k = pos[F].sum(1); out = [F[k == 3]]; cache = {}; nV, nA = [], [[] for _ in A]; n0 = len(V)
    def cut(i, j):
        key = (min(i, j), max(i, j))
        if key not in cache:
            t = f[i] / (f[i] - f[j]); cache[key] = n0 + len(nV); nV.append(V[i] + (V[j] - V[i]) * t)
            for a, l in zip(A, nA): l.append(a[i] + (a[j] - a[i]) * t)
        return cache[key]
    new = []
    for t in F[k == 1]:
        while not pos[t[0]]: t = np.roll(t, -1)
        new.append((t[0], cut(t[0], t[1]), cut(t[0], t[2])))
    for t in F[k == 2]:
        while pos[t[0]]: t = np.roll(t, -1)
        a, b = cut(t[1], t[0]), cut(t[2], t[0]); new += [(t[1], t[2], b), (t[1], b, a)]
    if new: out.append(np.array(new))
    if nV: V = np.concatenate([V, nV]); A = [np.concatenate([a, l]) for a, l in zip(A, nA)]
    V, F, *A = compact(V, np.concatenate(out).astype(int), *A); return (V, F, *A)
def orient(V, F, c=None):
    """Нормали наружу (от центра)"""
    F = tri(F); c = V.mean(0) if c is None else c; n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); return F if (n * (V[F].mean(1) - c)).sum() > 0 else F[:, ::-1]
def shell(V, F, t):
    """Толщина внутрь"""
    F = tri(F); N = normals(V, F); n = len(V); G = [F, F[:, ::-1] + n]
    for L in loops(F):
        a = np.array(L); b = np.roll(a, -1); G += [np.stack([b, a, a + n], 1), np.stack([b, a + n, b + n], 1)]
    return np.concatenate([V, V - N * t]), np.concatenate(G)
def noise(P, f=8., seed=0, oct=3):
    r = np.random.RandomState(seed); o = np.zeros(len(P)); a = 1.
    for i in range(oct):
        for _ in range(4): d = nrm(r.normal(size=3)); o += np.sin(P @ d * f * r.uniform(.7, 1.4) + r.uniform(0, 6.3)) * a / 4
        f *= 2.1; a *= .5
    return o

# ---------- Параметрические поверхности ----------
def grid(P, cu=False, cv=False):
    n, m = P.shape[:2]; i = np.arange(n * m).reshape(n, m); a = i if not cu else np.concatenate([i, i[:1]]); a = a if not cv else np.concatenate([a, a[:, :1]], 1); q = np.stack([a[:-1, :-1], a[:-1, 1:], a[1:, 1:], a[1:, :-1]], -1).reshape(-1, 4); return P.reshape(-1, 3), tri(q)
def spline(p, n):
    p = np.asarray(p, float); t = np.linspace(0, len(p) - 1, n); i = np.clip(t.astype(int), 0, len(p) - 2); u = (t - i)[:, None]; g = lambda j: p[np.clip(j, 0, len(p) - 1)]; a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
    return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3)
def lathe(pts, n=32, sx=1, sz=1, sm=0, fn=None):
    """Тело вращения вокруг Y; pts [(r,y)]; fn(угол, y, r)->r"""
    p = spline(pts, sm) if sm else np.asarray(pts, float); a = np.linspace(0, 2 * PI, n, endpoint=False); r = np.repeat(p[None, :, 0], n, 0); y = np.repeat(p[None, :, 1], n, 0); A = np.repeat(a[:, None], len(p), 1)
    if fn: r = fn(A, y, r)
    V, F = grid(np.stack([np.sin(A) * r * sx, y, np.cos(A) * r * sz], -1), cu=True); V, F = weld(V, F); return V, orient(V, F)
def tube(path, r, n=8, flat=1., up=None, sm=0, taper=None, caps=True):
    """Труба вдоль пути; r число или массив; flat сплющивание"""
    p = spline(path, sm) if sm else np.asarray(path, float); m = len(p); r = np.broadcast_to(r, m) if np.ndim(r) < 1 or len(np.atleast_1d(r)) == m else np.interp(np.linspace(0, 1, m), np.linspace(0, 1, len(r)), r)
    d = nrm(np.gradient(p, axis=0)); u = np.array([0, 1, 0.]) if up is None else np.asarray(up, float); B = []; prev = None
    for i in range(m):
        x = np.cross(d[i], u if prev is None else prev)
        if np.linalg.norm(x) < 1e-4: x = np.cross(d[i], [1, 0, .01])
        x = nrm(x); y = np.cross(x, d[i]); prev = y; B.append((x, y))
    a = np.linspace(0, 2 * PI, n, endpoint=False); P = np.array([[p[i] + (np.cos(t) * B[i][0] + np.sin(t) * B[i][1] * flat) * r[i] for t in a] for i in range(m)]); V, F = grid(P, cv=True)
    if caps:
        k = len(V); V = np.concatenate([V, p[:1], p[-1:]]); j = np.arange(n); jj = (j + 1) % n; F = np.concatenate([F, np.stack([j, jj, np.full(n, k)], 1), np.stack([(m - 1) * n + jj, (m - 1) * n + j, np.full(n, k + 1)], 1)])
    n_ = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); vol = (V[F[:, 0]] * n_).sum(); return V, (F if vol > 0 else F[:, ::-1])
def ball(c, r, n=16, s=(1, 1, 1)):
    V, F = lathe([(np.sin(t) * r, -np.cos(t) * r) for t in np.linspace(0, PI, n // 2 + 1)], n); return V * s + c, F
def box(c, s, bev=.12):
    """Брусок со скошенными рёбрами"""
    s = np.asarray(s, float) / 2; b = min(s) * bev * 2; V = []
    for ax in range(3):
        for x in (-1, 1):
            for y in (-1, 1):
                for z in (-1, 1): p = np.array([x, y, z]) * (s - b); p[ax] += np.sign(p[ax] if p[ax] else [x, y, z][ax]) * b; V.append(p)
    from scipy.spatial import ConvexHull
    V = np.array(V); h = ConvexHull(V); F = h.simplices.copy(); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); f = (n * V[F].mean(1)).sum(1) < 0; F[f] = F[f][:, ::-1]; return V + c, F
def blade(L, R, t, n=24):
    """Клинок в плоскости XZ (длина Z), линзовидное сечение: L,R [(x,z)], толщина t(z01)"""
    l, r = spline([(x, 0, z) for x, z in L], n), spline([(x, 0, z) for x, z in R], n); P = []
    for i in range(n):
        T = t(i / (n - 1)) if callable(t) else t; c = (l[i] + r[i]) / 2; q = lambda k, y: c + (r[i] - c) * k + np.array([0, y, 0]); P.append([l[i], q(-.45, T * .8), q(-.12, T * .75), q(0, T * .55), q(.12, T * .75), q(.45, T * .8), r[i], q(.45, -T * .8), q(.12, -T * .75), q(0, -T * .55), q(-.12, -T * .75), q(-.45, -T * .8)])
    V, F = grid(np.array(P), cv=True); m = len(V); V = np.concatenate([V, V[:12].mean(0)[None], V[-12:].mean(0)[None]]); j = np.arange(12); F = np.concatenate([F, np.stack([j, (j + 1) % 12, np.full(12, m)], 1), np.stack([(j + 1) % 12 + (n - 1) * 12, j + (n - 1) * 12, np.full(12, m + 1)], 1)])
    k = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); return V, (F if (V[F[:, 0]] * k).sum() > 0 else F[:, ::-1])
def plate(pts, t, bev=.004, dome=0, res=None):
    """Пластина по контуру XY толщиной t с фаской и выпуклостью"""
    p = np.asarray(pts, float); n = len(p); c = p.mean(0); d = nrm(np.roll(p, -1, 0) - np.roll(p, 1, 0)); out = np.stack([d[:, 1], -d[:, 0]], 1)
    if ((p - c) * out).sum() < 0: out = -out
    R = [(p, 0.), (p, t - bev), (p - out * bev, t)] + [(c + (p - out * bev - c) * k, t) for k in (.8, .55, .28, .02)]; P = np.array([[(*q, z + dome * (1 - ((q - c) ** 2).sum() / (((p[i] - c) ** 2).sum() + 1e-9)) * (z > 0)) for i, q in enumerate(r)] for r, z in R]); V, F = grid(P, cv=True); m = len(V); V = np.concatenate([V, [[*c, 0]], [[*c, t + dome]]]); j = np.arange(n); jj = (j + 1) % n; F = np.concatenate([F, np.stack([j, jj, np.full(n, m)], 1), np.stack([(len(R) - 1) * n + jj, (len(R) - 1) * n + j, np.full(n, m + 1)], 1)])
    k = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); return V, (F if (V[F[:, 0]] * k).sum() > 0 else F[:, ::-1])
def join(*ms):
    V, F, n = [], [], 0
    for v, f in ms: V.append(v); F.append(tri(f) + n); n += len(v)
    return np.concatenate(V), np.concatenate(F)
def move(m, t=(0, 0, 0), R=None, s=1): V, F = m; V = V * s; V = V @ np.asarray(R).T if R is not None else V; return V + np.asarray(t, float), F
def trim(V, F, r, flat=.7, n=6, pick=None, step=None):
    """Кант вдоль всех свободных краёв"""
    o = []; N = normals(V, F)
    for L in loops(F):
        p = V[L]
        if pick is not None and not pick(p.mean(0)): continue
        q = np.concatenate([p, p[:1]]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; m = max(10, int(s[-1] / (step or r * 1.8))); t = np.linspace(0, s[-1], m, endpoint=False); q = np.stack([np.interp(t, s, q[:, i]) for i in range(3)], 1)
        for _ in range(3): q = (np.roll(q, 1, 0) + 2 * q + np.roll(q, -1, 0)) / 4
        d = nrm(np.roll(q, -1, 0) - np.roll(q, 1, 0)); nn = N[L][cKDTree(p).query(q)[1]]; b = nrm(np.cross(d, nn)); nn = np.cross(b, d); a = np.linspace(0, 2 * PI, n, endpoint=False); P = np.array([[q[i] + b[i] * np.cos(x) * r + nn[i] * np.sin(x) * r * flat for x in a] for i in range(m)]); v, f = grid(P, cu=True, cv=True); k = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); f = f if (v[f[:, 0]] * k).sum() > 0 else f[:, ::-1]; o.append((v, f))
    return join(*o) if o else (np.zeros((0, 3)), np.zeros((0, 3), int))
def lock(p0, d0, length, r, g=(0, -1, 0), wave=.15, bend=.6, seed=0, n=9, m=5, flat=.55, up=None):
    """Прядь: растёт из точки, изгибается к g, волнится и сужается"""
    rs = np.random.RandomState(abs(int(seed))); p = np.array(p0, float); d = nrm(np.array(d0, float)); g = nrm(np.array(g, float)); s = nrm(np.cross(d, g) + 1e-6); ph = rs.uniform(0, 6.3); P = [p.copy()]
    for i in range(n - 1): d = nrm(d + (g - d) * bend * 2.2 / n + s * np.cos(ph + i * 5.5 / n * 1.6) * wave); p = p + d * length / (n - 1); P.append(p.copy())
    t = np.linspace(0, 1, n); return tube(P, r * (.55 + 1.6 * t * (1 - t) + .2 * (1 - t)) * (1 - t ** 3) + r * .04, m, flat, up=up if up is not None else s)

# ---------- Blender: ткань, прореживание, воксели ----------
def to_bpy(V, F, name='o'):
    m = bpy.data.meshes.new(name); m.from_pydata(V[:, [0, 2, 1]].astype(float) * [1, -1, 1], [], np.asarray(F).tolist()); m.update(); o = bpy.data.objects.new(name, m); bpy.context.scene.collection.objects.link(o); return o
def from_bpy(o):
    g = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m = g.to_mesh(); m.calc_loop_triangles(); V = np.zeros(len(m.vertices) * 3); m.vertices.foreach_get('co', V); F = np.zeros(len(m.loop_triangles) * 3, int); m.loop_triangles.foreach_get('vertices', F); g.to_mesh_clear(); V = V.reshape(-1, 3); return np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1), F.reshape(-1, 3)
def wipe():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)
def decimate(V, F, target):
    F = tri(F)
    if len(F) <= target: return V, F
    o = to_bpy(V, F); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = target / len(F); r = from_bpy(o); wipe(); return r
def remesh(V, F, size, sm=3):
    o = to_bpy(V, F); m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = size; V, F = from_bpy(o); wipe(); return lap(V, F, sm, .5), F
def cloth(V, F, pin, bodies, frames=45, scale=4., stiff=8, thick=.006, wind=None, mass=.3, bend=.3, shrink=0):
    """Симуляция ткани: pin веса закрепления 0..1, bodies тела для столкновений. Масштаб увеличен, чтобы складки были как у ткани"""
    S = bpy.context.scene; S.frame_start = 1; S.frame_end = frames; S.gravity = (0, 0, -9.8)
    for v, f in bodies:
        o = to_bpy(v * scale, f, 'c'); o.modifiers.new('c', 'COLLISION'); o.collision.thickness_outer = thick * scale; o.collision.cloth_friction = 12
    o = to_bpy(V * scale, F, 'cloth'); vg = o.vertex_groups.new(name='p')
    for i in np.where(pin > .001)[0]: vg.add([int(i)], float(pin[i]), 'REPLACE')
    m = o.modifiers.new('k', 'CLOTH'); c = m.settings; c.vertex_group_mass = 'p'; c.quality = 6; c.mass = mass; c.tension_stiffness = c.compression_stiffness = stiff; c.shear_stiffness = stiff * .6; c.bending_stiffness = bend; c.air_damping = 1.5; c.tension_damping = c.compression_damping = 6; c.shrink_min = shrink
    m.collision_settings.distance_min = thick * scale * .6; m.collision_settings.collision_quality = 3; m.point_cache.frame_start = 1; m.point_cache.frame_end = frames
    if wind is not None:
        e = bpy.data.objects.new('w', None); S.collection.objects.link(e); bpy.context.view_layer.objects.active = e; e.select_set(True); bpy.ops.object.forcefield_toggle(); e.field.type = 'WIND'; e.field.strength = wind[3]; from mathutils import Vector; e.rotation_euler = Vector((wind[0], -wind[2], wind[1])).to_track_quat('Z', 'Y').to_euler()
    for i in range(1, frames + 1): S.frame_set(i)
    r = from_bpy(o)[0] / scale; S.frame_set(1); wipe(); return r
def ao(V, N, F, rays=40, dist=.25, seed=1):
    from mathutils.bvhtree import BVHTree
    b = BVHTree.FromPolygons(V.tolist(), tri(F).tolist()); r = np.random.RandomState(seed); D = nrm(r.normal(size=(rays, 3))); o = np.zeros(len(V))
    for i in range(len(V)):
        d = D * np.sign(D @ N[i])[:, None]; d = nrm(d + N[i] * .35); p = V[i] + N[i] * .004; h = 0.
        for q in d:
            x = b.ray_cast(p.tolist(), q.tolist(), dist)
            if x[0] is not None: h += 1 - x[3] / dist * .6
        o[i] = 1 - h / rays
    return o
