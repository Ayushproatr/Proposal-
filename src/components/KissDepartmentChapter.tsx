import { useState } from 'react';
import { ArrowRight, Heart, Truck, CalendarDays } from 'lucide-react';
import {
  KISS_CALENDAR_MESSAGES,
  KISS_COLLECTION_CARDS,
  KISS_DELIVERY_STAGES,
  KISS_EMERGENCY_STATUSES,
  KISS_REQUEST_TYPES,
  PRINCESS_IMAGES,
} from '../data/ownerConfig';
import { advanceKissDelivery } from '../utils/princessLogic';
import { SafeImage } from './SafeImage';
import { SecretTrigger } from './SecretTrigger';

interface KissDeptProps {
  requestCount: number;
  deliveryStage: number;
  discoveredSecrets: string[];
  onKissRequest: () => void;
  onAdvanceDelivery: (nextStage: number) => void;
  onDiscoverSecret: (id: string) => void;
  onContinue: () => void;
}

export function KissDepartmentChapter({
  requestCount,
  deliveryStage,
  discoveredSecrets,
  onKissRequest,
  onAdvanceDelivery,
  onDiscoverSecret,
  onContinue,
}: KissDeptProps) {
  const [selectedRequestMsg, setSelectedRequestMsg] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(14);
  const [statusIndex, setStatusIndex] = useState<number>(0);

  const handleRequest = (response: string) => {
    setSelectedRequestMsg(response);
    onKissRequest();
  };

  const handleAdvanceStatus = () => {
    setStatusIndex((prev) => (prev + 1) % KISS_EMERGENCY_STATUSES.length);
  };

  const calendarDays = Array.from({ length: 28 }, (_, i) => i + 1);
  const dayMessage =
    KISS_CALENDAR_MESSAGES[selectedDay] ??
    `Day ${selectedDay}: an ordinary date upgraded by a quiet thought of you and one reserved forehead kiss.`;

  return (
    <section
      data-testid="screen-kiss-dept"
      className="relative z-10 min-h-screen w-full pt-24 pb-24"
      style={{
        background:
          'linear-gradient(180deg, #1B0911 0%, #260D19 42%, #14080E 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 animate-fade-up">
        {/* Highlight Velvet Hero */}
        <div className="relative rounded-xl overflow-hidden border border-[#F2A6B8]/25 mb-12 aspect-[16/7] min-h-[260px]">
          <SafeImage
            src={PRINCESS_IMAGES.kissDept}
            alt="Raspberry, blush, and deep burgundy velvet with fresh garden roses and crystal glasses"
            className="w-full h-full object-cover"
            fallbackLabel="The Kiss Department"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(27,9,17,0.22) 0%, rgba(27,9,17,0.88) 100%)',
            }}
          />
          <div className="absolute bottom-0 inset-x-0 p-7 sm:p-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs tracking-wide text-[#F7B8C8] mb-2">
                Chapter 08 · Official Highlight Wing
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#FFF4F6] leading-tight">
                The Kiss Department
              </h2>
            </div>
            <SecretTrigger
              secretId="sec-kiss"
              discovered={discoveredSecrets.includes('sec-kiss')}
              onDiscover={onDiscoverSecret}
              label="Open blush envelope"
            />
          </div>
        </div>

        {/* Portal + Emergency Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Kiss Request Portal */}
          <div className="lg:col-span-7 rounded-xl bg-[#2E111E]/90 border border-[#F2A6B8]/25 p-7">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-xs text-[#F7B8C8] mb-1">Interactive Desk</p>
                <h3 className="font-display text-3xl text-[#FFF4F6]">
                  Kiss Request Portal
                </h3>
              </div>
              <span className="text-xs text-[#F7B8C8]/85 tabular-nums">
                {requestCount} filed
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {KISS_REQUEST_TYPES.map((req) => (
                <button
                  key={req.id}
                  type="button"
                  onClick={() => handleRequest(req.response)}
                  className="text-left px-4 py-3.5 rounded-lg bg-[#3B1526] hover:bg-[#4A1B30] border border-[#F2A6B8]/25 hover:border-[#F7B8C8]/65 text-sm text-[#FFF4F6] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>{req.label}</span>
                  <Heart className="w-4 h-4 text-[#F2A6B8] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="min-h-[54px] p-4 rounded-lg bg-[#1A0911]/75 border border-[#F2A6B8]/20">
              <p
                aria-live="polite"
                className="font-display italic text-xl text-[#FFD6DF]"
              >
                {selectedRequestMsg
                  ? `“${selectedRequestMsg}”`
                  : 'Select a kiss request above to file official paperwork.'}
              </p>
            </div>
          </div>

          {/* Kiss Emergency System */}
          <div className="lg:col-span-5 rounded-xl bg-[#290F1B]/90 border border-[#F2A6B8]/25 p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#F7B8C8] mb-1">Affection Monitor</p>
              <h3 className="font-display text-3xl text-[#FFF4F6] mb-4">
                Kiss Emergency System
              </h3>
              <p
                aria-live="polite"
                className="font-display italic text-2xl text-[#FFD6DF] leading-snug mb-6"
              >
                “{KISS_EMERGENCY_STATUSES[statusIndex]}”
              </p>
            </div>

            <button
              type="button"
              onClick={handleAdvanceStatus}
              className="w-full py-3 px-4 rounded-md bg-[#C84C6E] hover:bg-[#D95B7E] text-[#FFF8FA] text-sm font-medium transition-colors cursor-pointer"
            >
              Run Affection Status Check
            </button>
          </div>
        </div>

        {/* The Kiss Collection (6 cards) */}
        <div className="mb-14">
          <p className="text-xs tracking-wide text-[#F7B8C8] mb-2">
            Signature Archive
          </p>
          <h3 className="font-display text-3xl sm:text-4xl text-[#FFF4F6] mb-6">
            The Kiss Collection
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {KISS_COLLECTION_CARDS.map((card) => (
              <article
                key={card.id}
                className="rounded-xl bg-[#2A101C]/85 border border-[#F2A6B8]/20 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#F2A6B8] mb-2">{card.subtitle}</p>
                  <h4 className="font-display text-2xl text-[#FFF4F6] leading-snug mb-3">
                    {card.title}
                  </h4>
                  <p className="text-sm text-[#FDE8ED]/78 leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#F2A6B8]/15 text-xs font-display italic text-[#F7B8C8]/75">
                  {card.sealLabel}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Calendar + Delivery Tracker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Kiss Calendar */}
          <div className="lg:col-span-7 rounded-xl bg-[#2A101C]/85 border border-[#F2A6B8]/25 p-7">
            <div className="flex items-center gap-2 text-[#F7B8C8] text-xs mb-1">
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Interactive Month</span>
            </div>
            <h3 className="font-display text-3xl text-[#FFF4F6] mb-5">
              The Kiss Calendar
            </h3>

            <div className="grid grid-cols-7 gap-2 mb-5">
              {calendarDays.map((day) => {
                const isSelected = selectedDay === day;
                const hasNote = Boolean(KISS_CALENDAR_MESSAGES[day]);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    aria-label={`Select day ${day}${hasNote ? ' (special note)' : ''}`}
                    className={`aspect-square rounded-md text-xs tabular-nums transition-colors cursor-pointer border ${
                      isSelected
                        ? 'bg-[#D95B7E] border-[#FFD6DF] text-[#FFF8FA] font-semibold'
                        : hasNote
                          ? 'bg-[#46182C] border-[#F2A6B8]/35 text-[#FFD6DF] hover:bg-[#5B1F3A]'
                          : 'bg-[#1D0B13] border-transparent text-[#FDE8ED]/60 hover:border-[#F2A6B8]/30'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-lg bg-[#1A0911]/80 border border-[#F2A6B8]/20">
              <p className="text-xs text-[#F2A6B8] tabular-nums mb-1">
                Day {selectedDay} Note
              </p>
              <p
                aria-live="polite"
                className="font-display italic text-xl text-[#FFF4F6]"
              >
                “{dayMessage}”
              </p>
            </div>
          </div>

          {/* Delivery Tracker */}
          <div className="lg:col-span-5 rounded-xl bg-[#2A101C]/85 border border-[#F2A6B8]/25 p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#F7B8C8] text-xs mb-1">
                <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Fictional Dispatch</span>
              </div>
              <h3 className="font-display text-3xl text-[#FFF4F6] mb-5">
                Kiss Delivery Status
              </h3>

              <ol className="space-y-3 mb-6">
                {KISS_DELIVERY_STAGES.map((stage, idx) => {
                  const active = idx === deliveryStage;
                  const done = idx < deliveryStage;
                  return (
                    <li
                      key={stage.step}
                      className={`p-3.5 rounded-lg border transition-colors ${
                        active
                          ? 'bg-[#4B1A30] border-[#F7B8C8]/65'
                          : done
                            ? 'bg-[#210D16] border-[#F2A6B8]/25'
                            : 'bg-[#1A0911]/60 border-transparent opacity-65'
                      }`}
                    >
                      <p className="text-xs text-[#F7B8C8] tabular-nums">
                        {stage.step} · {stage.title}
                      </p>
                      <p className="text-xs text-[#FDE8ED]/80 mt-0.5 leading-relaxed">
                        {stage.detail}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>

            <button
              type="button"
              onClick={() => onAdvanceDelivery(advanceKissDelivery(deliveryStage))}
              className="w-full py-3 px-4 rounded-md border border-[#F7B8C8]/45 hover:bg-[#4B1A30] text-[#FFF4F6] text-sm transition-colors cursor-pointer"
            >
              Advance Dispatch Stage
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#F2A6B8] hover:bg-[#FFD0DC] text-[#240B15] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
          >
            <span>Open Our Little Universe Scrapbook</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
