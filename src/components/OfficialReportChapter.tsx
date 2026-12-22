import { ArrowRight, RotateCcw, Award } from 'lucide-react';
import { COMPATIBILITY_QUESTIONS } from '../data/ownerConfig';
import type { CompatibilityAnswer } from '../types/princess';
import { computeCompatibilityReport } from '../utils/princessLogic';

interface OfficialReportProps {
  herName: string;
  answers: Record<string, CompatibilityAnswer>;
  onEditAnswers: () => void;
  onContinue: () => void;
}

export function OfficialReportChapter({
  herName,
  answers,
  onEditAnswers,
  onContinue,
}: OfficialReportProps) {
  const report = computeCompatibilityReport(answers, COMPATIBILITY_QUESTIONS);

  return (
    <section
      data-testid="screen-report"
      className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-28 pb-24 animate-fade-up"
    >
      <div className="archival-paper rounded-xl p-8 sm:p-12 border border-[#D9B675]/50 shadow-[0_28px_70px_rgba(0,0,0,0.45)] relative overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#221C19]/15 pb-6 mb-8">
          <div>
            <p className="text-xs font-sans tracking-wide text-[#8A2F42] mb-2">
              Department of Being Absolutely Irreplaceable
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#221C19] leading-tight">
              The Official Princess Report
            </h2>
            <p className="text-sm font-sans text-[#5E4E46] mt-2">
              Prepared respectfully for {herName} · Completely non-scientific &amp; deeply biased
            </p>
          </div>

          <div className="inline-flex flex-col items-center justify-center px-5 py-3 rounded-lg border-2 border-[#8A2F42] text-[#8A2F42] rotate-[-3deg]">
            <Award className="w-5 h-5 mb-1" aria-hidden="true" />
            <span className="text-[11px] font-sans font-semibold tracking-wider">
              ACCEPTED
            </span>
          </div>
        </div>

        {/* Metrics list */}
        <div className="space-y-5 mb-9">
          {report.metrics.map((metric) => (
            <div key={metric.key} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-4 text-sm font-sans">
                <span className="font-medium text-[#221C19]">{metric.label}</span>
                <span className="tabular-nums text-[#8A2F42] font-semibold">
                  {metric.value}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#221C19]/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8A2F42] to-[#B68D40] transition-transform duration-700 origin-left"
                  style={{ transform: `scaleX(${metric.value / 100})` }}
                />
              </div>
              <p className="text-xs font-sans text-[#5E4E46]">{metric.comment}</p>
            </div>
          ))}
        </div>

        {/* Final Verdict */}
        <div className="border-t border-[#221C19]/15 pt-7 text-center">
          <p className="font-display italic text-2xl sm:text-3xl text-[#221C19] leading-snug mb-3 max-w-2xl mx-auto">
            “{report.summaryLine}”
          </p>
          <p className="text-sm font-sans text-[#5E4E46] mb-8">
            Congratulations, {herName}. Your application has been accepted by the Department of Being Absolutely Irreplaceable.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex items-center gap-2 px-7 py-3 bg-[#221C19] hover:bg-[#3A2F2A] text-[#F6F0E6] text-sm font-sans font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Enter The Princess Museum</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onEditAnswers}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-sans text-[#5E4E46] hover:text-[#221C19] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Revisit Answers</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
