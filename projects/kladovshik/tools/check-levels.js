/* Проверка: каждый уровень проходится записанным решением, в мирах есть их механика, повторов нет. */
'use strict';
const E = require('../engine.js'), L100 = require('../levels.js'), assert = require('assert');
const MUST = ['', '~', 'f', 'O', '^>v<', 'g', 'rb', 't', 'cs', ''];
assert.strictEqual(L100.length, 100); assert.strictEqual(new Set(L100.map(l => l.t + l.p + l.c)).size, 100);
// Можно проверять частями параллельно: node tools/check-levels.js 1 25
const from = +process.argv[2] || 1, to = +process.argv[3] || 100; let short = 0;
L100.forEach((l, i) => {
  if (i + 1 < from || i + 1 > to) return;
  const L = E.load(l); let s = L.start; assert(!E.done(L, s), 'уровень ' + (i + 1) + ' уже решён');
  [...l.sol].forEach((ch, k) => { s = E.step(L, s, 'URDL'.indexOf(ch)); assert(s, 'уровень ' + (i + 1) + ': ход невозможен'); assert.strictEqual(L.res, k === l.sol.length - 1 ? 1 : 0, 'уровень ' + (i + 1)); });
  const m = MUST[i / 10 | 0]; if (m) assert([...m].some(c => l.t.includes(c)), 'уровень ' + (i + 1) + ': нет механики мира');
  const S = E.solver(L, L.start, 200000), r = S.run(Infinity); if (r) { assert.strictEqual(r.length, l.sol.length, 'уровень ' + (i + 1) + ': решение не кратчайшее'); short++; } else assert(S.capped);
});
console.log('Уровни ' + from + '–' + to + ' проходимы; кратчайшее решение подтверждено для ' + short + ' из ' + (to - from + 1));
if (from === 1) console.log('Длина решений:', L100.map(l => l.sol.length).join(' '));
