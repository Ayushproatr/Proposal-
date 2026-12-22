import { ArrowRight, Award, RotateCcw } from 'lucide-react';
import { getAchaReaction } from '../utils/princessLogic';
import { SecretTrigger } from './SecretTrigger';

interface AchaaaProps {
  herName: string;
  hisName: string;
  pressCount: number;
  discoveredSecrets: string[];
  onPressAcha: () => void;
  onReset: () => void;
  onDiscoverSecret: (id: string) => void;
  onContinue: () => void;
}

export function AchaaaChroniclesChapter({
  herName,
  hisName,
  pressCount,
  discoveredSecrets,
  onPressAcha,
  onReset,
  onDiscoverSecret,
  onContinue,
}: AchaaaProps) {
  const current = pressCount > 0 ? getAchaReaction(pressCount - 1) : null;
  const confidence = current ? current.confidence : 100;

  return (
    <section
      data-testid="screen-achaaa"
      className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs tracking-wide text-[#D9B675] mb-2">
            Chapter 07 · Live Simulation
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFEA] leading-tight mb-3">
            The Achaaa Chronicles
          </h2>
          <p className="text-base text-[#F4EFEA]/75 leading-relaxed">
            A scientific demonstration of how one tiny syllable politely dismantles an entire man’s dignity in under two seconds.
          </p>
        </div>

        <SecretTrigger
          secretId="sec-achaaa"
          discovered={discoveredSecrets.includes('sec-achaaa')}
          onDiscover={onDiscoverSecret}
          label="Open hidden achaaa note"
        />
      </div>

      {/* Main interactive simulator */}
      <div className="rounded-xl bg-[#18141B] border border-[#322937] p-8 sm:p-12 text-center mb-10">
        {/* Dramatic confidence meter */}
        <div className="max-w-md mx-auto mb-8">
          <div className="flex items-center justify-between text-xs text-[#F4EFEA]/70 mb-2 tabular-nums">
            <span>Confidence Meter ({hisName})</span>
            <span className={confidence < 30 ? 'text-[#E9A3B0]' : 'text-[#E9CE99]'}>
              {confidence}%
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-[#0E0C0F] border border-[#322937] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B84A5E] to-[#D9B675] transition-transform duration-500 ease-out origin-left"
              style={{ transform: `scaleX(${Math.max(0.02, confidence / 100)})` }}
            />
          </div>
          <p className="text-xs text-[#F4EFEA]/50 mt-2">
            {current ? current.status : 'Standing tall (for now).'}
          </p>
        </div>

        {/* Interactive Acha? button */}
        <button
          type="button"
          onClick={onPressAcha}
          className="px-10 py-5 rounded-full bg-[#B84A5E] hover:bg-[#C85A6A] active:scale-95 text-[#FBF7F0] font-display italic text-3xl sm:text-4xl transition-all shadow-[0_14px_40px_rgba(184,74,94,0.32)] cursor-pointer mb-6"
        >
          “Acha?”
        </button>

        <div className="min-h-[84px] flex flex-col items-center justify-center">
          <p
            aria-live="polite"
            className="font-display italic text-2xl sm:text-3xl text-[#E9CE99] max-w-xl leading-snug"
          >
            {current
              ? `“${current.line}”`
              : 'Go ahead. Press it once and watch what happens.'}
          </p>
          <p className="text-xs text-[#F4EFEA]/50 tabular-nums mt-3">
            Achaaa counter: {pressCount}
          </p>
        </div>

        {pressCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#F4EFEA]/55 hover:text-[#F4EFEA] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Attempt to restore confidence</span>
          </button>
        )}
      </div>

      {/* Upgraded Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="archival-paper rounded-xl p-7 border border-[#D9B675]/50 text-center">
          <Award className="w-6 h-6 text-[#8A2F42] mx-auto mb-3" aria-hidden="true" />
          <p className="text-[11px] font-sans tracking-wide text-[#8A2F42] mb-2">
            Certificate of Appreciation
          </p>
          <h3 className="font-display text-3xl text-[#221C19] mb-3">
            Scolding Excellence
          </h3>
          <p className="text-sm font-sans text-[#4A3C35] leading-relaxed mb-4">
            Awarded proudly to <span className="font-semibold">{herName}</span> for consistently delivering well-timed reality checks that secretly make {hisName} smile.
          </p>
          <p className="font-display italic text-lg text-[#5E4E46]">
            Officially uncontested
          </p>
        </div>

        <div className="archival-paper rounded-xl p-7 border border-[#D9B675]/50 text-center">
          <Award className="w-6 h-6 text-[#9F7A36] mx-auto mb-3" aria-hidden="true" />
          <p className="text-[11px] font-sans tracking-wide text-[#9F7A36] mb-2">
            Permanent Household Title
          </p>
          <h3 className="font-display text-3xl text-[#221C19] mb-3">
            Official Little Baby
          </h3>
          <p className="text-sm font-sans text-[#4A3C35] leading-relaxed mb-4">
            Certifies that despite occasional illusions of toughness, <span className="font-semibold">{hisName}</span> happily remains {herName}’s soft, slightly dramatic little baby.
          </p>
          <p className="font-display italic text-lg text-[#5E4E46]">
            Non-transferable · Lifetime term
          </p>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
        >
          <span>Enter The Kiss Department</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
