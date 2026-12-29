// Раскадровка боя: node test/fights.mjs <куда.jpg> <армия+род> <армия+род жертвы> [интервал кадров, с]
import { open } from './play.mjs'; import { writeFileSync } from 'node:fs';
const [,, out, A, V, every = .5] = process.argv, { b, p, errs } = await open(300, 540);
const r = await p.evaluate(async ({ A, V, every }) => {
  window.requestAnimationFrame = () => 0; const g = __g, t = s => [s.slice(0, -1), s.slice(-1)], [aa, at] = t(A), [va, vt] = t(V), T = ' PNBRQK';
  g.armies(aa, va); g.setPos('4k3/8/8/8/8/8/8/4K3 w - - 0 1'); g.stage.view = { ...g.stage.o };
  const a = g.spawn(at === 'N' ? 0x23 : 0x22, T.indexOf(at)), v = g.spawn(0x44, T.indexOf(vt) | 8), W = 300, H = 540, imgs = []; let done = false, time = 0, next = .9;
  g.dir.duel(a, v, {}).then(() => { done = true; });
  while (!done && time < 25) {
    g.dir.update(1 / 30); g.fx.update(1 / 30 * g.dir.slow); g.stage.dirty = true; g.stage.update(1 / 30); time += 1 / 30; for (let i = 0; i < 12; i++) await 0;
    if (time >= next) { g.stage.render(); const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(g.stage.r.domElement, 0, 0, W, H); imgs.push(c); next += every; }
  }
  const cv = document.createElement('canvas'); cv.width = W * 6; cv.height = Math.ceil(imgs.length / 6) * H; const x = cv.getContext('2d'); imgs.forEach((c, i) => x.drawImage(c, i % 6 * W, (i / 6 | 0) * H)); return { time, done, url: cv.toDataURL('image/jpeg', .85) };
}, { A, V, every: +every });
writeFileSync(out, Buffer.from(r.url.split(',')[1], 'base64')); console.log(A, V, 'сек', r.time.toFixed(1), 'готов', r.done, 'ошибок', errs.length); await b.close();
