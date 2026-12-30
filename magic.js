// 수의 이름을 만들고 자모를 센다. 브라우저와 Node에서 함께 쓴다.
const DIGIT = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
const GROUP = ['', '만', '억', '조', '경'];
function sino(text) {                       // 숫자 글자열 → 한자어 이름. 10과 10000은 '십', '만'
  const s = String(text).replace(/^0+/, '');
  if (!s) return '영';
  let out = '';
  for (let end = s.length, g = 0; end > 0; end -= 4, g++) {
    const four = s.slice(Math.max(0, end - 4), end);
    if (!+four) continue;
    let part = '';
    [...four].forEach((c, i) => {
      const unit = ['', '십', '백', '천'][four.length - 1 - i];
      if (c !== '0') part += (c === '1' && unit ? '' : DIGIT[c]) + unit;
    });
    out = (g === 1 && +four === 1 ? '' : part) + GROUP[g] + out;
  }
  return out;
}
const ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
const TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
const native = n => TENS[Math.floor(n / 10)] + ONES[n % 10];
const letters = word => [...word].flatMap(c => [...c.normalize('NFD')]);   // 첫소리, 가운뎃소리, 끝소리
function path(start, kind) {
  const name = kind === 'native' ? n => native(+n) : sino, steps = [];
  for (let n = String(start); ;) {
    const word = name(n), count = letters(word).length;
    steps.push({ n, word, count });
    if (String(count) === n) return steps;
    if (steps.length > 50) throw new Error('끝나지 않음');
    n = String(count);
  }
}
if (typeof module !== 'undefined') module.exports = { sino, native, letters, path };
