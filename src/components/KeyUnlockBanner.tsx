import { KeyRound, ArrowRight } from 'lucide-react';

interface KeyUnlockBannerProps {
  keyNumber: number;
  keyWord: string;
  message: string;
  nextLabel: string;
  onContinue: () => void;
}

export function KeyUnlockBanner({
  keyNumber,
  keyWord,
  message,
  nextLabel,
  onContinue,
}: KeyUnlockBannerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-up mt-10 p-6 sm:p-8 rounded-xl bg-[#18141B] border border-[#D9B675]/45 text-center"
    >
      <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D9B675]/50 text-[#D9B675] mb-4">
        <KeyRound className="w-4 h-4" aria-hidden="true" />
      </div>
      <p className="text-xs tracking-wide text-[#D9B675] tabular-nums mb-2">
        Key {keyNumber} of 5 unlocked
      </p>
      <h3 className="font-display italic text-3xl sm:text-4xl text-[#F4EFEA] mb-3">
        “{keyWord}”
      </h3>
      <p className="text-sm sm:text-base text-[#F4EFEA]/75 max-w-lg mx-auto leading-relaxed mb-6">
        {message}
      </p>
      <button
        type="button"
        onClick={onContinue}
        className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer"
      >
        <span>{nextLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
