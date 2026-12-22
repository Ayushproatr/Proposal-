import { useMemo, useState } from 'react';
import {
  Coffee,
  Moon,
  Umbrella,
  Music,
  Sparkles,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { STORY_IMAGES } from '../data/defaultStory';
import type { KeepsakePair, StoryConfig } from '../types/story';
import { buildShuffledMemoryDeck } from '../utils/proposalLogic';
import { KeyUnlockBanner } from './KeyUnlockBanner';
import { SafeImage } from './SafeImage';

interface ChapterThreeProps {
  story: StoryConfig;
  alreadyUnlocked: boolean;
  onUnlock: () => void;
  onContinue: () => void;
}

function MotifIcon({ motif }: { motif: KeepsakePair['motif'] }) {
  const cls = 'w-5 h-5 text-[#D9B675]';
  switch (motif) {
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'moon':
      return <Moon className={cls} aria-hidden="true" />;
    case 'umbrella':
      return <Umbrella className={cls} aria-hidden="true" />;
    case 'music':
      return <Music className={cls} aria-hidden="true" />;
    case 'spark':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function ChapterThreeMemory({
  story,
  alreadyUnlocked,
  onUnlock,
  onContinue,
}: ChapterThreeProps) {
  const deck = useMemo(
    () => buildShuffledMemoryDeck(story.keepsakePairs, 2026),
    [story.keepsakePairs],
  );

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>(
    alreadyUnlocked ? story.keepsakePairs.map((p) => p.id) : [],
  );
  const [lastRevealedNote, setLastRevealedNote] = useState<{
    title: string;
    note: string;
  } | null>(
    alreadyUnlocked
      ? {
          title: story.keepsakePairs[0].title,
          note: story.keepsakePairs[0].note,
        }
      : null,
  );
  const [moves, setMoves] = useState(0);
  const [lockedInput, setLockedInput] = useState(false);

  const allMatched = matchedPairIds.length === story.keepsakePairs.length;

  const handleCardClick = (uid: string, pairId: string) => {
    if (
      lockedInput ||
      allMatched ||
      flippedUids.includes(uid) ||
      matchedPairIds.includes(pairId)
    ) {
      return;
    }

    const nextFlipped = [...flippedUids, uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = deck.find((c) => c.uid === nextFlipped[0]);
      if (firstCard && firstCard.pairId === pairId) {
        const nextMatched = [...matchedPairIds, pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);

        const pairMeta = story.keepsakePairs.find((p) => p.id === pairId);
        if (pairMeta) {
          setLastRevealedNote({ title: pairMeta.title, note: pairMeta.note });
        }

        if (nextMatched.length === story.keepsakePairs.length) {
          onUnlock();
        }
      } else {
        setLockedInput(true);
        window.setTimeout(() => {
          setFlippedUids([]);
          setLockedInput(false);
        }, 720);
      }
    }
  };

  const handleRestart = () => {
    if (allMatched) return;
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setLastRevealedNote(null);
  };

  return (
    <section
      data-testid="screen-chapter-3"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left story + twilight walk frame */}
        <div className="lg:col-span-5">
          <p className="text-xs tracking-wide text-[#D9B675] tabular-nums mb-3">
            Chapter 03 · The Third Lock
          </p>
          <h2
            className="font-display text-[#F4EFEA] font-normal leading-tight mb-4"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
              textWrap: 'balance',
            }}
          >
            {story.chapterThreeTitle}
          </h2>
          <p className="text-base text-[#F4EFEA]/75 leading-relaxed mb-6">
            {story.chapterThreeStory}
          </p>

          <div className="relative rounded-xl overflow-hidden border border-[#322937] aspect-[4/3] mb-5">
            <SafeImage
              src={STORY_IMAGES.chapter3}
              alt="Quiet cobblestone European street glowing with warm streetlamps after rain"
              className="w-full h-full object-cover"
              fallbackLabel="Scattered Keepsakes"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-[#F4EFEA]/65 tabular-nums border-t border-[#322937] pt-4">
            <span>
              {matchedPairIds.length} of {story.keepsakePairs.length} pairs found
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {moves} {moves === 1 ? 'turn' : 'turns'}
            </span>
            {!allMatched && (
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1 hover:text-[#E9CE99] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Shuffle</span>
              </button>
            )}
          </div>

          {lastRevealedNote && (
            <div
              aria-live="polite"
              className="mt-5 p-4 rounded-lg bg-[#18141B] border border-[#D9B675]/30"
            >
              <p className="text-xs text-[#D9B675] mb-1">
                {lastRevealedNote.title}
              </p>
              <p className="font-display italic text-lg text-[#F4EFEA]/90 leading-snug">
                “{lastRevealedNote.note}”
              </p>
            </div>
          )}
        </div>

        {/* Right 4x3 keepsake match grid */}
        <div className="lg:col-span-7">
          <div
            data-testid="keepsake-grid"
            className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4"
          >
            {deck.map((card, idx) => {
              const isMatched = matchedPairIds.includes(card.pairId);
              const isFlipped = isMatched || flippedUids.includes(card.uid);

              return (
                <button
                  key={card.uid}
                  type="button"
                  data-pair={card.pairId}
                  onClick={() => handleCardClick(card.uid, card.pairId)}
                  disabled={isMatched}
                  aria-label={
                    isFlipped
                      ? `Keepsake card: ${card.title}`
                      : `Hidden keepsake card ${idx + 1}`
                  }
                  className="card-perspective aspect-[3/4] w-full cursor-pointer disabled:cursor-default"
                >
                  <div
                    className={`card-inner relative w-full h-full ${
                      isFlipped ? 'is-flipped' : ''
                    }`}
                  >
                    {/* Front (velvet back of card) */}
                    <div className="card-face absolute inset-0 rounded-lg bg-[#18141B] border border-[#322937] hover:border-[#D9B675]/55 transition-colors flex flex-col items-center justify-center p-2">
                      <span className="font-display italic text-2xl text-[#D9B675]/60">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="mt-2 h-[1px] w-6 bg-[#D9B675]/35" />
                    </div>

                    {/* Back (revealed keepsake) */}
                    <div
                      className={`card-face card-face-back absolute inset-0 rounded-lg border flex flex-col items-center justify-center text-center p-2.5 ${
                        isMatched
                          ? 'bg-[#211B24] border-[#D9B675]/65'
                          : 'bg-[#1D1722] border-[#E9CE99]/50'
                      }`}
                    >
                      <MotifIcon motif={card.motif} />
                      <span className="font-display text-sm sm:text-base text-[#F4EFEA] leading-tight mt-2.5">
                        {card.title}
                      </span>
                      <span className="text-[11px] text-[#F4EFEA]/55 mt-0.5 leading-tight">
                        {card.subtitle}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {allMatched && (
        <KeyUnlockBanner
          keyNumber={3}
          keyWord={story.keyWords[2]}
          message="Six small moments, and every single one still makes me grateful I met you."
          nextLabel="Continue to Compatibility Quiz"
          onContinue={onContinue}
        />
      )}
    </section>
  );
}
