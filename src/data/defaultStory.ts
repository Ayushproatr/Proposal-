import type { StarNode, StoryConfig } from '../types/story';

export const STORY_IMAGES = {
  prologue: '/src/assets/images/hero_midnight_terrace_1797926452212.jpg',
  chapter1: '/src/assets/images/chapter_starlight_sky_1797926449368.jpg',
  chapter2: '/src/assets/images/chapter_rainy_cafe_1797926454398.jpg',
  chapter3: '/src/assets/images/chapter_twilight_walk_1797926453640.jpg',
  chapter4: '/src/assets/images/chapter_wax_letter_1797926453895.jpg',
  finale: '/src/assets/images/finale_lantern_arch_1797926455758.jpg',
} as const;

export const CHAPTER_ORDER = [
  'prologue',
  'chapter-1',
  'chapter-2',
  'chapter-3',
  'chapter-4',
  'chapter-5',
  'finale',
  'celebration',
] as const;

export const CONSTELLATION_STARS: StarNode[] = [
  { id: 'spark', label: 'The First Glance', clueWord: 'Spark', x: 20, y: 60 },
  { id: 'laugh', label: 'The Late Laugh', clueWord: 'Laugh', x: 39, y: 34 },
  { id: 'walk', label: 'The Quiet Walk', clueWord: 'Walk', x: 64, y: 48 },
  { id: 'stay', label: 'Wanting to Stay', clueWord: 'Stay', x: 80, y: 26 },
  { id: 'decoy-a', label: 'Passing Breeze', clueWord: 'Drift', x: 28, y: 22, isDecoy: true },
  { id: 'decoy-b', label: 'Distant Lantern', clueWord: 'Wait', x: 54, y: 74, isDecoy: true },
  { id: 'decoy-c', label: 'Silver Cloud', clueWord: 'Wander', x: 76, y: 68, isDecoy: true },
];

export const CONSTELLATION_SEQUENCE = ['spark', 'laugh', 'walk', 'stay'];

export const DEFAULT_STORY: StoryConfig = {
  herName: 'Princess',
  hisName: 'Your little baby',
  openingDedication: 'For Princess, before I ask you one question.',
  openingNote:
    'I could have sent a text, or blurted it out over coffee. Instead, I made you a quiet film in five chapters. You will not find the last page until you unlock every memory along the way.',
  screeningDateLabel: 'Midnight Screening',
  chapterOneTitle: 'The Constellation We Started Under',
  chapterOneStory:
    'Every story begins softly — with a moment neither of us realized was changing everything. Before I hand you the first key, trace our night sky in the exact order my heart remembers it.',
  chapterOneClue: 'Connect the four stars in order: first the Spark, then the Laugh, the Walk, and finally the Stay.',
  chapterTwoTitle: 'The Details Only You Would Know',
  chapterTwoStory:
    'Anyone can say something sweet. Paying attention is how you prove you mean it. Three quiet questions stand between you and the second key.',
  quizQuestions: [
    {
      id: 'q1',
      question: 'What is the one small thing about you that always slows my whole day down?',
      options: [
        'The way you pause and smile right before telling a story',
        'How quickly you pick a movie from the list',
        'Your alarm clock strategy on Sunday mornings',
      ],
      correctIndex: 0,
      hint: 'It happens right before you tell me something that matters to you.',
      memoryLine: 'The second you do that, every loud thing in the room goes quiet.',
    },
    {
      id: 'q2',
      question: 'If we had one completely unplanned evening with nowhere else to be, where would I want us?',
      options: [
        'Waiting in line at a noisy mall',
        'A corner window table with warm coffee and rain outside',
        'Sitting in rush-hour traffic on a Friday',
      ],
      correctIndex: 1,
      hint: 'Think warm lamps, two cups, and nowhere to rush.',
      memoryLine: 'Because good conversation with you beats any reservation in the city.',
    },
    {
      id: 'q3',
      question: 'When do I catch myself smiling at my phone like an idiot?',
      options: [
        'Reading weather forecasts',
        'Whenever your name lights up my screen with a random thought',
        'Checking software updates',
      ],
      correctIndex: 1,
      hint: 'It only takes one notification from one person.',
      memoryLine: 'Honestly, you have completely ruined my poker face.',
    },
  ],
  chapterThreeTitle: 'Scattered Keepsakes',
  chapterThreeStory:
    'My favorite memories with you never feel like big announcements — they feel like little moments that quietly became my favorite part of the week. Match all six pairs to gather the third key.',
  keepsakePairs: [
    {
      id: 'coffee',
      title: 'Two Warm Cups',
      subtitle: 'Corner Table',
      note: 'Where an hour somehow turned into three without either of us checking the time.',
      motif: 'coffee',
    },
    {
      id: 'moon',
      title: 'Late Night Sky',
      subtitle: 'After Midnight',
      note: 'The quiet conversations we only seem to find once the city finally goes to sleep.',
      motif: 'moon',
    },
    {
      id: 'umbrella',
      title: 'Sudden Rain',
      subtitle: 'Wet Cobblestones',
      note: 'Proof that getting caught in the weather is somehow lucky when it is with you.',
      motif: 'umbrella',
    },
    {
      id: 'music',
      title: 'Shared Song',
      subtitle: 'One Earphone',
      note: 'The tracks I still replay on quiet evenings just because they sound like you.',
      motif: 'music',
    },
    {
      id: 'spark',
      title: 'Inside Joke',
      subtitle: 'Three Words',
      note: 'The smallest phrase that can still make both of us laugh across a crowded room.',
      motif: 'spark',
    },
    {
      id: 'compass',
      title: 'Every Detour',
      subtitle: 'Wrong Turn',
      note: 'Somehow my favorite places are always the ones we wandered into by accident.',
      motif: 'compass',
    },
  ],
  chapterFourTitle: 'Words I Kept Folded',
  chapterFourIntro:
    'There is a letter I started writing weeks ago and kept rewriting because I wanted every word to feel as honest as you make me feel. Restore the three missing words, then break the wax seal.',
  letterBlanks: [
    {
      id: 'b1',
      before: 'Out of all the noise in the world, your laugh is my favorite ',
      answer: 'silence',
      after: '.',
    },
    {
      id: 'b2',
      before: 'With you, even an ordinary Tuesday feels quietly ',
      answer: 'golden',
      after: '.',
    },
    {
      id: 'b3',
      before: 'I am not asking for perfection — I am asking for a ',
      answer: 'beginning',
      after: ' that belongs to us.',
    },
  ],
  letterWordBank: ['golden', 'beginning', 'silence', 'ordinary', 'distant'],
  letterClosingParagraphs: [
    'Before you, I thought romance was supposed to look loud and rehearsed — like a grand scene written for somebody else to applaud. Then I met you, and it became effortless.',
    'It became saving songs for your ears, noticing which coffee mug you reach for, and wanting to share the small good news with you before anyone else.',
    'Whatever comes next in this year and the ones after it, I want the chance to meet it beside you — slowly, honestly, and on purpose.',
  ],
  letterSignoff: 'Always yours in every quiet chapter,',
  chapterFiveTitle: 'The Final Lock',
  chapterFiveStory:
    'One brass lock remains before the last curtain rises. Read the four quiet clues to discover the combination that opens the garden gate.',
  secretCode: '1209',
  secretCodeClues: [
    'The number of hearts I want to ask one honest question from tonight (a single one).',
    'How many people turn an ordinary evening into our little universe (just you and me).',
    'The shape of a promise ring — a perfect circle.',
    'One quiet number shy of ten — the wish I save just before midnight.',
  ],
  secretCodeHint: 'One honest heart, two of us together, a circle ring, and one shy of ten (1-2-0-9).',
  finaleHeadline: 'Princess, will you let me take you on a date — and make another beautiful memory with me?',
  finaleSubline: 'Five keys gathered. No more locks left.',
  finaleMessage:
    'Not just for one evening, and not as a passing maybe. I would love to take you on a proper candlelit date, hold your hand through the quiet walks, and start writing the chapters that come after this one.',
  invitationDate: 'This Saturday Evening',
  invitationTime: '7:30 PM',
  invitationPlace: 'The Rooftop Terrace Downtown',
  invitationDress: 'Something that makes you feel unforgettable',
  songNote: 'Candlelit Piano Nocturne',
  keyWords: ['Always', 'Everywhere', 'Unfolding', 'Home', 'Forever'],
};
