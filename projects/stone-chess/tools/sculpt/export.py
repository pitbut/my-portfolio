"""Фигура -> две сетки (для доски и для боя), кости и упаковка. python export.py <куда> <имя>..."""
import sys, os, json, base64, time, traceback
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, bpy, beasts
from beasts import *
FIT = dict(indiaB=(.88, -.13), indiaR=(1., -.10), rusR=(.92, -.03), europeR=(.86, 0))
LOD = dict(L=dict(h=3900, m=5600, x=5600), D=dict(h=12500, m=17500, x=18500))
HEIGHT = dict(N=1.2, indiaB=1.38, indiaR=1.18, rusR=1.12, europeR=1.12)
def pose(f, V, W, N=None):
    B = f.bones; G = []; idx = {b['n']: i for i, b in enumerate(B)}; O = np.zeros_like(V); M = np.zeros_like(V)
    for b in B:
        if b['parent'] is None: R, T = eul(b['rest']), b['P']
        else: p = B[idx[b['parent']]]; PR, PT = G[idx[b['parent']]]; R = PR @ eul(b['rest']); T = PT + PR @ (p['R'].T @ (b['P'] - p['P']))
        G.append((R, T))
    for i, (b, (R, T)) in enumerate(zip(B, G)):
        w = W[:, i:i + 1]
        if w.max() <= 0: continue
        A = R @ b['R'].T; O += w * ((V - b['P']) @ A.T + T)
        if N is not None: M += w * (N @ A.T)
    return (O, nrm(M)) if N is not None else O
def split(V, F, cos=.62):
    """Нормали с острыми рёбрами: на каждый угол треугольника своя"""
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); u = nrm(fn); C = np.zeros((len(F), 3, 3)); inc = [[] for _ in range(len(V))]
    for i, f in enumerate(F):
        for v in f: inc[v].append(i)
    inc = [np.array(x, int) for x in inc]
    for i, f in enumerate(F):
        for k in range(3): j = inc[f[k]]; C[i, k] = (fn[j] * (u[j] @ u[i] > cos)[:, None]).sum(0)
    return nrm(C + 1e-12)
def groups(f):
    g = {}
    for p in f.parts:
        if not len(p['F']): continue
        ext = np.ptp(p['V'], axis=0).max(); tiny = ext < .028 and not p.get('big'); g.setdefault((p['mat'], round(p.get('pri', 1.), 1), tiny), []).append(p)
    return g
def lod(f, total):
    G = groups(f); A = {}
    for k, ps in G.items():
        V, F = join(*[(p['V'], p['F']) for p in ps]); W = np.concatenate([p['w'] for p in ps]); area = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1).sum() / 2; head = 1.
        A[k] = (V, F, W, (area + .012) ** .62 * k[1] * (.55 if k[2] else 1), ps)
    s = sum(a[3] for a in A.values()); out = []; left = total; need = {k: a[3] / s * total for k, a in A.items()}
    for _ in range(6):  # лишнее от мелких групп отдаём крупным
        over = sum(max(0, need[k] - len(A[k][1])) for k in A); fr = [k for k in A if need[k] < len(A[k][1])]; need = {k: min(n, len(A[k][1])) for k, n in need.items()}
        if over < 5 or not fr: break
        q = sum(need[k] for k in fr)
        for k in fr: need[k] += over * need[k] / q
    for k, (V, F, W, _, ps) in A.items():
        n = int(need[k]); 
        if k[2] and n / len(ps) < 10: ps = ps[::max(2, int(10 * len(ps) / max(n, 1)))] if n > 10 else []
        if not ps: continue
        if k[2]: V, F = join(*[(p['V'], p['F']) for p in ps]); W = np.concatenate([p['w'] for p in ps])
        wV, wF = V, F
        # тело: лицо и кисти важнее — оставляем вдвое гуще
        v, t = weld(wV, wF, 1e-5); v, t = decimate(v, t, max(12, n)); t = clean(t)
        if not len(t): continue
        C = split(v, t, .5 if k[0] in (METAL, WOOD, LEATHER) else .2); HN = normals(V, F); kd = cKDTree(V); flat = v[t].reshape(-1, 3); c = C.reshape(-1, 3); d, ii = kd.query(flat, 8); cand = HN[ii]; dot = (cand * c[:, None]).sum(2) - d * 12; b = dot.argmax(1); hn = cand[np.arange(len(b)), b]; good = (hn * c).sum(1) > .72; nn = np.where(good[:, None], hn, c); w = W[ii[:, 0]]
        out.append((flat, nn, w, np.full(len(flat), k[0])))
    V, N, W, M = (np.concatenate([o[i] for o in out]) for i in range(4)); return V, nrm(N), W, M
def pack(f, name, total, HV, HF):
    V, N, W, M = lod(f, total); q = np.argsort(-W, 1)[:, :3]; w = np.take_along_axis(W, q, 1); w /= w.sum(1, keepdims=True) + 1e-9
    nq = np.round(N * 127).astype(np.int8); wq = np.round(w[:, 1:] * 255).astype(np.uint8); q = np.where(np.c_[np.ones(len(w), bool), wq > 0], q, 0).astype(np.uint8)
    lo, hi = V.min(0), V.max(0); S = (hi - lo).max(); pq = np.round((V - lo) / S * 65535).astype(np.uint16)
    key = np.c_[pq.astype(int), (nq // 9).astype(int), M, q, wq // 32]; _, i, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.reshape(-1)
    # порядок вершин по первому появлению
    first = np.full(len(i), len(inv)); np.minimum.at(first, inv, np.arange(len(inv))); o = np.argsort(first); r = np.empty(len(o), int); r[o] = np.arange(len(o)); i = i[o]; I = r[inv].reshape(-1, 3); I = I[(I[:, 0] != I[:, 1]) & (I[:, 1] != I[:, 2]) & (I[:, 0] != I[:, 2])]
    PV, PN = pose(f, V[i], W[i], N[i]); a = shade(PV, PN, HV, HF); n = len(i); assert n < 65536
    raw = pq[i].tobytes() + I.astype(np.uint16).tobytes() + nq[i].tobytes() + M[i].astype(np.uint8).tobytes() + np.round(a * 255).astype(np.uint8).tobytes() + q[i].tobytes() + wq[i].tobytes()
    return dict(n=n, t=len(I), lo=[round(float(x), 5) for x in lo], s=round(float(S), 5), d=base64.b64encode(raw).decode()), PV
def shade(V, N, HV, HF, rays=22):
    """Затенение в позе покоя: дальнее (под плащом, между ног) и ближнее (складки)"""
    from mathutils.bvhtree import BVHTree
    b = BVHTree.FromPolygons(HV.tolist(), HF.tolist()); D = nrm(np.random.RandomState(1).normal(size=(rays, 3))); o = np.zeros(len(V)); floor = 0.
    for i in range(len(V)):
        d = nrm(D * np.where(D @ N[i] < 0, -1, 1)[:, None] + N[i] * .4); p = (V[i] + N[i] * .006).tolist(); h = 0.
        for q in d.tolist():
            x = b.ray_cast(p, q, .30)
            if x[0] is not None: h += 1 - x[3] / .30 * .7
            elif q[1] < 0 and V[i, 1] < .3 and -V[i, 1] / q[1] < .3: h += .5
        o[i] = 1 - h / rays
    return np.clip(o, .04, 1) ** 1.15
def run(name):
    f = beasts.make(name); typ = name[-1]; k, dz = FIT.get(name, (1., 0))
    for p in f.parts: p['V'] = p['V'] * k + [0, 0, dz * k]
    for b in f.bones[1:]: b['P'] = b['P'] * k + [0, 0, dz * k]
    f.bones[0]['P'] = np.zeros(3)
    flipped = 0
    for p in f.parts:  # замкнутые детали, вывернутые наизнанку
        if p.get('under') or p.get('cover'): continue  # одежда — двойная оболочка, её не трогаем
        v, t = weld(p['V'], p['F'], 1e-6)
        if not len(t): continue
        c = v - v.mean(0); vol = (c[t[:, 0]] * np.cross(c[t[:, 1]], c[t[:, 2]])).sum(); box = np.prod(np.ptp(v, axis=0) + 1e-4)
        if len(border(t)) < .12 * len(v) and vol < -.02 * box: p['F'] = p['F'][:, ::-1]; flipped += 1
    # тяжёлая сетка для затенения
    HV, HF = join(*[(p['V'], p['F']) for p in f.parts]); HW = np.concatenate([p['w'] for p in f.parts]); PV = pose(f, HV, HW)
    c = 'h' if typ in 'PBQK' or name == 'greeceR' else 'm' if typ == 'N' else 'x'; L, P1 = pack(f, name, LOD['L'][c], PV, HF); D, P2 = pack(f, name, LOD['D'][c], PV, HF); ns = [b['n'] for b in f.bones]
    has = lambda n: n in ns; kind = 'tower' if has('gate') else 'boat' if has('wa1') else 'elephant' if has('tr1') else 'chariot' if has('car') else 'rider' if has('body') else 'human'
    B = []
    for b in f.bones:
        par = next((x for x in f.bones if x['n'] == b['parent']), None); pos = b['P'] if par is None else par['R'].T @ (b['P'] - par['P']); T = np.eye(4); T[:3, :3] = b['R'].T; T[:3, 3] = -b['R'].T @ b['P']; B.append([b['n'], b['parent'], [round(float(x), 5) for x in pos], b['rest'], [round(float(x), 5) for x in T[:3].reshape(-1)]])
    H = HEIGHT.get(name) or HEIGHT.get(typ) or beasts.SIZE[typ]; return dict(kind=kind, height=H, bones=B, L=L, D=D), P2
def man_r(): return man('greeceR', 1.22)
beasts.greeceR = man_r
if __name__ == '__main__':
    for n in sys.argv[2:]:
        bpy.ops.wm.read_factory_settings(use_empty=True); t = time.time()
        try: m, P = run(n); json.dump(m, open(os.path.join(sys.argv[1], n + '.json'), 'w'), separators=(',', ':')); print('OK', n, f"{time.time() - t:.0f}с", m['L']['t'], m['L']['n'], m['D']['t'], m['D']['n'], len(m['L']['d']) // 1024, len(m['D']['d']) // 1024, 'габарит', P.min(0).round(2), P.max(0).round(2), len(m['bones']), flush=True)
        except Exception: print('FAIL', n); traceback.print_exc()
