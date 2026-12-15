// 칩 질문의 모델 식별, 문맥 비교, 미등록 데이터와 다국어 처리를 검증한다.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chips } from '../data.js';
import { answerChipQuestion, chatCopy } from '../chatbot-data.js';

test('finds an exact variant without also returning its base model', () => {
  const answer = answerChipQuestion('m5ultra 메모리 알려줘', chips);
  assert.deepEqual(answer.context, ['M5 Ultra']);
  assert.deepEqual(answer.modules, [3]);
  assert.equal(answer.chips[0].blocks[3][1], '1.2 TB/s / MAX 512GB');
  assert.equal(answer.chips[0].sourceUrl, 'https://www.apple.com/mac-studio/specs/');
});

test('compares two models and preserves their context for a follow-up', () => {
  const first = answerChipQuestion('M5 Pro와 M5 Max 비교', chips);
  assert.deepEqual(first.context, ['M5 Pro', 'M5 Max']);
  const next = answerChipQuestion('그럼 GPU는?', chips, { previous: first.context });
  assert.deepEqual(next.context, first.context);
  assert.deepEqual(next.modules, [1]);
  assert.equal(next.chips[1].blocks[1][1], '32 / 40 CORE');
});

test('an unknown variant does not silently fall back to a base chip', () => {
  const answer = answerChipQuestion('M6 Pro 사양', chips, { previous: ['M5'] });
  assert.equal(answer.chips.length, 0);
  assert.match(answer.text, /M6 Pro/);
  assert.deepEqual(answer.context, ['M5']);
});

test('selected-chip comparison uses the actual selection', () => {
  const answer = answerChipQuestion('현재 선택한 칩 비교', chips, { selected: ['M6', 'M5 Ultra'] });
  assert.deepEqual(answer.context, ['M6', 'M5 Ultra']);
});

test('does not create prices or benchmarks for an unrelated question', () => {
  const answer = answerChipQuestion('얼마에 살 수 있어?', chips, { previous: ['M5'] });
  assert.equal(answer.chips.length, 0);
  assert.equal(answer.text, chatCopy.ko.help);
});

test('lists registered chips and asks to narrow more than two models', () => {
  assert.match(answerChipQuestion('전체 칩 목록', chips).text, /M5 Ultra/);
  assert.equal(answerChipQuestion('M1 M2 M3 비교', chips).text, chatCopy.ko.tooMany);
});

test('all supported languages resolve their examples and module questions', () => {
  for (const language of ['ko', 'en', 'ja', 'zh']) {
    const copy = chatCopy[language];
    for (const question of copy.examples) {
      const answer = answerChipQuestion(question, chips, { language, selected: ['M1', 'M2'] });
      assert.ok(answer.chips.length > 0, `${language}: ${question}`);
      assert.ok([copy.specs, copy.compare].includes(answer.text));
    }
  }
  assert.deepEqual(answerChipQuestion('M6内存', chips, { language: 'zh' }).modules, [3]);
  assert.deepEqual(answerChipQuestion('M6のメモリ', chips, { language: 'ja' }).modules, [3]);
});
