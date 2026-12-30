"""Одежда, доспехи, шлемы, бороды и оружие на анатомическом теле. Все размеры в долях роста."""
import os
import numpy as np
from kit import *
from body import Body, BONES, nrm, rot, frame, smooth
from scipy.spatial import cKDTree
ALL = BONES + ['wpn', 'wpnL', 'cape']
PH = os.environ.get('PH', '/tmp/ph')
_ph = {}
def poly(name):
    """Модель Poly Haven (CC0) в осях Y вверх"""
    if name not in _ph:
        import bpy
        bpy.ops.import_scene.gltf(filepath=f'{PH}/{name}/m.gltf'); bpy.context.view_layer.update(); o = []
        for x in [x for x in bpy.context.scene.objects if x.type == 'MESH']:
            v, f = from_bpy(x); M = np.array(x.matrix_world); q = np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1) @ M[:3, :3].T + M[:3, 3]; o.append((np.stack([q[:, 0], q[:, 2], -q[:, 1]], 1), f))
        wipe(); _ph[name] = weld(*join(*o), 1e-5)
    return _ph[name]

class Sculpt:
    """Человек-скульптура: s.parts = [{V,F,mat,w}], w по ALL"""
    def __init__(s, spec, H=1.):
        o = s.o = spec; fem = o.get('fem'); s.H = H; s.parts = []; s.rs = np.random.RandomState(o.get('seed', 1))
        sh = {'torso/torso-vshape-incr': .35, 'chin/chin-width-incr': .3, 'expression/units/caucasian/eyebrows-left-down': .7, 'expression/units/caucasian/eyebrows-right-down': .7} if not fem else {'nose/nose-scale-horiz-decr': .3, 'mouth/mouth-scale-horiz-decr': .1}
        sh.update(o.get('shape', {})); s.b = Body(sex=0 if fem else 1, age=o.get('age', 0), muscle=o.get('muscle', .55 if fem else 1), fat=o.get('fat', 0), height=1., head=o.get('head', 1.16), hand=o.get('hand', 1.2), shape=sh)
        b = s.b; w = o.get('w', 1)
        if w != 1: b.V[:, 0] *= w; b.V[:, 2] *= w ** .7; b.J = {k: v * [w, 1, w ** .7] for k, v in b.J.items()}; b.skeleton()
        T = b.part('helper-tights'); V, F, W, _ = T; V, Wq, F = s._sub(V, W, F); s.t = (V, F, Wq); s.tN = normals(V, F)
        B = b.part('body'); s.body = B; s.kd = cKDTree(V); s.bkd = cKDTree(B[0]); s.scale = 1.
        s.eye = b.J['l-eye'] * [0, 1, 1]; s.top = B[0][:, 1].max(); s.neck = b.P['head']
        hv = B[0][B[2][:, 2] > .9]; s.hc = np.array([0, (s.top + b.J['jaw'][1]) / 2, (hv[:, 2].max() + hv[:, 2].min()) / 2]); q = hv[hv[:, 1] > s.eye[1] + .01]; s.hr = np.array([q[:, 0].max(), s.top - s.eye[1], (q[:, 2].max() - q[:, 2].min()) / 2]); s.hz = (q[:, 2].max() + q[:, 2].min()) / 2
    def _sub(s, V, W, F):
        n = len(V); F0 = tri(F); e = np.sort(np.concatenate([F0[:, [0, 1]], F0[:, [1, 2]], F0[:, [2, 0]]]), 1); u = np.unique(e, axis=0); V2, F2 = subdiv(V, F, 1); return V2, np.concatenate([W, W[u].mean(1)]), F2
    def wt(s, V, k=6):
        d, i = s.kd.query(V, k); q = 1 / (d + .004) ** 2; return (s.t[2][i] * q[..., None]).sum(1) / q.sum(1)[:, None]
    def add(s, m, mat, w=None, **k):
        """w: None (по телу), имя кости или словарь"""
        V, F = m[0], tri(m[1])
        if len(F) == 0: return
        W = np.zeros((len(V), len(ALL)))
        if w is None: W[:, :len(BONES)] = s.wt(V)
        elif isinstance(w, str): W[:, ALL.index({'wpnR': 'wpn'}.get(w, w))] = 1
        elif isinstance(w, dict):
            for b, x in w.items(): W[:, ALL.index(b)] = x
        else: W[:, :w.shape[1]] = w
        s.parts.append(dict(V=V, F=F, mat=mat, w=W, **k))
    def put(s, bone, m, mat, **k): M = s.b.mat(bone); s.add((m[0] @ M[:3, :3].T + M[:3, 3], m[1]), mat, bone, **k)
    # координаты вдоль конечностей: 0 плечо, 1 локоть, 2 кисть
    def armT(s, V):
        o = np.zeros(len(V))
        for S, sg in (('R', -1), ('L', 1)):
            a, e, g = s.b.P['arm' + S], s.b.P['fore' + S], s.b.P['wpn' + S]; m = V[:, 0] * sg > 0; t1 = ((V - a) @ (e - a)) / ((e - a) @ (e - a)); t2 = ((V - e) @ (g - e)) / ((g - e) @ (g - e)); o[m] = np.where(t1 < 1, t1, 1 + np.maximum(t2, 0))[m]
        return o
    def aw(s, W): return W[:, 3] + W[:, 4] + W[:, 5] + W[:, 6]
    def sharpen(s, V, F, k=1.2, it=14): return V + (V - lap(V, F, it, .6)) * k

    def skin(s, hide=None):
        """Тело с резкими скульптурными формами; hide(V,w)->оставить>0"""
        V, F, W, _ = s.body; k = s.o.get('sharp', .5 if s.o.get('fem') else 1.1); V = s.sharpen(V, F, k * (1 - .75 * W[:, 2:3]) * (1 - .8 * (W[:, 4:5] + W[:, 6:7]))); F = tri(F)
        if hide is not None: V, F, W = clip(V, F, hide(V, W), W)
        s.add((V, F), STONE, np.pad(W, ((0, 0), (0, len(ALL) - W.shape[1]))), pri=1.6, under=1)
        for g in ('l', 'r'):
            c = s.b.J[g + '-eye']; e = s.b.part(f'helper-{g}-eye'); s.add((e[0], e[1]), STONE, 'head', pri=.4)
            r = (e[0].max(0) - e[0].min(0))[1] / 2; v, f = ball((0, 0, 0), r * .56, 10, (1, 1, .45)); s.add((v + c + [0, -.0002, r * .86], f), GLOW, 'head', pri=.4)
    def garment(s, f, off=.008, sm=6, t=.004, mat=CLOTH, edge=None, em=METAL, er=.004, fold=0, push=None, sharp=0, pick=None, w=None):
        V, F, W = s.t; V = s.sharpen(V, F, sharp) if sharp else V; V = lap(V, F, sm, .5) if sm else V; N = normals(V, F); V = V + N * off
        if fold: x = noise(V * [1, .45, 1], 34, 3, 2); a = s.aw(W); V = V + N * (x * fold * (.6 + a))[:, None]
        if push: V = push(V, N, W)
        V, F, W = clip(V, F, f(V, W), W); o = shell(V, F, t); s.add(o, mat, np.concatenate([W, W]) if w is None else w, under=1, cover=1)
        if edge: s.add(trim(V, F, er, pick=pick), em, w)
        return V, F, W
    # ---------- ткань ----------
    def ring(s, y, n, pad=.012):
        """Обвод бёдер и ног на высоте y"""
        V = s.t[0]; m = np.abs(V[:, 1] - y) < .02; m &= s.aw(s.t[2]) < .3; p = V[m][:, [0, 2]]; c = np.array([0, p[:, 1].mean() if len(p) else 0]); a = np.linspace(0, 2 * PI, n, endpoint=False); d = np.stack([np.sin(a), np.cos(a)], 1); return c, d, np.array([((p - c) @ x).max() for x in d]) + pad
    def skirt(s, y0, y1, flare=.05, pleat=.012, np_=11, mat=CLOTH, n=110, m=None, frames=36, slit=False, off=.012, stiff=8, edge=True, em=METAL, er=.0045, ragged=0, leg=1.):
        L = y0 - y1; m = m or max(8, int(L / .017)); P = np.zeros((n, m, 3)); a = np.linspace(0, 2 * PI, n, endpoint=False); mx = np.zeros(n)
        for j in range(m):
            t = j / (m - 1); y = y0 - L * t; c, d, r = s.ring(max(y, .06), n, off); r = np.maximum(r, mx * .985); mx = r; r = (np.roll(r, 1) + r + np.roll(r, -1)) / 3 + flare * t ** 1.2 + pleat * np.sin(a * np_ + 1.3 * np.sin(a * 2 + 1)) * smooth(0, .35, t); P[:, j] = np.stack([c[0] + d[:, 0] * r, np.full(n, y + ragged * np.sin(a * 23) * t), c[1] + d[:, 1] * r], 1)
        V, F = grid(P, cu=True); F = F[:, ::-1]; F = orient(V, F, None); pin = np.zeros(len(V)); pin.reshape(n, m)[:, 0] = 1; pin.reshape(n, m)[:, 1] = .7
        if frames: V = cloth(V, F, pin, [(s.t[0], s.t[1])], frames, stiff=stiff)
        V = lap(V, F, 1, .3); tt = np.tile(np.linspace(0, 1, m), n); W = np.zeros((len(V), len(ALL))); sd = smooth(-.05, .05, V[:, 0]); k = smooth(.0, .75, tt) * min(1, L / .16) * .9 * leg; W[:, 0] = 1 - k; W[:, 7] = k * (1 - sd); W[:, 9] = k * sd
        if L > .3: q = smooth(.5, 1, tt) * .45 * leg; W[:, 8] = W[:, 7] * q; W[:, 7] *= 1 - q; W[:, 10] = W[:, 9] * q; W[:, 9] *= 1 - q
        s.add(shell(V, F, .005) if True else (V, F), mat, np.concatenate([W, W]), pri=1.1, drape=1, under=1, cover=1)
        if edge:
            tv, tf = trim(V, F, er, pick=lambda c: c[1] < (y0 + y1) / 2)
            if len(tv): s.add((tv, tf), em, W[cKDTree(V).query(tv)[1]])
        return V, F, W
    def belt(s, y, r=.007, mat=LEATHER, buckle=True, pad=.013, h=2.4):
        c, d, q = s.ring(y, 48, pad); P = np.stack([np.stack([c[0] + d[:, 0] * (q + r * .6 * np.cos(x)), y + r * h * np.sin(x) * np.ones(48), c[1] + d[:, 1] * (q + r * .6 * np.cos(x))], 1) for x in np.linspace(0, 2 * PI, 8, endpoint=False)], 1); V, F = grid(P, cu=True, cv=True); s.add((V, orient(V, F, None)), mat, 'hips' if y < s.b.P['spine'][1] else None)
        if buckle: z = c[1] + q[0]; s.add(move(lathe([(0, .012), (.012, .012), (.022, .008), (.026, .002), (.026, -.004), (0, -.004)], 20), (0, y, z + .004), rot([1, 0, 0], PI / 2)), METAL, 'hips')
    def cape(s, L=.72, width=1., mat=CLOTH, collar=True, frames=60):
        """Плащ: закреплён дугой по плечам, спадает по спине"""
        n, m = 44, 46; A = s.b.P['armR'], s.b.P['armL']; y = A[0][1]; sx = abs(A[0][0]); P = np.zeros((n, m, 3)); V0 = s.t[0]
        for i in range(n):
            u = i / (n - 1) * 2 - 1; x = u * sx * 1.02; k = np.abs(V0[:, 0] - x) < .02; q = V0[k & (V0[:, 1] > y - .06) & (s.aw(s.t[2])[...] < .75)]; b = q[(q[:, 2] < s.neck[2] + .0 - .012 * (1 - u * u))]; yy = b[:, 1].max() if len(b) else y; top = np.array([x, yy + .026, (b[np.argmax(b[:, 1])][2] if len(b) else 0) - .012])
            for j in range(m): t = j / (m - 1); P[i, j] = top + np.array([x * .55 * width * t, -L * t * .97, -.075 * min(1, t * 7) - .05 * t - .014 * np.sin(u * 13 + .6) * min(1, t * 3)])
        V, F = grid(P); F = tri(F); nn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 2].sum(); F = F if nn < 0 else F[:, ::-1]; pin = np.zeros((n, m)); pin[:, 0] = 1; pin[:, 1] = .5
        bV = lap(s.t[0], s.t[1], 10) ; bV = bV + normals(bV, s.t[1]) * .02; col = [(bV, s.t[1])] + [(p['V'], p['F']) for p in s.parts if p.get('drape')]
        V = cloth(V, F, pin.reshape(-1), col, frames, stiff=6, bend=.15, thick=.004); V = lap(V, F, 1, .3); t = np.tile(np.linspace(0, 1, m), n); W = np.zeros((len(V), len(ALL))); k = smooth(0, .22, t); W[:, 1] = 1 - k; W[:, 13] = k
        s.add(shell(V, F, .005), mat, np.concatenate([W, W]), cape=1); tv, tf = trim(V, F, .005); s.add((tv, tf), METAL, W[cKDTree(V).query(tv)[1]], cape=1)
        if collar:
            for sg in (-1, 1): p = np.array([sg * sx * .72, y + .0, 0]); i = np.argmin(np.linalg.norm((V0 - p)[:, [0, 1]], axis=1) + (V0[:, 2] < .01) * 1.); s.add(move(lathe([(0, .012), (.011, .01), (.019, .004), (.019, -.004), (0, -.004)], 16), V0[i] + s.tN[i] * .024, frame([0, 0, 1.], [0, 1., 0]) @ rot([1, 0, 0], 0)), METAL, 'spine')
        s.capeP = np.array([0, y + .01, -.05])
    def shoes(s, mat=LEATHER, sole=False, off=.006):
        """Обувь по выпуклой оболочке стопы: гладкий сапог без пальцев; sole — сандалии"""
        from scipy.spatial import ConvexHull
        V, F, W = s.t; B = s.body[0]
        for x, b in ((-1, 'shinR'), (1, 'shinL')):
            m = (B[:, 0] * x > .005) & (B[:, 1] < (.05 if not sole else .03)); P = B[m]
            if sole: P = np.concatenate([P * [1, 0, 1] + [0, -.004, 0], P * [1, 0, 1] + [0, .008, 0]])
            c = P.mean(0) * [1, 0, 1]; P = (P - c) * [1.12, 1, 1.05] + c; h = ConvexHull(P); v, f = compact(P, h.simplices); f = orient(v, f)
            if sole: v, f = remesh(v, f, .004, 2)
            else:
                q = (B[:, 0] * x > 0) & (B[:, 1] < .11) & (B[:, 1] > .035); Q = B[q]; h2 = ConvexHull(Q[Q[:, 2] < np.percentile(Q[:, 2], 70) + .01]); v2, f2 = compact(h2.points, h2.simplices); v, f = remesh(*join((v, f), (v2, orient(v2, f2))), .006, 5); v = v + normals(v, f) * off
            v[:, 1] = np.maximum(v[:, 1], 0 if not sole else -.004); s.add((v, f), mat, b, pri=1.3, cover=1)
        if sole:
            for y0, z in ((.075, 0), (.10, 0)): s.garment(lambda V, W: np.where(V[:, 1] < .3, .0065 - np.abs(V[:, 1] - y0), -1.), off=.005, mat=mat, sm=2)
            s.garment(lambda V, W: np.where(V[:, 1] < .06, .007 - np.abs(V[:, 2] - .05), -1.), off=.005, mat=mat, sm=2)
    def trousers(s, mat=LEATHER, off=.008, fold=.004): s.garment(lambda V, W: np.minimum(np.where(V[:, 1] < s.b.P['hips'][1] + .02, .5 - s.aw(W) * 2, -1.), .8 - np.maximum(-9, s.shinT(V, W))), off=off, sm=8, fold=fold, mat=mat)
    # ---------- доспехи ----------
    def torso(s, W, V, y0, y1=None, arm=.5, neck=.0): f = np.minimum(arm - s.aw(W), V[:, 1] - y0); return np.minimum(f, (s.neck[1] - .012 + neck - V[:, 1]) + np.maximum(0, -.0) - .35 * np.maximum(0, V[:, 2] - s.neck[2]))
    def cuirass(s, style='plate'):
        waist = s.b.P['spine'][1]
        if style == 'muscle':  # античная анатомическая кираса
            s.garment(lambda V, W: s.torso(W, V, waist - .045 + 0 * V[:, 0]), off=.013, sm=1, sharp=2.6 if not s.o.get('fem') else .8, t=.006, mat=METAL, edge=True, er=.0055)
        else:
            def push(V, N, W):
                x, y = V[:, 0], V[:, 1]; k = smooth(waist - .02, waist + .1, y) * smooth(s.neck[1], s.neck[1] - .08, y) * (V[:, 2] > 0); V = V.copy(); V[:, 2] += k * (.016 * np.exp(-(x / .012) ** 2) + .012 * np.exp(-(x / .06) ** 2)); return V
            s.garment(lambda V, W: s.torso(W, V, waist + .005, arm=.42), off=.015, sm=26 if not s.o.get('fem') else 5, t=.006, mat=METAL, edge=True, er=.005, push=push)
            for i in range(3):  # фальды: подвижные пояса под кирасой
                y = waist - .002 - i * .026; c, d, r = s.ring(y - .01, 56, .016 + i * .005); P = np.stack([np.stack([d[:, 0] * (r + q[0]), np.full(56, y + q[1]), c[1] + d[:, 1] * (r + q[0])], 1) for q in ((-.004, .016), (.0, .014), (.004, -.002), (.007, -.014), (.004, -.016), (-.002, -.012))], 1); V, F = grid(P, cu=True); s.add((V, orient(V, F)), METAL, 'hips', cover=1)
    def rivets(s, pts, r=.004, mat=METAL, w=None, N=None):
        for p in pts: s.add(ball(p, r, 6), mat, w, pri=.5)
    def pauldron(s, n=4, r=.062, mat=METAL, flare=.12, big=1., crest=False, tm=METAL):
        for S, sg in (('R', -1), ('L', 1)):
            M = s.b.mat('arm' + S); c = s.b.P['arm' + S]; ax = nrm(s.b.P['fore' + S] - c); up = nrm(np.array([sg * .75, .75, 0]))
            for i in range(n):
                a0, a1 = -.15 + i * .42, .47 + i * .42; rr = r * big * (1 + .03 * (n - i)); m = 9; k = 30; P = np.zeros((k, m, 3)); d0 = nrm(np.array([-sg * .25, 1, 0])); ax2 = nrm(np.cross([0, 0, 1.], d0)) * 1.
                for a in range(k):
                    th = (a / (k - 1) * 2 - 1) * 1.75
                    for q in range(m):
                        ph = a0 + (a1 - a0) * q / (m - 1); e = nrm(np.array([sg * 1., 0, 0])); D = nrm(np.array([sg * np.sin(ph - .25), np.cos(ph - .25), 0])); T = nrm(np.array([sg * np.cos(ph - .25), -np.sin(ph - .25), 0])); L = D * np.cos(th) + np.array([0, 0, 1.]) * np.sin(th); P[a, q] = c + ax * (.012 + .0 * i) + L * rr * np.array([1, 1.02, 1.02]) + T * (.018 * np.cos(th)) * .4 + L * (.006 * (q == m - 1)) + ax * i * .010
                V, F = grid(P); F = tri(F); nn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); F = F if (nn * (V[F].mean(1) - c)).sum() > 0 else F[:, ::-1]; u = i / max(1, n - 1); W = {'arm' + S: .35 + .6 * u, 'spine': .65 - .6 * u}; s.add(shell(V, F, .005), mat, W); s.add(trim(V, F, .0032), tm, W)
    def cop(s, bone, r=.034, fan=True, mat=METAL, front=1):
        """Налокотник или наколенник; front: куда смотрит (локоть назад, колено вперёд)"""
        M = s.b.mat(bone); m = lathe([(0, r * .75), (r * .35, r * .68), (r * .75, r * .42), (r, 0), (r * 1.02, -r * .25)], 20); V, F = shell(*clip(m[0], m[1], m[0][:, 1] + r * .24), .004) if False else m; R = rot([1, 0, 0], PI / 2 * front); s.put(bone, move((V * [1, 1, 1.25], F), (0, 0, front * r * .35), R), mat)
        s.put(bone, move(tube([(r * 1.0 * np.sin(a), 0, r * 1.25 * np.cos(a)) for a in np.linspace(0, 2 * PI, 22)], .0035, 6, caps=False), (0, 0, front * r * .35), R), mat)
        if fan:
            for sg in (-1, 1): s.put(bone, move(plate([(np.cos(a) * r * .95, np.sin(a) * r * 1.0) for a in np.linspace(-1.9, 1.9, 13)], .004, .001, .004), (sg * r * .95, 0, 0), frame([0, 1, 0.], [sg, 0, -.25 * front]) @ rot([0, 0, 1], PI if sg * front < 0 else 0)), mat)
    def limb(s, sel, off, mat=METAL, sm=8, t=.004, edge=True, er=.0035, ridge=0, sides='RL'):
        """Поножи и наручи по форме ноги или руки; sel(V,W)->f"""
        def push(V, N, W):
            V = V.copy()
            if ridge:
                for S in 'RL':
                    a, k = s.b.P['shin' + S], s.b.P['foot' + S]; u = ((V - a) @ (k - a)) / ((k - a) @ (k - a)); c = a + (k - a) * u[:, None]; d = V - c; V[:, 2] += (W[:, BONES.index('shin' + S)] > .3) * (d[:, 2] > 0) * ridge * np.exp(-(d[:, 0] / .008) ** 2) * smooth(-.1, .1, u)
            return V
        return s.garment(sel, off=off, sm=sm, t=t, mat=mat, edge=edge, er=er, push=push)
    def shinT(s, V, W):
        o = np.full(len(V), -9.)
        for S, i in (('R', 8), ('L', 10)):
            a, k = s.b.P['shin' + S], s.b.P['foot' + S]; m = (V[:, 0] > 0) == (S == 'L'); o[m] = (((V - a) @ (k - a)) / ((k - a) @ (k - a)))[m]
        return o
    def greaves(s, mat=METAL, thigh=False, ridge=.006):
        s.limb(lambda V, W: np.minimum(s.shinT(V, W) - .06, .9 - s.shinT(V, W)), .008, mat, ridge=ridge)
        for S in 'RL': s.cop('shin' + S, .036, mat=mat, front=1, fan=thigh)
        if thigh:
            def f(V, W):
                u = np.zeros(len(V))
                for S, sg in (('R', -1), ('L', 1)):
                    a, k = s.b.P['leg' + S], s.b.P['shin' + S]; m = V[:, 0] * sg > 0; u[m] = (((V - a) @ (k - a)) / ((k - a) @ (k - a)))[m]
                return np.minimum(np.minimum(u - .28, .9 - u), .5 - s.aw(W) * 9)
            s.limb(f, .01, mat, sm=12)
    def bracers(s, mat=METAL, full=False, t0=1.22, t1=1.72):
        s.limb(lambda V, W: np.minimum(np.minimum(s.armT(V) - t0, t1 - s.armT(V)), s.aw(W) - .5), .007, mat, sm=5)
        if full:
            s.limb(lambda V, W: np.minimum(np.minimum(s.armT(V) - .25, .84 - s.armT(V)), s.aw(W) - .5), .008, mat, sm=8)
            for S in 'RL': s.cop('fore' + S, .031, mat=mat, front=-1)
            for S in 'RL':  # раструбы перчаток
                L = np.linalg.norm(s.b.P['wpn' + S] - s.b.P['fore' + S]); m = lathe([(.024, -.0), (.027, .012), (.036, .045), (.043, .06), (.041, .061), (.03, .03)], 24); s.put('fore' + S, move(m, (0, -L * .86, 0)), mat)
    def gauntlets(s, mat=METAL):
        """Латная кисть: металл поверх кулака"""
        V, F, W, _ = s.body; F = tri(F); f = np.where(s.aw(W) > .5, s.armT(V) - 1.7, -1.); N = normals(V, F); V2, F2, W2 = clip(V + N * .0022, F, f, W); s.add((V2, F2), mat, np.pad(W2, ((0, 0), (0, len(ALL) - W2.shape[1]))), pri=1.2)
    def boots(s, mat=LEATHER, top=.45, off=.006, feet=False):
        V, F, W, _ = s.body; F = tri(F); N = normals(lap(V, F, 6), F); u = s.shinT(V, W); f = np.where(V[:, 1] < s.b.P['shinR'][1], np.minimum(u - top, (V[:, 1] - .05) * 8), -1.); V2 = np.where(V[:, 1:2] < .05, lap(V, F, 60, .5) * [1.05, 1, 1.04] + [0, .0, .003], lap(V, F, 5, .5)) + N * off * 1.5 if not feet else V + N * off; V2[:, 1] = np.maximum(V2[:, 1], .001); q = smooth(.05, .02, V2[:, 1]) * 0; V2, F2, W2 = clip(V2, F, f, W); s.add(shell(V2, F2, .003), mat, np.tile(np.pad(W2, ((0, 0), (0, len(ALL) - W2.shape[1]))), (2, 1)), under=1); s.add(trim(V2, F2, .005, pick=lambda c: c[1] > .07), mat); s.shoes(mat, off=off)
        for p in s.parts[:1]:
            q = s.shinT(p['V'], p['w']); g = np.where(p['V'][:, 1] < s.b.P['shinR'][1], top + .05 - q, 1.); p['V'], p['F'], p['w'] = clip(p['V'], p['F'], g, p['w'])
    def pteruges(s, y, L=.13, n=26, mat=CLOTH, tip=METAL, pad=.02, r2=.035):
        c, d, r = s.ring(y - .03, n, pad)
        for row in (0, 1):
            for i in range(n):
                a = (i + row * .5) / n * 2 * PI; D = np.array([np.sin(a), 0, np.cos(a)]); R = r[i] - .006 * row; l = L * (1 - .12 * row); w = .5 * 2 * PI * R / n * .92; p0 = np.array([D[0] * R, y, c[1] + D[2] * R]); dn = nrm(np.array([D[0] * r2 / L, -1, D[2] * r2 / L])); X = nrm(np.cross([0, 1., 0], D)); Z = nrm(np.cross(X, -dn)); Z = Z if Z @ D > 0 else -Z; m = plate([(-w, 0), (-w, -l * .93), (-w * .6, -l), (w * .6, -l), (w, -l * .93), (w, 0)], .006, .002, .002); R_ = np.stack([X, -dn, Z], 1); v = m[0] @ R_.T + p0; tt = np.clip(-(m[0][:, 1]) / l, 0, 1); W = np.zeros((len(v), len(ALL))); sd = smooth(-.05, .05, v[:, 0]); k = smooth(.1, 1, tt) * .8; W[:, 0] = 1 - k; W[:, 7] = k * (1 - sd); W[:, 9] = k * sd; s.add((v, m[1]), mat if row == 0 else LEATHER, W)
                if tip is not None and row == 0: v = (move(plate([(-w * .8, 0), (-w * .8, -.012), (w * .8, -.012), (w * .8, 0)], .003, .001, .002), (0, -l * .8, .005))[0]) @ R_.T + p0; s.add((v, move(plate([(-w * .8, 0), (-w * .8, -.012), (w * .8, -.012), (w * .8, 0)], .003, .001, .002))[1]), tip, {'hips': .3, 'legL' if v[:, 0].mean() > 0 else 'legR': .7})
    # ---------- голова ----------
    def dome(s, off=.008, n=56, m=26, lo=-1.0, top=1.0, point=0, fn=None):
        """Оболочка по черепу: lo — насколько ниже глаз (в высотах купола)"""
        hx, hy, hz = s.hr + off; c = np.array([0, s.eye[1], s.hz]); P = np.zeros((n, m, 3))
        for i in range(n):
            a = i / n * 2 * PI
            for j in range(m):
                t = j / (m - 1); y = lo + (1 - lo) * t
                if y > 0: q = np.sqrt(max(0, 1 - y ** 2.3)); 
                else: q = 1 + .0 * y
                Y = y * hy * top + (point * max(0, 1 - q) ** 2 if y > 0 else 0); p = np.array([np.sin(a) * hx * q, Y, np.cos(a) * hz * q]); P[i, j] = fn(p, a, y) if fn else p
        V, F = grid(P, cu=True); V, F = weld(V, F); return V + c, orient(V, F)
    def aventail(s, L=.085, spread=1.25, mat=MAIL, open_=.62):
        """Кольчужная бармица на плечи"""
        n, m = 60, 16; hx, _, hz = s.hr + .006; P = np.zeros((n, m, 3)); y0 = s.eye[1] + .012; y1 = s.b.P['armL'][1] + .012; V0 = s.t[0]
        for i in range(n):
            a = open_ + (2 * PI - 2 * open_) * i / (n - 1)
            for j in range(m):
                t = j / (m - 1); k = smooth(.45, 1, t); r = 1 + k * spread * .55 + .02 * np.sin(a * 14) * t; aa = a + (PI - a) * 0 - (np.sign(PI - a)) * open_ * .9 * smooth(.35, .8, t) * (1 - abs(PI - a) / PI * 0) * (abs(PI - a) / (PI - open_)) ** 3; P[i, j] = [np.sin(aa) * hx * r, y0 + (y1 - y0) * t, s.hz + np.cos(aa) * hz * (1 + k * spread * .25) - .012 * k]
        V, F = grid(P); F = orient(V, F, np.array([0, y0, s.hz])); d, i = s.kd.query(V); push = np.einsum('ij,ij->i', V - V0[i], s.tN[i]); V = V + s.tN[i] * np.maximum(0, .02 - push)[:, None] * (d < .06)[:, None]; V = lap(V, F, 2, .4); k = smooth(.55, 1, np.tile(np.linspace(0, 1, m), n)); W = np.zeros((len(V), len(ALL))); W[:, 2] = 1 - k; W[:, 1] = k; s.add(shell(V, F, .005), mat, np.concatenate([W, W])); tv, tf = trim(V, F, .003); s.add((tv, tf), METAL, W[cKDTree(V).query(tv)[1]])
    def beard(s, L=.1, n=70, mat=HAIR, wave=.18, mous=True, r=.0062, side=1.):
        V, F, W, _ = s.body; J = s.b.J; N = normals(V, F); mo = J['mouth']; jaw = s.hc[1] * 0 + V[W[:, 2] > .95][:, 1].min(); chin = V[(W[:, 2] > .9) & (np.abs(V[:, 0]) < .006) & (V[:, 1] < mo[1] - .012) & (V[:, 1] > mo[1] - .05)]; cz = chin[:, 2].max(); ear = s.hr[0] * .93
        m = (W[:, 2] > .8) & (V[:, 1] < mo[1] + .012 + .12 * np.abs(V[:, 0])) & (V[:, 1] > mo[1] - .05) & (V[:, 2] > s.hz - .012) & ((np.abs(V[:, 0]) > .017) | (V[:, 1] < mo[1] - .011)) & (N[:, 1] < .5); c = np.where(m)[0]
        # равномерная выборка корней
        pick = [c[np.argmax(V[c, 2])]]; d = np.full(len(c), 9.)
        for _ in range(min(n, len(c)) - 1): d = np.minimum(d, np.linalg.norm(V[c] - V[pick[-1]], axis=1)); pick.append(c[np.argmax(d)])
        for k, i in enumerate(pick):
            x = V[i, 0]; f = np.exp(-(x / .03) ** 2); l = (L * (.35 + .65 * f) * (1 - .3 * smooth(mo[1] - .03, mo[1] + .02, V[i, 1]))) * s.rs.uniform(.85, 1.12); g = np.array([-x * 5.5 * min(1, L / .1), -1, .22 - .1 * (1 - f)]); s.add(lock(V[i] - N[i] * .003, N[i] * .9 + [0, -.5, .1], l, r * s.rs.uniform(.85, 1.25), g, wave, .8, k), mat, 'head', pri=.8)
        if mous: s.mustache(mat, .042)
    def mustache(s, mat=HAIR, L=.045, up=0, r=.0052):
        mo = s.b.J['mouth']; V = s.body[0]; f = V[(np.abs(V[:, 0]) < .004) & (np.abs(V[:, 1] - mo[1] - .01) < .006)]; z = f[:, 2].max()
        for sg in (-1, 1):
            for k in range(5): p = np.array([sg * (.002 + k * .0035), mo[1] + .0115 - k * .0008, z + .001 - k * .0012]); s.add(lock(p, [sg * .9, -.15, .35], L * (1 - .1 * k), r, [sg * .75, -.75 + up * (1.6), -.32], .1, .8, k + 40, up=[0, 0, 1]), mat, 'head', pri=.8)
    def hair(s, L=.2, n=110, mat=HAIR, wave=.2, back=True, r=.0085, top=True, line=.55):
        """Причёска прядями от темени"""
        V, F, W, _ = s.body; N = normals(V, F); e = s.eye[1]; k = (V[:, 1] - e) / s.hr[1]; z = (V[:, 2] - s.hz) / s.hr[2]; m = (W[:, 2] > .8) & (((k > line) & (z > -.2)) | ((k > .05) & (z < .15) & (np.abs(V[:, 0]) > s.hr[0] * .0)) & (z < .15)) & (k > .0) & ((np.abs(V[:, 0]) < s.hr[0] * .97) | (k > .35)); c = np.where(m)[0]; c = c if top else c[k[c] < .75]; pick = [c[0]]; d = np.full(len(c), 9.)
        for _ in range(min(n, len(c)) - 1): d = np.minimum(d, np.linalg.norm(V[c] - V[pick[-1]], axis=1)); pick.append(c[np.argmax(d)])
        cap = clip(V + N * .004, tri(F), np.where(W[:, 2] > .8, np.minimum(np.maximum(k - line + .08, np.minimum(.2 - z, k + .1)), 1), -1.)); s.add((lap(cap[0], cap[1], 2), cap[1]), mat, 'head')
        for j, i in enumerate(pick):
            if np.abs(V[i, 0]) > s.hr[0] * .8 and V[i, 2] > s.hz + .012: continue
            q = V[i] - [0, e, s.hz]; out = nrm(np.array([q[0], 0, q[2] - .04])); l = (L + (V[i, 1] - e) * 1.1) * s.rs.uniform(.85, 1.1); d0 = nrm(N[i] * .45 + np.array([q[0] * 5, .25 if q[2] > 0 else -.6, -1.2 if q[2] > 0 else -.4])); P = [V[i] + N[i] * .002]; dd = d0; nn = 11
            for a in range(nn - 1):
                fz = smooth(s.hz - .012, s.hz + .02, P[-1][2]) * (P[-1][1] > e - .01); g = nrm(np.array([q[0] * 3.5, -1 + 1.1 * fz, (-.12 if P[-1][1] > s.neck[1] + .02 else -.0) - 1.3 * fz])); dd = nrm(dd + (g - dd) * min(.7, .33 * max(1, l / .16)) + out * np.cos(j + a * 1.1) * wave * .5 + np.array([np.cos(j * 2 + a), 0, 0]) * wave * .3); p = P[-1] + dd * l / (nn - 1)
                # не проваливаться в голову и спину
                h = (p - [0, e, s.hz]) / (s.hr + .009); r_ = np.linalg.norm(h * [1, .92, 1]) if p[1] > e else np.linalg.norm(h[[0, 2]])
                if p[1] > e - .06 and r_ < 1: p = np.array([0, e, s.hz]) + (p - [0, e, s.hz]) / r_ if p[1] > e else np.array([0, p[1], s.hz]) + np.array([p[0], 0, p[2] - s.hz]) / r_
                dd_, ii = s.kd.query(p); v = (p - s.t[0][ii]) @ s.tN[ii]
                if dd_ < .05 and v < .014: p = p + s.tN[ii] * (.014 - v)
                P.append(p)
            t = np.linspace(0, 1, nn); W_ = np.zeros((nn * 5 + 2, len(ALL))); o = tube(P, r * s.rs.uniform(.8, 1.2) * (.7 + 1.2 * t * (1 - t)) * (1 - t ** 4) * smooth(-.1, .16, t) + r * .05, 5, .5, up=out); y = o[0][:, 1]; kk = smooth(s.neck[1] + .01, s.neck[1] - .06, y); W_ = np.zeros((len(y), len(ALL))); W_[:, 2] = 1 - kk; W_[:, 1] = kk; s.add(o, mat, W_, pri=.8)
    # ---------- шлемы и уборы ----------
    def cap(s, pts, n=48, mat=METAL, fn=None, sm=26, thick=None, dz=0, **k):
        """Тело вращения по овалу головы: (радиус в долях головы, высота от глаз в долях купола)"""
        hx, hy, hz = s.hr + .007; V, F = lathe(pts, n, 1, 1, sm, fn); V = V * [hx, hy, hz] + [0, s.eye[1], s.hz + dz]
        if thick: V, F = shell(V, F, thick)
        s.add((V, F), mat, 'head', **k); return V, F
    def onhead(s, a, y, k=1.):
        """Точка на обводе головы: угол, высота"""
        hx, hy, hz = s.hr + .007; return np.array([np.sin(a) * hx * k, s.eye[1] + y * hy, s.hz + np.cos(a) * hz * k])
    def band(s, y, h, k=1.03, mat=METAL, r=.004):
        s.cap([(k - .03, y - h), (k + .02, y - h), (k + .045, y - h * .6), (k + .02, y), (k + .045, y + h * .6), (k + .02, y + h), (k - .03, y + h)], mat=mat, sm=0)
    def shelom(s, spike=1., mask=True):
        s.cap([(1.02, .12), (1.05, .3), (1.02, .55), (.86, .85), (.6, 1.12), (.34, 1.4), (.16, 1.75), (.07, 2.1 * spike), (.04, 2.35 * spike), (0, 2.4 * spike)], fn=lambda a, y, r: r * (1 + .012 * np.abs(np.sin(a * 6)) * (y > .3) * (y < 1.5))); s.band(.2, .1); s.add(ball([0, s.eye[1] + 2.42 * spike * s.hr[1], s.hz], .009, 10), METAL, 'head')
        for i in range(16): s.add(ball(s.onhead(i / 16 * 2 * PI, .2, 1.07), .0042, 6), METAL, 'head', pri=.5)
        z = s.onhead(0, 0, 1.0)[2]; s.add(move(plate([(-.008, .02), (.008, .02), (.0085, -.02), (.013, -.036), (0, -.042), (-.013, -.036), (-.0085, -.02)], .006, .002, .002), (0, s.eye[1] + .0, z + .008)), METAL, 'head')
        if mask:
            for sg in (-1, 1): a = np.linspace(-.2, PI + .2, 14); s.add(tube([s.onhead(sg * (.5 + .36 * np.cos(x)), .12 - .34 * np.sin(x), 1.05) for x in a], .0045, 6, .6), METAL, 'head')
    def face(s, V):
        hx, hy, hz = s.hr; return V[:, 0] / hx, (V[:, 1] - s.eye[1]) / hy, (V[:, 2] - s.hz) / hz
    def corinth(s, crest=True, cm=CLOTH, up=False, cr=1.):
        V, F = s.dome(.012, 84, 44, lo=-1.25, fn=lambda p, a, y: p * [1 + .06 * max(0, -y - .5) * 1, 1, 1 + (.22 * max(0, -y - .55) if np.cos(a) < -.2 else .1 * max(0, -y))] )
        u, v, z = s.face(V); au = np.abs(u); eye = 1 - np.sqrt(((au - .4) / .27) ** 2 + ((v - .02 - .15 * (au - .4)) / .23) ** 2); slit = (.10 + .16 * np.maximum(0, -v - .1)) - au; slit = np.minimum(slit, .02 - v); op = np.where(z > 0, np.maximum(eye, slit), -1.); low = v + 1.2 - .55 * np.maximum(0, z) * 0 - np.where(z < -.1, .0, 0) + .35 * np.exp(-((au - .75) / .3) ** 2) * 0; V, F, _ = clip(V, F, np.minimum(-op, low), z); s.add(shell(V, F, .005), METAL, 'head', cover=1, pri=1.9); s.add(trim(V, F, .0035), METAL, 'head')
        zf = s.onhead(0, 0, 1.0)[2]; s.add(move(plate([(-.007, .03), (.007, .03), (.0065, -.01), (.0095, -.034), (0, -.04), (-.0095, -.034), (-.0065, -.01)], .006, .002, .003), (0, s.eye[1] + .004, zf + .005)), METAL, 'head')
        for sg in (-1, 1): s.add(tube([s.onhead(sg * a, .42 + .1 * np.sin((a - .1) * 2.4), 1.05) for a in np.linspace(.06, 1.2, 14)], .0042, 6, .6), METAL, 'head')
        if crest: s.crest(cm, cr)
    def crest(s, mat=CLOTH, k=1.):
        hx, hy, hz = s.hr + .012; c = np.array([0, s.eye[1], s.hz]); A = np.linspace(-.95, 2.35, 60); base = [c + [0, max(np.cos(a), -.6) * hy * 1.05 if a < 1.57 else np.cos(a) * hy * 1.0, -np.sin(a) * hz * 1.05] for a in A]; s.add(tube([b + nrm(b - c) * .006 for b in base], .008, 6), METAL, 'head')
        for j, (a, b) in enumerate(zip(A, base)):
            d = nrm(b - c); L = (.062 + .02 * np.sin((a + .95) / 3.3 * PI)) * k
            for sg in (-1, 0, 1): s.add(lock(b + [sg * .004, 0, 0], d + [sg * .16, 0, 0], L * s.rs.uniform(.93, 1.06), .0062, d + np.array([0, -.25, -.55]), .05, .5, j * 3 + sg, 7, 4, .8), mat, 'head', pri=.7)
    def bucket(s, plume=False):
        def fn(a, y, r): return r * (1 + .05 * np.maximum(0, np.cos(a)) ** 6)
        V, F = lathe([(1.0, -1.3), (1.06, -1.1), (1.09, -.4), (1.1, .1), (1.06, .6), (1.0, .98), (.93, 1.06), (.6, 1.15), (0, 1.18)], 96, sm=60, fn=fn); hx, hy, hz = s.hr + .008; u, v, z = V[:, 0], V[:, 1], V[:, 2]; cut = np.where(z > 0, np.minimum(np.minimum(np.abs(u) - .09, .82 - np.abs(u)), .085 - np.abs(v - .06)), -1.); V = V * [hx, hy, hz] + [0, s.eye[1], s.hz]; V, F, _ = clip(V, F, -cut, z); s.add(shell(V, F, .005), METAL, 'head', cover=1); s.add(trim(V, F, .003), METAL, 'head'); V, F = s.dome(.001, 40, 14, lo=-.5); s.add((V, F), LEATHER, 'head')
        f = lambda a, y: s.onhead(a, y, (1.1 if y > -.4 else 1.08) * (1 + .05 * max(0, np.cos(a)) ** 6) + .015)
        s.add(tube([f(0, y) for y in np.linspace(1.0, -1.25, 12)], .008, 6, .4), METAL, 'head')
        for y in (.24, -.1): s.add(tube([f(a, y) for a in np.linspace(-1.5, 1.5, 24)], .0055, 6, .5), METAL, 'head')
        for sg in (-1, 1):
            for i in range(4):
                for j in range(3): s.add(ball(f(sg * (.28 + i * .17), -.45 - j * .22), .0032, 6), LEATHER, 'head', pri=.4)
        for a in np.linspace(0, 2 * PI, 14, endpoint=False): s.add(ball(f(a, .8) * [1, 1, 1], .0038, 6), METAL, 'head', pri=.4)
        if plume:
            c = np.array([0, s.eye[1] + 1.17 * s.hr[1], s.hz]); s.add(tube([c, c + [0, .02, 0]], [.01, .006], 8), METAL, 'head')
            for j in range(46): a = j * 2.4; s.add(lock(c + [0, .015, 0], [np.cos(a) * .35, 1, np.sin(a) * .35 + .1], s.rs.uniform(.1, .17), .0075, [np.cos(a) * .3, -1, -.95 + np.sin(a) * .2], .08, .75, j, 9, 4, .7), CLOTH, 'head', pri=.6)
    def kettle(s): s.cap([(.98, .3), (1.55, .1), (1.72, -.02), (1.74, .02), (1.5, .24), (1.1, .5), (1.04, .75), (.85, 1.12), (.45, 1.36), (0, 1.42)], sm=50); s.cap([(1.75, -.03), (1.79, .0), (1.75, .04)], sm=0); s.add(tube([s.onhead(0, y, k) for y, k in ((.52, 1.1), (.9, 1.02), (1.25, .7), (1.44, 0))] + [s.onhead(PI, y, k) for y, k in ((1.25, .7), (.9, 1.02), (.52, 1.1))], .006, 6, .7, sm=24), METAL, 'head'); [s.add(ball(s.onhead(a, .55, 1.12), .0045, 6), METAL, 'head', pri=.4) for a in np.linspace(0, 2 * PI, 14, endpoint=False)]
    def turban(s, plume=True, big=1.):
        s.cap([(1.0, .25), (1.1, .5), (1.02, .95), (.7, 1.35), (.3, 1.55), (0, 1.6)], mat=CLOTH)
        for i in range(17):
            t = i / 16; y = .34 + .95 * t; k = (1.13 + .2 * np.sin(PI * min(1, t * 1.25 + .1))) * (1 - .62 * t ** 2.2); tl = .26 * (1 if i % 2 else -1) * (1 - t * .3); s.add(tube([s.onhead(a, y + tl * np.sin(a + (.5 if i % 2 else -.5)) + .16 * np.cos(a), k * (1 + .02 * np.sin(a * 5 + i))) for a in np.linspace(0, 2 * PI, 40)], .0135 * big * (1 - .25 * t), 7, .75, up=[0, 1, 0], caps=False), CLOTH, 'head')
        f = s.onhead(0, .78, 1.42); s.add(move(plate([(np.sin(a) * .013 * (1 + .25 * np.cos(4 * a)), np.cos(a) * .017 * (1 + .25 * np.cos(4 * a))) for a in np.linspace(0, 2 * PI, 32, endpoint=False)], .006, .002, .004), f), METAL, 'head'); s.add(ball(f + [0, 0, .009], .007, 10, (1, 1, 1)), GLOW, 'head') if 0 else s.add(move(ball((0, 0, 0), .0068, 10), f + [0, 0, .01]), GLOW, 'head')
        if plume:
            for j in range(18): a = (j - 8.5) * .05; s.add(lock(f + [0, .012, 0], [a, 1, -.1], .105 * (1 - abs(a) * .8), .006, [a * 1.6, -.1, -1], .02, .35, j, 9, 4, .5), HAIR if 0 else METAL, 'head', pri=.6)
        for j in range(7): s.add(lock(s.onhead(PI + (j - 3) * .09, .55, 1.15), [0, -.3, -1], .15, .012, [0, -1, -.1], .08, .8, j, 10, 5, .5), CLOTH, 'head', pri=.8)
    def crown(s, n=8, h=.55, y=.62, k=1.05, arches=False):
        s.cap([(k - .02, y - .2), (k + .05, y - .2), (k + .07, y - .1), (k + .04, y), (k + .07, y + .1), (k + .05, y + .16), (k - .02, y + .16)], sm=0)
        fl = [(0, 1), (.13, .82), (.1, .66), (.3, .72), (.36, .56), (.24, .46), (.1, .5), (.13, .2), (.26, 0)]; pts = [(x, q) for x, q in fl] + [(-x, q) for x, q in fl[::-1][:-1]]; H_ = s.hr[1] * h * 1.25
        for i in range(n):
            a = i / n * 2 * PI; big = i % 2 == 0; q = 1 if big else .62; p = s.onhead(a, y + .1, k + .04); s.add(move(plate([(x * H_ * .9 * q, v * H_ * q) for x, v in pts], .0045, .0015, .002), p, frame([np.sin(a) * .16, 1, np.cos(a) * .16], [np.sin(a), 0, np.cos(a)])), METAL, 'head', pri=2.2, big=1); s.add(ball(s.onhead(a, y, k + .1), .0062, 8), GLOW if big else METAL, 'head', pri=.6)
    def mitre(s):
        hx, hy, hz = s.hr + .008; pts = [(-1.02, 0), (1.02, 0), (1.12, .6), (1.1, 1.05), (.72, 1.75), (0, 2.45), (-.72, 1.75), (-1.1, 1.05), (-1.12, .6)]; P = spline([(x, y, 0) for x, y in pts + pts[:1]], 60)[:-1, :2]
        for sg in (1, -1):
            m = plate(P * [hx, hy], .006, .002, .0); V, F = m; V = V.copy(); z = V[:, 2].copy(); V[:, 2] = np.sqrt(np.maximum(0, 1 - (V[:, 0] / hx / 1.14) ** 2)) * hz * (1.02 - .12 * V[:, 1] / hy / 2.4 * 2) + z; R = np.diag([sg, 1, sg]); s.add((V @ R + [0, s.eye[1] + .3 * hy, s.hz], F), CLOTH, 'head')
            for path in ([(0, .2), (0, 2.3)], [(-.6, 1.05), (.6, 1.05)]): q = np.array([[a * (1 - t) + b * t for a, b in zip(*path)] for t in np.linspace(0, 1, 14)]); z = np.sqrt(np.maximum(0, 1 - (q[:, 0] / 1.14) ** 2)) * hz * (1.02 - .1 * q[:, 1]) + .008; s.add(tube(np.stack([q[:, 0] * hx, q[:, 1] * hy, z], 1) @ R + [0, s.eye[1] + .3 * hy, s.hz], .0075, 6, .5, up=[0, 0, 1]), METAL, 'head')
            E = P * [hx, hy]; z = np.sqrt(np.maximum(0, 1 - (E[:, 0] / hx / 1.14) ** 2)) * hz * (1.02 - .1 * E[:, 1] / hy) + .003; s.add(tube(np.stack([E[:, 0], E[:, 1], z], 1) @ R + [0, s.eye[1] + .3 * hy, s.hz], .0045, 6, caps=False), METAL, 'head')
            s.add(ball(np.array([0, 1.05 * hy, (hz * .93 + .012)]) @ R + [0, s.eye[1] + .3 * hy, s.hz], .009, 10), GLOW, 'head') if sg > 0 else None
        s.cap([(.9, .3), (.95, .8), (.8, 1.4), (0, 1.5)], mat=LEATHER); s.band(.36, .13)
        for sg in (-1, 1): s.add(tube([s.onhead(PI + sg * .5, .3, 1.05), s.onhead(PI + sg * .5, -.6, 1.2), [sg * .035, s.neck[1] - .06, s.hz - .08]], .011, 6, .3, up=[0, 0, 1], sm=12), CLOTH, 'head')
    def hood(s, deep=1., mat=CLOTH, drape=True, peak=1.):
        def fn(p, a, y): q = np.cos(a); k = 1.12 + .1 * max(0, -y) + .03 * np.sin(a * 7 + y * 4) * (y < .5); return np.array([p[0] * k, p[1] * 1.1 + (.35 * peak * s.hr[1] * max(0, y) ** 3 if 1 else 0), p[2] * k - .02 * peak * max(0, y) ** 3 + (.012 * deep if q > 0 else 0)])
        V, F = s.dome(.014, 72, 36, lo=-1.5, fn=fn); u, v, z = s.face(V); op = 1 - np.sqrt((u / .86) ** 2 + ((v + .35) / 1.12) ** 2); V, F, _ = clip(V, F, np.where(z > 0, -op, 1.), z); s.add(shell(V, F, .007), mat, 'head', cover=1); s.add(trim(V, F, .005, pick=lambda c: c[2] > s.hz), METAL, 'head')
        def push(V, N, W): t = smooth(s.neck[1] + .03, s.neck[1] - .1, V[:, 1]); return V + N * (.012 + .008 * noise(V * [1, .3, 1], 40, 5, 1))[:, None]
        s.garment(lambda V, W: np.minimum(np.minimum(s.neck[1] + .045 - V[:, 1], V[:, 1] - s.neck[1] + .13 + .02 * np.sin(V[:, 0] * 60) * 0), .75 - s.armT(V) * (s.aw(W) > .3)), off=.016, sm=16, mat=mat, edge=True, er=.004, push=push)
    def shapka(s):
        s.cap([(1.04, .55), (1.06, .8), (.95, 1.15), (.65, 1.5), (.25, 1.72), (0, 1.76)], fn=lambda a, y, r: r * (1 + .02 * np.abs(np.cos(a * 4)))); [s.add(tube([s.onhead(a, y, k) for y, k in ((.6, 1.08), (.95, 1.06), (1.35, .82), (1.62, .45), (1.77, .05))], .004, 6, sm=14), METAL, 'head') for a in np.linspace(0, 2 * PI, 8, endpoint=False)]
        [s.add(ball(s.onhead(a + PI / 8, 1.05, 1.0), .0065, 8), GLOW if i % 2 == 0 else METAL, 'head', pri=.6) for i, a in enumerate(np.linspace(0, 2 * PI, 8, endpoint=False))]
        c = np.array([0, s.eye[1] + 1.8 * s.hr[1], s.hz]); s.add(ball(c, .009, 10), METAL, 'head'); s.add(box(c + [0, .024, 0], (.006, .036, .005)), METAL, 'head'); s.add(box(c + [0, .028, 0], (.024, .006, .005)), METAL, 'head')
        s.cap([(1.0, .15), (1.2, .2), (1.28, .42), (1.2, .64), (1.0, .7)], mat=HAIR, sm=12)
        for j in range(150): a = j * 2.39996; y = .22 + .42 * ((j * .618) % 1); s.add(lock(s.onhead(a, y, 1.18), [np.sin(a), (y - .42) * 3, np.cos(a)], .024, .0052, [np.sin(a), -1.2, np.cos(a)], .2, .4, j, 5, 4, .8), HAIR, 'head', pri=.35)
    def laurel(s):
        for sg in (-1, 1):
            for i in range(13):
                a = sg * (.12 + i * .215); 
                for q in (-1, 1): y = .62 + .1 * q; p = s.onhead(a, y, 1.12); d = nrm(np.array([-np.cos(a) * sg * -1 * -1, .5 * q, np.sin(a) * sg])); o = nrm(np.array([np.sin(a), .1, np.cos(a)])); m = plate([(0, 0), (.0055, .009), (.006, .017), (0, .031), (-.006, .017), (-.0055, .009)], .002, .0008, .0025); s.add(move(m, p, frame(d, o)), METAL, 'head', pri=.6)
    def kokoshnik(s):
        hx, hy, hz = s.hr; pts = [(-1.35, -.25), (-1.0, .1), (-.55, .42), (0, .5), (.55, .42), (1.0, .1), (1.35, -.25), (1.75, .55), (1.55, 1.25), (.95, 1.85), (0, 2.5), (-.95, 1.85), (-1.55, 1.25), (-1.75, .55)]; P = spline([(x, y, 0) for x, y in pts + pts[:1]], 90)[:-1, :2] * [hx, hy]; R = rot([1, 0, 0], -.16); c = np.array([0, s.eye[1] + .18 * hy, s.hz + .55 * hz]); bend = lambda V: V - np.outer((V[:, 0] / hx) ** 2, [0, 0, .014]); m = plate(P, .007, .002, .003); s.add((bend(m[0]) @ R.T + c, m[1]), METAL, 'head')
        for k, r in ((.985, .0045), (.8, .003)): q = P.mean(0) + (P - P.mean(0)) * k; s.add(tube((bend(np.c_[q, np.full(len(q), .009)]) @ R.T + c), r, 6, caps=False), METAL, 'head')
        for i, (x, y) in enumerate([(0, 1.75), (-.5, 1.4), (.5, 1.4), (-.95, .95), (.95, .95), (0, 1.1)]): s.add(ball(bend(np.array([[x * hx, y * hy, .011]]))[0] @ R.T + c, .0085 if i in (0, 5) else .0065, 10), GLOW, 'head', pri=.6)
        for i in range(26): t = i / 25 * 2 - 1; s.add(ball(bend(np.array([[t * 1.62 * hx, (1.05 - 1.2 * t * t * .5) * hy + 1.05 * hy * (1 - abs(t)) ** .8, .01]]))[0] @ R.T + c, .0032, 6), STONE, 'head', pri=.4)
        s.cap([(1.02, -.5), (1.08, .1), (1.05, .6), (.8, 1.05), (.4, 1.25), (0, 1.3)], mat=CLOTH, dz=-.008) if 0 else None
        for sg in (-1, 1):
            for j in range(4): p = np.array([sg * (hx * 1.12 + .002 * j), s.eye[1] - .012, s.hz + .012 - j * .006]); s.add(tube([p, p - [0, .03, 0], p - [0, .055, 0]], .0024, 5), METAL, 'head', pri=.5); [s.add(ball(p - [0, .012 * q, 0], .0042, 6), STONE if q % 2 else METAL, 'head', pri=.3) for q in range(5)]
    def veil(s, L=.35):
        def fn(p, a, y): k = 1.09 + .025 * np.sin(a * 9 + 1) * (y < .3); return p * [k, 1.08, k]
        V, F = s.dome(.012, 64, 20, lo=-.4, fn=fn); u, v, z = s.face(V); V, F, _ = clip(V, F, np.where(z > .0, np.maximum(np.abs(u) - .8, v - .8), 1.), z); s.add(shell(V, F, .005), CLOTH, 'head')
        n, m = 40, 24; P = np.zeros((n, m, 3))
        for i in range(n):
            a = PI + (i / (n - 1) * 2 - 1) * 1.45
            for j in range(m): t = j / (m - 1); p = s.onhead(a, -.3, 1.12); k = smooth(0, .35, t); P[i, j] = p + [np.sin(a) * .045 * k + 0, -L * t, -.045 * k * (1 if np.cos(a) < 0 else .4) - .006 * np.sin(a * 11) * k - .02 * t]
        V, F = grid(P); F = tri(F); F = orient(V, F, np.array([0, V[:, 1].mean(), 0])); q = smooth(.1, .5, np.tile(np.linspace(0, 1, m), n)); W = np.zeros((len(V), len(ALL))); W[:, 2] = 1 - q; W[:, 1] = q; s.add(shell(V, F, .005), CLOTH, np.concatenate([W, W])); tv, tf = trim(V, F, .0035); s.add((tv, tf), METAL, W[cKDTree(V).query(tv)[1]])
    # ---------- оружие (вдоль +Z ладони) ----------
    def grip(s, b, z0, z1, r=.0105, mat=LEATHER, wrap=True):
        s.put(b, tube([(0, 0, z0), (0, 0, z1)], r, 8), mat)
        if wrap: n = 60; s.put(b, tube([(np.cos(a) * r, np.sin(a) * r, z0 + (z1 - z0) * i / (n - 1)) for i, a in enumerate(np.linspace(0, 14 * PI, n))], .0022, 4), mat, pri=.5)
    def sword(s, b='wpnR', L=.55, w=.026, guard=.075, style='cross'):
        s.grip(b, -.045, .045); s.put(b, blade([(-w, .05), (-w * .92, L * .5), (-w * .75, L * .88), (-.001, L)], [(w, .05), (w * .92, L * .5), (w * .75, L * .88), (.001, L)], lambda t: .0065 * (1 - .5 * t), 22), METAL)
        if style == 'xiphos': s.parts.pop(); s.put(b, blade([(-w, .05), (-w * .75, L * .35), (-w * 1.25, L * .7), (-.001, L)], [(w, .05), (w * .75, L * .35), (w * 1.25, L * .7), (.001, L)], .008, 26), METAL)
        s.put(b, tube([(-guard, 0, .058), (-guard * .5, 0, .05), (0, 0, .048), (guard * .5, 0, .05), (guard, 0, .058)], [.0085, .0065, .009, .0065, .0085], 8, sm=16), METAL); s.put(b, move(lathe([(0, .008), (.012, .007), (.018, .003), (.018, -.003), (.012, -.007), (0, -.008)], 18), (0, 0, -.058), np.eye(3)), METAL); s.put(b, ball((0, -.008, -.058), .006, 8), GLOW, pri=.4)
    def sabre(s, b='wpnR', L=.5):
        s.grip(b, -.045, .04); l = [(-.016, .045), (-.016, L * .3), (-.028, L * .6), (-.064, L * .85), (-.105, L)]; r = [(.014, .045), (.014, L * .3), (.004, L * .6), (-.034, L * .85), (-.1035, L + .001)]; R = rot([0, 0, 1], PI / 2); v = blade(l, r, lambda t: .006 * (1 - .4 * t), 28); s.put(b, move(v, (0, 0, 0), R), METAL); s.put(b, move(lathe([(0, .004), (.03, .004), (.035, 0), (.03, -.004), (0, -.004)], 20), (0, 0, .045), rot([1, 0, 0], PI / 2)), METAL); s.put(b, move(lathe([(0, .006), (.017, .005), (.02, 0), (.017, -.004), (0, -.005)], 16), (0, 0, -.05), rot([1, 0, 0], PI / 2)), METAL); s.put(b, tube([(0, .03, .045), (0, .04, 0), (0, .02, -.045)], .003, 6, sm=12), METAL)
    def pole(s, b, z0, z1, r=.0095, mat=WOOD): s.put(b, tube([(0, 0, z) for z in np.linspace(z0, z1, 8)], r, 8), mat)
    def spear(s, b='wpnR', z0=-.36, z1=.66, head=.16):
        s.pole(b, z0, z1); w = .02; s.put(b, blade([(-.006, z1 - .02), (-w, z1 + head * .3), (-w * .7, z1 + head * .65), (-.0006, z1 + head)], [(.006, z1 - .02), (w, z1 + head * .3), (w * .7, z1 + head * .65), (.0006, z1 + head)], .009, 16), METAL); s.put(b, tube([(0, 0, z1 - .06), (0, 0, z1 + .02)], [.014, .009], 10), METAL); s.put(b, tube([(0, 0, z0 - .05), (0, 0, z0 + .02)], [.002, .012], 8), METAL); s.grip(b, -.05, .05, .0115)
    def halberd(s, b='wpnR'):
        s.pole(b, -.4, .66, .0105); up = rot([0, 0, 1], PI / 2); z = .52; w = .014; s.put(b, blade([(-.005, .64), (-w, .7), (-.0006, .84)], [(.005, .64), (w, .7), (.0006, .84)], .011, 14), METAL); s.put(b, tube([(0, 0, .44), (0, 0, .66)], [.014, .013], 8), METAL)
        ax = plate([(.0, -.05), (.045, -.04), (.1, -.085), (.122, -.03), (.126, .02), (.115, .065), (.1, .09), (.045, .045), (0, .05), (-.03, .025), (-.085, -.012), (-.03, -.02)], .007, .003, .001); R = np.array([[0, 0, 1.], [1, 0, 0], [0, 1, 0]]); s.put(b, move(ax, (-.0035, 0, z), np.array([[0, 0, 1.], [-1, 0, 0], [0, 1, 0]])), METAL)
        for q in (.3, .36): s.put(b, ball((0, 0, q), .014, 8, (1, 1, .5)) if 0 else move(ball((0, 0, 0), .014, 8, (1, 1, .5)), (0, 0, q)), METAL, pri=.4)
    def axe(s, b='wpnR', k=1.):
        s.pole(b, -.12, .4 * k, .0105); ax = plate([(-.02, -.02), (.0, -.022), (.05, -.03), (.09, -.085), (.118, -.07), (.128, -.01), (.12, .035), (.1, .06), (.05, .024), (0, .022), (-.02, .02)], .008, .0036, .001); s.put(b, move((ax[0] * [k, k, 1.2], ax[1]), (-.0045, 0, .34 * k), np.array([[0, 0, 1.], [-1, 0, 0], [0, 1, 0]])), METAL); s.put(b, tube([(0, 0, .3 * k), (0, 0, .385 * k)], .016, 8), METAL); s.grip(b, -.05, .05, .012)
    def mace(s, b='wpnR', L=.42):
        V, F = decimate(*poly('ornate_medieval_mace'), 3000); c = V[:, [0, 2]]; V = V - [(c[:, 0].max() + c[:, 0].min()) / 2, V[:, 1].min(), (c[:, 1].max() + c[:, 1].min()) / 2]; k = L / V[:, 1].max(); V = V * k * [1.5, 1, 1.5]; s.put(b, (np.stack([V[:, 0], -V[:, 2], V[:, 1] - .1], 1), F), METAL, pri=.7)
    def lance(s, b='wpnR'):
        s.put(b, tube([(0, 0, z) for z in (-.3, -.05, .05, .5, 1.0)], [.012, .013, .013, .011, .007], 8), WOOD); s.put(b, blade([(-.004, .98), (-.018, 1.04), (-.0006, 1.16)], [(.004, .98), (.018, 1.04), (.0006, 1.16)], .009, 12), METAL); n, m = 12, 7; P = np.zeros((n, m, 3))
        for i in range(n):
            for j in range(m): t = i / (n - 1); P[i, j] = [.012 * np.sin(t * 7), .008 + .2 * t, .94 - .1 * j / (m - 1) * (1 - t * .75) - .05 * t + .008 * np.sin(t * 6)]
        V, F = grid(P); s.put(b, shell(V, tri(F), .003), CLOTH); s.grip(b, -.05, .05, .015)
    def club(s, b='wpnR'):
        V, F = lathe([(0, -.13), (.02, -.13), (.021, -.05), (.024, .1), (.04, .28), (.062, .42), (.06, .5), (.03, .54), (0, .545)], 26, sm=40); N = normals(V, F); V = V + N * (noise(V * [1, .35, 1], 60, 2, 3) * .006)[:, None]; s.put(b, (np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1), F), WOOD); R = np.random.RandomState(3)
        for i in range(18): a = i * 2.4; z = .27 + i * .014; r = np.interp(z, [.1, .28, .42, .5], [.024, .04, .06, .058]); d = np.array([np.cos(a), np.sin(a), .1]); s.put(b, tube([d * [r - .006, r - .006, 0] + [0, 0, z], d * [r + .028, r + .028, 0] + [0, 0, z + .003]], [.008, .0008], 6), METAL, pri=.6)
    def staff(s, b='wpnR', top='orb', z0=-.52, z1=.42):
        z0 = max(z0, -s.b.P['wpnR'][1] * 1.0 - .12); n = 26; t = np.linspace(0, 1, n); P = np.stack([.006 * np.sin(t * 9), .006 * np.cos(t * 7), z0 + (z1 - z0) * t], 1); V, F = tube(P, .0115 + .003 * np.sin(t * 25), 9); s.put(b, (V, F), WOOD if top != 'cross' else METAL)
        if top == 'cross': c = z1 + .075; s.put(b, tube([(0, np.sin(a) * .058 * (.3 + .7 * i / 40), c + np.cos(a) * .058 * (.3 + .7 * i / 40)) for i, a in enumerate(np.linspace(-1.5 - 4.6, 3.3, 41))][::-1], .0085, 8), METAL); s.put(b, move(ball((0, 0, 0), .017, 12), (0, 0, c)), GLOW); s.put(b, move(ball((0, 0, 0), .018, 12), (0, 0, z1)), METAL)
        elif top == 'bolt': m = plate([(0, .115), (-.04, .02), (-.006, .024), (-.026, -.075), (.042, .045), (.008, .042), (.034, .115)], .012, .004, 0); s.put(b, move(m, (-.006, 0, z1 + .07), np.array([[0, 0, 1.], [1, 0, 0], [0, 1, 0]])), GLOW); s.put(b, move(ball((0, 0, 0), .019, 12), (0, 0, z1)), METAL)
        else:
            for i in range(5): a = i * 2 * PI / 5; s.put(b, tube([(0, 0, z1 - .05), (np.cos(a) * .035, np.sin(a) * .035, z1 + .01), (np.cos(a + .5) * .044, np.sin(a + .5) * .044, z1 + .055), (np.cos(a + 1) * .02, np.sin(a + 1) * .02, z1 + .108)], [.009, .008, .006, .001], 6, sm=12), WOOD, pri=.8)
            s.put(b, move(ball((0, 0, 0), .028, 16), (0, 0, z1 + .045)), GLOW)
        s.grip(b, -.05, .05, .0135)
    def bow(s, b='wpnL'):
        a = np.linspace(-1, 1, 30); s.put(b, tube([(0, .05 * np.cos(x * PI) * -1 - .09 * x * x + .05, x * .3) for x in a], .009 * (1.15 - .75 * np.abs(a)), 7), WOOD); s.put(b, tube([(0, -.09 + .1 + 0 * z, z) for z in (-.29, 0, .29)], .0016, 4), STONE)
    # ---------- щиты: лицо вдоль −Y предплечья, верх +Z ----------
    def shield(s, kind, k=1.):
        b = 'wpnL'; R = np.array([[1, 0, 0], [0, 0, -1.], [0, 1, 0]]); up = lambda m, d=0.: move(m, (0, -.035 - d, 0), np.array([[1., 0, 0], [0, 0, -1], [0, 1, 0]]))
        def disc(prof, mat, n=48, **q): V, F = lathe(prof, n, sm=q.pop('sm', 24)); s.put(b, (np.stack([V[:, 0], -V[:, 1] - .03, V[:, 2]], 1) * [1, 1, 1], F[:, ::-1] if 0 else orient(np.stack([V[:, 0], -V[:, 1], V[:, 2]], 1), F)), mat, cover=0, **{'pri': 2., **q})
        if kind == 'round':
            r = .215 * k; disc([(0, .058), (r * .5, .046), (r * .82, .02), (r * .86, .008), (r * .84, .0), (r * .5, .03), (0, .044)], METAL, 56); disc([(r * .8, .012), (r * .86, .016), (r * .98, .009), (r, .004), (r * .97, -.002), (r * .8, .002)], METAL, 56, sm=0); disc([(0, .064), (r * .3, .062), (r * .52, .05), (r * .53, .042), (0, .05)], CLOTH, 40)
            for i in range(12): a = i * PI / 6; m = plate([(-.011, r * .53), (.011, r * .53), (0, r * .78)], .004, .001, .001); q = move(m, (0, 0, .0), rot([0, 0, 1], a)); s.put(b, (np.stack([q[0][:, 0], -(q[0][:, 2] + .03 + .05 - .11 * np.maximum(0, np.hypot(q[0][:, 0], q[0][:, 1]) / r - .45)), q[0][:, 1]], 1), orient(np.stack([q[0][:, 0], -q[0][:, 2], q[0][:, 1]], 1), q[1])), CLOTH)
        elif kind == 'dhal':
            r = .16 * k; disc([(0, .06), (r * .5, .05), (r * .85, .022), (r, .0), (r * .96, -.002), (r * .5, .036), (0, .046)], CLOTH, 44); disc([(r * .93, .006), (r * .98, .012), (r * 1.04, .004), (r * 1.02, -.006), (r * .95, -.003)], METAL, 44, sm=0); disc([(0, .072), (r * .1, .07), (r * .2, .06), (r * .22, .054), (0, .054)], METAL, 20)
            for i in range(4): a = i * PI / 2 + PI / 4; s.put(b, move(ball((0, 0, 0), .017, 12, (1, .7, 1)), (np.cos(a) * r * .52, -.03 - .05, np.sin(a) * r * .52)), METAL, pri=.7)
            for i in range(24): a = i * PI / 12; s.put(b, move(ball((0, 0, 0), .0045, 6), (np.cos(a) * r * .8, -.03 - .031, np.sin(a) * r * .8)), METAL, pri=.3)
        else:
            if kind == 'drop': pts = [(0, -.31), (.05, -.22), (.1, -.09), (.122, .04), (.112, .11), (.07, .155), (0, .17), (-.07, .155), (-.112, .11), (-.122, .04), (-.1, -.09), (-.05, -.22)]
            else: pts = [(0, -.21), (.055, -.15), (.1, -.05), (.115, .06), (.115, .135), (.06, .14), (0, .135), (-.06, .14), (-.115, .135), (-.115, .06), (-.1, -.05), (-.055, -.15)]
            P = spline([(x * k, y * k, 0) for x, y in pts + pts[:1]], 72)[:-1, :2]; bend = lambda V: np.stack([V[:, 0], -(V[:, 2] + .035 - 2.2 * V[:, 0] ** 2), V[:, 1]], 1); m = plate(P, .01, .003, .006); s.put(b, (bend(m[0]), orient(bend(m[0]), m[1])), CLOTH); s.put(b, tube(bend(np.c_[P, np.full(len(P), .006)]), .0075, 7, caps=False), METAL)
            if kind == 'drop':
                disc([(0, .062), (.02, .058), (.036, .042), (.05, .034), (.05, .028), (0, .03)], METAL, 24)
                for a in np.linspace(0, 2 * PI, 8, endpoint=False): q = np.array([[np.sin(a) * t * .095 * k, np.cos(a) * t * .095 * k * (1.7 if np.cos(a) < -.5 else 1), .015] for t in np.linspace(.5, 1, 6)]); s.put(b, tube(bend(q), [.006, .003], 6), METAL, pri=.6)
            else:
                for L_, r_ in (([(0, -.17), (0, .12)], .012), ([(-.1, .045), (.1, .045)], .012)): q = np.array([[L_[0][0] * (1 - t) + L_[1][0] * t, L_[0][1] * (1 - t) + L_[1][1] * t, .016] for t in np.linspace(0, 1, 10)]) * [k, k, 1]; s.put(b, tube(bend(q), r_, 6, .35, up=[1, 0, 0] if 0 else None), METAL)
    # ---------- готовая сетка ----------
    def out(s):
        """Убрать то, что скрыто под одеждой, чтобы тело не просвечивало"""
        from mathutils.bvhtree import BVHTree
        P = s.parts
        for i, p in enumerate(P):
            if not p.get('under'): continue
            c = [q for q in P[i + 1:] if q['mat'] in (CLOTH, METAL, MAIL, LEATHER) and not q.get('cape') and q.get('cover')]
            if not c: continue
            b = BVHTree.FromPolygons(*(lambda m: (m[0].tolist(), m[1].tolist()))(join(*[(q['V'], q['F']) for q in c]))); V, F = p['V'], p['F']; N = normals(V, F); h = np.zeros(len(V), bool)
            for k in range(len(V)):
                x = b.ray_cast((V[k] - N[k] * .02).tolist(), N[k].tolist(), .05); h[k] = x[0] is not None
            e = edges(F); solid = h.copy()
            for _ in range(2):
                q = solid.copy()
                for a, d in ((e[:, 0], e[:, 1]), (e[:, 1], e[:, 0])): solid[a[~q[d]]] = False
            keep = ~solid[F].all(1); V = V - N * (.007 * h)[:, None]; p['V'], p['F'], p['w'] = compact(V, F[keep], p['w'])
        return [p for p in P if len(p['F'])]
