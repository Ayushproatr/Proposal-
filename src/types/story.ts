export type StageId =
  | 'prologue'
  | 'chapter-1'
  | 'chapter-2'
  | 'chapter-3'
  | 'chapter-4'
  | 'chapter-5'
  | 'finale'
  | 'celebration';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  memoryLine: string;
}

export interface KeepsakePair {
  id: string;
  title: string;
  subtitle: string;
  note: string;
  motif: 'coffee' | 'moon' | 'umbrella' | 'music' | 'spark' | 'compass';
}

export interface LetterBlank {
  id: string;
  before: string;
  answer: string;
  after: string;
}

export interface StarNode {
  id: string;
  label: string;
  clueWord: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  isDecoy?: boolean;
}

export interface StoryConfig {
  herName: string;
  hisName: string;
  openingDedication: string;
  openingNote: string;
  screeningDateLabel: string;
  chapterOneTitle: string;
  chapterOneStory: string;
  chapterOneClue: string;
  chapterTwoTitle: string;
  chapterTwoStory: string;
  quizQuestions: QuizQuestion[];
  chapterThreeTitle: string;
  chapterThreeStory: string;
  keepsakePairs: KeepsakePair[];
  chapterFourTitle: string;
  chapterFourIntro: string;
  letterBlanks: LetterBlank[];
  letterWordBank: string[];
  letterClosingParagraphs: string[];
  letterSignoff: string;
  chapterFiveTitle: string;
  chapterFiveStory: string;
  secretCode: string; // exactly 4 digits
  secretCodeClues: [string, string, string, string];
  secretCodeHint: string;
  finaleHeadline: string;
  finaleSubline: string;
  finaleMessage: string;
  invitationDate: string;
  invitationTime: string;
  invitationPlace: string;
  invitationDress: string;
  songNote: string;
  keyWords: [string, string, string, string, string];
}

export interface ProgressState {
  unlockedStages: StageId[];
  collectedKeys: number[]; // indices 0..4
  herReply: string;
  saidYesAt: string | null;
}
