import { useState } from 'react';
import { Check, Copy, Download, HelpCircle, Home, Image as ImageIcon, LayoutGrid, Menu, Play, X } from 'lucide-react';
import { APK_DOWNLOAD_URL, APK_META, FAQ_ITEMS } from '../data/cineraData';
import { CineraLogo } from './CineraLogo';

export function HeroBanner() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(APK_DOWNLOAD_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="home"
      aria-label="CINERA Hero"
      className="relative overflow-hidden bg-[#070709]"
    >
      {/* Generated High-Res Anime & Superhero Blood-Moon Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#070709]"
      >
        {!heroImgFailed && (
          <img
            src="/src/assets/images/hero_anime_superhero_1796703243335.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="h-full w-full object-cover object-right"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/80 via-45% to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#070709]/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070709] to-transparent" />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-30 mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-5 sm:px-10 lg:px-12">
        <a
          href="#home"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
        >
          <CineraLogo size="sm" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-300"
        >
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 border-b-2 border-[#E50914] pb-1 text-white whitespace-nowrap shrink-0"
          >
            <Home className="h-4 w-4" />
            Home
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-1.5 pb-1 text-zinc-300 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="h-4 w-4" />
            Features
          </a>
          <a
            href="#screenshots"
            className="inline-flex items-center gap-1.5 pb-1 text-zinc-300 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
          >
            <ImageIcon className="h-4 w-4" />
            Screenshots
          </a>
          <button
            type="button"
            onClick={() => setDownloadModalOpen(true)}
            className="inline-flex items-center gap-1.5 cursor-pointer pb-1 text-zinc-300 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
          <button
            type="button"
            onClick={() => setFaqOpen(true)}
            className="inline-flex items-center gap-1.5 cursor-pointer pb-1 text-zinc-300 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
          >
            <HelpCircle className="h-4 w-4" />
            FAQ
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APK_DOWNLOAD_URL}
            download
            className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E50914]/65 bg-[#19080B]/85 px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:border-[#E50914] hover:bg-[#E50914] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download App</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="relative z-30 mx-6 mb-4 flex flex-col gap-3 rounded-xl border border-white/10 bg-[#101015]/95 p-5 backdrop-blur-md md:hidden animate-fade-rise">
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#E50914]"
          >
            <Home className="h-4 w-4" />
            Home
          </a>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 text-sm text-zinc-200"
          >
            <LayoutGrid className="h-4 w-4" />
            Features
          </a>
          <a
            href="#screenshots"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 text-sm text-zinc-200"
          >
            <ImageIcon className="h-4 w-4" />
            Screenshots
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setDownloadModalOpen(true);
            }}
            className="inline-flex items-center gap-2 text-left text-sm text-zinc-200"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setFaqOpen(true);
            }}
            className="inline-flex items-center gap-2 text-left text-sm text-zinc-200"
          >
            <HelpCircle className="h-4 w-4" />
            FAQ
          </button>
          <a
            href={APK_DOWNLOAD_URL}
            download
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E50914] px-4 py-2.5 text-xs font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#F6121D] active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            <span>Download App</span>
          </a>
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-20 mx-auto max-w-[1280px] px-6 pb-20 pt-10 sm:px-10 sm:pt-14 md:pb-28 md:pt-16 lg:px-12">
        <div className="max-w-xl animate-fade-rise">
          <p className="text-xs font-medium tracking-wide text-zinc-300">
            Watch &middot; Download &middot; Enjoy
          </p>

          <div className="mt-4">
            <CineraLogo size="hero" />
          </div>

          <h1 className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl [text-wrap:balance]">
            Your Ultimate Anime &amp; Cinema Companion
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300">
            Download. Stream. Explore. All in one app. From anime to
            superheroes, CINERA brings the entire world of entertainment to your
            fingertips.
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={APK_DOWNLOAD_URL}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E50914] px-6 py-3 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-[background-color,transform] duration-150 hover:bg-[#F6121D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>Download Now</span>
            </a>

            <button
              type="button"
              onClick={() => setTrailerOpen(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border border-white/25 bg-black/55 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm transition-[background-color,border-color,transform] duration-150 hover:border-white/50 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black animate-float-soft">
                <Play className="h-2.5 w-2.5 fill-current" />
              </span>
              <span>Watch Trailer</span>
            </button>
          </div>

          {/* Platform Icons Row */}
          <div
            aria-label="Supported platforms"
            className="mt-6 flex items-center gap-3 text-zinc-400"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-colors duration-150 hover:border-[#E50914]/50 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-label="Android">
                <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.81 10.81 0 0 0 1 18h22a10.81 10.81 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
              </svg>
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-colors duration-150 hover:border-[#E50914]/50 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-label="Windows">
                <path d="M3 5.45L10.94 4.3v7.1H3V5.45zm0 13.1l7.94 1.15v-7.03H3v5.88zm8.9-14.4L21 2.8v8.6h-9.1V4.15zm0 15.7l9.1 1.35v-8.53h-9.1v7.18z" />
              </svg>
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-colors duration-150 hover:border-[#E50914]/50 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-label="iOS">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {/* Watch Trailer Modal */}
      {trailerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="CINERA Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#101014] p-6 sm:p-8 animate-fade-rise">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <CineraLogo size="sm" />
              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                aria-label="Close preview"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-zinc-300 transition-colors hover:border-[#E50914] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#070709]">
              <img
                src="/src/assets/images/hero_anime_superhero_1796703243335.jpg"
                alt="CINERA Anime and Superhero Showcase"
                referrerPolicy="no-referrer"
                className="h-48 w-full object-cover object-right"
              />
              <div className="p-6">
                <p className="text-xs font-medium tracking-wide text-[#E50914]">
                  Every story. Every screen. Endless entertainment.
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Movies &middot; Series &middot; Live TV &middot; Sports
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Stream and download blockbuster superhero cinema, anime
                  classics, and live sports directly on Android.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={APK_DOWNLOAD_URL}
                    download
                    onClick={() => setTrailerOpen(false)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E50914] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#F6121D]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Android APK</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Download Options Modal */}
      {downloadModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Download CINERA APK"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#101014] p-6 sm:p-8 animate-fade-rise">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#E50914]">
                  {APK_META.version} &middot; {APK_META.architecture}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Download CINERA for Android
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDownloadModalOpen(false)}
                aria-label="Close download options"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-zinc-300 transition-colors hover:border-[#E50914] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <a
                href={APK_DOWNLOAD_URL}
                download
                className="flex min-h-[52px] w-full items-center justify-between rounded-xl bg-[#E50914] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#F6121D]"
              >
                <span>Direct ARM64 APK Download</span>
                <Download className="h-4 w-4" />
              </a>

              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-between rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#E50914]"
              >
                <span>Open GitHub Release Mirror</span>
                <Download className="h-4 w-4 text-[#E50914]" />
              </a>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/50 px-5 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/30"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#E50914]" />
                    <span>APK URL Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Direct APK Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Modal */}
      {faqOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Frequently Asked Questions"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-xl rounded-2xl border border-white/15 bg-[#101014] p-6 sm:p-8 animate-fade-rise">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <h3 className="font-display text-xl font-bold text-white">
                Frequently Asked Questions
              </h3>
              <button
                type="button"
                onClick={() => setFaqOpen(false)}
                aria-label="Close FAQ"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-zinc-300 transition-colors hover:border-[#E50914] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.question}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-sm font-bold text-white">{item.question}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
