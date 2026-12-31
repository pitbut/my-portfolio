// Снимки для магазина: node test/store.mjs <папка> [номера через запятую] — кадры настоящей игры 1080×1920 с подписью
// Подбор момента: node test/store.mjs <папка> 3 try
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync } from 'node:fs'; const { chromium } = createRequire('/')('playwright');
const SHOTS = [
  { n: '1_armii', t: 'Живые каменные армии', s: 'Русь, Греция, Индия или Европа', me: 'rus', foe: 'europe' },
  { n: '2_kon', t: 'Каждое взятие — бой', s: 'Конь бьёт копытами, соперник защищается', me: 'rus', foe: 'europe', fen: 'r2q1rk1/pp3ppp/4b3/3p4/8/2N1B3/PP3PPP/R2Q1RK1 w - - 0 1', m: 'c3d5', at: 2.1 },
  { n: '3_slon', t: 'Боевой слон Индии', s: 'У каждой фигуры свои приёмы', me: 'india', foe: 'rus', fen: 'r2q1rk1/pp3ppp/4b3/3r4/8/1B2B3/PP3PPP/R2Q1RK1 w - - 0 1', m: 'b3d5', at: 2.6 },
  { n: '4_doska', t: 'Настоящие шахматы', s: 'Все правила и пять уровней соперника', me: 'greece', foe: 'india', line: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 d2d3 g8f6', sel: 'c4' },
  { n: '5_ciklop', t: 'Циклоп против слона', s: 'Мифы и легенды на одной доске', me: 'greece', foe: 'india', fen: '3q1rk1/pp3ppp/8/3b4/8/8/PP3PPP/3R1RK1 w - - 0 1', m: 'd1d5', at: 3.1 },
  { n: '6_ladya', t: 'Ладья — это ладья', s: 'Драконья ладья против волшебного щита', me: 'rus', foe: 'europe', fen: '3q1rk1/pp3ppp/8/3b4/8/8/PP3PPP/3R1RK1 w - - 0 1', m: 'd1d5', at: 4.1 },
  { n: '7_ferz', t: 'Королевы не отступают', s: 'Сабли рани против копья амазонки', me: 'india', foe: 'greece', fen: '5rk1/pp3ppp/8/3q4/8/8/PP1Q1PPP/5RK1 w - - 0 1', m: 'd2d5', at: 2.6 },
  { n: '8_vdvoem', t: 'Без интернета и вдвоём', s: 'Против компьютера или с другом рядом', me: 'europe', foe: 'greece' },
];
const [,, out = 'store/screenshots', which = '', mode] = process.argv, TRY = mode === 'try', TOP = 100, W = 432, H = 768 - TOP;
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }), url = 'file://' + new URL('../', import.meta.url).pathname;
const font = k => readFileSync(new URL(`../node_modules/@fontsource/forum/files/forum-${k}-400-normal.woff2`, import.meta.url)).toString('base64');
for (const [i, o] of SHOTS.entries()) {
  if (which && !which.split(',').includes(String(i + 1))) continue;
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: TRY ? 1 : 2.5 }), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(url + 'index.html'); await p.waitForFunction('window.__g', { timeout: 60000 });
  await p.evaluate(async ({ o, TRY }) => {
    window.requestAnimationFrame = () => 0; await new Promise(r => setTimeout(r, 300)); const g = __g, st = g.stage; if (!TRY) { st.dpr = 2.5; st.resize(); }
    window.run = async t => { for (let k = 0; k < t * 30; k++) { g.dir.update(1 / 30); g.fx.on = g.fx.update(1 / 30 * g.dir.slow); st.dirty = true; st.update(1 / 30); for (let i = 0; i < 12; i++) await 0; } st.render(); };
    const sq = s => (s[1] - 1) * 16 + s.charCodeAt(0) - 97, go = k => g.exec(g.legalMoves().find(m => g.sq(m & 127) + g.sq(m >> 7 & 127) === k));
    if (o.line) { g.armies(o.me, o.foe); g.cfg.mode = 'duo'; g.cfg.turn = false; g.start(); st.view = { ...st.o }; for (const k of o.line.split(' ')) { go(k); for (let i = 0; g.busy && i < 12; i++) await run(1); } }
    else if (!o.fen) { for (const [k, v] of [['me', o.me], ['foe', o.foe]]) document.querySelector(`[data-k=${k}][data-v=${v}]`).click(); if (o.n[0] === '8') document.querySelector('[data-k=mode][data-v=duo]').click(); st.view = { ...st.o }; return run(1.2); }
    if (o.fen) { g.armies(o.me, o.foe); g.cfg.mode = 'duo'; g.cfg.turn = false; g.setPos(o.fen); st.view = { ...st.o }; await run(.3); }
    if (o.sel) { const v = g.at(sq(o.sel)).setY(.2).project(st.cam); g.tap((v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight); return run(.5); }
    go(o.m);
  }, { o, TRY });
  const times = o.m ? (TRY ? [1.6, .5, .5, .5, .5, .5, .5, .5] : [o.at]) : [0], imgs = [];
  for (const t of times) { await p.evaluate(t => run(t), t); await p.waitForTimeout(300); imgs.push((await p.screenshot({ type: 'png' })).toString('base64')); }
  if (TRY) { await p.setViewportSize({ width: W * 4, height: H * 2 }); await p.setContent(imgs.map(x => `<img style="float:left" width=${W} src="data:image/png;base64,${x}">`).join('') + '<style>body{margin:0}'); await p.screenshot({ path: `${out}/try_${o.n}.jpg`, type: 'jpeg' }); }
  else { await p.setViewportSize({ width: W, height: 768 }); await p.setContent(`<style>@font-face{font-family:F;src:url(data:font/woff2;base64,${font('cyrillic')});unicode-range:U+0400-04FF}@font-face{font-family:F;src:url(data:font/woff2;base64,${font('latin')});unicode-range:U+0000-00FF,U+2013-2014}body{margin:0;background:#17100c}header{height:${TOP}px;display:grid;place-content:center;text-align:center;background:linear-gradient(#3a1d10,#17100c);color:#ffe9c4;gap:5px}b{font:400 34px/1 F}span{font:400 17px/1.2 Inter,sans-serif;color:#e0c7a0}img{display:block}</style><header><b>${o.t}</b><span>${o.s}</span></header><img width=${W} src="data:image/png;base64,${imgs[0]}">`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200); await p.screenshot({ path: `${out}/${o.n}.png` }); }
  console.log(o.n, 'ошибок', errs.length, errs[0] || ''); await p.close();
}
await b.close();
