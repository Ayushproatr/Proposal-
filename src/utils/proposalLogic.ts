import { CHAPTER_ORDER, DEFAULT_STORY } from '../data/defaultStory';
import type { KeepsakePair, StageId, StoryConfig } from '../types/story';

export interface MemoryCard {
  uid: string;
  pairId: string;
  title: string;
  subtitle: string;
  motif: KeepsakePair['motif'];
}

export function canAccessStage(
  target: StageId,
  unlockedStages: StageId[],
): boolean {
  if (target === 'prologue') return true;
  return unlockedStages.includes(target);
}

export function getNextStage(current: StageId): StageId | null {
  const index = CHAPTER_ORDER.indexOf(current);
  if (index === -1 || index >= CHAPTER_ORDER.length - 1) return null;
  return CHAPTER_ORDER[index + 1];
}

export function getStageIndex(stage: StageId): number {
  return CHAPTER_ORDER.indexOf(stage);
}

export type StarStepOutcome = 'correct' | 'wrong' | 'complete' | 'already-selected';

export function checkStarSequenceStep(
  selectedIds: string[],
  targetSequence: string[],
  clickedStarId: string,
): StarStepOutcome {
  if (selectedIds.includes(clickedStarId)) {
    return 'already-selected';
  }
  const expectedNext = targetSequence[selectedIds.length];
  if (clickedStarId !== expectedNext) {
    return 'wrong';
  }
  if (selectedIds.length + 1 === targetSequence.length) {
    return 'complete';
  }
  return 'correct';
}

export function evaluateQuizAnswer(
  selectedIndex: number,
  correctIndex: number,
): boolean {
  return selectedIndex === correctIndex;
}

export function evaluateLetterBlanks(
  filled: Record<string, string>,
  expected: Array<{ id: string; answer: string }>,
): { allCorrect: boolean; incorrectIds: string[]; missingCount: number } {
  const incorrectIds: string[] = [];
  let missingCount = 0;

  for (const blank of expected) {
    const value = (filled[blank.id] ?? '').trim().toLowerCase();
    if (!value) {
      missingCount += 1;
      continue;
    }
    if (value !== blank.answer.trim().toLowerCase()) {
      incorrectIds.push(blank.id);
    }
  }

  return {
    allCorrect: missingCount === 0 && incorrectIds.length === 0,
    incorrectIds,
    missingCount,
  };
}

export function checkCombinationCode(
  entered: string,
  secret: string,
): { unlocked: boolean; exactMatches: number; digitCount: number } {
  const normalizedEntered = entered.replace(/\D/g, '').slice(0, 4);
  const normalizedSecret = secret.replace(/\D/g, '').padEnd(4, '0').slice(0, 4);

  let exactMatches = 0;
  for (let i = 0; i < 4; i++) {
    if (normalizedEntered[i] === normalizedSecret[i]) {
      exactMatches += 1;
    }
  }

  return {
    unlocked: normalizedEntered.length === 4 && normalizedEntered === normalizedSecret,
    exactMatches,
    digitCount: normalizedEntered.length,
  };
}

const TEASE_MESSAGES = [
  'The stars gently disagree with that button.',
  'Are you sure? I saved you the best seat on the terrace.',
  'That button seems suspiciously shy tonight.',
  'Wait — you came through all five locks just to tease me?',
  'I admire the drama. Still hoping for the golden one.',
];

export function getNextTeaseMessage(attemptCount: number): string {
  const safeIndex = Math.max(0, Math.min(TEASE_MESSAGES.length - 1, attemptCount));
  return TEASE_MESSAGES[safeIndex];
}

export function buildShuffledMemoryDeck(
  pairs: KeepsakePair[],
  seed = 1337,
): MemoryCard[] {
  const deck: MemoryCard[] = [];
  for (const pair of pairs) {
    deck.push({
      uid: `${pair.id}-a`,
      pairId: pair.id,
      title: pair.title,
      subtitle: pair.subtitle,
      motif: pair.motif,
    });
    deck.push({
      uid: `${pair.id}-b`,
      pairId: pair.id,
      title: pair.title,
      subtitle: pair.subtitle,
      motif: pair.motif,
    });
  }

  // Deterministic LCG shuffle so tests and first render are reproducible
  let state = seed >>> 0;
  const rand = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function utf8ToBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64ToUtf8(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeStoryConfig(config: StoryConfig): string {
  return utf8ToBase64(JSON.stringify(config));
}

export function decodeStoryConfig(encoded: string): StoryConfig | null {
  try {
    if (!encoded || encoded.length > 32000) return null;
    const raw = JSON.parse(base64ToUtf8(encoded)) as Partial<StoryConfig>;
    if (!raw || typeof raw !== 'object') return null;
    if (typeof raw.herName !== 'string' || typeof raw.hisName !== 'string') {
      return null;
    }

    const secretCode =
      typeof raw.secretCode === 'string' && /^\d{4}$/.test(raw.secretCode)
        ? raw.secretCode
        : DEFAULT_STORY.secretCode;

    return {
      ...DEFAULT_STORY,
      ...raw,
      herName: raw.herName.trim() || DEFAULT_STORY.herName,
      hisName: raw.hisName.trim() || DEFAULT_STORY.hisName,
      secretCode,
      quizQuestions:
        Array.isArray(raw.quizQuestions) && raw.quizQuestions.length === 3
          ? raw.quizQuestions
          : DEFAULT_STORY.quizQuestions,
      keepsakePairs:
        Array.isArray(raw.keepsakePairs) && raw.keepsakePairs.length === 6
          ? raw.keepsakePairs
          : DEFAULT_STORY.keepsakePairs,
      letterBlanks:
        Array.isArray(raw.letterBlanks) && raw.letterBlanks.length === 3
          ? raw.letterBlanks
          : DEFAULT_STORY.letterBlanks,
      keyWords:
        Array.isArray(raw.keyWords) && raw.keyWords.length === 5
          ? (raw.keyWords as [string, string, string, string, string])
          : DEFAULT_STORY.keyWords,
      secretCodeClues:
        Array.isArray(raw.secretCodeClues) && raw.secretCodeClues.length === 4
          ? (raw.secretCodeClues as [string, string, string, string])
          : DEFAULT_STORY.secretCodeClues,
    };
  } catch {
    return null;
  }
}

export function formatTeaseScale(attemptCount: number): number {
  return Math.max(0.84, 1 - attemptCount * 0.035);
}

export function isValidFourDigitCode(value: string): boolean {
  return /^\d{4}$/.test(value);
}

const LEGACY_DEFAULT_CODE = '1014';
const LEGACY_DEFAULT_HINT =
  'One heart first, a circle second, one question third, four seasons last (1-0-1-4).';
const LEGACY_FIRST_CLUE_PREFIX =
  'The number of hearts in the room when it is just me and you';

export function migrateLegacyLockConfig(config: StoryConfig): StoryConfig {
  const secretCode =
    config.secretCode === LEGACY_DEFAULT_CODE
      ? DEFAULT_STORY.secretCode
      : config.secretCode;

  const isLegacyHint = config.secretCodeHint?.trim() === LEGACY_DEFAULT_HINT;
  const isLegacyClues =
    Array.isArray(config.secretCodeClues) &&
    config.secretCodeClues[0]?.startsWith(LEGACY_FIRST_CLUE_PREFIX);

  return {
    ...config,
    secretCode,
    secretCodeHint:
      isLegacyHint || !config.secretCodeHint?.trim()
        ? DEFAULT_STORY.secretCodeHint
        : config.secretCodeHint,
    secretCodeClues: isLegacyClues
      ? [...DEFAULT_STORY.secretCodeClues]
      : config.secretCodeClues,
  };
}

