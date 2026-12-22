import { useEffect, useState } from 'react';
import { DEFAULT_STORY } from './data/defaultStory';
import { DEFAULT_DREAM_DATE } from './data/ownerConfig';
import type {
  CompatibilityAnswer,
  ComplimentItem,
  DreamDateChoices,
  ExtendedStageId,
  PrincessState,
} from './types/princess';
import type { ProgressState, StageId, StoryConfig } from './types/story';
import { ambientAudio } from './utils/ambientAudio';
import { decodeStoryConfig, migrateLegacyLockConfig } from './utils/proposalLogic';
import { recordSecretDiscovery } from './utils/princessLogic';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { TopBar } from './components/TopBar';
import { ChapterAtlasDrawer } from './components/ChapterAtlasDrawer';
import { PrologueScreen } from './components/PrologueScreen';
import { ChapterOneConstellation } from './components/ChapterOneConstellation';
import { ChapterTwoQuiz } from './components/ChapterTwoQuiz';
import { ChapterThreeMemory } from './components/ChapterThreeMemory';
import { ChapterFourLetter } from './components/ChapterFourLetter';
import { ChapterFiveVault } from './components/ChapterFiveVault';
import { CompatibilityChapter } from './components/CompatibilityChapter';
import { OfficialReportChapter } from './components/OfficialReportChapter';
import { PrincessMuseumChapter } from './components/PrincessMuseumChapter';
import { AchaaaChroniclesChapter } from './components/AchaaaChroniclesChapter';
import { KissDepartmentChapter } from './components/KissDepartmentChapter';
import { ScrapbookUniverseChapter } from './components/ScrapbookUniverseChapter';
import { SanctuaryChapter } from './components/SanctuaryChapter';
import { InterrogateChapter } from './components/InterrogateChapter';
import { DreamDateChapter } from './components/DreamDateChapter';
import { FinaleProposal } from './components/FinaleProposal';
import { EpilogueMemoryScreen } from './components/EpilogueMemoryScreen';
import { PersonalizeDrawer } from './components/PersonalizeDrawer';

const STORY_STORAGE_KEY = 'before_i_ask_story_v1';
const PROGRESS_STORAGE_KEY = 'before_i_ask_progress_v1';
const PRINCESS_STORAGE_KEY = 'princess_experience_state_v1';

const INITIAL_PROGRESS: ProgressState = {
  unlockedStages: ['prologue', 'chapter-1'],
  collectedKeys: [],
  herReply: '',
  saidYesAt: null,
};

const INITIAL_PRINCESS_STATE: PrincessState = {
  compatibilityAnswers: {},
  discoveredSecrets: [],
  visitedChapters: ['prologue'],
  achaaaCount: 0,
  kissRequestCount: 0,
  kissDeliveryStage: 0,
  customCompliments: [],
  scrapbookEdits: {},
  savedQuestions: [],
  dreamDate: DEFAULT_DREAM_DATE,
  finalAlternativeNote: '',
  reopenedEnvelope: false,
};

function loadInitialStory(): StoryConfig {
  if (typeof window === 'undefined') return DEFAULT_STORY;
  const hash = window.location.hash;
  if (hash.startsWith('#story=')) {
    const decoded = decodeStoryConfig(hash.slice('#story='.length));
    if (decoded) return migrateLegacyLockConfig(decoded);
  }
  try {
    const saved = window.localStorage.getItem(STORY_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as StoryConfig;
      if (parsed && typeof parsed.herName === 'string') {
        return migrateLegacyLockConfig({ ...DEFAULT_STORY, ...parsed });
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_STORY;
}

function loadInitialProgress(): ProgressState {
  if (typeof window === 'undefined') return INITIAL_PROGRESS;
  try {
    const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as ProgressState;
      if (parsed && Array.isArray(parsed.unlockedStages)) {
        return {
          ...INITIAL_PROGRESS,
          ...parsed,
          unlockedStages: Array.from(
            new Set<StageId>(['prologue', 'chapter-1', ...parsed.unlockedStages]),
          ),
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_PROGRESS;
}

function loadInitialPrincessState(): PrincessState {
  if (typeof window === 'undefined') return INITIAL_PRINCESS_STATE;
  try {
    const saved = window.localStorage.getItem(PRINCESS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<PrincessState>;
      return {
        ...INITIAL_PRINCESS_STATE,
        ...parsed,
        dreamDate: {
          ...DEFAULT_DREAM_DATE,
          ...(parsed.dreamDate ?? {}),
        },
      };
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_PRINCESS_STATE;
}

export default function App() {
  const [story, setStory] = useState<StoryConfig>(loadInitialStory);
  const [progress, setProgress] = useState<ProgressState>(loadInitialProgress);
  const [princess, setPrincess] = useState<PrincessState>(loadInitialPrincessState);
  const [stage, setStage] = useState<ExtendedStageId>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'chapter-1';
      }
    }
    return 'prologue';
  });
  const [audioOn, setAudioOn] = useState(false);
  const [atlasOpen, setAtlasOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.body.dataset.state = stage;
  }, [stage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORY_STORAGE_KEY, JSON.stringify(story));
    } catch {
      // ignore quota
    }
  }, [story]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRINCESS_STORAGE_KEY, JSON.stringify(princess));
    } catch {
      // ignore quota
    }
  }, [princess]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#story=')) {
        const decoded = decodeStoryConfig(hash.slice('#story='.length));
        if (decoded) {
          setStory(migrateLegacyLockConfig(decoded));
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      ambientAudio.stop();
    };
  }, []);

  const flashToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const finaleUnlocked =
    progress.unlockedStages.includes('finale') ||
    progress.collectedKeys.includes(4);

  const navigateTo = (target: ExtendedStageId) => {
    if ((target === 'finale' || target === 'epilogue') && !finaleUnlocked) {
      flashToast('The final curtain is still sealed — unlock the Final Lock in Chapter 14 first.');
      return;
    }

    const revisiting =
      target !== 'prologue' && princess.visitedChapters.includes(target);

    setStage(target);
    setPrincess((prev) => ({
      ...prev,
      visitedChapters: prev.visitedChapters.includes(target)
        ? prev.visitedChapters
        : [...prev.visitedChapters, target],
    }));

    if (revisiting && (target === 'chapter-1' || target === 'chapter-2' || target === 'chapter-3' || target === 'chapter-4')) {
      flashToast('Welcome back — still one of my favourite chapters to share with you.');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unlockKey = (keyIndex: number, nextStage: StageId) => {
    ambientAudio.playChime();
    setProgress((prev) => ({
      ...prev,
      collectedKeys: Array.from(new Set([...prev.collectedKeys, keyIndex])).sort(
        (a, b) => a - b,
      ),
      unlockedStages: Array.from(new Set<StageId>([...prev.unlockedStages, nextStage])),
    }));
  };

  const handleToggleAudio = () => {
    setAudioOn(ambientAudio.toggle());
  };

  const handleDiscoverSecret = (id: string) => {
    ambientAudio.playChime();
    setPrincess((prev) => ({
      ...prev,
      discoveredSecrets: recordSecretDiscovery(prev.discoveredSecrets, id),
    }));
  };

  const handleUpdateCompatAnswer = (
    questionId: string,
    answer: CompatibilityAnswer,
  ) => {
    setPrincess((prev) => ({
      ...prev,
      compatibilityAnswers: {
        ...prev.compatibilityAnswers,
        [questionId]: answer,
      },
    }));
  };

  const handleAddCompliment = (item: ComplimentItem) => {
    setPrincess((prev) => ({
      ...prev,
      customCompliments: [...prev.customCompliments, item],
    }));
  };

  const handleUpdateScrapbookEntry = (
    id: string,
    patch: { date?: string; location?: string; note?: string },
  ) => {
    setPrincess((prev) => ({
      ...prev,
      scrapbookEdits: {
        ...prev.scrapbookEdits,
        [id]: { ...(prev.scrapbookEdits[id] ?? {}), ...patch },
      },
    }));
  };

  const handleSaveQuestion = (text: string, fromSuggested: boolean) => {
    setPrincess((prev) => {
      if (prev.savedQuestions.some((q) => q.text === text)) return prev;
      return {
        ...prev,
        savedQuestions: [
          ...prev.savedQuestions,
          {
            id: `q-${Date.now()}`,
            text,
            createdAt: new Date().toISOString(),
            fromSuggested,
          },
        ],
      };
    });
  };

  const handleChangeDreamDate = (next: DreamDateChoices) => {
    setPrincess((prev) => ({ ...prev, dreamDate: next }));
  };

  const handleAcceptProposal = () => {
    ambientAudio.playCelebrationChord();
    setProgress((prev) => ({
      ...prev,
      saidYesAt: new Date().toISOString(),
      unlockedStages: Array.from(
        new Set<StageId>([...prev.unlockedStages, 'finale', 'celebration']),
      ),
    }));
  };

  const handleResetProgress = () => {
    setProgress(INITIAL_PROGRESS);
    setPrincess(INITIAL_PRINCESS_STATE);
    setStage('prologue');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToStage = (target: StageId) => {
    setProgress((prev) => ({
      ...prev,
      unlockedStages: Array.from(new Set<StageId>([...prev.unlockedStages, target])),
    }));
    setStage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unlockedForAtlas: ExtendedStageId[] = [
    ...progress.unlockedStages,
    'compatibility',
    'report',
    'museum',
    'achaaa',
    'kiss-dept',
    'scrapbook',
    'sanctuary',
    'interrogate',
    'dream-date',
    ...(finaleUnlocked ? (['finale', 'epilogue'] as ExtendedStageId[]) : []),
  ];

  const hasProgress =
    progress.collectedKeys.length > 0 || princess.visitedChapters.length > 1;

  return (
    <div className="min-h-screen bg-[#0E0C0F] text-[#F4EFEA] relative">
      <AmbientBackdrop />

      <TopBar
        currentStage={stage}
        finaleUnlocked={finaleUnlocked}
        onNavigate={navigateTo}
        onLockedAttempt={(label) =>
          flashToast(`${label} is still sealed — unlock the earlier locks first.`)
        }
        onOpenAtlas={() => setAtlasOpen(true)}
      />

      {toast && (
        <div
          role="alert"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#18141B]/95 border border-[#D9B675]/45 text-xs sm:text-sm text-[#E9CE99] shadow-lg max-w-[90vw] text-center"
        >
          {toast}
        </div>
      )}

      <main className="relative z-10">
        {stage === 'prologue' && (
          <PrologueScreen
            story={story}
            audioOn={audioOn}
            hasProgress={hasProgress}
            discoveredSecrets={princess.discoveredSecrets}
            onToggleAudio={handleToggleAudio}
            onDiscoverSecret={handleDiscoverSecret}
            onBegin={() => navigateTo('chapter-1')}
            onResume={() => setAtlasOpen(true)}
            onOpenAtlas={() => setAtlasOpen(true)}
          />
        )}

        {stage === 'chapter-1' && (
          <ChapterOneConstellation
            story={story}
            alreadyUnlocked={progress.collectedKeys.includes(0)}
            onUnlock={() => unlockKey(0, 'chapter-2')}
            onContinue={() => navigateTo('chapter-2')}
          />
        )}

        {stage === 'chapter-2' && (
          <ChapterTwoQuiz
            story={story}
            alreadyUnlocked={progress.collectedKeys.includes(1)}
            onUnlock={() => unlockKey(1, 'chapter-3')}
            onContinue={() => navigateTo('chapter-3')}
          />
        )}

        {stage === 'chapter-3' && (
          <ChapterThreeMemory
            story={story}
            alreadyUnlocked={progress.collectedKeys.includes(2)}
            onUnlock={() => unlockKey(2, 'chapter-4')}
            onContinue={() => navigateTo('compatibility')}
          />
        )}

        {stage === 'compatibility' && (
          <CompatibilityChapter
            answers={princess.compatibilityAnswers}
            onUpdateAnswer={handleUpdateCompatAnswer}
            onComplete={() => navigateTo('report')}
          />
        )}

        {stage === 'report' && (
          <OfficialReportChapter
            herName={story.herName}
            answers={princess.compatibilityAnswers}
            onEditAnswers={() => navigateTo('compatibility')}
            onContinue={() => navigateTo('museum')}
          />
        )}

        {stage === 'museum' && (
          <PrincessMuseumChapter
            hisName={story.hisName}
            discoveredSecrets={princess.discoveredSecrets}
            onDiscoverSecret={handleDiscoverSecret}
            onContinue={() => navigateTo('achaaa')}
          />
        )}

        {stage === 'achaaa' && (
          <AchaaaChroniclesChapter
            herName={story.herName}
            hisName={story.hisName}
            pressCount={princess.achaaaCount}
            discoveredSecrets={princess.discoveredSecrets}
            onPressAcha={() =>
              setPrincess((prev) => ({
                ...prev,
                achaaaCount: prev.achaaaCount + 1,
              }))
            }
            onReset={() => setPrincess((prev) => ({ ...prev, achaaaCount: 0 }))}
            onDiscoverSecret={handleDiscoverSecret}
            onContinue={() => navigateTo('kiss-dept')}
          />
        )}

        {stage === 'kiss-dept' && (
          <KissDepartmentChapter
            requestCount={princess.kissRequestCount}
            deliveryStage={princess.kissDeliveryStage}
            discoveredSecrets={princess.discoveredSecrets}
            onKissRequest={() =>
              setPrincess((prev) => ({
                ...prev,
                kissRequestCount: prev.kissRequestCount + 1,
              }))
            }
            onAdvanceDelivery={(nextStage) =>
              setPrincess((prev) => ({
                ...prev,
                kissDeliveryStage: nextStage,
              }))
            }
            onDiscoverSecret={handleDiscoverSecret}
            onContinue={() => navigateTo('scrapbook')}
          />
        )}

        {stage === 'scrapbook' && (
          <ScrapbookUniverseChapter
            customCompliments={princess.customCompliments}
            scrapbookEdits={princess.scrapbookEdits}
            discoveredSecrets={princess.discoveredSecrets}
            onAddCompliment={handleAddCompliment}
            onUpdateScrapbookEntry={handleUpdateScrapbookEntry}
            onDiscoverSecret={handleDiscoverSecret}
            onContinue={() => navigateTo('sanctuary')}
          />
        )}

        {stage === 'sanctuary' && (
          <SanctuaryChapter
            discoveredSecrets={princess.discoveredSecrets}
            onDiscoverSecret={handleDiscoverSecret}
            onContinue={() => navigateTo('interrogate')}
          />
        )}

        {stage === 'interrogate' && (
          <InterrogateChapter
            hisName={story.hisName}
            savedQuestions={princess.savedQuestions}
            onSaveQuestion={handleSaveQuestion}
            onContinue={() => navigateTo('dream-date')}
          />
        )}

        {stage === 'dream-date' && (
          <DreamDateChapter
            herName={story.herName}
            hisName={story.hisName}
            choices={princess.dreamDate}
            discoveredSecrets={princess.discoveredSecrets}
            onChangeChoices={handleChangeDreamDate}
            onDiscoverSecret={handleDiscoverSecret}
            onContinue={() => navigateTo('chapter-4')}
          />
        )}

        {stage === 'chapter-4' && (
          <ChapterFourLetter
            story={story}
            alreadyUnlocked={progress.collectedKeys.includes(3)}
            onUnlock={() => unlockKey(3, 'chapter-5')}
            onContinue={() => navigateTo('chapter-5')}
          />
        )}

        {stage === 'chapter-5' && (
          <ChapterFiveVault
            story={story}
            alreadyUnlocked={progress.collectedKeys.includes(4)}
            onUnlock={() => unlockKey(4, 'finale')}
            onContinue={() => navigateTo('finale')}
          />
        )}

        {stage === 'finale' && (
          <FinaleProposal
            story={story}
            dreamDate={princess.dreamDate}
            savedAlternativeNote={princess.finalAlternativeNote}
            onSaveAlternativeNote={(note) =>
              setPrincess((prev) => ({ ...prev, finalAlternativeNote: note }))
            }
            onAccept={handleAcceptProposal}
            onGoToEpilogue={() => navigateTo('epilogue')}
          />
        )}

        {stage === 'epilogue' && (
          <EpilogueMemoryScreen
            hisName={story.hisName}
            onRevisitUniverse={() => {
              setStage('prologue');
              setAtlasOpen(true);
            }}
          />
        )}
      </main>

      <ChapterAtlasDrawer
        open={atlasOpen}
        currentStage={stage}
        unlockedStages={unlockedForAtlas}
        visitedChapters={princess.visitedChapters}
        discoveredSecrets={princess.discoveredSecrets}
        collectedKeysCount={progress.collectedKeys.length}
        onClose={() => setAtlasOpen(false)}
        onNavigate={navigateTo}
        onOpenPersonalize={() => setDrawerOpen(true)}
        onLockedAttempt={(title) =>
          flashToast(`${title} stays sealed until you unlock Chapter 14.`)
        }
      />

      <PersonalizeDrawer
        open={drawerOpen}
        story={story}
        onClose={() => setDrawerOpen(false)}
        onSaveStory={setStory}
        onResetProgress={handleResetProgress}
        onJumpToStage={handleJumpToStage}
      />
    </div>
  );
}
