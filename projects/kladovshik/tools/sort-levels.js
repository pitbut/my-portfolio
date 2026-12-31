/* Расставляет уровни внутри каждого мира от коротких решений к длинным. */
const fs = require('fs'), f = require('path').join(__dirname, '../levels.js'), L = require(f), o = [];
for (let w = 0; w < 10; w++) o.push(...L.slice(w * 10, w * 10 + 10).sort((a, b) => a.sol.length - b.sol.length));
fs.writeFileSync(f, fs.readFileSync(f, 'utf8').split('\n').slice(0, 2).join('\n') + '\n' + o.map(l => JSON.stringify(l)).join(',\n') + '\n];\nif (typeof module !== \'undefined\') module.exports = LEVELS;\n');
