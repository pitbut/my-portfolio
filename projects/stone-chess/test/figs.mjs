// Витрина фигур: node test/figs.mjs <куда.png> "a=rus,greece&side=0&hi=1&z=8" [ширина высота]
import { build } from 'esbuild'; import { writeFileSync, mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { execFileSync } from 'node:child_process';
const [,, out, q, w = '1300', h = '620'] = process.argv, d = mkdtempSync(join(tmpdir(), 'figs-')); await build({ entryPoints: ['test/gallery.js'], bundle: true, outfile: join(d, 'g.js') });
writeFileSync(join(d, 'g.html'), `<!DOCTYPE html><style>body{margin:0}</style><body><script src="file://${resolve('models.js')}"></script><script src="g.js"></script>`);
console.log(execFileSync("node", ['test/shot.mjs', `file://${d}/g.html?${q}`, out, w, h], { timeout: 60000, stdio: ["ignore", "pipe", "inherit"] }).toString());
