import { useState } from 'react';
import { LockOpen, RotateCcw } from 'lucide-react';
import { STORY_IMAGES } from '../data/defaultStory';
import type { StoryConfig } from '../types/story';
import { evaluateLetterBlanks } from '../utils/proposalLogic';
import { KeyUnlockBanner } from './KeyUnlockBanner';
import { SafeImage } from './SafeImage';

interface ChapterFourProps {
  story: StoryConfig;
  alreadyUnlocked: boolean;
  onUnlock: () => void;
  onContinue: () => void;
}

export function ChapterFourLetter({
  story,
  alreadyUnlocked,
  onUnlock,
  onContinue,
}: ChapterFourProps) {
  const [filled, setFilled] = useState<Record<string, string>>(() => {
    if (!alreadyUnlocked) return {};
    const pre: Record<string, string> = {};
    for (const blank of story.letterBlanks) {
      pre[blank.id] = blank.answer;
    }
    return pre;
  });
  const [feedback, setFeedback] = useState<string | null>(null);
  const [sealBroken, setSealBroken] = useState(alreadyUnlocked);

  const blankEval = evaluateLetterBlanks(filled, story.letterBlanks);
  const wordsRestored = blankEval.allCorrect;

  const usedWords = Object.values(filled);

  const handleSelectWord = (word: string) => {
    if (sealBroken) return;
    // Place word into the first empty blank
    const nextBlank = story.letterBlanks.find((b) => !filled[b.id]);
    if (!nextBlank) return;

    const updated = { ...filled, [nextBlank.id]: word };
    setFilled(updated);

    const check = evaluateLetterBlanks(updated, story.letterBlanks);
    if (check.missingCount === 0) {
      if (check.allCorrect) {
        setFeedback('Every missing word feels right. Break the wax seal below.');
      } else {
        setFeedback(
          'One or two words feel slightly out of place. Tap a filled blank to swap it.',
        );
      }
    } else {
      setFeedback(null);
    }
  };

  const handleClearBlank = (blankId: string) => {
    if (sealBroken) return;
    const updated = { ...filled };
    delete updated[blankId];
    setFilled(updated);
    setFeedback(null);
  };

  const handleBreakSeal = () => {
    if (!wordsRestored || sealBroken) return;
    setSealBroken(true);
    onUnlock();
  };

  return (
    <section
      data-testid="screen-chapter-4"
      className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-xs tracking-wide text-[#D9B675] tabular-nums mb-3">
          Chapter 13 · The Fourth Lock
        </p>
        <h2
          className="font-display text-[#F4EFEA] font-normal leading-tight mb-4"
          style={{
            fontSize: 'clamp(2.1rem, 4.1vw, 3.25rem)',
            textWrap: 'balance',
          }}
        >
          {story.chapterFourTitle}
        </h2>
        <p className="text-base text-[#F4EFEA]/75 leading-relaxed">
          {story.chapterFourIntro}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Archival ivory letter card */}
        <div className="lg:col-span-8 archival-paper rounded-xl p-7 sm:p-11 shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-[#D9B675]/25">
          <p className="font-display italic text-lg text-[#5E4E46] mb-6">
            My dearest {story.herName},
          </p>

          <div className="space-y-4 text-[#221C19] font-display text-xl sm:text-2xl leading-relaxed mb-8">
            {story.letterBlanks.map((blank) => {
              const val = filled[blank.id];
              const isWrong = blankEval.incorrectIds.includes(blank.id);

              return (
                <p key={blank.id}>
                  <span>{blank.before}</span>
                  <button
                    type="button"
                    onClick={() => handleClearBlank(blank.id)}
                    disabled={sealBroken || !val}
                    aria-label={
                      val
                        ? `Filled word ${val}, click to remove`
                        : 'Empty word slot'
                    }
                    className={`inline-flex items-center justify-center px-3 py-0.5 mx-1 rounded border-b-2 font-display italic transition-colors min-w-[104px] cursor-pointer disabled:cursor-default ${
                      !val
                        ? 'border-[#8C7B6E]/60 text-[#8C7B6E] bg-[#221C19]/5'
                        : isWrong
                          ? 'border-[#B84A5E] text-[#8A2F42] bg-[#B84A5E]/10'
                          : 'border-[#9F7A36] text-[#1E1917] bg-[#D9B675]/20'
                    }`}
                  >
                    {val ?? '_____'}
                  </button>
                  <span>{blank.after}</span>
                </p>
              );
            })}
          </div>

          {/* Word bank (before seal is broken) */}
          {!sealBroken && (
            <div className="border-t border-[#221C19]/15 pt-6 mb-6">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs font-sans text-[#5E4E46]">
                  Choose words to complete the lines
                </span>
                {usedWords.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setFilled({});
                      setFeedback(null);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-sans text-[#5E4E46] hover:text-[#221C19] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {story.letterWordBank.map((word) => {
                  const used = usedWords.includes(word);
                  return (
                    <button
                      key={word}
                      type="button"
                      onClick={() => handleSelectWord(word)}
                      disabled={used}
                      className={`px-4 py-2 rounded-md text-sm font-sans transition-colors cursor-pointer min-h-[40px] ${
                        used
                          ? 'bg-[#221C19]/6 text-[#221C19]/35 cursor-default line-through'
                          : 'bg-[#221C19] text-[#F6F0E6] hover:bg-[#3A2F2A]'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {feedback && (
                <p
                  aria-live="polite"
                  className={`mt-4 text-sm font-sans ${
                    wordsRestored ? 'text-[#6F521B]' : 'text-[#8A2F42]'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>
          )}

          {/* Wax seal button OR unfurled full letter */}
          {!sealBroken ? (
            <div className="pt-4 flex flex-col items-center border-t border-[#221C19]/12">
              <button
                type="button"
                onClick={handleBreakSeal}
                disabled={!wordsRestored}
                className={`group flex flex-col items-center gap-3 py-4 px-8 rounded-lg transition-all cursor-pointer disabled:cursor-not-allowed ${
                  wordsRestored ? 'opacity-100' : 'opacity-45'
                }`}
              >
                <span
                  className={`w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-md transition-transform ${
                    wordsRestored
                      ? 'bg-[#8A2F42] border-[#D9B675] text-[#F6F0E6] group-hover:scale-105'
                      : 'bg-[#6F5E5B] border-[#998B87] text-[#F6F0E6]/80'
                  }`}
                >
                  <LockOpen className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="text-xs font-sans tracking-wide text-[#4A3C35]">
                  {wordsRestored
                    ? 'Break the Wax Seal to Read the Rest'
                    : 'Complete all three lines to unlock the seal'}
                </span>
              </button>
            </div>
          ) : (
            <div className="animate-fade-up border-t border-[#221C19]/18 pt-7 space-y-5 font-display text-xl leading-relaxed text-[#2A221E]">
              {story.letterClosingParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <div className="pt-4">
                <p className="italic text-[#5E4E46]">{story.letterSignoff}</p>
                <p className="text-3xl italic text-[#1E1917] mt-1">
                  {story.hisName}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Side wax-sealed still life plate */}
        <div className="lg:col-span-4 space-y-4">
          <div className="relative rounded-xl overflow-hidden border border-[#322937] aspect-[4/3]">
            <SafeImage
              src={STORY_IMAGES.chapter4}
              alt="Ivory cotton letter sealed with crimson wax beside a fountain pen and flickering candle"
              className="w-full h-full object-cover"
              fallbackLabel="Wax-Sealed Letter"
            />
          </div>
          <p className="text-xs text-[#F4EFEA]/55 italic font-display text-base leading-relaxed">
            “Some words feel too honest to rush. Thank you for slowing down to read mine.”
          </p>
        </div>
      </div>

      {sealBroken && (
        <KeyUnlockBanner
          keyNumber={4}
          keyWord={story.keyWords[3]}
          message="Four keys gathered. Only the final brass lock stands between you and the question."
          nextLabel="Continue to The Final Lock"
          onContinue={onContinue}
        />
      )}
    </section>
  );
}
