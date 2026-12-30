"""Кони, слон, ладья, осадная башня, колесница. Figure = parts [{V,F,mat,w:{кость:веса}}] + bones"""
from dress import *
import armies
X = np.array([1., 0, 0]); Yv = np.array([0, 1., 0]); Z = np.array([0, 0, 1.])
def eul(r): return rot(X, r[0]) @ rot(Yv, r[1]) @ rot(Z, r[2])  # как Euler XYZ в three.js
class Fig:
    def __init__(s): s.parts = []; s.bones = []; s.i = {}; s.bone('root', None, (0, 0, 0))
    def bone(s, n, parent, P, rest=(0, 0, 0), R=None, scale=1.): s.i[n] = len(s.bones); s.bones.append(dict(n=n, parent=parent, P=np.array(P, float), R=np.eye(3) if R is None else R, rest=list(rest))); return n
    def add(s, m, mat, w, **k):
        V, F = m[0], tri(m[1])
        if not len(F): return
        W = np.zeros((len(V), 48))
        if isinstance(w, str): W[:, s.i[w]] = 1
        else:
            for b, x in w.items(): W[:, s.i[b]] = x
        s.parts.append(dict(V=np.asarray(V, float), F=F, mat=mat, w=W, **k))
    def human(s, sc, H, at=(0, 0, 0), parent='root', q='', rest=None, only=None, drop=(), merge=None):
        """Посадить человека: масштаб H, сдвиг at; q — приставка костей; merge — слить кости (для мелких фигурок)"""
        b = sc.b; P = sc.out(); par = dict(hips=parent, spine='hips', head='spine', armR='spine', foreR='armR', wpn='foreR', armL='spine', foreL='armL', wpnL='foreL', legR='hips', shinR='legR', legL='hips', shinL='legL', cape='spine'); R0 = REST | (rest or {}); at = np.array(at, float); key = {'wpn': 'wpnR'}; names = {}
        for n in ALL if merge is None else []:
            if n in drop: continue
            if n == 'cape' and not hasattr(sc, 'capeP'): continue
            pos = sc.capeP if n == 'cape' else b.P[key.get(n, n)]; s.bone(q + n, parent if n == 'hips' else q + par[n], pos * H + at, R0.get(n, (0, 0, 0)), np.eye(3) if n == 'cape' else b.R[key.get(n, n)])
        if merge:  # мелкие воины: руки сразу в рабочую позу
            free = merge('armR') != merge('spine'); G = {}
            for n in ALL:
                if n == 'cape': continue
                B_, Pn = b.R[key.get(n, n)], b.P[key.get(n, n)]; q_ = par[n]
                if n == 'hips': G[n] = (np.eye(3), Pn, B_, Pn); continue
                R_, T_, Bp, Pp = G[q_]; T = T_ + R_ @ (Bp.T @ (Pn - Pp)); R = R_ @ (B_ if free and n == 'armR' else eul(R0.get(n, (0, 0, 0)))); G[n] = (R, T, B_, Pn)
            for p in P:
                O = np.zeros_like(p['V'])
                for j, n in enumerate(ALL): R, T, B_, Pn = G.get(n, G['spine']); O += p['w'][:, j:j + 1] * ((p['V'] - Pn) @ (R @ B_.T).T + T)
                p['V'] = O
        for p in P:
            W = np.zeros((len(p['V']), 48))
            for j, n in enumerate(ALL):
                t = merge(n) if merge else q + n
                if t not in s.i: t = q + 'hips' if q + 'hips' in s.i else parent
                W[:, s.i[t]] += p['w'][:, j]
            s.parts.append({**p, 'V': p['V'] * H + at, 'w': W})
FREE = dict(armL=(-.06, 0, .17), foreL=(-.38, 0, -.06))
REST = dict(armR=(-.2, .1, -.26), foreR=(-1.0, 0, 0), wpn=(-.292, -.347, -.021), armL=(-.42, 0, .2), foreL=(-1.05, 0, -.2), legR=(0, 0, .02), legL=(0, 0, -.02), cape=(.04, 0, 0))
RIDE = dict(legR=(-1.0, 0, -.72), legL=(-1.0, 0, .72), shinR=(1.2, 0, 0), shinL=(1.2, 0, 0))

def loft(S, n=28, pw=2.0):
    """Сечения (центр, полуось x, полуось 2, направление 2) -> сетка"""
    a = np.linspace(0, 2 * PI, n, endpoint=False); f = lambda t: np.sign(t) * np.abs(t) ** (2 / pw); P = np.array([[np.array(c) + X * f(np.cos(x)) * rx + np.array(d) * f(np.sin(x)) * r2 for x in a] for c, rx, r2, d in S]); V, F = grid(P, cv=True); m = len(V); V = np.concatenate([V, P[0].mean(0)[None], P[-1].mean(0)[None]]); j = np.arange(n); k = (len(S) - 1) * n; F = np.concatenate([F, np.stack([j, (j + 1) % n, np.full(n, m)], 1), np.stack([k + (j + 1) % n, k + j, np.full(n, m + 1)], 1)]); q = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); return V, (F if (V[F[:, 0]] * q).sum() > 0 else F[:, ::-1])
def dense(rows, n): return spline(np.array(rows, float), n)

FORE = [(.84, .27, .05, .10), (.76, .30, .062, .115), (.68, .305, .064, .10), (.58, .30, .056, .072), (.50, .30, .046, .056), (.42, .305, .034, .041), (.36, .312, .040, .044), (.31, .305, .031, .034), (.24, .30, .023, .031), (.16, .30, .023, .033), (.115, .30, .031, .038), (.08, .315, .025, .027), (.055, .332, .034, .04), (.03, .345, .042, .05), (0, .352, .046, .056)]
HIND = [(.88, -.34, .07, .15), (.78, -.325, .092, .175), (.68, -.315, .085, .155), (.60, -.325, .066, .115), (.54, -.355, .05, .078), (.48, -.40, .037, .054), (.43, -.437, .036, .054), (.38, -.437, .034, .044), (.30, -.422, .026, .035), (.18, -.41, .025, .034), (.12, -.405, .033, .038), (.085, -.39, .027, .028), (.055, -.375, .035, .04), (.03, -.362, .042, .05), (0, -.355, .046, .056)]
def horse_mesh(neck=True):
    T = dense([(-.565, .81, .05, .04), (-.53, .81, .13, .10), (-.45, .80, .195, .175), (-.33, .79, .215, .205), (-.18, .765, .205, .20), (-.02, .74, .215, .208), (.14, .735, .235, .205), (.28, .755, .235, .19), (.40, .775, .20, .172), (.48, .785, .14, .125), (.525, .79, .05, .05)], 40); ms = [loft([((0, y, z), w, h, Yv) for z, y, h, w in T], 40, 2.15)]
    for sg in (-1, 1):
        for L, x in ((FORE, .115), (HIND, .118)): ms.append(loft([((sg * (x - .012 * (1 - min(1, y / .5))), y, z), rx, rz, Z) for y, z, rx, rz in dense(L, 60)], 26, 2.2))
        E = lambda c, s_, r=0: ms.append(move(ball((0, 0, 0), 1., 18, s_), c, rot(X, r)))
        E((sg * .125, .80, .27), (.075, .17, .10), .35); E((sg * .13, .66, .30), (.055, .12, .085), -.2); E((sg * .075, .70, .43), (.075, .10, .07)); E((sg * .13, .80, -.33), (.09, .19, .16), -.25); E((sg * .125, .63, -.27), (.06, .12, .085), .3); E((sg * .1, .55, -.39), (.04, .11, .055), .35); E((sg * .1, .43, -.475), (.016, .06, .02), -.1)
    E((0, .955, .2), (.05, .05, .16), .1)
    if neck:
        V, F = poly('horse_head'); V = V - (V.max(0) + V.min(0)) / 2; V = V / np.ptp(V, axis=0).max(); V[:, 1] += .5; V, F, *_ = clip(V, F, V[:, 1] - .212); k = .93; V = V * k; V[:, 0] *= .92; M = rot(X, .30); V = V @ M.T + [0, .53, .245]
    else: V = None
    B = remesh(*join(*ms), .012, 7); return B, ((V, F) if neck else None)
_h = {}
def horse(f, H=.74, at=(0, 0, 0), q='', parent='root', cloth_=None, neck=True, armor=False, saddle=True, mane=True, seed=1):
    """cloth_: None | 'saddle' | 'full'"""
    if neck not in _h: _h[neck] = horse_mesh(neck)
    (V, F), N_ = _h[neck]; at = np.array(at, float); W = lambda p: np.array(p) * H + at; bn = lambda n: q + n
    f.bone(bn('body'), parent, W((0, .76, 0)))
    if neck: f.bone(bn('neck'), bn('body'), W((0, .88, .33)), (.0, 0, 0)); f.bone(bn('hd'), bn('neck'), W((0, 1.29, .47)), (.0, 0, 0))
    f.bone(bn('tail'), bn('body'), W((0, .90, -.53)), (.1, 0, 0))
    for n, x, z, y in (('fr', -1, .30, .64), ('fl', 1, .30, .64), ('br', -1, -.31, .72), ('bl', 1, -.31, .72)): f.bone(bn(n), bn('body'), W((x * .115, y, z))); f.bone(bn(n + 's'), bn(n), W((x * .11, .36 if z > 0 else .5, .31 if z > 0 else -.385)))
    def wt(V):
        w = {}; leg = np.zeros(len(V)); hind = smooth(.05, -.12, V[:, 2])
        for n, x, hi in (('fr', -1, 0), ('fl', 1, 0), ('br', -1, 1), ('bl', 1, 1)):
            side = smooth(-.03, .045, V[:, 0] * x); y0, y1, k0, k1 = (.76, .56, .41, .31) if not hi else (.84, .60, .57, .43); u = smooth(y0, y1, V[:, 1]) * side * (hind if hi else 1 - hind) * (1 if not hi else 1); u *= np.where(np.abs(V[:, 2] - (-.36 if hi else .31)) < .2, 1, 0) if True else 1; lo = smooth(k0, k1, V[:, 1]); w[bn(n)] = u * (1 - lo); w[bn(n + 's')] = u * lo; leg += u
        k = np.maximum(leg, 1); w = {b: x / k for b, x in w.items()}; w[bn('body')] = 1 - np.minimum(leg, 1); return w
    hoof = V[:, 1] < .052; Fh = hoof[F].all(1); w = wt(V); D = V + (V - lap(V, F, 12, .6)) * .9
    for m, mt in ((~Fh, STONE), (Fh, LEATHER)): u = np.unique(F[m]); r = np.zeros(len(V), int); r[u] = np.arange(len(u)); f.add((W(D[u]), r[F[m]]), mt, {b: x[u] for b, x in w.items()}, pri=1.5, under=1)
    if neck:
        NV, NF = N_; hdk = smooth(-.10, .06, (NV - [0, 1.29, .47]) @ nrm(np.array([0, -.35, 1.]))) * smooth(1.0, 1.12, NV[:, 1]); nk = smooth(.80, 1.0, NV[:, 1] + .35 * (NV[:, 2] - .4) * -1); nw = {bn('hd'): hdk, bn('neck'): (1 - hdk) * nk, bn('body'): (1 - hdk) * (1 - nk)}
        c = NV - [0, 1.0, .33]; back = c @ nrm(np.array([0, .45, -1.])); mk = NV[:, 0] < -.052 - .1 * np.maximum(0, .12 - back); mask = ((back > .115) & (NV[:, 1] > .92)) | (mk & (back > .03) & (NV[:, 1] > .95)); mask &= ~((NV[:, 2] > .47)); fm = mask[NF].sum(1) >= 2
        for m, mt in ((~fm, STONE), (fm, HAIR)): u = np.unique(NF[m]); r = np.zeros(len(NV), int); r[u] = np.arange(len(u)); f.add((W(NV[u]), r[NF[m]]), mt, {b: x[u] for b, x in nw.items()}, pri=1.7)
        # уздечка по форме морды
        from mathutils.bvhtree import BVHTree
        T = BVHTree.FromPolygons(NV.tolist(), NF.tolist()); poll = np.array([0, 1.30, .50]); nose = NV[np.argmax(NV[:, 2] - .4 * NV[:, 1])]; ax = nrm(nose - poll); L = np.linalg.norm(nose - poll); s_ = X; t_ = nrm(np.cross(ax, s_))
        def hoop(d, tilt, r=.008, mat=LEATHER):
            c = poll + ax * d; n = nrm(ax + t_ * tilt); a_ = s_; b_ = nrm(np.cross(n, a_)); P = []
            for a in np.linspace(0, 2 * PI, 30, endpoint=False):
                D_ = a_ * np.cos(a) + b_ * np.sin(a); h = T.ray_cast((c + D_ * .3).tolist(), (-D_).tolist(), .3); P.append(np.array(h[0]) + D_ * .004 if h[0] is not None else c + D_ * .06)
            P = np.array(P); P = (np.roll(P, 1, 0) + P * 2 + np.roll(P, -1, 0)) / 4; f.add((lambda m: (W(m[0]), m[1]))(tube(P, r, 6, .5, caps=False)), mat, bn('hd'), pri=.7); return P
        A = hoop(L * .62, 0, .0085, METAL if armor else LEATHER); B = hoop(L * .18, .1, .008)
        for i in (0, 15): f.add((lambda m: (W(m[0]), m[1]))(tube([A[i], (A[i] + B[i]) / 2 + X * np.sign(A[i][0]) * .006, B[i]], .007, 6, .6)), LEATHER, bn('hd'), pri=.6); f.add(move(ball((0, 0, 0), .015 * H, 8, (.6, 1, 1)), W(A[i])), METAL, bn('hd'), pri=.5)
        for sg in (-1, 1): P = spline([A[0 if sg > 0 else 15], (sg * .1, 1.10, .60), (sg * .13, 1.04, .38), (sg * .05, 1.10, .16)], 18); f.add((W(tube(P, .007, 5)[0]), tube(P, .007, 5)[1]), LEATHER, {bn('hd'): smooth(.55, .7, tube(P, .007, 5)[0][:, 2]), bn('neck'): 1 - smooth(.55, .7, tube(P, .007, 5)[0][:, 2])}, pri=.6)
        eye = [h for h in (T.ray_cast((poll + ax * L * .3 + t_ * -.02 + X * sg * .3).tolist(), (-X * sg).tolist(), .4) for sg in (-1, 1))]
        if armor:  # налобник
            n_ = 22; m_ = 13; P = np.zeros((n_, m_, 3))
            for i in range(n_):
                t = i / (n_ - 1); c = poll + ax * L * (.12 + .74 * t); wd = .95 - .35 * t
                for j in range(m_): a = (j / (m_ - 1) * 2 - 1) * wd; D_ = -t_ * np.cos(a) + X * np.sin(a); D_ = D_ if D_[1] + D_[2] * .3 > -1 else D_; h = T.ray_cast((c + D_ * .3).tolist(), (-D_).tolist(), .4); P[i, j] = (np.array(h[0]) if h[0] is not None else c + D_ * .07) + D_ * .009
            v, g = grid(P); v = lap(v, g, 5, .5); g = orient(v, g, poll + ax * L * .5); v, g = clip(v, g, np.minimum.reduce([np.hypot(*(np.array([(v - (poll + ax * L * .3)) @ ax, np.abs(v[:, 0]) - .078]))) - .034 for _ in (0,)])); f.add((lambda m: (W(m[0]), m[1]))(shell(v, g, .006)), METAL, bn('hd')); f.add((lambda m: (W(m[0]), m[1]))(trim(v, g, .005)), METAL, bn('hd'), pri=.7)
            if armor == 'horn': c = P[5, m_ // 2]; f.add((lambda m: (W(m[0]), m[1]))(tube([c, c - t_ * .06 + ax * .03, c - t_ * .19 + ax * .06], [.02, .013, .001], 9)), METAL, bn('hd'))
            else: [f.add((lambda m: (W(m[0]), m[1]))(lock(poll + ax * .02 - t_ * .05, -t_ + np.array([np.cos(j * 2.4) * .3, .4, np.sin(j * 2.4) * .3]), .16, .009, (np.cos(j * 2.4) * .4, -1, -.9), .05, .7, j, 9, 4, .6)), CLOTH, bn('hd'), pri=.5) for j in range(26)]
    else: T = None
    rs = np.random.RandomState(seed)  # хвост
    for j in range(46): a = j * 2.4; r = .032 * np.sqrt((j % 23) / 23); p = np.array([np.cos(a) * r, .905 + np.sin(a) * r * .7, -.535]); m = lock(p, (np.cos(a) * .25, .25, -1), rs.uniform(.5, .74), .0145, (np.cos(a) * .12, -1, -.10), .10, .75, j, 14, 5, .6); f.add((W(m[0]), m[1]), HAIR, bn('tail'), pri=.7)
    if cloth_:
        full = cloth_ == 'full'; z0, z1 = (-.56, .43) if full else (-.36, .20); dr = .52 if full else .33; nz, ns = (56, 54) if full else (36, 42); P = np.zeros((nz, ns, 3))
        for i in range(nz):
            z = z0 + (z1 - z0) * i / (nz - 1); m = np.abs(V[:, 2] - z) < .02; b = V[m & (V[:, 1] > .62)]; top = b[:, 1].max(); wd = np.abs(b[:, 0]).max() + .03; Lr = wd * 1.35 + dr
            for j in range(ns): u = (j / (ns - 1) * 2 - 1) * Lr; a = min(abs(u) / (wd * 1.35), 1) * PI / 2; y = top + .022 - (top - .76) * (1 - np.cos(a)) - max(0, abs(u) - wd * 1.35); P[i, j] = [np.sign(u) * (wd * np.sin(a) + .02 * np.sin(z * 38 + 1.7) * smooth(wd * 1.35, Lr, abs(u)) + .02 * smooth(wd * 1.35, Lr, abs(u))), y, z]
        CV, CF = grid(P); CF = tri(CF); nn = np.cross(CV[CF[:, 1]] - CV[CF[:, 0]], CV[CF[:, 2]] - CV[CF[:, 0]]); CF = CF if nn[np.argmax(CV[CF].mean(1)[:, 1])][1] > 0 else CF[:, ::-1]; pin = np.exp(-((np.abs(np.arange(ns) - (ns - 1) / 2)) / 3.) ** 4); pin = np.tile(pin, nz); CV = cloth(CV, CF, pin, [(V, F)], 40, scale=3., stiff=6, thick=.007, bend=.2); CV = lap(CV, CF, 1, .3); w = wt(CV * [1, 1, 1]); k = {b: x * (.55 if b != bn('body') else 0) for b, x in w.items()}; k[bn('body')] = 1 - sum(k.values()); f.add((W(shell(CV, CF, .006)[0]), shell(CV, CF, .006)[1]), CLOTH, {b: np.tile(x, 2) for b, x in k.items()}, cover=1, under=1); tv, tf = trim(CV, CF, .0085); ii = cKDTree(CV).query(tv)[1]; f.add((W(tv), tf), METAL, {b: x[ii] for b, x in k.items()}); f.cloth = (CV, CF)
        # бахрома-подвески по краю
        for lp in loops(CF)[:1]:
            for ix in lp[::4]:
                p = CV[ix]
                if p[1] < .62: f.add(move(ball((0, 0, 0), .011 * H, 7, (1, 1.5, 1)), W(p - [0, .018, 0])), METAL, bn('body') if 0 else {b: x[ix] for b, x in k.items()}, pri=.35)
    if saddle:
        P = np.zeros((30, 17, 3))
        for i in range(30):
            z = -.17 + .31 * i / 29; t = i / 29
            for j in range(17): u = j / 8 - 1; P[i, j] = [np.sin(u * 1.35) * .155 * (.75 + .25 * np.sin(t * PI)), .975 + .05 - (1 - np.cos(u * 1.35)) * .15 + .075 * (np.exp(-(t / .13) ** 2) + np.exp(-((1 - t) / .11) ** 2)) * np.cos(u * 1.2), z]
        v, g = grid(P); g = orient(v, g, np.array([0, .7, 0])); m = shell(v, g, .02); f.add((W(m[0]), m[1]), LEATHER, bn('body')); m = trim(v, g, .008); f.add((W(m[0]), m[1]), METAL, bn('body'))
        # подпруга и нагрудный ремень
        for z, r in ((.12, .011),): P = [(np.sin(a) * .222, .745 + np.cos(a) * .25, z) for a in np.linspace(.9, 2 * PI - .9, 26)]; m = tube(P, r, 6, .45); f.add((W(m[0]), m[1]), LEATHER, bn('body'), pri=.6)

def seat(H): return .985 * H
def rider(f, sc, H=.70, hh=.74, z=-.02, rest=None): f.human(sc, H, (0, .985 * hh - .535 * H + .02, z), 'body', rest={**RIDE, **(rest or {})})
def rusN(): f = Fig(); horse(f, cloth_='saddle', seed=1); sc = armies.rusN(); sc.cape(.5, 1.05, frames=50); rider(f, sc); return f
def indiaN(): f = Fig(); horse(f, cloth_='saddle', armor='plume', seed=2); rider(f, armies.indiaN()); return f
def europeN(): f = Fig(); horse(f, cloth_='full', armor='horn', seed=3); sc = armies.europeN(); rider(f, sc); return f
def greeceN():
    f = Fig(); horse(f, neck=False, saddle=False, seed=4); H = .84; hh = .74; sc = armies.greeceN()
    for p in sc.parts:
        if p.get('pri') == 1.6 or p['mat'] == STONE and len(p['F']) > 5000: p['V'], p['F'], p['w'] = clip(p['V'], p['F'], p['V'][:, 1] - .50 + .25 * np.maximum(0, p['V'][:, 2]), p['w'])
    at = (0, .80 * hh - .50 * H + .035, .40 * hh); f.human(sc, H, at, 'body', drop=('legR', 'legL', 'shinR', 'shinL', 'cape')); rs = np.random.RandomState(5)
    for j in range(190):  # шерсть на стыке человека и коня
        a = j * 2.39996; y = (j % 19) / 19; c = np.array([0, .80 * hh + .035 + .05 - y * .07, .40 * hh]); d = np.array([np.sin(a), 0, np.cos(a)]); p = c + d * [.104 + .022 * y, 0, .072 + .03 * y]; f.add(lock(p, d * .5 + [0, -.6, 0], rs.uniform(.05, .08), .0085, (d[0] * .5, -1, d[2] * .5), .15, .7, j, 6, 4, .7), HAIR, 'body', pri=.45)
    return f

# ---------- Слон ----------
def indiaB():
    f = Fig(); f.bone('body', 'root', (0, .60, -.04)); B = []
    T = dense([(-.47, .60, .05, .05), (-.44, .60, .16, .13), (-.36, .60, .24, .205), (-.22, .615, .275, .25), (-.06, .62, .285, .265), (.08, .625, .275, .25), (.2, .64, .235, .215), (.3, .665, .175, .165), (.36, .68, .08, .08)], 36); B.append(loft([((0, y, z), w, h, Yv) for z, y, h, w in T], 40, 2.2))
    LG = [(.66, 0, .09, .12), (.52, 0, .098, .115), (.40, 0, .085, .095), (.27, .005, .076, .08), (.16, .005, .073, .077), (.06, .01, .08, .088), (.02, .014, .088, .097), (0, .014, .086, .095)]
    for n, x, z in (('fr', -1, .19), ('fl', 1, .19), ('br', -1, -.28), ('bl', 1, -.28)):
        B.append(loft([((x * .145, y, z + dz), rx, rz, Z) for y, dz, rx, rz in dense(LG, 26)], 24, 2.2)); f.bone(n, 'body', (x * .145, .47, z)); f.bone(n + 's', n, (x * .145, .265, z))
    V, F = remesh(*join(*B), .012, 6); nn = normals(V, F); wr = noise(V * [1, 2.2, 1], 26, 7, 3); V = V + nn * (.0035 * wr - .004 * np.exp(-((np.sin(V[:, 1] * 105 + 2.5 * wr)) / .25) ** 2) * (V[:, 1] < .42) * (V[:, 1] > .04))[:, None]; w = {}; tot = 0
    for n, x, z in (('fr', -1, .19), ('fl', 1, .19), ('br', -1, -.28), ('bl', 1, -.28)): u = smooth(.55, .36, V[:, 1]) * smooth(-.03, .04, V[:, 0] * x) * (np.abs(V[:, 2] - z) < .17); lo = smooth(.31, .22, V[:, 1]); w[n] = u * (1 - lo); w[n + 's'] = u * lo; tot = tot + u
    w['body'] = 1 - np.minimum(tot, 1); f.add((V, F), STONE, w, pri=1.8, under=1)
    for n, x, z in (('fr', -1, .19), ('fl', 1, .19), ('br', -1, -.28), ('bl', 1, -.28)):
        for i in range(5): a = (i - 2) * .42; f.add(move(ball((0, 0, 0), .017, 8, (1, 1.15, .6)), (x * .145 + np.sin(a) * .085, .017, z + .014 + np.cos(a) * .093), rot(Yv, a)), LEATHER, n + 's', pri=.5)
        m = lathe([(.078, -.017), (.09, -.015), (.094, 0), (.09, .015), (.078, .017)], 26); f.add(move(m, (x * .145, .115, z + .007)), METAL, n + 's')
        for i in range(10): a = i * PI / 5; f.add(ball((x * .145 + np.sin(a) * .094, .094, z + .007 + np.cos(a) * .094), .0095, 7), METAL, n + 's', pri=.4)
    # голова
    f.bone('hd', 'body', (0, .74, .30)); H = [move(ball((0, 0, 0), 1, 24, (.165, .19, .165)), (0, .75, .40)), move(ball((0, 0, 0), 1, 20, (.10, .12, .10)), (.065, .87, .40)), move(ball((0, 0, 0), 1, 20, (.10, .12, .10)), (-.065, .87, .40)), move(ball((0, 0, 0), 1, 20, (.085, .14, .09)), (0, .70, .505)), move(ball((0, 0, 0), 1, 16, (.07, .06, .09)), (0, .575, .45))]
    for x in (-1, 1): H += [move(ball((0, 0, 0), 1, 16, (.055, .08, .075)), (x * .105, .66, .47)), move(ball((0, 0, 0), 1, 14, (.04, .03, .045)), (x * .115, .785, .49)), tube([(x * .07, .68, .47), (x * .092, .62, .55), (x * .1, .585, .60)], [.05, .042, .03], 12)]
    H.append(loft([((0, y, z), r, r * .95, nrm(np.array([0, dy, 1.]))) for y, z, r, dy in dense([(.76, .50, .10, .6), (.68, .56, .083, .5), (.60, .60, .070, .3), (.55, .612, .063, .1)], 14)], 20)); HV, HF = remesh(*join(*H), .0105, 7); nn = normals(HV, HF); HV = HV + nn * (.003 * noise(HV, 40, 3, 3))[:, None]; f.add((HV, HF), STONE, 'hd', pri=1.8)
    tr = [(0, .60, .595), (0, .47, .628), (0, .32, .635), (0, .19, .655), (0, .115, .70), (0, .10, .755)]; f.bone('tr1', 'hd', (0, .60, .60), (.05, 0, 0)); f.bone('tr2', 'tr1', (0, .44, .63), (-.05, 0, 0)); f.bone('tr3', 'tr2', (0, .27, .64), (-.15, 0, 0)); P = spline(tr, 84); t = np.linspace(0, 1, 84); r = np.interp(t, [0, .25, .6, .9, 1], [.068, .058, .042, .031, .033]) * (1 - .055 * (np.sin(t * 150) > .3)); m = tube(P, r, 18, 1.); y = m[0][:, 1]; a = smooth(.50, .38, y); c = smooth(.33, .21, y); f.add(m, STONE, {'tr1': 1 - a, 'tr2': a * (1 - c), 'tr3': a * c}, pri=1.5)
    for x in (-1, 1):
        f.add(move(ball((0, 0, 0), .0145, 10), (x * .143, .765, .513)), GLOW, 'hd', pri=.4); f.add(tube(spline([(x * .095, .60, .575), (x * .125, .53, .67), (x * .135, .50, .77), (x * .115, .54, .87), (x * .085, .61, .91)], 24), np.linspace(1, 0, 24) ** .55 * .026 + .001, 12), STONE, 'hd'); f.add(move(lathe([(.024, -.014), (.033, -.012), (.033, .012), (.024, .014)], 18), (x * .115, .555, .635), rot(X, 1.15)), METAL, 'hd')
        e = 'earL' if x > 0 else 'earR'; f.bone(e, 'hd', (x * .14, .80, .36), (0, 0, 0)); n, m = 26, 20; P = np.zeros((n, m, 3))  # ухо
        for i in range(n):
            u = i / (n - 1)
            for j in range(m): q = j / (m - 1); L = .235 * (np.sin(u * PI) ** .55) * (1 + .15 * np.sin(u * 2.6)); y = .93 - .40 * u; P[i, j] = [x * (.135 + L * q * .80), y - .05 * q * u + .02 * np.sin(q * 3), .37 - L * q * .55 + .028 * np.sin(q * 4.2 + u * 5) * q + .012 * np.sin(u * 26) * q ** 3]
        v, g = grid(P); g = orient(v, g, np.array([0, .75, .1])); f.add(shell(v, g, .013), STONE, e, pri=1.4)
    # золотой налобник
    from mathutils.bvhtree import BVHTree
    BT = BVHTree.FromPolygons(HV.tolist(), HF.tolist()); hit = lambda x, y: (lambda h: np.array(h[0]) if h[0] is not None else np.array([x, y, .5]))(BT.ray_cast((x, y, 1.), (0, 0, -1), 1.)); P = np.array([[hit(u * w_, y) + [0, 0, .009] for u in np.linspace(-1, 1, 21)] for y, w_ in ((.93, .055), (.90, .085), (.86, .1), (.82, .098), (.78, .088), (.74, .075), (.70, .062), (.66, .048), (.63, .03), (.61, .01))]); v, g = grid(P); g = orient(v, g, np.array([0, .75, .2])); v = lap(v, g, 2, .4); f.add(shell(v, g, .006), METAL, 'hd'); f.add(trim(v, g, .006), METAL, 'hd', pri=.7)
    for y, k in ((.86, 3), (.79, 2), (.72, 1)):
        for i in range(-k, k + 1): p = hit(i * .024, y); f.add(ball(p + [0, 0, .015], .0095 if i else .013, 9), GLOW if i == 0 else METAL, 'hd', pri=.45)
    for i in range(9): p = hit((i - 4) * .02, .70 - .0 - .02 * (4 - abs(i - 4)) + .02); f.add(ball(p + [0, -.012, .014], .007, 7, (1, 1, 1)), CLOTH, 'hd', pri=.3)
    # попона
    n, m = 50, 56; P = np.zeros((n, m, 3))
    for i in range(n):
        z = -.40 + .60 * i / (n - 1); b = V[(np.abs(V[:, 2] - z) < .02) & (V[:, 1] > .5)]; top = b[:, 1].max(); wd = np.abs(b[:, 0]).max() + .025; Lr = wd * 1.4 + .24
        for j in range(m): u = (j / (m - 1) * 2 - 1) * Lr; a = min(abs(u) / (wd * 1.4), 1) * PI / 2; P[i, j] = [np.sign(u) * (wd * np.sin(a) + .014 * np.sin(z * 40) * smooth(wd * 1.4, Lr, abs(u))), top + .02 - (top - .60) * (1 - np.cos(a)) - max(0, abs(u) - wd * 1.4), z]
    CV, CF = grid(P); CF = tri(CF); nn = np.cross(CV[CF[:, 1]] - CV[CF[:, 0]], CV[CF[:, 2]] - CV[CF[:, 0]]); CF = CF if nn[np.argmax(CV[CF].mean(1)[:, 1])][1] > 0 else CF[:, ::-1]; pin = np.tile(np.exp(-((np.abs(np.arange(m) - (m - 1) / 2)) / 4.) ** 4), n); CV = cloth(CV, CF, pin, [(V, F)], 40, scale=3., thick=.007, bend=.25); CV = lap(CV, CF, 1, .3); f.add(shell(CV, CF, .006), CLOTH, 'body', cover=1); f.add(trim(CV, CF, .0085), METAL, 'body')
    for sg in (-1, 1):  # вышитый круг и кисти
        q = CV[np.argmin(np.linalg.norm(CV - [sg * .3, .55, -.10], axis=1))]; f.add(move(lathe([(0, .012), (.03, .01), (.035, .004), (.058, .004), (.07, .0), (.06, -.006), (0, -.006)], 28), q + [sg * .006, 0, 0], rot(Z, -sg * PI / 2)), METAL, 'body')
    for lp in loops(CF)[:1]:
        for ix in lp[::5]:
            if CV[ix][1] < .55: f.add(move(ball((0, 0, 0), .011, 7, (1, 1.7, 1)), CV[ix] - [0, .018, 0]), METAL, 'body', pri=.35)
    # беседка с погонщиком
    y = .905; f.add(box((0, y + .01, -.12), (.36, .05, .36)), WOOD, 'body')
    for z in (-.29, .05): f.add(box((0, y + .10, z), (.36, .02, .02)), METAL, 'body'); [f.add(tube([(x, y + .03, z), (x, y + .06, z), (x, y + .1, z)], [.008, .011, .008], 7), METAL, 'body', pri=.4) for x in np.linspace(-.14, .14, 7)]
    for x in (-.17, .17):
        f.add(box((x, y + .10, -.12), (.02, .02, .34)), METAL, 'body'); [f.add(tube([(x, y + .03, z), (x, y + .06, z), (x, y + .1, z)], [.008, .011, .008], 7), METAL, 'body', pri=.4) for z in np.linspace(-.25, .01, 6)]
        for z in (-.29, .05): f.add(tube([(x, y, z), (x, y + .12, z), (x, y + .25, z), (x, y + .42, z)], [.014, .010, .012, .010], 9, sm=12), METAL, 'body')
    P = lambda k, h: [[x * k, h, -.12 + z * k] for x, z in ((-.21, -.205), (.21, -.205), (.21, .205), (-.21, .205))]
    prof = [(1.02, -.03), (1.06, .0), (1.0, .02), (.82, .05), (.66, .10), (.52, .16), (.30, .20), (.1, .225), (0, .23)]; n = 48; a = np.linspace(0, 2 * PI, n, endpoint=False); sq = np.array([(np.sin(x), np.cos(x)) for x in a]); sq = sq / np.maximum(np.abs(sq).max(1), 1e-9)[:, None] ** .75; G = np.array([[[q[0] * .205 * r, y + .42 + h + (.012 * np.cos(x * 12) if r > 1.03 else 0), -.12 + q[1] * .205 * r] for r, h in prof] for x, q in zip(a, sq)]); v, g = grid(G, cu=True); g = orient(v, g); f.add((v, g), CLOTH, 'body'); f.add(tube([[q[0] * .218, y + .418, -.12 + q[1] * .218] for q in sq], .009, 6, caps=False), METAL, 'body'); f.add(lathe([(.022, 0), (.03, .02), (.012, .04), (.018, .055), (.004, .08), (0, .085)], 14)if 0 else move(lathe([(.022, 0), (.03, .02), (.012, .04), (.018, .055), (.004, .08), (0, .085)], 14), (0, y + .64, -.12)), METAL, 'body')
    f.human(armies.indiaP_mahout(), .47, (0, y + .03 - .5 * .47 + .03, -.10), 'body', rest=RIDE); return f
def mahout():
    s = Sculpt(dict(seed=25, age=.2)); s.skin(); armies.tunic(s, 1.45, edge=True); s.belt(.59, .009, METAL); s.garment(lambda V, W: np.where(V[:, 1] < .56, .5 - s.aw(W), -1.) * 1. - np.maximum(0, s.shinT(V, W) - .5), off=.014, sm=10, fold=.004, mat=CLOTH); s.turban(True); s.mustache(up=.35); s.beard(.05, 50, mous=False); s.spear(z0=-.3, z1=.7); return s
armies.indiaP_mahout = mahout

# ---------- Колесо ----------
def wheel(f, bone, c, R, side, spokes=10, w=.035, ornate=True, mat=WOOD):
    M = rot(Z, -side * PI / 2); A = lambda m: move(m, c, M); f.add(A(lathe([(R * .84, -w / 2), (R * .97, -w / 2), (R * .97, w / 2), (R * .84, w / 2), (R * .84, -w / 2)], 44)), mat, bone); f.add(A(lathe([(R * .965, -w * .58), (R, -w * .58), (R, w * .58), (R * .965, w * .58)], 44)), METAL, bone); f.add(A(lathe([(0, w * 1.5), (R * .09, w * 1.4), (R * .13, w * .7), (R * .2, w * .4), (R * .2, -w * .6), (0, -w * .7)], 20)), METAL, bone)
    for i in range(spokes): a = i / spokes * 2 * PI; d = np.array([np.cos(a), 0, np.sin(a)]); f.add(A(tube([d * R * .12, d * R * .35, d * R * .55, d * R * .88], [.013, .009, .013, .010] if R > .14 else [.012, .010, .012, .012], 8, sm=8)), mat, bone, pri=.7); f.add(A(ball(d * R * .905 + [0, w * .5, 0], .006, 6)), METAL, bone, pri=.3)
def indiaR():
    f = Fig(); f.bone('car', 'root', (0, .24, -.24)); add = lambda m, mat, b='car', **k: f.add(m, mat, b, **k)
    y0 = .27; z0 = -.24; n, m = 46, 12; P = np.zeros((n, m, 3))
    for i in range(n):
        a = -2.05 + 4.1 * i / (n - 1)
        for j in range(m): t = j / (m - 1); h = .25 + .06 * np.cos(a) - .08 * smooth(1.2, 2.05, abs(a)); P[i, j] = [np.sin(a) * (.185 + .03 * t), y0 + h * t, z0 + np.cos(a) * (.165 + .035 * t)]
    v, g = grid(P); g = orient(v, g, np.array([0, .4, z0])); add(shell(v, g, .014), CLOTH); add(trim(v, g, .011), METAL)
    for i in range(9): a = -1.6 + i * .4; c = np.array([np.sin(a) * .208, y0 + .13, z0 + np.cos(a) * .19]); add(move(lathe([(0, .01), (.02, .008), (.026, .002), (.036, .003), (.04, -.002), (0, -.004)], 18), c, frame([np.sin(a), 0, np.cos(a)], Yv)), METAL, pri=.7)
    add(move(lathe([(0, -.02), (.19, -.02), (.2, 0), (.19, .012), (0, .012)], 36, 1, 1.0), (0, y0, z0)), WOOD); add(tube([(-.27, .20, z0), (.27, .20, z0)], .016, 8), WOOD)
    for x in (-.11, .11): add(tube([(x, y0 - .02, z0 + .1), (x * 1.2, .30, .02), (x * 1.25, .36, .3), (x * 1.0, .43, .47)], .012, 8, sm=20), WOOD)
    add(tube([(-.14, .43, .47), (0, .47, .47), (.14, .43, .47)], .012, 8, sm=12), WOOD)
    px, pz = .13, z0 - .13; add(tube([(px, y0, pz), (px, 1.0, pz)], .009, 8), METAL); c = (0, 1.0, z0 - .02); add(tube([(px, .985, pz), (0, 1.03, z0 - .02)], .007, 7), METAL); U = lathe([(.205, -.035), (.215, -.02), (.2, .0), (.13, .055), (.06, .09), (0, .1)], 48, sm=20, fn=lambda a, y, r: r * (1 + .025 * np.abs(np.cos(a * 6)))); add(shell(U[0] + c, U[1], .004), CLOTH); add(move(lathe([(.02, 0), (.026, .015), (.01, .03), (.015, .045), (0, .07)], 14), np.array(c) + [0, .1, 0]), METAL)
    for i in range(26): a = i / 26 * 2 * PI; add(move(ball((0, 0, 0), .0085, 7, (1, 1.9, 1)), np.array(c) + [np.sin(a) * .208, -.048, np.cos(a) * .208]), METAL, pri=.35)
    for n_, x in (('wh1', -1), ('wh2', 1)): f.bone(n_, 'car', (x * .25, .20, z0)); wheel(f, n_, (x * .25, .20, z0), .2, x, 10); add(tube([(x * .28, .2, z0), (x * .34, .2, z0)], [.016, .002], 8), METAL, n_)
    horse(f, H=.56, at=(0, 0, .24), cloth_='saddle', armor='plume', saddle=False, seed=6); s = Sculpt(dict(seed=26, age=.25)); s.skin(); armies.tunic(s, 1.5, edge=True); armies.lamellar(s, .64, .77, 24, 4); s.belt(.59, .009, METAL); s.skirt(.57, .3, .03, .012, 11); s.bracers(); s.turban(True); s.mustache(up=.35); s.beard(.06, 60, mous=False); s.sabre(); s.bow(); f.human(s, .55, (0, y0 + .012, z0 + .0), 'car'); return f

# ---------- Ладья ----------
def dragon(f, bone, c, k=1.):
    """Резная голова дракона"""
    A = lambda m: (m[0] * k + np.array(c), m[1]); H = [tube(spline([(0, -.30, -.10), (0, -.12, .015), (0, .06, .035), (0, .17, .0), (0, .235, .035)], 20), [.052, .054, .052, .048, .05], 14), move(ball((0, 0, 0), 1, 18, (.058, .055, .075)), (0, .245, .05)), tube([(0, .255, .08), (0, .245, .14), (0, .235, .20), (0, .245, .235)], [.05, .042, .036, .026], 12), tube([(0, .20, .06), (0, .175, .12), (0, .165, .185)], [.034, .027, .016], 10)]
    for x in (-1, 1): H += [tube([(x * .03, .295, .06), (x * .036, .3, .1), (x * .025, .28, .135)], [.013, .017, .008], 8), move(ball((0, 0, 0), .013, 8), (x * .02, .262, .222))]
    V, F = remesh(*join(*H), .008, 3); n = normals(V, F); s = np.sin(V[:, 1] * 95) * np.sin(np.arctan2(V[:, 0], V[:, 2] + .0) * 7 + (np.floor(V[:, 1] * 95 / PI) % 2) * PI / 2); V = V + n * (.0045 * np.maximum(0, s) * (V[:, 1] < .2) * (V[:, 1] > -.25))[:, None]; f.add(A((V, F)), WOOD, bone, pri=1.6)
    for x in (-1, 1):
        f.add(A(move(ball((0, 0, 0), .0125, 10), (x * .042, .275, .095))), GLOW, bone, pri=.5); f.add(A(tube([(x * .03, .285, .02), (x * .06, .33, -.04), (x * .06, .38, -.09), (x * .035, .43, -.10)], [.016, .013, .008, .001], 8, sm=14)), METAL, bone)
        for i in range(6): t = i / 5; f.add(A(tube([(x * (.034 - .012 * t), .222 - .003 * t, .105 + .11 * t), (x * (.034 - .012 * t), .196, .108 + .11 * t)], [.006, .0006], 5)), STONE, bone, pri=.35); f.add(A(tube([(x * (.022 - .008 * t), .192 - .01 * t, .09 + .085 * t), (x * (.022 - .008 * t), .212 - .008 * t, .092 + .085 * t)], [.005, .0006], 5)), STONE, bone, pri=.3)
    for i in range(9): t = i / 8; p = spline([(0, .30, .01), (0, .19, -.048), (0, .06, -.02), (0, -.12, -.04), (0, -.25, -.12)], 9)[i]; f.add(A(tube([p, p + [0, .03, -.045], p + [0, .06, -.055]], [.016, .010, .001], 6, .5, up=X)), METAL, bone, pri=.6)
    for i in range(14): a = (i - 6.5) * .16; f.add(A(lock((np.sin(a) * .05, .225, .035 - abs(a) * .02), (np.sin(a), .1, -.4), .12, .009, (np.sin(a) * .5, -1, -.4), .2, .6, i, 8, 4, .6)), HAIR, bone, pri=.5)
    f.add(A(tube([(0, .185, .11), (0, .185, .19), (0, .17, .235)], [.012, .010, .002], 7, .4)), CLOTH, bone, pri=.5)
def crew(seed):
    s = Sculpt(dict(age=.2 + .2 * (seed % 3), seed=seed)); s.skin(); armies.tunic(s, 1.5); s.garment(lambda V, W: np.minimum(s.torso(W, V, .5, arm=2), np.where(s.aw(W) > .2, .8 - s.armT(V), 1)), off=.013, sm=9, mat=MAIL); s.shelom(.95); s.aventail(); s.beard(.08, 50); s.axe(); s.belt(.585); s.garment(lambda V, W: np.where(V[:, 1] < .56, .5 - s.aw(W), -1.), off=.01, sm=10, mat=LEATHER); return s
def rusR():
    f = Fig(); f.bone('body', 'root', (0, .06, 0)); add = lambda m, mat, b='body', **k: f.add(m, mat, b, **k); N = 60
    def line(t, u):  # t вдоль −1..1, u: 0 киль .. 1 борт
        b = .245 * (1 - abs(t) ** 2.5) + .012; top = .345 + .17 * abs(t) ** 2.4; kl = .05 + .20 * abs(t) ** 3.6; a = u * PI / 2; return np.array([b * np.sin(a) ** .8, kl + (top - kl) * (1 - np.cos(a) ** 1.15), t * (.47 + .035 * u * abs(t))])
    K = 7
    for sg in (-1, 1):
        for k in range(K):
            P = np.zeros((N, 5, 3))
            for i in range(N):
                t = -1 + 2 * i / (N - 1); u0, u1 = k / K, (k + 1.12) / K
                for j, (q, o) in enumerate(((0, .004), (.0, .014), (.5, .011), (1, .008), (1, -.002))): p = line(t, min(1, u0 + (u1 - u0) * q)); e = line(t, min(1, u0 + (u1 - u0) * q) * .98); nn = nrm(np.array([1., -.75 * (1 - k / K), 0])); P[i, j] = (p + nn * o * (1 - .5 * abs(t) ** 4)) * [sg, 1, 1]
            v, g = grid(P); g = orient(v, g, np.array([0, .33, 0])); add((v, g), WOOD, pri=1.1)
            if k > 1: [add(ball((line(t, (k + .15) / K) + [.0125, 0, 0]) * [sg, 1, 1], .0042, 5), METAL, pri=.25) for t in np.linspace(-.85, .85, 12)]
        P = [(line(t, 1) + [.006, .008, 0]) * [sg, 1, 1] for t in np.linspace(-.985, .985, 50)]; add(tube(P, .0135, 8), WOOD); P = [(line(t, 1) + [.012, -.03, 0]) * [sg, 1, 1] for t in np.linspace(-.96, .96, 50)]; add(tube(P, .006, 6), METAL)
        for i, t in enumerate(np.linspace(-.62, .62, 6)):  # щиты на борту
            p = line(t, .93) * [sg, 1, 1]; tt = -.35 * t * sg; R = frame(np.array([sg, .12, t * .28]), Yv); r = .068; add(move(lathe([(0, .016), (r * .5, .013), (r * .93, .006), (r * .9, -.004), (0, -.002)], 30), p + np.array([sg * .024, .0, 0]), R), CLOTH if i % 2 else STONE); add(move(lathe([(r * .9, .008), (r * .96, .012), (r * 1.03, .004), (r * .98, -.006), (r * .9, -.004)], 30), p + np.array([sg * .024, 0, 0]), R), METAL); add(move(lathe([(0, .036), (.012, .032), (.02, .018), (.026, .012), (0, .010)], 16), p + np.array([sg * .024, 0, 0]), R), METAL)
        for t in np.linspace(-.5, .5, 5): p = line(t + .08, .72) * [sg, 1, 1]; q = p + np.array([sg * .19, -.2 if p[1] > .2 else -.1, -.04]); q[1] = .035; add(tube([p - (q - p) * .15, p, q], .0065, 6), WOOD, pri=.6); d = nrm(q - p); add(tube([q - d * .03, q, q + d * .05, q + d * .085], [.007, .019, .021, .004], 8, .3, sm=10, up=Yv), WOOD, pri=.6)
    P = np.array([[line(t, .86) * [s_, 1, 1] for s_ in np.linspace(-1, 1, 9)] for t in np.linspace(-.93, .93, 30)]); P[..., 1] = .27 + .02 * 0; v, g = grid(P); g = orient(v, g, np.array([0, -5, 0])); add((v, g), WOOD); [add(box((0, .305, z), (.30, .018, .035)), WOOD) for z in (-.3, -.12, .12, .3)]; add(tube([(0, line(t, 0)[1] - .008, line(t, 0)[2]) for t in np.linspace(-1, 1, 40)], .017, 8), WOOD)
    f.bone('hd', 'body', (0, .40, .44)); dragon(f, 'hd', (0, .72, .555), 1.05); add(tube(spline([(0, .27, .47), (0, .36, .50), (0, .45, .47)], 8), [.035, .045, .05], 12), WOOD)
    f.bone('tail', 'body', (0, .40, -.44)); P = spline([(0, .27, -.46), (0, .42, -.50), (0, .60, -.56), (0, .76, -.54), (0, .82, -.44), (0, .76, -.37), (0, .69, -.40), (0, .70, -.45)], 50); r = np.linspace(.045, .012, 50) * (1 + .12 * (np.sin(np.arange(50) * 1.6) > .2)); add(tube(P, r, 12), WOOD, 'tail'); [add(tube([P[i], P[i] + nrm(P[i] - [0, .72, -.43]) * .05], [.012, .001], 6), METAL, 'tail', pri=.5) for i in range(10, 38, 4)]
    f.bone('mast', 'body', (0, .30, -.03)); add(tube([(0, .28, -.03), (0, .8, -.03), (0, 1.22, -.03)], [.021, .017, .012], 10), WOOD, 'mast'); add(tube([(-.27, 1.10, .0), (0, 1.115, .0), (.27, 1.10, .0)], [.008, .014, .008], 8, sm=12), WOOD, 'mast'); add(move(ball((0, 0, 0), .024, 12), (0, 1.24, -.03)), METAL, 'mast')
    n, m = 40, 40; P = np.array([[[(i / (n - 1) * 2 - 1) * (.25 + .03 * j / (m - 1)), 1.095 - .52 * j / (m - 1), .02 + .03 * np.sin(j / (m - 1) * PI)] for j in range(m)] for i in range(n)]); v, g = grid(P); g = tri(g); pin = np.zeros((n, m)); pin[:, 0] = 1; pin[0, -1] = pin[-1, -1] = 1; pin[1, -1] = pin[-2, -1] = 1; q = v.reshape(n, m, 3).copy()
    for i in range(n):
        for j in range(m): u = i / (n - 1) * 2 - 1; t = j / (m - 1); b = (1 - u * u) ** .7 * np.sin(PI * min(1, t * .93 + .04)) ** .8; q[i, j, 2] += .165 * b + .006 * np.sin(u * 22) * np.exp(-t * 5) * 2 + .006 * np.sin(u * 9 + t * 4); q[i, j, 1] += .045 * (1 - u * u) * t ** 3
    v = q.reshape(-1, 3); g = orient(v, g, np.array([0, .85, -.6])); add(shell(v, g, .005), CLOTH, 'mast'); add(trim(v, g, .006), METAL, 'mast'); kd = cKDTree(v[:, :2])
    def on(x, y): d, i = kd.query([x, y], 4); return np.array([x, y, v[i][:, 2].mean() + .006])
    cy = .85; add(tube([on(np.sin(a) * .075, cy + np.cos(a) * .075) for a in np.linspace(0, 2 * PI, 30, endpoint=False)], .008, 6, .5, caps=False), METAL, 'mast'); [add(tube([on(np.sin(a) * .09, cy + np.cos(a) * .09), on(np.sin(a + .1) * .115, cy + np.cos(a + .1) * .115), on(np.sin(a) * .15, cy + np.cos(a) * .15)], [.013, .010, .001], 6, .4), METAL, 'mast', pri=.6) for a in np.linspace(0, 2 * PI, 12, endpoint=False)]; [add(tube([on(np.sin(a) * .06, cy + np.cos(a) * .06), on(0, cy), on(-np.sin(a) * .06, cy - np.cos(a) * .06)], .006, 6, .5), METAL, 'mast', pri=.5) for a in (0, PI / 3, 2 * PI / 3)]
    for p, q in (((-.27, 1.10, 0), (-.2, .40, -.2)), ((.27, 1.10, 0), (.2, .40, -.2)), ((0, 1.2, -.03), (0, .55, -.47)), ((0, 1.2, -.03), (0, .60, .50))): add(tube([p, q], .0028, 4), LEATHER, 'mast', pri=.3)
    for i, x, z in ((1, -.085, .25), (2, .09, .17), (3, -.09, -.2), (4, .085, -.27)):
        s = crew(40 + i); H = .40; at = np.array([x, .275, z]); f.bone(f'w{i}', 'body', at + [0, .2, 0]); f.bone(f'wa{i}', f'w{i}', s.b.P['armR'] * H + at, (-2.1, 0, -.15), s.b.R['armR']); f.human(s, H, at, f'w{i}', merge=lambda n, i=i: f'wa{i}' if n in ('armR', 'foreR', 'wpn') else f'w{i}')
    return f

# ---------- Осадная башня ----------
def europeR():
    f = Fig(); f.bone('body', 'root', (0, .1, 0)); add = lambda m, mat, b='body', **k: f.add(m, mat, b, **k); rs = np.random.RandomState(8)
    hw = lambda y: .30 - .062 * (y - .1) / .8
    for sx in (-1, 1):
        for sz in (-1, 1): add(tube([(sx * (hw(.08) + .012), .08, sz * (hw(.08) + .012)), (sx * (hw(.92) + .012), .92, sz * (hw(.92) + .012))], .026, 4), WOOD)
    for side in range(4):  # обшивка досками внахлёст
        R = rot(Yv, side * PI / 2)
        for r in range(13):
            y = .12 + r * .061; h = .061; w_ = hw(y) + .0; c = rs.uniform(-.1, .1)
            for a, b in ((-w_, c), (c, w_)):
                if b - a < .02: continue
                if side == 0 and .5 < y < .79: a, b = (a, max(a, -.135)) if a < 0 and b <= c + 1e-9 and a == -w_ else (min(b, .135), b)
                if b - a < .012: continue
                add(move(box(((a + b) / 2, 0, 0), (b - a - .004, h * 1.02, .016)), (np.zeros(3) + R @ np.array([0, y + h / 2, w_ - .004 + rs.uniform(-.002, .002)])), R @ rot(X, -.13)), WOOD, pri=.55)
        for y in (.14, .45, .86): add(move(box((0, 0, 0), (2 * hw(y) + .05, .034, .02)), R @ np.array([0, y, hw(y) + .012]), R), METAL); [add(ball(R @ np.array([x, y, hw(y) + .026]), .008, 7), METAL, pri=.3) for x in np.linspace(-hw(y), hw(y), 7)]
        for sg in (-1, 1): add(move(tube([(sg * (hw(.17) - .02), .17, hw(.17) + .016), (-sg * (hw(.43) - .02) if side else sg * .15, .43, hw(.43) + .016)], .012, 4), (0, 0, 0), R), WOOD)
        if side: add(move(box((0, 0, 0), (.03, .13, .02)), R @ np.array([0, .66, hw(.66) + .006]), R), GLOW); [add(move(box((x, 0, 0), (.018, .16, .026)), R @ np.array([0, .66, hw(.66) + .008]), R), METAL) for x in (-.026, .026)]
        # зубцы
        add(move(box((0, 0, 0), (.62, .05, .05)), R @ np.array([0, .925, .285]), R), WOOD)
        for x in (-.24, -.08, .08, .24): add(move(box((x, 0, 0), (.105, .13, .034)), R @ np.array([0, 1.005, .29]), R), WOOD); add(move(box((x, 0, 0), (.115, .018, .044)), R @ np.array([0, 1.075, .29]), R), METAL, pri=.5)
        for x in (-.2, 0, .2): add(move(tube([(x, .80, hw(.8)), (x, .915, .30)], .012, 4), (0, 0, 0), R), WOOD)
    add(box((0, .925, 0), (.56, .02, .56)), WOOD); add(box((0, .085, 0), (.64, .05, .68)), WOOD)
    f.bone('gate', 'body', (0, .50, .275)); g_ = lambda m, mat, **k: add(m, mat, 'gate', **k); [g_(box((x, .635, .268), (.05, .275, .02)), WOOD) for x in np.linspace(-.104, .104, 5)]; [g_(box((0, y, .282), (.265, .026, .012)), METAL) for y in (.54, .635, .73)]; [g_(ball((x, y, .291), .0075, 7), METAL, pri=.3) for x in np.linspace(-.105, .105, 5) for y in (.54, .635, .73)]
    [add(tube([(x, .80, .25), (x * 1.02, .765, .30)], .004, 5), METAL) for x in (-.12, .12)]
    f.bone('ram', 'body', (0, .28, .12)); add(tube([(0, .28, -.2), (0, .28, .42)], .046, 14), WOOD, 'ram'); [add(move(lathe([(.045, -.016), (.054, -.014), (.054, .014), (.045, .016)], 20), (0, .28, z), rot(X, PI / 2)), METAL, 'ram') for z in (.29, .38)]
    V, F = decimate(*poly('lion_head'), 5200); V, F = clip(V, F, V[:, 1] - V[:, 1].min() - .115); V = V - (V.max(0) + V.min(0)) / 2; k = .25 / np.ptp(V[:, 1]); add((V * k * [1, 1, 1] + [0, .285, .455], F), METAL, 'ram', pri=1.4)
    [add(tube([(x, .43, .305), (x * .5, .30, .335)], .005, 5), METAL, pri=.4) for x in (-.09, .09)]
    for n, x, z in (('wh1', -1, 1), ('wh2', 1, 1), ('wh3', -1, -1), ('wh4', 1, -1)): f.bone(n, 'body', (x * .345, .115, z * .215)); wheel(f, n, (x * .345, .115, z * .215), .115, x, 8, .045)
    f.bone('mast', 'body', (0, .93, -.2)); add(tube([(0, .93, -.2), (0, 1.52, -.2)], [.012, .008], 8), WOOD, 'mast'); add(move(ball((0, 0, 0), .017, 10), (0, 1.53, -.2)), METAL, 'mast'); n, m = 30, 14; P = np.zeros((n, m, 3))
    for i in range(n):
        for j in range(m): t = i / (n - 1); u = j / (m - 1); sw = .5 + (.5 - u) * -1; hgt = (u - .5) * .19 * (1 - .25 * t) ; cut = .07 * (1 - abs(2 * u - 1)) * t ** 4; P[i, j] = [.035 * np.sin(t * 6 + u) * t, 1.40 + hgt - .05 * t * t, -.2 - (.30 * t) + cut]
    v, g = grid(P); g = tri(g); add(shell(v, g, .004), CLOTH, 'mast'); add(trim(v, g, .0045), METAL, 'mast')
    for i, (x, z) in enumerate(((-.12, .13), (.12, .12))):
        s = Sculpt(dict(seed=50 + i, age=.2)); s.skin(); s.trousers(); s.boots(); armies.tunic(s, 1.6); s.cuirass(); s.pauldron(2); s.kettle(); s.mustache(L=.035); s.halberd() if i else s.axe(); s.garment(lambda V, W: np.minimum(s.neck[1] + .05 - V[:, 1], np.minimum(V[:, 1] - s.neck[1] + .075, .3 - s.aw(W))), off=.02, sm=14, mat=MAIL); H = .40; at = np.array([x, .935 - .03, z])
        s.parts = [p for p in s.parts]; f.human(s, H, at, 'body', merge=lambda n: 'body')
    return f
def man(n, H):
    f = Fig(); f.human(getattr(armies, n)(), H, rest=FREE if n in ('rusB', 'rusQ', 'rusK', 'greeceB', 'greeceR', 'europeP', 'europeB', 'europeQ', 'europeK') else None); return f
SIZE = dict(P=.93, B=1.13, R=1.20, Q=1.24, K=1.32)
def make(name): return globals()[name]() if name in globals() and name[-1] in 'NBR' and callable(globals()[name]) else man(name, SIZE[name[-1]])
