/* Правила игры и решатель. Работает и в браузере (window.Engine), и в Node (генератор уровней). */
(function (root) {
  'use strict';
  // Символы клеток
  const T = {
    WALL: '#', FLOOR: '.', GOAL: 'o', RED: 'r', BLUE: 'b', ICE: '~', FIRE: 'f', PIT: 'O', CRACK: 'c',
    SPIKE: 's', PLATE: 'p', GATE: 'g', PORTAL: 't', DOOR: 'D', UP: '^', RIGHT: '>', DOWN: 'v', LEFT: '<'
  };
  // Типы ящиков: 0 обычный, 1 красный, 2 синий, 3 бочка с водой
  const BARREL = 3, GONE = 255;
  const BELT = { '^': 0, '>': 1, 'v': 2, '<': 3 };

  /* Уровень: {w,h,t:'символы построчно',p:клетка игрока,c:[[клетка,тип],...],sol:'URDL...'}
     Состояние — Uint8Array: [игрок, фаза шипов, ящики..., изменяемые клетки...]
     Изменяемая клетка: 0 — как в начале, 1 — обезврежена (пол), 2 — плита провалилась (яма). */
  function load(l) {
    const w = l.w, h = l.h, t = l.t.split(''), n = t.length;
    const L = { w, h, t, n, D: [-w, 1, w, -1], goals: [], plates: [], portals: [], mut: [], mi: new Int16Array(n).fill(-1), belts: false, spikes: false, loop: false, res: 0, src: l };
    t.forEach((c, i) => {
      if (c === 'o' || c === 'r' || c === 'b') L.goals.push(i);
      if (c === 'p') L.plates.push(i);
      if (c === 't') L.portals.push(i);
      if (c in BELT) L.belts = true;
      if (c === 's') L.spikes = true;
      if (c === 'D') L.door = i;
      if (c === 'f' || c === 'O' || c === 'c') { L.mi[i] = L.mut.length; L.mut.push(i); }
    });
    const cr = l.c.slice().sort((a, b) => a[1] - b[1]);
    L.types = cr.map(c => c[1]); L.nc = cr.length;
    const s = new Uint8Array(2 + L.nc + L.mut.length);
    s[0] = l.p; cr.forEach((c, i) => { s[2 + i] = c[0]; });
    L.start = s;
    return L;
  }
  // Что сейчас находится в клетке с учётом изменений
  function tile(L, s, i) {
    const m = L.mi[i], c = L.t[i];
    if (m < 0) return c;
    const v = s[2 + L.nc + m];
    return v === 0 ? c : v === 1 ? '.' : 'O';
  }
  function crateAt(L, s, i) { for (let k = 0; k < L.nc; k++) if (s[2 + k] === i) return k; return -1; }
  function goalOk(L, s, g) {
    const k = crateAt(L, s, g); if (k < 0) return false;
    const y = L.types[k], c = L.t[g];
    return c === 'o' ? y !== BARREL : c === 'r' ? y === 1 : y === 2;
  }
  function done(L, s) { for (const g of L.goals) if (!goalOk(L, s, g)) return false; return true; }
  // Шлюзы открыты, когда нажаты все кнопки. skip — ящик, который сейчас едет и не считается
  function gatesOpen(L, s, skip, countPlayer) {
    for (const p of L.plates) {
      if (countPlayer && s[0] === p) continue;
      const k = crateAt(L, s, p);
      if (k < 0 || k === skip) return false;
    }
    return true;
  }
  function crateFree(L, s, i, k, countPlayer) {
    const c = L.t[i];
    if (c === '#' || c === 'D') return false;
    if (crateAt(L, s, i) >= 0) return false;
    if (countPlayer && s[0] === i) return false;
    return c !== 'g' || gatesOpen(L, s, k, countPlayer);
  }

  /* Один ход. Возвращает новое состояние или null (ход невозможен).
     L.res: 0 — обычный ход, 1 — вышел в дверь, 2 — робот погиб.
     ev — необязательный массив событий для анимации: {t:время, k:вид, id:ящик|-1, to:клетка}. */
  function step(L, s, d, ev) {
    L.res = 0;
    const t = s[0] + L.D[d], c = L.t[t];
    if (c === '#') return null;
    if (c === 'D') {
      if (!done(L, s)) return null;
      const n = s.slice(); n[0] = t; L.res = 1; if (ev) ev.push({ t: 0, k: 'm', id: -1, to: t }); return n;
    }
    const k = crateAt(L, s, t);
    if (k < 0 && c === 'g' && !gatesOpen(L, s, -1, false)) return null;
    const n = s.slice();
    if (k >= 0) {
      const t2 = t + L.D[d];
      if (!crateFree(L, s, t2, k, false)) return null;
      n[2 + k] = t2; if (ev) ev.push({ t: 0, k: 'm', id: k, to: t2, push: 1 });
    }
    leave(L, n, 0, ev);
    n[0] = t; if (ev) ev.push({ t: 0, k: 'm', id: -1, to: t, push: k >= 0 ? 1 : 0 });
    if (L.spikes) n[1] = (s[1] + 1) % 3;
    let ta = 1, tb = 1;
    if (k >= 0) ta = crateSettle(L, n, k, d, 1, ev);
    tb = playerSettle(L, n, d, 1, ev);
    // Лента продолжает тянуть всё, что на ней стоит и больше не заблокировано
    if (L.belts) {
      let time = Math.max(ta, tb), again = true, guard = 0;
      while (again && !L.res) {
        again = false;
        if (++guard > 25) { L.loop = true; break; }
        for (let q = 0; q < L.nc; q++) {
          const pos = n[2 + q]; if (pos === GONE) continue;
          const b = BELT[L.t[pos]]; if (b === undefined) continue;
          if (crateFree(L, n, pos + L.D[b], q, true)) { time = crateSettle(L, n, q, b, time, ev); again = true; }
        }
        const b = BELT[L.t[n[0]]];
        if (b !== undefined && playerFree(L, n, n[0] + L.D[b])) { time = playerSettle(L, n, b, time, ev); again = true; }
      }
    }
    if (!L.res && L.spikes && n[1] === 2 && L.t[n[0]] === 's') { L.res = 2; if (ev) ev.push({ t: Math.max(ta, tb), k: 'die', id: -1, to: n[0], by: 's' }); }
    return n;
  }
  // Треснувшая плита проваливается, когда робот с неё сходит
  function leave(L, n, time, ev) {
    const i = n[0], m = L.mi[i];
    if (m >= 0 && L.t[i] === 'c' && n[2 + L.nc + m] === 0) { n[2 + L.nc + m] = 2; if (ev) ev.push({ t: time + .6, k: 'crack', id: -1, to: i }); }
  }
  function crateSettle(L, n, k, d, time, ev) {
    for (let g = 0; g < 60; g++) {
      const i = n[2 + k], c = tile(L, n, i), mi = 2 + L.nc + L.mi[i];
      if (c === 'O') { n[2 + k] = GONE; n[mi] = 1; if (ev) ev.push({ t: time, k: 'fill', id: k, to: i }); return time + 1; }
      if (c === 'f') {
        n[2 + k] = GONE;
        if (L.types[k] === BARREL) { n[mi] = 1; if (ev) ev.push({ t: time, k: 'douse', id: k, to: i }); }
        else if (ev) ev.push({ t: time, k: 'burn', id: k, to: i });
        return time + 1;
      }
      if (c === 't') {
        const o = L.portals[0] === i ? L.portals[1] : L.portals[0];
        if (crateAt(L, n, o) < 0 && n[0] !== o) { n[2 + k] = o; if (ev) ev.push({ t: time, k: 'tp', id: k, to: o }); return time + 1; }
        return time;
      }
      if (c in BELT) d = BELT[c]; else if (c !== '~') return time;
      const x = i + L.D[d];
      if (!crateFree(L, n, x, k, true)) return time;
      n[2 + k] = x; if (ev) ev.push({ t: time, k: 'm', id: k, to: x, slide: 1 }); time++;
    }
    L.loop = true; return time;
  }
  function playerFree(L, n, x) {
    const c = L.t[x];
    if (c === '#') return false;
    if (c === 'D') return done(L, n);
    if (crateAt(L, n, x) >= 0) return false;
    return c !== 'g' || gatesOpen(L, n, -1, false);
  }
  function playerSettle(L, n, d, time, ev) {
    for (let g = 0; g < 60; g++) {
      const i = n[0], c = tile(L, n, i);
      if (c === 'D') { L.res = 1; return time; }
      if (c === 'O' || c === 'f') { L.res = 2; if (ev) ev.push({ t: time, k: 'die', id: -1, to: i, by: c }); return time; }
      if (c === 't') {
        const o = L.portals[0] === i ? L.portals[1] : L.portals[0];
        if (crateAt(L, n, o) < 0) { n[0] = o; if (ev) ev.push({ t: time, k: 'tp', id: -1, to: o }); return time + 1; }
        return time;
      }
      if (c in BELT) d = BELT[c]; else if (c !== '~') return time;
      const x = i + L.D[d];
      if (!playerFree(L, n, x)) return time;
      n[0] = x; if (ev) ev.push({ t: time, k: 'm', id: -1, to: x, slide: 1 }); time++;
    }
    L.loop = true; return time;
  }

  /* ---------- Решатель: поиск в ширину, находит кратчайшее решение ---------- */
  // Клетки, из которых ящик в принципе может попасть на подходящую метку (с запасом, без ложных запретов)
  function aliveMap(L, color) {
    const rev = Array.from({ length: L.n }, () => []);
    const solid = i => L.t[i] === '#' || L.t[i] === 'D' || L.t[i] === undefined;
    for (let i = 0; i < L.n; i++) {
      if (solid(i)) continue;
      const c = L.t[i], free = c === '~' || c in BELT;
      for (let d = 0; d < 4; d++) {
        const x = i + L.D[d], b = i - L.D[d];
        if (!solid(x) && (free || !solid(b) || L.t[b] === 'D')) rev[x].push(i);
      }
      if (c === 't') for (const o of L.portals) if (o !== i) rev[o].push(i);
    }
    const ok = new Uint8Array(L.n), q = [];
    for (const g of L.goals) { const c = L.t[g]; if (color === 3 ? false : c === 'o' || (c === 'r' && color === 1) || (c === 'b' && color === 2)) { ok[g] = 1; q.push(g); } }
    while (q.length) for (const j of rev[q.pop()]) if (!ok[j]) { ok[j] = 1; q.push(j); }
    return ok;
  }
  function solver(L, from, cap) {
    const nc = L.nc, alive = [0, 1, 2].map(c => aliveMap(L, c));
    const need = [L.goals.length, L.goals.filter(g => L.t[g] === 'r').length, L.goals.filter(g => L.t[g] === 'b').length];
    const seen = new Set(), st = [from], par = [-1], mv = [0];
    const buf = new Array(from.length);
    const key = s => {
      for (let i = 0; i < s.length; i++) buf[i] = s[i];
      for (let i = 1; i < nc; i++) for (let j = i; j > 0 && L.types[j] === L.types[j - 1] && buf[2 + j] < buf[1 + j]; j--) { const x = buf[2 + j]; buf[2 + j] = buf[1 + j]; buf[1 + j] = x; }
      return String.fromCharCode.apply(null, buf);
    };
    const hopeless = s => {
      let a = 0, r = 0, b = 0;
      for (let k = 0; k < nc; k++) { const p = s[2 + k], y = L.types[k]; if (p === GONE || y === BARREL || !alive[y][p]) continue; a++; if (y === 1) r++; if (y === 2) b++; }
      return a < need[0] || r < need[1] || b < need[2];
    };
    seen.add(key(from));
    let head = 0, out = null;
    // run(k) раскрывает до k состояний; out: null — ещё ищем, строка — решение, false — решения нет, 'cap' в поле capped
    return {
      get states() { return st.length; }, capped: false,
      run(k) {
        if (out !== null) return out;
        while (k-- > 0) {
          if (head >= st.length) return out = false;
          if (st.length > cap) { this.capped = true; return out = false; }
          const s = st[head];
          for (let d = 0; d < 4; d++) {
            const n = step(L, s, d);
            if (!n || L.res === 2) continue;
            if (L.res === 1) { let r = 'URDL'[d]; for (let i = head; par[i] >= 0; i = par[i]) r = 'URDL'[mv[i]] + r; return out = r; }
            const q = key(n); if (seen.has(q)) continue; seen.add(q);
            if (hopeless(n)) continue;
            st.push(n); par.push(head); mv.push(d);
          }
          head++;
        }
        return null;
      }
    };
  }
  const api = { load, tile, step, done, goalOk, gatesOpen, crateAt, solver, BELT, BARREL, GONE, T };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Engine = api;
})(typeof self !== 'undefined' ? self : this);
