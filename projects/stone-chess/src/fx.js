// Эффекты: обломки с физикой, пыль, искры, молнии, лучи
import * as THREE from 'three';
import { stoneMaterial } from './figures.js';
import { softSprite } from './stage.js';
import { play } from './sound.js';
const { PI } = Math, V3 = THREE.Vector3, R = (a, b) => a + Math.random() * (b - a);
const ground = (x, z) => { const m = Math.max(Math.abs(x), Math.abs(z)); return m < 4.75 ? (m < 4.05 ? 0 : -.06) : m < 5.15 ? -.4 : m < 5.7 ? -.8 : -1.3; };

class Cloud { // частицы одним вызовом
  constructor(scene, n, add) {
    this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ life: 0 })); const g = this.g = new THREE.BufferGeometry();
    for (const [k, s] of [['position', 3], ['col', 4], ['size', 1]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * s), s).setUsage(THREE.DynamicDrawUsage));
    this.m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { t: { value: softSprite() }, h: { value: 800 } },
      vertexShader: 'attribute vec4 col; attribute float size; uniform float h; varying vec4 c; void main(){ c=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=size*h/-p.z; gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform sampler2D t; varying vec4 c; void main(){ gl_FragColor=vec4(c.rgb,c.a*texture2D(t,gl_PointCoord).a); }' }));
    this.m.frustumCulled = false; this.m.visible = false; scene.add(this.m); this.c = new THREE.Color();
  }
  emit(o) { const p = this.p[this.i = (this.i + 1) % this.n]; Object.assign(p, { grav: 0, drag: 1, grow: 0, a: 1 }, o); p.max = p.life; this.c.set(o.color); p.r = this.c.r; p.gg = this.c.g; p.b = this.c.b; }
  update(dt) {
    const P = this.g.attributes.position.array, C = this.g.attributes.col.array, S = this.g.attributes.size.array; let on = false;
    this.p.forEach((p, i) => { if (p.life <= 0) { S[i] = 0; C[i * 4 + 3] = 0; return; } on = true; p.life -= dt; const d = Math.exp(-dt * p.drag); p.v.multiplyScalar(d); p.v.y -= p.grav * dt; p.x.addScaledVector(p.v, dt); if (p.grav && p.x.y < .02) { p.x.y = .02; p.v.y *= -.4; }
      const u = Math.max(0, p.life / p.max); P[i * 3] = p.x.x; P[i * 3 + 1] = p.x.y; P[i * 3 + 2] = p.x.z; C[i * 4] = p.r; C[i * 4 + 1] = p.gg; C[i * 4 + 2] = p.b; C[i * 4 + 3] = p.a * Math.min(1, u * 1.6); S[i] = p.size * (1 + p.grow * (1 - u)); });
    this.m.visible = on; if (on) for (const k in this.g.attributes) this.g.attributes[k].needsUpdate = true; return on;
  }
}

export class FX {
  constructor(stage) {
    this.st = stage; const s = this.s = stage.s; this.dustC = new Cloud(s, 260, false); this.sparkC = new Cloud(s, 420, true); this.bodies = []; this.tmp = [];
    const g = new THREE.IcosahedronGeometry(1, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = .75 + .35 * Math.abs(Math.sin(p.getX(i) * 9 + p.getY(i) * 5 + p.getZ(i) * 7)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * .8, p.getZ(i) * k); } g.computeVertexNormals();
    this.N = 150; this.chunk = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: .9, flatShading: true }), this.N); this.chunk.castShadow = true; this.chunk.receiveShadow = true; this.chunk.frustumCulled = false; this.ci = 0; this.cs = Array.from({ length: this.N }, () => null);
    this.M = 260; this.rub = new THREE.InstancedMesh(g, this.chunk.material, this.M); this.rub.count = 0; this.rub.castShadow = true; this.rub.receiveShadow = true; this.rub.frustumCulled = false; this.ri = 0; const c = new THREE.Color('#fff'); for (let i = 0; i < this.N; i++) this.chunk.setColorAt(i, c); for (let i = 0; i < this.M; i++) this.rub.setColorAt(i, c); s.add(this.chunk, this.rub); this.hideChunks();
  }
  hideChunks() { const z = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < this.N; i++) this.chunk.setMatrixAt(i, z); this.chunk.instanceMatrix.needsUpdate = true; }
  reset() { this.cs.fill(null); this.hideChunks(); this.rub.count = 0; this.ri = 0; for (const b of this.bodies) this.s.remove(b.m); this.bodies = []; for (const t of this.tmp) this.s.remove(t.o); this.tmp = []; }
  dust(p, n = 8, pw = .5, color = '#9a8f80') { for (let i = 0; i < n; i++) { const a = R(0, 7); this.dustC.emit({ x: new V3(p.x + Math.cos(a) * .1, Math.max(.05, p.y) + R(0, .1), p.z + Math.sin(a) * .1), v: new V3(Math.cos(a) * pw * R(.5, 1.6), R(.1, .7) * pw, Math.sin(a) * pw * R(.5, 1.6)), life: R(.6, 1.5), size: R(.18, .42), grow: 1.8, drag: 2.4, a: .28, color }); } }
  sparks(p, n = 24, color = '#ffc466', pw = 2.4) { for (let i = 0; i < n; i++) this.sparkC.emit({ x: p.clone(), v: new V3(R(-1, 1), R(-.2, 1.2), R(-1, 1)).normalize().multiplyScalar(pw * R(.3, 1.2)), life: R(.2, .7), size: R(.03, .075), grav: 6, color }); this.sparkC.emit({ x: p.clone(), v: new V3(), life: .14, size: .9, color }); this.flash(p, color, 14); }
  glow(p, v, color, life = .6, size = .16, o = {}) { this.sparkC.emit({ x: p.clone(), v, life, size, color, drag: 1.5, a: .8, ...o }); }
  flash(p, color, k = 30) { const f = this.st.flash; f.position.copy(p); f.position.y += .3; f.color.set(color); f.intensity = Math.max(f.intensity, k); }
  chunks(p, n, colors, pw = 2.2, dir = new V3()) { for (let i = 0; i < n; i++) { const s = R(.018, .06), k = this.ci = (this.ci + 1) % this.N; this.cs[k] = { s, p: new V3(p.x + R(-.15, .15), p.y + R(-.2, .3), p.z + R(-.15, .15)), v: new V3(R(-1, 1), R(.2, 1.6), R(-1, 1)).multiplyScalar(pw).addScaledVector(dir, pw * R(.2, 1)), q: new THREE.Quaternion(), w: new V3(R(-9, 9), R(-9, 9), R(-9, 9)), life: R(1.6, 2.8) }; this.chunk.setColorAt(k, new THREE.Color(colors[i % colors.length]).multiplyScalar(R(.7, 1.1))); } this.chunk.instanceColor.needsUpdate = true; }
  // обломки, которые остаются лежать у краёв доски до конца партии
  rubble(colors, side) { const cx = (side ? 1 : -1) * R(4.9, 5.05), cz = R(-3.6, 3.6); for (let i = 0; i < 9; i++) { const k = this.ri++ % this.M, s = R(.03, .11) * (i ? 1 : 1.5), x = cx + R(-.16, .16) , z = cz + R(-.4, .4); this.rub.setMatrixAt(k, new THREE.Matrix4().compose(new V3(x, ground(x, z) + s * .5, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(R(0, 6), R(0, 6), 0)), new V3(s, s, s))); this.rub.setColorAt(k, new THREE.Color(colors[i % colors.length]).multiplyScalar(R(.6, 1))); this.rub.count = Math.min(this.M, this.ri); } this.rub.instanceMatrix.needsUpdate = this.rub.instanceColor.needsUpdate = true; }

  stone(fig) { const m = stoneMaterial(fig.side, fig.army), u = m.userData.u; for (const k of ['uDmg', 'uFrost', 'uRage']) u[k].value = fig.u[k].value; u.uDmg.value = Math.max(.7, u.uDmg.value); u.uGlow.value = .1; return m; }
  body(m, v, w, o = {}) { this.s.add(m); this.bodies.push({ m, v, w, r: .05, life: R(1.9, 2.8), ...o }); }
  // оторвать кость со всем, что на ней (голова катится по доске)
  sever(fig, bone, v, w = new V3(R(-8, 8), R(-4, 4), R(-8, 8))) {
    const names = new Set(); fig.b[bone].traverse(o => names.add(o.name)); fig.g.updateMatrixWorld(true);
    const grp = new THREE.Group(), c = fig.world(bone, [0, .07 * fig.height, 0]), mat = this.stone(fig); grp.position.copy(c);
    for (const p of fig.bp.pieces) if (names.has(p.bone)) { const m = this.piece(fig, p, mat); m.position.sub(c); grp.add(m); }
    fig.cut = new Set([...(fig.cut || []), ...names]); fig.b[bone].scale.setScalar(.0001);
    this.body(grp, v, w, { r: .1 * fig.height, life: 3.2, roll: true, mat }); return grp;
  }
  piece(fig, p, mat) { const m = new THREE.Mesh(p.geo, mat), i = fig.bp.order.indexOf(p.bone), M = new THREE.Matrix4().multiplyMatrices(fig.b[p.bone].matrixWorld, fig.mesh.skeleton.boneInverses[i]).multiply(new THREE.Matrix4().makeTranslation(p.center)); M.decompose(m.position, m.quaternion, m.scale); m.castShadow = true; return m; }
  shatter(fig, dir = new V3(), pw = 1, from) {
    fig.g.updateMatrixWorld(true); const mat = this.stone(fig), c = from || fig.world('root', [0, fig.height * .5, 0]), cols = this.colors(fig);
    for (const p of fig.bp.pieces) { if (fig.cut?.has(p.bone)) continue; const m = this.piece(fig, p, mat), d = m.position.clone().sub(c), k = 1 / (.4 + d.length()); d.normalize().multiplyScalar(R(.5, 1.6) * k * pw); d.addScaledVector(dir, pw * R(.7, 2.2)); d.y += R(.2, 1.5) * pw; this.body(m, d, new V3(R(-7, 7), R(-7, 7), R(-7, 7)).multiplyScalar(pw), { r: Math.min(.09, p.size * .2), mat }); }
    this.chunks(c, 46, cols, 1.7 * pw, dir); this.dust(c, 18, 1.1 * pw); this.dust(fig.g.position.clone().setY(.1), 10, 1.2); this.rubble(cols, fig.side);
    fig.g.visible = false; this.st.shake = Math.max(this.st.shake, .7 * pw); play('crash');
  }
  colors(fig) { const p = fig.u.pal.value; return [p[0], p[0], p[3], p[0], p[2]].map(c => '#' + c.getHexString()); }
  // временный объект с функцией обновления (u: 0→1)
  temp(o, life, fn) { this.s.add(o); this.tmp.push({ o, life, t: 0, fn }); return o; }
  ring(p, color = '#ffd9a0', size = 2.2, life = .6) { const m = new THREE.Mesh(new THREE.RingGeometry(.82, 1, 48).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: 2 })); m.position.copy(p).setY(.03); this.temp(m, life, u => { m.scale.setScalar(.1 + size * (1 - (1 - u) ** 3)); m.material.opacity = (1 - u) * .8; }); }
  arc(fig, color = '#fff1cf', o = {}) { const m = new THREE.Mesh(new THREE.RingGeometry(o.v ? .64 : o.r0 ?? .5, o.v ? .7 : o.r1 ?? .78, 40, 1, -1.1, o.a ?? 2.2), new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: 2 })); m.position.copy(fig.world('root', [0, (o.y ?? .62) * fig.height, .15])); m.rotation.order = 'YXZ'; m.rotation.set(o.v ? 0 : -PI / 2, fig.g.rotation.y + (o.v ? -PI / 2 : 0), o.v ? .2 : -PI / 2); this.temp(m, .28, u => { m.material.opacity = (1 - u) * .32; m.scale.setScalar(.85 + u * .35); }); }
  bolt(a, b, color = '#bfe3ff', life = .28) {
    const g = new THREE.Group(), mk = (p, q, w, dep) => { const pts = [p]; const n = 9; for (let i = 1; i < n; i++) pts.push(p.clone().lerp(q, i / n).add(new V3(R(-1, 1), R(-.3, .3), R(-1, 1)).multiplyScalar(.16))); pts.push(q); for (let i = 0; i < n; i++) { const d = pts[i + 1].clone().sub(pts[i]), c = new THREE.Mesh(new THREE.CylinderGeometry(w, w, d.length(), 5), mat); c.position.copy(pts[i]).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); g.add(c); if (dep && Math.random() < .35) mk(pts[i], pts[i].clone().add(new V3(R(-.8, .8), R(-1, -.2), R(-.8, .8))), w * .5, 0); } };
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); mk(a, b, .022, 1); this.temp(g, life, u => { mat.opacity = Math.random() < .3 ? .25 : 1 - u * .6; }); this.flash(b, color, 90);
  }
  beam(a, b, color, life = .7, w = .07) { const d = b.clone().sub(a), mat = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), m = new THREE.Group(); for (const k of [1, .45]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(w * k, w * k, d.length(), 10, 1, true), mat); m.add(c); } m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); this.temp(m, life, u => { mat.opacity = Math.sin(Math.min(1, u * 5) * PI / 2) * (1 - u ** 4) * (.55 + Math.random() * .2); }); }
  dome(p, color = '#8fd8ff', life = 1, r = .75) { const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: 2, uniforms: { c: { value: new THREE.Color(color) }, a: { value: 1 }, t: { value: 0 } }, vertexShader: 'varying vec3 n,v,p; void main(){ p=position; vec4 m=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-m.xyz); gl_Position=projectionMatrix*m; }', fragmentShader: 'uniform vec3 c; uniform float a,t; varying vec3 n,v,p; void main(){ float f=pow(1.-abs(dot(n,v)),2.); float h=smoothstep(.9,1.,sin(p.y*34.+t*9.)*.5+.5)*.25; gl_FragColor=vec4(c,(f+h+.07)*a); }' }); const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), mat); m.position.copy(p); this.temp(m, life, u => { mat.uniforms.t.value = u * life; mat.uniforms.a.value = Math.min(1, u * 8) * (u > .85 ? (1 - u) / .15 : 1); m.scale.setScalar(u < .12 ? u / .12 : 1); }); return m; }
  arrow(a, b, life = .22, color = '#ffcf80') { const m = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, .4, 5).rotateX(PI / 2), new THREE.MeshBasicMaterial({ color })); m.position.copy(a); m.lookAt(b); this.temp(m, life, u => m.position.lerpVectors(a, b, u)); }
  bear() { // призрачный медведь волхва
    const mat = new THREE.MeshBasicMaterial({ color: '#7fd0ff', transparent: true, opacity: .0, blending: THREE.AdditiveBlending, depthWrite: false }), g = new THREE.Group(), add = (geo, p, s = [1, 1, 1], r = [0, 0, 0], par = g) => { const m = new THREE.Mesh(geo, mat); m.position.set(...p); m.scale.set(...s); m.rotation.set(...r); par.add(m); return m; }, S = n => new THREE.SphereGeometry(n, 14, 10);
    add(S(.34), [0, .62, 0], [1, 1.35, .9]); add(S(.3), [0, .3, -.05], [1.1, .9, 1]); const h = new THREE.Group(); h.position.set(0, 1.16, .1); g.add(h); add(S(.2), [0, 0, 0], [1, .95, 1], [0, 0, 0], h); add(S(.1), [0, -.05, .19], [.9, .8, 1.3], [0, 0, 0], h); for (const x of [-1, 1]) add(S(.065), [x * .14, .16, -.02], [1, 1, .5], [0, 0, 0], h);
    const arms = [-1, 1].map(x => { const a = new THREE.Group(); a.position.set(x * .3, .9, .08); g.add(a); add(new THREE.CylinderGeometry(.11, .09, .5, 10), [0, -.22, 0], [1, 1, 1], [0, 0, 0], a); add(S(.11), [0, -.48, .02], [1, .8, 1.1], [0, 0, 0], a); for (let i = -1; i < 2; i++) add(new THREE.ConeGeometry(.02, .13, 5), [i * .05, -.58, .07], [1, 1, 1], [PI - .3, 0, 0], a); add(S(.13), [x * -.12, -.78, -.05], [1, 1.1, 1.3]); return a; }); return { g, mat, arms, h };
  }
  update(dt) {
    let on = this.dustC.update(dt) | this.sparkC.update(dt); const h = this.st.r.domElement.height / (2 * Math.tan(this.st.cam.fov * PI / 360)); this.dustC.m.material.uniforms.h.value = this.sparkC.m.material.uniforms.h.value = h;
    const q = new THREE.Quaternion(), m = new THREE.Matrix4(), step = (b, r) => {
      b.v.y -= 9 * dt; b.p.addScaledVector(b.v, dt); const w = b.w.length(); if (w > .01) { q.setFromAxisAngle(b.w.clone().divideScalar(w), w * dt); b.q.premultiply(q); }
      const g = ground(b.p.x, b.p.z) + r; if (b.p.y < g) { b.p.y = g; if (b.v.y < -1.2 && b.roll) play('roll'); b.v.y *= -.32; if (Math.abs(b.v.y) < .35) b.v.y = 0; const f = b.roll ? .86 : .62; b.v.x *= f; b.v.z *= f; b.w.multiplyScalar(b.roll ? .9 : .6); if (b.roll) { b.w.x = b.v.z / r; b.w.z = -b.v.x / r; } }
    };
    this.bodies = this.bodies.filter(b => { b.p ??= b.m.position; b.q ??= b.m.quaternion; step(b, b.r); b.life -= dt; if (b.life < .5) { b.s ??= b.m.scale.clone(); b.m.scale.copy(b.s).multiplyScalar(Math.max(.001, b.life / .5)); } if (b.life > 0) return on = true; this.s.remove(b.m); return false; });
    let any = false; this.cs.forEach((c, i) => { if (!c) return; any = true; step(c, c.s * .6); c.life -= dt; if (c.life <= 0) this.cs[i] = null; const k = c.life <= 0 ? 0 : c.s * Math.min(1, c.life * 2.5); this.chunk.setMatrixAt(i, m.compose(c.p, c.q, new V3(k, k, k))); }); if (any) this.chunk.instanceMatrix.needsUpdate = on = true;
    this.tmp = this.tmp.filter(t => { t.t += dt; const u = Math.min(1, t.t / t.life); t.fn(u, dt); if (u < 1) return on = true; this.s.remove(t.o); t.o.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return false; });
    return !!on;
  }
}
