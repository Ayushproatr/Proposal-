import { ArrowRight, Shuffle } from 'lucide-react';
import { DREAM_DATE_OPTIONS, PRINCESS_IMAGES } from '../data/ownerConfig';
import type { DreamDateChoices } from '../types/princess';
import {
  buildDreamDatePosterTitle,
  buildSurpriseDreamDate,
} from '../utils/princessLogic';
import { SafeImage } from './SafeImage';
import { SecretTrigger } from './SecretTrigger';

interface DreamDateProps {
  herName: string;
  hisName: string;
  choices: DreamDateChoices;
  discoveredSecrets: string[];
  onChangeChoices: (next: DreamDateChoices) => void;
  onDiscoverSecret: (id: string) => void;
  onContinue: () => void;
}

const FIELDS: Array<{ key: keyof DreamDateChoices; label: string }> = [
  { key: 'location', label: 'Location' },
  { key: 'weather', label: 'Weather' },
  { key: 'timeOfDay', label: 'Time of Day' },
  { key: 'food', label: 'Food' },
  { key: 'music', label: 'Music Atmosphere' },
  { key: 'activity', label: 'Activity' },
  { key: 'mood', label: 'Overall Mood' },
];

export function DreamDateChapter({
  herName,
  hisName,
  choices,
  discoveredSecrets,
  onChangeChoices,
  onDiscoverSecret,
  onContinue,
}: DreamDateProps) {
  const posterTitle = buildDreamDatePosterTitle(choices);
  const posterBg =
    choices.location === 'Botanical Conservatory'
      ? PRINCESS_IMAGES.sanctuary
      : choices.location === 'Rainy Corner Café'
        ? PRINCESS_IMAGES.chapter2
        : choices.location === 'Quiet Lakeside Walk'
          ? PRINCESS_IMAGES.chapter1
          : PRINCESS_IMAGES.prologue;

  return (
    <section
      data-testid="screen-dream-date"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-24 animate-fade-up"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs tracking-wide text-[#D9B675] mb-2">
            Chapter 12 · Cinematic Date Planner
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFEA] leading-tight mb-3">
            The Dream Date Experience
          </h2>
          <p className="text-sm sm:text-base text-[#F4EFEA]/75 leading-relaxed">
            Pick every detail to design a movie poster for an evening we could share together.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <SecretTrigger
            secretId="sec-date"
            discovered={discoveredSecrets.includes('sec-date')}
            onDiscover={onDiscoverSecret}
            label="Open post-credit hint"
          />
          <button
            type="button"
            onClick={() => onChangeChoices(buildSurpriseDreamDate())}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D9B675]/55 text-[#E9CE99] hover:bg-[#D9B675]/15 text-xs font-medium cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Surprise Date</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        {/* Selector Controls */}
        <div className="lg:col-span-7 space-y-5 rounded-xl bg-[#18141B] border border-[#322937] p-6 sm:p-8">
          {FIELDS.map(({ key, label }) => (
            <div key={key}>
              <p className="text-xs text-[#D9B675] mb-2">{label}</p>
              <div className="flex flex-wrap gap-2">
                {DREAM_DATE_OPTIONS[key].map((opt) => {
                  const selected = choices[key] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onChangeChoices({ ...choices, [key]: opt })}
                      className={`px-3.5 py-2 rounded-md text-xs border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#D9B675] border-[#D9B675] text-[#141013] font-medium'
                          : 'bg-[#100C12] border-[#322937] text-[#F4EFEA]/80 hover:border-[#D9B675]/55'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Live Cinematic Movie Poster Preview */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="relative rounded-xl overflow-hidden border border-[#D9B675]/45 shadow-[0_28px_70px_rgba(0,0,0,0.55)] aspect-[3/4] flex flex-col justify-between p-7 text-center">
            <SafeImage
              src={posterBg}
              alt={posterTitle}
              className="absolute inset-0 w-full h-full object-cover"
              fallbackLabel={posterTitle}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(14,12,15,0.72) 0%, rgba(14,12,15,0.34) 40%, rgba(14,12,15,0.92) 100%)',
              }}
            />

            <div className="relative z-10">
              <p className="text-[11px] tracking-[0.22em] text-[#E9CE99] uppercase">
                A Film Starring {herName} &amp; {hisName}
              </p>
            </div>

            <div className="relative z-10">
              <p className="text-xs text-[#E9CE99]/90 mb-2">{choices.mood}</p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#FBF7F0] leading-tight mb-4">
                {posterTitle}
              </h3>
              <p className="text-xs text-[#F4EFEA]/85 leading-relaxed mb-5">
                {choices.timeOfDay} · {choices.weather}
                <br />
                {choices.food} · {choices.music}
                <br />
                Featuring: {choices.activity}
              </p>
              <p className="font-display italic text-base text-[#E9CE99] border-t border-[#F4EFEA]/20 pt-4 leading-snug">
                “The location could change. The weather could change. Even the plans could change. But there&apos;s one thing I&apos;d keep the same every single time. You.”
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
        >
          <span>Continue to Words I Kept Folded</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
