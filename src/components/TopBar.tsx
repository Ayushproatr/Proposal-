import { Lock } from 'lucide-react';
import type { ExtendedStageId } from '../types/princess';

interface TopBarProps {
  currentStage: ExtendedStageId;
  finaleUnlocked: boolean;
  onNavigate: (stage: ExtendedStageId) => void;
  onLockedAttempt: (stageLabel: string) => void;
  onOpenAtlas: () => void;
}

const PRIMARY_LINKS: Array<{
  id: ExtendedStageId;
  label: string;
  requiresFinaleUnlock?: boolean;
}> = [
  { id: 'compatibility', label: 'Quiz' },
  { id: 'museum', label: 'Museum' },
  { id: 'achaaa', label: 'Achaaa' },
  { id: 'kiss-dept', label: 'Kiss Dept' },
  { id: 'scrapbook', label: 'Universe' },
  { id: 'finale', label: 'Final Page', requiresFinaleUnlock: true },
];

export function TopBar({
  currentStage,
  finaleUnlocked,
  onNavigate,
  onLockedAttempt,
  onOpenAtlas,
}: TopBarProps) {
  const isPrologue = currentStage === 'prologue';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isPrologue
          ? 'bg-gradient-to-b from-[#0E0C0F]/82 via-[#0E0C0F]/35 to-transparent'
          : 'bg-[#0E0C0F]/92 border-b border-[#322937]/75'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('prologue')}
          className="font-display text-xl sm:text-2xl font-medium tracking-tight text-[#F4EFEA] hover:text-[#E9CE99] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Before I Ask
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary chapters"
          className="hidden md:flex items-center gap-6 text-[13px] tracking-wide"
        >
          {PRIMARY_LINKS.map((link) => {
            const locked = Boolean(link.requiresFinaleUnlock && !finaleUnlocked);
            const active = currentStage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  if (locked) {
                    onLockedAttempt(link.label);
                  } else {
                    onNavigate(link.id);
                  }
                }}
                aria-current={active ? 'page' : undefined}
                aria-label={locked ? `${link.label} (locked)` : link.label}
                className={`inline-flex items-center gap-1.5 py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#E9CE99] border-[#D9B675]'
                    : locked
                      ? 'text-[#F4EFEA]/35 border-transparent hover:text-[#F4EFEA]/55'
                      : 'text-[#F4EFEA]/80 border-transparent hover:text-[#F4EFEA]'
                }`}
              >
                <span>{link.label}</span>
                {locked && <Lock className="w-3 h-3 opacity-60" aria-hidden="true" />}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action opening Chapter Atlas + Personalize */}
        <button
          type="button"
          onClick={onOpenAtlas}
          className="px-4 py-2 text-xs font-medium tracking-wide text-[#F4EFEA] border border-[#F4EFEA]/25 hover:border-[#D9B675] hover:text-[#E9CE99] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Chapters
        </button>
      </div>
    </header>
  );
}
