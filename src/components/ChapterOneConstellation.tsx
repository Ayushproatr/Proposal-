import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import {
  CONSTELLATION_SEQUENCE,
  CONSTELLATION_STARS,
  STORY_IMAGES,
} from '../data/defaultStory';
import type { StoryConfig } from '../types/story';
import { checkStarSequenceStep } from '../utils/proposalLogic';
import { KeyUnlockBanner } from './KeyUnlockBanner';
import { SafeImage } from './SafeImage';

interface ChapterOneProps {
  story: StoryConfig;
  alreadyUnlocked: boolean;
  onUnlock: () => void;
  onContinue: () => void;
}

export function ChapterOneConstellation({
  story,
  alreadyUnlocked,
  onUnlock,
  onContinue,
}: ChapterOneProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    alreadyUnlocked ? [...CONSTELLATION_SEQUENCE] : [],
  );
  const [feedback, setFeedback] = useState<string>(
    alreadyUnlocked
      ? 'The constellation remembers the path you drew.'
      : 'Begin by touching the star marked Spark.',
  );
  const [showOrderHint, setShowOrderHint] = useState(false);
  const [isErrorPulse, setIsErrorPulse] = useState(false);
  const [completed, setCompleted] = useState(alreadyUnlocked);

  const handleStarClick = (starId: string, clueWord: string) => {
    if (completed) return;

    const outcome = checkStarSequenceStep(
      selectedIds,
      CONSTELLATION_SEQUENCE,
      starId,
    );

    if (outcome === 'already-selected') {
      return;
    }

    if (outcome === 'wrong') {
      setIsErrorPulse(true);
      setFeedback(
        `Not “${clueWord}” just yet — start fresh from the beginning and follow the clue softly.`,
      );
      setSelectedIds([]);
      window.setTimeout(() => setIsErrorPulse(false), 500);
      return;
    }

    const next = [...selectedIds, starId];
    setSelectedIds(next);

    if (outcome === 'complete') {
      setCompleted(true);
      setFeedback('Every star aligned in the exact order my heart remembers.');
      onUnlock();
    } else {
      const nextIndex = next.length;
      const nextStar = CONSTELLATION_STARS.find(
        (s) => s.id === CONSTELLATION_SEQUENCE[nextIndex],
      );
      setFeedback(
        `Connected “${clueWord}”. ${nextStar ? `Next, look for “${nextStar.clueWord}”.` : ''}`,
      );
    }
  };

  const handleReset = () => {
    if (completed) return;
    setSelectedIds([]);
    setFeedback('Cleared the sky. Begin again with Spark.');
  };

  // Compute SVG polyline points between selected stars
  const selectedCoords = selectedIds
    .map((id) => CONSTELLATION_STARS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section
      data-testid="screen-chapter-1"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-16 animate-fade-up"
    >
      {/* Balanced compact editorial header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-6">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-wide text-[#D9B675] tabular-nums mb-2">
            Chapter 01 · The First Lock
          </p>
          <h2
            className="font-display text-[#F4EFEA] font-normal leading-[1.08]"
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 2.95rem)',
              textWrap: 'balance',
            }}
          >
            {story.chapterOneTitle}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-[15px] text-[#F4EFEA]/75 leading-relaxed mb-2">
            {story.chapterOneStory}
          </p>
          <p
            className="font-display italic text-lg text-[#E9CE99]/95 leading-snug"
            style={{ textWrap: 'balance' }}
          >
            {story.chapterOneClue}
          </p>
        </div>
      </div>

      {/* Interactive night-sky canvas */}
      <div
        className={`relative w-full aspect-[16/10] sm:aspect-[16/8.2] rounded-xl overflow-hidden border transition-colors ${
          isErrorPulse
            ? 'border-[#B84A5E]/80'
            : completed
              ? 'border-[#D9B675]/60'
              : 'border-[#322937]'
        }`}
      >
        <SafeImage
          src={STORY_IMAGES.chapter1}
          alt="Midnight sky filled with stars over a tranquil mountain lake"
          className="w-full h-full object-cover"
          fallbackLabel="Starlight Sky"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,12,15,0.28) 0%, rgba(14,12,15,0.18) 55%, rgba(14,12,15,0.68) 100%)',
          }}
        />

        {/* SVG golden constellation lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {selectedCoords.length > 1 && (
            <polyline
              fill="none"
              stroke="#E9CE99"
              strokeWidth="0.35"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.92"
              points={selectedCoords.map((s) => `${s.x},${s.y}`).join(' ')}
            />
          )}
        </svg>

        {/* Accessible star nodes */}
        {CONSTELLATION_STARS.map((star) => {
          const orderIndex = selectedIds.indexOf(star.id);
          const isSelected = orderIndex !== -1;
          const sequenceHintIndex = CONSTELLATION_SEQUENCE.indexOf(star.id);
          const showNumber = showOrderHint && sequenceHintIndex !== -1;

          return (
            <button
              key={star.id}
              type="button"
              onClick={() => handleStarClick(star.id, star.clueWord)}
              disabled={completed}
              aria-label={`Star: ${star.clueWord}${isSelected ? ` (selected ${orderIndex + 1})` : ''}`}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="group absolute flex flex-col items-center gap-1.5 min-w-[44px] min-h-[44px] justify-center cursor-pointer disabled:cursor-default focus-visible:rounded-full"
            >
              <span
                className={`relative flex items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-125 ${
                  isSelected
                    ? 'w-7 h-7 bg-[#E9CE99] text-[#141013] shadow-[0_0_24px_rgba(233,206,153,0.75)]'
                    : 'w-4 h-4 bg-[#F4EFEA]/90 shadow-[0_0_14px_rgba(244,239,234,0.65)]'
                }`}
              >
                {isSelected ? (
                  <span className="text-[11px] font-semibold tabular-nums">
                    {orderIndex + 1}
                  </span>
                ) : showNumber ? (
                  <span className="w-6 h-6 -m-1 rounded-full bg-[#18141B]/90 border border-[#D9B675]/70 text-[#E9CE99] text-[10px] font-medium flex items-center justify-center tabular-nums">
                    {sequenceHintIndex + 1}
                  </span>
                ) : null}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-xs whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#0E0C0F]/85 text-[#E9CE99] border border-[#D9B675]/50'
                    : 'bg-[#0E0C0F]/72 text-[#F4EFEA]/90 group-hover:text-[#E9CE99]'
                }`}
              >
                {star.clueWord}
              </span>
            </button>
          );
        })}

        {/* Quiet feedback bar along bottom of frame */}
        <div className="absolute bottom-0 inset-x-0 px-4 sm:px-6 py-3.5 bg-[#0E0C0F]/78 backdrop-blur-sm border-t border-[#F4EFEA]/10 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#F4EFEA]/90" aria-live="polite">
            {feedback}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-[#D9B675] tabular-nums">
              {selectedIds.length} / {CONSTELLATION_SEQUENCE.length} stars
            </span>
            {!completed && (
              <>
                <button
                  type="button"
                  onClick={() => setShowOrderHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#F4EFEA]/75 hover:text-[#E9CE99] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showOrderHint ? 'Hide Hint' : 'Hint'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs text-[#F4EFEA]/75 hover:text-[#F4EFEA] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {completed && (
        <KeyUnlockBanner
          keyNumber={1}
          keyWord={story.keyWords[0]}
          message="Even the night sky knew where we were headed. Ready for the second lock?"
          nextLabel="Continue to Chapter 2"
          onContinue={onContinue}
        />
      )}
    </section>
  );
}
