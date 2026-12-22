import type {
  CompatibilityQuestion,
  ComplimentCategory,
  ComplimentItem,
  DreamDateChoices,
  ExtendedStageId,
  KissCardItem,
  MoodOption,
  MuseumExhibit,
  OpenWhenLetter,
  ScrapbookEntry,
  SecretSurprise,
} from '../types/princess';

/**
 * OWNER-EDITABLE CONTENT CONFIGURATION
 * Update names, placeholders, letters, memories, compliments, and prompts
 * in this single file without needing to rewrite any UI components.
 */

export const PRINCESS_IMAGES = {
  prologue: '/src/assets/images/hero_midnight_terrace_1797926452212.jpg',
  chapter1: '/src/assets/images/chapter_starlight_sky_1797926449368.jpg',
  chapter2: '/src/assets/images/chapter_rainy_cafe_1797926454398.jpg',
  chapter3: '/src/assets/images/chapter_twilight_walk_1797926453640.jpg',
  chapter4: '/src/assets/images/chapter_wax_letter_1797926453895.jpg',
  museum: '/src/assets/images/princess_museum_gallery_1797931642440.jpg',
  kissDept: '/src/assets/images/kiss_dept_velvet_1797931642882.jpg',
  scrapbook: '/src/assets/images/scrapbook_universe_desk_1797931642185.jpg',
  sanctuary: '/src/assets/images/sanctuary_mood_garden_1797931640424.jpg',
  finaleArch: '/src/assets/images/finale_lantern_arch_1797926455758.jpg',
  finaleTheatre: '/src/assets/images/finale_burgundy_theatre_1797931642627.jpg',
} as const;

export const UNIVERSE_CHAPTERS: Array<{
  id: ExtendedStageId;
  numeral: string;
  title: string;
  group: 'story' | 'universe' | 'finale';
  tagline: string;
}> = [
  { id: 'prologue', numeral: '00', title: 'Private Opening', group: 'story', tagline: 'Where curiosity begins' },
  { id: 'chapter-1', numeral: '01', title: 'Starlight Constellation', group: 'story', tagline: 'First golden key' },
  { id: 'chapter-2', numeral: '02', title: 'Details Only You Know', group: 'story', tagline: 'Second golden key' },
  { id: 'chapter-3', numeral: '03', title: 'Scattered Keepsakes', group: 'story', tagline: 'Third golden key' },
  { id: 'compatibility', numeral: '04', title: 'Compatibility Department', group: 'universe', tagline: '10 honest questions' },
  { id: 'report', numeral: '05', title: 'Official Princess Report', group: 'universe', tagline: 'Application review' },
  { id: 'museum', numeral: '06', title: 'The Princess Museum', group: 'universe', tagline: 'Exhibits & Open When letters' },
  { id: 'achaaa', numeral: '07', title: 'The Achaaa Chronicles', group: 'universe', tagline: 'Confidence simulator' },
  { id: 'kiss-dept', numeral: '08', title: 'The Kiss Department', group: 'universe', tagline: 'Requests, cards & calendar' },
  { id: 'scrapbook', numeral: '09', title: 'Our Little Universe', group: 'universe', tagline: 'Scrapbook & compliments' },
  { id: 'sanctuary', numeral: '10', title: 'This Little Corner Is Yours', group: 'universe', tagline: 'Mood garden & envelopes' },
  { id: 'interrogate', numeral: '11', title: "Your Turn to Ask", group: 'universe', tagline: 'Ask me anything honestly' },
  { id: 'dream-date', numeral: '12', title: 'Dream Date Builder', group: 'universe', tagline: 'Design our movie poster' },
  { id: 'chapter-4', numeral: '13', title: 'Words I Kept Folded', group: 'story', tagline: 'Fourth golden key' },
  { id: 'chapter-5', numeral: '14', title: 'The Final Lock', group: 'story', tagline: 'Fifth golden key' },
  { id: 'finale', numeral: '15', title: 'The Page I Saved for Last', group: 'finale', tagline: 'Sealed burgundy envelope' },
  { id: 'epilogue', numeral: '16', title: 'Another Beautiful Page', group: 'finale', tagline: 'Closing memory screen' },
];

export const COMPATIBILITY_QUESTIONS: CompatibilityQuestion[] = [
  {
    id: 'age-gap',
    prompt: 'Are you genuinely comfortable with our age gap?',
    subtitle: 'No jokes or pressure on this one — your honest comfort matters most.',
    interaction: 'cards',
    respectfulNote:
      'There is no "correct" answer here. If you ever have questions, worries, or boundaries around it, I always want you to feel completely safe saying so.',
    options: [
      {
        id: 'comfortable',
        label: 'Yes, I feel comfortable and respected with you',
        reaction: 'Thank you for saying that honestly. I never take your trust lightly.',
        tone: 'honest',
        scoreDelta: { patience: 12, romanticTolerance: 10 },
      },
      {
        id: 'mostly-talk',
        label: 'Mostly yes, though I like talking openly about it sometimes',
        reaction: 'I respect that completely — open conversations are always welcome here.',
        tone: 'honest',
        scoreDelta: { patience: 14, boyHandling: 10 },
      },
      {
        id: 'unsure',
        label: 'I still have some thoughts or concerns I want to share',
        reaction: 'Thank you for being honest. We can always go at your pace and talk through anything.',
        tone: 'honest',
        scoreDelta: { patience: 12 },
      },
    ],
  },
  {
    id: 'annoying-habits',
    prompt: 'Are you ready to tolerate my slightly annoying habits?',
    subtitle: 'Be brave. Take your time before answering.',
    interaction: 'choice',
    options: [
      {
        id: 'already-am',
        label: 'I already survive them daily, honestly',
        reaction: 'Give this woman a medal immediately. Actually, make it two.',
        tone: 'funny',
        scoreDelta: { habits: 18, patience: 14 },
      },
      {
        id: 'only-if-cute',
        label: 'Only because you are occasionally cute about it',
        reaction: 'Strategically relying on charm from this moment forward.',
        tone: 'playful',
        scoreDelta: { habits: 15, boyHandling: 12 },
      },
      {
        id: 'depends',
        label: 'Depends on the day and my mood',
        reaction: 'Completely fair policy. I accept the terms and conditions.',
        tone: 'honest',
        scoreDelta: { habits: 11, patience: 10 },
      },
    ],
  },
  {
    id: 'kiss-requirements',
    prompt: 'Can you handle my dramatic kiss requirements?',
    subtitle: 'The Kiss Department requested we ask officially.',
    interaction: 'slider',
    options: [
      {
        id: 'low',
        label: 'Start slowly with polite requests',
        reaction: 'The department approves respectful pacing and cute reminders.',
        tone: 'sweet',
        scoreDelta: { kissActivity: 12, patience: 10 },
      },
      {
        id: 'medium',
        label: 'I can keep up with a reasonable quota',
        reaction: 'Wonderful. Preparing modest paperwork and extra blush notes.',
        tone: 'playful',
        scoreDelta: { kissActivity: 16, romanticTolerance: 10 },
      },
      {
        id: 'high',
        label: 'Bring the entire department paperwork right now',
        reaction: 'Alert: the Kiss Department just broke three celebratory records.',
        tone: 'funny',
        scoreDelta: { kissActivity: 20, romanticTolerance: 14 },
      },
    ],
  },
  {
    id: 'achaaa-consequences',
    prompt: 'Are you prepared for the consequences of saying "achaaa?"',
    subtitle: 'One tiny word. Zero remaining confidence.',
    interaction: 'cards',
    options: [
      {
        id: 'know-power',
        label: 'Yes, and I fully know the power I hold',
        reaction: 'Confirmed. His personality has officially left the building.',
        tone: 'funny',
        scoreDelta: { achaPower: 22, boyHandling: 14 },
      },
      {
        id: 'will-use-wisely',
        label: 'I promise to use it gently (mostly)',
        reaction: '"Mostly" is terrifying and also my favourite answer.',
        tone: 'playful',
        scoreDelta: { achaPower: 18, patience: 10 },
      },
      {
        id: 'achaaa-now',
        label: 'Achaaa?',
        reaction: 'System error: man forgot how to form complete sentences.',
        tone: 'funny',
        scoreDelta: { achaPower: 24, boyHandling: 16 },
      },
    ],
  },
  {
    id: 'scold-me',
    prompt: 'Are you willing to scold me when necessary?',
    subtitle: 'Important question for long-term character development.',
    interaction: 'choice',
    options: [
      {
        id: 'always-honest',
        label: 'Yes — I will always tell you honestly when you need it',
        reaction: 'Honestly, that is one of the things I value most about you.',
        tone: 'sweet',
        scoreDelta: { boyHandling: 18, patience: 12 },
      },
      {
        id: 'only-when-earned',
        label: 'Only when you genuinely earn it (so… fairly often)',
        reaction: 'Deserved. Completely deserved.',
        tone: 'funny',
        scoreDelta: { boyHandling: 16, achaPower: 12 },
      },
      {
        id: 'gentle-reminder',
        label: 'Gentle reminders first, dramatic scolding second',
        reaction: 'A balanced and terrifyingly effective system.',
        tone: 'playful',
        scoreDelta: { patience: 16, habits: 10 },
      },
    ],
  },
  {
    id: 'little-baby',
    prompt: "Can you accept that I'll always be your little baby?",
    subtitle: 'Despite any temporary illusions of toughness.',
    interaction: 'cards',
    options: [
      {
        id: 'accepted',
        label: 'Already accepted — no refunds available',
        reaction: 'Best permanent contract I have ever signed.',
        tone: 'sweet',
        scoreDelta: { babyPrivilege: 22, romanticTolerance: 10 },
      },
      {
        id: 'only-sometimes',
        label: 'Yes, especially when you are being dramatic',
        reaction: 'So basically six days a week and twice on Sundays.',
        tone: 'funny',
        scoreDelta: { babyPrivilege: 18, habits: 10 },
      },
      {
        id: 'secretly-cute',
        label: 'Fine, I secretly think it is adorable',
        reaction: 'Framed. Mounted. Displayed in the Princess Museum forever.',
        tone: 'playful',
        scoreDelta: { babyPrivilege: 20, kissActivity: 10 },
      },
    ],
  },
  {
    id: 'difficult-days',
    prompt: 'Can we continue supporting each other through difficult days?',
    subtitle: 'Quiet honesty over grand promises.',
    interaction: 'choice',
    options: [
      {
        id: 'side-by-side',
        label: 'Yes — showing up gently matters more than perfection',
        reaction: 'That means more to me than any movie scene ever could.',
        tone: 'sweet',
        scoreDelta: { patience: 18, romanticTolerance: 12 },
      },
      {
        id: 'listen-first',
        label: 'Yes, by listening first and giving each other grace',
        reaction: 'With you, even hard days feel lighter to carry.',
        tone: 'honest',
        scoreDelta: { patience: 20, boyHandling: 14 },
      },
    ],
  },
  {
    id: 'random-paragraphs',
    prompt: 'Can you tolerate my random romantic paragraphs?',
    subtitle: 'Fair warning: they strike without calendar notice.',
    interaction: 'slider',
    options: [
      {
        id: 'short',
        label: 'Keep them sweet and occasional',
        reaction: 'Quality over quantity — noted respectfully.',
        tone: 'sweet',
        scoreDelta: { romanticTolerance: 12 },
      },
      {
        id: 'whenever',
        label: 'Send them whenever your heart wants to',
        reaction: 'Drafting seven new ones in my notes app as we speak.',
        tone: 'playful',
        scoreDelta: { romanticTolerance: 18, babyPrivilege: 10 },
      },
      {
        id: 'keep-forever',
        label: 'I secretly love reading every single word',
        reaction: 'Okay, now I am smiling at my own website.',
        tone: 'sweet',
        scoreDelta: { romanticTolerance: 22, kissActivity: 8 },
      },
    ],
  },
  {
    id: 'evolved',
    prompt: 'Have you noticed how much our relationship has evolved?',
    subtitle: 'From an unexpected Discord hello to whatever we call this quiet warmth.',
    interaction: 'cards',
    options: [
      {
        id: 'so-much',
        label: 'Yes — it feels calmer, deeper, and genuinely real',
        reaction: 'Every little step brought us closer in the best way.',
        tone: 'sweet',
        scoreDelta: { patience: 14, romanticTolerance: 14 },
      },
      {
        id: 'movie-feeling',
        label: 'Yes, I still think about how unexpected it all was',
        reaction: 'Still feels a little like a favourite movie I never want to pause.',
        tone: 'sweet',
        scoreDelta: { romanticTolerance: 16, babyPrivilege: 10 },
      },
    ],
  },
  {
    id: 'ordinary-days',
    prompt: 'Would you still choose us on ordinary days?',
    subtitle: 'Not just anniversaries — quiet Tuesdays too.',
    interaction: 'choice',
    options: [
      {
        id: 'every-tuesday',
        label: 'Especially on ordinary days — those are the real ones',
        reaction: 'That right there is everything I ever hoped to hear.',
        tone: 'sweet',
        scoreDelta: { patience: 16, romanticTolerance: 16, boyHandling: 14 },
      },
      {
        id: 'keep-trying',
        label: 'Yes, as long as we keep choosing patience and kindness',
        reaction: 'Always — patiently, honestly, and on purpose.',
        tone: 'honest',
        scoreDelta: { patience: 18, habits: 12, boyHandling: 14 },
      },
    ],
  },
];

export const MUSEUM_EXHIBITS: MuseumExhibit[] = [
  {
    id: 'exhibit-smile',
    number: 'Exhibit I',
    title: 'The Prettiest Smile',
    kicker: 'Light Study',
    message:
      'Not just the big laugh-out-loud smile — the tiny quiet one that appears right before you tell a story or notice something funny. It changes the entire temperature of the moment.',
    accent: 'gold',
    layout: 'wide',
  },
  {
    id: 'exhibit-heart',
    number: 'Exhibit II',
    title: 'The Kindest Heart',
    kicker: 'Permanent Collection',
    message:
      'The way you care about people, pause to listen properly, and bring warmth without trying to prove anything. Kindness like yours is genuinely rare.',
    accent: 'rose',
    layout: 'tall',
  },
  {
    id: 'exhibit-world',
    number: 'Exhibit III',
    title: 'The Person Who Changed My World',
    kicker: 'Archive Piece',
    message:
      'I never expected a conversation on Discord to quietly rearrange what I look forward to every day. Somehow, you made the world feel gentler and far more worth showing up for.',
    accent: 'ivory',
    layout: 'square',
  },
  {
    id: 'exhibit-support',
    number: 'Exhibit IV',
    title: 'The Girl Who Supports Me',
    kicker: 'Living Work',
    message:
      'On days when my mind gets noisy or tired, knowing you are in my corner brings a calm I cannot easily explain. You make being honest feel safe.',
    accent: 'amber',
    layout: 'square',
  },
  {
    id: 'exhibit-opinion',
    number: 'Exhibit V',
    title: 'The Girl Whose Opinion Matters to Me',
    kicker: 'Curator Note',
    message:
      'More than all the loud advice in the world, I genuinely care what you think — because you see things clearly, kindly, and without pretending.',
    accent: 'slate',
    layout: 'tall',
  },
  {
    id: 'exhibit-memories',
    number: 'Exhibit VI',
    title: 'The Person Behind My Favourite Memories',
    kicker: 'Featured Wing',
    message:
      'Even the simplest conversations become highlights once you are part of them. This museum could have twenty wings and still run out of space for the moments I treasure.',
    accent: 'plum',
    layout: 'wide',
  },
];

export const OPEN_WHEN_LETTERS: OpenWhenLetter[] = [
  {
    id: 'unappreciated',
    label: 'When you feel unappreciated',
    title: 'You Are Seen, Truly',
    body: [
      'I hope you pause for a breath and let yourself hear this clearly: the effort you put in, the gentleness you carry, and the care you give do not go unnoticed.',
      'Even on days when nobody remembers to say thank you out loud, your kindness matters. You matter. And I am endlessly grateful for who you are.',
    ],
    signoff: 'Always rooting for you,',
  },
  {
    id: 'doubt',
    label: 'When you doubt yourself',
    title: 'Borrow My Eyes for a Minute',
    body: [
      'Self-doubt is loud and almost never honest. When your head starts picking apart your own worth, remember how thoughtfully you handle things that would rattle anyone else.',
      'You do not have to be perfect to be deeply worthy of good things, respect, and soft days.',
    ],
    signoff: 'In your corner always,',
  },
  {
    id: 'encouragement',
    label: 'When you need encouragement',
    title: 'One Gentle Step Is Enough',
    body: [
      'You do not have to solve the whole month tonight. Take the next small step, drink some water, unclench your shoulders, and give yourself credit for how far you have already come.',
      'Whatever is in front of you, I believe in the way you figure things out.',
    ],
    signoff: 'Quietly cheering you on,',
  },
  {
    id: 'miss-me',
    label: 'When you miss me',
    title: 'Right Here in the Quiet',
    body: [
      'I probably miss you too — possibly at this exact second. Until we get to talk properly or see each other again, consider this letter a small warm hug waiting in your pocket.',
      'Send me one random message whenever you feel like it. It will genuinely make my whole hour.',
    ],
    signoff: 'Saving you my best stories,',
  },
  {
    id: 'smile',
    label: 'When you need a little smile',
    title: 'Emergency Reminder',
    body: [
      'Reminder: you once defeated a grown boy’s entire carefully built personality with one single word — “achaaa.”',
      'Also reminder: your laugh still wins every room effortlessly. Please never stop using it.',
    ],
    signoff: 'Your favourite slightly dramatic boy,',
  },
  {
    id: 'loved',
    label: 'When you simply want to feel loved',
    title: 'No Reason Needed',
    body: [
      'You do not have to earn affection by achieving something, hiding a bad mood, or being extra cheerful. You are appreciated simply for being you — quiet days, funny moods, stubborn moments, and all.',
      'Thank you for being part of my life, Princess.',
    ],
    signoff: 'With real, steady affection,',
  },
];

export const ACHAAA_REACTIONS = [
  {
    line: 'One achaaa and suddenly this man has forgotten his entire personality.',
    status: 'Mild tremor detected',
    confidence: 72,
  },
  {
    line: 'Confidence level: Previously high. Currently unavailable.',
    status: 'Defences weakening',
    confidence: 48,
  },
  {
    line: 'Did you hear that? That was the sound of my sigmaness evaporating politely.',
    status: 'Critical blushing alert',
    confidence: 29,
  },
  {
    line: 'She said achaaa. The system has stopped responding.',
    status: 'System frozen',
    confidence: 12,
  },
  {
    line: 'Emergency protocol activated: immediate honesty, extra softness, zero comeback left.',
    status: 'Little baby mode engaged',
    confidence: 4,
  },
  {
    line: 'Please stop. Wait — actually say it one more time.',
    status: 'Hopelessly charmed',
    confidence: 0,
  },
];

export const KISS_REQUEST_TYPES = [
  {
    id: 'forehead',
    label: 'Forehead Kiss',
    response: 'Approved immediately. Comes with zero drama and guaranteed soft silence.',
  },
  {
    id: 'cheek',
    label: 'Random Cheek Kiss',
    response: 'Queued with highest priority. Warning: may cause instant foolish smiling.',
  },
  {
    id: 'apology',
    label: 'Peace-Treaty Kiss',
    response: 'Includes sincere accountability first, zero excuses, and gentle hugs.',
  },
  {
    id: 'goodnight',
    label: 'Goodnight Kiss',
    response: 'Packed neatly beside sweet dreams and a reminder that you are adored.',
  },
];

export const KISS_EMERGENCY_STATUSES = [
  'Status: Mildly missing Princess — manageable with one smile.',
  'Status: Dangerously soft thoughts detected in the afternoon.',
  'Status: One “achaaa” away from full department shutdown.',
  'Status: Ready to drop everything and listen to your day.',
];

export const KISS_COLLECTION_CARDS: KissCardItem[] = [
  {
    id: 'morning',
    title: 'Good Morning Kisses',
    subtitle: 'Series 01 · Soft Light',
    description: 'The quiet kind that makes waking up feel gentler than any alarm.',
    sealLabel: 'Morning Edition',
  },
  {
    id: 'random',
    title: 'Random Kisses',
    subtitle: 'Series 02 · Unannounced',
    description: 'No special occasion, no calendar reminder — just because you exist.',
    sealLabel: 'Anytime Pass',
  },
  {
    id: 'apology',
    title: 'Apology Kisses',
    subtitle: 'Series 03 · Honest Hearts',
    description: 'Always paired with listening properly first and meaning every sorry.',
    sealLabel: 'Handle With Care',
  },
  {
    id: 'goodbye',
    title: 'Goodbye Kisses',
    subtitle: 'Series 04 · Until Next Time',
    description: 'The ones that quietly linger in your mind long after parting ways.',
    sealLabel: 'Return Ticket',
  },
  {
    id: 'just-because',
    title: 'Just-Because Kisses',
    subtitle: 'Series 05 · Unlimited',
    description: 'Issued simply for laughing, listening, or making an ordinary hour golden.',
    sealLabel: 'Daily Issue',
  },
  {
    id: 'forget',
    title: 'The Kisses That Make Me Forget What I Was Saying',
    subtitle: 'Series 06 · Collector Piece',
    description: 'Complete loss of train of thought. Worth it every single time.',
    sealLabel: 'Signature Reserve',
  },
];

export const KISS_CALENDAR_MESSAGES: Record<number, string> = {
  1: 'Start the month softly: one gentle reminder that you are cherished.',
  4: 'Random check-in: drink water and smile once for no reason.',
  7: 'Lucky seven — extra patience and an unhurried evening planned in my head.',
  10: 'Mid-week rescue note: I am quietly proud of how hard you try.',
  14: 'Signature day: extra roses, zero rush, full attention.',
  18: 'Official excuse to drop a paragraph about how lucky I feel.',
  21: 'One forehead kiss reserved in the imaginary vault.',
  24: 'Cozy weather mood: warm drinks and talking until late.',
  28: 'Almost end of the month — thank you for making this one better.',
};

export const KISS_DELIVERY_STAGES = [
  {
    step: '01',
    title: 'Request received',
    detail: 'Filed neatly on parchment paper with disproportionate enthusiasm.',
  },
  {
    step: '02',
    title: 'Princess notified',
    detail: 'Sent with calm respect, zero rush, and a subtle blush.',
  },
  {
    step: '03',
    title: 'Affection being prepared',
    detail: 'Carefully packaged with patience, laughter, and full sincerity.',
  },
  {
    step: '04',
    title: 'Delivery awaiting mutual agreement',
    detail: 'Always on your terms, at your comfort, whenever it feels right.',
  },
];

export const SCRAPBOOK_ENTRIES: ScrapbookEntry[] = [
  {
    id: 'discord',
    title: 'The Day We Met on Discord',
    datePlaceholder: 'Add exact date here',
    locationPlaceholder: 'Discord server / DM',
    story:
      'Out of all the places two people could cross paths, somehow a quiet conversation on Discord became the start of something genuinely irreplaceable.',
    notePlaceholder: 'Write a favourite first-message memory here...',
    editable: true,
  },
  {
    id: 'confessed',
    title: 'The Moment We Confessed',
    datePlaceholder: 'Add exact date here',
    locationPlaceholder: 'Where we were talking',
    story:
      'That surreal, movie-like feeling when honesty finally replaced guessing — impossible to fully put into words, like an entire soundtrack suddenly started playing.',
    notePlaceholder: 'Write what that moment felt like to remember...',
    editable: true,
  },
  {
    id: 'evolution',
    title: 'The Evolution of Us',
    datePlaceholder: 'Ongoing chapter',
    locationPlaceholder: 'Every conversation since',
    story:
      'Watching something unexpected gradually deepen into real trust, shared laughter, and genuine support through quiet days and hard ones alike.',
    notePlaceholder: 'Add a milestone that meant the most...',
    editable: true,
  },
  {
    id: 'scolded',
    title: 'The Times You Scolded Me',
    datePlaceholder: 'Too many to count',
    locationPlaceholder: 'Usually well deserved',
    story:
      'Half the time I honestly listened closely because you were right — and the other half because hearing you care enough to say it always made me smile.',
    notePlaceholder: 'Add a funny scolding memory here...',
    editable: true,
  },
  {
    id: 'traditions',
    title: 'Little Things That Became Traditions',
    datePlaceholder: 'Every week',
    locationPlaceholder: 'Our little corner',
    story:
      'Inside jokes, tiny check-ins, and small habits that never felt grand from the outside, yet quietly became my favourite parts of a normal day.',
    notePlaceholder: 'Add a shared tradition or phrase here...',
    editable: true,
  },
  {
    id: 'replay',
    title: 'Moments I Wish I Could Replay',
    datePlaceholder: 'Saved in memory',
    locationPlaceholder: 'Kept carefully',
    story:
      'If I could bottle a handful of ordinary hours and open them again just to hear you laugh the exact same way, I would keep a whole shelf of them.',
    notePlaceholder: 'Add the exact moment you would replay first...',
    editable: true,
  },
];

export const COMPLIMENT_CATEGORIES: ComplimentCategory[] = [
  'All',
  'Your personality',
  'Your kindness',
  'Your smile',
  'Your way of speaking',
  'Your little habits',
  'Your presence',
  'The way you support me',
  'Ordinary moments',
];

export const INITIAL_COMPLIMENTS: ComplimentItem[] = [
  { id: 'c1', category: 'Your personality', text: 'You carry warmth and honesty at the exact same time — it never feels fake or forced.' },
  { id: 'c2', category: 'Your personality', text: 'You have the rare ability to be both playfully teasing and deeply thoughtful in the same minute.' },
  { id: 'c3', category: 'Your kindness', text: 'You notice how people actually feel instead of rushing past the hard parts.' },
  { id: 'c4', category: 'Your kindness', text: 'Your care feels calm and steady, never loud just to be seen.' },
  { id: 'c5', category: 'Your smile', text: 'The tiny pause-and-smile right before you share a story resets my whole mood.' },
  { id: 'c6', category: 'Your smile', text: 'Even thinking about your laugh makes waiting through a long day easier.' },
  { id: 'c7', category: 'Your way of speaking', text: 'One single "achaaa" from you somehow carries three entire paragraphs of expression.' },
  { id: 'c8', category: 'Your way of speaking', text: 'You say what matters plainly, gently, and in a way that actually stays with me.' },
  { id: 'c9', category: 'Your little habits', text: 'The tiny thoughtful habits you barely notice are usually the exact ones I adore most.' },
  { id: 'c10', category: 'Your little habits', text: 'Even your scoldings have this unmistakable care tucked right underneath them.' },
  { id: 'c11', category: 'Your presence', text: 'Talking to you feels less like performing and more like exhaling after a busy day.' },
  { id: 'c12', category: 'Your presence', text: 'You make quiet moments feel full without ever needing to fill every silence.' },
  { id: 'c13', category: 'The way you support me', text: 'You stay honest with me even when it is easier to just agree — I value that endlessly.' },
  { id: 'c14', category: 'The way you support me', text: 'On difficult days, knowing you are listening genuinely makes everything lighter.' },
  { id: 'c15', category: 'Ordinary moments', text: 'You somehow turn plain weekday conversations into the highlight of my whole week.' },
  { id: 'c16', category: 'Ordinary moments', text: 'You make even the smallest check-in feel like a gift I want to keep.' },
];

export const MOOD_GARDEN_OPTIONS: MoodOption[] = [
  {
    id: 'tired',
    label: 'A little tired',
    color: '#A9B6D3',
    intro: 'Permission granted to put everything down for a bit.',
    messages: [
      'You do not have to be productive or cheerful every single hour.',
      'Rest is not falling behind — it is how you stay gentle with yourself.',
      'Whenever you have energy again, the world can wait right where it is.',
    ],
  },
  {
    id: 'overthinking',
    label: 'Overthinking',
    color: '#D9B675',
    intro: 'Breathe slowly — not every loud thought is telling the truth.',
    messages: [
      'You are allowed to ask for clarity instead of solving everything silently.',
      'Give yourself the same softness you would offer a friend tonight.',
      'We can talk things through one honest piece at a time.',
    ],
  },
  {
    id: 'happy',
    label: 'Smiling today',
    color: '#E7B0BC',
    intro: 'Oh, I genuinely love hearing this.',
    messages: [
      'Hold onto whatever sparked that smile and savor it fully.',
      'You deserve far more light, easy days just like this one.',
      'If you feel like sharing the story, I am always ready to celebrate with you.',
    ],
  },
  {
    id: 'missing',
    label: 'Quiet & sentimental',
    color: '#C79FB0',
    intro: 'Gentle company for a quiet evening.',
    messages: [
      'It is okay to feel soft and nostalgic sometimes — it just means things matter to you.',
      'Thank you for being someone I feel grateful to know in this huge world.',
      'Sending you one calm, unhurried thought from my side of the screen.',
    ],
  },
];

export const COMFORT_BOX_NOTES = [
  'You are not too much, and you are never hard to appreciate.',
  'Take pride in the quiet strength you show every single week.',
  'Your feelings deserve space, patience, and honest listening.',
  'Bad days are chapters, never the whole book.',
];

export const MYSTERY_ENVELOPES = [
  {
    id: 'env-1',
    label: 'Envelope I',
    title: 'A Quiet Reminder',
    note: 'You do not owe anyone constant energy. Being yourself is already more than enough.',
  },
  {
    id: 'env-2',
    label: 'Envelope II',
    title: 'Honest Confession',
    note: 'Whenever I think of building something special, you are effortlessly the person I want to share it with.',
  },
  {
    id: 'env-3',
    label: 'Envelope III',
    title: 'One Small Promise',
    note: 'I will keep listening, keep learning, and never treat your kindness like something guaranteed.',
  },
  {
    id: 'env-4',
    label: 'Envelope IV',
    title: 'Future Postcard',
    note: 'Someday soon I want us laughing over a real table instead of typing through screens.',
  },
];

export const INTERROGATE_SUGGESTIONS = [
  'Why do you love me this much?',
  "What's your favourite thing about me?",
  'What was your first impression of me?',
  "What's one memory you never want to forget?",
  'What do you want us to experience together?',
  "What is something you've never told me?",
  'What makes you feel lucky to have me?',
  "What's one thing you want me to understand about you?",
];

export const DREAM_DATE_OPTIONS = {
  location: ['Candlelit Rooftop', 'Rainy Corner Café', 'Botanical Conservatory', 'Quiet Lakeside Walk'],
  weather: ['Clear Starry Sky', 'Gentle Evening Rain', 'Crisp Autumn Breeze', 'Warm Golden Sunset'],
  timeOfDay: ['Golden Hour', 'Blue Twilight', 'Late Midnight', 'Slow Sunday Afternoon'],
  food: ['Wood-Fired Pasta & Gelato', 'Warm Soup & Artisan Bread', 'Shared Desserts & Coffee', 'Street Food & Hot Tea'],
  music: ['Soft Felt Piano', 'Acoustic Indie Vinyl', 'Classic Romance Soundtrack', 'Just Rain & Our Voices'],
  activity: ['Long Unhurried Talk', 'Stargazing With Blankets', 'Night City Walk', 'Photo Booth & Ice Cream'],
  mood: ['Intimate & Cinematic', 'Playful & Laughing', 'Calm & Cozy', 'Slightly Dramatic Movie Scene'],
};

export const DEFAULT_DREAM_DATE: DreamDateChoices = {
  location: 'Candlelit Rooftop',
  weather: 'Clear Starry Sky',
  timeOfDay: 'Blue Twilight',
  food: 'Wood-Fired Pasta & Gelato',
  music: 'Soft Felt Piano',
  activity: 'Long Unhurried Talk',
  mood: 'Intimate & Cinematic',
};

export const SECRET_SURPRISES: SecretSurprise[] = [
  {
    id: 'sec-prologue',
    locationLabel: 'Prologue',
    title: 'Secret Note I',
    message: "Psst. You're still my favourite person.",
  },
  {
    id: 'sec-museum',
    locationLabel: 'Museum Wing',
    title: 'Secret Note II',
    message: 'I hope you know how incredibly special you are.',
  },
  {
    id: 'sec-achaaa',
    locationLabel: 'Achaaa Chronicles',
    title: 'Secret Note III',
    message: "If you're reading this, here's another unnecessary reminder that I adore you.",
  },
  {
    id: 'sec-kiss',
    locationLabel: 'Kiss Department',
    title: 'Secret Note IV',
    message: 'You make even my ordinary days feel special.',
  },
  {
    id: 'sec-scrapbook',
    locationLabel: 'Scrapbook',
    title: 'Hidden Compliment',
    message: 'Of all the people I could have met online, getting to know you still feels like the rarest bit of luck.',
  },
  {
    id: 'sec-sanctuary',
    locationLabel: 'Personal Space',
    title: 'Personal Confession',
    message: 'I built twelve whole extra rooms partly because I just never wanted you to run out of reasons to smile.',
  },
  {
    id: 'sec-date',
    locationLabel: 'Dream Date',
    title: 'Post-Credit Hint',
    message: 'No matter which poster you created, my favourite part is still sitting across from you.',
  },
];

export const FINAL_CONFESSION_PARAGRAPHS = [
  'Princess,',
  "I don't think you realise how much you've changed my little world.",
  "It's funny how something as unexpected as Discord could lead me to someone who would eventually become such an important part of my life.",
  'I still think about the day we met, and especially the moment we confessed what we felt.',
  "That moment genuinely felt like a scene from a movie. The kind where everything feels unreal, the happiness is impossible to explain, and there's an entire filmy soundtrack playing in your head.",
  "And then there's you.",
  "The girl who can make me lose my so-called sigmaness with one little 'achaaa'.",
  "The girl whose scolding I sometimes deliberately invite because, honestly, I love hearing you.",
  "The girl who made me realise that being someone's little baby is actually a privilege.",
  'The girl whose opinion matters to me more than the noise of the entire world.',
  "You've supported me, stayed beside me through difficult moments, and become someone I genuinely feel lucky to have in my life.",
  'I love your kindness, your personality, your little habits, your beautiful heart, and all those tiny things that make you exactly who you are.',
  "I don't want to promise a perfect story. I want us to keep creating a beautiful one, with patience, laughter, understanding, honesty and countless little memories.",
  "And if there's one thing I hope you never forget, it's that you are deeply appreciated.",
  'You deserve to feel special, not just through grand gestures, but through the smallest ordinary moments too.',
  'And now, Princess, I have one last question.',
];
