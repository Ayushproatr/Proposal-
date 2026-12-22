import { useEffect, useState } from 'react';
import { ArrowRight, Plus, Shuffle, PencilLine, MapPin, CalendarHeart } from 'lucide-react';
import {
  COMPLIMENT_CATEGORIES,
  INITIAL_COMPLIMENTS,
  PRINCESS_IMAGES,
  SCRAPBOOK_ENTRIES,
} from '../data/ownerConfig';
import type { ComplimentCategory, ComplimentItem } from '../types/princess';
import { computeDaysSince, pickRandomCompliment } from '../utils/princessLogic';
import { SafeImage } from './SafeImage';
import { SecretTrigger } from './SecretTrigger';

const FIRST_MET_STORAGE_KEY = 'princess_first_met_date_v1';

interface ScrapbookProps {
  customCompliments: ComplimentItem[];
  scrapbookEdits: Record<string, { date?: string; location?: string; note?: string }>;
  discoveredSecrets: string[];
  onAddCompliment: (item: ComplimentItem) => void;
  onUpdateScrapbookEntry: (
    id: string,
    patch: { date?: string; location?: string; note?: string },
  ) => void;
  onDiscoverSecret: (id: string) => void;
  onContinue: () => void;
}

export function ScrapbookUniverseChapter({
  customCompliments,
  scrapbookEdits,
  discoveredSecrets,
  onAddCompliment,
  onUpdateScrapbookEntry,
  onDiscoverSecret,
  onContinue,
}: ScrapbookProps) {
  const allCompliments = [...INITIAL_COMPLIMENTS, ...customCompliments];
  const [category, setCategory] = useState<ComplimentCategory>('All');
  const [featured, setFeatured] = useState<ComplimentItem>(allCompliments[0]);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [newComplimentText, setNewComplimentText] = useState('');
  const [newComplimentCat, setNewComplimentCat] = useState<
    Exclude<ComplimentCategory, 'All'>
  >('Ordinary moments');
  const [firstMetDate, setFirstMetDate] = useState<string>(() => {
    try {
      return window.localStorage.getItem(FIRST_MET_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    try {
      if (firstMetDate) {
        window.localStorage.setItem(FIRST_MET_STORAGE_KEY, firstMetDate);
      } else {
        window.localStorage.removeItem(FIRST_MET_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [firstMetDate]);

  useEffect(() => {
    if (!firstMetDate) return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, [firstMetDate]);

  const elapsed = firstMetDate ? computeDaysSince(firstMetDate, nowMs) : null;

  const handleRemindAgain = () => {
    const next = pickRandomCompliment(allCompliments, featured?.id ?? null, category);
    if (next) setFeatured(next);
  };

  const handleCategoryChange = (nextCat: ComplimentCategory) => {
    setCategory(nextCat);
    const next = pickRandomCompliment(allCompliments, featured?.id ?? null, nextCat);
    if (next) setFeatured(next);
  };

  const handleAddCompliment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newComplimentText.trim();
    if (!cleaned) return;
    const item: ComplimentItem = {
      id: `custom-${Date.now()}`,
      category: newComplimentCat,
      text: cleaned,
    };
    onAddCompliment(item);
    if (category !== 'All' && category !== newComplimentCat) {
      setCategory('All');
    }
    setFeatured(item);
    setNewComplimentText('');
  };

  return (
    <section
      data-testid="screen-scrapbook"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-24 animate-fade-up"
    >
      {/* Scrapbook Hero */}
      <div className="relative rounded-xl overflow-hidden border border-[#322937] mb-8 aspect-[16/7] min-h-[260px]">
        <SafeImage
          src={PRINCESS_IMAGES.scrapbook}
          alt="Overhead editorial view of an open archival ivory scrapbook album with dried rose petals"
          className="w-full h-full object-cover"
          fallbackLabel="Our Little Universe"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,12,15,0.22) 0%, rgba(14,12,15,0.88) 100%)',
          }}
        />
        <div className="absolute bottom-0 inset-x-0 p-7 sm:p-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-wide text-[#D9B675] mb-2">
              Chapter 09 · Digital Memory Archive
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFEA] leading-tight">
              Our Little Universe
            </h2>
          </div>
          <SecretTrigger
            secretId="sec-scrapbook"
            discovered={discoveredSecrets.includes('sec-scrapbook')}
            onDiscover={onDiscoverSecret}
            label="Open hidden compliment"
          />
        </div>
      </div>

      {/* Optional "Since the Day We Met" keepsake counter (blank until set) */}
      <div className="rounded-xl bg-[#18141B] border border-[#322937] p-5 sm:p-6 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#D9B675]/12 border border-[#D9B675]/35 flex items-center justify-center shrink-0">
            <CalendarHeart className="w-4 h-4 text-[#D9B675]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-[#D9B675] mb-0.5">Since the Day We Met</p>
            {elapsed ? (
              <p className="font-display text-2xl sm:text-3xl text-[#F4EFEA] tabular-nums leading-snug">
                {elapsed.days.toLocaleString()} {elapsed.days === 1 ? 'day' : 'days'} &amp; {elapsed.hours} {elapsed.hours === 1 ? 'hour' : 'hours'} of knowing you
              </p>
            ) : (
              <p className="text-sm text-[#F4EFEA]/70 leading-relaxed">
                Pick the real date you first met to keep a gentle day counter here (saved only on this device).
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <label htmlFor="first-met-date" className="sr-only">
            Date you first met
          </label>
          <input
            id="first-met-date"
            type="date"
            max={new Date().toISOString().slice(0, 10)}
            value={firstMetDate}
            onChange={(e) => setFirstMetDate(e.target.value)}
            className="px-3 py-2 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-xs text-[#F4EFEA] tabular-nums"
          />
          {firstMetDate && (
            <button
              type="button"
              onClick={() => setFirstMetDate('')}
              className="text-xs text-[#F4EFEA]/55 hover:text-[#E9CE99] px-2 py-2 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Scrapbook Editable Memory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {SCRAPBOOK_ENTRIES.map((entry, idx) => {
          const edit = scrapbookEdits[entry.id] ?? {};
          const isEditing = editingEntryId === entry.id;

          return (
            <article
              key={entry.id}
              className="rounded-xl bg-[#18141B] border border-[#322937] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#D9B675] mb-2 tabular-nums">
                  <span>0{idx + 1} · {edit.date || entry.datePlaceholder}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingEntryId(isEditing ? null : entry.id)
                    }
                    aria-label={`Edit ${entry.title}`}
                    className="inline-flex items-center gap-1 text-[#F4EFEA]/55 hover:text-[#E9CE99] cursor-pointer"
                  >
                    <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isEditing ? 'Done' : 'Edit'}</span>
                  </button>
                </div>

                <h3 className="font-display text-2xl text-[#F4EFEA] leading-snug mb-1.5">
                  {entry.title}
                </h3>
                <p className="inline-flex items-center gap-1.5 text-xs text-[#F4EFEA]/50 mb-3">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{edit.location || entry.locationPlaceholder}</span>
                </p>
                <p className="text-sm text-[#F4EFEA]/75 leading-relaxed mb-4">
                  {entry.story}
                </p>

                {!isEditing ? (
                  <p className="font-display italic text-base text-[#E9CE99]/80 border-t border-[#322937] pt-3">
                    {edit.note || entry.notePlaceholder}
                  </p>
                ) : (
                  <div className="space-y-2.5 border-t border-[#322937] pt-3">
                    <input
                      type="text"
                      value={edit.date ?? ''}
                      onChange={(e) =>
                        onUpdateScrapbookEntry(entry.id, { date: e.target.value })
                      }
                      placeholder={entry.datePlaceholder}
                      className="w-full px-3 py-1.5 rounded bg-[#0E0C0F] border border-[#322937] text-xs text-[#F4EFEA]"
                    />
                    <input
                      type="text"
                      value={edit.location ?? ''}
                      onChange={(e) =>
                        onUpdateScrapbookEntry(entry.id, { location: e.target.value })
                      }
                      placeholder={entry.locationPlaceholder}
                      className="w-full px-3 py-1.5 rounded bg-[#0E0C0F] border border-[#322937] text-xs text-[#F4EFEA]"
                    />
                    <textarea
                      rows={2}
                      value={edit.note ?? ''}
                      onChange={(e) =>
                        onUpdateScrapbookEntry(entry.id, { note: e.target.value })
                      }
                      placeholder={entry.notePlaceholder}
                      className="w-full px-3 py-1.5 rounded bg-[#0E0C0F] border border-[#322937] text-xs text-[#F4EFEA] resize-none"
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* 101 Little Reasons Compliment Experience */}
      <div className="border-t border-[#322937] pt-14 mb-12">
        <div className="max-w-2xl mb-7">
          <p className="text-xs tracking-wide text-[#D9B675] mb-2">
            Editable Compliment Library · {allCompliments.length} saved notes
          </p>
          <h3 className="font-display text-3xl sm:text-4xl text-[#F4EFEA] mb-3">
            101 Little Reasons You&apos;re My Favourite Person
          </h3>
          <p className="text-sm text-[#F4EFEA]/70 leading-relaxed">
            No filler lines — just genuine little observations you can filter, randomize, and keep adding to over time.
          </p>
        </div>

        {/* Category segmented buttons */}
        <div className="flex flex-wrap gap-2 mb-7">
          {COMPLIMENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-md text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#D9B675] border-[#D9B675] text-[#141013] font-medium'
                  : 'bg-[#18141B] border-[#322937] text-[#F4EFEA]/75 hover:border-[#D9B675]/55'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured compliment card */}
        <div className="archival-paper rounded-xl p-8 sm:p-11 border border-[#D9B675]/45 text-center mb-8">
          <p className="text-xs font-sans text-[#8A2F42] mb-3">
            {featured.category}
          </p>
          <p
            key={featured.id}
            aria-live="polite"
            className="animate-fade-up font-display italic text-2xl sm:text-4xl text-[#221C19] leading-snug max-w-2xl mx-auto mb-7"
          >
            “{featured.text}”
          </p>
          <button
            type="button"
            onClick={handleRemindAgain}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#221C19] hover:bg-[#3A2F2A] text-[#F6F0E6] text-sm font-sans font-medium rounded-md transition-colors cursor-pointer"
          >
            <Shuffle className="w-4 h-4" aria-hidden="true" />
            <span>Remind Me Again</span>
          </button>
        </div>

        {/* Owner-editable compliment adder */}
        <form
          onSubmit={handleAddCompliment}
          className="rounded-xl bg-[#18141B] border border-[#322937] p-5 sm:p-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
        >
          <select
            aria-label="Compliment category"
            value={newComplimentCat}
            onChange={(e) =>
              setNewComplimentCat(e.target.value as Exclude<ComplimentCategory, 'All'>)
            }
            className="px-3 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] text-xs text-[#F4EFEA]"
          >
            {COMPLIMENT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newComplimentText}
            onChange={(e) => setNewComplimentText(e.target.value)}
            placeholder="Add another personal reason..."
            className="flex-1 px-4 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA] placeholder:text-[#F4EFEA]/35"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Reason</span>
          </button>
        </form>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
        >
          <span>Visit Your Personal Space</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
