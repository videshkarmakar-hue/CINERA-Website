import { useState } from 'react';
import {
  Disc3,
  Download,
  Facebook,
  Globe,
  Heart,
  Home,
  Image,
  Instagram,
  LayoutGrid,
  Mail,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { APK_DOWNLOAD_URL, DEVELOPER_PROFILE, type DeveloperLink } from '../data/cineraData';
import { CineraLogo } from './CineraLogo';

function getLinkIcon(id: DeveloperLink['id']) {
  switch (id) {
    case 'website':
      return Globe;
    case 'spotify':
      return Disc3;
    case 'instagram':
      return Instagram;
    case 'youtube':
      return Youtube;
    case 'facebook':
      return Facebook;
  }
}

export function DeveloperSection() {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <>
      {/* JOIN THE CINERA COMMUNITY (Band 4 matching reference with Videsh Karmakar links) */}
      <section
        id="creator"
        aria-labelledby="community-heading"
        className="relative overflow-hidden bg-[#070709] px-6 py-24 sm:px-10 md:py-28 lg:px-12"
      >
        {/* Generated Red-Slash Anime Ninja Artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#070709]"
        >
          {!bgFailed && (
            <img
              src="/src/assets/images/community_ninja_slash_1796703243850.jpg"
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgFailed(true)}
              className="h-full w-full object-cover object-right"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/85 via-45% to-transparent" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#070709] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050507] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px]">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#E50914] animate-fade-rise">
              <Sparkles className="h-4 w-4" />
              <span>Community</span>
            </div>
            <h2
              id="community-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl [text-wrap:balance]"
            >
              Be part of something bigger
            </h2>
            <p className="mt-2.5 text-sm text-zinc-300">
              Get updates, exclusive content, and more. Follow us and stay
              connected.
            </p>

            {/* 5 Circular Social Icons Mapped Directly to Videsh Karmakar */}
            <div id="socials" className="mt-7 flex flex-wrap items-center gap-3.5">
              {DEVELOPER_PROFILE.links.map((link) => {
                const Icon = getLinkIcon(link.id);
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} — ${link.handle}`}
                    title={`${link.label}: ${link.handle}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E50914] hover:bg-[#E50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Two-Row Editorial Footer matching attached reference */}
      <footer className="border-t border-white/10 bg-[#050507] px-6 py-10 text-white sm:px-10 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-5">
              <CineraLogo size="sm" />
              <span className="text-xs text-zinc-400">
                Download. Stream. Enjoy.
              </span>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-5 text-xs text-zinc-400"
            >
              <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                <Home className="h-3.5 w-3.5" />
                Home
              </a>
              <a href="#features" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                <LayoutGrid className="h-3.5 w-3.5" />
                Features
              </a>
              <a
                href={APK_DOWNLOAD_URL}
                download
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
              <a
                href="#screenshots"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Image className="h-3.5 w-3.5" />
                Screenshots
              </a>
              <a href="#creator" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                <Mail className="h-3.5 w-3.5" />
                Contact
              </a>
            </nav>

            <p className="text-xs font-medium tracking-wide text-zinc-400">
              CINERA, more than just an app
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
            <p>&copy; 2026 CINERA. All rights reserved.</p>
            <p className="text-zinc-400">
              {DEVELOPER_PROFILE.creditLine} &middot; Made for anime, superhero and cinema lovers{' '}
              <Heart className="inline h-3 w-3 text-[#E50914]" aria-hidden="true" />
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
