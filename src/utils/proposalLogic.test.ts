import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_STORY, CONSTELLATION_SEQUENCE } from '../data/defaultStory';
import {
  buildShuffledMemoryDeck,
  canAccessStage,
  checkCombinationCode,
  checkStarSequenceStep,
  decodeStoryConfig,
  encodeStoryConfig,
  evaluateLetterBlanks,
  evaluateQuizAnswer,
  getNextStage,
  getNextTeaseMessage,
  isValidFourDigitCode,
  migrateLegacyLockConfig,
} from './proposalLogic';

test('stage lock gating prevents skipping directly to finale', () => {
  const initial: Array<'prologue' | 'chapter-1' | 'finale'> = ['prologue', 'chapter-1'];
  assert.equal(canAccessStage('prologue', initial), true);
  assert.equal(canAccessStage('chapter-1', initial), true);
  assert.equal(canAccessStage('chapter-2', initial), false);
  assert.equal(canAccessStage('finale', initial), false);
  assert.equal(getNextStage('chapter-5'), 'finale');
  assert.equal(getNextStage('celebration'), null);
});

test('constellation star sequence enforces exact romantic order', () => {
  assert.equal(checkStarSequenceStep([], CONSTELLATION_SEQUENCE, 'laugh'), 'wrong');
  assert.equal(checkStarSequenceStep([], CONSTELLATION_SEQUENCE, 'spark'), 'correct');
  assert.equal(
    checkStarSequenceStep(['spark'], CONSTELLATION_SEQUENCE, 'spark'),
    'already-selected',
  );
  assert.equal(
    checkStarSequenceStep(['spark', 'laugh', 'walk'], CONSTELLATION_SEQUENCE, 'stay'),
    'complete',
  );
});

test('quiz answer evaluation matches expected index strictly', () => {
  assert.equal(evaluateQuizAnswer(1, 1), true);
  assert.equal(evaluateQuizAnswer(0, 1), false);
});

test('letter blank evaluation flags missing and incorrect words', () => {
  const expected = [
    { id: 'b1', answer: 'silence' },
    { id: 'b2', answer: 'golden' },
    { id: 'b3', answer: 'beginning' },
  ];

  const missingResult = evaluateLetterBlanks({ b1: 'silence' }, expected);
  assert.equal(missingResult.allCorrect, false);
  assert.equal(missingResult.missingCount, 2);

  const wrongResult = evaluateLetterBlanks(
    { b1: 'Silence', b2: 'ordinary', b3: 'beginning' },
    expected,
  );
  assert.equal(wrongResult.allCorrect, false);
  assert.deepEqual(wrongResult.incorrectIds, ['b2']);

  const okResult = evaluateLetterBlanks(
    { b1: '  silence ', b2: 'GOLDEN', b3: 'beginning' },
    expected,
  );
  assert.equal(okResult.allCorrect, true);
  assert.equal(okResult.missingCount, 0);
  assert.deepEqual(okResult.incorrectIds, []);
});

test('combination lock validates 4-digit secret code and counts exact matches', () => {
  assert.equal(DEFAULT_STORY.secretCode, '1209');
  assert.ok(DEFAULT_STORY.secretCodeHint.includes('1-2-0-9'));
  assert.equal(isValidFourDigitCode('1209'), true);
  assert.equal(isValidFourDigitCode('12a9'), false);
  assert.equal(isValidFourDigitCode('120'), false);

  const partial = checkCombinationCode('1909', '1209');
  assert.equal(partial.unlocked, false);
  assert.equal(partial.exactMatches, 3);

  const exact = checkCombinationCode('1209', '1209');
  assert.equal(exact.unlocked, true);
  assert.equal(exact.exactMatches, 4);
});

test('migrateLegacyLockConfig upgrades untouched 1014 defaults and keeps custom codes', () => {
  const legacy = {
    ...DEFAULT_STORY,
    secretCode: '1014',
    secretCodeHint:
      'One heart first, a circle second, one question third, four seasons last (1-0-1-4).',
    secretCodeClues: [
      'The number of hearts in the room when it is just me and you (minus zero? No, the first digit of ten).',
      'The shape of a promise ring — a perfect circle.',
      'How many questions I truly want to ask you tonight.',
      'The seasons I want to spend walking beside you: spring, summer, autumn, winter.',
    ] as [string, string, string, string],
  };
  const upgraded = migrateLegacyLockConfig(legacy);
  assert.equal(upgraded.secretCode, '1209');
  assert.ok(upgraded.secretCodeHint.includes('1-2-0-9'));
  assert.equal(upgraded.secretCodeClues[0], DEFAULT_STORY.secretCodeClues[0]);

  const custom = {
    ...DEFAULT_STORY,
    secretCode: '0721',
    secretCodeHint: 'Our first trip date',
    secretCodeClues: ['a', 'b', 'c', 'd'] as [string, string, string, string],
  };
  const kept = migrateLegacyLockConfig(custom);
  assert.equal(kept.secretCode, '0721');
  assert.equal(kept.secretCodeHint, 'Our first trip date');
  assert.deepEqual(kept.secretCodeClues, ['a', 'b', 'c', 'd']);
});

test('memory deck produces 12 paired cards deterministically', () => {
  const deckA = buildShuffledMemoryDeck(DEFAULT_STORY.keepsakePairs, 42);
  const deckB = buildShuffledMemoryDeck(DEFAULT_STORY.keepsakePairs, 42);
  assert.equal(deckA.length, 12);
  assert.deepEqual(deckA, deckB);
  const pairCounts = new Map<string, number>();
  for (const card of deckA) {
    pairCounts.set(card.pairId, (pairCounts.get(card.pairId) ?? 0) + 1);
  }
  for (const count of pairCounts.values()) {
    assert.equal(count, 2);
  }
});

test('story config encodes and decodes UTF-8 personalization safely', () => {
  const custom = {
    ...DEFAULT_STORY,
    herName: 'Aanya',
    hisName: 'Rohan',
    secretCode: '0721',
    finaleHeadline: 'Aanya, will you be mine — forever? ✨',
  };
  const encoded = encodeStoryConfig(custom);
  const decoded = decodeStoryConfig(encoded);
  assert.ok(decoded);
  assert.equal(decoded.herName, 'Aanya');
  assert.equal(decoded.hisName, 'Rohan');
  assert.equal(decoded.secretCode, '0721');
  assert.equal(decoded.finaleHeadline, custom.finaleHeadline);

  assert.equal(decodeStoryConfig('%%%invalid%%%'), null);
});

test('tease message clamps cleanly at end of sequence', () => {
  const first = getNextTeaseMessage(0);
  const last = getNextTeaseMessage(99);
  assert.ok(first.length > 0);
  assert.ok(last.length > 0);
  assert.notEqual(first, last);
});
