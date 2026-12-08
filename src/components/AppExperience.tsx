import { useState } from 'react';
import { Check, Download, Search, Sparkles } from 'lucide-react';
import { APK_DOWNLOAD_URL, PHONE_CATALOG } from '../data/cineraData';

type CatalogTab = 'movies' | 'anime' | 'series';

function getPosterForCard(index: number): { src: string; objectPos: string } {
  switch (index % 4) {
    case 0:
      return {
        src: '/src/assets/images/poster_anime_pirate_1796703243668.jpg',
        objectPos: 'object-center',
      };
    case 1:
      return {
        src: '/src/assets/images/hero_anime_superhero_1796703243335.jpg',
        objectPos: 'object-right',
      };
    case 2:
      return {
        src: '/src/assets/images/community_ninja_slash_1796703243850.jpg',
        objectPos: 'object-[78%_25%]',
      };
    default:
      return {
        src: '/src/assets/images/experience_samurai_moon_1796703242812.jpg',
        objectPos: 'object-right',
      };
  }
}

export function AppExperience() {
  const [activeTab, setActiveTab] = useState<CatalogTab>('movies');
  const [searchQuery, setSearchQuery] = useState('');
  const [bgFailed, setBgFailed] = useState(false);

  const filteredItems = PHONE_CATALOG.filter((item) => {
    const matchesTab =
      activeTab === 'movies' ? true : item.category === activeTab;
    const matchesQuery =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesQuery;
  });

  const trendingItems = filteredItems.slice(0, 2);
  const secondaryItems =
    filteredItems.length > 2 ? filteredItems.slice(2, 4) : filteredItems.slice(0, 2);

  return (
    <section
      id="screenshots"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-[#070709] px-6 py-24 sm:px-10 md:py-28 lg:px-12"
    >
      {/* Generated Crimson Moon, Torii Gate & Samurai Horizon Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#070709]"
      >
        {!bgFailed && (
          <img
            src="/src/assets/images/experience_samurai_moon_1796703242812.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-right opacity-90"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/70 via-55% to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#070709] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070709] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Tilted Dual Smartphone Mockup */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <div className="relative flex items-center justify-center py-4">
            {/* Phone 1 (Left Tilted Splash Screen) */}
            <div className="relative z-10 w-[190px] -rotate-[7deg] rounded-[34px] border border-white/20 bg-gradient-to-b from-[#232328] via-[#0e0e11] to-[#19191d] p-[7px] shadow-[0_28px_70px_rgba(0,0,0,0.9)] sm:w-[225px]">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#17090D] via-[#08080A] to-[#050507] p-5">
                <div
                  aria-hidden="true"
                  className="mx-auto h-4 w-16 rounded-full bg-black ring-1 ring-white/10"
                />

                <div className="flex h-[calc(100%-1rem)] flex-col items-center justify-center text-center">
                  <svg
                    viewBox="0 0 44 38"
                    className="h-10 w-10"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 4 C5 1.8 7.5 0.5 9.5 1.7 L38.5 16.5 C40.6 17.6 40.6 20.6 38.5 21.7 L9.5 36.5 C7.5 37.7 5 36.4 5 34.2 Z"
                      fill="#E50914"
                    />
                    <polygon points="15,12 27,19 15,26" fill="#FFFFFF" />
                  </svg>

                  <div className="mt-3">
                    <span className="font-display text-xl font-black tracking-[0.12em] text-white">
                      CINER<span className="text-[#E50914]">A</span>
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-snug text-zinc-300">
                    Your entertainment starts here
                  </p>

                  <a
                    href={APK_DOWNLOAD_URL}
                    download
                    className="mt-8 inline-flex min-h-[38px] w-full items-center justify-center rounded-full bg-[#E50914] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_24px_rgba(229,9,20,0.45)] transition-colors hover:bg-[#F6121D]"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </div>

            {/* Phone 2 (Right Overlapping Interactive Browse Screen) */}
            <div className="relative z-20 -ml-10 mt-10 w-[200px] rotate-[5deg] rounded-[34px] border border-white/20 bg-gradient-to-b from-[#25252b] via-[#0e0e12] to-[#1a1a20] p-[7px] shadow-[0_32px_80px_rgba(0,0,0,0.95)] sm:-ml-12 sm:w-[235px]">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[28px] bg-[#0B0B0F] p-3.5 text-left">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 h-4 w-16 rounded-full bg-black ring-1 ring-white/10"
                />

                {/* Interactive Category Tabs */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('movies')}
                    className={`cursor-pointer pb-1 transition-colors ${
                      activeTab === 'movies'
                        ? 'border-b-2 border-[#E50914] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Movies
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('anime')}
                    className={`cursor-pointer pb-1 transition-colors ${
                      activeTab === 'anime'
                        ? 'border-b-2 border-[#E50914] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Anime
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('series')}
                    className={`cursor-pointer pb-1 transition-colors ${
                      activeTab === 'series'
                        ? 'border-b-2 border-[#E50914] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Series
                  </button>
                </div>

                {/* Interactive Search Bar */}
                <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                  <Search className="h-3 w-3 shrink-0 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    aria-label="Search app preview"
                    className="w-full bg-transparent text-[10px] text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                </div>

                {/* Trending Now Row with Real Poster Artwork */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-medium text-white">Trending now</span>
                    <span className="text-[#E50914]">View All &rsaquo;</span>
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {trendingItems.length > 0 ? (
                      trendingItems.map((item, idx) => {
                        const poster = getPosterForCard(idx);
                        return (
                          <div
                            key={item.id}
                            className="relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg border border-white/15 bg-[#121218] p-2"
                          >
                            <img
                              src={poster.src}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              className={`absolute inset-0 h-full w-full object-cover ${poster.objectPos}`}
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"
                            />
                            <div className="relative z-10">
                              <p className="font-display text-[10px] font-bold leading-tight text-white">
                                {item.title}
                              </p>
                              <p className="mt-0.5 text-[8px] text-zinc-300">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="col-span-2 rounded-lg border border-white/10 p-3 text-center text-[10px] text-zinc-400">
                        No matches found
                      </div>
                    )}
                  </div>
                </div>

                {/* Top Anime Row */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-medium text-white">Top anime</span>
                    <span className="text-[#E50914]">View All &rsaquo;</span>
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {secondaryItems.map((item, idx) => {
                      const poster = getPosterForCard(idx + 2);
                      return (
                        <div
                          key={`sec-${item.id}`}
                          className="relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-lg border border-white/15 bg-[#121218] p-2"
                        >
                          <img
                            src={poster.src}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className={`absolute inset-0 h-full w-full object-cover ${poster.objectPos}`}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent"
                          />
                          <p className="relative z-10 truncate font-display text-[9px] font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Description & Checkmarks */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#E50914] animate-fade-rise">
            <Sparkles className="h-4 w-4" />
            <span>App experience</span>
          </div>

          <h2
            id="experience-heading"
            className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl [text-wrap:balance]"
          >
            A world of entertainment in your hand
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300">
            From epic anime adventures to blockbuster superhero movies, CINERA
            has everything you love &mdash;             beautifully organized and easy
            to use.
          </p>

          {/* 3 Crimson Checkmark Highlights */}
          <ul className="mt-6 space-y-3 text-sm text-zinc-200">
            <li className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E50914] text-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span>Discover trending content</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E50914] text-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span>Explore by genre</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E50914] text-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span>Save for offline viewing</span>
            </li>
          </ul>

          <div className="mt-8">
            <a
              href={APK_DOWNLOAD_URL}
              download
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#E50914]/70 bg-[#18080B]/85 px-6 py-3 text-xs font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>Download CINERA</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
