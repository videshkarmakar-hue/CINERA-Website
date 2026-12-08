import { useState } from 'react';
import { Clapperboard, Heart, LayoutGrid, MonitorSmartphone, Sparkles, Zap } from 'lucide-react';
import { FEATURE_CARDS, type FeatureItem } from '../data/cineraData';

function FeatureIcon({ id }: { id: FeatureItem['id'] }) {
  switch (id) {
    case 'download':
      return <Clapperboard className="h-6 w-6 text-white" />;
    case 'speed':
      return <Zap className="h-6 w-6 fill-[#E50914] text-[#E50914]" />;
    case 'quality':
      return (
        <span className="inline-flex h-6 items-center justify-center rounded border-2 border-[#E50914] px-1.5 font-display text-[11px] font-black tracking-wider text-[#E50914]">
          HD
        </span>
      );
    case 'device':
      return <MonitorSmartphone className="h-6 w-6 text-white" />;
    case 'special':
      return <Heart className="h-6 w-6 fill-[#E50914] text-[#E50914]" />;
  }
}

export function FeaturesGrid() {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative overflow-hidden bg-[#070709] px-6 py-24 sm:px-10 md:py-28 lg:px-12"
    >
      {/* Generated 35mm Filmstrip & Caped Vigilante Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {!bgFailed && (
          <img
            src="/src/assets/images/features_cinema_backdrop_1796703240955.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        )}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#070709] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070709] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px]">
        {/* Section Header */}
        <div className="text-center animate-fade-rise">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#E50914]">
            <Sparkles className="h-4 w-4" />
            <span>Features</span>
          </div>

          <h2
            id="features-heading"
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Why choose CINERA
          </h2>

          <p className="mx-auto mt-2.5 max-w-lg text-sm text-zinc-400">
            A next generation app for every movie, anime and superhero fan.
          </p>
        </div>

        {/* 5 Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURE_CARDS.map((feature) => (
            <div
              key={feature.id}
              className="group flex flex-col items-center rounded-xl border border-white/10 bg-[#0D0D11]/85 px-5 py-7 text-center backdrop-blur-md transition-[border-color,background-color,transform] duration-200 hover:border-[#E50914]/55 hover:bg-[#14141A]/90 active:scale-[0.98]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/[0.04]">
                <FeatureIcon id={feature.id} />
              </div>

              <h3 className="mt-4 font-display text-base font-bold leading-snug text-white">
                {feature.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
