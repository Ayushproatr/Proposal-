import { useEffect, useState } from 'react';
import { X, Copy, Check, RotateCcw } from 'lucide-react';
import type { StageId, StoryConfig } from '../types/story';
import {
  encodeStoryConfig,
  isValidFourDigitCode,
} from '../utils/proposalLogic';

interface PersonalizeDrawerProps {
  open: boolean;
  story: StoryConfig;
  onClose: () => void;
  onSaveStory: (next: StoryConfig) => void;
  onResetProgress: () => void;
  onJumpToStage: (stage: StageId) => void;
}

type DrawerTab = 'names' | 'chapters' | 'finale';

export function PersonalizeDrawer({
  open,
  story,
  onClose,
  onSaveStory,
  onResetProgress,
  onJumpToStage,
}: PersonalizeDrawerProps) {
  const [draft, setDraft] = useState<StoryConfig>(story);
  const [tab, setTab] = useState<DrawerTab>('names');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(story);
      setError(null);
      setSavedNotice(false);
    }
  }, [open, story]);

  if (!open) return null;

  const updateField = <K extends keyof StoryConfig>(
    key: K,
    value: StoryConfig[K],
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setError(null);
    setSavedNotice(false);
  };

  const handleSave = () => {
    if (!draft.herName.trim() || !draft.hisName.trim()) {
      setError('Please enter both names before saving.');
      return;
    }
    if (!isValidFourDigitCode(draft.secretCode)) {
      setError('The Chapter 5 lock code must be exactly 4 digits.');
      setTab('chapters');
      return;
    }
    onSaveStory({
      ...draft,
      herName: draft.herName.trim(),
      hisName: draft.hisName.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleCopyLink = async () => {
    if (!draft.herName.trim() || !draft.hisName.trim()) {
      setError('Please enter both names before copying your link.');
      setTab('names');
      return;
    }
    if (!isValidFourDigitCode(draft.secretCode)) {
      setError('Fix the 4-digit code before sharing your link.');
      setTab('chapters');
      return;
    }
    const cleanDraft: StoryConfig = {
      ...draft,
      herName: draft.herName.trim(),
      hisName: draft.hisName.trim(),
    };
    onSaveStory(cleanDraft);
    const encoded = encodeStoryConfig(cleanDraft);
    const url = `${window.location.origin}${window.location.pathname}#story=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.history.replaceState(null, '', `#story=${encoded}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Personalize your proposal story"
    >
      <div
        className="absolute inset-0 bg-[#0E0C0F]/72 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg h-full bg-[#151118] border-l border-[#322937] flex flex-col shadow-2xl">
        {/* Drawer header */}
        <div className="px-6 py-5 border-b border-[#322937] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-[#F4EFEA]">
              Personalize Your Story
            </h2>
            <p className="text-xs text-[#F4EFEA]/55">
              Customize every chapter, then copy a private link to send her.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalization panel"
            className="p-2 text-[#F4EFEA]/65 hover:text-[#F4EFEA] rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Segmented tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-[#322937]/70">
          <div className="flex items-center gap-1 p-1 bg-[#0E0C0F] rounded-lg">
            {(
              [
                ['names', 'Opening'],
                ['chapters', 'Letter & Lock'],
                ['finale', 'Proposal & Date'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  tab === id
                    ? 'bg-[#211B24] text-[#E9CE99]'
                    : 'text-[#F4EFEA]/60 hover:text-[#F4EFEA]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Form body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {tab === 'names' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cust-her-name"
                    className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                  >
                    Her Name
                  </label>
                  <input
                    id="cust-her-name"
                    type="text"
                    value={draft.herName}
                    onChange={(e) => updateField('herName', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-his-name"
                    className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="cust-his-name"
                    type="text"
                    value={draft.hisName}
                    onChange={(e) => updateField('hisName', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cust-dedication"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Opening Headline
                </label>
                <input
                  id="cust-dedication"
                  type="text"
                  value={draft.openingDedication}
                  onChange={(e) => updateField('openingDedication', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                />
              </div>

              <div>
                <label
                  htmlFor="cust-opening-note"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Opening Note
                </label>
                <textarea
                  id="cust-opening-note"
                  rows={3}
                  value={draft.openingNote}
                  onChange={(e) => updateField('openingNote', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA] resize-none"
                />
              </div>

              {/* Creator preview shortcuts */}
              <div className="pt-4 border-t border-[#322937]">
                <p className="text-xs text-[#D9B675] mb-2.5">
                  Creator preview (jump to inspect any chapter)
                </p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['chapter-1', 'Ch. 1'],
                      ['chapter-2', 'Ch. 2'],
                      ['chapter-3', 'Ch. 3'],
                      ['chapter-4', 'Ch. 13'],
                      ['chapter-5', 'Ch. 14'],
                      ['finale', 'Finale'],
                    ] as Array<[StageId, string]>
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onJumpToStage(id);
                        onClose();
                      }}
                      className="px-3 py-1.5 text-xs rounded border border-[#322937] hover:border-[#D9B675] text-[#F4EFEA]/80 hover:text-[#E9CE99] transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'chapters' && (
            <>
              <div>
                <label
                  htmlFor="cust-secret-code"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Final Lock 4-Digit Code (Chapter 14, e.g. an anniversary date)
                </label>
                <input
                  id="cust-secret-code"
                  type="text"
                  maxLength={4}
                  inputMode="numeric"
                  value={draft.secretCode}
                  onChange={(e) =>
                    updateField('secretCode', e.target.value.replace(/\D/g, '').slice(0, 4))
                  }
                  className="w-36 px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA] tabular-nums tracking-widest"
                />
              </div>

              <div>
                <label
                  htmlFor="cust-code-hint"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Hint for Final Lock Code
                </label>
                <input
                  id="cust-code-hint"
                  type="text"
                  value={draft.secretCodeHint}
                  onChange={(e) => updateField('secretCodeHint', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                />
              </div>

              <div className="space-y-2.5">
                <p className="text-xs text-[#F4EFEA]/75">
                  Four Clues Shown on the Final Lock (Digits 1–4)
                </p>
                {draft.secretCodeClues.map((clue, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs text-[#D9B675] tabular-nums w-6 shrink-0">
                      0{idx + 1}.
                    </span>
                    <input
                      type="text"
                      aria-label={`Lock clue ${idx + 1}`}
                      value={clue}
                      onChange={(e) => {
                        const nextClues = [...draft.secretCodeClues] as [
                          string,
                          string,
                          string,
                          string,
                        ];
                        nextClues[idx] = e.target.value;
                        updateField('secretCodeClues', nextClues);
                      }}
                      className="flex-1 px-3 py-2 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-xs text-[#F4EFEA]"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label
                  htmlFor="cust-letter-1"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Love Letter Closing (after wax seal breaks)
                </label>
                <textarea
                  id="cust-letter-1"
                  rows={5}
                  value={draft.letterClosingParagraphs.join('\n\n')}
                  onChange={(e) =>
                    updateField(
                      'letterClosingParagraphs',
                      e.target.value
                        .split(/\n{2,}/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA] resize-none"
                />
                <p className="mt-1 text-[11px] text-[#F4EFEA]/45">
                  Leave a blank line between paragraphs.
                </p>
              </div>
            </>
          )}

          {tab === 'finale' && (
            <>
              <div>
                <label
                  htmlFor="cust-finale-headline"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Proposal Question
                </label>
                <input
                  id="cust-finale-headline"
                  type="text"
                  value={draft.finaleHeadline}
                  onChange={(e) => updateField('finaleHeadline', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                />
              </div>

              <div>
                <label
                  htmlFor="cust-finale-message"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Message Beneath the Question
                </label>
                <textarea
                  id="cust-finale-message"
                  rows={3}
                  value={draft.finaleMessage}
                  onChange={(e) => updateField('finaleMessage', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cust-inv-date"
                    className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                  >
                    Date Night
                  </label>
                  <input
                    id="cust-inv-date"
                    type="text"
                    value={draft.invitationDate}
                    onChange={(e) => updateField('invitationDate', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-inv-time"
                    className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                  >
                    Time
                  </label>
                  <input
                    id="cust-inv-time"
                    type="text"
                    value={draft.invitationTime}
                    onChange={(e) => updateField('invitationTime', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cust-inv-place"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Location
                </label>
                <input
                  id="cust-inv-place"
                  type="text"
                  value={draft.invitationPlace}
                  onChange={(e) => updateField('invitationPlace', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                />
              </div>

              <div>
                <label
                  htmlFor="cust-inv-dress"
                  className="block text-xs text-[#F4EFEA]/75 mb-1.5"
                >
                  Dress Note
                </label>
                <input
                  id="cust-inv-dress"
                  type="text"
                  value={draft.invitationDress}
                  onChange={(e) => updateField('invitationDress', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#0E0C0F] border border-[#322937] focus:border-[#D9B675] text-sm text-[#F4EFEA]"
                />
              </div>
            </>
          )}

          {error && (
            <p className="text-xs text-[#E9A3B0]" role="alert">
              {error}
            </p>
          )}
          {savedNotice && (
            <p className="text-xs text-[#E9CE99]" role="status">
              Changes saved. Your story has been updated.
            </p>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-[#322937] space-y-2.5 bg-[#120E14]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 py-2.5 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#F4EFEA]/25 hover:border-[#D9B675] text-[#F4EFEA] text-sm rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#D9B675]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
          <p className="text-[11px] text-[#F4EFEA]/45 text-center leading-snug">
            Saves stay in this browser — use Copy Link to keep your custom code &amp; hints on another device.
          </p>
          <button
            type="button"
            onClick={() => {
              onResetProgress();
              onClose();
            }}
            className="w-full py-2 text-xs text-[#F4EFEA]/55 hover:text-[#E9A3B0] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Lock Progress (Test From Chapter 1)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
