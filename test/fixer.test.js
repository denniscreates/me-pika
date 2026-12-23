const test = require('node:test');
const assert = require('node:assert/strict');
const { analyze, fix, strip } = require('../src/fixer.js');
const { SAFE, LIKELY, UNCLEAR } = require('../src/words.js');

test('restores ë and ç in safe words', () => {
  assert.equal(fix('Cka eshte kjo?'), 'Çka është kjo?');
  assert.equal(fix('Dicka per shtepine'), 'Diçka për shtëpinë');
});

test('keeps upper and lower case', () => {
  assert.equal(fix('eshte Eshte ESHTE'), 'është Është ËSHTË');
});

test('finishes half-written words and leaves correct ones alone', () => {
  assert.equal(fix('eshtë'), 'është');
  assert.equal(fix('Është mirë.'), 'Është mirë.');
});

test("handles c' and s'", () => {
  assert.equal(fix("C'kemi? s'eshte"), "Ç'kemi? s'është");
  assert.equal(fix('c’kemi'), 'ç’kemi');
});

test('does not touch links, emails, mentions or hashtags', () => {
  const text = 'https://a.com/eshte www.eshte.com eshte@mail.com @eshte #eshte';
  assert.equal(fix(text), text);
});

test('does not change parts of longer or unknown words', () => {
  assert.equal(fix('pergamenë xeshtex'), 'pergamenë xeshtex');
});

test('keeps spaces, new lines and emoji', () => {
  assert.equal(fix('  mire\n\n\tmire 😂 '), '  mirë\n\n\tmirë 😂 ');
  assert.equal(fix(''), '');
});

test('ambiguous words are flagged, not changed', () => {
  const [part] = analyze('Qe');
  assert.deepEqual(part, { type: 'maybe', text: 'Qe', options: ['Që'], likely: true });
  for (const word of ['me', 'te']) assert.equal(analyze(word)[0].likely, false);
  assert.deepEqual(analyze('kete')[0].options, ['këtë', 'ketë']);
  assert.equal(fix('te ne me'), 'te ne me');
});

test('word lists are consistent', () => {
  const safeKeys = SAFE.map(strip);
  assert.equal(new Set(safeKeys).size, safeKeys.length, 'duplicate in SAFE');
  for (const word of SAFE) assert.notEqual(strip(word), word, `${word} has no ë or ç`);

  const maybe = [...Object.entries(LIKELY), ...Object.entries(UNCLEAR)];
  assert.equal(new Set(maybe.map(([key]) => key)).size, maybe.length, 'word in LIKELY and UNCLEAR');
  for (const [key, options] of maybe) {
    assert.ok(!safeKeys.includes(key), `${key} is both safe and ambiguous`);
    for (const option of options) assert.equal(strip(option), key);
  }
});
