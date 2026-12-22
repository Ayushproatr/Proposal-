import { Sparkles } from 'lucide-react';

interface EpilogueProps {
  hisName: string;
  onRevisitUniverse: () => void;
}

export function EpilogueMemoryScreen({ hisName, onRevisitUniverse }: EpilogueProps) {
  return (
    <section
      data-testid="screen-epilogue"
      className="relative min-h-screen w-full flex items-center justify-center px-5 sm:px-8 pt-24 pb-20 bg-[#0B0408]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 45%, rgba(217,182,117,0.09), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-2xl w-full text-center animate-fade-up">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D9B675]/45 text-[#D9B675] mb-6">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
        </div>

        <p className="text-xs tracking-[0.2em] text-[#D9B675] uppercase mb-4">
          Closing Page
        </p>
        <h1
          className="font-display text-[#FBF4F0] font-normal leading-tight mb-7"
          style={{
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            textWrap: 'balance',
          }}
        >
          This Isn&apos;t the End of Our Story.
        </h1>

        <div className="space-y-4 font-display italic text-2xl sm:text-3xl text-[#F4E6E8]/88 leading-relaxed mb-10">
          <p>It&apos;s just another beautiful page.</p>
          <p>Thank you for exploring this little universe I made for you.</p>
          <p>
            And thank you for being the girl who made me want to create it in the first place.
          </p>
        </div>

        <p className="text-base text-[#E9CE99] mb-12">
          With all my love,
          <br />
          <span className="font-display italic text-3xl text-[#FBF4F0]">
            {hisName}.
          </span>
        </p>

        <button
          type="button"
          onClick={onRevisitUniverse}
          className="px-8 py-4 bg-[#D9B675] hover:bg-[#E9CE99] text-[#141013] text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[48px]"
        >
          Revisit Our Little Universe
        </button>
      </div>
    </section>
  );
}
