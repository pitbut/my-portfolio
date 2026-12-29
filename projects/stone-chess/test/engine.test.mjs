import test from 'node:test'; import assert from 'node:assert/strict';
import { Position, perft, think, name, mFrom, mTo, START } from '../src/engine.js';
const cases = [
  [START, 4, 197281], ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 5, 674624], ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 4, 422333],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 4, 2103487]];
for (const [f, d, n] of cases) test('perft ' + f, () => { const p = new Position(f), k = p.key(); assert.equal(perft(p, d), n); assert.equal(p.fen(), f); assert.equal(p.key(), k); });
const mv = (p, s) => { const m = p.legal().find(m => name(mFrom(m)) + name(mTo(m)) === s); assert(m, s); p.make(m); };
test('исходы', () => {
  const r = f => new Position(f).result();
  assert.equal(r('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3'), 'mate');
  assert.equal(r('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'), 'stalemate'); assert.equal(r('7k/8/6K1/8/8/8/8/6B1 b - - 0 1'), 'material');
  assert.equal(r('7k/8/6K1/8/8/8/8/6R1 w - - 100 90'), 'fifty');
  const p = new Position(); for (let i = 0; i < 2; i++) for (const s of ['g1f3', 'g8f6', 'f3g1', 'f6g8']) mv(p, s); assert.equal(p.result(), 'repeat');
});
test('хеш после ходов совпадает с хешем из FEN', () => { const p = new Position(); for (let i = 0; i < 80 && p.legal().length; i++) { const l = p.legal(); p.make(l[(i * 7) % l.length]); assert.equal(p.key(), new Position(p.fen()).key()); } });
test('находит мат в 2', () => { const p = new Position('6k1/5ppp/8/8/8/8/1r3PPP/R2R2K1 w - - 0 1'); const m = think(p.fen(), [], 4); assert.equal(mTo(m) >> 4, 7); });
test('сильный уровень обыгрывает слабый', () => {
  let w = 0; for (let g = 0; g < 2; g++) { const p = new Position(); let s = 99 + g; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; let r;
    while (!(r = p.result()) && p.full < 90) p.make(think(p.fen(), [], p.t === g ? 2 : 0, rnd)); if (r === 'mate' && p.t !== g) w++; }
  assert.equal(w, 2);
});
