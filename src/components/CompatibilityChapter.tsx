import { useState } from 'react';
import { ArrowLeft, ArrowRight, SkipForward, Check } from 'lucide-react';
import { COMPATIBILITY_QUESTIONS } from '../data/ownerConfig';
import type { CompatibilityAnswer } from '../types/princess';
import { countAnsweredQuestions } from '../utils/princessLogic';

interface CompatibilityChapterProps {
  answers: Record<string, CompatibilityAnswer>;
  onUpdateAnswer: (questionId: string, answer: CompatibilityAnswer) => void;
  onComplete: () => void;
}

export function CompatibilityChapter({
  answers,
  onUpdateAnswer,
  onComplete,
}: CompatibilityChapterProps) {
  const [index, setIndex] = useState(0);
  const current = COMPATIBILITY_QUESTIONS[index];
  const saved = answers[current.id];
  const answeredCount = countAnsweredQuestions(answers, COMPATIBILITY_QUESTIONS);
  const progressPct = Math.round(
    ((index + 1) / COMPATIBILITY_QUESTIONS.length) * 100,
  );
  const chosenOption = current.options.find((o) => o.id === saved?.optionId);

  const handleSelectOption = (optionId: string) => {
    onUpdateAnswer(current.id, {
      questionId: current.id,
      optionId,
      writtenNote: saved?.writtenNote ?? '',
      skipped: false,
    });
  };

  const handleSkip = () => {
    onUpdateAnswer(current.id, {
      questionId: current.id,
      skipped: true,
      writtenNote: saved?.writtenNote ?? '',
    });
    if (index < COMPATIBILITY_QUESTIONS.length - 1) {
      setIndex((i) => i + 1);
    } else {
      onComplete();
    }
  };

  const handleNext = () => {
    if (index < COMPATIBILITY_QUESTIONS.length - 1) {
      setIndex((i) => i + 1);
    } else {
      onComplete();
    }
  };

  return (
    <section
      data-testid="screen-compatibility"
      className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D9B675] tabular-nums mb-3">
          <span>Chapter 04 · Relationship Compatibility Department</span>
          <span>
            Question {index + 1} of {COMPATIBILITY_QUESTIONS.length} ·{' '}
            {answeredCount} answered
          </span>
        </div>

        {/* Animated progress filament */}
        <div className="h-1 w-full bg-[#241E28] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D9B675] transition-transform duration-500 ease-out origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </div>

      {/* Main single-question card */}
      <div
        key={current.id}
        className="animate-fade-up rounded-xl bg-[#18141B] border border-[#322937] p-7 sm:p-10"
      >
        <p className="text-xs text-[#F4EFEA]/55 mb-2">Official Application Prompt</p>
        <h2
          className="font-display text-3xl sm:text-4xl text-[#F4EFEA] leading-tight mb-3"
          style={{ textWrap: 'balance' }}
        >
          {current.prompt}
        </h2>
        <p className="text-sm sm:text-base text-[#F4EFEA]/70 leading-relaxed mb-6">
          {current.subtitle}
        </p>

        {current.respectfulNote && (
          <div className="mb-6 p-4 rounded-lg bg-[#211B24] border border-[#D9B675]/30 text-xs sm:text-sm text-[#E9CE99]/90 leading-relaxed">
            {current.respectfulNote}
          </div>
        )}

        {/* Distinct interaction styles */}
        <div
          className={
            current.interaction === 'cards'
              ? 'grid grid-cols-1 gap-3 mb-6'
              : 'space-y-3 mb-6'
          }
          role="group"
          aria-label="Answer choices"
        >
          {current.options.map((opt) => {
            const active = saved?.optionId === opt.id && !saved?.skipped;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full text-left px-5 py-4 rounded-lg border transition-colors flex items-center justify-between gap-4 cursor-pointer min-h-[54px] ${
                  active
                    ? 'bg-[#D9B675]/16 border-[#D9B675] text-[#FBF7F0]'
                    : 'bg-[#120E15] border-[#322937] text-[#F4EFEA]/90 hover:border-[#D9B675]/55 hover:bg-[#1C1620]'
                }`}
              >
                <span className="text-sm sm:text-base leading-snug">{opt.label}</span>
                {active && (
                  <Check className="w-4 h-4 text-[#D9B675] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Reaction line */}
        {chosenOption && (
          <div
            aria-live="polite"
            className="mb-6 p-4 rounded-lg bg-[#0E0C0F]/80 border border-[#D9B675]/30"
          >
            <p className="font-display italic text-xl text-[#E9CE99]">
              “{chosenOption.reaction}”
            </p>
          </div>
        )}

        {/* Optional written note */}
        <div className="mb-7">
          <label
            htmlFor={`compat-note-${current.id}`}
            className="block text-xs text-[#F4EFEA]/60 mb-2"
          >
            Optional note (add any honest thought or teasing reply)
          </label>
          <textarea
            id={`compat-note-${current.id}`}
            rows={2}
            value={saved?.writtenNote ?? ''}
            onChange={(e) =>
              onUpdateAnswer(current.id, {
                ...saved,
                questionId: current.id,
                writtenNote: e.target.value,
              })
            }
            placeholder="Write something in your own words..."
            className="w-full px-4 py-3 rounded-lg bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA] placeholder:text-[#F4EFEA]/30 resize-none"
          />
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#322937]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#322937] text-xs text-[#F4EFEA]/80 hover:border-[#F4EFEA]/45 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs text-[#F4EFEA]/55 hover:text-[#E9CE99] cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Skip</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[42px]"
          >
            <span>
              {index === COMPATIBILITY_QUESTIONS.length - 1
                ? 'Generate Official Report'
                : 'Next Question'}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quick revisit pills */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {COMPATIBILITY_QUESTIONS.map((q, idx) => {
          const isCurrent = idx === index;
          const isDone = Boolean(answers[q.id]?.optionId);
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Jump to question ${idx + 1}`}
              className={`w-8 h-8 rounded-md text-xs tabular-nums border transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#D9B675] border-[#D9B675] text-[#141013] font-semibold'
                  : isDone
                    ? 'bg-[#211B24] border-[#D9B675]/45 text-[#E9CE99]'
                    : 'bg-[#151118] border-[#322937] text-[#F4EFEA]/50 hover:border-[#F4EFEA]/35'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </section>
  );
}
