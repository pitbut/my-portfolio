/* Вид сверху: рисует на обычном canvas ту же модель сцены (vis), что и 3D. */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const WOOD = [['#c8853a', '#8d5320', '#e3a95c'], ['#dd4436', '#8f1f1a', '#f3786b'], ['#2f74d6', '#173f86', '#6aa3f2'], ['#2ba6a0', '#14625f', '#8fe6df']];
  function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
  function mark(g, type, cx, cy, r) { // знак цвета: треугольник или круг, чтобы различать и без цвета
    g.beginPath();
    if (type === 1) { g.moveTo(cx, cy - r); g.lineTo(cx + r, cy + r * .8); g.lineTo(cx - r, cy + r * .8); g.closePath(); } else g.arc(cx, cy, r * .9, 0, TAU);
  }
  function tile(g, c, x, y, s, pal, o) {
    o = o || {}; const t = o.t || 0;
    g.fillStyle = (o.odd ? pal.floor2 : pal.floor); g.fillRect(x, y, s, s);
    g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = g.lineJoin = 'round';
    if ('orb'.includes(c)) {
      const col = c === 'r' ? '#c92a1e' : c === 'b' ? '#1d5cc0' : '#1b1a20';
      g.strokeStyle = col; g.lineWidth = .07;
      for (let k = 0; k < 4; k++) { g.save(); g.translate(.5, .5); g.rotate(k * TAU / 4); g.beginPath(); g.moveTo(-.36, -.16); g.lineTo(-.36, -.36); g.lineTo(-.16, -.36); g.stroke(); g.restore(); }
      g.fillStyle = col; if (c === 'o') { g.beginPath(); g.moveTo(.5, .36); g.lineTo(.64, .5); g.lineTo(.5, .64); g.lineTo(.36, .5); g.fill(); } else { mark(g, c === 'r' ? 1 : 2, .5, .5, .17); g.fill(); }
    } else if (c === '~') {
      const q = g.createLinearGradient(0, 0, 1, 1); q.addColorStop(0, '#c8f1ff'); q.addColorStop(1, '#6cc4ee'); g.fillStyle = q; g.fillRect(.02, .02, .96, .96);
      g.strokeStyle = '#fff'; g.lineWidth = .05; g.beginPath(); g.moveTo(.18, .45); g.lineTo(.45, .18); g.moveTo(.4, .75); g.lineTo(.78, .37); g.stroke();
    } else if (c === 'f') {
      g.fillStyle = '#2a1414'; rr(g, .05, .05, .9, .9, .12); g.fill();
      for (const [cx, k, col] of [[.3, .7, '#f0431f'], [.7, .75, '#f0431f'], [.5, 1, '#ff7a1c'], [.5, .55, '#ffd34a']]) {
        const h = .62 * k * (1 + .1 * Math.sin(t * 9 + cx * 9 + k * 5)); g.fillStyle = col; g.beginPath(); g.moveTo(cx, .86 - h); g.quadraticCurveTo(cx + .26 * k, .62, cx + .15 * k, .82); g.quadraticCurveTo(cx, .94, cx - .15 * k, .82); g.quadraticCurveTo(cx - .26 * k, .62, cx, .86 - h); g.fill();
      }
    } else if (c === 'O') {
      g.fillStyle = '#17131a'; rr(g, .04, .04, .92, .92, .1); g.fill(); g.fillStyle = pal.wall; g.beginPath(); g.moveTo(.04, .1); g.lineTo(.96, .1); g.lineTo(.84, .26); g.lineTo(.16, .26); g.fill();
    } else if (c === 'c') {
      g.strokeStyle = '#4a3b30'; g.lineWidth = .045; g.beginPath(); g.moveTo(.1, .3); g.lineTo(.4, .42); g.lineTo(.5, .7); g.lineTo(.85, .9); g.moveTo(.4, .42); g.lineTo(.62, .3); g.lineTo(.7, .06); g.moveTo(.62, .3); g.lineTo(.92, .42); g.moveTo(.5, .7); g.lineTo(.22, .88); g.stroke();
    } else if (c === 's') {
      const u = o.spike || 0; g.fillStyle = '#8b8f98'; rr(g, .07, .07, .86, .86, .1); g.fill();
      for (let i = 0; i < 9; i++) { const cx = .24 + (i % 3) * .26, cy = .3 + (i / 3 | 0) * .26; g.fillStyle = '#26262c'; g.beginPath(); g.arc(cx, cy, .075, 0, TAU); g.fill(); if (u > .1) { g.fillStyle = u > .7 ? '#ff4d3d' : '#f4f4f7'; g.beginPath(); g.moveTo(cx - .08, cy + .04); g.lineTo(cx, cy - .24 * u); g.lineTo(cx + .08, cy + .04); g.fill(); } }
    } else if (c === 'p') {
      g.fillStyle = '#14504f'; rr(g, .14, .14, .72, .72, .16); g.fill(); g.fillStyle = o.on ? '#5fe08d' : '#ffc531'; const q = o.on ? .24 : .2; rr(g, q, q, 1 - 2 * q, 1 - 2 * q, .12); g.fill();
    } else if (c === 'g') {
      const v = o.open || 0; g.fillStyle = '#2c2b33'; g.fillRect(0, 0, .1, 1); g.fillRect(.9, 0, .1, 1); g.fillStyle = '#ffc531';
      for (let i = 0; i < 4; i++) g.fillRect(.14 + i * .2, 0, .11, 1 - .88 * v);
    } else if (c === 't') {
      for (let i = 0; i < 3; i++) { g.strokeStyle = ['#7b2ff2', '#b07bff', '#f0e4ff'][i]; g.lineWidth = .08; g.beginPath(); g.arc(.5, .5, .38 - i * .12, t * (2 + i), t * (2 + i) + 4.6); g.stroke(); }
    } else if (c in Engine.BELT) {
      g.translate(.5, .5); g.rotate(Engine.BELT[c] * TAU / 4); g.translate(-.5, -.5);
      g.fillStyle = '#3b3b42'; g.fillRect(.06, 0, .88, 1); g.fillStyle = '#6d6d77'; g.fillRect(.06, 0, .08, 1); g.fillRect(.86, 0, .08, 1);
      g.beginPath(); g.rect(.14, 0, .72, 1); g.clip(); g.strokeStyle = '#ffc531'; g.lineWidth = .1; for (let k = -1; k < 3; k++) { const yy = k * .5 + .5 - (t * .9 % .5); g.beginPath(); g.moveTo(.28, yy + .14); g.lineTo(.5, yy - .08); g.lineTo(.72, yy + .14); g.stroke(); }
    }
    g.restore();
  }
  function crate(g, type, x, y, s, on) {
    const [a, b, c] = WOOD[type]; g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = '#0003'; rr(g, .13, .2, .8, .76, .1); g.fill();
    if (type === 3) {
      g.fillStyle = b; g.beginPath(); g.arc(.5, .5, .4, 0, TAU); g.fill(); g.fillStyle = a; g.beginPath(); g.arc(.5, .48, .34, 0, TAU); g.fill();
      g.fillStyle = '#d6fbff'; g.beginPath(); g.moveTo(.5, .24); g.quadraticCurveTo(.76, .56, .5, .7); g.quadraticCurveTo(.24, .56, .5, .24); g.fill();
    } else {
      g.fillStyle = b; rr(g, .09, .09, .82, .82, .09); g.fill(); g.fillStyle = a; rr(g, .17, .17, .66, .66, .03); g.fill();
      g.strokeStyle = b; g.lineWidth = .03; g.beginPath(); for (const q of [.34, .5, .66]) { g.moveTo(q, .17); g.lineTo(q, .83); } g.stroke();
      if (type) { g.fillStyle = '#fff'; mark(g, type, .5, .5, .2); g.fill(); } else { g.strokeStyle = c; g.lineWidth = .11; g.beginPath(); g.moveTo(.23, .77); g.lineTo(.77, .23); g.stroke(); }
      g.strokeStyle = c; g.lineWidth = .025; g.beginPath(); g.moveTo(.13, .85); g.lineTo(.13, .13); g.lineTo(.85, .13); g.stroke();
    }
    if (on) { g.strokeStyle = '#5fe08d'; g.lineWidth = .08; rr(g, .05, .05, .9, .9, .12); g.stroke(); }
    g.restore();
  }
  function robot(g, x, y, s, ang, k) {
    g.save(); g.translate(x + s / 2, y + s / 2); g.scale(s * k, s * k);
    g.fillStyle = '#0003'; g.beginPath(); g.ellipse(.03, .1, .38, .36, 0, 0, TAU); g.fill();
    g.rotate(ang); // 0 — смотрит вверх
    g.fillStyle = '#26262e'; rr(g, -.4, -.28, .16, .56, .07); g.fill(); rr(g, .24, -.28, .16, .56, .07); g.fill();
    g.fillStyle = '#fff'; rr(g, -.3, -.32, .6, .62, .18); g.fill(); g.fillStyle = '#d5dbe3'; rr(g, -.3, .12, .6, .18, .1); g.fill();
    g.fillStyle = '#16222e'; rr(g, -.24, -.3, .48, .24, .1); g.fill();
    g.fillStyle = '#6cf0ff'; g.beginPath(); g.arc(-.11, -.18, .06, 0, TAU); g.arc(.11, -.18, .06, 0, TAU); g.fill();
    g.fillStyle = '#ff4d3d'; g.beginPath(); g.arc(0, .1, .09, 0, TAU); g.fill();
    g.restore();
  }
  function View2D(cv) {
    const g = cv.getContext('2d'); let W = 0, H = 0;
    this.resize = () => { const r = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); };
    this.build = () => {};
    this.draw = (v) => {
      if (cv.width === 0) return;
      const L = v.L, s = Math.floor(Math.min((W - 24) / L.w, (H - 20) / L.h, 92)), ox = Math.round((W - s * L.w) / 2), oy = Math.round((H - s * L.h) / 2), pal = v.pal;
      g.clearRect(0, 0, W, H);
      g.save(); g.translate(ox, oy);
      for (let i = 0; i < L.n; i++) {
        const x = i % L.w, y = i / L.w | 0, c = v.tile(i);
        if (c === '#' || c === 'D') continue;
        tile(g, c, x * s, y * s, s, pal, { t: v.time, odd: (x + y) & 1, spike: v.spike, open: v.gate, on: c === 'p' && v.pressed(i) });
      }
      for (let i = 0; i < L.n; i++) {
        if (!v.wall[i]) continue; const x = i % L.w * s, y = (i / L.w | 0) * s;
        g.fillStyle = pal.wall; g.fillRect(x, y, s + .5, s + .5);
        if (i === L.door) {
          const vert = i % L.w === 0 || i % L.w === L.w - 1; g.fillStyle = pal.floor; g.fillRect(x, y, s, s); g.fillStyle = v.door > .5 ? '#5fe08d' : '#ff4d3d'; g.globalAlpha = .35 + .4 * v.door; g.fillRect(x, y, s, s); g.globalAlpha = 1;
          g.fillStyle = '#2c2b33'; const q = s * .14, e = s * (1 - .84 * v.door);
          if (vert) { g.fillRect(x, y, s, q); g.fillRect(x, y + s - q, s, q); g.fillRect(x + s * .3, y, s * .4, e); } else { g.fillRect(x, y, q, s); g.fillRect(x + s - q, y, q, s); g.fillRect(x, y + s * .3, e, s * .4); }
          if (v.door < .5) { g.fillStyle = '#ffc531'; g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .1, 0, TAU); g.fill(); }
        } else {
          g.fillStyle = pal.cap; rr(g, x + 1.5, y + 1.5, s - 3, s * .8 - 1.5, s * .1); g.fill();
        }
      }
      for (const e of v.crates) if (!e.gone) { const k = e.s * (1 + e.h * .35); g.globalAlpha = Math.max(0, 1 + e.h * .7); crate(g, e.type, (e.x + (1 - k) / 2) * s, (e.y + (1 - k) / 2) * s, s * k, e.on); g.globalAlpha = 1; }
      const p = v.robot; g.globalAlpha = Math.max(0, 1 + Math.min(0, p.h) * .7); robot(g, p.x * s, p.y * s, s, p.ang, p.s * (1 + p.h * .35)); g.globalAlpha = 1;
      if (v.hint) { const h = v.hint; g.save(); g.translate((h.x + .5) * s, (h.y + .5) * s); g.rotate(h.d * TAU / 4); g.scale(s, s); g.translate(0, -.08 * Math.sin(v.time * 6)); g.fillStyle = '#ffc531'; g.strokeStyle = '#1b1a20'; g.lineWidth = .05; g.beginPath(); g.moveTo(0, -.36); g.lineTo(.32, .02); g.lineTo(.12, .02); g.lineTo(.12, .32); g.lineTo(-.12, .32); g.lineTo(-.12, .02); g.lineTo(-.32, .02); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      for (const q of v.parts) { g.globalAlpha = Math.min(1, q.life * 2); g.fillStyle = q.col; const z = q.size * s; g.fillRect((q.x + .5) * s - z / 2, (q.y + .5 - q.h * .6) * s - z / 2, z, z); } g.globalAlpha = 1;
      g.restore();
    };
  }
  window.View2D = View2D; window.Draw2D = { tile, crate, robot, mark, WOOD };
})();
