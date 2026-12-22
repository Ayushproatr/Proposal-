import { X, Lock, Check, Settings2, Sparkles } from 'lucide-react';
import { SECRET_SURPRISES, UNIVERSE_CHAPTERS } from '../data/ownerConfig';
import type { ExtendedStageId } from '../types/princess';

interface ChapterAtlasDrawerProps {
  open: boolean;
  currentStage: ExtendedStageId;
  unlockedStages: ExtendedStageId[];
  visitedChapters: ExtendedStageId[];
  discoveredSecrets: string[];
  collectedKeysCount: number;
  onClose: () => void;
  onNavigate: (stage: ExtendedStageId) => void;
  onOpenPersonalize: () => void;
  onLockedAttempt: (title: string) => void;
}

export function ChapterAtlasDrawer({
  open,
  currentStage,
  unlockedStages,
  visitedChapters,
  discoveredSecrets,
  collectedKeysCount,
  onClose,
  onNavigate,
  onOpenPersonalize,
  onLockedAttempt,
}: ChapterAtlasDrawerProps) {
  if (!open) return null;

  const groups: Array<{ id: 'story' | 'universe' | 'finale'; title: string }> = [
    { id: 'story', title: 'Opening & Locks' },
    { id: 'universe', title: 'The Princess Universe' },
    { id: 'finale', title: 'The Theatre Finale' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Chapter Atlas"
    >
      <div
        className="absolute inset-0 bg-[#0E0C0F]/72 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md h-full bg-[#130F16] border-l border-[#322937] flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-[#322937] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-[#F4EFEA]">
              Our Little Universe
            </h2>
            <p className="text-xs text-[#E9CE99] tabular-nums flex items-center gap-1.5 mt-0.5">
              <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>
                {collectedKeysCount} / 5 keys · {discoveredSecrets.length} / {SECRET_SURPRISES.length} hidden notes found
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chapter menu"
            className="p-2 text-[#F4EFEA]/65 hover:text-[#F4EFEA] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="text-xs tracking-wide text-[#F4EFEA]/45 mb-2.5">
                {group.title}
              </h3>
              <ul className="space-y-1.5">
                {UNIVERSE_CHAPTERS.filter((c) => c.group === group.id).map((chapter) => {
                  const isFinaleLocked =
                    (chapter.id === 'finale' || chapter.id === 'epilogue') &&
                    !unlockedStages.includes(chapter.id);
                  const active = currentStage === chapter.id;
                  const visited = visitedChapters.includes(chapter.id);

                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => {
                          if (isFinaleLocked) {
                            onLockedAttempt(chapter.title);
                            return;
                          }
                          onNavigate(chapter.id);
                          onClose();
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          active
                            ? 'bg-[#D9B675]/15 border-[#D9B675]/60 text-[#FBF7F0]'
                            : isFinaleLocked
                              ? 'bg-[#0E0C0F]/40 border-transparent text-[#F4EFEA]/35 hover:text-[#F4EFEA]/55'
                              : 'bg-transparent border-transparent hover:bg-[#1E1822] text-[#F4EFEA]/85'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] tabular-nums text-[#D9B675]/80">
                              {chapter.numeral}
                            </span>
                            <span className="text-sm font-medium truncate">
                              {chapter.title}
                            </span>
                          </div>
                          <p className="text-xs text-[#F4EFEA]/45 truncate pl-6">
                            {chapter.tagline}
                          </p>
                        </div>
                        <span className="shrink-0">
                          {isFinaleLocked ? (
                            <Lock className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                          ) : visited ? (
                            <Check className="w-3.5 h-3.5 text-[#D9B675]" aria-hidden="true" />
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-[#322937] bg-[#100C13]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPersonalize();
            }}
            className="w-full py-2.5 px-4 rounded-md border border-[#F4EFEA]/25 hover:border-[#D9B675] text-sm text-[#F4EFEA] hover:text-[#E9CE99] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Settings2 className="w-4 h-4" aria-hidden="true" />
            <span>Personalize &amp; Owner Controls</span>
          </button>
        </div>
      </div>
    </div>
  );
}
