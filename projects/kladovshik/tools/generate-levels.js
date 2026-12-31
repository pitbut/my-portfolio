/* Генератор уровней: случайная комната улучшается мелкими правками, каждую версию проходит решатель.
   Запуск: node tools/generate-levels.js  → переписывает levels.js. Необязательно: SEED=5 SECONDS=40 ONLY=99,100 OUT=/путь/файл.js */
'use strict';
const E = require('../engine.js'), fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const SECONDS = +process.env.SECONDS || 40, SEED = +process.env.SEED || 1;
const W = [ // длина решения первого и последнего уровня мира, особые клетки, типы ящиков
  { a: 5, b: 34, sp: '' }, { a: 8, b: 42, sp: '~' }, { a: 9, b: 48, sp: 'f' }, { a: 9, b: 52, sp: 'O' },
  { a: 9, b: 54, sp: '^>v<' }, { a: 10, b: 60, sp: 'pg' }, { a: 12, b: 66, sp: 'rb' }, { a: 9, b: 64, sp: 't' },
  { a: 10, b: 66, sp: 'cs' }, { a: 36, b: 100, sp: '*' }];
const MIX = ['~f', '~O', '^>v<pg', 'pgt', 'rb~', 'fOc', 'tst', 'rbpg', '~fpg', '~Opgt'];
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function make(n, seed) {
  const R = rng(seed * 7919 + n * 104729), ri = k => Math.floor(R() * k), pick = a => a[ri(a.length)];
  const wi = Math.floor((n - 1) / 10), i = (n - 1) % 10, w = W[wi], f = i / 9;
  const target = Math.round(w.a + (w.b - w.a) * Math.pow(f, 1.15));
  const sp = w.sp === '*' ? MIX[i] : w.sp, has = c => sp.includes(c);
  const goalsN = target < 14 ? 1 : target < 34 ? 2 : target < 70 ? 2 + ri(2) : 3;
  const cap = target < 30 ? 30000 : target < 60 ? 90000 : n < 100 ? 160000 : 300000;
  const deco = [...new Set(sp)].filter(c => !'rbpgt'.includes(c));

  function fresh() {
    const iw = Math.min(8, 3 + Math.floor(target / 18) + ri(3)), ih = Math.min(7, 3 + Math.floor(target / 22) + ri(3));
    const ww = iw + 2, hh = ih + 2, t = Array(ww * hh).fill('#'), cells = [];
    for (let y = 1; y <= ih; y++) for (let x = 1; x <= iw; x++) { t[y * ww + x] = R() < (iw * ih > 14 ? .2 : .06) ? '#' : '.'; cells.push(y * ww + x); }
    const free = cells.slice().sort(() => R() - .5), take = () => { const c = free.pop(); t[c] = '.'; return c; };
    const l = { w: ww, h: hh, t, p: take(), c: [], cells };
    const put = (s) => { t[take()] = s; };
    for (let g = 0; g < goalsN; g++) {
      if (has('r')) { const y = g % 3 === 0 ? 1 : g % 3 === 1 ? 2 : 0; put('orb'[y]); l.c.push([take(), y]); }
      else { put('o'); l.c.push([take(), 0]); }
    }
    if (has('f')) { const k = target > 40 ? 2 : 1; for (let q = 0; q < k; q++) { put('f'); l.c.push([take(), 3]); } }
    if (has('O')) { const k = target > 30 ? 2 : 1; for (let q = 0; q < k; q++) { put('O'); if (free.length) l.c.push([take(), 0]); } }
    if (has('g')) { put('p'); put('g'); if (target > 22) l.c.push([take(), 0]); if (target > 50) put('g'); }
    if (has('t')) { put('t'); put('t'); }
    for (const c of deco) if (!'fO'.includes(c)) for (let q = 0; q < Math.max(1, cells.length / (deco.length > 3 ? 14 : 8) | 0); q++) if (free.length) put(c);
    const edge = []; for (let k = 0; k < ww * hh; k++) { const x = k % ww, y = k / ww | 0; if ((x === 0 || y === 0 || x === ww - 1 || y === hh - 1) && !((x === 0 || x === ww - 1) && (y === 0 || y === hh - 1))) edge.push(k); }
    l.edge = edge; t[pick(edge)] = 'D';
    return l;
  }
  const clone = l => ({ ...l, t: l.t.slice(), c: l.c.map(c => c.slice()) });
  function mutate(l) {
    const m = clone(l), t = m.t, k = 1 + ri(3);
    for (let q = 0; q < k; q++) {
      const a = pick(m.cells), b = pick(m.cells), occ = c => m.p === c || m.c.some(x => x[0] === c), r = R();
      if (r < .3) { if (!occ(a) && (t[a] === '#' || t[a] === '.')) t[a] = t[a] === '#' ? '.' : '#'; }
      else if (r < .5) { if (!occ(a) && !occ(b)) { const x = t[a]; t[a] = t[b]; t[b] = x; } }
      else if (r < .7) { const c = pick(m.c); if (!occ(a) && t[a] !== '#') c[0] = a; }
      else if (r < .8) { if (!occ(a) && t[a] !== '#') m.p = a; }
      else if (r < .88) { const o = t.indexOf('D'); t[o] = '#'; t[pick(m.edge)] = 'D'; }
      else if (deco.length && !occ(a)) { if (t[a] === '.' || t[a] === '#') t[a] = pick(deco); else if (deco.includes(t[a])) t[a] = R() < .6 ? '.' : pick(deco); }
    }
    return m;
  }
  const strip = l => ({ w: l.w, h: l.h, t: l.t.join(''), p: l.p, c: l.c });
  function judge(l) {
    const t = l.t;
    for (const c of [l.p, ...l.c.map(c => c[0])]) if ('#fOtc^>v<~sD'.includes(t[c])) return null;
    // Всё, что внутри, должно быть одной связной комнатой
    const D = [-l.w, 1, l.w, -1], seen = new Set([l.p]), q = [l.p];
    while (q.length) { const x = q.pop(); if (t[x] === 'D') continue; for (const d of D) { const y = x + d; if (t[y] !== undefined && t[y] !== '#' && !seen.has(y)) { seen.add(y); q.push(y); } } if (t[x] === 't') t.forEach((c, y) => { if (c === 't' && !seen.has(y)) { seen.add(y); q.push(y); } }); }
    if (!seen.has(t.indexOf('D'))) return null;
    for (let x = 0; x < t.length; x++) if (t[x] !== '#' && !seen.has(x)) { if (t[x] === '.') t[x] = '#'; else return null; }
    const L = E.load(strip(l));
    if (E.done(L, L.start)) return null;
    const s = E.solver(L, L.start, cap), sol = s.run(Infinity);
    if (!sol || L.loop) return null;
    // Разбор решения: толчки, смены ящика, сработавшие механики
    let st = L.start, push = 0, sw = 0, last = -1; const use = {}, touched = new Set();
    for (const ch of sol) {
      const ev = []; st = E.step(L, st, 'URDL'.indexOf(ch), ev);
      for (const e of ev) {
        touched.add(e.to);
        if (e.push && e.id >= 0) { push++; if (e.id !== last) { sw++; last = e.id; } }
        const c = L.t[e.to];
        if (e.k === 'm' && e.slide) use.slide = (use.slide || 0) + (e.id >= 0 ? 1.5 : .5);
        if (e.k !== 'm') use[e.k] = (use[e.k] || 0) + 1;
        if (e.k === 'm' && (c === 'g' || c === 's' || c in E.BELT)) use[c === 'g' ? 'gate' : c === 's' ? 'spike' : 'belt'] = (use[c === 'g' ? 'gate' : c === 's' ? 'spike' : 'belt'] || 0) + 1;
      }
    }
    if (L.loop) return null;
    let must = 0, ok = 0; const want = (c, u) => { if (has(c)) { must++; if (use[u] >= 1) ok++; } };
    want('~', 'slide'); want('f', 'douse'); want('O', 'fill'); want('^', 'belt'); want('g', 'gate'); want('t', 'tp'); want('c', 'crack'); if (n > 85 && n <= 90 || has('s') && wi === 9) want('s', 'spike');
    const idle = t.filter((c, x) => '~^>v<cs'.includes(c) && !touched.has(x)).length;
    const still = l.c.filter((c, k) => 'orb'.includes(t[c[0]])).length;
    const mech = Object.values(use).reduce((a, b) => a + Math.min(b, 4), 0);
    let score = -Math.abs(sol.length - target) * 1.6 + sw * 2.2 + push * .35 + mech * 1.3 + Math.log2(s.states) - idle * .9 - still * 4 - (must - ok) * 25;
    return { score, sol, ok: must === ok && Math.abs(sol.length - target) <= Math.max(2, target * .13), sw, push, use, states: s.states };
  }
  const end = Date.now() + 1000 * Math.min(SECONDS, 6 + target); let best = null, bj = null;
  while (Date.now() < end || !bj || !bj.ok) {
    if (Date.now() > end + 240000) break;
    let l, j = null; for (let q = 0; q < 400 && !j; q++) { l = fresh(); j = judge(l); }
    if (!j) continue;
    for (let q = 0, dry = 0; dry < 160 && Date.now() < end + 60000; q++) {
      const m = mutate(l), k = judge(m);
      if (k && k.score >= j.score) { if (k.score > j.score) dry = 0; l = m; j = k; } else dry++;
      if (dry && Date.now() > end && bj && bj.ok) break;
    }
    if (!bj || (j.ok && !bj.ok) || (j.ok === bj.ok && j.score > bj.score)) { best = l; bj = j; }
  }
  return { n, target, level: { ...strip(best), sol: bj.sol }, info: { ok: bj.ok, len: bj.sol.length, sw: bj.sw, push: bj.push, use: bj.use, states: bj.states } };
}

if (isMainThread) {
  const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : Array.from({ length: 100 }, (_, i) => i + 1);
  const out = path.join(__dirname, '../levels.js'), file = process.env.OUT || out;
  const old = process.env.ONLY ? require(out) : [];
  const todo = only.slice().sort((a, b) => b - a), res = old.slice(); let left = todo.length;
  const save = () => fs.writeFileSync(file, '/* 100 уровней, созданы tools/generate-levels.js; sol — кратчайшее решение */\nvar LEVELS = [\n' + res.map(l => JSON.stringify(l)).join(',\n') + '\n];\nif (typeof module !== \'undefined\') module.exports = LEVELS;\n');
  for (let c = 0; c < os.cpus().length; c++) {
    const wk = new Worker(__filename), next = () => { const n = todo.pop(); n ? wk.postMessage(n) : wk.terminate(); };
    wk.on('message', r => { res[r.n - 1] = r.level; console.log(r.n, 'цель', r.target, JSON.stringify(r.info)); if (!--left) save(); next(); });
    wk.on('error', e => { console.error(e); process.exit(1); });
    next();
  }
} else parentPort.on('message', n => parentPort.postMessage(make(n, SEED)));
