export const APK_DOWNLOAD_URL =
  'https://github.com/videshkarmakar-hue/CINERA/releases/download/v2.0.2.21/cinera-v2.0.2.21.apk';

export const APK_META = {
  version: 'v2.0.2.21',
  architecture: 'ARM64',
  platform: 'Android',
  filename: 'cinera-v2.0.2.21.apk',
} as const;

export interface FeatureItem {
  id: 'download' | 'speed' | 'quality' | 'device' | 'special';
  title: string;
  description: string;
}

export const FEATURE_CARDS: FeatureItem[] = [
  {
    id: 'download',
    title: 'Download Any Content',
    description: 'Movies, Anime, Series and more — anytime.',
  },
  {
    id: 'speed',
    title: 'Lightning Fast',
    description: 'Enjoy super-fast download speeds.',
  },
  {
    id: 'quality',
    title: 'HD Quality',
    description: 'Get the best quality for the best experience.',
  },
  {
    id: 'device',
    title: 'Multi-Device',
    description: 'Use on any device, anytime.',
  },
  {
    id: 'special',
    title: 'Anime & Superhero Special',
    description: 'Your favorite genres, all in one place.',
  },
];

export interface PhoneCatalogItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'movies' | 'anime' | 'series';
  accent: string;
}

export const PHONE_CATALOG: PhoneCatalogItem[] = [
  {
    id: 'p1',
    title: 'Grand Line Odyssey',
    subtitle: 'Trending · 4K HDR',
    category: 'anime',
    accent: '#E50914',
  },
  {
    id: 'p2',
    title: 'Web-Slinger: No Way Home',
    subtitle: 'Superhero · IMAX',
    category: 'movies',
    accent: '#DC2626',
  },
  {
    id: 'p3',
    title: 'Dark Knight Returns',
    subtitle: 'DC Universe · 60fps',
    category: 'movies',
    accent: '#991B1B',
  },
  {
    id: 'p4',
    title: 'Hidden Leaf Chronicles',
    subtitle: 'Top Anime · Sub & Dub',
    category: 'anime',
    accent: '#EA580C',
  },
  {
    id: 'p5',
    title: 'Cursed Domain',
    subtitle: 'Top Anime · Ultra HD',
    category: 'series',
    accent: '#B91C1C',
  },
  {
    id: 'p6',
    title: 'Multiverse Legends',
    subtitle: 'Original Series · HDR',
    category: 'series',
    accent: '#E50914',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I install the CINERA Android APK?',
    answer:
      'Tap any Download button above to save the ARM64 APK file, open it from your notification shade or Downloads folder, and allow installation from your browser when prompted.',
  },
  {
    question: 'What devices are supported by this build?',
    answer:
      'This release targets modern 64-bit ARM64 Android smartphones and tablets running Android 8.0 or newer, optimized for crisp OLED playback.',
  },
  {
    question: 'Can I save Anime, Movies, and Series for offline viewing?',
    answer:
      'Yes. CINERA supports fast offline caching across Movies, Anime, Series, Live TV, and Sports so you can watch anywhere without buffering.',
  },
];

export interface DeveloperLink {
  id: 'website' | 'spotify' | 'instagram' | 'youtube' | 'facebook';
  label: string;
  handle: string;
  url: string;
}

export const DEVELOPER_PROFILE = {
  name: 'VIDESH KARMAKAR',
  creditLine: 'Crafted by VIDESH KARMAKAR',
  role: 'Creator & Lead Developer',
  imageUrl:
    'https://cdn.phototourl.com/member/2026-09-24-d3b8ff6f-f0d4-43e0-9082-9f39cc851774.png',
  links: [
    {
      id: 'website',
      label: 'Website',
      handle: 'videshkarmakarlive.vercel.app',
      url: 'https://videshkarmakarlive.vercel.app/',
    },
    {
      id: 'spotify',
      label: 'Spotify',
      handle: 'Artist Profile',
      url: 'https://open.spotify.com/artist/2eJEzi0mzJB60zVJf0OjWP',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@code.red_videsh',
      url: 'https://www.instagram.com/code.red_videsh/',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@videshkarmakar2000',
      url: 'https://www.youtube.com/@videshkarmakar2000',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'gfx.videsh',
      url: 'https://www.facebook.com/gfx.videsh',
    },
  ] satisfies DeveloperLink[],
};
