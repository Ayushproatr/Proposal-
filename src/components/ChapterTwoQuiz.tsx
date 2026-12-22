import { useState } from 'react';
import { Check, Lightbulb, ArrowRight } from 'lucide-react';
import { STORY_IMAGES } from '../data/defaultStory';
import type { StoryConfig } from '../types/story';
import { evaluateQuizAnswer } from '../utils/proposalLogic';
import { KeyUnlockBanner } from './KeyUnlockBanner';
import { SafeImage } from './SafeImage';

interface ChapterTwoProps {
  story: StoryConfig;
  alreadyUnlocked: boolean;
  onUnlock: () => void;
  onContinue: () => void;
}

export function ChapterTwoQuiz({
  story,
  alreadyUnlocked,
  onUnlock,
  onContinue,
}: ChapterTwoProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(alreadyUnlocked);
  const [wrongMessage, setWrongMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(alreadyUnlocked);

  const currentQ = story.quizQuestions[questionIndex];

  const handleChoose = (optionIdx: number) => {
    if (completed || answeredCorrectly) return;
    setSelectedOption(optionIdx);

    if (evaluateQuizAnswer(optionIdx, currentQ.correctIndex)) {
      setWrongMessage(null);
      setAnsweredCorrectly(true);
      if (questionIndex === story.quizQuestions.length - 1) {
        setCompleted(true);
        onUnlock();
      }
    } else {
      setWrongMessage(
        'Close, but try remembering the quiet version of us. Take another pick.',
      );
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex < story.quizQuestions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnsweredCorrectly(false);
      setWrongMessage(null);
      setShowHint(false);
    }
  };

  return (
    <section
      data-testid="screen-chapter-2"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left photographic plate */}
        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#322937] min-h-[280px]">
          <SafeImage
            src={STORY_IMAGES.chapter2}
            alt="Rain-streaked corner cafe window with two warm coffee cups and a taper candle"
            className="w-full h-full object-cover"
            fallbackLabel="Chapter Two"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,12,15,0.12) 0%, rgba(14,12,15,0.72) 100%)',
            }}
          />
          <div className="absolute bottom-0 inset-x-0 p-6">
            <p className="text-xs text-[#E9CE99] tabular-nums mb-1">
              Question {questionIndex + 1} of {story.quizQuestions.length}
            </p>
            <p className="font-display italic text-xl text-[#F4EFEA]/95">
              “Paying attention is its own kind of love letter.”
            </p>
          </div>
        </div>

        {/* Right interactive quiz column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs tracking-wide text-[#D9B675] tabular-nums mb-3">
            Chapter 02 · The Second Lock
          </p>
          <h2
            className="font-display text-[#F4EFEA] font-normal leading-tight mb-4"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
              textWrap: 'balance',
            }}
          >
            {story.chapterTwoTitle}
          </h2>
          <p className="text-base text-[#F4EFEA]/75 leading-relaxed mb-8">
            {story.chapterTwoStory}
          </p>

          {!completed ? (
            <div className="border-t border-[#322937] pt-7">
              {/* Quiet question progress dots */}
              <div className="flex items-center gap-2 text-xs text-[#F4EFEA]/60 tabular-nums mb-4">
                <span>Prompt {questionIndex + 1} of {story.quizQuestions.length}</span>
                <span aria-hidden="true">·</span>
                <span>Choose the answer that feels like us</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFEA] leading-snug mb-6">
                {currentQ.question}
              </h3>

              <div className="space-y-3" role="group" aria-label="Quiz options">
                {currentQ.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect =
                    answeredCorrectly && idx === currentQ.correctIndex;
                  const isWrong = isSelected && !answeredCorrectly && wrongMessage;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChoose(idx)}
                      disabled={answeredCorrectly}
                      className={`w-full text-left px-5 py-4 rounded-lg border text-sm sm:text-base transition-colors flex items-center justify-between gap-4 cursor-pointer min-h-[52px] ${
                        isCorrect
                          ? 'bg-[#D9B675]/15 border-[#D9B675] text-[#FBF7F0]'
                          : isWrong
                            ? 'bg-[#B84A5E]/12 border-[#B84A5E]/70 text-[#F4EFEA]'
                            : 'bg-[#18141B] border-[#322937] text-[#F4EFEA]/90 hover:border-[#D9B675]/60 hover:bg-[#211B24]'
                      }`}
                    >
                      <span className="leading-snug">{option}</span>
                      {isCorrect && (
                        <Check
                          className="w-4 h-4 text-[#D9B675] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback or hint */}
              <div className="mt-6 min-h-[48px] flex flex-wrap items-center justify-between gap-4">
                {answeredCorrectly ? (
                  <div className="w-full p-4 rounded-lg bg-[#18141B] border border-[#D9B675]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-display italic text-lg text-[#E9CE99]">
                      “{currentQ.memoryLine}”
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Next Question</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="text-sm text-[#E9A3B0]" aria-live="polite">
                      {wrongMessage ?? (showHint ? `Hint: ${currentQ.hint}` : '')}
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowHint(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#F4EFEA]/65 hover:text-[#E9CE99] transition-colors cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Need a subtle hint?</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-[#18141B] border border-[#322937]">
              <p className="font-display italic text-xl text-[#E9CE99] mb-2">
                “{story.quizQuestions[story.quizQuestions.length - 1].memoryLine}”
              </p>
              <p className="text-sm text-[#F4EFEA]/70">
                Every single one answered from the heart.
              </p>
            </div>
          )}
        </div>
      </div>

      {completed && (
        <KeyUnlockBanner
          keyNumber={2}
          keyWord={story.keyWords[1]}
          message="You know the small things — the exact ones that made me fall even harder."
          nextLabel="Continue to Chapter 3"
          onContinue={onContinue}
        />
      )}
    </section>
  );
}
