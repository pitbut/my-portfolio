// Каменные фигуры: собираются из примитивов в один SkinnedMesh (жёсткий скиннинг, один вызов отрисовки).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const { PI } = Math, V3 = THREE.Vector3;
// Номера материалов в палитре: камень, металл, ткань, тёмный камень, свечение
const S = 0, M = 1, C = 2, D = 3, G = 4;

const cyl = (a, b, h, n = 12) => new THREE.CylinderGeometry(a, b, h, n);
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const sph = (r, n = 14) => new THREE.SphereGeometry(r, n, Math.ceil(n * .7));
const cone = (r, h, n = 12) => new THREE.ConeGeometry(r, h, n);
const tor = (r, t, arc = PI * 2, n = 18) => new THREE.TorusGeometry(r, t, 6, n, arc);
const lathe = (pts, n = 16) => new THREE.LatheGeometry((pts[0][1] > pts[pts.length - 1][1] ? [...pts].reverse() : pts).map(p => new THREE.Vector2(...p)), n);
const dome = (r, a = PI / 2, n = 16) => new THREE.SphereGeometry(r, n, 8, 0, PI * 2, 0, a);
const ext = (pts, d) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 4 }); g.translate(0, 0, -d / 2); return g; };
const tube = (pts, r, n = 14, m = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V3(...p))), n, r, m);

class Kit {
  constructor() { this.bones = {}; this.order = []; this.parts = []; this.rest = {}; this.bone('root', null, [0, 0, 0]); }
  bone(n, parent, pos, rot = [0, 0, 0]) {
    const b = new THREE.Bone(); b.name = n; b.position.set(...pos);
    if (parent) this.bones[parent].add(b);
    this.bones[n] = b; this.order.push(n); this.rest[n] = rot; return n;
  }
  add(bone, geo, mat = S, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) {
    if (typeof scl === 'number') scl = [scl, scl, scl];
    const m = new THREE.Matrix4().compose(new V3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new V3(...scl));
    this.parts.push({ bone, geo: (geo.index ? geo.toNonIndexed() : geo).applyMatrix4(m), mat }); return this;
  }
  finish(extra) {
    this.bones.root.updateMatrixWorld(true);
    const geos = this.parts.map(p => {
      const g = p.geo, n = g.attributes.position.count, bi = this.order.indexOf(p.bone);
      g.applyMatrix4(this.bones[p.bone].matrixWorld);
      const out = new THREE.BufferGeometry();
      out.setAttribute('position', g.attributes.position); out.setAttribute('normal', g.attributes.normal);
      out.setAttribute('mat', new THREE.BufferAttribute(new Float32Array(n).fill(p.mat), 1));
      out.setAttribute('org', g.attributes.position.clone());
      p.geo = out;
      const s = out.clone(), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) { si[i * 4] = bi; sw[i * 4] = 1; }
      s.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); s.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
      return s;
    });
    const geo = mergeGeometries(geos);
    const pieces = this.parts.map(p => {
      p.geo.computeBoundingBox(); const c = p.geo.boundingBox.getCenter(new V3()), size = p.geo.boundingBox.getSize(new V3());
      p.geo.translate(-c.x, -c.y, -c.z); return { bone: p.bone, geo: p.geo, center: c, size: size.length() };
    });
    geo.computeBoundingBox();
    return { geo, pieces, order: this.order, proto: this.bones, rest: this.rest, height: geo.boundingBox.max.y, ...extra };
  }
}

// ---------- Оружие: растёт вдоль +Z кости, рукоять в нуле ----------
const X90 = [PI / 2, 0, 0];
const WEAPONS = {
  axe(k, b, s) {
    k.add(b, cyl(.013 * s, .015 * s, .62 * s, 8), D, [0, 0, .14 * s], X90);
    k.add(b, ext([[0, -.05], [.06, -.035], [.17, -.12], [.2, 0], [.17, .1], [.06, .04], [0, .05]].map(p => p.map(v => v * s)), .022 * s), M, [0, .01 * s, .38 * s], [PI / 2, -PI / 2, 0]);
    k.add(b, sph(.022 * s, 8), M, [0, 0, .46 * s]);
  },
  sword(k, b, s, l = .5) {
    k.add(b, ext([[-.026, 0], [.026, 0], [.02, l * .86], [0, l], [-.02, l * .86]].map(p => p.map(v => v * s)), .013 * s), M, [0, 0, .06 * s], X90);
    k.add(b, box(.17 * s, .028 * s, .028 * s), D, [0, 0, .055 * s]);
    k.add(b, cyl(.014 * s, .014 * s, .1 * s, 8), D, [0, 0, 0], X90);
    k.add(b, sph(.024 * s, 8), M, [0, 0, -.06 * s]);
  },
  sabre(k, b, s) {
    k.add(b, ext([[-.02, 0], [.022, 0], [.045, .16], [.035, .3], [-.045, .48], [-.01, .3], [-.003, .15]].map(p => p.map(v => v * s)), .013 * s), M, [0, 0, .05 * s], [PI / 2, -PI / 2, 0]);
    k.add(b, cyl(.04 * s, .04 * s, .016 * s, 10), M, [0, 0, .045 * s], X90);
    k.add(b, cyl(.014 * s, .014 * s, .1 * s, 8), D, [0, 0, 0], X90);
  },
  spear(k, b, s) {
    k.add(b, cyl(.012 * s, .012 * s, 1.0 * s, 8), D, [0, 0, .12 * s], X90);
    k.add(b, cone(.036 * s, .17 * s, 4), M, [0, 0, .7 * s], X90); k.add(b, cyl(.02 * s, .02 * s, .05 * s, 8), M, [0, 0, .6 * s], X90);
  },
  halberd(k, b, s) {
    k.add(b, cyl(.013 * s, .013 * s, .98 * s, 8), D, [0, 0, .14 * s], X90);
    k.add(b, cone(.024 * s, .2 * s, 4), M, [0, 0, .72 * s], X90);
    k.add(b, ext([[0, -.06], [.12, -.12], [.15, 0], [.12, .1], [0, .05], [-.11, .0]].map(p => p.map(v => v * s)), .018 * s), M, [0, 0, .55 * s], [PI / 2, -PI / 2, 0]);
  },
  mace(k, b, s) {
    k.add(b, cyl(.015 * s, .017 * s, .42 * s, 8), D, [0, 0, .12 * s], X90); k.add(b, sph(.075 * s, 10), M, [0, 0, .37 * s]);
    for (let i = 0; i < 6; i++) { const a = i * PI / 3; k.add(b, cone(.02 * s, .055 * s, 5), M, [Math.cos(a) * .085 * s, Math.sin(a) * .085 * s, .37 * s], [0, 0, a - PI / 2]); }
    k.add(b, cone(.022 * s, .06 * s, 5), M, [0, 0, .46 * s], X90);
  },
  lance(k, b, s) {
    k.add(b, cyl(.012 * s, .026 * s, 1.25 * s, 8), D, [0, 0, .3 * s], X90); k.add(b, cone(.032 * s, .2 * s, 5), M, [0, 0, 1.0 * s], X90);
    k.add(b, ext([[0, 0], [.2, .05], [0, .12]].map(p => p.map(v => v * s)), .008 * s), C, [0, 0, .75 * s], X90);
  },
  staff(k, b, s, o = {}) {
    k.add(b, tube([[0, 0, -.5], [.012, 0, -.1], [-.012, 0, .25], [0, 0, .5]].map(p => p.map(v => v * s)), .017 * s, 12, 7), D);
    if (o.top === 'cross') { k.add(b, tor(.07 * s, .012 * s, PI * 1.6), M, [0, 0, .57 * s], [PI / 2, 0, 0]); k.add(b, sph(.034 * s, 10), G, [0, 0, .57 * s]); }
    else if (o.top === 'bolt') { k.add(b, ext([[0, .16], [-.05, .03], [-.005, .03], [-.03, -.1], [.055, .06], [.008, .06], [.04, .16]].map(p => p.map(v => v * s)), .02 * s), G, [0, 0, .55 * s], X90); }
    else { for (let i = 0; i < 3; i++) k.add(b, tube([[0, 0, .45], [Math.cos(i * 2.1) * .07, Math.sin(i * 2.1) * .07, .53], [Math.cos(i * 2.1) * .04, Math.sin(i * 2.1) * .04, .64]].map(p => p.map(v => v * s)), .011 * s, 6, 5), D); k.add(b, sph(.04 * s, 10), G, [0, 0, .55 * s]); }
  },
  club(k, b, s) {
    k.add(b, lathe([[0, -.1], [.03, -.1], [.03, .05], [.055, .3], [.095, .5], [.085, .62], [0, .66]].map(p => p.map(v => v * s)), 9), D, [0, 0, 0], X90);
    for (let i = 0; i < 7; i++) { const a = i * 2.4, z = .32 + i * .042; k.add(b, cone(.016 * s, .06 * s, 5), M, [Math.cos(a) * .085 * s, Math.sin(a) * .085 * s, z * s], [0, 0, a - PI / 2]); }
  },
  bow(k, b, s) { k.add(b, tor(.24 * s, .012 * s, PI, 16), D, [0, -.05 * s, 0], [0, PI / 2, 0]); k.add(b, cyl(.003 * s, .003 * s, .48 * s, 4), M, [0, -.05 * s, 0], [PI / 2, 0, 0]); },
};
// ---------- Щиты: лицевая сторона вдоль −Y предплечья ----------
const F = [PI / 2, 0, 0];
const SHIELDS = {
  drop(k, b, s, y) { const g = ext([[0, -.3], [.09, -.12], [.13, .06], [.1, .16], [0, .19], [-.1, .16], [-.13, .06], [-.09, -.12]].map(p => p.map(v => v * s)), .024 * s); k.add(b, g, C, [0, y, 0], F); k.add(b, sph(.04 * s, 10), M, [0, y - .012 * s, -.04 * s]); k.add(b, box(.02 * s, .03 * s, .42 * s), M, [0, y - .004 * s, .04 * s]); },
  round(k, b, s, y) { k.add(b, dome(.3 * s, .6, 20), M, [0, y + .22 * s, 0], [PI, 0, 0]); k.add(b, tor(.168 * s, .016 * s, PI * 2, 22), D, [0, y - .028 * s, 0], F); k.add(b, dome(.12 * s, .8, 12), C, [0, y + .03 * s, 0], [PI, 0, 0], [1, 1.2, 1]); },
  dhal(k, b, s, y) { k.add(b, dome(.19 * s, .8, 18), C, [0, y + .11 * s, 0], [PI, 0, 0]); for (let i = 0; i < 4; i++) k.add(b, sph(.018 * s, 8), M, [Math.cos(i * PI / 2 + .8) * .06 * s, y - .06 * s, Math.sin(i * PI / 2 + .8) * .06 * s]); k.add(b, tor(.135 * s, .01 * s), M, [0, y - .02 * s, 0], F); },
  heater(k, b, s, y) { const g = ext([[0, -.22], [.1, -.08], [.13, .14], [-.13, .14], [-.1, -.08]].map(p => p.map(v => v * s)), .026 * s); k.add(b, g, C, [0, y, 0], F); k.add(b, box(.035 * s, .034 * s, .3 * s), M, [0, y, .02 * s]); k.add(b, box(.21 * s, .034 * s, .035 * s), M, [0, y, -.05 * s]); },
};
// ---------- Головные уборы ----------
const HATS = {
  shelom(k, s) { k.add('head', lathe([[.088, 0], [.092, .03], [.078, .09], [.035, .15], [.012, .2], [.005, .27], [0, .28]].map(p => p.map(v => v * s))), M, [0, .1 * s, 0]); k.add('head', tor(.09 * s, .01 * s), D, [0, .108 * s, 0], F); k.add('head', box(.018 * s, .07 * s, .014 * s), M, [0, .085 * s, .09 * s]); k.add('head', cyl(.088 * s, .115 * s, .11 * s, 14, 1), D, [0, .03 * s, -.015 * s]); },
  corinth(k, s, c = true) { k.add('head', lathe([[.082, -.07], [.09, .02], [.098, .06], [.082, .13], [.04, .17], [0, .18]].map(p => p.map(v => v * s))), M, [0, .04 * s, 0]); k.add('head', box(.022 * s, .12 * s, .03 * s), D, [0, .045 * s, .085 * s]); k.add('head', box(.11 * s, .02 * s, .03 * s), D, [0, .085 * s, .082 * s]);
    if (c) k.add('head', ext([[-.13, .02], [-.16, .12], [-.09, .23], [.03, .26], [.11, .19], [.09, .13], [0, .17], [-.08, .11]].map(p => p.map(v => v * s)), .03 * s), C, [0, .06 * s, 0], [0, -PI / 2, 0]); },
  turban(k, s, f) { for (let i = 0; i < 4; i++) k.add('head', tor((.075 - i * .012) * s, .034 * s, PI * 2, 16), C, [0, (.115 + i * .03) * s, 0], [PI / 2 + (i % 2 ? .16 : -.16), 0, 0]); k.add('head', sph(.024 * s, 10), M, [0, .15 * s, .1 * s]); if (f) k.add('head', ext([[0, 0], [.03, .07], [0, .17], [-.03, .07]].map(p => p.map(v => v * s)), .01 * s), M, [0, .16 * s, .095 * s]); },
  bucket(k, s) { k.add('head', cyl(.083 * s, .09 * s, .19 * s, 14), M, [0, .07 * s, 0]); k.add('head', dome(.083 * s, PI / 2, 14), M, [0, .165 * s, 0], [0, 0, 0], [1, .4, 1]); k.add('head', box(.13 * s, .014 * s, .02 * s), D, [0, .1 * s, .082 * s]); k.add('head', box(.016 * s, .17 * s, .02 * s), D, [0, .06 * s, .088 * s]); },
  kettle(k, s) { k.add('head', lathe([[.15, 0], [.085, .035], [.08, .08], [.04, .125], [0, .135]].map(p => p.map(v => v * s))), M, [0, .1 * s, 0]); k.add('head', cyl(.08 * s, .11 * s, .1 * s, 12), D, [0, .02 * s, -.012 * s]); },
  hood(k, s) { k.add('head', lathe([[.13, -.09], [.1, 0], [.105, .08], [.07, .16], [.02, .22], [0, .23]].map(p => p.map(v => v * s))), C, [0, .02 * s, -.03 * s]); },
  mitre(k, s) { for (const z of [-1, 1]) k.add('head', ext([[-.085, 0], [.085, 0], [.1, .12], [0, .28], [-.1, .12]].map(p => p.map(v => v * s)), .03 * s), C, [0, .11 * s, z * .042 * s], [z * .12, 0, 0]); k.add('head', cyl(.09 * s, .09 * s, .035 * s, 14), M, [0, .125 * s, 0]); k.add('head', box(.025 * s, .2 * s, .012 * s), M, [0, .22 * s, .078 * s], [.12, 0, 0]); },
  laurel(k, s) { k.add('head', sph(.092 * s, 12), D, [0, .1 * s, -.012 * s], [0, 0, 0], [1, .85, 1]); for (let i = 0; i < 12; i++) { const a = -1.2 + i * .22 - PI / 2 + 1.2 - 1.2 + (i > 5 ? 3.0 : 0); k.add('head', sph(.022 * s, 6), M, [Math.cos(a) * .095 * s, .125 * s, Math.sin(a) * .095 * s], [0, -a, .6], [.5, 1.4, .8]); } },
  crown(k, s, n = 8, h = .1) { if (n === true) n = 8; k.add('head', cyl(.096 * s, .086 * s, .05 * s, 18), M, [0, .13 * s, 0]); for (let i = 0; i < n; i++) { const a = i / n * PI * 2; k.add('head', cone(.034 * s, h * s, 4), M, [Math.sin(a) * .09 * s, (.15 + h / 2) * s, Math.cos(a) * .09 * s]); k.add('head', sph(.013 * s, 6), M, [Math.sin(a) * .09 * s, (.155 + h) * s, Math.cos(a) * .09 * s]); } },
  kokoshnik(k, s) { k.add('head', ext([[-.14, 0], [.14, 0], [.17, .09], [.1, .19], [0, .27], [-.1, .19], [-.17, .09]].map(p => p.map(v => v * s)), .026 * s), M, [0, .08 * s, .0], [-.12, 0, 0]); for (let i = -2; i < 3; i++) k.add('head', sph(.017 * s, 7), G, [i * .05 * s, (.2 - Math.abs(i) * .03) * s, .022 * s]); k.add('head', lathe([[.12, -.24], [.1, -.05], [.09, .08], [0, .12]].map(p => p.map(v => v * s))), C, [0, .04 * s, -.045 * s]); },
  shapka(k, s) { k.add('head', tor(.085 * s, .032 * s), D, [0, .12 * s, 0], F); k.add('head', lathe([[.085, 0], [.08, .06], [.04, .13], [.0, .16]].map(p => p.map(v => v * s))), M, [0, .13 * s, 0]); k.add('head', sph(.024 * s, 8), G, [0, .3 * s, 0]); k.add('head', cone(.014 * s, .06 * s, 6), M, [0, .34 * s, 0]); },
};

function human(k, o) {
  const s = o.s || 1, w = o.w || 1, y = o.y ?? .47 * s, fem = o.fem;
  const hx = .07 * s * Math.min(w, 1.3), ax = .135 * s * w * (fem ? .88 : 1);
  k.bone('hips', o.parent || 'root', [0, y, o.z || 0]); k.bone('spine', 'hips', [0, .05 * s, 0]); k.bone('head', 'spine', [0, .3 * s, .005 * s]);
  k.bone('armR', 'spine', [-ax, .235 * s, 0], [-.3, 0, -.18]); k.bone('foreR', 'armR', [0, -.15 * s, 0], [-1.2, 0, 0]); k.bone('wpn', 'foreR', [0, -.155 * s, 0], [-.05, 0, 0]);
  k.bone('armL', 'spine', [ax, .235 * s, 0], [-.4, 0, .22]); k.bone('foreL', 'armL', [0, -.15 * s, 0], [-1.1, 0, -.25]); k.bone('wpnL', 'foreL', [0, -.155 * s, 0]);
  const L = x => x.map(v => v * s);
  // торс
  if (o.robe) k.add('hips', lathe([[.0, .06], [.105 * w, .05], [.13 * w, -.1], [.17 * w, -.3], [.21 * w, -.455], [.0, -.46]].map(L), 18), C, [0, 0, 0], [0, 0, 0], [1, 1, .85]);
  else k.add('hips', lathe([[0, .06], [.1 * w, .05], [.112 * w, 0], [.135 * w, -.13], [0, -.12]].map(L), 14), o.skirt ?? D, [0, 0, 0], [0, 0, 0], [1, 1, .8]);
  k.add('spine', lathe((fem ? [[0, -.02], [.088, 0], [.078, .06], [.108, .16], [.112, .22], [.05, .275], [0, .28]] : [[0, -.02], [.105, 0], [.112, .08], [.135, .17], [.125, .235], [.055, .285], [0, .29]]).map(p => [p[0] * s * w, p[1] * s]), 16), o.torso ?? S, [0, 0, 0], [0, 0, 0], [1, 1, .72]);
  k.add('spine', cyl(.115 * s * w * (fem ? .8 : 1), .12 * s * w * (fem ? .8 : 1), .035 * s, 16), o.belt ?? M, [0, .0, 0], [0, 0, 0], [1, 1, .78]);
  if (o.mail) for (let i = 0; i < 4; i++) k.add('spine', tor((.118 + (i === 2 ? .012 : i * .005)) * s * w, .009 * s, PI * 2, 16), D, [0, (.05 + i * .05) * s, 0], F, [1, .74, 1]);
  if (o.plate) { k.add('spine', sph(.13 * s, 16), M, [0, .155 * s, .012 * s], [0, 0, 0], [w * .98, .78, .8 * w]); k.add('spine', box(.016 * s, .15 * s, .02 * s), M, [0, .155 * s, .112 * s * w]); for (let i = 0; i < 2; i++) k.add('spine', tor((.118 - i * .004) * s * w, .012 * s, PI * 2, 16), M, [0, (.045 - i * .022 + .02) * s, 0], F, [1, .76, 1]); }
  if (fem) for (const x of [-1, 1]) k.add('spine', sph(.05 * s, 10), o.plate ? M : S, [x * .045 * s, .155 * s, .065 * s]);
  if (o.sun) { k.add('spine', cyl(.055 * s, .055 * s, .02 * s, 14), M, [0, .155 * s, .1 * s * w], F); }
  if (o.collar) k.add('spine', tor(.085 * s, .028 * s), o.collar === true ? M : o.collar, [0, .268 * s, 0], F, [1, .85, 1]);
  if (o.cape) { k.bone('cape', 'spine', [0, .25 * s, -.075 * s * w], [.1, 0, 0]); k.add('cape', ext([[-.12, 0], [.12, 0], [.19, -.35], [.22, -.66], [.07, -.7], [-.07, -.67], [-.22, -.7], [-.19, -.35]].map(p => [p[0] * s * w, p[1] * s * (o.cape === true ? 1 : o.cape)]), .024 * s), C, [0, 0, -.02 * s]); }
  // голова
  k.add('head', cyl(.042 * s, .05 * s, .07 * s, 10), S, [0, -.02 * s, 0]);
  k.add('head', sph(.082 * s, 16), S, [0, .07 * s, 0], [0, 0, 0], [.92, 1.1, 1]);
  k.add('head', cone(.017 * s, .045 * s, 5), S, [0, .062 * s, .085 * s], [.25, 0, 0]);
  k.add('head', box(.09 * s, .016 * s, .025 * s), S, [0, .094 * s, .07 * s]);
  if (o.cyclops) { k.add('head', sph(.034 * s, 12), G, [0, .085 * s, .072 * s]); k.add('head', tor(.036 * s, .011 * s), D, [0, .085 * s, .078 * s]); for (const x of [-1, 1]) k.add('head', cone(.014 * s, .05 * s, 5), M, [x * .035 * s, .035 * s, .08 * s]); k.add('head', cone(.026 * s, .1 * s, 7), M, [0, .165 * s, .05 * s], [.5, 0, 0]); }
  else for (const x of [-1, 1]) k.add('head', sph(.0125 * s, 6), G, [x * .031 * s, .077 * s, .074 * s]);
  if (o.beard) k.add('head', lathe([[0, -.17 * o.beard], [.03, -.11 * o.beard], [.06, -.02], [.062, .02], [0, .03]].map(L), 9), o.beardMat ?? D, [0, .03 * s, .04 * s], [-.12, 0, 0], [1, 1, .7]);
  if (o.mustache) for (const x of [-1, 1]) k.add('head', sph(.024 * s, 7), D, [x * .026 * s, .035 * s, .08 * s], [0, 0, x * -.4], [1.3, .45, .6]);
  if (o.hair) { k.add('head', sph(.093 * s, 12), D, [0, .09 * s, -.022 * s]); k.add('head', tube([[0, .08, -.09], [0, -.03, -.13], [0, -.2, -.1], [0, -.3, -.12]].map(L), .036 * s, 8, 7), D); }
  if (o.hat) for (const h of [].concat(o.hat)) HATS[h](k, s, o.hatArg);
  // руки
  for (const [a, f, x] of [['armR', 'foreR', -1], ['armL', 'foreL', 1]]) {
    const r = s * (fem ? .8 : 1) * w;
    k.add(a, sph(.06 * r, 10), o.shoulder ?? M, [0, 0, 0], [0, 0, 0], [1.1, .95, 1.05]);
    k.add(a, cyl(.047 * r, .04 * r, .15 * s, 9), o.arm ?? S, [0, -.075 * s, 0]);
    k.add(f, sph(.036 * r, 8), S); k.add(f, cyl(.044 * r, .033 * r, .14 * s, 9), o.bracer ?? S, [0, -.07 * s, 0]);
    if (o.sleeve) k.add(f, cone(.062 * r, .15 * s, 9), C, [0, -.05 * s, 0]);
    k.add(f, sph(.04 * r, 8), S, [0, -.155 * s, 0]);
  }
  // ноги
  const ride = o.ride;
  for (const [l, h, x] of [['legR', 'shinR', -1], ['legL', 'shinL', 1]]) {
    k.bone(l, 'hips', [x * hx, -.02 * s, 0], ride ? [-1.0, 0, x * .75] : [0, 0, x * .04]); k.bone(h, l, [0, -.22 * s, 0], ride ? [1.25, 0, 0] : [0, 0, 0]);
    if (o.robe) { k.add(h, box(.06 * s, .03 * s, .12 * s), D, [0, -.21 * s, .05 * s]); continue; }
    const r = s * (fem ? .85 : 1) * Math.min(w, 1.35);
    k.add(l, cyl(.066 * r, .05 * r, .22 * s, 10), o.leg ?? S, [0, -.11 * s, 0]); k.add(h, sph(.052 * r, 8), o.greave ?? S);
    k.add(h, cyl(.053 * r, .038 * r, .2 * s, 10), o.greave ?? S, [0, -.1 * s, 0]); k.add(h, box(.08 * r, .046 * s, .145 * s), D, [0, -.208 * s, .025 * s]);
  }
  if (o.weapon) WEAPONS[o.weapon](k, 'wpn', s * (o.ws || 1), o.wa);
  if (o.weaponL) WEAPONS[o.weaponL](k, 'wpnL', s * (o.ws || 1), o.wa);
  if (o.shield) SHIELDS[o.shield](k, 'foreL', s * (o.shs || 1), -.185 * s);
}

function horse(k, o = {}) {
  const s = o.s || 1, L = x => x.map(v => v * s), parent = o.parent || 'root', q = o.q || '';
  k.bone(q + 'body', parent, [0, .56 * s, (o.z || 0)]);
  k.add(q + 'body', sph(.165 * s, 16), S, [0, 0, 0], [0, 0, 0], [.95, 1, 1.75]);
  k.add(q + 'body', sph(.165 * s, 14), S, L([0, .015, .17]), [0, 0, 0], [.95, 1.08, .95]); k.add(q + 'body', sph(.17 * s, 14), S, L([0, .02, -.18]), [0, 0, 0], [1, 1.05, .95]);
  if (o.cloth) { k.add(q + 'body', cyl(.176 * s, .2 * s, .46 * s, 18, 1), C, L([0, -.02, -.0]), F, [1, 1, 1]); k.add(q + 'body', cyl(.18 * s, .204 * s, .04 * s, 18), M, L([0, -.02, .21]), F); k.add(q + 'body', cyl(.2 * s, .203 * s, .04 * s, 18), M, L([0, -.02, -.22]), F); }
  if (!o.centaur) {
    k.bone(q + 'neck', q + 'body', L([0, .07, .24]), [.55, 0, 0]);
    k.add(q + 'neck', cyl(.062 * s, .115 * s, .34 * s, 12), S, L([0, .14, 0]), [0, 0, 0], [.8, 1, 1.15]);
    for (let i = 0; i < 6; i++) k.add(q + 'neck', box(.028 * s, .075 * s, .075 * s), D, L([0, .06 + i * .055, -.095 + i * .009]), [.35, 0, 0]);
    k.bone(q + 'hd', q + 'neck', L([0, .3, .01]), [.55, 0, 0]);
    k.add(q + 'hd', sph(.08 * s, 12), S, L([0, .015, .02]), [0, 0, 0], [.8, 1, 1.1]);
    k.add(q + 'hd', cyl(.042 * s, .068 * s, .2 * s, 10), S, L([0, -.03, .13]), [PI / 2 + .25, 0, 0], [.85, 1, 1]);
    k.add(q + 'hd', sph(.046 * s, 10), S, L([0, -.055, .225]), [0, 0, 0], [.9, .9, 1]);
    for (const x of [-1, 1]) { k.add(q + 'hd', cone(.022 * s, .085 * s, 5), S, L([x * .038, .105, -.01]), [-.15, 0, x * -.2]); k.add(q + 'hd', sph(.014 * s, 6), G, L([x * .061, .025, .06])); }
    if (o.armor) { k.add(q + 'hd', ext([[-.04, .1], [.04, .1], [.035, -.08], [0, -.12], [-.035, -.08]].map(L), .02 * s), M, L([0, .035, .13]), [-1.2, 0, 0]); if (o.horn) k.add(q + 'hd', cone(.017 * s, .12 * s, 6), M, L([0, .1, .1]), [.7, 0, 0]); }
    else k.add(q + 'hd', tor(.062 * s, .008 * s), M, L([0, -.02, .12]), [.2, 0, 0]);
  }
  k.bone(q + 'tail', q + 'body', L([0, .1, -.33]), [.35, 0, 0]);
  k.add(q + 'tail', tube([[0, 0, 0], [0, -.03, -.07], [0, -.2, -.1], [0, -.38, -.06]].map(L), .038 * s, 10, 7), D); k.add(q + 'tail', cone(.045 * s, .16 * s, 7), D, L([0, -.4, -.055]), [PI, 0, 0]);
  for (const [n, x, z] of [['fr', -1, .2], ['fl', 1, .2], ['br', -1, -.22], ['bl', 1, -.22]]) {
    const bk = z < 0;
    k.bone(q + n, q + 'body', L([x * .085, -.06, z]), [bk ? .12 : 0, 0, 0]); k.bone(q + n + 's', q + n, L([0, -.24, 0]), [bk ? -.12 : 0, 0, 0]);
    k.add(q + n, cyl(.07 * s, .042 * s, .27 * s, 10), S, L([0, -.11, 0]), [0, 0, 0], [.85, 1, bk ? 1.35 : 1.1]); k.add(q + n, sph(.042 * s, 8), S, L([0, -.24, 0]));
    k.add(q + n + 's', cyl(.036 * s, .028 * s, .2 * s, 8), S, L([0, -.1, 0])); k.add(q + n + 's', cyl(.034 * s, .052 * s, .065 * s, 9), D, L([0, -.225, .008])); k.add(q + n + 's', cyl(.044 * s, .044 * s, .02 * s, 9), M, L([0, -.185, 0]));
  }
}

function mount(k, rider, h = {}) {
  horse(k, h); const s = h.s || 1;
  k.add('body', lathe([[0, 0], [.1, .0], [.115, .03], [.08, .045], [0, .03]].map(p => p.map(v => v * s)), 12), D, [0, .15 * s, -.02 * s], [0, 0, 0], [1, 1, 1.2]);
  human(k, { parent: 'body', y: .22 * s, z: -.02 * s, s: .74, ride: true, ...rider });
}

function elephant(k) {
  k.bone('body', 'root', [0, .6, -.04]);
  k.add('body', sph(.27, 18), S, [0, 0, 0], [0, 0, 0], [.92, .98, 1.3]);
  k.add('body', cyl(.274, .3, .36, 20, 1), C, [0, -.01, -.04], F, [.95, 1, 1]); for (const z of [.13, -.21]) k.add('body', cyl(.288, .292, .03, 20), M, [0, -.01, z], F, [.96, 1, 1]);
  k.bone('hd', 'body', [0, .1, .32]);
  k.add('hd', sph(.18, 16), S, [0, .03, .04], [0, 0, 0], [.9, 1.05, .95]); k.add('hd', dome(.12, 1.2), M, [0, .13, .07], [.35, 0, 0], [1, .9, 1]);
  for (const x of [-1, 1]) {
    k.bone(x < 0 ? 'earR' : 'earL', 'hd', [x * .13, .07, -.02], [0, x * -.35, 0]);
    k.add(x < 0 ? 'earR' : 'earL', sph(.15, 12), S, [x * .1, -.04, 0], [0, 0, x * .15], [.85, 1.15, .16]);
    k.add('hd', tube([[x * .08, -.08, .12], [x * .11, -.17, .22], [x * .1, -.14, .33], [x * .08, -.05, .4]], .021, 10, 7), M); k.add('hd', sph(.016, 6), G, [x * .115, .05, .15]);
  }
  k.bone('tr1', 'hd', [0, -.02, .19], [.12, 0, 0]); k.bone('tr2', 'tr1', [0, -.17, .02], [-.1, 0, 0]); k.bone('tr3', 'tr2', [0, -.16, 0], [-.5, 0, 0]);
  k.add('tr1', cyl(.068, .055, .19, 10), S, [0, -.08, 0]); k.add('tr2', sph(.055, 8), S); k.add('tr2', cyl(.054, .042, .17, 10), S, [0, -.08, 0]); k.add('tr3', sph(.042, 8), S); k.add('tr3', cyl(.041, .03, .14, 10), S, [0, -.07, 0]);
  k.add('tr1', tor(.062, .009), M, [0, -.1, 0], F);
  for (const [n, x, z] of [['fr', -1, .2], ['fl', 1, .2], ['br', -1, -.2], ['bl', 1, -.2]]) {
    k.bone(n, 'body', [x * .14, -.14, z]); k.bone(n + 's', n, [0, -.2, 0]);
    k.add(n, cyl(.1, .085, .24, 12), S, [0, -.1, 0]); k.add(n + 's', cyl(.083, .092, .25, 12), S, [0, -.12, 0]); k.add(n + 's', cyl(.09, .09, .03, 12), M, [0, -.13, 0]);
  }
  k.add('body', box(.36, .07, .34), D, [0, .29, -.1]); for (const x of [-1, 1]) for (const z of [-1, 1]) k.add('body', cyl(.014, .014, .34, 6), M, [x * .16, .48, -.1 + z * .15]);
  k.add('body', cone(.3, .16, 4), C, [0, .72, -.1], [0, PI / 4, 0]); k.add('body', sph(.028, 8), M, [0, .82, -.1]); for (const z of [-1, 1]) k.add('body', box(.36, .06, .015), M, [0, .36, -.1 + z * .165]);
  human(k, { parent: 'body', y: .36, z: -.1, s: .5, ride: true, torso: C, hat: 'turban', mustache: 1, weapon: 'spear', arm: S });
}

function boat(k) {
  k.bone('body', 'root', [0, .06, 0]);
  const hull = new THREE.SphereGeometry(.5, 20, 10, 0, PI * 2, PI / 2, PI / 2); k.add('body', hull, D, [0, .36, 0], [0, 0, 0], [.52, .7, .92]);
  for (let i = 0; i < 3; i++) k.add('body', tor(.5, .017, PI * 2, 28), i ? S : M, [0, .36 - i * .09, 0], F, [.53 * (1 - i * i * .035), .93 * (1 - i * i * .035), 1]);
  k.add('body', cyl(.46, .4, .05, 20), S, [0, .33, 0], [0, 0, 0], [.52, 1, .92]);
  for (const x of [-1, 1]) for (let i = -1; i < 2; i++) { k.add('body', cyl(.085, .085, .025, 14), C, [x * .265 * (1 - Math.abs(i) * .12), .33, i * .2], [0, i * .25 * x, PI / 2]); k.add('body', sph(.025, 8), M, [x * .285 * (1 - Math.abs(i) * .12), .33, i * .2]); }
  k.bone('hd', 'body', [0, .34, .42]);
  k.add('hd', tube([[0, -.12, -.04], [0, .05, .06], [0, .25, .07], [0, .36, .0]], .05, 12, 9), S); k.add('hd', sph(.07, 10), S, [0, .4, .03], [0, 0, 0], [.85, .9, 1.2]);
  k.add('hd', cyl(.03, .055, .16, 8), S, [0, .38, .13], [PI / 2 + .15, 0, 0]); k.add('hd', cyl(.022, .035, .11, 8), D, [0, .325, .1], [PI / 2 + .5, 0, 0]);
  for (const x of [-1, 1]) { k.add('hd', cone(.018, .13, 6), M, [x * .04, .48, -.02], [-.6, 0, x * -.25]); k.add('hd', sph(.016, 6), G, [x * .05, .42, .08]); } for (let i = 0; i < 5; i++) k.add('hd', cone(.028, .07, 4), M, [0, .1 + i * .06, .0 + i * .004], [-1.2, 0, 0]);
  k.bone('tail', 'body', [0, .34, -.42]); k.add('tail', tube([[0, -.12, .04], [0, .06, -.05], [0, .24, -.05], [0, .32, .05], [0, .25, .09]], .035, 14, 8), S);
  k.bone('mast', 'body', [0, .34, -.03]); k.add('mast', cyl(.018, .025, .82, 8), D, [0, .4, 0]); k.add('mast', cyl(.012, .012, .52, 6), D, [0, .72, .02], [0, 0, PI / 2]);
  const sail = new THREE.CylinderGeometry(.42, .42, .5, 14, 3, true, -.62, 1.24); k.add('mast', sail, C, [0, .47, -.32], [0, 0, 0], [1, .96, 1]); k.add('mast', sail.clone().scale(-1, 1, 1), C, [0, .47, -.33]); // изнанка
  k.add('mast', cyl(.06, .06, .012, 16), M, [0, .5, .1], F); k.add('mast', sph(.028, 8), M, [0, .82, 0]);
  for (const [i, x, z] of [[1, -.1, .2], [2, .1, .17], [3, -.08, -.2], [4, .1, -.22]]) {
    const b = 'w' + i, a = 'wa' + i; k.bone(b, 'body', [x, .36, z]); k.bone(a, b, [-.05, .13, 0], [-2.3, 0, -.2]);
    k.add(b, cyl(.042, .055, .16, 10), S, [0, .07, 0]); k.add(b, sph(.042, 10), S, [0, .19, 0]); k.add(b, cone(.043, .1, 10), M, [0, .24, 0]); k.add(b, cyl(.02, .017, .1, 7), S, [.055, .09, .02], [-.7, 0, .3]);
    k.add(a, cyl(.02, .016, .12, 7), S, [0, -.06, 0]); k.add(a, cyl(.007, .007, .2, 6), D, [0, -.13, .03], [PI / 2, 0, 0]); k.add(a, ext([[0, -.03], [.06, -.045], [.06, .045], [0, .03]], .012), M, [0, -.13, .12], [PI / 2, -PI / 2, 0]);
  }
}

function tower(k) {
  k.bone('body', 'root', [0, .1, 0]);
  k.add('body', box(.62, .06, .66), D, [0, .04, 0]);
  k.add('body', cyl(.36, .44, .78, 4, 1), S, [0, .45, 0], [0, PI / 4, 0]);
  for (let i = 0; i < 4; i++) k.add('body', cyl(.375 + (3 - i) * .017, .38 + (3 - i) * .017, .025, 4), D, [0, .16 + i * .19, 0], [0, PI / 4, 0]);
  for (const x of [-1, 1]) for (const z of [-1, 1]) k.add('body', box(.045, .82, .045), D, [x * .28, .46, z * .28], [z * -.06, 0, x * .06]);
  k.add('body', cyl(.44, .38, .07, 4), D, [0, .87, 0], [0, PI / 4, 0]);
  for (let i = -1; i < 2; i++) for (const [x, z] of [[i * .22, .27], [i * .22, -.27], [.27, i * .22], [-.27, i * .22]]) if (Math.abs(x) !== Math.abs(z)) k.add('body', box(.12, .12, .075), S, [x, .96, z], [0, Math.abs(x) > Math.abs(z) ? PI / 2 : 0, 0]);
  for (const x of [-1, 1]) { k.add('body', box(.045, .1, .02), G, [x * .13, .69, .275]); k.add('body', box(.02, .12, .05), G, [x * .29, .5, 0]); }
  k.bone('gate', 'body', [0, .5, .29], [0, 0, 0]); k.add('gate', box(.27, .3, .035), C, [0, -.15 + .3, .0]); for (const y of [.06, .24]) k.add('gate', box(.28, .025, .045), M, [0, y, 0]);
  k.bone('ram', 'body', [0, .26, .12]); k.add('ram', cyl(.055, .055, .5, 12), D, [0, 0, .12], F); k.add('ram', cone(.075, .15, 8), M, [0, 0, .44], F); k.add('ram', cyl(.078, .078, .07, 12), M, [0, 0, .33], F);
  for (const [n, x, z] of [['wh1', -1, 1], ['wh2', 1, 1], ['wh3', -1, -1], ['wh4', 1, -1]]) { k.bone(n, 'body', [x * .33, .02, z * .22]); k.add(n, cyl(.12, .12, .06, 14), D, [0, 0, 0], [0, 0, PI / 2]); k.add(n, cyl(.04, .04, .08, 8), M, [0, 0, 0], [0, 0, PI / 2]); k.add(n, box(.07, .2, .03), M); k.add(n, box(.07, .03, .2), M); }
  k.bone('mast', 'body', [0, .9, 0]); k.add('mast', cyl(.012, .015, .4, 6), D, [0, .2, 0]); k.add('mast', ext([[0, 0], [.24, .02], [.17, .08], [.24, .14], [0, .16]], .014), C, [0, .22, 0], [0, -PI / 2, 0]); k.add('mast', sph(.022, 7), M, [0, .41, 0]);
}

function chariot(k) {
  k.bone('car', 'root', [0, .24, -.2]);
  k.add('car', box(.36, .04, .32), D, [0, .02, 0]); const w = new THREE.CylinderGeometry(.22, .2, .25, 16, 1, true, -PI / 2, PI); k.add('car', w, C, [0, .16, .0]); k.add('car', w.clone().scale(-1, 1, 1), C, [0, .16, -.004]);
  k.add('car', tor(.22, .017, PI, 14), M, [0, .29, 0], [PI / 2, 0, 0]); for (const x of [-1, 1]) k.add('car', cyl(.012, .012, .55, 6), D, [x * .13, .02, .36], F);
  k.add('car', cyl(.01, .01, .68, 6), M, [.14, .36, -.12]); k.add('car', lathe([[0, .1], [.03, .08], [.16, 0], [.15, -.02], [0, -.0]], 16), C, [.0, .74, -.08]); k.add('car', cyl(.01, .01, .3, 6), M, [.07, .7, -.1], [0, 0, 1.35]); k.add('car', sph(.02, 7), M, [0, .85, -.08]);
  for (const [n, x] of [['wh1', -1], ['wh2', 1]]) { k.bone(n, 'car', [x * .23, -.04, 0]); k.add(n, tor(.17, .022, PI * 2, 22), D, [0, 0, 0], [0, PI / 2, 0]); k.add(n, cyl(.035, .035, .08, 10), M, [0, 0, 0], [0, 0, PI / 2]); for (let i = 0; i < 4; i++) k.add(n, box(.02, .33, .02), M, [0, 0, 0], [i * PI / 4, 0, 0]); k.add(n, cone(.025, .1, 6), M, [x * .07, 0, 0], [0, 0, -x * PI / 2]); }
  horse(k, { s: .7, z: .24, cloth: true }); human(k, { parent: 'car', y: .27, s: .56, z: .02, torso: C, hat: 'turban', mustache: 1, weaponL: 'bow', weapon: 'sabre', collar: true });
}

// ---------- Составы армий ----------
const RUS = {
  P: k => human(k, { s: .98, mail: 1, hat: 'shelom', beard: .7, weapon: 'axe', shield: 'drop', torso: S }),
  N: k => mount(k, { mail: 1, hat: 'shelom', beard: 1, weapon: 'mace', shield: 'drop', w: 1.12, cape: .7, ws: 1.15 }, { cloth: true }),
  B: k => human(k, { s: 1.24, robe: 1, torso: C, belt: D, hat: 'hood', beard: 1.7, beardMat: S, weapon: 'staff', sleeve: 1, shoulder: C, collar: D }),
  R: boat,
  Q: k => human(k, { s: 1.36, fem: 1, robe: 1, torso: C, hat: 'kokoshnik', hair: 1, collar: true, sun: 1, sleeve: 1, shoulder: C, weapon: 'staff', cape: .9 }),
  K: k => human(k, { s: 1.44, w: 1.12, mail: 1, sun: 1, hat: 'shapka', beard: 1.1, cape: true, collar: D, weapon: 'sword', wa: .62, leg: D }),
};
const GRE = {
  P: k => human(k, { s: .98, torso: M, skirt: C, hat: 'corinth', weapon: 'spear', shield: 'round', greave: M }),
  N: k => { horse(k, { centaur: true }); human(k, { parent: 'body', y: .1, z: .25, s: .86, w: 1.1, ride: false, beard: .9, hat: 'laurel', weapon: 'spear', shield: 'round', shoulder: S, noLegs: true, bracer: M }); },
  B: k => human(k, { s: 1.24, robe: 1, torso: C, belt: M, hat: 'laurel', beard: 1.3, beardMat: S, weapon: 'staff', wa: { top: 'bolt' }, shoulder: S, collar: true }),
  R: k => human(k, { s: 1.28, w: 1.5, cyclops: 1, skirt: C, weapon: 'club', shoulder: S, ws: .95, bracer: D }),
  Q: k => human(k, { s: 1.36, fem: 1, plate: 1, torso: M, skirt: C, hair: 1, hat: 'corinth', weapon: 'spear', shield: 'round', cape: .85, greave: M, shs: .85 }),
  K: k => human(k, { s: 1.44, w: 1.14, plate: 1, torso: M, skirt: C, hat: ['corinth', 'crown'], hatArg: true, beard: .8, cape: true, weapon: 'sword', shield: 'round', greave: M }),
};
const IND = {
  P: k => human(k, { s: .98, torso: S, skirt: C, hat: 'turban', mustache: 1, weapon: 'sabre', shield: 'dhal', sun: 1, shoulder: S, bracer: M }),
  N: k => mount(k, { torso: C, hat: 'turban', hatArg: 1, mustache: 1, weapon: 'lance', shield: 'dhal', collar: true, ws: 1 }, { cloth: true, armor: true }),
  B: elephant, R: chariot,
  Q: k => human(k, { s: 1.36, fem: 1, torso: S, skirt: C, hair: 1, hat: 'crown', hatArg: 6, sun: 1, collar: true, weapon: 'sabre', weaponL: 'sabre', cape: .85, bracer: M, greave: M, ws: 1.15 }),
  K: k => human(k, { s: 1.44, w: 1.14, torso: C, hat: 'turban', hatArg: 1, beard: .8, mustache: 1, cape: true, collar: true, sun: 1, weapon: 'sabre', shield: 'dhal', ws: 1.3 }),
};
const EUR = {
  P: k => human(k, { s: .98, plate: 1, hat: 'kettle', weapon: 'halberd', torso: C }),
  N: k => mount(k, { plate: 1, hat: 'bucket', weapon: 'sword', wa: .62, shield: 'heater', cape: .7, torso: M, leg: M, bracer: M, w: 1.08 }, { cloth: true, armor: true, horn: true }),
  B: k => human(k, { s: 1.24, robe: 1, torso: C, belt: M, hat: 'mitre', beard: .8, beardMat: S, weapon: 'staff', wa: { top: 'cross' }, sleeve: 1, collar: true, shoulder: C }),
  R: tower,
  Q: k => human(k, { s: 1.36, fem: 1, robe: 1, plate: 1, torso: M, hair: 1, hat: 'crown', cape: true, weapon: 'sword', wa: .6, bracer: M }),
  K: k => human(k, { s: 1.44, w: 1.14, plate: 1, torso: M, hat: 'crown', beard: 1, cape: true, collar: C, weapon: 'sword', wa: .74, leg: M, greave: M, bracer: M }),
};
export const ARMIES = {
  rus: { name: 'Русь', set: RUS, cloth: ['#a3544a', '#6e2524'], who: ['дружинник', 'богатырь', 'волхв', 'ладья', 'царица', 'князь'] },
  greece: { name: 'Греция', set: GRE, cloth: ['#5f80a3', '#2a4a72'], who: ['гоплит', 'кентавр', 'жрец', 'циклоп', 'амазонка', 'царь'] },
  india: { name: 'Индия', set: IND, cloth: ['#c58a4e', '#8c4f22'], who: ['воин с саблей', 'всадник', 'боевой слон', 'колесница', 'рани', 'раджа'] },
  europe: { name: 'Европа', set: EUR, cloth: ['#7c6a9c', '#46356e'], who: ['алебардист', 'рыцарь', 'епископ', 'осадная башня', 'королева', 'король'] },
};
const cache = {};
export function blueprint(army, type) {
  return cache[army + type] ??= (() => {
    const k = new Kit(); ARMIES[army].set[type](k);
    // у кентавра человеческие ноги не нужны
    if (army === 'greece' && type === 'N') k.parts = k.parts.filter(p => !/^(leg|shin)/.test(p.bone));
    const has = b => !!k.bones[b];
    return k.finish({ kind: has('gate') ? 'tower' : has('wa1') ? 'boat' : has('tr1') ? 'elephant' : has('car') ? 'chariot' : has('body') ? 'rider' : 'human' });
  })();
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
  pars: `uniform sampler2D tN; uniform vec3 pal[5]; uniform float uDmg,uFrost,uRage,uGlow; varying float vMat; varying vec3 vOrg; varying vec3 vON; float gH=0.; float gCr=0.;
vec3 tri(vec3 p, vec3 w){ return texture2D(tN,p.yz).rgb*w.x+texture2D(tN,p.xz).rgb*w.y+texture2D(tN,p.xy).rgb*w.z; }`,
};
export function stoneMaterial(side, army) {
  const pal = side ? ['#4a4e59', '#a8713f', ARMIES[army].cloth[1], '#22242b', '#ff5a1e'] : ['#d8ccb2', '#cfa650', ARMIES[army].cloth[0], '#8d7e66', '#8fe3ff'];
  const u = { tN: { value: getNoise() }, pal: { value: pal.map(c => new THREE.Color(c)) }, uDmg: { value: 0 }, uFrost: { value: 0 }, uRage: { value: 0 }, uGlow: { value: .5 } };
  const m = new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0 }); m.userData.u = u; m.side = THREE.DoubleSide;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float mat; attribute vec3 org; varying float vMat; varying vec3 vOrg; varying vec3 vON;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=mat; vOrg=org; vON=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + SHADER.pars)
      .replace('#include <color_fragment>', `
int mi=int(vMat+.5); vec3 w=pow(abs(normalize(vON)),vec3(4.)); w/=w.x+w.y+w.z; vec3 n1=tri(vOrg*1.7,w), n2=tri(vOrg*5.1+.37,w);
vec3 base= mi==0?pal[0]:mi==1?pal[1]:mi==2?pal[2]:mi==3?pal[3]:pal[4]*.5;
float isM=mi==1?1.:0.; float wear=smoothstep(.35,.7,n1.r); base*=mix(.68,1.18,wear)*mix(.88,1.1,n2.b);
base=mix(base, base*.45, (1.-smoothstep(0.,.5,vOrg.y))*.45*n1.b+.0);
float cg=w.x>w.y&&w.x>w.z?texture2D(tN,vOrg.yz*2.1).g:w.y>w.z?texture2D(tN,vOrg.xz*2.1).g:texture2D(tN,vOrg.xy*2.1).g; float dz=n2.r*.45+n1.r*.8; float crk=(1.-smoothstep(.03,.12,cg))*smoothstep(.0,.14,dz-(1.02-uDmg)); gCr=crk;
base=mix(base,base*.1,gCr*.92); gH=n1.r*.5+n2.r*.35+n2.b*.12-gCr*.22;
base=mix(base,mix(vec3(.42,.72,.95),vec3(.9,.97,1.),n2.r),uFrost*.85);
diffuseColor.rgb=base;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.92,.72,wear),mix(.6,.32,wear),isM); roughnessFactor=mix(roughnessFactor,.18,uFrost);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=isM*.85*(1.-uFrost)*(1.-gCr);')
      .replace('#include <normal_fragment_maps>', `{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1)*faceDirection; vec3 g=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2)*mix(.011,.004,isM); normal=normalize(abs(dt)*normal-g); }`)
      .replace('#include <emissivemap_fragment>', 'if(mi==4) totalEmissiveRadiance+=pal[4]*uGlow*2.2; totalEmissiveRadiance+=vec3(1.,.16,.03)*uRage*(gCr*2.5+pow(1.-abs(dot(normalize(vViewPosition),normal)),3.)*1.1); totalEmissiveRadiance+=vec3(.1,.3,.5)*uFrost*.35;');
  };
  m.customProgramCacheKey = () => 'stone'; return m;
}

// ---------- Экземпляр фигуры ----------
const E = new THREE.Euler();
export class Figure {
  constructor(army, type, side) {
    this.army = army; this.type = type; this.side = side; this.bp = blueprint(army, type); this.kind = this.bp.kind;
    this.mat = stoneMaterial(side, army); this.u = this.mat.userData.u; this.dmg = 0;
    const root = this.bp.proto.root.clone(true), list = []; this.b = {};
    root.traverse(o => { this.b[o.name] = o; }); for (const n of this.bp.order) list.push(this.b[n]);
    this.mesh = new THREE.SkinnedMesh(this.bp.geo, this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.mesh.add(root); root.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(list), new THREE.Matrix4());
    this.g = new THREE.Group(); this.g.add(this.mesh); this.g.rotation.y = side ? 0 : PI; this.scale = 1;
    this.height = this.bp.height; this.base = {}; for (const n of this.bp.order) this.base[n] = this.b[n].position.clone();
    this.pose('idle');
  }
  quat(n, r) { return new THREE.Quaternion().setFromEuler(E.set(r[0], r[1], r[2])); }
  // мгновенно встать в позу покоя
  pose() { for (const n of this.bp.order) { this.b[n].quaternion.copy(this.quat(n, this.bp.rest[n])); this.b[n].position.copy(this.base[n]); this.b[n].scale.setScalar(1); } }
  has(n) { return !!this.b[n]; }
  world(n, off = [0, 0, 0]) { this.g.updateMatrixWorld(true); return new V3(...off).applyMatrix4((this.b[n] || this.b.root).matrixWorld); }
  dispose() { this.g.removeFromParent(); this.mat.dispose(); this.mesh.skeleton.dispose(); }
}
