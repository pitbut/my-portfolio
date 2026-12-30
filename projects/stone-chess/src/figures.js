// Фигуры: готовая лепка из models.js (см. tools/sculpt), кости и каменный материал
import * as THREE from 'three';
const { PI } = Math, V3 = THREE.Vector3;
export const ARMIES = {
  rus: { name: 'Русь', cloth: ['#b4483c', '#7c2826'], who: ['дружинник', 'богатырь', 'волхв', 'ладья', 'царица', 'князь'] },
  greece: { name: 'Греция', cloth: ['#5f80a3', '#34598a'], who: ['гоплит', 'кентавр', 'жрец', 'циклоп', 'амазонка', 'царь'] },
  india: { name: 'Индия', cloth: ['#c58a4e', '#8c4f22'], who: ['воин с саблей', 'всадник', 'боевой слон', 'колесница', 'рани', 'раджа'] },
  europe: { name: 'Европа', cloth: ['#7c6a9c', '#57428a'], who: ['алебардист', 'рыцарь', 'епископ', 'осадная башня', 'королева', 'король'] },
};

// ---------- Загрузка лепки ----------
// L — лёгкая сетка для доски, D — подробная для боя. Кости: имя, родитель, место, поза покоя, обратная матрица привязки
const cache = {};
function unpack(m) {
  const s = atob(m.d), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); m.d = null; const { n, t } = m; let o = 0; const cut = k => b.slice(o, o += k);
  const p = new Uint16Array(cut(n * 6).buffer), ix = new Uint16Array(cut(t * 6).buffer), nq = new Int8Array(cut(n * 3).buffer), mt = cut(n), ao = cut(n), si = cut(n * 3), sw = cut(n * 2);
  const P = new Float32Array(n * 3), N = new Int8Array(n * 4), A = new Uint8Array(n * 4), I = new Uint8Array(n * 4), W = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) { P[i * 3 + k] = p[i * 3 + k] / 65535 * m.s + m.lo[k]; N[i * 4 + k] = nq[i * 3 + k]; I[i * 4 + k] = si[i * 3 + k]; }
    A[i * 4] = mt[i]; A[i * 4 + 1] = ao[i]; W[i * 4 + 1] = sw[i * 2]; W[i * 4 + 2] = sw[i * 2 + 1]; W[i * 4] = 255 - sw[i * 2] - sw[i * 2 + 1];
  }
  const g = new THREE.BufferGeometry(), pos = new THREE.BufferAttribute(P, 3); g.setAttribute('position', pos); g.setAttribute('org', pos); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('ma', new THREE.BufferAttribute(A, 4));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4, true)); g.setIndex(new THREE.BufferAttribute(ix, 1)); return g;
}
export function blueprint(army, type) {
  return cache[army + type] ??= (() => {
    const m = window.STONE_MODELS[army + type], order = m.bones.map(b => b[0]), rest = Object.fromEntries(m.bones.map(b => [b[0], b[3]])); let hi, pieces;
    return { kind: m.kind, height: m.height, order, rest, geo: unpack(m.L), get hi() { return hi ??= unpack(m.D); }, get pieces() { return pieces ??= shards(this.hi, order); },
      inverses: m.bones.map(b => new THREE.Matrix4().set(...b[4], 0, 0, 0, 1)),
      skeleton() { const o = {}; for (const [n, par, p] of m.bones) { const b = o[n] = new THREE.Bone(); b.name = n; b.position.set(...p); if (par) o[par].add(b); } return o; } };
  })();
}
// Осколки: треугольники каждой кости делятся на куски вокруг случайных центров
function shards(g, order) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, A = g.attributes.ma.array, I = g.attributes.skinIndex.array, ix = g.index.array, by = {}, out = []; let seed = 9; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let t = 0; t < ix.length; t += 3) (by[I[ix[t] * 4]] ??= []).push(t);
  for (const b in by) {
    const T = by[b], bx = new THREE.Box3(), v = new V3(); for (const t of T) bx.expandByPoint(v.fromArray(P, ix[t] * 3)); const sz = bx.getSize(new V3()), k = Math.max(1, Math.min(9, Math.round((sz.x + sz.y + sz.z) / .3))), C = Array.from({ length: k }, () => new V3().fromArray(P, ix[T[rnd() * T.length | 0]] * 3)), sets = C.map(() => []);
    for (const t of T) { v.fromArray(P, ix[t] * 3); let q = 0, d = 9; C.forEach((c, i) => { const e = c.distanceToSquared(v); if (e < d) { d = e; q = i; } }); sets[q].push(t); }
    for (const s of sets) {
      if (s.length < 6) continue; const map = new Map(), pos = [], org = [], nor = [], ma = [], id = []; for (const t of s) for (let j = 0; j < 3; j++) { const i = ix[t + j]; let q = map.get(i); if (q === undefined) { map.set(i, q = map.size); org.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); nor.push(N[i * 4] / 127, N[i * 4 + 1] / 127, N[i * 4 + 2] / 127); ma.push(A[i * 4], A[i * 4 + 1], 0, 0); } id.push(q); }
      const c = new V3(), n = org.length / 3; for (let i = 0; i < org.length; i++) c.setComponent(i % 3, c.getComponent(i % 3) + org[i] / n); let r = 0; for (let i = 0; i < org.length; i++) { pos.push(org[i] - c.getComponent(i % 3)); r = Math.max(r, Math.abs(pos[i])); }
      const q = new THREE.BufferGeometry(), F = (a, k) => new THREE.Float32BufferAttribute(a, k); q.setAttribute('position', F(pos, 3)); q.setAttribute('org', F(org, 3)); q.setAttribute('normal', F(nor, 3)); q.setAttribute('ma', new THREE.BufferAttribute(new Uint8Array(ma), 4)); q.setIndex(id); out.push({ bone: order[b], geo: q, center: c, size: r * 2 });
    }
  }
  return out;
}

// ---------- Материал: камень с трещинами ----------
function noiseTexture() {
  const N = 256, d = new Uint8Array(N * N * 4); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const grid = n => { const g = Float32Array.from({ length: n * n }, r); return (x, y) => { const fx = x * n / N, fy = y * n / N, i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), q = (p, t) => g[(t % n) * n + p % n]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; };
  const o = [4, 8, 16, 32, 64].map(grid), fine = grid(128), cells = 6, pts = Array.from({ length: cells * cells }, () => [r(), r()]), wob = grid(24), wob2 = grid(24);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0, a = .5; for (const f of o) { v += f(x, y) * a; a *= .5; }
    const px = x * cells / N + (wob(x, y) - .5) * .5, py = y * cells / N + (wob2(x, y) - .5) * .5, ci = Math.floor(px), cj = Math.floor(py); let d1 = 9, d2 = 9;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const q = pts[((cj + j + cells) % cells) * cells + (ci + i + cells) % cells], e = Math.hypot(ci + i + q[0] - px, cj + j + q[1] - py); if (e < d1) { d2 = d1; d1 = e; } else if (e < d2) d2 = e; }
    const i = (y * N + x) * 4; d[i] = v * 255; d[i + 1] = Math.min(1, (d2 - d1) * 2.2) * 255; d[i + 2] = fine(x, y) * 255; d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
let noise; export const getNoise = () => noise ??= noiseTexture();
const SHADER = {
  pars: `uniform sampler2D tN; uniform vec3 pal[8]; uniform float uDmg,uFrost,uRage,uGlow; varying vec2 vMA; varying vec3 vOrg; varying vec3 vON; float gH=0.; float gCr=0.;
vec3 tri(vec3 p, vec3 w){ return texture2D(tN,p.yz).rgb*w.x+texture2D(tN,p.xz).rgb*w.y+texture2D(tN,p.xy).rgb*w.z; }`,
};
export function stoneMaterial(side, army) {
  // камень, металл, ткань, кожа, свечение, кольчуга, волосы, дерево
  const pal = side ? ['#6d7382', '#c27c42', ARMIES[army].cloth[1], '#3d3a3f', '#ff5a1e', '#7f8492', '#33343c', '#5a463a'] : ['#ddd0b6', '#d6ab52', ARMIES[army].cloth[0], '#7d6448', '#8fe3ff', '#a9a69c', '#9c8462', '#8f6c45'];
  const u = { tN: { value: getNoise() }, pal: { value: pal.map(c => new THREE.Color(c)) }, uDmg: { value: 0 }, uFrost: { value: 0 }, uRage: { value: 0 }, uGlow: { value: .5 } };
  const m = new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0 }); m.userData.u = u; m.side = THREE.DoubleSide;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 ma; attribute vec3 org; varying vec2 vMA; varying vec3 vOrg; varying vec3 vON;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMA=vec2(ma.x,ma.y/255.); vOrg=org; vON=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + SHADER.pars)
      .replace('#include <color_fragment>', `
int mi=int(vMA.x+.5); float ao=vMA.y; vec3 w=pow(abs(normalize(vON)),vec3(4.)); w/=w.x+w.y+w.z; vec3 n1=tri(vOrg*1.7,w), n2=tri(vOrg*5.1+.37,w);
vec3 base= mi==0?pal[0]:mi==1?pal[1]:mi==2?pal[2]:mi==3?pal[3]:mi==4?pal[4]*.5:mi==5?pal[5]:mi==6?pal[6]:pal[7];
float isM=mi==1?1.:mi==5?.8:0.; float wear=smoothstep(.35,.7,n1.r); base*=mix(mi==0?.8:.74,1.14,wear)*mix(.9,1.08,n2.b); float px=length(fwidth(vOrg));
if(mi==5){ vec2 q=(w.z>max(w.x,w.y)?vOrg.xy:w.x>w.y?vOrg.zy:vOrg.xz)*88.; q.x+=step(1.,mod(q.y,2.))*.5; vec2 f=fract(q)-.5; float rg=smoothstep(.2,.0,abs(length(f)-.33)); float fd=clamp(1.-px*70.,0.,1.); base*=mix(.8,mix(.3,1.35,rg),fd); gH+=rg*.5*fd; }
if(mi==7){ float gr=texture2D(tN,vec2(vOrg.x*9.+vOrg.z*9.,vOrg.y*.8)).r; base*=mix(.62,1.25,gr); gH+=gr*.5; }
if(mi==2){ float fd=clamp(1.-px*110.,0.,1.); base*=1.-.16*fd*(sin(vOrg.y*620.)*sin((vOrg.x+vOrg.z)*620.)); }
base*=mix(vec3(.42,.36,.36),vec3(1.),smoothstep(.0,.72,ao)); base*=mix(1.,1.12,smoothstep(.86,1.,ao));
base=mix(base, base*.45, (1.-smoothstep(0.,.35,vOrg.y))*.4*n1.b);
float cg=w.x>w.y&&w.x>w.z?texture2D(tN,vOrg.yz*2.1).g:w.y>w.z?texture2D(tN,vOrg.xz*2.1).g:texture2D(tN,vOrg.xy*2.1).g; float dz=n2.r*.45+n1.r*.8; float crk=(1.-smoothstep(.03,.12,cg))*smoothstep(.0,.14,dz-(1.02-uDmg)); gCr=crk;
base=mix(base,base*.1,gCr*.92); gH+=(n1.r*.5+n2.r*.35+n2.b*.12)*(mi==0?.55:mi==6||mi==2?.3:.45)-gCr*.3;
base=mix(base,mix(vec3(.42,.72,.95),vec3(.9,.97,1.),n2.r),uFrost*.85);
diffuseColor.rgb=base;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mi==0?mix(.78,.56,wear):mix(mix(.95,.8,wear),mix(.5,.27,wear),isM); roughnessFactor=mix(roughnessFactor,.18,uFrost);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=isM*.85*(1.-uFrost)*(1.-gCr);')
      .replace('#include <normal_fragment_maps>', `{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1)*faceDirection; vec3 g=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2)*mix(.011,.004,isM); normal=normalize(abs(dt)*normal-g); }`)
      .replace('#include <aomap_fragment>', 'float aoK=smoothstep(.0,.9,ao); reflectedLight.indirectDiffuse*=aoK; reflectedLight.indirectSpecular*=aoK*aoK;')
      .replace('#include <emissivemap_fragment>', 'if(mi==4) totalEmissiveRadiance+=pal[4]*uGlow*2.2; totalEmissiveRadiance+=vec3(1.,.16,.03)*uRage*(gCr*2.5+pow(1.-abs(dot(normalize(vViewPosition),normal)),3.)*1.1); totalEmissiveRadiance+=vec3(.1,.3,.5)*uFrost*.35;');
  };
  m.customProgramCacheKey = () => 'stone'; return m;
}

// ---------- Экземпляр фигуры ----------
const E = new THREE.Euler();
export class Figure {
  constructor(army, type, side) {
    this.army = army; this.type = type; this.side = side; const bp = this.bp = blueprint(army, type); this.kind = bp.kind;
    this.mat = stoneMaterial(side, army); this.u = this.mat.userData.u; this.dmg = 0; this.b = bp.skeleton();
    this.mesh = new THREE.SkinnedMesh(bp.geo, this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.add(this.b.root);
    this.mesh.bind(new THREE.Skeleton(bp.order.map(n => this.b[n]), bp.inverses), new THREE.Matrix4());
    this.g = new THREE.Group(); this.g.add(this.mesh); this.g.rotation.y = side ? 0 : PI; this.scale = 1;
    this.height = bp.height; this.base = {}; for (const n of bp.order) this.base[n] = this.b[n].position.clone();
    this.pose();
  }
  // подробная сетка — только на время боя
  detail(on) { this.mesh.geometry = on ? this.bp.hi : this.bp.geo; }
  quat(n, r) { return new THREE.Quaternion().setFromEuler(E.set(r[0], r[1], r[2])); }
  // мгновенно встать в позу покоя
  pose() { for (const n of this.bp.order) { this.b[n].quaternion.copy(this.quat(n, this.bp.rest[n])); this.b[n].position.copy(this.base[n]); this.b[n].scale.setScalar(1); } }
  has(n) { return !!this.b[n]; }
  world(n, off = [0, 0, 0]) { this.g.updateMatrixWorld(true); return new V3(...off).applyMatrix4((this.b[n] || this.b.root).matrixWorld); }
  dispose() { this.g.removeFromParent(); this.mat.dispose(); this.mesh.skeleton.dispose(); }
}
