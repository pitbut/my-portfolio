"""Анатомическое тело: базовая сетка MakeHuman (CC0) + формы, кулаки под оружие, веса для скелета игры."""
import gzip, json, os
import numpy as np
D = os.environ.get('MPFB', '/tmp/mpfb') + '/data/'
_c = {}

def base():
    if 'b' in _c: return _c['b']
    V, F, G, g = [], [], [], ''
    for l in open(D + '3dobjs/base.obj'):
        p = l.split()
        if not p: continue
        if p[0] == 'v': V.append([float(x) for x in p[1:4]])
        elif p[0] == 'g': g = p[1]
        elif p[0] == 'f': F.append([int(x.split('/')[0]) - 1 for x in p[1:]]); G.append(g)
    F = [f if len(f) == 4 else f + [f[-1]] for f in F]
    W = json.load(open(D + 'rigs/standard/weights.default.json'))['weights']
    R = json.load(open(D + 'rigs/standard/rig.default.json'))
    W = {b: l for b, l in W.items() if len(l)}
    _c['b'] = (np.array(V), np.array(F), np.array(G), W, R); return _c['b']

def target(name):
    if name not in _c:
        i, d = [], []
        for l in gzip.open(D + 'targets/' + name + '.target.gz', 'rt'):
            p = l.split()
            if len(p) == 4 and p[0] != '#': i.append(int(p[0])); d.append([float(x) for x in p[1:]])
        _c[name] = (np.array(i, int), np.array(d).reshape(-1, 3))
    return _c[name]

def nrm(v): return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)
def rot(ax, a):
    x, y, z = nrm(np.asarray(ax, float)); c, s, C = np.cos(a), np.sin(a), 1 - np.cos(a)
    return np.array([[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]])
def frame(y, z):
    y = nrm(y); z = nrm(z - y * np.dot(z, y)); return np.stack([np.cross(y, z), y, z], 1)
def smooth(e0, e1, x): t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)

GROUP = [('head', ('neck02', 'neck03', 'head', 'jaw', 'eye', 'levator', 'oculi', 'orbic', 'oris', 'risor', 'special', 'temporal', 'tongue')),
         ('spine', ('neck01', 'spine01', 'spine02', 'spine03', 'spine04', 'clavicle', 'breast')), ('hips', ('root', 'pelvis', 'spine05')),
         ('arm', ('shoulder01', 'upperarm')), ('fore', ('lowerarm', 'wrist', 'finger', 'metacarpal')), ('leg', ('upperleg',)), ('shin', ('lowerleg', 'foot', 'toe'))]
BONES = ['hips', 'spine', 'head', 'armR', 'foreR', 'armL', 'foreL', 'legR', 'shinR', 'legL', 'shinL']

class Body:
    """sex: 0 жен, 1 муж; shape: {имя цели: вес}; height: рост в клетках доски"""
    def __init__(s, sex=1, age=.0, muscle=1., fat=0., height=1., head=1.12, hand=1.18, shape=None, curl=1.):
        V, F, G, W, R = base(); V = V.copy(); sx = 'male' if sex else 'female'
        def add(n, w):
            if abs(w) > 1e-4: i, d = target(n); V[i] += d * w
        for ag, wa in (('young', 1 - age), ('old', age)):
            add(f'macrodetails/caucasian-{sx}-{ag}', wa)
            for mu, wm in (('maxmuscle', muscle), ('averagemuscle', 1 - muscle)):
                for fa, wf in (('averageweight', 1 - fat), ('maxweight', fat)):
                    add(f'macrodetails/universal-{sx}-{ag}-{mu}-{fa}', wa * wm * wf)
                    add(f'macrodetails/proportions/{sx}-{ag}-{mu}-{fa}-idealproportions', wa * wm * wf * .8)
        for n, w in (shape or {}).items(): add(n, w)
        s.F, s.G = F, G; bodyv = np.unique(F[G == 'body']); s.V = V
        J = lambda n: V[np.unique(F[G == n])].mean(0)
        names = {b: k for k, pr in GROUP for b in W if b.startswith(pr)}; names.update({b: "head" for b in W if b not in names})
        # полные веса по костям MakeHuman нужны, чтобы согнуть пальцы
        # голова и кисти чуть крупнее: фигуры на доске маленькие
        def wsum(pred):
            w = np.zeros(len(V))
            for b, l in W.items():
                if pred(b):
                    a = np.array(l); w[a[:, 0].astype(int)] += a[:, 1]
            return np.clip(w, 0, 1)
        c = J('joint-neck'); w = wsum(lambda b: names[b] == 'head')[:, None]; V += (V - c) * (head - 1) * w
        for sd, S in (('l', 'L'), ('r', 'R')):
            c = J(f'joint-{sd}-hand'); w = wsum(lambda b: b.endswith('.' + S) and b.startswith(('wrist', 'finger', 'metacarpal')))[:, None]; V += (V - c) * (hand - 1) * w
            if curl: s.fist(sd, S, W, J, curl)
        y0 = V[bodyv, 1].min(); h = V[bodyv, 1].max() - y0; k = height / h; V -= [0, y0, 0]; V *= k; s.k = k; s.height = height
        z = J('joint-pelvis')[2]; V -= [0, 0, z]
        s.J = {n[6:]: J(n) for n in set(G) if n.startswith('joint-')}
        s.w = np.zeros((len(V), len(BONES)))
        for b, l in W.items():
            n = names[b]; n = n + b[-1] if n in ('arm', 'fore', 'leg', 'shin') else n; a = np.array(l); s.w[a[:, 0].astype(int), BONES.index(n)] += a[:, 1]
        # детали глаз, зубов и помощники без весов берут ближайшую вершину тела
        from scipy.spatial import cKDTree
        bad = np.where(s.w.sum(1) < .5)[0]; ok = bodyv[s.w[bodyv].sum(1) >= .5]
        s.w[bad] = s.w[ok[cKDTree(V[ok]).query(V[bad])[1]]]; s.w /= s.w.sum(1, keepdims=True)
        s.skeleton()

    def fist(s, sd, S, W, J, curl):
        V = s.V; w0 = J(f'joint-{sd}-hand'); a, b = J(f'joint-{sd}-finger-2-1'), J(f'joint-{sd}-finger-5-1'); m = J(f'joint-{sd}-finger-3-1')
        along = nrm(m - w0); across = nrm(a - b); n = nrm(np.cross(along, across))
        if n[1] > 0: n = -n   # ладонь в исходной позе смотрит вниз
        for f in range(1, 6):
            angs = [1.15, 1.45, 1.0] if f > 1 else [.75, .7, .9]
            pts = [J(f'joint-{sd}-finger-{f}-{q}').copy() for q in (1, 2, 3, 4)]
            for q in range(3):
                d = nrm(pts[q + 1] - pts[q])
                ax = nrm(np.cross(d, n)) if f > 1 else nrm(np.cross(d, nrm(n * (1. if q == 0 else .35) - across * (.25 if q == 0 else 1.) + along * (.5 if q == 0 else -.1))))
                M = rot(ax, angs[q] * curl); idx = {}
                for r in range(q + 1, 4):
                    for i, v in W.get(f'finger{f}-{r}.{S}', []): idx[int(i)] = idx.get(int(i), 0) + v
                i = np.array(list(idx)); w = np.clip(np.array(list(idx.values())), 0, 1)[:, None]
                V[i] += ((V[i] - pts[q]) @ M.T + pts[q] - V[i]) * w
                for r in range(q + 1, 4): pts[r] = M @ (pts[r] - pts[q]) + pts[q]
                n2 = M @ n; n = n2 if f > 1 else n
            n = nrm(np.cross(along, across)); n = -n if n[1] > 0 else n
        if not hasattr(s, 'grip'): s.grip = {}
        s.grip[S] = (sd, )

    def skeleton(s):
        J = s.J; s.bind = {}; s.pos = {}; s.parent = {}; P = {}
        P['hips'] = J['pelvis'] * [0, 1, 0]; P['spine'] = J['spine-3'] * [0, 1, 1] if 'spine-3' in J else J['spine3']; P['head'] = J['neck'] * [0, 1, 1]
        fr = {k: np.eye(3) for k in P}
        for sd, S in (('l', 'L'), ('r', 'R')):
            sh, el, wr = J[f'{sd}-shoulder'], J[f'{sd}-elbow'], J[f'{sd}-hand']; f2, f5, f3 = (J[f'{sd}-finger-{i}-1'] for i in (2, 5, 3))
            along = nrm(f3 - wr); across = nrm(f2 - f5); n = nrm(np.cross(along, across)); n = -n if n[1] > 0 else n
            gp = (f2 + f5) / 2 + n * .028 * s.height / 1.75 * 1.18 - along * .008 * s.height
            P['arm' + S], P['fore' + S], P['wpn' + S] = sh, el, gp
            fr['arm' + S] = frame(sh - el, np.array([0, 0, 1.])); fr['fore' + S] = frame(el - gp, across); fr['wpn' + S] = fr['fore' + S]
            hp, kn, an = J[f'{sd}-upper-leg'], J[f'{sd}-knee'], J[f'{sd}-ankle']
            P['leg' + S], P['shin' + S] = hp, kn; fr['leg' + S] = frame(hp - kn, np.array([0, 0, 1.])); fr['shin' + S] = frame(kn - an, np.array([0, 0, 1.])); P['foot' + S] = an; fr['foot' + S] = fr['shin' + S]
        s.P, s.R = P, fr
    def mat(s, b):
        M = np.eye(4); M[:3, :3] = s.R[b]; M[:3, 3] = s.P[b]; return M
    def part(s, *groups):
        m = np.isin(s.G, groups); return s.sub(s.F[m])
    def sub(s, F):
        u, inv = np.unique(F, return_inverse=True); return s.V[u].copy(), inv.reshape(F.shape), s.w[u].copy(), u
