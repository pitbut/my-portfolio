import { createRequire } from 'node:module'; const { chromium } = createRequire('/')('playwright');
const [,, url, out, w = 1300, h = 560] = process.argv; const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: +w, height: +h } }); p.on('console', m => console.log(m.type(), m.text().slice(0, 600))); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto(url); await p.waitForFunction('window.done', { timeout: 40000 }); await p.screenshot({ path: out }); console.log(JSON.stringify(await p.evaluate('window.stat'))); await b.close();
