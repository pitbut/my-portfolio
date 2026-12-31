// Режиссёр: ходьба, удары, защита и 24 коронных добивания
import * as THREE from 'three';
import { play } from './sound.js';
const { PI } = Math, V3 = THREE.Vector3, E = new THREE.Euler(), Y = new V3(0, 1, 0);
const EASE = { lin: u => u, in: u => u * u * u, out: u => 1 - (1 - u) ** 3, io: u => u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, back: u => 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2 };
const norm = a => Math.atan2(Math.sin(a), Math.cos(a));

// ---------- Позы ----------
const step = { legL: [-.55, 0, .04], shinL: [.35, 0, 0], legR: [.45, 0, -.04], shinR: [.15, 0, 0] };
const POSE = {
  windChop: { armR: [-2.8, 0, -.25], foreR: [-.9, 0, 0], wpn: [-.2, 0, 0], spine: [-.18, -.4, 0], armL: [-.7, 0, .5], ...step },
  hitChop: { armR: [-.95, 0, .12], foreR: [-.1, 0, 0], wpn: [1.15, 0, 0], spine: [.42, .35, 0], head: [-.2, -.2, 0], ...step, '@root': [0, -.03, .12] },
  windSide: { armR: [-1.4, 0, -1.35], foreR: [-.7, 0, 0], wpn: [.9, 0, 0], spine: [0, -.85, 0], head: [0, .6, 0], armL: [-.6, 0, .6], ...step },
  hitSide: { armR: [-1.5, 0, .75], foreR: [-.1, 0, 0], wpn: [1.45, 0, 0], spine: [.12, .85, 0], head: [0, -.6, 0], ...step, '@root': [0, -.02, .1] },
  windThrust: { armR: [.6, 0, -.25], foreR: [-2, 0, 0], wpn: [1.45, 0, 0], spine: [0, -.55, 0], head: [0, .4, 0], armL: [-1.1, 0, .2], ...step },
  hitThrust: { armR: [-1.45, 0, .1], foreR: [-.08, 0, 0], wpn: [1.52, 0, 0], spine: [.25, .5, 0], head: [-.1, -.4, 0], ...step, '@root': [0, -.04, .26] },
  shield: { armL: [-1.45, 0, -.25], foreL: [-.35, 0, -.1], spine: [.12, -.25, 0], head: [.12, .1, 0], armR: [-.2, 0, -.5], legL: [-.4, 0, .1], shinL: [.6, 0, 0], legR: [.25, 0, -.15], shinR: [.45, 0, 0], '@root': [0, -.05, -.05] },
  parry: { armR: [-1.75, 0, .35], foreR: [-.75, 0, .3], wpn: [.2, 0, .9], spine: [-.08, .15, 0], armL: [-1.2, 0, .1], foreL: [-1.2, 0, 0], legL: [-.35, 0, .1], shinL: [.5, 0, 0], legR: [.25, 0, -.12], shinR: [.4, 0, 0], '@root': [0, -.04, -.06] },
  cast: { armR: [-2.5, 0, -.2], foreR: [-.35, 0, 0], wpn: [.6, 0, 0], armL: [-2.2, 0, .5], foreL: [-.4, 0, 0], spine: [-.18, 0, 0], head: [-.3, 0, 0] },
  aim: { armR: [-1.4, 0, 0], foreR: [-.15, 0, 0], wpn: [.95, 0, 0], armL: [-1.5, 0, .35], foreL: [-.2, 0, 0], spine: [.15, .1, 0], head: [0, 0, 0] },
  slam: { armR: [-.7, 0, -.1], foreR: [-.9, 0, 0], wpn: [0, 0, 0], spine: [.2, 0, 0], armL: [-.4, 0, .5] },
  kneel: { legR: [.35, 0, 0], shinR: [1.35, 0, 0], legL: [-1.45, 0, .1], shinL: [1.5, 0, 0], spine: [.3, 0, 0], head: [.5, 0, 0], armR: [-.1, 0, -.15], foreR: [-.3, 0, 0], armL: [-.2, 0, .2], foreL: [-.4, 0, 0] },
  bash: { armL: [-1.5, 0, -.1], foreL: [-.05, 0, 0], spine: [.25, -.5, 0], head: [0, .4, 0], ...step, '@root': [0, -.03, .3] },
};
const HORSE = {
  rear: { body: [-.75, 0, 0], '@body': [0, .16, -.1], fr: [-1.1, 0, 0], frs: [1.5, 0, 0], fl: [-.7, 0, 0], fls: [1.2, 0, 0], br: [.75, 0, 0], brs: [0, 0, 0], bl: [.75, 0, 0], bls: [0, 0, 0], neck: [.22, 0, 0], hd: [.25, 0, 0], tail: [.55, 0, 0] },
  strike: { body: [-.35, 0, 0], '@body': [0, .05, .14], fr: [-1.35, 0, 0], frs: [.25, 0, 0], fl: [-.5, 0, 0], fls: [1.2, 0, 0], br: [.35, 0, 0], bl: [.35, 0, 0] },
  strike2: { body: [-.38, 0, 0], '@body': [0, .06, .16], fl: [-1.35, 0, 0], fls: [.25, 0, 0], fr: [-.5, 0, 0], frs: [1.2, 0, 0], br: [.35, 0, 0], bl: [.35, 0, 0] },
  leap: { body: [-.25, 0, 0], fr: [-1, 0, 0], frs: [1.3, 0, 0], fl: [-1, 0, 0], fls: [1.3, 0, 0], br: [.8, 0, 0], brs: [.2, 0, 0], bl: [.8, 0, 0], bls: [.2, 0, 0], tail: [-.5, 0, 0] },
  kick: { body: [.45, 0, 0], '@body': [0, .02, -.18], br: [1.5, 0, 0], brs: [.05, 0, 0], bl: [1.4, 0, 0], bls: [.05, 0, 0], fr: [-.45, 0, 0], fl: [-.45, 0, 0] },
  coil: { body: [.2, 0, 0], br: [-.5, 0, 0], brs: [1.2, 0, 0], bl: [-.5, 0, 0], bls: [1.2, 0, 0], fr: [-.2, 0, 0], fl: [-.2, 0, 0] },
};

export class Director {
  constructor(stage, fx) { this.st = stage; this.fx = fx; this.tw = []; this.rate = 1; this.slow = 1; this.skipping = false; this.figs = []; this.onTitle = () => {}; }
  tween(d, fn, ease = 'io') { return new Promise(r => this.tw.push({ t: 0, d: Math.max(.001, d), fn, e: EASE[ease], r })); }
  wait(d) { return this.tween(d, () => {}); }
  get busy() { return this.tw.length > 0; }
  update(dt) {
    const k = this.skipping ? 40 : this.rate * this.slow, a = this.tw; this.tw = [];
    for (const t of a) { t.t += dt * k; const u = Math.min(1, t.t / t.d); t.fn(t.e(u), u); if (u < 1) this.tw.push(t); else t.r(); }
    if (a.length) this.st.dirty = true;
  }
  cancel() { this.tw = []; }
  // перевести кости в позу; '@кость' — смещение
  to(f, p, d = .3, ease = 'io') {
    const L = [], O = [];
    for (const k in p) { const at = k[0] === '@', b = f.b[at ? k.slice(1) : k]; if (!b) continue; if (at) O.push([b, b.position.clone(), new V3(...p[k]).add(f.base[b.name])]); else L.push([b, b.quaternion.clone(), new THREE.Quaternion().setFromEuler(E.set(...p[k]))]); }
    return this.tween(d, u => { for (const [b, a, z] of L) b.quaternion.slerpQuaternions(a, z, Math.min(1.1, u)); for (const [b, a, z] of O) b.position.lerpVectors(a, z, u); }, ease);
  }
  idle(f, d = .4) { const p = { ...f.bp.rest }; for (const n of f.bp.order) p['@' + n] = [0, 0, 0]; return this.to(f, p, d); }
  turn(f, a, d = .3) { const s = f.g.rotation.y, k = norm(a - s); if (Math.abs(k) < .02) return Promise.resolve(); return this.tween(d * Math.min(1, .35 + Math.abs(k) / PI), u => { f.g.rotation.y = s + k * u; }); }
  face(f, p, d) { return this.turn(f, Math.atan2(p.x - f.g.position.x, p.z - f.g.position.z), d); }
  home(f) { return f.side ? 0 : PI; }
  slide(f, to, d, ease = 'io', hop = 0) { const a = f.g.position.clone(); return this.tween(d, (u, l) => { f.g.position.lerpVectors(a, to, u); f.g.position.y = hop * Math.sin(l * PI); }, ease); }
  // Ходьба с правильной походкой для каждого рода
  async walk(f, to, sp = 1) {
    const a = f.g.position.clone(), L = a.distanceTo(to); if (L < .02) return;
    const heavy = { elephant: .8, tower: .8, boat: 1 }[f.kind] || (f.type === 'R' ? .8 : 1.15), d = Math.max(.35, Math.min(1.9, L / (2.1 * heavy) + .15)) / sp, cyc = Math.max(1, Math.round(L * (f.kind === 'elephant' ? 1.1 : 1.35))) * PI * 2; let last = -1;
    const R = f.bp.rest, set = (n, x, y = 0, z = 0) => { const b = f.b[n]; if (b) b.quaternion.setFromEuler(E.set((R[n]?.[0] || 0) + x, (R[n]?.[1] || 0) + y, (R[n]?.[2] || 0) + z)); };
    const foot = i => { if (i === last) return; last = i; const p = f.g.position.clone(); this.fx.dust(p, f.kind === 'elephant' || f.type === 'R' ? 4 : 2, .35); if (this.skipping) return; play(f.kind === 'rider' || f.kind === 'chariot' ? 'hoof' : f.kind === 'tower' || f.kind === 'boat' ? 'drag' : 'step'); if (f.height > 1.3) this.st.shake = Math.max(this.st.shake, .1); };
    await this.tween(d, (u) => {
      f.g.position.lerpVectors(a, to, u); const w = u * cyc, s = Math.sin(w), c = Math.cos(w), e = Math.min(1, u * 8, (1 - u) * 8); foot(Math.floor(w / (f.kind === 'human' ? PI : PI / 2) + .5));
      if (f.kind === 'human') { set('legR', s * .55 * e); set('shinR', Math.max(0, -c) * .8 * e); set('legL', -s * .55 * e); set('shinL', Math.max(0, c) * .8 * e); set('armR', -s * .18 * e); set('armL', s * .2 * e); set('spine', .06 * e, s * .1 * e); set('cape', .25 * e + s * .06); f.b.root.position.y = Math.abs(c) * .035 * e; }
      else if (f.kind === 'boat') { set('body', Math.sin(w * .5) * .09 * e, 0, Math.sin(w * .35) * .09 * e); for (let i = 1; i < 5; i++) set('wa' + i, Math.sin(w + i) * .3 * e); }
      else if (f.kind === 'tower') { for (let i = 1; i < 5; i++) set('wh' + i, u * L * 8); set('body', 0, 0, s * .02 * e); }
      else { const A = f.kind === 'elephant' ? .38 : .6; for (const [n, ph] of [['fr', 0], ['bl', .4], ['fl', PI], ['br', PI + .4]]) { set(n, Math.sin(w + ph) * A * e); set(n + 's', Math.max(0, -Math.cos(w + ph)) * A * 1.4 * e); } f.b.body.position.y = f.base.body.y + Math.abs(s) * .03 * e; set('body', s * .03 * e); set('neck', -s * .07 * e); set('tr1', s * .15 * e); set('hd', s * .05 * e); set('wh1', u * L * 6); set('wh2', u * L * 6); set('earL', 0, s * .3 * e); set('earR', 0, -s * .3 * e); }
    }, 'io');
    await this.idle(f, .14 / sp);
  }
  async leap(f, to) { // конь перепрыгивает строй
    await this.to(f, HORSE.coil, .16); play('swing'); this.fx.dust(f.g.position.clone(), 6, .6); this.to(f, HORSE.leap, .2);
    await this.slide(f, to, .5, 'lin', 1.25); play('hoof'); play('thud'); this.fx.dust(to.clone(), 10, .8); this.st.shake = Math.max(this.st.shake, .22); await this.idle(f, .18);
  }
  async move(f, to) { const flat = to.clone(); if (f.type === 'N') { await this.face(f, flat, .2); await this.leap(f, flat); } else { await this.face(f, flat, .28); await this.walk(f, flat); } await this.turn(f, this.home(f), .28); }

  // ---------- Кирпичики боя ----------
  hurt(f, k) { f.dmg = Math.min(.85, f.dmg + k); const u = f.u.uDmg, a = u.value; return this.tween(.15, q => { u.value = a + (f.dmg - a) * q; }); }
  mid(f, h = .6) { return f.world('root', [0, f.height * h, 0]); }
  between(a, b, h = .6) { return this.mid(a, h).lerp(this.mid(b, h), .55); }
  push(f, dir, k, d = .2) { return this.slide(f, f.g.position.clone().addScaledVector(dir, k), d, 'out'); }
  tilt(f, x, z = 0, d = .2, e = 'out') { return this.to(f, { root: [x, 0, z] }, d, e); }
  async defend(f, foe) { // противник видит удар и защищается
    const m = f.kind === 'human' || f.kind === 'rider';
    if ((f.type === 'B' || (f.type === 'Q' && f.army === 'rus')) && f.kind === 'human') { play('magic'); this.fx.dome(this.mid(f, .5), f.side ? '#ff9a5a' : '#8fd8ff', 1.1, f.height * .62); return this.to(f, POSE.cast, .22); }
    if (f.kind === 'rider') this.to(f, { ...HORSE.rear, body: [-.3, 0, 0], '@body': [0, .04, -.05] }, .25);
    if (m) return this.to(f, f.bp.order.length && f.has('foreL') && SHIELDED(f) ? (f.kind === 'rider' ? { armL: POSE.shield.armL, foreL: POSE.shield.foreL, spine: [.05, -.3, 0] } : POSE.shield) : f.kind === 'rider' ? { armR: POSE.parry.armR, foreR: POSE.parry.foreR, wpn: POSE.parry.wpn } : POSE.parry, .2, 'out');
    if (f.kind === 'elephant') { play('trumpet'); return this.to(f, { hd: [-.35, 0, 0], tr1: [-1.4, 0, 0], tr2: [-.6, 0, 0], tr3: [-.7, 0, 0], fr: [-.5, 0, 0], frs: [.7, 0, 0], body: [-.12, 0, 0], earL: [0, .7, 0], earR: [0, -.7, 0] }, .3); }
    if (f.kind === 'boat') return this.to(f, { body: [-.22, 0, 0], hd: [-.25, 0, 0], wa1: [-2.9, 0, 0], wa2: [-2.9, 0, 0], wa3: [-2.9, 0, 0], wa4: [-2.9, 0, 0] }, .25);
    if (f.kind === 'chariot') return this.to(f, { ...HORSE.rear, body: [-.4, 0, 0], '@body': [0, .06, 0], armL: [-1.5, 0, 0], foreL: [-.2, 0, 0] }, .25);
    return this.to(f, { gate: [.35, 0, 0], body: [-.06, 0, 0] }, .25);
  }
  async clash(a, v, dir, k = .16, dmg = .22) { const p = this.between(a, v); play('clang'); this.fx.sparks(p, 28); this.fx.chunks(p, 7, this.fx.colors(v), 1.3, dir); this.st.shake = Math.max(this.st.shake, .35); this.hurt(v, dmg); this.tilt(v, -.14, 0, .12).then(() => this.tilt(v, 0, 0, .3)); await this.push(v, dir, k, .18); }
  // обычный удар по роду фигуры
  async wind(f, kind, d = .34) { if (HUMANISH(f)) return this.to(f, pick(f, POSE['wind' + kind]), d); return this.to(f, WIND[f.kind], d); }
  async hit(f, kind, d = .13) { play('swing'); if (HUMANISH(f)) { this.fx.arc(f, f.side ? '#ffb27a' : '#fff1cf', { v: kind !== 'Side', y: f.kind === 'rider' ? .75 : .6, r0: .4, r1: .72 }); return this.to(f, pick(f, POSE['hit' + kind]), d, 'in'); } return this.to(f, HIT[f.kind], d, 'in'); }
  async counter(v, a, dir) { // жертва отвечает
    const k = THRUST(v) ? 'Thrust' : 'Chop', back = dir.clone().negate(); this.defend(a, v); await this.wind(v, k, .28); await this.hit(v, k, .13);
    const p = this.between(v, a); play('clang'); this.fx.sparks(p, 20); this.fx.chunks(p, 4, this.fx.colors(a), 1, back); this.hurt(a, .12); this.st.shake = Math.max(this.st.shake, .22); await this.push(a, back, .07, .16); this.idle(v, .35); await this.wait(.12);
  }
  async slowmo(k = .3, d = .28) { this.slow = k; await this.wait(d * k); this.slow = 1; }
  async decap(v, dir, pw = 1) {
    const h = v.has('head') ? 'head' : v.has('hd') ? 'hd' : null, side = new V3(-dir.z, 0, dir.x); play('crack'); play('clang'); this.fx.sparks(this.mid(v, .85), 30);
    if (!h) return this.fx.shatter(v, dir, 1.2);
    this.fx.sever(v, h, side.multiplyScalar(-1.5 * pw).addScaledVector(dir, .8 * pw).setY(2.4), new V3(9, 3, 7)); this.fx.chunks(this.mid(v, .85), 14, this.fx.colors(v), 1.3); this.st.shake = .5; this.hurt(v, .5);
    await this.slowmo(.28, .45); if (v.kind === 'human') { this.to(v, POSE.kneel, .5, 'in'); await this.to(v, { '@root': [0, -.2 * v.height, 0] }, .5, 'in'); play('thud'); } else await this.tilt(v, -.12, .1, .4, 'in');
    await this.wait(.12); this.fx.shatter(v, dir, .6);
  }

  // ---------- Дуэль ----------
  async duel(a, v, o = {}) {
    a.detail(true); v.detail(true); void v.bp.pieces; const vp = v.g.position.clone(), ap = a.g.position.clone(), dir = vp.clone().sub(ap).setY(0).normalize(), gap = GAP(a, v), stand = vp.clone().addScaledVector(dir, -gap); this.dir = dir;
    const hidden = this.camera(vp.clone().addScaledVector(dir, -gap * .5), dir, a, v), moved = [];
    for (const f of this.figs) if (f !== a && f !== v && f.g.visible) { const d = f.g.position.clone().sub(stand); d.y = 0; if (d.length() < .72) { d.lengthSq() < .001 ? d.set(-dir.z, 0, dir.x) : d.normalize(); moved.push([f, f.g.position.clone()]); this.slide(f, f.g.position.clone().addScaledVector(d, .3), .4); } }
    a.u.uGlow.value = v.u.uGlow.value = 1.3; if (o.revenge) { const u = a.u.uRage; this.onTitle('Месть!'); play('roar'); this.tween(.6, q => { u.value = q; }); a.u.uDmg.value = Math.max(.5, a.u.uDmg.value); }
    this.face(v, stand, .45); await this.face(a, stand, .22);
    if (a.type === 'N') await this.leap(a, stand); else await this.walk(a, stand, 1.25);
    await this.face(a, vp, .15); await this.wait(.1);
    this.pw = o.revenge ? 1.45 : 1;
    await SIG[a.army + a.type].call(this, a, v, dir);
    if (v.g.visible) this.fx.shatter(v, dir, this.pw);
    await this.slowmo(.4, .3); await this.wait(o.short ? .15 : .5);
    this.idle(a, .35); await this.wait(.2); if (this.fx.fireOff) this.fx.fireOff();
    this.st.free(); for (const f of hidden) f.mesh.visible = true;
    const s = a.u.uRage.value; if (s) { this.tween(.8, q => { a.u.uRage.value = s * (1 - q); }); a.u.uDmg.value = a.dmg; }
    await this.face(a, vp, .15); await this.walk(a, vp, 1.2); await this.turn(a, this.home(a), .3); a.u.uGlow.value = .5; a.detail(false);
    await Promise.all(moved.map(([f, p]) => this.slide(f, p, .3)));
  }
  camera(c, dir, a, v) {
    const asp = this.st.cam.aspect, narrow = asp < .8, off = narrow ? .62 : .25, tan = Math.tan(this.st.cam.fov * PI / 360), H = Math.max(a.height, v.height), r = Math.max((H * .5 + .75) / tan, (GAP(a, v) * .5 * Math.cos(off) + (narrow ? .6 + 1.1 * Math.max(LONG[a.kind], LONG[v.kind]) : .72)) / (tan * asp)); let best;
    for (const s of [-1, 1]) for (const q of [off, -off]) { const d = dir.clone().applyAxisAngle(Y, s * (PI / 2 + q)), pos = c.clone().addScaledVector(d, r * .9).setY(r * .25 + .45), hid = []; for (const f of this.figs) { if (f === a || f === v || !f.g.visible) continue; const w = f.g.position.clone().sub(c).setY(0), t = w.dot(d); if (t > .1 && w.addScaledVector(d, -t).length() < .45 + t * .28) hid.push(f); } const sc = hid.length + (Math.max(Math.abs(pos.x), Math.abs(pos.z)) > 8.4 ? 4 : 0) + (q < 0 ? .3 : 0); if (!best || sc < best.sc) best = { sc, pos, hid }; }
    this.st.cinema(best.pos, c.clone().setY(H * .5), 3.4); if (this.st.cinematic !== false) for (const f of best.hid) f.mesh.visible = false; return best.hid;
  }

  // ---------- Особые сцены ----------
  async promote(f, make) { play('crack'); this.hurt(f, .8); this.tween(.7, u => { f.u.uRage.value = u; }); for (let i = 0; i < 3; i++) { await this.wait(.22); play('crack'); this.fx.sparks(this.mid(f, .3 + i * .2), 14); this.st.shake = .25; } this.fx.flash(this.mid(f), '#ffe0a0', 120); this.fx.shatter(f, new V3(), .7); this.fx.ring(f.g.position, '#ffd070', 2.4, .8); play('magic'); const q = make(); q.g.scale.setScalar(.2); await this.tween(.55, u => q.g.scale.setScalar(.2 + .8 * u), 'back'); await this.wait(.2); return q; }
  async alarm(k) { play('heart'); play('heart', .8); if (!k) return; const a = k.g.rotation.y; await this.to(k, { head: [0, .8, 0], spine: [0, .25, 0] }, .22); await this.to(k, { head: [0, -.8, 0], spine: [0, -.25, 0] }, .32); k.g.rotation.y = a; await this.idle(k, .25); }
  async mate(k, army) { // король роняет оружие и корону, войско преклоняет колени
    const p = k.g.position; this.st.cinema(new V3(p.x * .6 + (p.x > 0 ? -2 : 2), 2.4, p.z + (k.side ? 5.2 : -5.2)), new V3(p.x, .7, p.z), 2); await this.turn(k, this.home(k), .3); await this.wait(.7); await this.to(k, { armR: [-1.2, 0, -.4], foreR: [-.2, 0, 0], spine: [.1, 0, 0] }, .5); this.fx.sever(k, 'wpn', new V3(.3, .4, k.side ? .8 : -.8), new V3(5, 1, 2)); play('clang', .35); await this.wait(.4);
    for (const f of army) if (f !== k && f.g.visible) { const d = .1 + Math.random() * .5; this.wait(d).then(() => this.bow(f)); } this.to(k, { '@root': [0, -.2 * k.height, 0] }, .8); await this.to(k, POSE.kneel, .8); play('thud'); this.fx.dust(p.clone(), 12, .7); await this.wait(1.3); this.st.free();
  }
  bow(f) { play('step'); if (f.kind === 'human') { this.to(f, { '@root': [0, -.2 * f.height, 0] }, .5); return this.to(f, POSE.kneel, .5); } if (f.kind === 'tower') return this.to(f, { gate: [-1.3, 0, 0], mast: [0, 0, 1.2] }, .6); if (f.kind === 'boat') return this.to(f, { body: [.14, 0, .12], mast: [.5, 0, .2], hd: [.7, 0, 0] }, .6); return this.to(f, { body: [.16, 0, 0], '@body': [0, -.1, 0], fr: [-.9, 0, 0], frs: [1.7, 0, 0], fl: [-.5, 0, 0], fls: [1.2, 0, 0], neck: [1.1, 0, 0], hd: [.8, 0, 0], head: [.5, 0, 0], tr1: [.3, 0, 0] }, .6); }
}
const HUMANISH = f => f.kind === 'human' || f.kind === 'rider';
const SHIELDED = f => ['rusP', 'rusN', 'greeceP', 'greeceN', 'greeceQ', 'greeceK', 'indiaP', 'indiaN', 'indiaK', 'europeN'].includes(f.army + f.type);
const THRUST = f => ['greeceP', 'greeceN', 'greeceQ', 'indiaN'].includes(f.army + f.type) || f.type === 'B';
const pick = (f, p) => { if (f.kind !== 'rider') return p; const { armR, foreR, wpn, spine, head, armL } = p, o = { armR, foreR, wpn, spine, head }; if (armL) o.armL = armL; for (const k in o) if (!o[k]) delete o[k]; return o; };
const LONG = { rider: .22, elephant: .3, boat: .24, chariot: .3, tower: .16, human: 0 };
const GAP = (a, v) => .86 + LONG[a.kind] + LONG[v.kind] * .75 + (a.army === 'greece' && a.type === 'R' ? .1 : 0);
const WIND = { elephant: { hd: [-.4, 0, 0], tr1: [-1.7, 0, 0], tr2: [-.8, 0, 0], tr3: [-.6, 0, 0], body: [-.1, 0, 0] }, boat: { body: [-.2, 0, 0], '@body': [0, .05, -.22], hd: [-.35, 0, 0] }, tower: { '@ram': [0, 0, -.22], body: [-.05, 0, 0] }, chariot: { ...HORSE.rear, body: [-.5, 0, 0] } };
const HIT = { elephant: { hd: [.35, 0, 0], tr1: [-.6, 0, 0], tr2: [.2, 0, 0], tr3: [0, 0, 0], body: [.08, 0, 0], '@body': [0, 0, .14] }, boat: { body: [.16, 0, 0], '@body': [0, 0, .24], hd: [.35, 0, 0], wa1: [-.9, 0, 0], wa2: [-.9, 0, 0] }, tower: { '@ram': [0, 0, .3], body: [.05, 0, 0] }, chariot: { body: [.1, 0, 0], '@body': [0, 0, .12], fr: [-1, 0, 0], fl: [-1, 0, 0], frs: [.2, 0, 0], fls: [.2, 0, 0] } };

// ---------- Коронные бои: у каждой армии свои ----------
// Пролог для всех: удар → защита → ответный удар
async function round(k, a, v, dir, ans = true) { const p = this.defend(v, a); await this.wind(a, k); await p; await this.hit(a, k); await this.clash(a, v, dir); this.idle(a, .3); if (ans) { await this.wait(.18); await this.counter(v, a, dir); this.idle(a, .25); await this.wait(.12); } }
async function hooves(a, v, dir) { play('neigh'); this.defend(v, a); await this.to(a, HORSE.rear, .4); await this.wait(.08); for (const p of ['strike', 'strike2']) { await this.to(a, HORSE[p], .13, 'in'); play('thud'); await this.clash(a, v, dir, .06, .22); if (p === 'strike') await this.to(a, HORSE.rear, .2); } this.idle(a, .3); await this.wait(.15); }
const SIG = {
  // РУСЬ
  async rusP(a, v, d) { await round.call(this, 'Chop', a, v, d); await this.wind(a, 'Side', .25); this.defend(v, a); await this.hit(a, 'Side'); await this.clash(a, v, d, .05); await this.wind(a, 'Chop', .38); this.fx.arc(a, '#ffe2a8', { v: 1 }); await this.hit(a, 'Chop', .1); this.fx.shatter(v, d.clone().setY(-.2), this.pw); },
  async rusN(a, v, d) { await hooves.call(this, a, v, d); await this.counter(v, a, d); await this.wind(a, 'Side', .35); await this.hit(a, 'Side', .11); await this.decap(v, d, 1.8 * this.pw); },
  async rusB(a, v, d) { await round.call(this, 'Thrust', a, v, d); this.to(a, POSE.cast, .4); play('magic'); const b = this.fx.bear(), s = a.g.position.clone(), side = new V3(-d.z, 0, d.x).multiplyScalar(.45); b.g.position.copy(s).addScaledVector(d, .1).add(side); b.g.rotation.y = Math.atan2(d.x, d.z); this.fx.temp(b.g, 60, () => { if (Math.random() < .5) this.fx.glow(b.g.position.clone().add(new V3(Math.random() * .6 - .3, Math.random() * 1.2, Math.random() * .6 - .3)), new V3(0, .4, 0), '#7fd0ff', .5, .1); }); const T = this.fx.tmp.at(-1);
    await this.tween(.6, u => { b.g.scale.setScalar(.3 + u * .85); b.mat.opacity = u * .34; }); play('roar'); this.defend(v, a); await this.tween(.35, u => { b.arms.forEach((m, i) => { m.rotation.x = -2.5 * u; m.rotation.z = (i ? .4 : -.4) * u; }); b.h.rotation.x = -.4 * u; }); const p0 = b.g.position.clone(), p1 = v.g.position.clone().addScaledVector(d, -.45);
    await this.tween(.22, u => { b.g.position.lerpVectors(p0, p1, u); }, 'in'); await this.tween(.12, u => { b.arms.forEach(m => { m.rotation.x = -2.5 + 2.1 * u; }); }, 'in'); play('thud'); this.fx.sparks(this.mid(v), 40, '#9fe0ff'); this.fx.shatter(v, d, 1.2 * this.pw); await this.tween(.6, u => { b.mat.opacity = .34 * (1 - u); }); T.life = .001; },
  async rusR(a, v, d) { await round.call(this, 'Chop', a, v, d); await this.to(a, { hd: [-.5, 0, 0], body: [-.1, 0, 0] }, .3); play('roar'); this.defend(v, a); this.to(a, { hd: [.45, 0, 0] }, .3); await this.tween(.75, () => { for (let i = 0; i < 4; i++) { const p = a.world('hd', [0, .34, .2]); this.fx.glow(p, d.clone().multiplyScalar(2.2 + Math.random()).add(new V3(Math.random() - .5, Math.random() * .5 - .3, Math.random() - .5).multiplyScalar(.9)), ['#ff5a14', '#ffa030', '#ffd870'][i % 3], .5, .2, { grow: 1 }); } this.fx.flash(this.mid(v), '#ff7a30', 18); v.u.uRage.value = Math.min(1, v.u.uRage.value + .03); }, 'lin'); this.hurt(v, .4); await this.push(a, d.clone().negate(), .35, .35); await this.slide(a, a.g.position.clone().addScaledVector(d, .62), .16, 'in'); play('thud'); this.fx.shatter(v, d, 1.5 * this.pw); },
  async rusQ(a, v, d) { await round.call(this, 'Thrust', a, v, d); await this.to(a, POSE.cast, .35); play('ice'); this.defend(v, a); const p = this.mid(v, .5); this.to(a, POSE.aim, .25); this.tween(.9, () => { const q = a.world('wpn', [0, 0, .7]); for (let i = 0; i < 3; i++) this.fx.glow(q, p.clone().sub(q).multiplyScalar(1.7).add(new V3(Math.random() - .5, Math.random() - .5, Math.random() - .5)), '#bfeaff', .55, .1); }, 'lin'); await this.tween(1, u => { v.u.uFrost.value = u; }); this.fx.dust(v.g.position.clone(), 10, .6, '#cfeeff'); await this.wait(.25); await this.to(a, { armR: [-1.8, 0, -.1], foreR: [-1, 0, 0] }, .25); await this.to(a, POSE.slam, .12, 'in'); play('ice'); play('crack'); this.fx.ring(a.g.position, '#9fe6ff', 2.2); this.fx.sparks(p, 50, '#d8f4ff', 3); this.fx.shatter(v, d, .9 * this.pw); },
  async rusK(a, v, d) { await KING.call(this, a, v, d, '#ffcf80'); },
  // ГРЕЦИЯ
  async greeceP(a, v, d) { await round.call(this, 'Thrust', a, v, d); await this.to(a, { armL: [.2, 0, .3], foreL: [-1.6, 0, 0], spine: [0, .5, 0] }, .22); this.defend(v, a); await this.to(a, POSE.bash, .12, 'in'); await this.clash(a, v, d, .14); await this.wind(a, 'Thrust', .3); await this.hit(a, 'Thrust', .1); play('crack'); this.fx.sparks(this.mid(v, .6), 20); await this.slowmo(.3, .3); await this.tilt(v, -.35, 0, .2); this.fx.shatter(v, d, 1.1 * this.pw); },
  async greeceN(a, v, d) { play('neigh'); await round.call(this, 'Thrust', a, v, d); await this.turn(a, a.g.rotation.y + PI, .35); this.defend(v, a); await this.to(a, HORSE.coil, .28); await this.to(a, HORSE.kick, .11, 'in'); play('thud'); play('crack'); this.fx.sparks(this.mid(v, .5), 34); this.hurt(v, .5); this.st.shake = .8; const p = v.g.position.clone(); this.tilt(v, -1.2, 0, .5, 'out'); await this.slide(v, p.addScaledVector(d, 1.15), .42, 'lin', .7); this.fx.shatter(v, d, 1.3 * this.pw); this.idle(a, .3); await this.wait(.3); await this.turn(a, a.g.rotation.y + PI, .35); },
  async greeceB(a, v, d) { await round.call(this, 'Thrust', a, v, d); this.to(a, POSE.cast, .5); const h = this.st.sun.intensity; this.fx.fireOff = () => { this.st.sun.intensity = h; this.fx.fireOff = null; }; await this.tween(.5, u => { this.st.sun.intensity = h * (1 - .7 * u); }); this.defend(v, a); await this.wait(.2); for (let i = 0; i < 3; i++) { play('thunder'); const p = this.mid(v, i < 2 ? .8 : .5); this.fx.bolt(p.clone().add(new V3(Math.random() * 2 - 1, 7, Math.random() * 2 - 1)), p, '#cfe8ff', i < 2 ? .22 : .45); this.fx.sparks(p, 24, '#cfe8ff', 3); this.st.shake = .6; this.hurt(v, .25); this.tilt(v, (i % 2 ? .1 : -.12), .08, .1); await this.wait(i < 2 ? .3 : .08); } this.fx.shatter(v, new V3(), 1.35 * this.pw); await this.wait(.3); },
  async greeceR(a, v, d) { play('roar'); await round.call(this, 'Side', a, v, d); this.defend(v, a); await this.to(a, { armR: [-3, 0, -.1], foreR: [-.5, 0, 0], wpn: [-.4, 0, 0], armL: [-2.9, 0, .1], foreL: [-.5, 0, 0], spine: [-.35, 0, 0], ...step }, .55); play('swing'); await this.to(a, { armR: [-.75, 0, .2], foreR: [0, 0, 0], wpn: [1.5, 0, 0], armL: [-.8, 0, -.2], foreL: [0, 0, 0], spine: [.6, 0, 0], '@root': [0, -.06, .1] }, .12, 'in'); play('thud'); this.st.shake = 1.3; this.fx.ring(v.g.position, '#ffd9a0', 2.8); await this.tween(.07, u => { v.g.scale.set(1 + u * .3, 1 - u * .65, 1 + u * .3); }, 'lin'); this.fx.shatter(v, new V3(), 1.2 * this.pw, v.g.position.clone().setY(.1)); },
  async greeceQ(a, v, d) { await round.call(this, 'Thrust', a, v, d); await this.push(a, d.clone().negate(), .45, .3); this.defend(v, a); await this.to(a, POSE.windThrust, .25); play('swing'); const e = v.g.position.clone().addScaledVector(d, -.5); this.wait(.32).then(() => this.to(a, { ...POSE.hitThrust, armR: [-.8, 0, .1], root: [.25, 0, 0] }, .12, 'in')); await this.slide(a, e, .5, 'lin', 1.35); play('crack'); play('thud'); this.fx.ring(v.g.position, '#9fc8ff', 2.4); this.fx.sparks(this.mid(v, .8), 40); await this.slowmo(.25, .35); this.fx.shatter(v, d.clone().setY(-.3), 1.2 * this.pw); await this.push(a, d.clone().negate(), .3, .2); },
  async greeceK(a, v, d) { await this.to(a, POSE.bash, .16, 'in'); await this.clash(a, v, d, .06); await KING.call(this, a, v, d, '#9fc8ff'); },
  // ИНДИЯ
  async indiaP(a, v, d) { await round.call(this, 'Side', a, v, d); this.defend(v, a); await this.to(a, POSE.windSide, .2); const r = a.g.rotation.y; for (let i = 0; i < 2; i++) { this.to(a, POSE.hitSide, .15); play('swing'); this.fx.arc(a, '#ffe0a0', { r0: .35, r1: .8, a: 5 }); await this.tween(.32, u => { a.g.rotation.y = r + PI * 2 * u; }, 'lin'); if (!i) await this.clash(a, v, d, .03); } await this.decap(v, d, this.pw); },
  async indiaN(a, v, d) { await hooves.call(this, a, v, d); await this.counter(v, a, d); await this.to(a, HORSE.coil, .2); await this.push(a, d.clone().negate(), .75, .4); play('neigh'); this.defend(v, a); this.to(a, { armR: [-.5, 0, -.15], foreR: [-.95, 0, 0], wpn: [1.5, 0, 0], spine: [.4, .2, 0], ...HORSE.leap, body: [0, 0, 0] }, .3); await this.wait(.2); await this.slide(a, a.g.position.clone().addScaledVector(d, .95), .2, 'in'); play('crack'); play('thud'); this.fx.sparks(this.mid(v, .6), 40); this.hurt(v, .5); await this.slowmo(.25, .3); this.tilt(v, -.6, 0, .3); await this.slide(v, v.g.position.clone().addScaledVector(d, .7), .28, 'out', .35); this.fx.shatter(v, d, 1.4 * this.pw); },
  async indiaB(a, v, d) { await round.call(this, 'Chop', a, v, d); play('trumpet'); this.defend(v, a); await this.to(a, { tr1: [-.9, 0, 0], tr2: [-.3, 0, 0], tr3: [-1.2, 0, 0], hd: [.2, 0, 0] }, .3); play('thud'); const s = v.g.position.clone(), up = a.g.position.clone().addScaledVector(d, .8).setY(1.25); this.to(a, { tr1: [-2.2, 0, 0], tr2: [-.35, 0, 0], tr3: [-1.3, 0, 0], hd: [-.45, 0, 0], body: [-.16, 0, 0] }, .65); if (HUMANISH(v)) this.to(v, { armR: [-2.6, 0, -.8], armL: [-2.4, 0, .9], legR: [-.7, 0, 0], legL: [.5, 0, 0], shinL: [.8, 0, 0] }, .4); this.tilt(v, .5, .5, .6); await this.tween(.65, u => { v.g.position.lerpVectors(s, up, u); }); for (let i = 0; i < 2; i++) { await this.to(a, { hd: [-.45, .4, 0] }, .13); await this.to(a, { hd: [-.45, -.4, 0] }, .13); } this.to(a, { hd: [.45, 0, 0], tr1: [-.3, 0, 0], tr2: [0, 0, 0], tr3: [0, 0, 0], body: [.1, 0, 0] }, .16, 'in'); await this.tween(.17, u => { v.g.position.lerpVectors(up, s, u); }, 'in'); play('thud'); this.st.shake = 1.4; this.fx.ring(s, '#ffcf90', 2.8); this.fx.shatter(v, new V3(), 1.35 * this.pw, s.clone()); await this.wait(.2); await this.to(a, { fr: [-1, 0, 0], frs: [1, 0, 0], body: [-.12, 0, 0] }, .3); await this.idle(a, .14); play('thud'); this.st.shake = .6; },
  async indiaR(a, v, d) { this.defend(v, a); await this.to(a, { armL: [-1.5, 0, 0], foreL: [0, 0, 0], armR: [-1.3, 0, .3], foreR: [-1.5, 0, 0], spine: [0, .4, 0] }, .3); for (let i = 0; i < 3; i++) { const p = a.world('wpnL'), q = this.mid(v, .45 + i * .15); play('arrow'); this.fx.arrow(p, q); await this.wait(.2); play('clang'); this.fx.sparks(q, 16); this.hurt(v, .12); this.tilt(v, -.08, i % 2 ? .06 : -.06, .08); await this.wait(.12); } await this.counter(v, a, d); await this.to(a, { ...HORSE.rear, body: [-.5, 0, 0] }, .3); play('neigh'); await this.push(a, d.clone().negate(), .5, .35); this.to(a, { ...HORSE.leap, body: [0, 0, 0] }, .15); this.defend(v, a); const s = a.g.position.clone(); play('hoof'); await this.tween(.26, u => { a.g.position.copy(s).addScaledVector(d, 1.0 * u); a.b.wh1.rotation.x = a.b.wh2.rotation.x = u * 9; }, 'in'); this.fx.shatter(v, d, 1.5 * this.pw); },
  async indiaQ(a, v, d) { await round.call(this, 'Chop', a, v, d); this.defend(v, a); await this.to(a, { armR: [-1.5, 0, -1.4], foreR: [0, 0, 0], wpn: [1.5, 0, 0], armL: [-1.5, 0, 1.4], foreL: [0, 0, 0], wpnL: [1.5, 0, 0], spine: [0, 0, 0] }, .3); const r = a.g.rotation.y, s = a.g.position.clone(); let n = 0; await this.tween(1.05, u => { a.g.rotation.y = r + PI * 8 * u; a.g.position.copy(s).addScaledVector(d, .14 * Math.sin(u * PI)); const k = Math.floor(u * 6); if (k > n) { n = k; play('swing'); play('clang'); this.fx.arc(a, '#ffdf9a', { r0: .3, r1: .85, a: 6, y: .5 + (k % 3) * .12 }); this.fx.sparks(this.mid(v, .4 + (k % 3) * .2), 14); this.fx.chunks(this.mid(v), 6, this.fx.colors(v), 1.4); this.hurt(v, .12); } }, 'lin'); await this.to(a, { armR: [-1.2, 0, -1.1], foreR: [-.2, 0, 0], wpn: [1.3, 0, 0], armL: [-1.2, 0, 1.1], foreL: [-.2, 0, 0], wpnL: [1.3, 0, 0], legL: [-.4, 0, .04], shinL: [.4, 0, 0], legR: [.3, 0, -.04], shinR: [.2, 0, 0], spine: [.28, 0, 0], head: [-.15, 0, 0], '@root': [0, -.05, 0] }, .2); await this.wait(.25); play('crack'); await this.decap(v, d, this.pw); },
  async indiaK(a, v, d) { await KING.call(this, a, v, d, '#ffb060'); },
  // ЕВРОПА
  async europeP(a, v, d) { await round.call(this, 'Chop', a, v, d); this.to(a, { spine: [.55, .3, 0], '@root': [0, -.08, 0] }, .25); await this.wind(a, 'Side', .3); this.to(a, { spine: [.5, .8, 0] }, .13); await this.hit(a, 'Side', .13); play('crack'); this.fx.sparks(this.mid(v, .2), 20); this.hurt(v, .3); await this.tilt(v, -1.25, 0, .35, 'in'); play('thud'); this.fx.dust(v.g.position.clone(), 10, .7); await this.wind(a, 'Chop', .4); await this.hit(a, 'Chop', .1); this.fx.shatter(v, new V3(), 1.1 * this.pw); },
  async europeN(a, v, d) { await hooves.call(this, a, v, d); await this.counter(v, a, d); await this.wind(a, 'Chop', .28); this.defend(v, a); await this.hit(a, 'Chop'); await this.clash(a, v, d, .03); await this.wind(a, 'Side', .35); await this.hit(a, 'Side', .1); await this.decap(v, d, this.pw); },
  async europeB(a, v, d) { await round.call(this, 'Thrust', a, v, d); await this.to(a, POSE.cast, .35); play('magic'); this.defend(v, a); await this.wait(.2); await this.to(a, POSE.aim, .2); const s = v.g.position.clone(); this.fx.beam(a.world('wpn', [0, 0, .7]), this.mid(v, .55), '#ffe9a8', 1.3, .06); play('magic'); this.tween(1.2, (u, l) => { v.u.uRage.value = l; this.fx.flash(this.mid(v), '#ffe0a0', 22); if (Math.random() < .6) this.fx.glow(this.mid(v, Math.random()), new V3(Math.random() - .5, .9, Math.random() - .5), '#ffe6a0', .6, .12); }, 'lin'); this.hurt(v, .7); if (HUMANISH(v)) this.to(v, { armR: [-.4, 0, -1.3], armL: [-.4, 0, 1.3], head: [-.5, 0, 0], spine: [-.3, 0, 0] }, .7); await this.tween(1.2, u => { v.g.position.y = s.y + u * .6; v.g.rotation.y += .02; }); this.fx.flash(this.mid(v), '#fff3c8', 160); this.fx.ring(s, '#ffe9a8', 2.6); play('thunder'); this.fx.shatter(v, new V3(), 1.5 * this.pw); },
  async europeR(a, v, d) { await round.call(this, 'Chop', a, v, d); for (let i = 0; i < 3; i++) { this.defend(v, a); await this.to(a, { '@ram': [0, 0, -.26], body: [-.06, 0, 0] }, .32 - i * .05); play('drag'); await this.to(a, { '@ram': [0, 0, .4], body: [.07, 0, 0], '@body': [0, 0, .08] }, .1, 'in'); play('thud'); if (i < 2) await this.clash(a, v, d, .04, .2); } this.fx.sparks(this.mid(v, .4), 30); this.fx.shatter(v, d, 1.6 * this.pw); },
  async europeQ(a, v, d) { await round.call(this, 'Side', a, v, d); await this.push(a, d.clone().negate(), .35, .3); this.defend(v, a); await this.to(a, { ...POSE.windSide, spine: [.35, -.9, 0], '@root': [0, -.06, 0] }, .35); await this.wait(.15); play('swing'); const s = a.g.position.clone(), side = new V3(-d.z, 0, d.x); this.to(a, POSE.hitSide, .14, 'in'); this.fx.arc(v, '#e8d8ff', { r0: .2, r1: .9, a: 6 }); await this.tween(.17, u => { a.g.position.copy(s).addScaledVector(d, 1.95 * u).addScaledVector(side, Math.sin(u * PI) * .35); }, 'lin'); play('clang'); await this.wait(.4); play('crack'); this.hurt(v, .8); await this.wait(.18); const h = v.has('spine') ? 'spine' : null; if (h && v.kind === 'human') { this.fx.sever(v, 'spine', side.clone().multiplyScalar(.7).setY(.7), new V3(1, 0, 3)); await this.slowmo(.35, .5); } this.fx.shatter(v, side, .8 * this.pw); },
  async europeK(a, v, d) { await KING.call(this, a, v, d, '#e0c8ff'); },
};
async function KING(a, v, d, color) { await round.call(this, 'Side', a, v, d); this.defend(v, a); await this.to(a, { armR: [-3, 0, .1], foreR: [-.6, 0, 0], wpn: [-.5, 0, 0], armL: [-2.6, 0, .3], foreL: [-.6, 0, 0], spine: [-.3, 0, 0], ...step }, .5); this.fx.flash(this.mid(a, 1), color, 25); await this.wait(.12); await this.hit(a, 'Chop', .1); play('thud'); play('thunder'); this.fx.ring(v.g.position, color, 3.2, .8); this.fx.ring(v.g.position, '#fff', 1.8, .5); this.st.shake = 1.2; this.fx.shatter(v, d, 1.5 * this.pw); }
export { SIG };
