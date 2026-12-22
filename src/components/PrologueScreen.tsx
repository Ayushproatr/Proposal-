import { Volume2, VolumeX, ArrowRight, Compass } from 'lucide-react';
import { STORY_IMAGES } from '../data/defaultStory';
import type { StoryConfig } from '../types/story';
import { SafeImage } from './SafeImage';
import { SecretTrigger } from './SecretTrigger';

interface PrologueScreenProps {
  story: StoryConfig;
  audioOn: boolean;
  hasProgress: boolean;
  discoveredSecrets: string[];
  onToggleAudio: () => void;
  onDiscoverSecret: (id: string) => void;
  onBegin: () => void;
  onResume: () => void;
  onOpenAtlas: () => void;
}

export function PrologueScreen({
  story,
  audioOn,
  hasProgress,
  discoveredSecrets,
  onToggleAudio,
  onDiscoverSecret,
  onBegin,
  onResume,
  onOpenAtlas,
}: PrologueScreenProps) {
  return (
    <section
      data-testid="screen-prologue"
      className="relative min-h-screen w-full flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden"
    >
      {/* Full-bleed candlelit rooftop terrace backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <SafeImage
          src={STORY_IMAGES.prologue}
          alt="Candlelit rooftop terrace overlooking twilight city lights"
          priority
          className="w-full h-full object-cover animate-slow-zoom"
          fallbackLabel={story.screeningDateLabel}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,12,15,0.64) 0%, rgba(14,12,15,0.34) 36%, rgba(14,12,15,0.88) 78%, rgba(14,12,15,0.98) 100%), radial-gradient(ellipse 68% 58% at 24% 72%, rgba(14,12,15,0.74) 0%, rgba(14,12,15,0.28) 55%, transparent 80%)',
          }}
        />
      </div>

      {/* Main curiosity-driven opening */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-[13px] tracking-wide text-[#E9CE99]/90 mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>A Private Little Universe</span>
            <span aria-hidden="true" className="text-[#F4EFEA]/40">
              ·
            </span>
            <span>Made Only for {story.herName}</span>
            <span aria-hidden="true" className="text-[#F4EFEA]/40">
              ·
            </span>
            <span>From {story.hisName}</span>
          </p>

          <h1
            className="font-display text-[#F4EFEA] font-normal leading-[1.06] tracking-tight mb-6"
            style={{
              fontSize: 'clamp(2.65rem, 5.8vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            This entire little world was built for you.
          </h1>

          <p className="text-base sm:text-lg text-[#F4EFEA]/82 leading-relaxed max-w-xl mb-10">
            There is a museum, a suspiciously dramatic Kiss Department, a few hidden secrets, and one question locked tightly behind the very last curtain. Begin when you are curious.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={hasProgress ? onResume : onBegin}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[44px]"
            >
              <span>{hasProgress ? 'Continue Our Story' : 'Enter Our Universe'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenAtlas}
              className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#F4EFEA]/25 hover:border-[#D9B675]/70 text-[#F4EFEA]/90 text-sm rounded-md transition-colors cursor-pointer min-h-[44px]"
            >
              <Compass className="w-4 h-4 text-[#D9B675]" aria-hidden="true" />
              <span>Chapter Map</span>
            </button>

            <button
              type="button"
              onClick={onToggleAudio}
              aria-pressed={audioOn}
              className="inline-flex items-center gap-2 px-4 py-3.5 border border-[#F4EFEA]/20 hover:border-[#D9B675]/60 text-[#F4EFEA]/80 text-sm rounded-md transition-colors cursor-pointer min-h-[44px]"
            >
              {audioOn ? (
                <Volume2 className="w-4 h-4 text-[#D9B675]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 opacity-70" aria-hidden="true" />
              )}
              <span>{audioOn ? 'Piano On' : 'Soft Piano'}</span>
            </button>

            <SecretTrigger
              secretId="sec-prologue"
              discovered={discoveredSecrets.includes('sec-prologue')}
              onDiscover={onDiscoverSecret}
              label="Open secret prologue note"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
