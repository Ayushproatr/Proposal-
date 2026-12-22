import { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { SECRET_SURPRISES } from '../data/ownerConfig';

interface SecretTriggerProps {
  secretId: string;
  discovered: boolean;
  onDiscover: (secretId: string) => void;
  label?: string;
}

export function SecretTrigger({
  secretId,
  discovered,
  onDiscover,
  label = 'Open hidden note',
}: SecretTriggerProps) {
  const [open, setOpen] = useState(false);
  const secret = SECRET_SURPRISES.find((s) => s.id === secretId);
  if (!secret) return null;

  const handleOpen = () => {
    onDiscover(secretId);
    setOpen(true);
  };

  return (
    <div className="inline-flex items-center">
      <button
        type="button"
        onClick={handleOpen}
        aria-label={discovered ? `${secret.title} (discovered)` : label}
        title={discovered ? secret.title : label}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs transition-colors cursor-pointer ${
          discovered
            ? 'border-[#D9B675]/45 text-[#E9CE99] bg-[#D9B675]/10'
            : 'border-[#F4EFEA]/20 text-[#F4EFEA]/60 hover:border-[#D9B675]/60 hover:text-[#E9CE99]'
        }`}
      >
        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{discovered ? secret.title : 'Psst…'}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={secret.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
        >
          <div
            className="absolute inset-0 bg-[#0E0C0F]/75 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 max-w-md w-full archival-paper rounded-xl p-8 text-center shadow-2xl border border-[#D9B675]/40">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close secret note"
              className="absolute top-3.5 right-3.5 p-2 text-[#5E4E46] hover:text-[#221C19] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="text-xs font-sans text-[#8A2F42] tracking-wide mb-2">
              Hidden Discovery · {secret.locationLabel}
            </p>
            <h3 className="font-display text-3xl text-[#221C19] mb-4">
              {secret.title}
            </h3>
            <p className="font-display italic text-2xl text-[#3E322C] leading-snug mb-6">
              “{secret.message}”
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-6 py-2.5 bg-[#221C19] text-[#F6F0E6] text-xs font-sans rounded-md hover:bg-[#3A2F2A] transition-colors cursor-pointer"
            >
              Keep This Secret
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
