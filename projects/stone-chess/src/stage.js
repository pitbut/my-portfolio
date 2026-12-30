// Зал, доска, свет, камера
import * as THREE from 'three';
import { getNoise } from './figures.js';
const { PI } = Math, V3 = THREE.Vector3;

export function softSprite(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, inner); r.addColorStop(1, outer); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
// Камень для стен и плит: шум в мировых координатах
function wallMat(color, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .92, metalness: 0 });
  m.onBeforeCompile = s => {
    s.uniforms.tN = { value: getNoise() };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wq=vec4(transformed,1.); vec3 wn=objectNormal;\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;\n#endif\nvW=(modelMatrix*wq).xyz; vWN=mat3(modelMatrix)*wn;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN; uniform sampler2D tN; float gH=0.;')
      .replace('#include <color_fragment>', `#include <color_fragment>
vec3 w=pow(abs(normalize(vWN)),vec3(4.)); w/=w.x+w.y+w.z; float k=${(o.k ?? .5).toFixed(2)};
#define TT(p) (texture2D(tN,(p).yz)*w.x+texture2D(tN,(p).xz)*w.y+texture2D(tN,(p).xy)*w.z)
vec4 a=TT(vW*k), b=TT(vW*k*3.7+.3); float cr=(1.-smoothstep(0.,.09,a.g))*smoothstep(.45,.6,b.r);
${o.brick ? `vec2 q=(w.x>.5?vW.zy:vW.xy)*vec2(1.1,2.2); q.x+=step(1.,mod(q.y,2.))*.5; vec2 f=abs(fract(q)-.5); float j=smoothstep(.44,.49,max(f.x*1.02,f.y*.98)); float id=fract(sin(dot(floor(q),vec2(12.99,78.2)))*43758.5); diffuseColor.rgb*=mix(.75,1.15,id)*(1.-j*.6); gH-=j*.7;` : ''}
diffuseColor.rgb*=mix(.62,1.22,a.r*.55+b.r*.45)*(1.-cr*.55); gH+=a.r*.6+b.r*.4+b.b*.1-cr*.4;`)
      .replace('#include <normal_fragment_maps>', `{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1)*faceDirection; vec3 g=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2)*${(o.bump ?? .03).toFixed(3)}; normal=normalize(abs(dt)*normal-g); }`);
  };
  m.customProgramCacheKey = () => 'wall' + JSON.stringify(o); return m;
}

export class Stage {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .98;
    const s = this.s = new THREE.Scene(); s.background = new THREE.Color('#0d0f16'); s.fog = new THREE.FogExp2('#141826', .016);
    this.cam = new THREE.PerspectiveCamera(38, 1, .1, 80);
    this.t = 0; this.red = 0; this.redTo = 0; this.shake = 0; this.dirty = true; this.dpr = Math.min(devicePixelRatio || 1, 2);
    this.o = { th: 0, ph: 1.0, r: 12, x: 0, y: .2, z: 0, lift: 0 }; this.view = { ...this.o }; this.cine = null; this.mix = 0; this.look = new V3(); this.pos = new V3();
    this.lights(); this.hall(); this.board(); this.resize();
  }
  lights() {
    const s = this.s; this.hemi = new THREE.HemisphereLight('#a9bce6', '#54402f', 1.45); s.add(this.hemi);
    const d = this.sun = new THREE.DirectionalLight('#ffe2ba', 3.6); d.position.set(-6, 10, 5); d.castShadow = true;
    d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -6.2, right: 6.2, top: 6.2, bottom: -6.2, near: 2, far: 24 }); d.shadow.bias = -.0006; d.shadow.normalBias = .02; s.add(d);
    const m = new THREE.DirectionalLight('#7fa4ff', 1.8); m.position.set(7, 6, -8); s.add(m);
    this.torch = [[-3.7, 1.5, -7], [3.7, 1.5, -7], [-3.7, 1.5, 7], [3.7, 1.5, 7]].map((p, i) => { const l = new THREE.PointLight('#ff8c3a', 40, 15, 1.7); { l.position.set(...p); s.add(l); } return { l, p }; });
    this.flash = new THREE.PointLight('#fff', 0, 9, 1.6); s.add(this.flash);
    // небольшое окружение, чтобы металл блестел
    const e = new THREE.Scene(); e.background = new THREE.Color('#1a2030'); const add = (c, x, y, z, w, h) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(5), side: 2 })); q.position.set(x, y, z); q.lookAt(0, 0, 0); e.add(q); };
    add('#ffb066', -6, 2, 3, 3, 4); add('#8fb2ff', 6, 4, -4, 4, 4); add('#ffd9a0', 0, 8, 1, 5, 5); add('#ff8a40', 6, 1, 4, 2, 3);
    const pm = new THREE.PMREMGenerator(this.r); s.environment = pm.fromScene(e, .05).texture; s.environmentIntensity = .75; pm.dispose();
  }
  hall() {
    const s = this.s, stone = wallMat('#6d655c', { brick: true, k: .22, bump: .06 }), dark = wallMat('#57504a', { k: .35, bump: .04 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), wallMat('#4b4540', { k: .16, rough: .7, bump: .03 })); floor.rotation.x = -PI / 2; floor.position.y = -1.3; floor.receiveShadow = true; s.add(floor);
    const W = 13; for (let i = 0; i < 4; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, 14), stone); w.position.set([0, W, 0, -W][i], 5.6, [-W, 0, W, 0][i]); w.rotation.y = [0, -PI / 2, PI, PI / 2][i]; s.add(w); }
    // колонны с базами и капителями
    this.cols = []; this.colHid = ''; const cols = this.colP = []; for (const a of [-1, 1]) for (const z of [-8.6, -2.9, 2.9, 8.6]) { cols.push([a * 9.4, z]); cols.push([z, a * 9.4]); }
    const inst = (g, y) => { const m = new THREE.InstancedMesh(g, dark, cols.length); cols.forEach(([x, z], i) => m.setMatrixAt(i, new THREE.Matrix4().setPosition(x, y, z))); m.frustumCulled = false; s.add(m); this.cols.push([m, y]); };
    inst(new THREE.CylinderGeometry(.62, .72, 9, 14), 3.4); inst(new THREE.BoxGeometry(2, .7, 2), -.95); inst(new THREE.CylinderGeometry(.95, .8, .45, 14), -.4); inst(new THREE.CylinderGeometry(1.15, .66, .9, 14), 8.2);
    // окна и лучи
    const win = document.createElement('canvas'); win.width = 128; win.height = 256; const g = win.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#34507f'; g.beginPath(); g.moveTo(16, 250); g.lineTo(16, 90); g.quadraticCurveTo(22, 30, 64, 8); g.quadraticCurveTo(106, 30, 112, 90); g.lineTo(112, 250); g.fill();
    g.strokeStyle = '#05070c'; g.lineWidth = 6; for (const x of [40, 64, 88]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); } for (let y = 60; y < 256; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke(); }
    const wt = new THREE.CanvasTexture(win); wt.colorSpace = THREE.SRGBColorSpace; const wm = new THREE.MeshBasicMaterial({ map: wt, blending: THREE.AdditiveBlending, transparent: true, fog: false, depthWrite: false });
        for (const [x, z, ry] of [[-5.7, -12.9, 0], [0, -12.9, 0], [5.7, -12.9, 0], [-12.9, 0, PI / 2], [12.9, 0, -PI / 2], [0, 12.9, PI], [-5.7, 12.9, PI], [5.7, 12.9, PI]]) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5.4), wm); w.position.set(x, 5.2, z); w.rotation.y = ry; s.add(w);
    }
    // факелы
    const fl = softSprite('rgba(255,236,190,1)', 'rgba(255,90,10,0)'), halo = softSprite('rgba(255,150,60,.55)', 'rgba(255,90,20,0)'); this.fl = [];
    for (const { p } of this.torch) {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(.36, .14, .4, 10), dark); h.position.set(p[0], p[1] - .35, p[2]); s.add(h);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(.09, .22, 2.3, 8), dark); st.position.set(p[0], p[1] - 1.65, p[2]); s.add(st); (this.stands ??= []).push([p, h, st]);
      for (let i = 0; i < 4; i++) { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: i ? fl : halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); q.userData = { p, i, k: Math.random() * 9 }; s.add(q); this.fl.push(q); }
    }
    // пылинки
    const n = 160, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = (Math.random() - .5) * 16; a[i * 3 + 1] = Math.random() * 6; a[i * 3 + 2] = (Math.random() - .5) * 16; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(a, 3)); this.motes = new THREE.Points(pg, new THREE.PointsMaterial({ map: softSprite(), size: .045, color: '#ffd9a8', transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending })); s.add(this.motes);
  }
  board() {
    const s = this.s, m = new THREE.Matrix4(), base = wallMat('#5a5048', { k: .5, bump: .03 });
    for (const [w, h, y] of [[9.5, .34, -.23], [10.3, .4, -.6], [11.4, .5, -1.05]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), base); b.position.y = y; b.receiveShadow = true; b.castShadow = y > -.5; s.add(b); }
    for (const c of [0, 1]) {
      const t = new THREE.InstancedMesh(new THREE.BoxGeometry(.985, .12, .985), wallMat(c ? '#b9a684' : '#43362e', { k: .43, rough: .55, bump: .015 }), 32); let i = 0;
      for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) if ((r + f) % 2 === c) t.setMatrixAt(i++, m.makeTranslation(f - 3.5, -.06, 3.5 - r)); t.receiveShadow = true; s.add(t);
    }
    const trim = new THREE.MeshStandardMaterial({ color: '#b8893f', metalness: .85, roughness: .4 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(8.2, .1, .08), trim); b.position.set([0, 4.06, 0, -4.06][i], -.04, [-4.06, 0, 4.06, 0][i]); b.rotation.y = i * PI / 2; s.add(b); }
    const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.font = '600 34px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d9b26a'; const u = 1024 / 9.5;
    for (let i = 0; i < 8; i++) for (const e of [-1, 1]) { g.save(); g.translate(512 + (i - 3.5) * u, 512 + e * 4.4 * u); if (e < 0) g.rotate(PI); g.fillText('ABCDEFGH'[i], 0, 0); g.restore(); g.save(); g.translate(512 + e * 4.4 * u, 512 + (3.5 - i) * u); if (e < 0) g.rotate(PI); g.fillText(String(i + 1), 0, 0); g.restore(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const l = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 9.5), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: .8 })); l.rotation.x = -PI / 2; l.position.y = -.055; s.add(l);
    // подсветка клеток
    const mk = (draw, col, op) => { const c = document.createElement('canvas'); c.width = c.height = 128; draw(c.getContext('2d')); const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(.98, .98).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2 }), 32); im.count = 0; im.frustumCulled = false; im.position.y = .008; s.add(im); return im; };
    const frame = g => { const r = g.createRadialGradient(64, 64, 20, 64, 64, 90); r.addColorStop(0, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,.75)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(5, 5, 118, 118); };
    this.hl = { sel: mk(frame, '#ffd070', .8), last: mk(frame, '#5fa8ff', .32), hit: mk(frame, '#ff3b1f', .95), check: mk(frame, '#ff1010', 1), move: mk(g => { g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(64, 64, 17, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 30, 0, 7); g.stroke(); }, '#ffd070', .95) };
  }
  mark(kind, list) { const im = this.hl[kind], m = new THREE.Matrix4(); im.count = list.length; list.forEach((s, i) => im.setMatrixAt(i, m.makeTranslation((s & 7) - 3.5, 0, 3.5 - (s >> 4)))); im.instanceMatrix.needsUpdate = true; }
  resize() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.fit = Math.max(1, 1.03 / (w / h)); }
  // кино-камера: точка, откуда смотреть и куда
  cinema(pos, look, k = 3) { this.cine = { pos, look, k }; }
  free() { this.cine = null; }
  update(dt) {
    this.t += dt; const t = this.t, o = this.o, v = this.view, e = 1 - Math.exp(-dt * 7);
    for (const k in v) v[k] += (o[k] - v[k]) * e;
    const R = v.r * this.fit, hp = new V3(v.x + Math.sin(v.th) * Math.cos(v.ph) * R, Math.sin(v.ph) * R, v.z + Math.cos(v.th) * Math.cos(v.ph) * R), hl = new V3(v.x, v.y, v.z);
    if (this.cine) { const c = this.cine; if (!this.mix) { this.pos.copy(hp); this.look.copy(hl); } this.mix = 1; const q = 1 - Math.exp(-dt * c.k); this.pos.lerp(c.pos, q); this.look.lerp(c.look, q); }
    else if (this.mix > 0) { const q = 1 - Math.exp(-dt * 4.5); this.pos.lerp(hp, q); this.look.lerp(hl, q); if (this.pos.distanceTo(hp) < .03) this.mix = 0; }
    if (!this.mix) { this.pos.copy(hp); this.look.copy(hl); }
    this.cam.position.copy(this.pos); if (this.shake > .001) { const k = this.shake * .16; this.cam.position.x += Math.sin(t * 71) * k; this.cam.position.y += Math.sin(t * 87 + 1) * k; this.shake *= Math.exp(-dt * 6); }
    this.cam.lookAt(this.look); const lf = v.lift * (this.cine ? 0 : 1); if (lf > .002) this.cam.setViewOffset(innerWidth, innerHeight, 0, lf * innerHeight, innerWidth, innerHeight); else if (this.cam.view) this.cam.clearViewOffset();
    // колонны и факелы между камерой и доской не должны заслонять партию
    const cx = this.pos.x, cz = this.pos.z, cl = Math.hypot(cx, cz) || 1, near = (x, z) => cl > 5 && (x * cx + z * cz) / cl > 4.5, hid = this.colP.map(([x, z]) => near(x, z) ? 1 : 0).join('');
    if (hid !== this.colHid) { this.colHid = hid; for (const [m, y] of this.cols) { this.colP.forEach(([x, z], i) => m.setMatrixAt(i, new THREE.Matrix4().makeScale(+!+hid[i], +!+hid[i], +!+hid[i]).setPosition(x, y, z))); m.instanceMatrix.needsUpdate = true; } }
    for (const [p, h, st] of this.stands) h.visible = st.visible = !near(p[0], p[2]);
    this.red += (this.redTo - this.red) * (1 - Math.exp(-dt * 3));
    this.torch.forEach((q, i) => { if (q.l) { q.l.intensity = 30 * (.85 + .15 * Math.sin(t * 11 + i * 4) * Math.sin(t * 7.3 + i)) * (1 + this.red * .8); q.l.color.setRGB(1, .3 - this.red * .2, .06 - this.red * .05); } });
    this.hemi.color.setRGB(.32 + this.red * .3, .4 - this.red * .2, .62 - this.red * .4);
    for (const q of this.fl) { const { p, i, k } = q.userData; q.visible = !near(p[0], p[2]); if (!i) { q.position.set(p[0], p[1] + .1, p[2]); q.scale.setScalar(3 + Math.sin(t * 9 + k) * .2); continue; } const u = (t * 1.3 + k + i / 3) % 1; q.position.set(p[0] + Math.sin(t * 5 + k) * .09 * u + (i - 2) * .1, p[1] + .05 + u * .75, p[2]); q.scale.set(.85 * (1 - u) + .1, 1.2 * (1 - u) + .15, 1); q.material.color.setRGB(1, .75 - u * .4 - this.red * .4, .4 - u * .3 - this.red * .1); q.material.opacity = 1 - u; }
    const a = this.motes.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * .06; if (y > 6) y = 0; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(t * .4 + i) * dt * .05); } a.needsUpdate = true;
    this.flash.intensity *= Math.exp(-dt * 9); if (this.flash.intensity < .05) this.flash.intensity = 0;
  }
  render() { if (this.dirty) this.r.shadowMap.needsUpdate = true; this.dirty = false; this.r.render(this.s, this.cam); }
}
