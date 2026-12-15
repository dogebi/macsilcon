// 칩 데이터와 번역 모듈의 공개 API를 검사하는 회귀 테스트
import assert from 'node:assert/strict';
import { chips } from '../data.js';
import { translations, pageCopy, variantNotes } from '../translations.js';

assert.equal(chips.length, 20);
assert.equal(chips[0].name, 'M1');
const m6 = chips.find(chip => chip.name === 'M6');
assert.deepEqual(m6.blocks.map(([, value]) => value), ['12 CORE', '12 CORE', 'DUAL 16 CORE', '153 / 170 GB/s / MAX 32GB', 'AV1 / PRORES']);
assert.equal(m6.sourceUrl, 'https://support.apple.com/ko-kr/128108');
assert.equal(chips.some(chip => ['M6 Pro', 'M6 Max', 'M6 Ultra'].includes(chip.name)), false);
assert.deepEqual(Object.keys(translations).sort(), ['en', 'ja', 'ko', 'zh']);
assert.equal(Object.values(translations).every(value => value.referenceIndex.startsWith('ILLUSTRATIVE INDEX')), true);
assert.equal(Object.values(translations).every(value => ['averageIndex', 'profileNotice', 'clearProfile', 'profileCleared', 'profileClearUnavailable'].every(key => value[key])), true);
assert.equal(Object.values(translations).every(value => value.officialSpecs), true);
const personalizationKeys = ['personalizationOn', 'personalizationOff', 'moduleFocus', 'moduleCompare', 'personalizationChanged', 'focusedModule', 'sectionsUpdated'];
assert.equal(Object.values(translations).every(copy => personalizationKeys.every(key => copy[key])), true);
assert.equal(Object.keys(variantNotes).length, 4);
assert.ok(Object.values(variantNotes).every(note => note.includes('apple.com/mac-studio/specs/')));
assert.equal(pageCopy.ko.stageTitle.includes('칩'), true);
assert.equal(Object.values(pageCopy).every(copy => copy.mapTitle.includes('twenty') || copy.mapTitle.includes('스물') || copy.mapTitle.includes('20') || copy.mapTitle.includes('二十')), true);

const pro = chips.find(chip => chip.name === 'M5 Pro');
const max = chips.find(chip => chip.name === 'M5 Max');
const ultra = chips.find(chip => chip.name === 'M5 Ultra');
assert.equal(pro.year, 2026);
assert.equal(max.year, 2026);
assert.equal(pro.blocks[0][1], '15 / 18 CORE');
assert.equal(pro.blocks[1][1], '16 / 20 CORE');
assert.equal(max.blocks[0][1], '18 CORE');
assert.equal(max.blocks[1][1], '32 / 40 CORE');
assert.equal(max.blocks[3][1], '460 / 614 GB/s / MAX 128GB');
assert.deepEqual(ultra.blocks.map(([, value]) => value), ['30 / 36 CORE', '64 / 80 CORE', '32 CORE', '1.2 TB/s / MAX 512GB', '4X PRORES / AV1 DECODE']);
assert.ok(ultra.metrics.every(value => value === null));
assert.ok(ultra.blocks.every(([, , score]) => score === null));
assert.equal(new Set(chips.map(chip => chip.name)).size, chips.length);
assert.ok([pro, max, ultra, m6].every(chip => new URL(chip.sourceUrl).hostname.endsWith('apple.com')));
