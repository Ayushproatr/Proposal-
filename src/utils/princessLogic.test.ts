import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPATIBILITY_QUESTIONS,
  INITIAL_COMPLIMENTS,
} from '../data/ownerConfig';
import {
  advanceKissDelivery,
  buildDreamDatePosterTitle,
  buildSurpriseDreamDate,
  computeCompatibilityReport,
  computeDaysSince,
  countAnsweredQuestions,
  getAchaReaction,
  pickRandomCompliment,
  recordSecretDiscovery,
} from './princessLogic';

test('compatibility report computes all 7 humorous metrics and respects age-gap honesty', () => {
  const report = computeCompatibilityReport(
    {
      'age-gap': { questionId: 'age-gap', optionId: 'unsure' },
      'achaaa-consequences': { questionId: 'achaaa-consequences', optionId: 'achaaa-now' },
      'ordinary-days': { questionId: 'ordinary-days', optionId: 'every-tuesday' },
    },
    COMPATIBILITY_QUESTIONS,
  );
  assert.equal(report.metrics.length, 7);
  assert.equal(report.hasAgeGapConcern, true);
  assert.ok(report.summaryLine.toLowerCase().includes('age gap'));
  for (const metric of report.metrics) {
    assert.ok(metric.value >= 45 && metric.value <= 99);
  }
});

test('countAnsweredQuestions tracks answered and skipped items accurately', () => {
  const count = countAnsweredQuestions(
    {
      'age-gap': { questionId: 'age-gap', optionId: 'comfortable' },
      'annoying-habits': { questionId: 'annoying-habits', skipped: true },
    },
    COMPATIBILITY_QUESTIONS,
  );
  assert.equal(count, 2);
});

test('acha simulator drops confidence and wraps cleanly', () => {
  const first = getAchaReaction(0);
  const fourth = getAchaReaction(3);
  assert.ok(first.confidence > fourth.confidence);
  assert.ok(first.line.toLowerCase().includes('personality'));
  assert.ok(fourth.line.toLowerCase().includes('stopped responding'));
});

test('kiss delivery cycles strictly through 4 statuses', () => {
  assert.equal(advanceKissDelivery(0), 1);
  assert.equal(advanceKissDelivery(1), 2);
  assert.equal(advanceKissDelivery(2), 3);
  assert.equal(advanceKissDelivery(3), 0);
});

test('random compliment avoids immediate repeat when multiple options exist', () => {
  const first = INITIAL_COMPLIMENTS[0];
  const picked = pickRandomCompliment(INITIAL_COMPLIMENTS, first.id, 'All', 0.12);
  assert.ok(picked);
  assert.notEqual(picked.id, first.id);

  const smilePick = pickRandomCompliment(INITIAL_COMPLIMENTS, null, 'Your smile', 0.5);
  assert.ok(smilePick);
  assert.equal(smilePick.category, 'Your smile');
});

test('dream date surprise builder creates complete poster choices', () => {
  const surprise = buildSurpriseDreamDate(0.42);
  assert.ok(surprise.location.length > 0);
  assert.ok(surprise.weather.length > 0);
  assert.ok(buildDreamDatePosterTitle(surprise).includes(surprise.location));
});

test('secret discovery deduplicates cleanly', () => {
  const after1 = recordSecretDiscovery([], 'sec-prologue');
  const after2 = recordSecretDiscovery(after1, 'sec-prologue');
  const after3 = recordSecretDiscovery(after2, 'sec-museum');
  assert.deepEqual(after3, ['sec-prologue', 'sec-museum']);
});

test('computeDaysSince calculates elapsed days/hours and rejects invalid or future dates', () => {
  const start = new Date(2025, 0, 10, 0, 0, 0).getTime();
  const later = start + (3 * 24 + 5) * 60 * 60 * 1000;
  assert.deepEqual(computeDaysSince('2025-01-10', later), { days: 3, hours: 5 });
  assert.equal(computeDaysSince('2025-02-30', later), null);
  assert.equal(computeDaysSince('not-a-date', later), null);
  assert.equal(computeDaysSince('2025-01-15', start), null);
});
