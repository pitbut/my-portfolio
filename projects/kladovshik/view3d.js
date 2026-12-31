/* Объёмный вид на three.js. Рисует ту же модель сцены (vis), что и 2D. */
(function () {
  'use strict';
  function View3D(cv) {
    const T = THREE, R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 200);
    scene.add(new T.HemisphereLight('#ffffff', '#c9a58c', 1.35));
    const sun = new T.DirectionalLight('#fff3dc', 2.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .03;
    const sc = sun.shadow.camera; sc.left = sc.bottom = -9; sc.right = sc.top = 9; sc.far = 40; scene.add(sun, sun.target);
    let room = null, dyn = null, W = 1, H = 1, yaw = 0, L = null;
    const mats = {}, M = (c, o) => mats[c + JSON.stringify(o || 0)] || (mats[c + JSON.stringify(o || 0)] = new T.MeshStandardMaterial({ color: c, roughness: .75, ...(o || {}) }));
    const geos = {};
    function rbox(w, h, d, r) { // коробка со скруглёнными рёбрами, центр в середине
      const k = [w, h, d, r].join(); if (geos[k]) return geos[k];
      const s = new T.Shape(), a = w / 2 - r, b = h / 2 - r; s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.closePath();
      const g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelSize: r, bevelThickness: r, bevelSegments: 3 }); g.translate(0, 0, -(d - 2 * r) / 2); return geos[k] = g;
    }
    const box = (w, h, d) => geos['b' + [w, h, d]] || (geos['b' + [w, h, d]] = new T.BoxGeometry(w, h, d));
    const cyl = (a, b, h, n) => geos['c' + [a, b, h, n]] || (geos['c' + [a, b, h, n]] = new T.CylinderGeometry(a, b, h, n || 24));
    const mesh = (g, m, x, y, z, p, sh = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; if (p) p.add(o); return o; };
    const tex = {};
    function canvasTex(key, size, fn) { if (tex[key]) return tex[key]; const c = document.createElement('canvas'); c.width = c.height = size; fn(c.getContext('2d'), size); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return tex[key] = t; }
    // Плоские клетки берут рисунок из 2D-вида, чтобы оба вида читались одинаково
    const flat = (c, pal, odd) => canvasTex('t' + c + (odd ? pal.floor2 : pal.floor), 128, (g, s) => Draw2D.tile(g, c, 0, 0, s, pal, { odd }));
    const side = type => canvasTex('side' + type, 128, (g, s) => {
      const [a, b, c] = Draw2D.WOOD[type]; g.fillStyle = b; g.fillRect(0, 0, s, s); g.fillStyle = a; g.fillRect(s * .1, s * .1, s * .8, s * .8); g.strokeStyle = b; g.lineWidth = s * .03; g.beginPath(); for (const q of [.3, .5, .7]) { g.moveTo(s * .1, s * q); g.lineTo(s * .9, s * q); } g.stroke();
      if (type) { g.fillStyle = '#fff'; Draw2D.mark(g, type, s / 2, s / 2, s * .24); g.fill(); } else { g.strokeStyle = c; g.lineWidth = s * .12; g.beginPath(); g.moveTo(s * .16, s * .84); g.lineTo(s * .84, s * .16); g.stroke(); }
      g.strokeStyle = c; g.lineWidth = s * .03; g.strokeRect(s * .03, s * .03, s * .94, s * .94);
    });
    function makeCrate(type) {
      const o = new T.Group();
      if (type === 3) {
        const m = M('#2ba6a0', { roughness: .45, metalness: .2 });
        mesh(cyl(.33, .33, .66), m, 0, .36, 0, o); for (const y of [.12, .36, .6]) mesh(cyl(.36, .36, .06), M('#14625f'), 0, y, 0, o);
        mesh(cyl(.29, .29, .02), M('#9ff3ff', { roughness: .1, emissive: '#1c7f92' }), 0, .7, 0, o);
      } else {
        const m = new T.MeshStandardMaterial({ map: side(type), roughness: .8 }); mesh(box(.78, .78, .78), m, 0, .39, 0, o);
        const e = M(Draw2D.WOOD[type][1]); for (const x of [-.37, .37]) for (const z of [-.37, .37]) mesh(box(.1, .8, .1), e, x, .4, z, o);
      }
      o.halo = mesh(box(.94, .03, .94), new T.MeshBasicMaterial({ color: '#5fe08d' }), 0, .015, 0, o, false); o.halo.castShadow = false; return o;
    }
    function makeRobot() {
      const o = new T.Group(), w = M('#ffffff', { roughness: .35 }), k = M('#26262e');
      for (const x of [-.27, .27]) { const t = mesh(rbox(.13, .22, .56, .06), k, x, .13, 0, o); t.name = 'track'; }
      mesh(rbox(.46, .32, .44, .1), w, 0, .33, 0, o);
      const hd = new T.Group(); hd.position.y = .66; o.add(hd); o.head = hd;
      mesh(rbox(.52, .34, .42, .12), w, 0, 0, 0, hd); mesh(rbox(.42, .2, .06, .025), M('#16222e', { roughness: .2 }), 0, .01, -.2, hd);
      const eye = new T.MeshBasicMaterial({ color: '#6cf0ff' }); o.eyes = [-.1, .1].map(x => mesh(new T.SphereGeometry(.045, 12, 10), eye, x, .01, -.235, hd, false));
      mesh(cyl(.015, .015, .16, 8), k, 0, .24, 0, hd); mesh(new T.SphereGeometry(.05, 14, 10), M('#ff4d3d', { emissive: '#8a1208' }), 0, .33, 0, hd);
      mesh(cyl(.07, .07, .04, 20), M('#ff4d3d'), 0, .35, .22, o).rotation.x = Math.PI / 2;
      for (const x of [-.29, .29]) mesh(rbox(.08, .1, .3, .035), M('#d5dbe3'), x, .36, -.14, o);
      return o;
    }
    const PN = 160, pm = new T.InstancedMesh(box(1, 1, 1), new T.MeshBasicMaterial(), PN), dummy = new T.Object3D(), col = new T.Color(); pm.frustumCulled = false; pm.count = 0; scene.add(pm);
    const arrow = new T.Group(); { const s = new T.Shape(); [[0, .36], [.32, -.02], [.12, -.02], [.12, -.32], [-.12, -.32], [-.12, -.02], [-.32, -.02]].forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const m = mesh(new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }), new T.MeshBasicMaterial({ color: '#ffc531' }), 0, 0, 0, arrow); m.rotation.x = -Math.PI / 2; scene.add(arrow); }

    this.build = v => {
      if (room) { scene.remove(room); room.traverse(o => { if (o.own) o.own.dispose(); }); }
      L = v.L; room = new T.Group(); scene.add(room); dyn = { tiles: [], gates: [], spikes: [], plates: [], crates: [], fires: [] };
      const pal = v.pal, wm = M(pal.wall), cm = M(pal.cap);
      for (let i = 0; i < L.n; i++) {
        const x = i % L.w, z = i / L.w | 0;
        if (v.wall[i] && i !== L.door) { mesh(box(1, .6, 1), wm, x, .1, z, room); mesh(rbox(.98, .12, .98, .05), cm, x, .44, z, room); continue; }
        if (!v.wall[i] && L.t[i] === '#') continue;
        const t = { i, x, z, g: new T.Group(), c: null }; t.g.position.set(x, 0, z); room.add(t.g); dyn.tiles.push(t);
      }
      const dx = L.door % L.w, dz = L.door / L.w | 0, dg = new T.Group(); dg.position.set(dx, 0, dz); if (dx === 0 || dx === L.w - 1) dg.rotation.y = Math.PI / 2; room.add(dg);
      const post = M('#2c2b33'); for (const x of [-.44, .44]) mesh(box(.12, 1.1, .5), post, x, .45, 0, dg); mesh(box(1, .16, .5), post, 0, 1.02, 0, dg);
      dyn.door = mesh(box(.76, .94, .16), M('#ff4d3d', { roughness: .5 }), 0, .47, 0, dg); mesh(box(.8, .1, .2), M('#ffc531'), 0, 0, 0, dyn.door);
      dyn.lamp = [.26, -.26].map(z => mesh(box(.3, .08, .03), new T.MeshBasicMaterial(), 0, 1.02, z, dg, false));
      dyn.crates = v.crates.map(e => { const o = makeCrate(e.type); room.add(o); return o; });
      dyn.robot = makeRobot(); room.add(dyn.robot);
      const cx = (L.w - 1) / 2, cz = (L.h - 1) / 2; sun.position.set(cx - 5, 12, cz + 4); sun.target.position.set(cx, 0, cz); fit(true);
    };
    function setTile(t, c, pal) {
      t.c = c; t.g.clear(); t.kind = null; const odd = (t.x + t.z) & 1;
      const base = M(odd ? pal.floor2 : pal.floor), under = M(pal.wall);
      if (c === 'O') { const d = M('#17131a', { roughness: 1 }); mesh(box(1, .05, 1), d, 0, -.95, 0, t.g, false); for (const [x, z, w, k] of [[-.48, 0, .04, 1], [.48, 0, .04, 1], [0, -.48, 1, .04], [0, .48, 1, .04]]) mesh(box(w, 1, k), under, x, -.5, z, t.g, false); return; }
      if (c === 'D') { mesh(box(1, .2, 1), base, 0, -.1, 0, t.g, false); return; }
      const map = '.gfsp'.includes(c) ? null : flat(c, pal, odd);
      mesh(box(1, .2, 1), base, 0, -.1, 0, t.g, false);
      if (map) {
        const m = new T.MeshStandardMaterial({ map, roughness: c === '~' ? .15 : .8 }), q = mesh(new T.PlaneGeometry(1, 1), m, 0, .004, 0, t.g, false); q.rotation.x = -Math.PI / 2; q.own = m;
        if (c === 't') { t.kind = 't'; t.spin = q; t.ring = mesh(new T.TorusGeometry(.4, .04, 10, 32), new T.MeshBasicMaterial({ color: '#b07bff' }), 0, .1, 0, t.g, false); t.ring.rotation.x = Math.PI / 2; }
        if (c in Engine.BELT) { // лента: движется отдельная текстура
          const b = canvasTex('belt', 128, (g, s) => Draw2D.tile(g, '^', 0, 0, s, pal, {})); b.wrapT = T.RepeatWrapping; m.map = b; q.rotation.z = -Engine.BELT[c] * Math.PI / 2; q.position.y = .03; t.kind = 'belt'; dyn.belt = b;
        }
      }
      if (c === 'f') { t.kind = 'f'; mesh(box(.9, .02, .9), M('#2a1414'), 0, .01, 0, t.g, false); t.fl = [['#f0431f', .28, .75, -.2, .1], ['#f0431f', .28, .7, .2, -.1], ['#ff7a1c', .25, .95, 0, 0], ['#ffd34a', .15, .6, .03, .2]].map(a => { const o = mesh(new T.ConeGeometry(a[1], a[2], 7), new T.MeshBasicMaterial({ color: a[0] }), a[3], a[2] / 2, a[4], t.g, false); o.h = a[2]; return o; }); }
      if (c === 's') { t.kind = 's'; mesh(box(.88, .03, .88), M('#8b8f98', { metalness: .4 }), 0, .015, 0, t.g, false); t.sp = new T.Group(); t.g.add(t.sp); for (let k = 0; k < 9; k++) { mesh(cyl(.08, .08, .01, 12), M('#26262c'), (k % 3 - 1) * .27, .035, ((k / 3 | 0) - 1) * .27, t.g, false); mesh(cyl(.001, .065, .5, 8), M('#eef0f5', { metalness: .5, roughness: .3 }), (k % 3 - 1) * .27, .25, ((k / 3 | 0) - 1) * .27, t.sp); } }
      if (c === 'p') { t.kind = 'p'; mesh(box(.76, .04, .76), M('#14504f'), 0, .02, 0, t.g, false); t.pl = mesh(rbox(.58, .1, .58, .04), new T.MeshStandardMaterial({ color: '#ffc531' }), 0, .07, 0, t.g); }
      if (c === 'g') { t.kind = 'g'; t.bars = new T.Group(); t.g.add(t.bars); for (let k = 0; k < 4; k++) mesh(cyl(.06, .06, .8, 12), M('#ffc531', { metalness: .3, roughness: .4 }), (k - 1.5) * .25, .4, 0, t.bars); mesh(box(1, .03, .3), M('#2c2b33'), 0, .015, 0, t.g, false); const s = L.t[t.i - 1], e = L.t[t.i + 1]; if (s !== '#' && e !== '#') t.g.rotation.y = Math.PI / 2; }
    }
    // Подбираем расстояние камеры, чтобы комната занимала весь экран при любой пропорции
    let cur = null; const goal = { a: 0, dist: 10 }, vec = new T.Vector3();
    function place(a, dist) { const el = 1.13, cx = (L.w - 1) / 2, cz = (L.h - 1) / 2; cam.position.set(cx + Math.sin(a) * Math.cos(el) * dist, Math.sin(el) * dist, cz + Math.cos(a) * Math.cos(el) * dist); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(); }
    function fit(snap) {
      if (!L) return; goal.a = -yaw * Math.PI / 2; let lo = 3, hi = 80;
      for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; place(goal.a, m); let ok = true; for (const x of [-.5, L.w - .5]) for (const y of [0, .7]) for (const z of [-.5, L.h - .5]) { vec.set(x, y, z).project(cam); if (Math.abs(vec.x) > .95 || Math.abs(vec.y) > .95) ok = false; } if (ok) hi = m; else lo = m; }
      goal.dist = hi; if (snap || !cur) cur = { ...goal };
    }
    this.resize = () => { W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); fit(true); };
    this.setYaw = k => { yaw = k; fit(false); };
    this.draw = (v, dt) => {
      if (!L || !W) return; const k = 1 - Math.exp(-dt * 9), t = v.time;
      cur.a += (goal.a - cur.a) * k; cur.dist += (goal.dist - cur.dist) * k; place(cur.a, cur.dist);
      for (const o of dyn.tiles) {
        const c = v.tile(o.i); if (c !== o.c) setTile(o, c, v.pal);
        if (o.kind === 'f') o.fl.forEach((m, q) => { const s = 1 + .16 * Math.sin(t * 9 + q * 2 + o.i); m.scale.set(1, s, 1); m.position.y = m.h * s / 2; m.rotation.y = t * 2 + q; });
        else if (o.kind === 's') { o.sp.scale.y = Math.max(.02, v.spike); o.sp.visible = v.spike > .03; }
        else if (o.kind === 'p') { const on = v.pressed(o.i); o.pl.position.y = on ? .035 : .07; o.pl.material.color.set(on ? '#5fe08d' : '#ffc531'); }
        else if (o.kind === 'g') { o.bars.position.y = -.82 * v.gate; o.bars.visible = v.gate < .98; }
        else if (o.kind === 't') { o.spin.rotation.z = t * 1.5; o.ring.position.y = .12 + .06 * Math.sin(t * 3 + o.i); }
      }
      if (dyn.belt) dyn.belt.offset.y = -(t * .9 % 1);
      dyn.door.position.y = .47 - .98 * v.door; dyn.door.visible = v.door < .97; for (const l of dyn.lamp) l.material.color.set(v.door > .5 ? '#5fe08d' : '#ff4d3d');
      v.crates.forEach((e, q) => { const o = dyn.crates[q]; o.visible = !e.gone; o.position.set(e.x, e.h, e.y); o.scale.setScalar(Math.max(.01, e.s)); o.halo.visible = e.on; });
      const p = v.robot, o = dyn.robot; o.position.set(p.x, p.h + (p.moving ? .02 * Math.sin(t * 40) : 0), p.y); o.rotation.y = -p.ang; o.scale.setScalar(Math.max(.01, p.s)); o.head.position.y = .66 + .012 * Math.sin(t * 3); const bl = t % 4 < .12 ? .1 : 1; o.eyes.forEach(e => { e.scale.y = bl; });
      arrow.visible = !!v.hint; if (v.hint) { arrow.position.set(v.hint.x, 1.05 + .06 * Math.sin(t * 6), v.hint.y); arrow.rotation.y = -v.hint.d * Math.PI / 2; }
      pm.count = Math.min(PN, v.parts.length);
      for (let q = 0; q < pm.count; q++) { const a = v.parts[q], s = a.size * Math.min(1, a.life * 2); dummy.position.set(a.x, a.h, a.y); dummy.rotation.set(a.life * 5, a.life * 7, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); pm.setMatrixAt(q, dummy.matrix); pm.setColorAt(q, col.set(a.col)); }
      pm.instanceMatrix.needsUpdate = true; if (pm.instanceColor) pm.instanceColor.needsUpdate = true;
      R.render(scene, cam);
    };
  }
  window.View3D = View3D;
})();
