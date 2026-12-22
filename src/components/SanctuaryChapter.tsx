import { useEffect, useState } from 'react';
import { ArrowRight, Mail, HeartHandshake, Check, Sparkles } from 'lucide-react';
import {
  COMFORT_BOX_NOTES,
  MOOD_GARDEN_OPTIONS,
  MYSTERY_ENVELOPES,
  OPEN_WHEN_LETTERS,
  PRINCESS_IMAGES,
} from '../data/ownerConfig';
import { SafeImage } from './SafeImage';
import { SecretTrigger } from './SecretTrigger';

const KEPT_PROMISES_STORAGE_KEY = 'princess_kept_promises_v1';

const LITTLE_PROMISES = [
  {
    id: 'promise-listen',
    title: 'Always listen before fixing',
    line: 'When a day feels heavy, I promise to sit quietly with you first instead of rushing past what you feel.',
  },
  {
    id: 'promise-patience',
    title: 'Keep gentleness on tired days',
    line: 'Even when either of us is exhausted, I want to speak softly and remember we are on the same side.',
  },
  {
    id: 'promise-wins',
    title: 'Celebrate your smallest wins',
    line: 'Every quiet milestone, good mood, and proud moment of yours deserves someone clapping the loudest.',
  },
  {
    id: 'promise-honesty',
    title: 'Stay honest, never rushed',
    line: 'Your comfort and your questions will always matter more to me than winning a moment or hurrying you.',
  },
  {
    id: 'promise-tuesdays',
    title: 'Never forget ordinary Tuesdays',
    line: 'The real romance is not only grand nights — it is still choosing you warmly when nothing special is on the calendar.',
  },
] as const;

interface SanctuaryProps {
  discoveredSecrets: string[];
  onDiscoverSecret: (id: string) => void;
  onContinue: () => void;
}

export function SanctuaryChapter({
  discoveredSecrets,
  onDiscoverSecret,
  onContinue,
}: SanctuaryProps) {
  const [selectedMoodId, setSelectedMoodId] = useState(MOOD_GARDEN_OPTIONS[0].id);
  const [openedEnvelopes, setOpenedEnvelopes] = useState<string[]>([]);
  const [keptPromises, setKeptPromises] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(KEPT_PROMISES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        KEPT_PROMISES_STORAGE_KEY,
        JSON.stringify(keptPromises),
      );
    } catch {
      // ignore storage errors
    }
  }, [keptPromises]);

  const mood =
    MOOD_GARDEN_OPTIONS.find((m) => m.id === selectedMoodId) ??
    MOOD_GARDEN_OPTIONS[0];

  const toggleEnvelope = (id: string) => {
    setOpenedEnvelopes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const togglePromise = (id: string) => {
    setKeptPromises((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <section
      data-testid="screen-sanctuary"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-24 animate-fade-up"
    >
      {/* Conservatory Hero */}
      <div className="relative rounded-xl overflow-hidden border border-[#322937] mb-12 aspect-[16/7] min-h-[250px]">
        <SafeImage
          src={PRINCESS_IMAGES.sanctuary}
          alt="Quiet glass botanical conservatory lit with warm fairy lights and white camellias at dusk"
          className="w-full h-full object-cover"
          fallbackLabel="This Little Corner Is Yours"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,12,15,0.18) 0%, rgba(14,12,15,0.88) 100%)',
          }}
        />
        <div className="absolute bottom-0 inset-x-0 p-7 sm:p-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-wide text-[#D9B675] mb-2">
              Chapter 10 · Quiet Sanctuary
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFEA] leading-tight">
              This Little Corner Is Yours
            </h2>
          </div>
          <SecretTrigger
            secretId="sec-sanctuary"
            discovered={discoveredSecrets.includes('sec-sanctuary')}
            onDiscover={onDiscoverSecret}
            label="Open personal confession"
          />
        </div>
      </div>

      {/* Mood Garden */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
        <div className="lg:col-span-7 rounded-xl bg-[#18141B] border border-[#322937] p-7 sm:p-8">
          <p className="text-xs text-[#D9B675] mb-1">Mood Garden</p>
          <h3 className="font-display text-3xl text-[#F4EFEA] mb-5">
            How does your heart feel today?
          </h3>

          <div className="flex flex-wrap gap-2.5 mb-6">
            {MOOD_GARDEN_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedMoodId(option.id)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm border transition-colors cursor-pointer ${
                  selectedMoodId === option.id
                    ? 'bg-[#D9B675] border-[#D9B675] text-[#141013] font-medium'
                    : 'bg-[#110D13] border-[#322937] text-[#F4EFEA]/80 hover:border-[#D9B675]/55'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="space-y-4">
            <p className="font-display italic text-2xl text-[#E9CE99]">
              {mood.intro}
            </p>
            <ul className="space-y-3 border-t border-[#322937] pt-4">
              {mood.messages.map((msg, i) => (
                <li
                  key={i}
                  className="text-sm sm:text-base text-[#F4EFEA]/85 leading-relaxed"
                >
                  {msg}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Little Comfort Box */}
        <div className="lg:col-span-5 rounded-xl bg-[#18141B] border border-[#322937] p-7 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-[#D9B675] mb-1">
            <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
            <span>A Little Comfort Box</span>
          </div>
          <h3 className="font-display text-3xl text-[#F4EFEA] mb-5">
            Gentle Reminders
          </h3>
          <ul className="space-y-4">
            {COMFORT_BOX_NOTES.map((note, idx) => (
              <li
                key={idx}
                className="p-4 rounded-lg bg-[#110D13] border border-[#322937] font-display italic text-lg text-[#F4EFEA]/90 leading-snug"
              >
                “{note}”
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Choose Your Little Surprise */}
      <div className="mb-14">
        <p className="text-xs text-[#D9B675] mb-1">Mystery Collection</p>
        <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFEA] mb-6">
          Choose Your Little Surprise
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MYSTERY_ENVELOPES.map((env) => {
            const isOpen = openedEnvelopes.includes(env.id);
            return (
              <button
                key={env.id}
                type="button"
                onClick={() => toggleEnvelope(env.id)}
                className={`text-left rounded-xl p-6 border transition-all min-h-[170px] flex flex-col justify-between cursor-pointer ${
                  isOpen
                    ? 'archival-paper border-[#D9B675]/55'
                    : 'bg-[#18141B] border-[#322937] hover:border-[#D9B675]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs ${
                      isOpen ? 'text-[#8A2F42]' : 'text-[#D9B675]'
                    }`}
                  >
                    {env.label}
                  </span>
                  <Mail
                    className={`w-4 h-4 ${
                      isOpen ? 'text-[#8A2F42]' : 'text-[#D9B675]/75'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                {isOpen ? (
                  <p className="font-display italic text-lg text-[#221C19] leading-snug mt-3">
                    “{env.note}”
                  </p>
                ) : (
                  <p className="font-display text-xl text-[#F4EFEA] mt-3">
                    Tap to open {env.title.toLowerCase()}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Little Promises I Want to Keep */}
      <div className="mb-14">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs text-[#D9B675] mb-1">Tap any promise to keep it</p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFEA]">
              Little Promises I Want to Keep
            </h3>
          </div>
          <p className="text-xs text-[#E9CE99] tabular-nums inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{keptPromises.length} / {LITTLE_PROMISES.length} kept</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LITTLE_PROMISES.map((promise, idx) => {
            const sealed = keptPromises.includes(promise.id);
            return (
              <button
                key={promise.id}
                type="button"
                aria-pressed={sealed}
                onClick={() => togglePromise(promise.id)}
                className={`text-left rounded-xl p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                  sealed
                    ? 'bg-[#D9B675]/12 border-[#D9B675]/65'
                    : 'bg-[#18141B] border-[#322937] hover:border-[#D9B675]/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] tabular-nums text-[#D9B675]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                        sealed
                          ? 'bg-[#D9B675] border-[#D9B675] text-[#141013]'
                          : 'border-[#322937] text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <h4 className="font-display text-2xl text-[#F4EFEA] leading-snug mb-2">
                    {promise.title}
                  </h4>
                  <p className="text-sm text-[#F4EFEA]/75 leading-relaxed">
                    {promise.line}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#322937]/70 text-xs text-[#E9CE99]/80">
                  {sealed ? 'Saved in your keepsake list' : 'Tap to hold me to this'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Revisitable Letter shelf */}
      <div className="rounded-xl bg-[#18141B] border border-[#322937] p-7 mb-12">
        <p className="text-xs text-[#D9B675] mb-1">A Letter From Me</p>
        <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFEA] mb-3">
          {OPEN_WHEN_LETTERS[5].title}
        </h3>
        <div className="space-y-3 text-sm sm:text-base text-[#F4EFEA]/80 max-w-2xl leading-relaxed">
          {OPEN_WHEN_LETTERS[5].body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
        >
          <span>Now It&apos;s Your Turn to Ask</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
