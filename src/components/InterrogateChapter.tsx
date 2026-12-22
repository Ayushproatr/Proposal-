import { useState } from 'react';
import { ArrowRight, MessageSquarePlus, Check } from 'lucide-react';
import { INTERROGATE_SUGGESTIONS } from '../data/ownerConfig';
import type { SavedQuestion } from '../types/princess';

interface InterrogateProps {
  hisName: string;
  savedQuestions: SavedQuestion[];
  onSaveQuestion: (text: string, fromSuggested: boolean) => void;
  onContinue: () => void;
}

export function InterrogateChapter({
  hisName,
  savedQuestions,
  onSaveQuestion,
  onContinue,
}: InterrogateProps) {
  const [custom, setCustom] = useState('');
  const [justSaved, setJustSaved] = useState<string | null>(null);

  const handleSave = (text: string, fromSuggested: boolean) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    onSaveQuestion(cleaned, fromSuggested);
    setJustSaved(cleaned);
    if (!fromSuggested) setCustom('');
    window.setTimeout(() => setJustSaved(null), 2600);
  };

  return (
    <section
      data-testid="screen-interrogate"
      className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-xs tracking-wide text-[#D9B675] mb-2">
          Chapter 11 · Two-Way Conversation
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFEA] leading-tight mb-4">
          Now It&apos;s Your Turn to Ask
        </h2>
        <p className="text-base text-[#F4EFEA]/75 leading-relaxed">
          This story should never be one-sided. Pick any question below or write your own — they are saved right here in this browser so {hisName} can answer you honestly in person or over chat.
        </p>
      </div>

      {/* Suggested prompts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {INTERROGATE_SUGGESTIONS.map((q) => {
          const alreadyAsked = savedQuestions.some((s) => s.text === q);
          return (
            <button
              key={q}
              type="button"
              onClick={() => handleSave(q, true)}
              className={`text-left px-5 py-4 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                alreadyAsked
                  ? 'bg-[#D9B675]/12 border-[#D9B675]/55 text-[#FBF7F0]'
                  : 'bg-[#18141B] border-[#322937] text-[#F4EFEA]/85 hover:border-[#D9B675]/55'
              }`}
            >
              <span className="text-sm leading-snug">{q}</span>
              {alreadyAsked ? (
                <Check className="w-4 h-4 text-[#D9B675] shrink-0" aria-hidden="true" />
              ) : (
                <MessageSquarePlus className="w-4 h-4 text-[#F4EFEA]/40 shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Custom question input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSave(custom, false);
        }}
        className="rounded-xl bg-[#18141B] border border-[#322937] p-6 mb-8"
      >
        <label
          htmlFor="custom-princess-question"
          className="block font-display text-2xl text-[#F4EFEA] mb-2"
        >
          Ask me anything else
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="custom-princess-question"
            type="text"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="Type your own question here..."
            className="flex-1 px-4 py-3 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA] placeholder:text-[#F4EFEA]/35"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Save Question
          </button>
        </div>
        {justSaved && (
          <p aria-live="polite" className="text-xs text-[#E9CE99] mt-3">
            Saved locally for {hisName} to read and answer personally.
          </p>
        )}
      </form>

      {/* Honest saved list */}
      <div className="rounded-xl bg-[#120E15] border border-[#322937] p-6 mb-12">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-display text-2xl text-[#F4EFEA]">
            Saved Questions ({savedQuestions.length})
          </h3>
          <span className="text-xs text-[#F4EFEA]/50">
            Stored on this device only
          </span>
        </div>

        {savedQuestions.length === 0 ? (
          <p className="text-sm text-[#F4EFEA]/50 italic">
            No questions saved yet. Tap any prompt above whenever you are curious.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {savedQuestions.map((item) => (
              <li
                key={item.id}
                className="p-3.5 rounded-lg bg-[#18141B] border border-[#322937] flex flex-wrap items-center justify-between gap-2 text-sm text-[#F4EFEA]/90"
              >
                <span>“{item.text}”</span>
                <span className="text-[11px] text-[#D9B675]">
                  Waiting for {hisName}&apos;s real answer
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
        >
          <span>Design Our Dream Date</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
