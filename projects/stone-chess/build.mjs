// Сборка: движок в воркере встраивается строкой, всё вместе — один app.js
import { build } from 'esbuild'; import { readFileSync, writeFileSync } from 'node:fs';
const f = n => readFileSync(`node_modules/@fontsource/forum/files/forum-${n}-400-normal.woff2`).toString('base64');
writeFileSync('index.html', readFileSync('index.src.html', 'utf8').replace('@CYR@', f('cyrillic')).replace('@LAT@', f('latin')).replace('@PRIVACY@', () => readFileSync('privacy.html', 'utf8').match(/<body>([\s\S]*)<\/body>/)[1].trim().replace(/(<\/?)h2>/g, '$1h3>').replace(/(<\/?)h1>/g, '$1h2>')));
const o = { bundle: true, minify: true, target: 'es2020', write: false, legalComments: 'none' };
const w = await build({ ...o, entryPoints: ['src/worker.js'] });
const entry = process.argv[2] || 'src/main.js', out = process.argv[3] || 'app.js';
await build({ ...o, entryPoints: [entry], format: 'iife', write: true, outfile: out, define: { WORKER_SRC: JSON.stringify(w.outputFiles[0].text) }, banner: { js: '/*! three.js (MIT) © three.js authors */' } });
if (process.argv[4]) { const h = readFileSync('index.html', 'utf8'); writeFileSync(process.argv[4], h.replace('<script src="models.js"></script>', () => '<script>' + readFileSync('models.js', 'utf8') + '</script>').replace(/<script src="app.js"[^>]*><\/script>/, () => '<script>' + readFileSync(out, 'utf8').replace(/<\/script/g, '<\\/script') + '</script>')); }
