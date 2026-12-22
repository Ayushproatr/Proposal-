import { useEffect, useRef, useState } from 'react';
import { Heart, ArrowRight, MailOpen, MessageCircleHeart } from 'lucide-react';
import {
  FINAL_CONFESSION_PARAGRAPHS,
  PRINCESS_IMAGES,
} from '../data/ownerConfig';
import type { DreamDateChoices } from '../types/princess';
import type { StoryConfig } from '../types/story';
import { SafeImage } from './SafeImage';

interface FinaleProposalProps {
  story: StoryConfig;
  dreamDate: DreamDateChoices;
  savedAlternativeNote: string;
  onSaveAlternativeNote: (note: string) => void;
  onAccept: () => void;
  onGoToEpilogue: () => void;
}

type FinalePhase = 'sealed' | 'letter' | 'question' | 'say-first' | 'celebrating';

const FIVE_LITTLE_TRUTHS = [
  'You made ordinary days softer.',
  'Your honesty makes me want to be better.',
  'Even your quiet moods feel worth showing up for.',
  'You never have to shrink yourself around me.',
  'I still want to ask you properly.',
] as const;

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  alpha: number;
  kind: 'petal' | 'gold';
}

export function FinaleProposal({
  story,
  dreamDate,
  savedAlternativeNote,
  onSaveAlternativeNote,
  onAccept,
  onGoToEpilogue,
}: FinaleProposalProps) {
  const [phase, setPhase] = useState<FinalePhase>('sealed');
  const [curtainsOpening, setCurtainsOpening] = useState(false);
  const [draftNote, setDraftNote] = useState(savedAlternativeNote);
  const [noteSaved, setNoteSaved] = useState(false);
  const [truthIndex, setTruthIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setDraftNote(savedAlternativeNote);
  }, [savedAlternativeNote]);

  // Lightweight poetic whisper rotation on the question screen (respects reduced motion)
  useEffect(() => {
    if (phase !== 'question') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setTruthIndex((prev) => (prev + 1) % FIVE_LITTLE_TRUTHS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Rose-petal & champagne-gold particle shower on YES (capped to ~280 frames)
  useEffect(() => {
    if (phase !== 'celebrating') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const petals: Petal[] = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: -Math.random() * canvas.height * 0.55,
      vx: (Math.random() - 0.5) * 1.15,
      vy: 1.1 + Math.random() * 1.85,
      size: i % 3 === 0 ? 3 + Math.random() * 3.5 : 7 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      alpha: 0.65 + Math.random() * 0.35,
      kind: i % 3 === 0 ? 'gold' : 'petal',
    }));

    let frame = 0;
    const maxFrames = 240;
    let rafId = 0;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const fadeOut = frame > maxFrames - 60 ? (maxFrames - frame) / 60 : 1;

      for (const p of petals) {
        p.x += p.vx + Math.sin(frame * 0.02 + p.rot) * 0.35;
        p.y += p.vy;
        p.rot += p.vr;

        if (p.y > canvas.height + 24 && frame < maxFrames - 70) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha * fadeOut);
        if (p.kind === 'gold') {
          ctx.fillStyle = '#F2D8A2';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.size > 10 ? '#E38CA0' : '#CC506B';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (frame < maxFrames) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [phase]);

  const handleAccept = () => {
    setCurtainsOpening(true);
    setPhase('celebrating');
    onAccept();
  };

  const handleSaveThought = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftNote.trim();
    if (!cleaned) return;
    onSaveAlternativeNote(cleaned);
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 3000);
  };

  return (
    <section
      data-testid="screen-finale"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-20 px-5 sm:px-8 overflow-hidden bg-[#0A0306]"
    >
      {/* Opulent deep burgundy theatre backdrop */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={PRINCESS_IMAGES.finaleTheatre}
          alt="Intimate burgundy velvet theatre stage illuminated by a champagne spotlight"
          priority
          className="w-full h-full object-cover"
          fallbackLabel="The Page I Saved for Last"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(72,12,30,0.28) 0%, rgba(10,3,6,0.78) 65%, rgba(8,2,5,0.94) 100%)',
          }}
        />
      </div>

      {/* Rose-petal & champagne-gold particle celebration canvas */}
      {phase === 'celebrating' && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 z-10 pointer-events-none"
        />
      )}

      {/* Animated parting velvet curtains on YES celebration */}
      {phase === 'celebrating' && curtainsOpening && (
        <div className="fixed inset-0 z-30 pointer-events-none flex overflow-hidden" aria-hidden="true">
          <div className="w-1/2 h-full theatre-curtain-fabric curtain-open-left border-r border-[#D9B675]/40" />
          <div className="w-1/2 h-full theatre-curtain-fabric curtain-open-right border-l border-[#D9B675]/40" />
        </div>
      )}

      <div className="relative z-20 max-w-3xl w-full mx-auto">
        {/* PHASE 1: Sealed Burgundy Envelope */}
        {phase === 'sealed' && (
          <div className="text-center animate-fade-up py-12">
            <p className="text-xs tracking-[0.22em] text-[#D9B675] uppercase mb-4">
              Final Chapter · Private Theatre Screening
            </p>
            <h1
              className="font-display text-[#FBF4F0] font-normal leading-tight mb-6"
              style={{
                fontSize: 'clamp(2.5rem, 5.4vw, 4.4rem)',
                textWrap: 'balance',
              }}
            >
              The Page I Saved for Last
            </h1>
            <p className="text-sm sm:text-base text-[#F4E6E8]/75 max-w-lg mx-auto leading-relaxed mb-10">
              Every chapter, lock, exhibit, and little joke led quietly to this single envelope resting beneath the spotlight.
            </p>

            {/* Sealed Envelope Card */}
            <div className="max-w-md mx-auto rounded-xl bg-gradient-to-br from-[#3B0D1D] via-[#260812] to-[#1A050C] border border-[#D9B675]/45 p-10 shadow-[0_32px_80px_rgba(0,0,0,0.65)] mb-8">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#8A1F38] border-2 border-[#D9B675] flex items-center justify-center shadow-lg mb-5">
                <MailOpen className="w-6 h-6 text-[#FBF4F0]" aria-hidden="true" />
              </div>
              <p className="font-display italic text-2xl text-[#F7ECE6] mb-1">
                For {story.herName}
              </p>
              <p className="text-xs text-[#D9B675]/80">
                Sealed with honesty &amp; affection
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPhase('letter')}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#D9B675] hover:bg-[#E9CE99] text-[#19090F] text-sm font-medium rounded-md transition-colors shadow-[0_12px_36px_rgba(217,182,117,0.3)] cursor-pointer min-h-[48px]"
            >
              <span>Open Your Letter</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* PHASE 2: Heartfelt Personal Confession */}
        {phase === 'letter' && (
          <div className="archival-paper rounded-xl p-8 sm:p-14 border border-[#D9B675]/55 shadow-[0_36px_90px_rgba(0,0,0,0.72)] animate-fade-up">
            <p className="text-xs font-sans tracking-wide text-[#8A2F42] mb-6">
              The Page I Saved for Last
            </p>
            <div className="space-y-4 font-display text-xl sm:text-[23px] text-[#221817] leading-relaxed mb-10">
              {FINAL_CONFESSION_PARAGRAPHS.map((line, i) => (
                <p key={i} className={i === 0 ? 'italic text-2xl text-[#8A2F42]' : ''}>
                  {line}
                </p>
              ))}
            </div>
            <div className="pt-6 border-t border-[#221817]/15 flex justify-center">
              <button
                type="button"
                onClick={() => setPhase('question')}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#3A0E1E] hover:bg-[#4F152A] text-[#FBF4F0] text-sm font-sans font-medium rounded-md transition-colors cursor-pointer min-h-[46px]"
              >
                <span>Read the Last Question</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* PHASE 3: The Question */}
        {phase === 'question' && (
          <div className="text-center animate-fade-up py-10">
            <p className="text-xs tracking-[0.22em] text-[#D9B675] uppercase mb-3">
              {story.keyWords.join(' · ')}
            </p>
            <p
              key={truthIndex}
              aria-live="polite"
              className="font-display italic text-lg sm:text-xl text-[#F2DCE0]/85 mb-6 min-h-[28px]"
            >
              “{FIVE_LITTLE_TRUTHS[truthIndex]}”
            </p>
            <h1
              className="font-display text-[#FFF6F2] font-normal leading-[1.1] tracking-tight mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              {story.finaleHeadline}
            </h1>
            {story.finaleMessage && (
              <p className="text-sm sm:text-base text-[#F4E6E8]/78 max-w-xl mx-auto leading-relaxed mb-10">
                {story.finaleMessage}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleAccept}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#D9B675] hover:bg-[#E9CE99] text-[#1A080E] text-sm sm:text-base font-medium rounded-md transition-colors shadow-[0_14px_40px_rgba(217,182,117,0.34)] cursor-pointer min-h-[50px] whitespace-nowrap"
              >
                <Heart className="w-4 h-4 fill-[#8A1F38] text-[#8A1F38]" aria-hidden="true" />
                <span>Yes, My Little Baby ❤️</span>
              </button>

              <button
                type="button"
                onClick={() => setPhase('say-first')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 border border-[#F4EFEA]/35 hover:border-[#D9B675]/75 bg-[#19060C]/70 text-[#FBF4F0] text-sm rounded-md transition-colors cursor-pointer min-h-[50px] whitespace-nowrap"
              >
                <MessageCircleHeart className="w-4 h-4 text-[#D9B675]" aria-hidden="true" />
                <span>I Have Something to Say First...</span>
              </button>
            </div>
          </div>
        )}

        {/* PHASE 4: Gentle Open Response Space (Zero pressure or punishment!) */}
        {phase === 'say-first' && (
          <div className="max-w-xl mx-auto rounded-xl bg-[#1A070E]/92 border border-[#D9B675]/40 p-8 sm:p-10 animate-fade-up">
            <p className="text-xs text-[#D9B675] mb-2">
              Always safe to speak honestly
            </p>
            <h2 className="font-display text-3xl text-[#FBF4F0] mb-3">
              Take all the time you want
            </h2>
            <p className="text-sm text-[#F4E6E8]/75 leading-relaxed mb-6">
              Nothing here is a race or a trap. Write whatever is on your heart — questions, thoughts, wishes, or anything you want me to know first.
            </p>
            <form onSubmit={handleSaveThought} className="space-y-4">
              <textarea
                rows={4}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="Write freely here..."
                className="w-full px-4 py-3 rounded-lg bg-[#0D0307] border border-[#5B2235] focus:border-[#D9B675] text-sm text-[#FBF4F0] placeholder:text-[#F4E6E8]/35 resize-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#D9B675] hover:bg-[#E9CE99] text-[#1A080E] text-sm font-medium rounded-md cursor-pointer"
                >
                  Save My Message
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('question')}
                  className="text-xs text-[#F4E6E8]/75 hover:text-[#E9CE99] cursor-pointer"
                >
                  Return to the Question
                </button>
              </div>
              {noteSaved && (
                <p aria-live="polite" className="text-xs text-[#E9CE99]">
                  Saved gently on this device so you can share it with {story.hisName} whenever you are ready.
                </p>
              )}
            </form>
          </div>
        )}

        {/* PHASE 5: Curtains Opened Celebration + Personalised Date Invitation */}
        {phase === 'celebrating' && (
          <div className="text-center animate-fade-up py-1 sm:py-2">
            <p className="text-xs tracking-[0.22em] text-[#D9B675] uppercase mb-2.5">
              Curtains Open · A New Page Begins
            </p>
            <h1
              className="font-display text-[#FFF6F2] font-normal leading-[1.08] mb-3.5"
              style={{
                fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              You just made this the happiest moment of my life, {story.herName}.
            </h1>
            <p className="text-sm sm:text-base text-[#F4E6E8]/82 max-w-xl mx-auto leading-relaxed mb-6">
              Here is our official invitation — woven together from the dream date you pictured earlier.
            </p>

            <div className="archival-paper max-w-xl mx-auto rounded-xl p-5 sm:p-8 border border-[#D9B675]/55 text-left mb-7 shadow-2xl">
              <p className="text-xs font-sans text-[#8A2F42] mb-1">
                Personalised Date Invitation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#221C19] mb-4">
                {dreamDate.location} · {dreamDate.timeOfDay}
              </h2>
              <dl className="space-y-2 text-sm font-sans text-[#3E322C] border-t border-b border-[#221C19]/15 py-4 mb-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E594C] shrink-0">Atmosphere</dt>
                  <dd className="font-medium text-right">{dreamDate.weather} · {dreamDate.mood}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E594C] shrink-0">On the Table</dt>
                  <dd className="font-medium text-right">{dreamDate.food}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E594C] shrink-0">Soundtrack</dt>
                  <dd className="font-medium text-right">{dreamDate.music}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E594C] shrink-0">Plan</dt>
                  <dd className="font-medium text-right">{dreamDate.activity}</dd>
                </div>
              </dl>
              <p className="font-display italic text-xl text-[#8A2F42] text-center">
                {story.herName} &amp; {story.hisName}
              </p>
            </div>

            <button
              type="button"
              onClick={onGoToEpilogue}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#D9B675] hover:bg-[#E9CE99] text-[#1A080E] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[46px]"
            >
              <span>Turn to the Final Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
