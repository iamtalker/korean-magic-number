const assert = require('assert'), { execFileSync } = require('child_process'), m = require('../magic.js');
const len = w => m.letters(w).length;
// OEIS A279124(한자어), A281705(고유어)
[3, 2, 3, 2, 2, 3, 3, 3, 2, 3, 6].forEach((x, i) => assert.equal(len(m.sino(i + 1)), x));
[4, 3, 3, 3, 5, 5, 6].forEach((x, i) => assert.equal(len(m.native(i + 1)), x));
for (const [n, w] of [['0', '영'], ['10000', '만'], ['110000', '십일만'], ['100000000', '일억'], ['100010000', '일억만'], ['20001', '이만일'], ['1111', '천백십일'], ['99999999999999999999', '구천구백구십구경구천구백구십구조구천구백구십구억구천구백구십구만구천구백구십구']]) assert.equal(m.sino(n), w);
// 1~99999: 4 이상은 언제나 줄고, 끝은 2나 3
let long = 0;
for (let n = 1; n < 1e5; n++) { if (n > 3) assert(len(m.sino(n)) < n); const p = m.path(n, 'sino'); assert(['2', '3'].includes(p.at(-1).n)); long = Math.max(long, p.length - 1); }
for (let n = 6; n < 100; n++) assert(len(m.native(n)) < n);
for (let n = 1; n < 100; n++) assert(['3', '5'].includes(m.path(n, 'native').at(-1).n));
// 더 큰 수: d자리 이름은 자릿수마다 많아야 6개(삼십=6), 네 자리마다 단위 3개이므로 10^(d-1)보다 작다
for (let d = 3; d <= 20; d++) assert(6 * d + 3 * Math.ceil(d / 4) < 10 ** (d - 1));
// 따로 짠 파이썬 계산과 이름까지 비교
if (process.argv[2]) {
  const py = execFileSync(process.argv[2], ['-X', 'utf8', __dirname + '/../check.py'], { encoding: 'utf8', maxBuffer: 1e8 }).trim().split(/\r?\n/);
  assert.equal(py.length, 100098); 
  py.forEach(l => { const [k, n, w, c] = l.split(' '); const x = k === 's' ? m.sino(n) : m.native(+n); assert.equal(x, w); assert.equal(len(x), +c); });
}
console.log('통과. 1~99999에서 가장 긴 길은', long, '번');
