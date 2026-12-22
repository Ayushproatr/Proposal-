import { useEffect, useRef, useState } from 'react';
import { Lightbulb, ChevronUp, ChevronDown, LockKeyholeOpen } from 'lucide-react';
import { STORY_IMAGES } from '../data/defaultStory';
import type { StoryConfig } from '../types/story';
import { checkCombinationCode } from '../utils/proposalLogic';
import { KeyUnlockBanner } from './KeyUnlockBanner';
import { SafeImage } from './SafeImage';

interface ChapterFiveProps {
  story: StoryConfig;
  alreadyUnlocked: boolean;
  onUnlock: () => void;
  onContinue: () => void;
}

export function ChapterFiveVault({
  story,
  alreadyUnlocked,
  onUnlock,
  onContinue,
}: ChapterFiveProps) {
  const [digits, setDigits] = useState<string[]>(() =>
    alreadyUnlocked ? story.secretCode.padEnd(4, '0').slice(0, 4).split('') : ['0', '0', '0', '0'],
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [unlocked, setUnlocked] = useState(alreadyUnlocked);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    setUnlocked(alreadyUnlocked);
    if (alreadyUnlocked) {
      setDigits(story.secretCode.padEnd(4, '0').slice(0, 4).split(''));
    }
  }, [alreadyUnlocked, story.secretCode]);

  const nudgeDigit = (index: number, delta: number) => {
    if (unlocked) return;
    setDigits((prev) => {
      const next = [...prev];
      const current = Number.parseInt(next[index], 10) || 0;
      next[index] = String((current + delta + 10) % 10);
      return next;
    });
    setFeedback(null);
  };

  const handleDigitInput = (index: number, raw: string) => {
    if (unlocked) return;
    const onlyDigits = raw.replace(/\D/g, '');
    if (!onlyDigits) return;
    const char = onlyDigits[onlyDigits.length - 1];
    setDigits((prev) => {
      const next = [...prev];
      next[index] = char;
      return next;
    });
    setFeedback(null);
    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
      inputRefs.current[index + 1]?.select();
    }
  };

  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (unlocked) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      nudgeDigit(index, 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      nudgeDigit(index, -1);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '0';
        return next;
      });
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        inputRefs.current[index - 1]?.select();
      }
      setFeedback(null);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleTryUnlock();
    }
  };

  const handleTryUnlock = () => {
    if (unlocked) return;
    const code = digits.join('');
    const res = checkCombinationCode(code, story.secretCode);
    if (res.unlocked) {
      setUnlocked(true);
      setFeedback('The brass lock turns open softly.');
      onUnlock();
    } else {
      setFeedback(
        `${res.exactMatches} of 4 digits are in the exact right place. Try the clues or show the hint below.`,
      );
    }
  };

  return (
    <section
      data-testid="screen-chapter-5"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left lantern gate visual */}
        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#322937] min-h-[300px]">
          <SafeImage
            src={STORY_IMAGES.finale}
            alt="Secluded garden archway draped in warm golden string lights and roses at midnight"
            className="w-full h-full object-cover"
            fallbackLabel="The Final Gate"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,12,15,0.22) 0%, rgba(14,12,15,0.82) 100%)',
            }}
          />
          <div className="absolute bottom-0 inset-x-0 p-6">
            <p className="text-xs text-[#E9CE99] mb-2">
              Keys gathered so far
            </p>
            <p className="font-display italic text-xl text-[#F4EFEA] flex flex-wrap items-center gap-x-2">
              {story.keyWords.slice(0, unlocked ? 5 : 4).map((word, idx) => (
                <span key={idx} className="inline-flex items-center gap-2">
                  <span>{word}</span>
                  {idx < (unlocked ? 4 : 3) && (
                    <span className="text-[#D9B675]/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Right tactile combination dial */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs tracking-wide text-[#D9B675] tabular-nums mb-3">
            Chapter 14 · The Final Lock
          </p>
          <h2
            className="font-display text-[#F4EFEA] font-normal leading-tight mb-4"
            style={{
              fontSize: 'clamp(2.05rem, 3.9vw, 3.2rem)',
              textWrap: 'balance',
            }}
          >
            {story.chapterFiveTitle}
          </h2>
          <p className="text-base text-[#F4EFEA]/75 leading-relaxed mb-7">
            {story.chapterFiveStory}
          </p>

          {/* Clues list */}
          <ol className="space-y-3 border-t border-b border-[#322937] py-6 mb-8">
            {story.secretCodeClues.map((clue, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#F4EFEA]/85 leading-relaxed"
              >
                <span className="text-xs text-[#D9B675] tabular-nums pt-0.5 shrink-0 font-medium">
                  0{idx + 1}.
                </span>
                <span>{clue}</span>
              </li>
            ))}
          </ol>

          {/* 4-digit brass & obsidian dial (supports both arrows and direct typing) */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 mb-6">
            {digits.map((digit, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center rounded-xl border p-2 transition-colors ${
                  unlocked
                    ? 'bg-[#211B24] border-[#D9B675]'
                    : 'bg-[#18141B] border-[#322937]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => nudgeDigit(idx, 1)}
                  disabled={unlocked}
                  aria-label={`Increase digit ${idx + 1}`}
                  className="p-2 text-[#F4EFEA]/65 hover:text-[#E9CE99] transition-colors cursor-pointer disabled:opacity-30"
                >
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                </button>
                <input
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  disabled={unlocked}
                  value={digit}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => handleDigitInput(idx, e.target.value)}
                  onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                  data-testid={`dial-digit-${idx}`}
                  aria-label={`Lock digit ${idx + 1}`}
                  className="font-display text-4xl sm:text-5xl text-[#F4EFEA] tabular-nums w-12 text-center leading-none py-1 bg-transparent border-0 focus:outline-none focus:ring-1 focus:ring-[#D9B675]/60 rounded"
                />
                <button
                  type="button"
                  onClick={() => nudgeDigit(idx, -1)}
                  disabled={unlocked}
                  aria-label={`Decrease digit ${idx + 1}`}
                  className="p-2 text-[#F4EFEA]/65 hover:text-[#E9CE99] transition-colors cursor-pointer disabled:opacity-30"
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {!unlocked && (
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleTryUnlock}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
              >
                <LockKeyholeOpen className="w-4 h-4" aria-hidden="true" />
                <span>Unlock the Gate</span>
              </button>

              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs text-[#F4EFEA]/65 hover:text-[#E9CE99] transition-colors cursor-pointer min-h-[44px]"
              >
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
              </button>
            </div>
          )}

          {feedback && (
            <p
              aria-live="polite"
              className={`mt-4 text-sm ${
                unlocked ? 'text-[#E9CE99]' : 'text-[#E9A3B0]'
              }`}
            >
              {feedback}
            </p>
          )}

          {showHint && !unlocked && (
            <div
              aria-live="polite"
              className="mt-4 p-4 rounded-lg bg-[#18141B] border border-[#D9B675]/40 text-sm text-[#E9CE99] leading-relaxed"
            >
              <span className="font-medium text-[#D9B675]">Hint: </span>
              {story.secretCodeHint}
            </div>
          )}
        </div>
      </div>

      {unlocked && (
        <KeyUnlockBanner
          keyNumber={5}
          keyWord={story.keyWords[4]}
          message="All five keys are in your hands. Step through the archway — I have one question left."
          nextLabel="Step Through to the Question"
          onContinue={onContinue}
        />
      )}
    </section>
  );
}
