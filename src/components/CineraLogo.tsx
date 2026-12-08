interface CineraLogoProps {
  size?: 'sm' | 'hero';
}

export function CineraLogo({ size = 'sm' }: CineraLogoProps) {
  if (size === 'hero') {
    return (
      <svg
        viewBox="0 0 540 92"
        className="h-auto w-[280px] sm:w-[370px] md:w-[440px]"
        role="img"
        aria-label="CINERA"
      >
        {/* C */}
        <path
          d="M12 24 C12 12 20 8 34 8 H74 V24 H36 C30 24 28 26 28 32 V60 C28 66 30 68 36 68 H74 V84 H34 C20 84 12 80 12 68 Z"
          fill="#FFFFFF"
        />
        {/* I */}
        <rect x="96" y="8" width="18" height="76" rx="2" fill="#FFFFFF" />
        {/* N */}
        <path
          d="M138 84 V8 H158 L198 58 V8 H216 V84 H196 L156 34 V84 Z"
          fill="#FFFFFF"
        />
        {/* E */}
        <path
          d="M240 8 H306 V24 H258 V38 H298 V54 H258 V68 H306 V84 H240 Z"
          fill="#FFFFFF"
        />
        {/* R */}
        <path
          d="M328 8 H382 C396 8 404 16 404 30 C404 42 397 50 385 52 L408 84 H386 L365 54 H346 V84 H328 Z M346 24 V40 H379 C384 40 387 37 387 32 C387 27 384 24 379 24 Z"
          fill="#FFFFFF"
        />
        {/* A with signature crimson red inner triangle */}
        <path
          d="M422 84 L462 8 H482 L524 84 H502 L472 28 L442 84 Z"
          fill="#FFFFFF"
        />
        <polygon points="472,49 489,84 455,84" fill="#E50914" />
      </svg>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 36 32"
        className="h-6 w-7 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M4 3.5 C4 1.4 6.3 0.2 8.1 1.3 L32.2 13.8 C34.1 14.8 34.1 17.5 32.2 18.5 L8.1 30.8 C6.3 31.8 4 30.6 4 28.5 Z"
          fill="#E50914"
        />
        <polygon points="13,10 23,16 13,22" fill="#FFFFFF" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-[0.06em] text-white">
        CINER<span className="text-[#E50914]">A</span>
      </span>
    </span>
  );
}
