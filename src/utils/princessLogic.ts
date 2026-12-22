import {
  ACHAAA_REACTIONS,
  DREAM_DATE_OPTIONS,
  KISS_DELIVERY_STAGES,
} from '../data/ownerConfig';
import type {
  CompatibilityAnswer,
  CompatibilityQuestion,
  CompatibilityReport,
  ComplimentCategory,
  ComplimentItem,
  DreamDateChoices,
} from '../types/princess';

export function computeCompatibilityReport(
  answers: Record<string, CompatibilityAnswer>,
  questions: CompatibilityQuestion[],
): CompatibilityReport {
  const totals = {
    patience: 64,
    habits: 62,
    achaPower: 70,
    kissActivity: 58,
    babyPrivilege: 66,
    romanticTolerance: 63,
    boyHandling: 65,
  };

  let hasAgeGapConcern = false;

  for (const q of questions) {
    const ans = answers[q.id];
    if (!ans || ans.skipped) continue;
    if (q.id === 'age-gap' && ans.optionId === 'unsure') {
      hasAgeGapConcern = true;
    }
    const chosen = q.options.find((opt) => opt.id === ans.optionId);
    if (chosen) {
      totals.patience += chosen.scoreDelta.patience ?? 0;
      totals.habits += chosen.scoreDelta.habits ?? 0;
      totals.achaPower += chosen.scoreDelta.achaPower ?? 0;
      totals.kissActivity += chosen.scoreDelta.kissActivity ?? 0;
      totals.babyPrivilege += chosen.scoreDelta.babyPrivilege ?? 0;
      totals.romanticTolerance += chosen.scoreDelta.romanticTolerance ?? 0;
      totals.boyHandling += chosen.scoreDelta.boyHandling ?? 0;
    }
  }

  const clamp = (n: number) => Math.max(45, Math.min(99, Math.round(n)));

  const metrics = [
    {
      key: 'patience',
      label: 'Patience level',
      value: clamp(totals.patience),
      comment: 'Calm, steady, and remarkably forgiving.',
    },
    {
      key: 'habits',
      label: 'Tolerance for annoying habits',
      value: clamp(totals.habits),
      comment: 'Deserves an honorary medal of survival.',
    },
    {
      key: 'achaPower',
      label: 'Acha power',
      value: clamp(totals.achaPower),
      comment: 'Dangerously capable of ending any confidence instantly.',
    },
    {
      key: 'kissActivity',
      label: 'Kiss Department activity',
      value: clamp(totals.kissActivity),
      comment: 'Paperwork permanently moving to the top of the desk.',
    },
    {
      key: 'babyPrivilege',
      label: 'Baby privileges',
      value: clamp(totals.babyPrivilege),
      comment: 'Approved with zero refund clause.',
    },
    {
      key: 'romanticTolerance',
      label: 'Romantic tolerance',
      value: clamp(totals.romanticTolerance),
      comment: 'Ready for unscheduled paragraphs at any hour.',
    },
    {
      key: 'boyHandling',
      label: 'Ability to handle this particular boy',
      value: clamp(totals.boyHandling),
      comment: 'Unmatched qualification across all known departments.',
    },
  ];

  const summaryLine = hasAgeGapConcern
    ? 'We also noted your honesty about the age gap — thank you for sharing openly. There is never any rush, and your comfort always comes first.'
    : "After carefully reviewing your answers, we have reached one conclusion. You're probably the only person qualified to handle this particular little baby.";

  return {
    metrics,
    summaryLine,
    verdictBadge: 'Approved by the Department of Being Absolutely Irreplaceable',
    hasAgeGapConcern,
  };
}

export function getAchaReaction(pressCount: number) {
  const safeIdx = Math.max(0, pressCount) % ACHAAA_REACTIONS.length;
  return ACHAAA_REACTIONS[safeIdx];
}

export function advanceKissDelivery(currentStage: number): number {
  return (currentStage + 1) % KISS_DELIVERY_STAGES.length;
}

export function pickRandomCompliment(
  items: ComplimentItem[],
  currentId: string | null,
  category: ComplimentCategory = 'All',
  seed = Math.random(),
): ComplimentItem | null {
  const pool =
    category === 'All'
      ? items
      : items.filter((item) => item.category === category);
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];

  const candidates = pool.filter((item) => item.id !== currentId);
  const index = Math.floor(Math.abs(seed) * candidates.length) % candidates.length;
  return candidates[index];
}

export function buildSurpriseDreamDate(seed = Math.random()): DreamDateChoices {
  const pick = (arr: string[], offset: number) =>
    arr[Math.floor((Math.abs(seed * 97 + offset * 31) % arr.length))];

  return {
    location: pick(DREAM_DATE_OPTIONS.location, 1),
    weather: pick(DREAM_DATE_OPTIONS.weather, 2),
    timeOfDay: pick(DREAM_DATE_OPTIONS.timeOfDay, 3),
    food: pick(DREAM_DATE_OPTIONS.food, 4),
    music: pick(DREAM_DATE_OPTIONS.music, 5),
    activity: pick(DREAM_DATE_OPTIONS.activity, 6),
    mood: pick(DREAM_DATE_OPTIONS.mood, 7),
  };
}

export function buildDreamDatePosterTitle(choices: DreamDateChoices): string {
  const lead = choices.timeOfDay === 'Late Midnight' ? 'After Midnight' : 'Under';
  return `${lead} at the ${choices.location}`;
}

export function recordSecretDiscovery(foundIds: string[], newId: string): string[] {
  if (foundIds.includes(newId)) return foundIds;
  return [...foundIds, newId];
}

export function countAnsweredQuestions(
  answers: Record<string, CompatibilityAnswer>,
  questions: CompatibilityQuestion[],
): number {
  return questions.filter((q) => {
    const a = answers[q.id];
    return Boolean(a && (a.optionId || a.skipped || (a.writtenNote && a.writtenNote.trim())));
  }).length;
}

export function computeDaysSince(
  isoDate: string,
  nowMs = Date.now(),
): { days: number; hours: number } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [y, m, d] = isoDate.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return null;
  }
  const diffMs = nowMs - parsed.getTime();
  if (diffMs < 0) return null;
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  return {
    days: Math.floor(totalHours / 24),
    hours: totalHours % 24,
  };
}

