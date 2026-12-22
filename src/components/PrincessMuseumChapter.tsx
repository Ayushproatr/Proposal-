import { useState } from 'react';
import { ArrowRight, MailOpen, X } from 'lucide-react';
import {
  MUSEUM_EXHIBITS,
  OPEN_WHEN_LETTERS,
  PRINCESS_IMAGES,
} from '../data/ownerConfig';
import type { OpenWhenLetter } from '../types/princess';
import { SafeImage } from './SafeImage';
import { SecretTrigger } from './SecretTrigger';

interface PrincessMuseumProps {
  hisName: string;
  discoveredSecrets: string[];
  onDiscoverSecret: (id: string) => void;
  onContinue: () => void;
}

const ACCENT_STYLES = {
  gold: 'bg-[#1D1815] border-[#D9B675]/40',
  rose: 'bg-[#1D1318] border-[#B84A5E]/40',
  ivory: 'bg-[#201C18] border-[#E9CE99]/35',
  slate: 'bg-[#14171E] border-[#8A9BB8]/35',
  amber: 'bg-[#1C1612] border-[#C9965A]/40',
  plum: 'bg-[#19131C] border-[#9B728E]/40',
} as const;

export function PrincessMuseumChapter({
  hisName,
  discoveredSecrets,
  onDiscoverSecret,
  onContinue,
}: PrincessMuseumProps) {
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);

  return (
    <section
      data-testid="screen-museum"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-24 animate-fade-up"
    >
      {/* Exhibition Hero Plate */}
      <div className="relative rounded-xl overflow-hidden border border-[#322937] mb-12 aspect-[16/7] min-h-[260px]">
        <SafeImage
          src={PRINCESS_IMAGES.museum}
          alt="Quiet European museum gallery corridor illuminated by soft gilt spotlights"
          className="w-full h-full object-cover"
          fallbackLabel="The Princess Museum"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,12,15,0.28) 0%, rgba(14,12,15,0.88) 100%)',
          }}
        />
        <div className="absolute bottom-0 inset-x-0 p-7 sm:p-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs tracking-wide text-[#D9B675] mb-2">
              Chapter 06 · Permanent Exhibition
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl text-[#F4EFEA] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              The Princess Museum
            </h2>
          </div>
          <SecretTrigger
            secretId="sec-museum"
            discovered={discoveredSecrets.includes('sec-museum')}
            onDiscover={onDiscoverSecret}
            label="Inspect hidden plaque"
          />
        </div>
      </div>

      {/* 6 Curated Exhibits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {MUSEUM_EXHIBITS.map((exhibit) => (
          <article
            key={exhibit.id}
            className={`rounded-xl border p-7 flex flex-col justify-between min-h-[250px] transition-transform duration-200 hover:-translate-y-0.5 ${ACCENT_STYLES[exhibit.accent]}`}
          >
            <div>
              <p className="text-xs text-[#D9B675] mb-2">
                {exhibit.number} · {exhibit.kicker}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFEA] leading-snug mb-4">
                {exhibit.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#F4EFEA]/80 leading-relaxed">
                {exhibit.message}
              </p>
            </div>
            <p className="text-xs font-display italic text-[#F4EFEA]/50 mt-6 pt-4 border-t border-[#F4EFEA]/10">
              Curated permanently for you
            </p>
          </article>
        ))}
      </div>

      {/* Open When You Need a Reminder */}
      <div className="border-t border-[#322937] pt-12">
        <div className="max-w-2xl mb-8">
          <p className="text-xs tracking-wide text-[#D9B675] mb-2">
            Private Reading Room
          </p>
          <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFEA] mb-3">
            Open When You Need a Reminder
          </h3>
          <p className="text-sm sm:text-base text-[#F4EFEA]/70 leading-relaxed">
            Six warm, honest letters waiting quietly whenever you want to borrow a calmer perspective.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {OPEN_WHEN_LETTERS.map((letter) => (
            <button
              key={letter.id}
              type="button"
              onClick={() => setActiveLetter(letter)}
              className="text-left p-5 rounded-xl bg-[#18141B] border border-[#322937] hover:border-[#D9B675]/65 transition-colors flex items-start justify-between gap-4 cursor-pointer min-h-[84px]"
            >
              <div>
                <p className="text-xs text-[#D9B675] mb-1">Open When…</p>
                <p className="font-display text-xl text-[#F4EFEA] leading-snug">
                  {letter.label.replace(/^When\s+/i, '')}
                </p>
              </div>
              <MailOpen className="w-4 h-4 text-[#D9B675]/80 shrink-0 mt-1" aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
          >
            <span>Continue to The Achaaa Chronicles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Letter reader modal */}
      {activeLetter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLetter.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
        >
          <div
            className="absolute inset-0 bg-[#0E0C0F]/78 backdrop-blur-sm"
            onClick={() => setActiveLetter(null)}
          />
          <div className="relative z-10 max-w-lg w-full archival-paper rounded-xl p-8 sm:p-10 shadow-2xl border border-[#D9B675]/45">
            <button
              type="button"
              onClick={() => setActiveLetter(null)}
              aria-label="Close letter"
              className="absolute top-4 right-4 p-2 text-[#5E4E46] hover:text-[#221C19] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <p className="text-xs font-sans text-[#8A2F42] mb-2">
              {activeLetter.label}
            </p>
            <h4 className="font-display text-3xl text-[#221C19] mb-5">
              {activeLetter.title}
            </h4>
            <div className="space-y-4 font-display text-xl text-[#2B221E] leading-relaxed mb-6">
              {activeLetter.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <p className="font-display italic text-lg text-[#5E4E46]">
              {activeLetter.signoff}
            </p>
            <p className="font-display italic text-2xl text-[#221C19]">
              {hisName}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
