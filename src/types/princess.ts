import type { StageId } from './story';

export type ExtendedStageId =
  | StageId
  | 'compatibility'
  | 'report'
  | 'museum'
  | 'achaaa'
  | 'kiss-dept'
  | 'scrapbook'
  | 'sanctuary'
  | 'interrogate'
  | 'dream-date'
  | 'epilogue';

export interface CompatibilityOption {
  id: string;
  label: string;
  reaction: string;
  tone: 'sweet' | 'funny' | 'honest' | 'playful';
  scoreDelta: {
    patience?: number;
    habits?: number;
    achaPower?: number;
    kissActivity?: number;
    babyPrivilege?: number;
    romanticTolerance?: number;
    boyHandling?: number;
  };
}

export interface CompatibilityQuestion {
  id: string;
  prompt: string;
  subtitle: string;
  interaction: 'choice' | 'slider' | 'cards';
  respectfulNote?: string;
  options: CompatibilityOption[];
}

export interface CompatibilityAnswer {
  questionId: string;
  optionId?: string;
  writtenNote?: string;
  skipped?: boolean;
  sliderValue?: number;
}

export interface CompatibilityReport {
  metrics: Array<{
    key: string;
    label: string;
    value: number;
    comment: string;
  }>;
  summaryLine: string;
  verdictBadge: string;
  hasAgeGapConcern: boolean;
}

export interface MuseumExhibit {
  id: string;
  number: string;
  title: string;
  kicker: string;
  message: string;
  accent: 'gold' | 'rose' | 'ivory' | 'slate' | 'amber' | 'plum';
  layout: 'wide' | 'tall' | 'square';
}

export interface OpenWhenLetter {
  id: string;
  label: string;
  title: string;
  body: string[];
  signoff: string;
}

export interface KissCardItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  sealLabel: string;
}

export interface ScrapbookEntry {
  id: string;
  title: string;
  datePlaceholder: string;
  locationPlaceholder: string;
  story: string;
  notePlaceholder: string;
  editable?: boolean;
}

export type ComplimentCategory =
  | 'All'
  | 'Your personality'
  | 'Your kindness'
  | 'Your smile'
  | 'Your way of speaking'
  | 'Your little habits'
  | 'Your presence'
  | 'The way you support me'
  | 'Ordinary moments';

export interface ComplimentItem {
  id: string;
  category: Exclude<ComplimentCategory, 'All'>;
  text: string;
}

export interface SecretSurprise {
  id: string;
  locationLabel: string;
  title: string;
  message: string;
}

export interface MoodOption {
  id: string;
  label: string;
  color: string;
  intro: string;
  messages: string[];
}

export interface SavedQuestion {
  id: string;
  text: string;
  createdAt: string;
  fromSuggested: boolean;
}

export interface DreamDateChoices {
  location: string;
  weather: string;
  timeOfDay: string;
  food: string;
  music: string;
  activity: string;
  mood: string;
}

export interface PrincessState {
  compatibilityAnswers: Record<string, CompatibilityAnswer>;
  discoveredSecrets: string[];
  visitedChapters: ExtendedStageId[];
  achaaaCount: number;
  kissRequestCount: number;
  kissDeliveryStage: number;
  customCompliments: ComplimentItem[];
  scrapbookEdits: Record<string, { date?: string; location?: string; note?: string }>;
  savedQuestions: SavedQuestion[];
  dreamDate: DreamDateChoices;
  finalAlternativeNote: string;
  reopenedEnvelope: boolean;
}
