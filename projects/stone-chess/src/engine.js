// Шахматное ядро: правила (0x88) и компьютерный соперник (альфа-бета).
// Белые = 0, чёрные = 1. Код фигуры = тип | (цвет << 3).
export const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const LET = ' pnbrqk';
const DIRS = { [N]: [31, 33, 14, 18, -31, -33, -14, -18], [B]: [15, 17, -15, -17], [R]: [1, -1, 16, -16] };
DIRS[Q] = DIRS[K] = [...DIRS[B], ...DIRS[R]];
export const name = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1);
export const sq = n => n.charCodeAt(0) - 97 + (n.charCodeAt(1) - 49) * 16;

// Ход — число: from | to<<7 | promo<<14 | flag<<17 (1 взятие на проходе, 2 рокировка, 4 двойной ход)
export const mFrom = m => m & 127, mTo = m => (m >> 7) & 127, mPromo = m => (m >> 14) & 7, mFlag = m => m >> 17;
export const mk = (f, t, p = 0, fl = 0) => f | t << 7 | p << 14 | fl << 17;

let seed = 20261;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed >>> 0; };
const table = n => Array.from({ length: n }, rnd);
const Z1 = table(16 * 128), Z2 = table(16 * 128), ZC1 = table(16), ZC2 = table(16), ZE1 = table(128), ZE2 = table(128);
const ZS1 = rnd(), ZS2 = rnd();
const CR = new Uint8Array(128).fill(15);
CR[0] = 13; CR[4] = 12; CR[7] = 14; CR[0x70] = 7; CR[0x74] = 3; CR[0x77] = 11;

export class Position {
  constructor(fen = START) { this.load(fen); }
  load(fen) {
    const [b, t, c, e, h, n] = fen.trim().split(/\s+/);
    this.b = new Uint8Array(128); this.kings = [-1, -1];
    let r = 7, f = 0;
    for (const ch of b) {
      if (ch === '/') { r--; f = 0; } else if (ch > '0' && ch < '9') f += +ch;
      else {
        const lo = ch.toLowerCase(), p = LET.indexOf(lo), col = ch === lo ? 1 : 0, s = r * 16 + f++;
        this.b[s] = p | col << 3; if (p === K) this.kings[col] = s;
      }
    }
    this.t = t === 'b' ? 1 : 0;
    this.c = [...(c || '-')].reduce((a, x) => a | ({ K: 1, Q: 2, k: 4, q: 8 }[x] || 0), 0);
    this.ep = !e || e === '-' ? -1 : sq(e);
    this.half = +h || 0; this.full = +n || 1;
    this.h1 = this.h2 = 0;
    for (let s = 0; s < 128; s++) if (!(s & 0x88) && this.b[s]) this.x(this.b[s], s);
    if (this.t) { this.h1 ^= ZS1; this.h2 ^= ZS2; }
    this.h1 ^= ZC1[this.c]; this.h2 ^= ZC2[this.c];
    if (this.ep >= 0) { this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep]; }
    this.st = []; this.reps = [this.key()];
  }
  fen() {
    let o = '';
    for (let r = 7; r >= 0; r--) {
      let e = 0;
      for (let f = 0; f < 8; f++) {
        const p = this.b[r * 16 + f];
        if (!p) { e++; continue; }
        if (e) { o += e; e = 0; }
        o += p & 8 ? LET[p & 7] : LET[p & 7].toUpperCase();
      }
      if (e) o += e; if (r) o += '/';
    }
    const c = (this.c & 1 ? 'K' : '') + (this.c & 2 ? 'Q' : '') + (this.c & 4 ? 'k' : '') + (this.c & 8 ? 'q' : '');
    return `${o} ${this.t ? 'b' : 'w'} ${c || '-'} ${this.ep < 0 ? '-' : name(this.ep)} ${this.half} ${this.full}`;
  }
  x(p, s) { this.h1 ^= Z1[p * 128 + s]; this.h2 ^= Z2[p * 128 + s]; }
  key() { return (this.h1 >>> 0) * 2097152 + ((this.h2 >>> 0) & 2097151); }

  attacked(s, by) {
    const b = this.b, c = by << 3, pd = by ? 16 : -16;
    let t = s + pd - 1; if (!(t & 0x88) && b[t] === (P | c)) return true;
    t = s + pd + 1; if (!(t & 0x88) && b[t] === (P | c)) return true;
    for (const d of DIRS[N]) { t = s + d; if (!(t & 0x88) && b[t] === (N | c)) return true; }
    for (let i = 0; i < 8; i++) {
      const d = DIRS[K][i], sl = i < 4 ? B : R;
      t = s + d; if (t & 0x88) continue;
      if (b[t] === (K | c)) return true;
      for (; !(t & 0x88); t += d) {
        const p = b[t]; if (!p) continue;
        if (p === (sl | c) || p === (Q | c)) return true;
        break;
      }
    }
    return false;
  }
  inCheck(col = this.t) { return this.attacked(this.kings[col], col ^ 1); }

  gen(caps = false) {
    const out = [], b = this.b, us = this.t, c = us << 3;
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = b[s]; if (!p || (p & 8) !== c) continue;
      const ty = p & 7;
      if (ty === P) {
        const d = us ? -16 : 16, last = us ? 0 : 7, home = us ? 6 : 1;
        const push = (t, fl) => {
          if (t >> 4 === last) for (const q of caps ? [Q] : [Q, N, R, B]) out.push(mk(s, t, q)); else out.push(mk(s, t, 0, fl));
        };
        let t = s + d;
        if (!b[t] && (!caps || t >> 4 === last)) {
          push(t, 0);
          if (s >> 4 === home && !b[t + d] && !caps) out.push(mk(s, t + d, 0, 4));
        }
        for (const e of [d - 1, d + 1]) {
          t = s + e; if (t & 0x88) continue;
          if (b[t] && (b[t] & 8) !== c) push(t, 0); else if (t === this.ep) out.push(mk(s, t, 0, 1));
        }
        continue;
      }
      const slide = ty === B || ty === R || ty === Q;
      for (const d of DIRS[ty]) for (let t = s + d; !(t & 0x88); t += d) {
        const q = b[t];
        if (q) { if ((q & 8) !== c) out.push(mk(s, t)); break; }
        if (!caps) out.push(mk(s, t));
        if (!slide) break;
      }
      if (ty === K && !caps) {
        const r = us ? this.c >> 2 : this.c & 3;
        if (r && !this.attacked(s, us ^ 1)) {
          if (r & 1 && !b[s + 1] && !b[s + 2] && !this.attacked(s + 1, us ^ 1)) out.push(mk(s, s + 2, 0, 2));
          if (r & 2 && !b[s - 1] && !b[s - 2] && !b[s - 3] && !this.attacked(s - 1, us ^ 1)) out.push(mk(s, s - 2, 0, 2));
        }
      }
    }
    return out;
  }
  // Возвращает false (и откатывает), если ход оставляет своего короля под боем
  make(m) {
    const b = this.b, f = mFrom(m), t = mTo(m), fl = mFlag(m), us = this.t, p = b[f];
    const cs = fl === 1 ? t + (us ? 16 : -16) : t, cap = b[cs];
    this.st.push([m, cap, this.c, this.ep, this.half, this.h1, this.h2]);
    if (cap) { this.x(cap, cs); b[cs] = 0; }
    this.x(p, f); b[f] = 0;
    const np = mPromo(m) ? mPromo(m) | us << 3 : p;
    b[t] = np; this.x(np, t);
    if ((p & 7) === K) {
      this.kings[us] = t;
      if (fl === 2) {
        const [a, z] = t > f ? [t + 1, t - 1] : [t - 2, t + 1], r = b[a];
        b[a] = 0; b[z] = r; this.x(r, a); this.x(r, z);
      }
    }
    this.h1 ^= ZC1[this.c]; this.h2 ^= ZC2[this.c];
    this.c &= CR[f] & CR[t];
    this.h1 ^= ZC1[this.c]; this.h2 ^= ZC2[this.c];
    if (this.ep >= 0) { this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep]; }
    this.ep = -1;
    if (fl === 4) { // поле «на проходе» пишем, только если бить действительно есть кому
      const foe = P | (us ^ 1) << 3;
      if ((!((t - 1) & 0x88) && b[t - 1] === foe) || (!((t + 1) & 0x88) && b[t + 1] === foe)) {
        this.ep = (f + t) >> 1; this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep];
      }
    }
    this.half = cap || (p & 7) === P ? 0 : this.half + 1;
    if (us) this.full++;
    this.t ^= 1; this.h1 ^= ZS1; this.h2 ^= ZS2;
    this.reps.push(this.key());
    if (this.attacked(this.kings[us], us ^ 1)) { this.undo(); return false; }
    return true;
  }
  undo() {
    const [m, cap, c, ep, half, h1, h2] = this.st.pop(), b = this.b;
    this.reps.pop(); this.t ^= 1;
    const us = this.t, f = mFrom(m), t = mTo(m), fl = mFlag(m);
    b[f] = mPromo(m) ? P | us << 3 : b[t]; b[t] = 0;
    if (cap) b[fl === 1 ? t + (us ? 16 : -16) : t] = cap;
    if ((b[f] & 7) === K) {
      this.kings[us] = f;
      if (fl === 2) { const [a, z] = t > f ? [t + 1, t - 1] : [t - 2, t + 1]; b[a] = b[z]; b[z] = 0; }
    }
    this.c = c; this.ep = ep; this.half = half; this.h1 = h1; this.h2 = h2; if (us) this.full--;
  }
  makeNull() {
    this.st.push([0, 0, this.c, this.ep, this.half, this.h1, this.h2]);
    if (this.ep >= 0) { this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep]; this.ep = -1; }
    this.t ^= 1; this.h1 ^= ZS1; this.h2 ^= ZS2; this.reps.push(this.key());
  }
  undoNull() { const s = this.st.pop(); this.reps.pop(); this.t ^= 1; this.ep = s[3]; this.half = s[4]; this.h1 = s[5]; this.h2 = s[6]; }
  legal() { return this.gen().filter(m => this.make(m) && (this.undo(), true)); }
  repeats() { const k = this.key(); let n = 0; for (let i = this.reps.length - 1, e = Math.max(0, i - this.half); i >= e; i--) if (this.reps[i] === k) n++; return n; }
  bare() {
    const minor = [];
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) continue; const t = this.b[s] & 7;
      if (t === P || t === R || t === Q) return false;
      if (t === N || t === B) minor.push([t, (s + (s >> 4)) & 1]);
    }
    return minor.length < 2 || minor.every(m => m[0] === B && m[1] === minor[0][1]);
  }
  // null | mate | stalemate | repeat | fifty | material
  result() {
    if (!this.legal().length) return this.inCheck() ? 'mate' : 'stalemate';
    if (this.bare()) return 'material';
    if (this.half >= 100) return 'fifty';
    if (this.repeats() >= 3) return 'repeat';
    return null;
  }
}

export function perft(p, d) {
  if (!d) return 1; let n = 0;
  for (const m of p.gen()) if (p.make(m)) { n += perft(p, d - 1); p.undo(); }
  return n;
}

// ---------- Оценка ----------
const VAL = [0, 100, 320, 330, 500, 950, 0], PH = [0, 0, 1, 1, 2, 4, 0];
const cen = (f, r) => 3.5 - Math.max(Math.abs(f - 3.5), Math.abs(r - 3.5)); // 0 край … 3 центр
const MG = [], EG = [];
for (let t = 0; t < 7; t++) {
  MG[t] = new Int16Array(128); EG[t] = new Int16Array(128);
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const c = cen(f, r), s = r * 16 + f, mid = 3.5 - Math.abs(f - 3.5); let m = 0, e = 0;
    if (t === P) { m = [0, 0, 2, 8, 16, 28, 45, 0][r] + (mid >= 3 ? [0, -18, 6, 20, 24, 20, 10, 0][r] : 0) + (mid < 2 && r === 1 ? 6 : 0) - (mid === 2 && r === 2 ? 4 : 0); e = [0, 0, 6, 16, 34, 62, 100, 0][r]; }
    if (t === N) { m = c * 14 - 32 + (r === 0 ? -8 : 0); e = c * 12 - 28; }
    if (t === B) { m = c * 7 - 8 + (r === 0 ? -10 : 0) + (r === 1 && (f === 1 || f === 6) ? 12 : 0); e = c * 6 - 8; }
    if (t === R) { m = (r === 6 ? 18 : 0) + (r === 0 && mid >= 3 ? 8 : 0); e = r === 6 ? 12 : 0; }
    if (t === Q) { m = c * 3 - 4; e = c * 10 - 14; }
    if (t === K) { m = r === 0 ? (f === 6 || f === 2 ? 32 : f === 7 || f === 1 ? 24 : f === 4 ? 4 : 0) : -20 * r - 10; e = c * 16 - 26; }
    MG[t][s] = m; EG[t][s] = e;
  }
}
const pf = [new Int8Array(10), new Int8Array(10)], far = [new Int8Array(10), new Int8Array(10)];
export function evaluate(p) {
  const b = p.b; let mg = 0, eg = 0, ph = 0; const bis = [0, 0];
  pf[0].fill(0); pf[1].fill(0); far[0].fill(-1); far[1].fill(-1); // far — самая отставшая пешка соперника спереди
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) { s += 7; continue; }
    const q = b[s]; if (!q) continue;
    const t = q & 7, c = q >> 3, i = c ? s ^ 0x70 : s, g = c ? -1 : 1;
    mg += g * (VAL[t] + MG[t][i]); eg += g * (VAL[t] + EG[t][i]); ph += PH[t];
    if (t === P) { const f = (s & 7) + 1, r = i >> 4; pf[c][f]++; if (r > far[c][f] ) far[c][f] = r; }
    else if (t === B) bis[c]++;
    else if (t === K && ph >= 0) {
      const d = c ? -16 : 16; let sh = 0;
      for (const e of [d - 1, d, d + 1]) if (!((s + e) & 0x88) && b[s + e] === (P | c << 3)) sh += 11;
      mg += g * sh;
    }
    if (t === B || t === R || t === N) {
      let n = 0; for (const d of DIRS[t]) for (let u = s + d; !(u & 0x88); u += d) { n++; if (b[u] || t === N) break; }
      mg += g * n * (t === R ? 2 : 4); eg += g * n * (t === N ? 2 : 4);
    }
  }
  for (let c = 0; c < 2; c++) {
    const g = c ? -1 : 1;
    if (bis[c] > 1) { mg += g * 30; eg += g * 45; }
    for (let f = 1; f < 9; f++) {
      const n = pf[c][f]; if (!n) continue;
      if (n > 1) { mg -= g * 12 * (n - 1); eg -= g * 22 * (n - 1); }
      if (!pf[c][f - 1] && !pf[c][f + 1]) { mg -= g * 12; eg -= g * 14; }
      if (!pf[c ^ 1][f] && !pf[c ^ 1][f - 1] && !pf[c ^ 1][f + 1]) { const r = far[c][f]; mg += g * r * 5; eg += g * r * r * 4; }
    }
  }
  ph = Math.min(24, ph);
  const v = (mg * ph + eg * (24 - ph)) / 24 | 0;
  return (p.t ? -v : v) + 8;
}

// ---------- Поиск ----------
const MATE = 30000, TTN = 1 << 18;
const ttK = new Float64Array(TTN), ttM = new Int32Array(TTN), ttV = new Int16Array(TTN), ttD = new Int8Array(TTN), ttF = new Uint8Array(TTN);
class Stop extends Error {}
class Search {
  constructor(p, ms) { this.p = p; this.end = Date.now() + ms; this.n = 0; this.hist = new Int32Array(16 * 128); this.kill = Array.from({ length: 64 }, () => [0, 0]); }
  tick() { if (!(++this.n & 1023) && Date.now() > this.end) throw new Stop(); }
  order(ms, tt, ply) {
    const b = this.p.b, k = this.kill[Math.min(ply, 63)];
    const sc = ms.map(m => {
      if (m === tt) return 1e9;
      const v = b[mTo(m)] & 7, a = b[mFrom(m)];
      if (v || mFlag(m) === 1) return 1e6 + (VAL[v] || 100) * 10 - (a & 7);
      if (mPromo(m)) return 9e5 + mPromo(m);
      return m === k[0] ? 8e5 : m === k[1] ? 7e5 : this.hist[a * 128 + mTo(m)];
    });
    return ms.map((_, i) => i).sort((x, y) => sc[y] - sc[x]).map(i => ms[i]);
  }
  qs(a, z, ply) {
    this.tick(); const p = this.p, chk = ply < 40 && p.inCheck(); let best = -MATE + ply;
    if (!chk) { best = evaluate(p); if (best >= z) return best; if (best > a) a = best; }
    const stand = best;
    for (const m of this.order(p.gen(!chk), 0, 63)) {
      if (!chk && !mPromo(m) && stand + (VAL[p.b[mTo(m)] & 7] || 100) + 180 < a) continue;
      if (!p.make(m)) continue;
      const v = -this.qs(-z, -a, ply + 1); p.undo();
      if (v > best) { best = v; if (v > a) a = v; if (v >= z) break; }
    }
    return best;
  }
  go(d, a, z, ply, nul) {
    const p = this.p, chk = p.inCheck(); if (chk) d++;
    if (ply && (p.half >= 100 || p.repeats() > 1)) return 0;
    if (d <= 0) return this.qs(a, z, ply);
    this.tick();
    const key = p.key(), h = (p.h1 >>> 0) & (TTN - 1); let tt = 0;
    if (ttK[h] === key) {
      tt = ttM[h];
      if (ply && ttD[h] >= d) {
        let v = ttV[h]; if (v > MATE - 200) v -= ply; else if (v < 200 - MATE) v += ply;
        if (ttF[h] === 0 || (ttF[h] === 1 && v >= z) || (ttF[h] === 2 && v <= a)) return v;
      }
    }
    if (nul && !chk && d >= 3 && ply && z < MATE - 200 && evaluate(p) >= z && this.big()) {
      p.makeNull(); const v = -this.go(d - 3, -z, -z + 1, ply + 1, false); p.undoNull();
      if (v >= z) return z;
    }
    const a0 = a; let best = -MATE * 2, bm = 0, i = 0;
    for (const m of this.order(p.gen(), tt, ply)) {
      const quiet = !p.b[mTo(m)] && !mPromo(m) && mFlag(m) !== 1, pc = p.b[mFrom(m)];
      if (!p.make(m)) continue;
      let v; i++;
      if (i === 1) v = -this.go(d - 1, -z, -a, ply + 1, true);
      else {
        const red = quiet && !chk && d >= 3 && i > 4 ? (i > 12 && d > 4 ? 2 : 1) : 0;
        v = -this.go(d - 1 - red, -a - 1, -a, ply + 1, true);
        if (v > a && (red || v < z)) v = -this.go(d - 1, -z, -a, ply + 1, true);
      }
      p.undo();
      if (v > best) {
        best = v; bm = m;
        if (v > a) a = v;
        if (v >= z) {
          if (quiet) { const k = this.kill[Math.min(ply, 63)]; if (k[0] !== m) { k[1] = k[0]; k[0] = m; } this.hist[pc * 128 + mTo(m)] += d * d; }
          break;
        }
      }
    }
    if (!i) return chk ? ply - MATE : 0;
    ttK[h] = key; ttM[h] = bm; ttD[h] = d; ttF[h] = best >= z ? 1 : best > a0 ? 0 : 2;
    ttV[h] = best > MATE - 200 ? best + ply : best < 200 - MATE ? best - ply : best;
    return best;
  }
  big() { const c = this.p.t << 3; for (let s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } const q = this.p.b[s]; if (q && (q & 8) === c && (q & 7) > 1 && (q & 7) < 6) return true; } return false; }
}
// Уровни: глубина, время, разброс оценки (сотые пешки), шанс случайного хода
export const LEVELS = [
  { d: 1, ms: 200, noise: 160, slip: .22 }, { d: 2, ms: 400, noise: 70, slip: .06 },
  { d: 3, ms: 700, noise: 25, slip: 0 }, { d: 5, ms: 1500, noise: 6, slip: 0 }, { d: 30, ms: 3000, noise: 0, slip: 0 },
];
export function think(fen, history = [], level = 2, random = Math.random) {
  const p = new Position(fen); for (const m of history) p.make(m);
  const L = LEVELS[level], moves = p.legal(); if (!moves.length) return 0;
  if (random() < L.slip) return moves[random() * moves.length | 0];
  const s = new Search(p, L.ms), depth0 = p.st.length;
  if (L.noise) { // точная оценка каждого хода + случайный разброс
    let best = 0, bv = -1e9;
    try {
      for (const m of s.order(moves, 0, 0)) {
        p.make(m); let v = -s.go(L.d - 1, -MATE, MATE, 1, true); p.undo();
        v += Math.abs(v) > MATE - 200 ? 0 : (random() - .5) * 2 * L.noise;
        if (v > bv) { bv = v; best = m; }
      }
    } catch (e) { if (!(e instanceof Stop)) throw e; while (p.st.length > depth0) { p.st.at(-1)[0] ? p.undo() : p.undoNull(); } }
    return best || moves[0];
  }
  let best = moves[0];
  try {
    for (let d = 1; d <= L.d; d++) {
      const v = s.go(d, -MATE, MATE, 0, false), h = (p.h1 >>> 0) & (TTN - 1);
      if (ttK[h] === p.key() && moves.includes(ttM[h])) best = ttM[h];
      if (Math.abs(v) > MATE - 200) break;
    }
  } catch (e) { if (!(e instanceof Stop)) throw e; }
  return best;
}
